import { fields, valid } from "/src/fields.mjs";
import { call } from "/src/client.mjs";
const el = (id) => document.getElementById(id);
const node = (tag, text = "") => {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
};
const labels = { new: "جديد", active: "قيد التنفيذ", done: "مكتمل" };
let page = 0,
  version,
  dirty = false;
function notice(text = "") {
  el("message").textContent = text;
}
function signedIn(ok) {
  el("panel").hidden = el("exit").hidden = !ok;
  el("login").hidden = ok;
  if (!ok) {
    el("rows").replaceChildren();
    el("groups").replaceChildren();
    dirty = false;
  }
}
function failure(e) {
  if (e.status === 401) signedIn(false);
  notice(
    {
      401: e.reason || "انتهت الجلسة. أدخل مفتاح المدير مجددًا.",
      409: "تغير المحتوى في جلسة أخرى. انسخ تعديلاتك ثم حدّث الصفحة.",
      429: "محاولات كثيرة. انتظر دقيقة.",
      400: "تحقق من صحة البيانات.",
    }[e.status] ||
      "تعذّر الاتصال. تحقق من تشغيل الخادم وإعدادات Vercel ثم حاول مجددًا.",
  );
}
async function run(job) {
  try {
    notice("جارٍ الاتصال…");
    await job();
  } catch (e) {
    failure(e);
  }
}
function view(edit) {
  el("editor").hidden = !edit;
  el("inbox").hidden = edit;
  el("edit").setAttribute("aria-pressed", String(edit));
  el("requests").setAttribute("aria-pressed", String(!edit));
}
async function load(target = page) {
  const data = await call("dashboard", { page: target });
  signedIn(true);
  notice();
  page = target;
  const counts = Object.fromEntries(
    data.counts.map((c) => [c.status, c.total]),
  );
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  el("stats").replaceChildren(
    ...Object.entries(labels).map(([key, label]) => {
      const box = node("div", label);
      box.append(node("strong", counts[key] || 0));
      return box;
    }),
  );
  el("prev").disabled = !page;
  el("next").disabled = total <= (page + 1) * 30;
  el("rows").replaceChildren();
  if (!data.leads.length)
    el("rows").append(node("article", "لا توجد طلبات في هذه الصفحة."));
  for (const row of data.leads) {
    const card = node("article"),
      bar = node("div"),
      select = node("select"),
      remove = node("button", "حذف الطلب");
    select.setAttribute("aria-label", "حالة الطلب");
    for (const [key, label] of Object.entries(labels))
      select.add(new Option(label, key, false, row.status === key));
    select.onchange = () =>
      run(async () => {
        const status = select.value;
        select.value = row.status;
        await call("status", { id: row.id, status });
        await load();
      });
    remove.onclick = () => {
      if (confirm("حذف هذا الطلب نهائيًا؟"))
        run(async () => {
          await call("remove", { id: row.id });
          await load(page && data.leads.length === 1 ? page - 1 : page);
        });
    };
    bar.append(select, remove);
    card.append(
      node("time", new Date(row.created).toLocaleString("ar")),
      node("p", row.summary),
      bar,
    );
    el("rows").append(card);
  }
  if (dirty) return;
  version = data.version;
  const groups = new Map();
  el("groups").replaceChildren();
  for (const field of fields) {
    if (!groups.has(field.group)) {
      const details = node("details");
      details.append(node("summary", field.group));
      groups.set(field.group, details);
      el("groups").append(details);
    }
    const label = node("label", field.label),
      input = node(field.max > 150 ? "textarea" : "input");
    input.name = field.path;
    input.maxLength = field.max;
    input.value = data.values[field.path] ?? field.value;
    if (field.path.startsWith("brand.")) input.dir = "ltr";
    label.append(input);
    groups.get(field.group).append(label);
  }
}
el("editor").oninput = () => (dirty = true);
el("editor").onsubmit = (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(e.target));
  for (const field of fields) {
    values[field.path] = values[field.path].trim();
    if (!valid(field, values[field.path])) {
      const input = e.target.elements.namedItem(field.path);
      input.closest("details").open = true;
      input.focus();
      return notice("تحقق من حقل " + field.label);
    }
  }
  run(async () => {
    const form = el("editor");
    form.inert = true;
    try {
      const result = await call("save", { values, version });
      version = result.version;
      dirty = false;
      notice("حُفظت التعديلات. افتح الموقع للتحقق منها.");
    } finally {
      form.inert = false;
    }
  });
};
el("theme").onclick = window.toggleAppearance;
el("requests").onclick = () => view(false);
el("edit").onclick = () => view(true);
el("refresh").onclick = () => {
  if (!dirty || confirm("تجاهل التعديلات غير المحفوظة؟")) {
    dirty = false;
    run(() => load());
  }
};
el("prev").onclick = () => run(() => load(page - 1));
el("next").onclick = () => run(() => load(page + 1));
const submit = el("login").querySelector("button");
el("login").onsubmit = async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const input = el("key");
  const key = input.value
    .replace(/[\s\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "")
    .toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(key)) {
    notice(
      key.startsWith("ibp_")
        ? "هذا رمز المنفذ. استخدم مفتاح المدير من ملف admin.key."
        : "المفتاح غير مكتمل أو يحتوي على رموز زائدة. انسخ 64 خانة من 0–9 وa–f فقط.",
    );
    input.select();
    return;
  }
  submit.disabled = true;
  input.value = "";
  let authenticated = false;
  try {
    notice("جارٍ التحقق من المفتاح…");
    await call("login", { key });
    authenticated = true;
    await load(0);
  } catch (error) {
    if (error.status === 401)
      error.reason = authenticated
        ? "قُبل المفتاح لكن لم تثبت الجلسة. اسمح بملفات تعريف الارتباط لهذا الموقع ثم أعد المحاولة."
        : "رُفض المفتاح. انسخ القيمة الحالية من ملف admin.key على خادم ShadowX.";
    failure(error);
  } finally {
    submit.disabled = false;
  }
};
el("exit").onclick = () =>
  run(async () => {
    signedIn(false);
    await call("logout");
    notice("تم تسجيل الخروج.");
  });
view(false);
load(0).catch((error) => {
  signedIn(false);
  if (error.status === 401) notice("أدخل مفتاح المدير للمتابعة.");
  else failure(error);
});
