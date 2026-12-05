(() => {
  try {
    const mode = localStorage.getItem("thal-mode") || "light";
    const savedPalette = localStorage.getItem("thal-palette");

    const palettes = {
      light: ["warm", "cool", "natural", "rose", "lavender", "sandstone"],
      dark: ["neon", "forest", "ember", "rosewood", "amethyst", "dune"],
    };

    const fallback = mode === "dark" ? "neon" : "warm";
    const palette = palettes[mode]?.includes(savedPalette)
      ? savedPalette
      : fallback;

    document.documentElement.dataset.mode = palettes[mode] ? mode : "light";

    document.documentElement.dataset.palette = palettes[mode]
      ? palette
      : "warm";
  } catch {
    document.documentElement.dataset.mode = "light";
    document.documentElement.dataset.palette = "warm";
  }
})();
