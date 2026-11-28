import { BACKGROUNDS, STORAGE_KEYS } from './palettes';

/*
 * Inline script that applies stored visitor preferences before first paint (no flash of the wrong theme):
 * color scheme override, palette (and custom tone variables), and the background lines.
 * Without a stored background, one is picked at random on every visit.
 */
export const THEME_SCRIPT = `(function () {
  var root = document.documentElement;
  root.setAttribute('data-js', '');
  var backgrounds = ${JSON.stringify(BACKGROUNDS)};
  var background = null;
  try {
    document.querySelector('meta[name="color-scheme"]').content = localStorage.getItem('${STORAGE_KEYS.colorScheme}') || 'light dark';
    var palette = localStorage.getItem('${STORAGE_KEYS.palette}');
    if (palette) root.dataset.palette = palette;
    if (palette === 'custom') {
      var custom = JSON.parse(localStorage.getItem('${STORAGE_KEYS.customPalette}') || '{}');
      for (var name in custom) root.style.setProperty('--palette-' + name, custom[name]);
    }
    background = localStorage.getItem('${STORAGE_KEYS.background}');
  } catch (error) {}
  root.dataset.background = backgrounds.indexOf(background) !== -1
    ? background
    : backgrounds[Math.floor(Math.random() * backgrounds.length)];
})();`;
