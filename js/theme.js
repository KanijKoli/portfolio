/*
  Dark / light theme switch. Dark is the default.
  Loaded in <head> (not deferred) so the saved theme applies before the page paints.
*/
(() => {
  const KEY = "kf-theme";
  const root = document.documentElement;
  let theme = "dark";
  try { if (localStorage.getItem(KEY) === "light") theme = "light"; } catch { /* storage blocked: stay dark */ }

  const LABELS = {
    en: { light: "Switch to light mode", dark: "Switch to dark mode" },
    de: { light: "Zum hellen Design wechseln", dark: "Zum dunklen Design wechseln" }
  };

  function label() {
    const lang = (window.i18n && window.i18n.lang) || "en";
    const text = LABELS[lang][theme === "dark" ? "light" : "dark"];
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.setAttribute("aria-label", text);
      b.setAttribute("title", text);
    });
  }

  function apply() {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#FFFFFF" : "#1F1E1D");
    label();
  }

  apply();

  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY, theme); } catch { /* ignore */ }
    apply();
  });

  document.addEventListener("DOMContentLoaded", () => {
    apply();
    if (window.i18n) window.i18n.onChange(label);
  });
})();
