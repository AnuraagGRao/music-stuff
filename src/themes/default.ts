import type { Theme } from './types'

/**
 * Default Dark Theme
 * Clean, minimal dark mode for the music player
 */
export const defaultTheme: Theme = {
  id: 'default',
  name: 'Default Dark',
  description: 'Clean, minimal dark theme',
  colors: {
    bgBase: '#0b0c0e',
    bgSurface: '#141619',
    accentPrimary: '#10b981',
    accentSecondary: '#8a8f98',
    textPrimary: '#f1f5f9',
    textMuted: '#94a3b8',
    borderColor: '#2c2e31',
    shadowColor: '#000000',
  },
  spacing: {
    borderRadius: '0.5rem',
    density: 'normal',
  },
  interactive: {
    hoverOpacity: 0.9,
    activeScale: 0.98,
    transitionDuration: '0.2s',
  },
  cssVariables: {
    '--theme-bg-base': '#0b0c0e',
    '--theme-bg-surface': '#141619',
    '--theme-accent-primary': '#10b981',
    '--theme-accent-secondary': '#8a8f98',
    '--theme-text-primary': '#f1f5f9',
    '--theme-text-muted': '#94a3b8',
    '--theme-border': '#2c2e31',
    '--theme-shadow': '#000000',
    '--theme-border-radius': '0.5rem',
    '--theme-font-mono': "'Fira Code', monospace",
  },
}

/**
 * CSS template for Default Dark theme
 */
export const defaultCss = `
html[data-theme="default"] {
  background: #0b0c0e;
}

body[data-theme="default"],
[data-theme="default"] {
  background-color: #0b0c0e !important;
  color: #f1f5f9 !important;
}

[data-theme="default"] main {
  background-color: #0b0c0e !important;
}

/* Sidebar */
[data-theme="default"] aside,
[data-theme="default"] [role="navigation"] {
  background-color: #0b0c0e !important;
  border-right: 1px solid #2c2e31 !important;
}

/* Sections */
[data-theme="default"] section {
  background-color: #141619 !important;
}

/* Grid items */
[data-theme="default"] .grid,
[data-theme="default"] [role="row"] {
  background-color: #141619 !important;
  border-color: #2c2e31 !important;
}

/* Text colors */
[data-theme="default"] .text-gray-300 {
  color: #cbd5e1 !important;
}

[data-theme="default"] .text-gray-400 {
  color: #94a3b8 !important;
}

[data-theme="default"] .text-white,
[data-theme="default"] .text-gray-100 {
  color: #f1f5f9 !important;
}

/* Accent colors */
[data-theme="default"] .text-cyan-400,
[data-theme="default"] .text-indigo-400 {
  color: #10b981 !important;
}

[data-theme="default"] .border-cyan-500,
[data-theme="default"] .border-indigo-500 {
  border-color: #10b981 !important;
}

[data-theme="default"] .bg-cyan-500,
[data-theme="default"] .bg-indigo-500 {
  background-color: #10b981 !important;
  color: #ffffff !important;
}

/* Active states */
[data-theme="default"] [aria-current="true"],
[data-theme="default"] .active {
  background-color: #10b981 !important;
  color: #ffffff !important;
}

/* Player */
[data-theme="default"] .bg-gray-900 {
  background-color: #0b0c0e !important;
}

[data-theme="default"] .bg-gray-800 {
  background-color: #141619 !important;
}

[data-theme="default"] .border-gray-700 {
  border-color: #2c2e31 !important;
}

/* Input */
[data-theme="default"] input,
[data-theme="default"] textarea {
  background-color: #141619 !important;
  color: #f1f5f9 !important;
  border-color: #2c2e31 !important;
}

[data-theme="default"] input::placeholder {
  color: #94a3b8 !important;
}
`
