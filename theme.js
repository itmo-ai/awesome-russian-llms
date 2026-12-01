// Runs before the stylesheet to avoid a flash of the wrong theme.
(() => {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const allowed = ["system", "light", "dark"];
  let preference = "system";
  try {
    const saved = localStorage.getItem("theme");
    if (allowed.includes(saved)) preference = saved;
  } catch { /* Storage can be disabled; switching still works in this tab. */ }

  function syncPictures() {
    const theme = document.documentElement.dataset.theme;
    for (const source of document.querySelectorAll("picture source[media]")) {
      const scheme = source.dataset.scheme || source.media.match(/prefers-color-scheme:\s*(dark|light)/)?.[1];
      if (!scheme) continue;
      source.dataset.scheme = scheme;
      source.media = scheme === theme ? "all" : "not all";
    }
  }

  function apply() {
    const resolved = preference === "system" ? (system.matches ? "dark" : "light") : preference;
    document.documentElement.dataset.theme = resolved;
    const control = document.getElementById("theme-toggle");
    if (control) {
      const label = resolved === "dark" ? "Включить светлую тему" : "Включить тёмную тему";
      control.setAttribute("aria-label", label);
      control.title = label;
    }
    syncPictures();
  }

  window.siteTheme = { syncPictures };
  apply();
  system.addEventListener("change", () => { if (preference === "system") apply(); });
  window.addEventListener("storage", (event) => {
    if (event.key === "theme" || event.key === null) {
      preference = allowed.includes(event.newValue) ? event.newValue : "system";
      apply();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    const control = document.getElementById("theme-toggle");
    apply();
    control.addEventListener("click", () => {
      preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", preference);
      } catch { /* No persistent storage is required. */ }
      apply();
    });
  });
})();
