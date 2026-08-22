import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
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
    <header className="border-b-2 border-slate-700 bg-[#111827] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Brand & Logo */}
        <div 
          onClick={() => { soundEngine.playChirp(); onSelectTab('hud'); }}
          className="flex items-center gap-4 cursor-pointer select-none group"
        >
          <div className="w-12 h-12 bg-yellow-400 border-2 border-yellow-200 shadow-md flex items-center justify-center text-black font-pixel text-2xl font-bold group-hover:bg-yellow-300 transition-colors">
            Ω
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="font-pixel text-xl sm:text-2xl text-yellow-400 tracking-tight font-bold group-hover:text-yellow-300">
                OTO-HEAL
              </span>
              <span className="font-silkscreen text-xs bg-slate-800 text-white font-bold border border-slate-600 px-2 py-0.5">
                v2.4
              </span>
            </div>
            <p className="font-sans text-sm text-slate-300 font-medium mt-0.5">
              Autonomous Self-Healing Web Scraper & Intelligence Matrix
            </p>
          </div>
        </div>

        {/* Status & Sound */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2.5 bg-slate-800 border-2 border-slate-700 px-3.5 py-2 font-mono text-xs text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse" />
            <span className="font-bold text-yellow-400">WATCHDOG ACTIVE</span>
            <span className="text-slate-500">|</span>
            <span className="text-white font-bold">{time} UTC</span>
          </div>

          <button
            onClick={handleToggleSound}
            className={`pixel-btn ${!isMuted ? 'pixel-btn-yellow' : 'pixel-btn-dark'} text-xs gap-2 py-2 px-3.5`}
            title="Toggle 8-bit sound effects"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline font-bold">{!isMuted ? 'SFX: ON' : 'SFX: MUTED'}</span>
          </button>
        </div>
      </div>

      {/* Clean High-Contrast Nav Tabs */}
      <div className="border-t border-slate-700 bg-[#0B0F19] px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-2.5 scrollbar-none">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playChirp();
                  onSelectTab(tab.id);
                }}
                className={`px-6 py-3 font-silkscreen text-xs sm:text-sm transition-all border-b-2 ${
                  isActive
                    ? 'border-yellow-400 bg-[#1E293B] text-yellow-300 font-bold shadow-sm'
                    : 'border-transparent text-slate-300 hover:text-white hover:bg-slate-800'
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
