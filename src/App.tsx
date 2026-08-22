import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ScraperStudioHUD } from './components/Dashboard/ScraperStudioHUD';
import { AutoHealerMatrix } from './components/Dashboard/AutoHealerMatrix';
import { IntelligenceRadar } from './components/Dashboard/IntelligenceRadar';
import { RAGChatHub } from './components/Dashboard/RAGChatHub';
import { TerminalConsole } from './components/Dashboard/TerminalConsole';
import { DeveloperExport } from './components/Dashboard/DeveloperExport';
import { scraperEngine } from './services/scraperEngine';
import { Collector, ScrapedRecord, HealingEvent, TerminalLog } from './types/scraper';
import { Sparkles, Zap, Shield, Heart } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('hud');
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [selectedCollectorForHeal, setSelectedCollectorForHeal] = useState<string | undefined>();

  // Reactive state from scraper engine
  const [collectors, setCollectors] = useState<Collector[]>(scraperEngine.getCollectors());
  const [records, setRecords] = useState<ScrapedRecord[]>(scraperEngine.getRecords());
  const [healingHistory, setHealingHistory] = useState<HealingEvent[]>(scraperEngine.getHealingHistory());
  const [logs, setLogs] = useState<TerminalLog[]>(scraperEngine.getTerminalLogs());

  useEffect(() => {
    const unsubscribe = scraperEngine.subscribe(() => {
      setCollectors([...scraperEngine.getCollectors()]);
      setRecords([...scraperEngine.getRecords()]);
      setHealingHistory([...scraperEngine.getHealingHistory()]);
      setLogs([...scraperEngine.getTerminalLogs()]);
    });
    return unsubscribe;
  }, []);

  const handleNavigateToHealer = (collectorId: string) => {
    setSelectedCollectorForHeal(collectorId);
    setActiveTab('healer');
  };

  return (
    <div className="min-h-screen bg-arcade-bg text-slate-200 relative font-sans flex flex-col justify-between arcade-grid-bg">
      {/* CRT Scanline Shader Overlay */}
      {crtEnabled && (
        <div className="fixed inset-0 crt-overlay z-40 pointer-events-none" />
      )}

      <div>
        {/* Navigation Top Bar */}
        <Navbar
          crtEnabled={crtEnabled}
          onToggleCrt={() => setCrtEnabled(!crtEnabled)}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 py-6 relative z-10">
          {activeTab === 'hud' && (
            <ScraperStudioHUD
              collectors={collectors}
              onNavigateToHealer={handleNavigateToHealer}
            />
          )}

          {activeTab === 'healer' && (
            <AutoHealerMatrix
              collectors={collectors}
              healingHistory={healingHistory}
              selectedCollectorId={selectedCollectorForHeal}
            />
          )}

          {activeTab === 'radar' && (
            <IntelligenceRadar
              records={records}
            />
          )}

          {activeTab === 'rag' && (
            <RAGChatHub
              records={records}
            />
          )}

          {activeTab === 'terminal' && (
            <TerminalConsole
              logs={logs}
            />
          )}

          {activeTab === 'export' && (
            <DeveloperExport
              collectors={collectors}
            />
          )}
        </main>
      </div>

      {/* Retro Arcade Footer */}
      <footer className="border-t-2 border-arcade-border bg-arcade-panel py-6 px-4 relative z-10 mt-12 font-mono text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-amber-primary flex items-center justify-center font-pixel text-[10px] text-black font-bold">
              Ω
            </div>
            <span className="font-silkscreen text-amber-bright text-xs">
              OTO-HEAL SCRAPER
            </span>
            <span>· Built for WeMakeDevs & Bright Data Hackathon</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-400">
              Stack: <strong className="text-slate-200">React 19 + TypeScript + Scraper Studio</strong>
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-amber-glow font-bold">
              Promo: wemakedevs
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
