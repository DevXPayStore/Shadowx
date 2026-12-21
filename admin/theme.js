const root = document.documentElement;
function setMode(mode) {
  root.classList.toggle("dark", mode === "dark");
  document.querySelector("meta[name=theme-color]").content =
    mode === "dark" ? "#080809" : "#f5f5fa";
}
let mode = "dark";
try {
  mode = localStorage.getItem("shadowx-admin-theme") || mode;
} catch {}
setMode(mode);
window.toggleAppearance = () => {
  mode = mode === "dark" ? "light" : "dark";
  setMode(mode);
  try {
    localStorage.setItem("shadowx-admin-theme", mode);
  } catch {}
};
