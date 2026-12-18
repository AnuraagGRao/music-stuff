import type { Theme } from './types'

export const cyberTheme: Theme = {
  id: 'cyber',
  name: 'Cyber',
  description: 'Dark surfaces with emerald accents',
  colors: {
    bgBase: '#0B0C0E',
    bgSurface: '#141619',
    accentPrimary: '#10B981',
    accentSecondary: '#8A8F98',
    textPrimary: '#F8FAFC',
    textMuted: '#A0A5AB',
    borderColor: '#2C2E31',
    shadowColor: '#000000',
  },
  spacing: { borderRadius: '16px', density: 'normal' },
  interactive: { hoverOpacity: 0.95, activeScale: 0.98, transitionDuration: '0.2s' },
  cssVariables: {
    '--theme-bg-base': '#0B0C0E',
    '--theme-bg-surface': '#141619',
    '--theme-accent-primary': '#10B981',
    '--theme-accent-secondary': '#8A8F98',
    '--theme-text-primary': '#F8FAFC',
    '--theme-text-muted': '#A0A5AB',
    '--theme-border': '#2C2E31',
    '--theme-shadow': '#000000',
    '--theme-border-radius': '16px',
  },
}

export const cyberCss = `
html[data-theme="cyber"] { background: #0B0C0E; }
body[data-theme="cyber"], [data-theme="cyber"] {
  background-color: #0B0C0E !important;
  color: #F8FAFC !important;
}
[data-theme="cyber"] main { background-color: #0B0C0E !important; }
[data-theme="cyber"] aside {
  background-color: #0E1012 !important;
  border-right: 1px solid #2C2E31 !important;
}
[data-theme="cyber"] section {
  background-color: #141619 !important;
  border: 1px solid #2C2E31 !important;
  border-radius: 14px !important;
}
[data-theme="cyber"] input, [data-theme="cyber"] textarea {
  background-color: #0E1012 !important;
  color: #F8FAFC !important;
  border: 1px solid #2C2E31 !important;
  border-radius: 10px !important;
}
[data-theme="cyber"] input:focus, [data-theme="cyber"] textarea:focus {
  border-color: #10B981 !important;
  outline: none !important;
}
[data-theme="cyber"] input::placeholder { color: #A0A5AB !important; }
[data-theme="cyber"] input[type="range"] { accent-color: #10B981 !important; }
`
