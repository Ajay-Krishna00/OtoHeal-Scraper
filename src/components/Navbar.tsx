import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ShieldCheck, Activity } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

interface NavbarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const [isMuted, setIsMuted] = useState(soundEngine.getIsMuted());
  const [time, setTime] = useState('');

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

  const navTabs = [
    { id: 'hud', label: 'COLLECTORS' },
    { id: 'healer', label: 'AUTO-HEALER' },
    { id: 'radar', label: 'DATA RADAR' },
    { id: 'rag', label: 'RAG CHAT' },
    { id: 'terminal', label: 'TERMINAL' },
    { id: 'export', label: 'CI/CD & SDK' },
  ];

  return (
    <header className="border-b-2 border-dark-border bg-dark-surface sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand & Logo */}
        <div 
          onClick={() => { soundEngine.playChirp(); onSelectTab('hud'); }}
          className="flex items-center gap-3.5 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 bg-yellow-primary border-2 border-yellow-bright shadow-pixel-yellow flex items-center justify-center text-dark-bg font-pixel text-xl font-bold group-hover:bg-yellow-bright transition-colors">
            Ω
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-pixel text-lg sm:text-xl text-yellow-primary tracking-tight group-hover:text-yellow-bright">
                OTO-HEAL
              </span>
              <span className="font-silkscreen text-xs bg-dark-card text-zinc-light border border-dark-border px-2 py-0.5">
                v2.4
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-slate mt-0.5">
              Autonomous Self-Healing Web Intelligence
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-dark-card border border-dark-border px-3 py-1.5 font-mono text-xs text-zinc-slate">
            <span className="w-2 h-2 rounded-full bg-yellow-primary animate-pulse" />
            <span className="text-zinc-light font-bold">LIVE WATCHDOG</span>
            <span className="text-dark-border">|</span>
            <span className="text-yellow-primary font-mono">{time}</span>
          </div>

          <button
            onClick={handleToggleSound}
            className={`pixel-btn ${!isMuted ? 'pixel-btn-yellow' : 'pixel-btn-dark'} text-xs gap-2 py-2 px-3`}
            title="Toggle 8-bit sound effects"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{!isMuted ? 'SFX: ON' : 'SFX: OFF'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="border-t border-dark-border bg-dark-bg/90 px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-2 scrollbar-none">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playChirp();
                  onSelectTab(tab.id);
                }}
                className={`px-5 py-2.5 font-silkscreen text-xs transition-all border-b-2 ${
                  isActive
                    ? 'border-yellow-primary bg-dark-surface text-yellow-bright font-bold'
                    : 'border-transparent text-zinc-slate hover:text-zinc-light hover:bg-dark-surface/50'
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
