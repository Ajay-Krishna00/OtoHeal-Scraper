import React, { useState, useEffect } from 'react';
import { Terminal, Volume2, VolumeX, Tv, Zap, ShieldCheck, Copy, Check } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

interface NavbarProps {
  crtEnabled: boolean;
  onToggleCrt: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ crtEnabled, onToggleCrt, activeTab, onSelectTab }) => {
  const [isMuted, setIsMuted] = useState(soundEngine.getIsMuted());
  const [time, setTime] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { hour12: false }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleCopyCode = () => {
    soundEngine.playChirp();
    navigator.clipboard.writeText('wemakedevs');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const navTabs = [
    { id: 'hud', label: '01 / SCRAPER HUD', desc: 'Collectors' },
    { id: 'healer', label: '02 / AUTO-HEALER', desc: 'Self-Repair' },
    { id: 'radar', label: '03 / DATA RADAR', desc: 'Live Stream' },
    { id: 'rag', label: '04 / RAG AI HUB', desc: 'Chat Knowledge' },
    { id: 'terminal', label: '05 / BDATA CLI', desc: 'Terminal' },
    { id: 'export', label: '06 / CI/CD & SDK', desc: 'Developer' },
  ];

  return (
    <header className="border-b-4 border-arcade-border bg-arcade-panel sticky top-0 z-50 shadow-pixel-dark">
      {/* Top Banner / Promo Strip */}
      <div className="bg-arcade-card border-b-2 border-arcade-border px-4 py-1.5 flex flex-wrap items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-amber-bright font-bold">
            <Zap className="w-3.5 h-3.5 text-amber-primary animate-pulse" />
            <span>BRIGHT DATA SCRAPER STUDIO</span>
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-300">
            Promo: <strong className="text-amber-glow font-mono">wemakedevs</strong> ($50 Credits)
          </span>
          <button
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1 bg-amber-primary/20 hover:bg-amber-primary/30 text-amber-bright border border-amber-dark/60 px-1.5 py-0.5 text-[10px] uppercase transition-colors"
          >
            {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copiedCode ? 'COPIED' : 'COPY CODE'}</span>
          </button>
        </div>

        <div className="flex items-center gap-4 text-slate-400">
          <div className="hidden md:flex items-center gap-2">
            <span className="w-2 h-2 rounded-none bg-cyan-bright animate-ping" />
            <span className="text-cyan-bright font-mono text-[11px]">WATCHDOG ACTIVE</span>
          </div>
          <span className="font-mono text-amber-bright/90 bg-arcade-bg px-2 py-0.5 border border-arcade-border">
            UTC {time}
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center justify-between">
          <div 
            onClick={() => { soundEngine.playChirp(); onSelectTab('hud'); }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-amber-primary border-2 border-amber-glow shadow-pixel-dark flex items-center justify-center text-arcade-bg font-pixel text-lg font-bold group-hover:bg-amber-bright transition-colors">
              Ω
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-base sm:text-lg text-amber-primary tracking-tight group-hover:text-amber-bright">
                  OTO-HEAL
                </span>
                <span className="font-silkscreen text-xs bg-cyan-dark/40 text-cyan-bright border border-cyan-primary px-1.5 py-0.5">
                  SCRAPER v2.4
                </span>
              </div>
              <p className="font-mono text-[11px] text-slate-400">
                Autonomous Self-Healing Web Intelligence
              </p>
            </div>
          </div>

          {/* Mobile Sound & CRT Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleCrt}
              className={`p-2 border ${crtEnabled ? 'border-amber-primary bg-amber-primary/20 text-amber-bright' : 'border-arcade-border bg-arcade-card text-slate-400'}`}
              title="Toggle CRT Scanlines"
            >
              <Tv className="w-4 h-4" />
            </button>
            <button
              onClick={handleToggleSound}
              className={`p-2 border ${!isMuted ? 'border-cyan-primary bg-cyan-primary/20 text-cyan-bright' : 'border-arcade-border bg-arcade-card text-slate-400'}`}
              title="Toggle 8-Bit Audio"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => { soundEngine.playChirp(); onToggleCrt(); }}
            className={`pixel-btn ${crtEnabled ? 'pixel-btn-amber' : 'pixel-btn-dark'} text-[11px] gap-1.5`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span>CRT SCANLINES: {crtEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={handleToggleSound}
            className={`pixel-btn ${!isMuted ? 'pixel-btn-cyan' : 'pixel-btn-dark'} text-[11px] gap-1.5`}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>8-BIT SFX: {!isMuted ? 'ON' : 'MUTED'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-t-2 border-arcade-border bg-arcade-bg/80 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playChirp();
                  onSelectTab(tab.id);
                }}
                className={`px-3.5 py-2 font-silkscreen text-xs whitespace-nowrap transition-all border-b-2 ${
                  isActive
                    ? 'border-amber-primary bg-arcade-panel text-amber-bright shadow-pixel-glow-amber font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-arcade-panel/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
