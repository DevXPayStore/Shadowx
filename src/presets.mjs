export const palettes = {
  violet: "بنفسج شادو",
  ocean: "أزرق المحيط",
  mint: "زمرد",
  cyan: "فيروز",
  coral: "غروب",
  rose: "ورد",
  gold: "كهرمان",
  slate: "جرافيت",
};
export const buttons = {
  soft: "ناعم",
  pill: "كبسولة",
  square: "هندسي",
  outline: "مفرّغ",
  depth: "بارز",
};
export const effects = {
  still: "ثابت",
  tilt: "ميل تفاعلي",
  float: "طفو",
  press: "ضغطة ثلاثية الأبعاد",
};
export const defaults = { palette: "violet", button: "soft", effect: "still" };
export function isStyle(value) {
  return (
    value &&
    [
      [palettes, value.palette],
      [buttons, value.button],
      [effects, value.effect],
    ].every(
      ([options, key]) =>
        typeof key === "string" && Object.hasOwn(options, key),
    )
  );
}
export function paint(element, value) {
  const { palette, button, effect } = isStyle(value) ? value : defaults;
  Object.assign(element.dataset, { palette, button, effect });
}
