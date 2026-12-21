import { appearance } from "./appearance.js";
import { charts, startOfPeriod } from "./charts.js";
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
    generation++;
    drawer(false);
    records = [];
    el("search").value = "";
    el("recent").replaceChildren();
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
let records = [],
  days = 7,
  periodOnly = false,
  screen = "home",
  generation = 0;
const mobile = matchMedia("(max-width:960px)");
const panel = el("panel");
function drawer(open) {
  panel.classList.toggle("open", open);
  panel.querySelector("main").inert = open;
  el("menu").setAttribute(
    "aria-expanded",
    String(mobile.matches ? open : !panel.classList.contains("collapsed")),
  );
  if (open) el("close").focus();
}
el("menu").onclick = () => {
  if (!mobile.matches) panel.classList.toggle("collapsed");
  drawer(mobile.matches);
};
el("shade").onclick = el("close").onclick = () => {
  drawer(false);
  el("menu").focus();
};
mobile.onchange = () => drawer(false);
document.addEventListener("keydown", (e) => {
  if (panel.hidden) return;
  if (e.key === "Escape" && panel.classList.contains("open"))
    el("close").click();
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    drawer(false);
    el("search").focus();
  }
});
if (!document.fullscreenEnabled) el("full").hidden = true;
el("full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notice("تعذر فتح ملء الشاشة");
  }
};
const syncAppearance = appearance(notice, failure);
el("styles").onclick = () => navigate("studio");
function navigate(name) {
  el("studio").hidden = name !== "studio";
  drawer(false);
  screen = name;
  el("search").value = name === "inbox" ? el("search").value : "";
  document
    .querySelectorAll("[data-group]")
    .forEach((item) => item.removeAttribute("aria-current"));
  const home = name === "home";
  el("overview").hidden = el("periods").hidden = !home;
  el("editor").hidden = name !== "editor";
  el("inbox").hidden = name !== "inbox";
  const title = {
    home: "الرئيسية",
    inbox: "طلبات المشاريع",
    editor: "محتوى الموقع",
    studio: "المظهر والثيمات",
  }[name];
  el("title").textContent = title;
  el("heading").textContent = home ? "مرحبًا بعودتك، المدير العام" : title;
  document
    .querySelectorAll("[data-view]")
    .forEach((b) =>
      b.setAttribute("aria-current", String(b.dataset.view === name)),
    );
  if (home) overview();
  if (name === "inbox") inbox();
  window.scrollTo(0, 0);
}
function showRequests(status = "", period = false, search = "") {
  page = 0;
  el("filter").value = status;
  periodOnly = period;
  el("search").value = search;
  navigate("inbox");
}
el("home").onclick = () => navigate("home");
el("requests").onclick = el("all").onclick = () => showRequests();
el("fold").onclick = () => {
  el("links").hidden = !el("links").hidden;
  el("fold").setAttribute("aria-expanded", String(!el("links").hidden));
};
el("edit").onclick = () => navigate("editor");
el("analysis").onclick = () => {
  navigate("home");
  el("analytics").scrollIntoView({ block: "start" });
};
document.querySelectorAll("[data-group]").forEach(
  (b) =>
    (b.onclick = () => {
      navigate("editor");
      b.setAttribute("aria-current", "true");
      for (const section of el("groups").children) {
        section.open =
          section.querySelector("summary").textContent === b.dataset.group;
        if (section.open) section.querySelector("summary").focus();
      }
    }),
);
el("search").oninput = () => showRequests("", false, el("search").value);
el("range").onclick = () => {
  periodOnly = !periodOnly;
  page = 0;
  inbox();
};
el("filter").onchange = () => {
  page = 0;
  inbox();
};
document
  .querySelectorAll("[data-filter]")
  .forEach((b) => (b.onclick = () => showRequests(b.dataset.filter, true)));
document.querySelectorAll("[data-days]").forEach(
  (b) =>
    (b.onclick = () => {
      days = Number(b.dataset.days);
      overview();
    }),
);
function overview() {
  document
    .querySelectorAll("[data-days]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(+b.dataset.days === days)),
    );
  const selected = charts(records, days);
  el("recent").replaceChildren();
  if (!selected.length) {
    const empty = node("div", "لا توجد طلبات في هذه الفترة");
    empty.className = "empty";
    empty.prepend(el("requests").querySelector("svg").cloneNode(true));
    el("recent").append(empty);
  }
  for (const row of selected.slice(0, 5)) {
    const button = node("button");
    const title = node(
      "span",
      row.summary.match(/اسم المتجر المقترح: (.+)/)?.[1] ||
        row.summary.split("\n")[0],
    );
    title.append(
      node(
        "small",
        new Date(row.created).toLocaleString("ar", {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }),
      ),
    );
    const badge = node("b", labels[row.status]);
    badge.dataset.state = row.status;
    button.append(title, badge);
    button.onclick = () => {
      showRequests();
      const card = el("rows").children[records.indexOf(row)];
      card?.scrollIntoView({ block: "center" });
      card?.querySelector("select").focus({ preventScroll: true });
    };
    el("recent").append(button);
  }
}
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (!panel.hidden && screen === "home") overview();
  }, 150);
});
function inbox() {
  const status = el("filter").value,
    query = el("search").value.trim().toLowerCase();
  const start = periodOnly ? startOfPeriod(days) : 0;
  const filtered = records.filter(
    (row) =>
      (!status || row.status === status) &&
      row.created >= start &&
      row.summary.toLowerCase().includes(query),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 12));
  page = Math.max(0, Math.min(pages - 1, page));
  const period = document.querySelector(
    "[data-days][aria-pressed=true]",
  )?.textContent;
  el("range").textContent = periodOnly ? period + " ×" : "كل التواريخ";
  el("range").setAttribute("aria-pressed", String(periodOnly));
  el("matches").textContent = filtered.length + " طلب";
  el("page").textContent = page + 1 + " / " + pages;
  el("prev").disabled = !page;
  el("next").disabled = page >= pages - 1;
  const data = { leads: filtered.slice(page * 12, page * 12 + 12) };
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
}
async function load(target = page) {
  const ticket = ++generation;
  const data = await call("dashboard", { page: 0 });
  const total = data.counts.reduce((n, c) => n + c.total, 0);
  const list = data.leads;
  for (let i = 1; i < Math.ceil(total / 30); i++) {
    if (ticket !== generation) return;
    const batch = await call("dashboard", { page: i });
    list.push(...batch.leads);
  }
  if (ticket !== generation) return;
  records = [...new Map(list.map((row) => [row.id, row])).values()];
  el("badge").textContent = records.filter((r) => r.status === "new").length;
  const first = panel.hidden;
  signedIn(true);
  syncAppearance(data);
  notice();
  page = target;
  if (first) navigate("home");
  else if (screen === "home") overview();
  else if (screen === "inbox") inbox();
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

el("refresh").onclick = () => {
  if (!dirty || confirm("تجاهل التعديلات غير المحفوظة؟")) {
    dirty = false;
    run(() => load());
  }
};
el("prev").onclick = () => {
  page--;
  inbox();
};
el("next").onclick = () => {
  page++;
  inbox();
};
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
drawer(false);
load(0).catch((error) => {
  signedIn(false);
  if (error.status === 401) notice("أدخل مفتاح المدير للمتابعة.");
  else failure(error);
});
