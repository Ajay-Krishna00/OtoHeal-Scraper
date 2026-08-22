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

export function App() {
  const [activeTab, setActiveTab] = useState<string>('hud');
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
    <div className="min-h-screen bg-[#0B0F19] text-white relative font-sans flex flex-col justify-between">
      <div>
        {/* Navigation Top Bar */}
        <Navbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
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

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-800 bg-[#111827] py-6 px-6 relative z-10 mt-16 font-sans text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-yellow-400 flex items-center justify-center font-pixel text-xs text-black font-bold">
              Ω
            </div>
            <span className="font-silkscreen text-yellow-400 text-sm font-bold">
              OTO-HEAL SCRAPER
            </span>
            <span className="text-slate-400">· Autonomous Self-Healing Web Intelligence</span>
          </div>

          <div className="text-slate-400 text-xs font-mono font-medium">
            © 2026 OtoHeal. Zero-Downtime Autonomous Pipeline.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
