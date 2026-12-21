import { X, df } from "./content.js";
export const fields = [];
function add(group, path, label, max = 120) {
  const value = path.split(".").reduce((obj, k) => obj[k], { ...X, stats: df });
  fields.push({ group, path, label, max, value });
}
add("الرئيسية", "hero.badge", "الشارة");
add("الرئيسية", "hero.titlePrefix", "العنوان");
add("الرئيسية", "hero.titleHighlight", "النص المميز", 35);
add("الرئيسية", "hero.subtitle", "النبذة", 500);
add("التواصل", "brand.whatsappNumber", "واتساب مع رمز الدولة مثل ‎+963…", 16);
add("التواصل", "brand.telegramUrl", "رابط تيليجرام https://t.me/…", 80);
add("التواصل", "finalCta.title", "عنوان الدعوة للتواصل");
add("التواصل", "finalCta.subtitle", "وصف الدعوة", 300);
df.forEach((item, i) =>
  add("الإحصائيات", "stats." + i + ".value", item.label, 20),
);
X.features.items.forEach((_, i) => {
  add("المزايا", "features.items." + i + ".title", "الميزة " + (i + 1));
  add("المزايا", "features.items." + i + ".description", "التفاصيل", 500);
});
X.faq.items.forEach((_, i) => {
  add("الأسئلة", "faq.items." + i + ".question", "السؤال " + (i + 1), 250);
  add("الأسئلة", "faq.items." + i + ".answer", "الإجابة", 1000);
});
export function valid(field, value) {
  if (typeof value !== "string" || !value.trim() || value.length > field.max)
    return false;
  if (field.path === "brand.telegramUrl")
    return /^https:\/\/t\.me\/[a-zA-Z0-9_]{4,32}$/.test(value);
  if (field.path === "brand.whatsappNumber")
    return /^\+[1-9]\d{7,14}$/.test(value);
  return true;
}
export function apply(values) {
  for (const field of fields) {
    const value = values[field.path];
    if (!valid(field, value)) continue;
    const keys = field.path.split("."),
      last = keys.pop();
    keys.reduce((obj, k) => obj[k], { ...X, stats: df })[last] = value;
  }
  X.brand.whatsappUrl = "https://wa.me/" + X.brand.whatsappNumber.slice(1);
}
