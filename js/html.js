// header
const header = `
  <header>
    <a href="/index.html">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        width="30"
        height="30"
      >
        <path d="M20 8 L14 28 L24 20" />
        <path d="M44 8 L50 28 L40 20" />
        <circle cx="32" cy="32" r="12" />
        <path d="M32 44 L28 52 L36 52 Z" />
      </svg>
    </a>

    <div class="nav-items">
      <a href="/posts.html">
        <img src="/images/notes.png" alt="posts" class="header-posts" />
      </a>

      <a href="/watched.html">
        <img src="/images/watch.png" alt="watched" class="header-watched" />
      </a>

      <a href="/profile.html"
        ><img src="/images/user.png" alt="profile" class="header-profile"
      /></a>

      <button
        id="theme-toggle"
        type="button"
        aria-label="Switch to dark mode"
        title="Switch appearance"
      >
        ☀
      </button>

      <select id="theme-palette" aria-label="Colour scheme">
        <option value="warm">Warm</option>
        <option value="cool">Cool</option>
        <option value="natural">Natural</option>
      </select>
    </div>
  </header>
`;

const headerPlace = document.getElementById("header");
headerPlace.innerHTML = header;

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
  light: ["warm", "cool", "natural"],
  dark: ["neon", "forest", "ember"],
};

const matchingPalette = {
  warm: "neon",
  cool: "forest",
  natural: "ember",
  neon: "warm",
  forest: "cool",
  ember: "natural",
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
