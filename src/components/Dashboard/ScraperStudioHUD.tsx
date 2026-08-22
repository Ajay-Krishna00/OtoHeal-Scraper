import React, { useState } from 'react';
import { Collector } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { 
  Plus, Play, RefreshCw, AlertTriangle, ShieldCheck, 
  Copy, Check, Flame, Server, Activity 
} from 'lucide-react';

interface ScraperStudioHUDProps {
  collectors: Collector[];
  onNavigateToHealer: (collectorId: string) => void;
}

export const ScraperStudioHUD: React.FC<ScraperStudioHUDProps> = ({ collectors, onNavigateToHealer }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [runningId, setRunningId] = useState<string | null>(null);

  const [formName, setFormName] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formPrompt, setFormPrompt] = useState('');
  const [formType, setFormType] = useState<Collector['type']>('discovery_pdp');

  const stats = scraperEngine.getStats();

  const handleCopyId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playChirp();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRunScraper = async (collector: Collector, e: React.MouseEvent) => {
    e.stopPropagation();
    setRunningId(collector.id);
    await scraperEngine.triggerScraperRun(collector.id);
    setRunningId(null);
  };

  const handleSimulateBreakage = (collector: Collector, e: React.MouseEvent) => {
    e.stopPropagation();
    scraperEngine.simulateBreakage(collector.id);
    onNavigateToHealer(collector.id);
  };

  const handleCreateScraper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formUrl || !formPrompt) return;

    scraperEngine.createScraper(formName, formUrl, formPrompt, formType);
    setShowCreateModal(false);
    setFormName('');
    setFormUrl('');
    setFormPrompt('');
  };

  return (
    <div className="space-y-8">
      {/* Top Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="pixel-box p-5 border-l-4 border-l-yellow-primary">
          <div className="flex items-center justify-between text-zinc-slate font-silkscreen text-xs">
            <span>ACTIVE COLLECTORS</span>
            <Server className="w-4 h-4 text-yellow-primary" />
          </div>
          <div className="mt-3 font-pixel text-3xl text-yellow-primary">
            {stats.activeCollectors} / {collectors.length}
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-slate">
            Deployed Endpoints
          </p>
        </div>

        <div className="pixel-box p-5 border-l-4 border-l-yellow-primary">
          <div className="flex items-center justify-between text-zinc-slate font-silkscreen text-xs">
            <span>ROWS HARVESTED</span>
            <Activity className="w-4 h-4 text-yellow-primary" />
          </div>
          <div className="mt-3 font-pixel text-3xl text-zinc-light">
            {stats.totalRowsHarvested.toLocaleString()}
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-slate">
            Structured Data Records
          </p>
        </div>

        <div className="pixel-box p-5 border-l-4 border-l-yellow-primary">
          <div className="flex items-center justify-between text-zinc-slate font-silkscreen text-xs">
            <span>AUTO-HEALS EXECUTED</span>
            <RefreshCw className="w-4 h-4 text-yellow-primary" />
          </div>
          <div className="mt-3 font-pixel text-3xl text-yellow-bright">
            {stats.autoHealsCompleted}
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-slate">
            Zero-Downtime Repaired
          </p>
        </div>

        <div className="pixel-box p-5 border-l-4 border-l-yellow-primary">
          <div className="flex items-center justify-between text-zinc-slate font-silkscreen text-xs">
            <span>UPTIME RELIABILITY</span>
            <ShieldCheck className="w-4 h-4 text-yellow-primary" />
          </div>
          <div className="mt-3 font-pixel text-3xl text-zinc-light">
            {stats.averageUptimePct}%
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-slate">
            Schema Fidelity Guarantee
          </p>
        </div>
      </div>

      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-dark-surface p-6 border-2 border-dark-border">
        <div>
          <h2 className="font-pixel text-lg text-yellow-primary flex items-center gap-3">
            <span>COLLECTOR MATRIX</span>
            <span className="text-xs font-silkscreen text-zinc-slate">({collectors.length} DEPLOYED)</span>
          </h2>
          <p className="font-mono text-xs text-zinc-slate mt-1.5">
            Autonomous web scrapers extracting long-tail, unindexed public data.
          </p>
        </div>

        <button
          onClick={() => { soundEngine.playChirp(); setShowCreateModal(true); }}
          className="pixel-btn pixel-btn-yellow text-xs gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>NEW SCRAPER</span>
        </button>
      </div>

      {/* Collector Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {collectors.map((collector) => {
          const isHealthy = collector.status === 'HEALTHY';
          const isDrift = collector.status === 'DRIFT_DETECTED';
          const isRunning = runningId === collector.id || collector.status === 'RUNNING';

          return (
            <div
              key={collector.id}
              className={`pixel-box p-6 transition-all ${
                isDrift ? 'pixel-box-coral' : 'hover:border-yellow-primary'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-silkscreen text-base text-zinc-light font-bold">
                      {collector.name}
                    </span>
                    <span className="pixel-tag border-dark-border bg-dark-card text-yellow-primary">
                      {collector.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-2.5 font-mono text-xs text-zinc-slate">
                    <button
                      onClick={(e) => handleCopyId(collector.id, e)}
                      className="inline-flex items-center gap-1.5 bg-dark-card hover:bg-dark-border px-2.5 py-1 border border-dark-border text-yellow-primary transition-colors font-bold"
                      title="Click to copy Collector ID"
                    >
                      <span>{collector.id}</span>
                      {copiedId === collector.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-zinc-slate" />}
                    </button>
                    <span>·</span>
                    <span className="text-zinc-slate truncate max-w-[220px]" title={collector.targetUrl}>
                      {collector.targetUrl}
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="shrink-0 flex flex-col items-end">
                  <span className={`pixel-tag ${
                    isHealthy
                      ? 'border-yellow-primary/40 bg-yellow-deep/30 text-yellow-primary font-bold'
                      : isDrift
                      ? 'border-coral-primary bg-coral-dark text-coral-bright font-bold'
                      : 'border-yellow-dark bg-yellow-deep text-yellow-bright'
                  }`}>
                    {collector.status}
                  </span>
                  <span className="font-mono text-xs text-zinc-slate mt-1.5">
                    Cron: {collector.cronSchedule}
                  </span>
                </div>
              </div>

              {/* Health Gauge */}
              <div className="mt-5">
                <div className="flex items-center justify-between font-mono text-xs mb-1.5">
                  <span className="text-zinc-slate flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-yellow-primary" />
                    <span>EXTRACTOR HEALTH</span>
                  </span>
                  <span className={`font-bold ${collector.healthScore > 50 ? 'text-yellow-primary' : 'text-coral-primary'}`}>
                    {collector.healthScore} / 100 HP
                  </span>
                </div>
                <div className="pixel-hp-container">
                  <div
                    className={`pixel-hp-bar ${collector.healthScore > 50 ? 'bg-yellow-primary' : 'bg-coral-primary'}`}
                    style={{ width: `${collector.healthScore}%` }}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 font-mono text-xs text-zinc-slate leading-relaxed">
                {collector.description}
              </p>

              {/* Fields preview */}
              <div className="mt-4 pt-3.5 border-t border-dark-border flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  {collector.fields.map(f => (
                    <span 
                      key={f.name}
                      className={`text-xs font-mono px-2 py-1 border ${
                        f.isBroken 
                          ? 'border-coral-primary bg-coral-dark text-coral-bright font-bold' 
                          : 'border-dark-border bg-dark-card text-zinc-light'
                      }`}
                    >
                      {f.isBroken ? '⚠ ' : ''}{f.name}
                    </span>
                  ))}
                </div>

                <div className="font-mono text-xs text-zinc-slate">
                  <span>{collector.rowsExtracted} rows</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-4 border-t border-dark-border flex items-center justify-between gap-3">
                <button
                  onClick={(e) => handleRunScraper(collector, e)}
                  disabled={isRunning}
                  className="pixel-btn pixel-btn-yellow text-xs gap-1.5 py-2 px-4"
                >
                  <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'RUNNING...' : 'RUN SCRAPER'}</span>
                </button>

                {collector.breakageScenario && (
                  <button
                    onClick={(e) => handleSimulateBreakage(collector, e)}
                    className="pixel-btn pixel-btn-coral text-xs gap-1.5 py-2 px-3"
                    title="Simulate DOM mutation / layout shift to trigger auto-healing watchdog"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>SIMULATE BREAKAGE</span>
                  </button>
                )}

                <button
                  onClick={() => onNavigateToHealer(collector.id)}
                  className="pixel-btn pixel-btn-dark text-xs gap-1.5 py-2 px-3"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>HEAL VIEW</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Scraper Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="pixel-box-yellow p-6 max-w-lg w-full bg-dark-surface space-y-4">
            <div className="flex items-center justify-between border-b-2 border-dark-border pb-3">
              <h3 className="font-pixel text-sm text-yellow-primary flex items-center gap-2">
                <Plus className="w-4 h-4 text-yellow-primary" />
                <span>BUILD AI SCRAPER</span>
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="font-pixel text-xs text-zinc-slate hover:text-yellow-primary"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateScraper} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-zinc-light font-bold mb-1.5">SCRAPER NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Texas Clean Energy Procurement Feed"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-dark-bg border-2 border-dark-border px-3.5 py-2.5 text-zinc-light focus:border-yellow-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-light font-bold mb-1.5">TARGET URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://example-portal.gov/tenders"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  className="w-full bg-dark-bg border-2 border-dark-border px-3.5 py-2.5 text-zinc-light focus:border-yellow-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-light font-bold mb-1.5">SCRAPER TYPE</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as Collector['type'])}
                  className="w-full bg-dark-bg border-2 border-dark-border px-3.5 py-2.5 text-zinc-light focus:border-yellow-primary outline-none"
                >
                  <option value="discovery_pdp">Discovery + PDP (Listing & Detail pages)</option>
                  <option value="single_page">Single Page (Direct tables & spot rates)</option>
                  <option value="sitemap">Sitemap (Entire documentation/archive)</option>
                  <option value="search">Keyword Search Scraper</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-light font-bold mb-1.5">EXTRACTION PROMPT</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Extract title, estimated budget, submission deadline, and issuing department..."
                  value={formPrompt}
                  onChange={(e) => setFormPrompt(e.target.value)}
                  className="w-full bg-dark-bg border-2 border-dark-border px-3.5 py-2.5 text-zinc-light focus:border-yellow-primary outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-dark-border">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="pixel-btn pixel-btn-dark text-xs"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="pixel-btn pixel-btn-yellow text-xs gap-2"
                >
                  <Flame className="w-4 h-4" />
                  <span>GENERATE COLLECTOR</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
