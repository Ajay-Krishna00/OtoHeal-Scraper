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
    <div className="min-h-screen bg-dark-bg text-zinc-light relative font-sans flex flex-col justify-between">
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
      <footer className="border-t border-dark-border bg-dark-surface py-6 px-6 relative z-10 mt-16 font-mono text-xs text-zinc-slate">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 bg-yellow-primary flex items-center justify-center font-pixel text-[10px] text-dark-bg font-bold">
              Ω
            </div>
            <span className="font-silkscreen text-yellow-primary text-xs font-bold">
              OTO-HEAL SCRAPER
            </span>
            <span>· Autonomous Self-Healing Web Intelligence</span>
          </div>

          <div className="text-zinc-slate text-xs">
            © 2026 OtoHeal. Zero-Downtime Autonomous Pipeline.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
