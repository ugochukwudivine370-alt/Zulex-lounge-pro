(function () {
  const storageKey = "zulex-theme";
  let theme = "light";

  try {
    theme = localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not read the saved ZULEX theme preference:", error);
  }

  function applyTheme(nextTheme) {
    const isDark = nextTheme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
      button.querySelector(".theme-toggle-icon").textContent = isDark ? "☀" : "☾";
      button.querySelector(".theme-toggle-label").textContent = isDark ? "Light mode" : "Dark mode";
    });
  }

  applyTheme(theme);

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(theme);
        try {
          localStorage.setItem(storageKey, theme);
        } catch (error) {
          console.error("Could not save the ZULEX theme preference:", error);
        }
      });
    });
  });
})();
