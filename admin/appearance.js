import {clearDepth} from "../src/depth.js";
import {
  palettes,
  buttons,
  effects,
  defaults,
  paint,
  isStyle,
} from "../src/presets.mjs";
import { call } from "../src/client.mjs";

const localKey = "shadowx-admin-appearance";
const root = document.documentElement;
const byId = (id) => document.getElementById(id);
let saved = defaults;
try {
  const local = JSON.parse(localStorage.getItem(localKey));
  if (isStyle(local)) saved = local;
} catch {}
paint(root, saved);

export function appearance(notice, failure) {
  let published = defaults,
    revision = null,
    draft = saved;
  const form = byId("studio"),
    sample = byId("sample");
  const options = { palette: palettes, button: buttons, effect: effects };
  for (const [name, items] of Object.entries(options)) {
    for (const [id, title] of Object.entries(items)) {
      const label = document.createElement("label"),
        input = document.createElement("input"),
        text = document.createElement("span");
      input.type = "radio";
      input.name = name;
      input.value = id;
      text.textContent = title;
      if (name === "palette") {
        label.dataset.palette = id;
        const colors = document.createElement("i");
        label.append(colors);
      }
      label.append(input, text);
      byId(name + "-list").append(label);
    }
  }
  function preview(value) {
    clearDepth();
    draft = value;
    paint(sample, draft);
    for (const name of Object.keys(options))
      form.elements.namedItem(name).value = draft[name];
    byId("selection").textContent = [
      palettes[draft.palette],
      buttons[draft.button],
      effects[draft.effect],
    ].join(" · ");
  }
  form.onchange = () => preview(Object.fromEntries(new FormData(form)));
  byId("sample-mode").onclick = () => {
    const night = sample.classList.toggle("night");
    byId("sample-mode").textContent = night ? "معاينة الفاتح" : "معاينة الداكن";
  };
  byId("reset-style").onclick = () => preview(defaults);
  byId("current-style").onclick = () => preview(saved);
  byId("public-style").onclick = () => preview(published);
  byId("save-admin").onclick = () => {
    try {
      localStorage.setItem(localKey, JSON.stringify(draft));
    } catch {
      return notice("تعذّر حفظ المظهر. تحقّق من إعدادات التخزين في المتصفح.");
    }
    clearDepth();
    saved = draft;
    paint(root, saved);
    notice("حُفظ مظهر لوحة الإدارة على هذا الجهاز.");
  };
  byId("publish-style").onclick = async () => {
    if (revision === null) return;
    if (!confirm("تطبيق المظهر المحدد على الموقع لجميع الزوار؟")) return;
    const next = draft;
    form.inert = true;
    try {
      const result = await call("appearance", { style: next, revision });
      published = result.style;
      revision = result.revision;
      notice("تم نشر المظهر. أعد فتح الموقع لمشاهدة التعديلات.");
    } catch (e) {
      if (e.status === 409)
        notice("تغيّر مظهر الموقع في جلسة أخرى. حدّث البيانات قبل النشر.");
      else failure(e);
    } finally {
      form.inert = false;
    }
  };
  form.onsubmit = (e) => e.preventDefault();
  preview(saved);
  return (data) => {
    const current = data.appearance;
    revision = current?.revision ?? null;
    published = isStyle(current?.style) ? current.style : defaults;
    byId("publish-style").disabled = byId("public-style").disabled =
      revision === null;
    byId("upgrade").hidden = revision !== null;
  };
}
