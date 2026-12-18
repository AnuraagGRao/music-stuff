import { useState } from 'react';
import { X, Disc3 } from 'lucide-react';

interface KaiBeaconProps {
  isPlaying: boolean;
}

export function KaiBeacon({ isPlaying }: KaiBeaconProps) {
  const [isOpen, setIsOpen] = useState(false);
  const djLines = [
    'Press Space to play or pause.',
    'Use J and L to move between tracks.',
  ];
  const [lineIdx, setLineIdx] = useState(0);

  const handleToggle = () => {
    if (!isOpen) {
      setLineIdx((prev) => (prev + 1) % djLines.length);
    }
    setIsOpen(!isOpen);
  };

  return (
    <aside aria-label="Player tips" className="fixed bottom-24 right-5 z-40 flex flex-col items-end pointer-events-none select-none">
      {isOpen && (
        <div className="pointer-events-auto mb-3 w-72 max-w-[calc(100vw-2.5rem)] p-4 rounded-xl bg-[#0e0f14] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-sm font-semibold text-white">
            <span>Kai · Player tips</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              aria-label="Close player tips"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{djLines[lineIdx]}</p>
        </div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#0e0f14] hover:bg-[#181a1f] border border-white/10 text-white transition-colors cursor-pointer"
        title={isOpen ? 'Close player tips' : 'Open player tips'}
      >
        <Disc3 className="size-5 text-emerald-400" />
        <div className="flex flex-col text-left">
          <span className="text-xs font-semibold leading-tight">Kai</span>
          <span className="text-[0.65rem] text-slate-400 leading-tight">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
      </button>
    </aside>
  );
}
