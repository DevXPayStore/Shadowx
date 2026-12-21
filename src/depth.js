// Animate an additional transform so React entrance animations keep their own transform.
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
const targets = [
  ".sample-art",
  ".sample-button",
  "#stats button",
  "#analytics > section",
  "#refresh",
  ".save-style",
  "#publish-style",
  "#editor .primary",
  "#login .primary",
  "#root .shadowx-card",
  "#root .orbit",
  "#root .actions > *",
  "#root header button",
  "#root .contact-panel :is(button,a)",
  "#root [role=dialog] :is(button,a)",
].join(",");
const running = new Map();
function stop(element) {
  running.get(element)?.cancel();
  running.delete(element);
}
export function clearDepth() {
  hovered = null;
  last = flat;
  for (const el of running.keys()) stop(el);
}
quiet.addEventListener("change", clearDepth);
function animate(el, frames, duration, hold = false) {
  if (!el.animate || quiet.matches) return;
  stop(el);
  const animation = el.animate(
    frames.map((transform) => ({ transform, composite: "add" })),
    { duration, easing: "ease-out", fill: hold ? "forwards" : "none" },
  );
  running.set(el, animation);
  if (!hold)
    animation.onfinish = () => {
      if (running.get(el) === animation) running.delete(el);
    };
}
const plane = (x, y, z = 0, scale = 1) =>
  `perspective(650px) rotateX(${x}deg) rotateY(${y}deg) translateZ(${z}px) scale(${scale})`;
const flat = plane(0, 0);
const mode = (el) => el.closest("[data-effect]")?.dataset.effect;
let hovered = null;
let last = flat;
function leave() {
  if (hovered) animate(hovered, [last, flat], 260);
  hovered = null;
  last = flat;
}
document.addEventListener(
  "pointermove",
  (e) => {
    if (
      quiet.matches ||
      e.pointerType !== "mouse" ||
      !e.target.closest('[data-effect="tilt"]')
    )
      return;
    const el = e.target.closest(targets);
    if (el !== hovered) leave();
    if (!el || mode(el) !== "tilt") return;
    const r = el.getBoundingClientRect();
    const limit = el.offsetWidth > 300 ? 8 : 15;
    const angle = (f) => Math.max(-1, Math.min(1, 2 * f - 1)) * limit;
    const next = plane(
      -angle((e.clientY - r.top) / r.height),
      angle((e.clientX - r.left) / r.width),
      7,
    );
    if (next === last) return;
    hovered = el;
    animate(el, [last, next], 95, true);
    last = next;
  },
  { passive: true },
);
document.addEventListener("pointerout", (e) => {
  if (hovered && !hovered.contains(e.relatedTarget)) leave();
});
function pulse(el, effect) {
  const frames =
    effect === "press"
      ? [flat, plane(-18, 0, -30, 0.94), plane(6, 0, 6), flat]
      : [flat, plane(9, -14, 12), plane(-5, 8, 5), flat];
  animate(el, frames, effect === "press" ? 510 : 760);
}
function activate(event) {
  if (quiet.matches) return;
  const el = event.target.closest(targets);
  if (!el) return;
  const effect = mode(el);
  if (effect !== "press" && effect !== "tilt") return;
  if (effect === "tilt" && event.pointerType === "mouse") return;
  pulse(el, effect);
  if (el.matches(".sample-button"))
    pulse(el.closest(".sample").querySelector(".sample-art"), effect);
}
document.addEventListener("pointerdown", activate, { passive: true });
document.addEventListener("keydown", (e) => {
  if (!e.repeat && (e.key === "Enter" || e.key === " ")) activate(e);
});
