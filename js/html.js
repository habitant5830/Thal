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
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const paletteSelect = document.getElementById("theme-palette");

const palettes = {
  light: ["warm", "cool", "natural", "rose", "lavender", "sandstone"],
  dark: ["neon", "forest", "ember", "rosewood", "amethyst", "dune"],
};

const matchingPalette = {
  warm: "neon",
  cool: "forest",
  natural: "ember",
  rose: "rosewood",
  lavender: "amethyst",
  sandstone: "dune",

  neon: "warm",
  forest: "cool",
  ember: "natural",
  rosewood: "rose",
  amethyst: "lavender",
  dune: "sandstone",
};

function updatePaletteOptions(mode, selectedPalette) {
  paletteSelect.innerHTML = "";

  palettes[mode].forEach((palette) => {
    const option = document.createElement("option");
    option.value = palette;
    option.textContent = palette.charAt(0).toUpperCase() + palette.slice(1);

    paletteSelect.appendChild(option);
  });

  paletteSelect.value = selectedPalette;
}

function saveTheme(mode, palette) {
  root.dataset.mode = mode;
  root.dataset.palette = palette;

  themeToggle.textContent = mode === "light" ? "☀" : "☾";
  themeToggle.setAttribute(
    "aria-label",
    mode === "light" ? "Switch to dark mode" : "Switch to light mode",
  );

  updatePaletteOptions(mode, palette);

  localStorage.setItem("thal-mode", mode);
  localStorage.setItem("thal-palette", palette);
}

// Read the initial theme
let currentMode = root.dataset.mode || "light";
let currentPalette = root.dataset.palette || "warm";

updatePaletteOptions(currentMode, currentPalette);

// Switch appearance
themeToggle.addEventListener("click", () => {
  const newMode = currentMode === "light" ? "dark" : "light";
  const newPalette = matchingPalette[currentPalette];

  currentMode = newMode;
  currentPalette = newPalette;

  saveTheme(currentMode, currentPalette);
});

// Change colour scheme
paletteSelect.addEventListener("change", () => {
  currentPalette = paletteSelect.value;
  saveTheme(currentMode, currentPalette);
});

// Set the initial button state
themeToggle.textContent = currentMode === "light" ? "☀" : "☾";
themeToggle.setAttribute(
  "aria-label",
  currentMode === "light" ? "Switch to dark mode" : "Switch to light mode",
);
