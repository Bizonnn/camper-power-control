"use strict";

// No cookies, browser storage, network requests or third-party code.
const themeButton = document.getElementById("theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let chosenTheme = null;

function updateThemeButton() {
  const dark = chosenTheme ? chosenTheme === "dark" : systemTheme.matches;
  themeButton.textContent = dark ? "Light theme" : "Dark theme";
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}

if (themeButton) {
  themeButton.hidden = false;
  updateThemeButton();
  themeButton.addEventListener("click", () => {
    const dark = chosenTheme ? chosenTheme === "dark" : systemTheme.matches;
    chosenTheme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = chosenTheme;
    updateThemeButton();
  });
  systemTheme.addEventListener("change", updateThemeButton);
}
