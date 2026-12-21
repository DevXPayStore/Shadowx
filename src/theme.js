const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
const key = "shadowx-theme";
let preference;
try {
  preference = localStorage.getItem(key);
} catch {}

function applyTheme() {
  const dark =
    preference === "dark" || (preference !== "light" && system.matches);
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#0b0b14"
    : "#f6f7ff";
}
applyTheme();
system.addEventListener("change", applyTheme);
window.addEventListener("storage", (event) => {
  if (event.key === key || event.key === null) {
    preference = event.newValue;
    applyTheme();
  }
});
window.toggleAppearance = () => {
  preference = root.classList.contains("dark") ? "light" : "dark";
  try {
    localStorage.setItem(key, preference);
  } catch {}
  applyTheme();
  window.dispatchEvent(new Event("shadowx:theme-toggle"));
};
