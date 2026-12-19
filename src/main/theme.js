'use strict';
// Single source of truth for Nevix's visual identity. Served to every UI and internal page as
// nevix://res/tokens.css and used by the main process (window background, reader mode).
// Palette: Black, Dark Silver, Onyx, Deep Gray Silver, white text; danger red #783124 only for danger/blocking.

const DARK = {
  'color-background': '#000000',            // Black
  'color-surface': '#0E0F10',
  'color-surface-secondary': '#1A1C1D',     // Onyx (darkened for panels)
  'color-surface-tertiary': '#2A2D2F',
  'color-border': '#3D4043',                // Deep Gray Silver
  'color-text': '#FFFFFF',
  'color-text-secondary': '#A4A8AC',        // Dark Silver
  'color-primary': '#A4A8AC',
  'color-on-primary': '#000000',
  'color-primary-text': '#D3D6D9',
  'color-danger': '#783124',
  'color-danger-text': '#E58F7D',
  'color-on-danger': '#FFFFFF',
  'color-warning': '#C99A4E',
  'color-success': '#74B08D',
  'color-scrim': 'rgba(0, 0, 0, .7)',
};

const LIGHT = {
  'color-background': '#E9EAEB',
  'color-surface': '#F6F6F7',
  'color-surface-secondary': '#DCDDDF',
  'color-surface-tertiary': '#CBCDD0',
  'color-border': '#B3B6BA',
  'color-text': '#000000',
  'color-text-secondary': '#4A4D52',
  'color-primary': '#353839',
  'color-on-primary': '#FFFFFF',
  'color-primary-text': '#1A1C1D',
  'color-danger': '#783124',
  'color-danger-text': '#8E3322',
  'color-on-danger': '#FFFFFF',
  'color-warning': '#8A6016',
  'color-success': '#2F7A4D',
  'color-scrim': 'rgba(0, 0, 0, .35)',
};

// Private windows: pure black ground with deeper panels so they're unmistakable.
const PRIVATE = {
  'color-background': '#000000',
  'color-surface': '#070808',
  'color-surface-secondary': '#121314',
  'color-surface-tertiary': '#1E2021',
  'color-border': '#2E3133',
};

const FONT_UI = `system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif`;
const FONT_MONO = `ui-monospace, 'Cascadia Mono', 'SF Mono', Consolas, 'Liberation Mono', monospace`;

const decl = (o) => Object.entries(o).map(([k, v]) => `--${k}:${v};`).join('');

/** Builds the stylesheet. `accent` optionally overrides the primary colour (user setting). */
function css(accent) {
  const derived = `
    --color-primary-hover: color-mix(in srgb, var(--color-primary) 82%, white);
    --color-primary-active: color-mix(in srgb, var(--color-primary) 80%, black);
    --color-primary-subtle: color-mix(in srgb, var(--color-primary) 16%, transparent);
    --color-danger-hover: color-mix(in srgb, var(--color-danger) 82%, white);
    --color-danger-subtle: color-mix(in srgb, var(--color-danger) 28%, transparent);
    --color-focus-ring: color-mix(in srgb, var(--color-primary) 55%, transparent);
    --radius-sm: 3px; --radius: 5px; --radius-lg: 8px;
    --font-ui: ${FONT_UI}; --font-mono: ${FONT_MONO};`;
  const override = accent && /^#[0-9a-f]{6}$/i.test(accent) ? `--color-primary:${accent};` : '';
  return `/* generated from src/main/theme.js */
:root{${decl(DARK)}${derived}color-scheme:dark}
@media (prefers-color-scheme: light){:root{${decl(LIGHT)}color-scheme:light}}
body.private{${decl(PRIVATE)}${decl({ 'color-text': DARK['color-text'], 'color-text-secondary': DARK['color-text-secondary'], 'color-primary': DARK['color-primary'], 'color-primary-text': DARK['color-primary-text'], 'color-on-primary': DARK['color-on-primary'] })}color-scheme:dark}
${override ? `:root{${override}}` : ''}
`;
}

module.exports = { DARK, LIGHT, PRIVATE, css, FONT_UI, FONT_MONO };
