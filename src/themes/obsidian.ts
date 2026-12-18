import type { Theme } from './types'

export const obsidianTheme: Theme = {
  id: 'obsidian',
  name: 'Obsidian',
  description: 'Minimal dark theme with emerald accents',
  colors: {
    bgBase: '#010102',
    bgSurface: '#0E1015',
    accentPrimary: '#10B981',
    accentSecondary: '#8A8F98',
    textPrimary: '#F7F8F8',
    textMuted: '#959AA0',
    borderColor: '#272A2E',
    shadowColor: '#000000',
  },
  spacing: { borderRadius: '8px', density: 'compact' },
  interactive: { hoverOpacity: 0.95, activeScale: 0.99, transitionDuration: '0.15s' },
  cssVariables: {
    '--theme-bg-base': '#010102',
    '--theme-bg-surface': '#0E1015',
    '--theme-accent-primary': '#10B981',
    '--theme-accent-secondary': '#8A8F98',
    '--theme-text-primary': '#F7F8F8',
    '--theme-text-muted': '#959AA0',
    '--theme-border': '#272A2E',
    '--theme-shadow': '#000000',
    '--theme-border-radius': '8px',
  },
}

export const obsidianCss = `
html[data-theme="obsidian"] { background: #010102; }
body[data-theme="obsidian"], [data-theme="obsidian"] {
  background-color: #010102 !important;
  color: #F7F8F8 !important;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
}
[data-theme="obsidian"] main { background-color: #010102 !important; }
[data-theme="obsidian"] aside {
  background-color: #0E1015 !important;
  border-right: 1px solid #272A2E !important;
}
[data-theme="obsidian"] section {
  background-color: #0E1015 !important;
  border: 1px solid #272A2E !important;
  border-radius: 8px !important;
}
[data-theme="obsidian"] input, [data-theme="obsidian"] textarea {
  background-color: #0E1015 !important;
  color: #F7F8F8 !important;
  border: 1px solid #272A2E !important;
  border-radius: 6px !important;
}
[data-theme="obsidian"] input:focus, [data-theme="obsidian"] textarea:focus {
  border-color: #10B981 !important;
  outline: none !important;
}
[data-theme="obsidian"] input::placeholder { color: #959AA0 !important; }
[data-theme="obsidian"] input[type="range"] { accent-color: #10B981 !important; }
`
