// Mobile navigation drawer
const menuToggle = document.getElementById("menu-toggle");
const headerMenu = document.getElementById("header-menu");
const drawerClose = document.getElementById("drawer-close");
const navBackdrop = document.getElementById("nav-backdrop");

function openDrawer() {
  headerMenu.classList.add("is-open");
  navBackdrop.classList.add("is-visible");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation");

  drawerClose.focus();
}

function closeDrawer() {
  headerMenu.classList.remove("is-open");
  navBackdrop.classList.remove("is-visible");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");

  menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  if (headerMenu.classList.contains("is-open")) {
    closeDrawer();
  } else {
    openDrawer();
  }
});
drawerClose.addEventListener("click", closeDrawer);
navBackdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && headerMenu.classList.contains("is-open")) {
    closeDrawer();
  }
});

headerMenu.querySelectorAll(".nav-menu-items a").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

// Theme controls
const themeToggle = document.getElementById("theme-toggle");
const paletteSelect = document.getElementById("theme-palette");
const themes = window.THAL_THEMES || [];

let currentMode = window.THAL_THEME_STATE.mode;

let activeTheme = themes.find(
  (theme) => theme.id === window.THAL_THEME_STATE.themeId,
);

function updatePaletteOptions() {
  paletteSelect.innerHTML = "";

  themes.forEach((theme) => {
    const option = document.createElement("option");

    option.value = theme.id;
    option.textContent =
      currentMode === "light" ? theme.lightName : theme.darkName;

    paletteSelect.appendChild(option);
  });

  paletteSelect.value = activeTheme.id;
}

function updateThemeControls() {
  themeToggle.textContent = currentMode === "light" ? "☀" : "☾";

  themeToggle.setAttribute(
    "aria-label",
    currentMode === "light" ? "Switch to dark mode" : "Switch to light mode",
  );

  updatePaletteOptions();
}

themeToggle.addEventListener("click", () => {
  currentMode = currentMode === "light" ? "dark" : "light";

  window.THAL_APPLY_THEME(activeTheme.id, currentMode);
  updateThemeControls();
});

paletteSelect.addEventListener("change", () => {
  activeTheme = themes.find((theme) => theme.id === paletteSelect.value);

  if (activeTheme) {
    window.THAL_APPLY_THEME(activeTheme.id, currentMode);
    updateThemeControls();
  }
});

updateThemeControls();
