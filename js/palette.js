(() => {
  const root = document.documentElement;
  const themes = window.THAL_THEMES || [];

  const savedMode = localStorage.getItem("thal-mode");
  const mode = savedMode === "dark" ? "dark" : "light";

  const savedPalette = localStorage.getItem("thal-palette");

  const activeTheme =
    themes.find((theme) => theme[`${mode}Palette`] === savedPalette) ||
    themes[0];

  function applyTheme(themeId, selectedMode, save = true) {
    const theme = themes.find((item) => item.id === themeId);

    if (!theme) return;

    const palette = theme[`${selectedMode}Palette`];

    Object.entries(theme[selectedMode]).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });

    root.dataset.mode = selectedMode;
    root.dataset.palette = palette;
    root.style.colorScheme = selectedMode;

    if (save) {
      localStorage.setItem("thal-mode", selectedMode);
      localStorage.setItem("thal-palette", palette);
    }

    window.THAL_THEME_STATE = {
      mode: selectedMode,
      themeId: theme.id,
    };
  }

  window.THAL_APPLY_THEME = applyTheme;

  applyTheme(activeTheme.id, mode);
})();
