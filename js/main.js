const root = document.documentElement;
const themeButton = document.querySelector(".theme-button");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "carlos-gama-tema";

function updateThemeButton() {
  const isDark = root.dataset.theme === "dark"
    || (root.dataset.theme === undefined && systemTheme.matches);

  themeButton.setAttribute("aria-pressed", String(isDark));
}

try {
  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
} catch {
  // El selector de tema funciona aunque el navegador bloquee el almacenamiento.
}

updateThemeButton();
themeButton.hidden = false;

systemTheme.addEventListener("change", updateThemeButton);

themeButton.addEventListener("click", () => {
  const isDark = themeButton.getAttribute("aria-pressed") === "true";
  root.dataset.theme = isDark ? "light" : "dark";
  updateThemeButton();

  try {
    localStorage.setItem(storageKey, root.dataset.theme);
  } catch {
    // La selección se mantiene mientras la página esté abierta.
  }
});
