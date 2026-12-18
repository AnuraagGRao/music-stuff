import { useTheme } from '../hooks/useTheme'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Palette } from 'lucide-react'

/**
 * Theme Switcher Component
 * Popup menu to switch between available themes
 */
export function ThemeSwitcher() {
  const { theme, setTheme, availableThemes } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const themes = availableThemes()
  
  const currentTheme = themes.find(t => t.id === theme)
  
  const handleThemeChange = (themeId: string) => {
    setTheme(themeId)
    setIsOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Theme: ${currentTheme?.name ?? 'Choose theme'}`}
        className="flex items-center gap-2 px-3 py-1.5 bg-[#141519] hover:bg-white/10 text-emerald-400 rounded-lg text-sm font-medium transition-colors cursor-pointer border border-white/10"
      >
        <Palette className="size-4" />
        <span className="hidden sm:inline">{currentTheme?.name}</span>
        <ChevronDown className="size-3.5" />
      </button>

      {isOpen && createPortal(
        <>
          {/* Backdrop - close on click */}
          <div 
            className="fixed inset-0 z-[9998] bg-black/50 pointer-events-auto"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Popup Menu */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] bg-[#0e0f14] border border-white/10 rounded-xl pointer-events-auto min-w-80 max-w-96 max-h-[90vh] overflow-hidden flex flex-col">
            <div className="bg-[#141519] px-4 py-3 border-b border-white/10 flex-shrink-0">
              <h3 className="text-white font-semibold text-center">Choose a theme</h3>
            </div>
            
            <div className="overflow-y-auto flex-1">
              {themes.map((themeOption) => (
                <button
                  key={themeOption.id}
                  type="button"
                  onClick={() => handleThemeChange(themeOption.id)}
                  className={`w-full text-left px-4 py-3 transition-colors whitespace-nowrap hover:bg-white/[0.06] pointer-events-auto ${
                    theme === themeOption.id
                      ? 'bg-emerald-500 text-black font-medium'
                      : 'text-slate-300'
                  }`}
                >
                  {themeOption.name}
                </button>
              ))}
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  )
}

