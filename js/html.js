// header
const header = `
  <header>
    <button
      class="menu-toggle"
      id="menu-toggle"
      type="button"
      aria-label="Open navigation"
      aria-controls="header-menu"
      aria-expanded="false"
    >
      <img src="/images/sidebar.png" alt="" class="sidebar-icon" />
    </button>

    <div class="header-actions">
      <button
        id="theme-toggle"
        type="button"
        aria-label="Switch to dark mode"
        title="Switch appearance"
      >
        ☀
      </button>

      <select id="theme-palette" aria-label="Colour scheme">
      </select>
    </div>

    <button
      class="nav-backdrop"
      id="nav-backdrop"
      type="button"
      aria-label="Close navigation"
      tabindex="-1"
    ></button>

    <div class="header-menu" id="header-menu">
      <button
        class="drawer-close"
        id="drawer-close"
        type="button"
        aria-label="Close navigation"
      >
        ×
      </button>

      <a href="/index.html" class="sidebar-brand">
        <img src="/images/header-logo.png" alt="" />
        <h1>THAL</h1>
      </a>

      <nav class="nav-items" aria-label="Main navigation">
        <div class="nav-menu-items">
          <a href="/index.html">
            <img src="/images/home.png" alt="home" />
            <p>Home</p>
          </a>
        </div>  
      
        <div class="nav-menu-items">
          <a href="/profile.html">
            <img src="/images/user.png" alt="profile" />
            <p>Profile</p>
          </a>
        </div>  
        
        <div class="nav-menu-items">
          <a href="/posts.html">
            <img src="/images/notes.png" alt="posts" />
            <p>Posts</p>
          </a>
        </div>

        <div class="nav-menu-items">
          <a href="/projects.html">
            <img src="/images/projects.png" alt="projects" />
            <p>Projects</p>
          </a>
        </div>

        <div class="nav-menu-items">
          <a href="/contact.html">
            <img src="/images/contact.png" alt="contact" />
            <p>Contact</p>
          </a>
        </div>
      </nav>
    </div>
  </header>
`;

const headerPlace = document.getElementById("header");
headerPlace.innerHTML = header;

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

// footer
const footer = `
<footer>
  <div>
    <div class="copyright-section">
      <p>
        <img
          class="copyright-logo"
          src="/images/copyright.png"
          alt="copyright"
        />
        2026|Thal
      </p>
    </div>
    <a href="/privacy.html">Privacy Policy</a>
  </div>
</footer>
`;

const footerPlace = document.getElementById("footer");
footerPlace.innerHTML = footer;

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

  const families = new Map();

  themes.forEach((theme) => {
    if (!families.has(theme.family)) {
      families.set(theme.family, []);
    }

    families.get(theme.family).push(theme);
  });

  families.forEach((familyThemes, familyName) => {
    const group = document.createElement("optgroup");
    group.label = familyName;

    familyThemes.forEach((theme) => {
      const option = document.createElement("option");

      option.value = theme.id;
      option.textContent =
        currentMode === "light" ? theme.lightName : theme.darkName;

      group.appendChild(option);
    });

    paletteSelect.appendChild(group);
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
