import React, { useState } from 'react';
import { Collector } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { 
  Plus, Play, RefreshCw, AlertTriangle, ShieldCheck, 
  ExternalLink, Copy, Check, Code, Flame, Server, Activity 
} from 'lucide-react';

interface ScraperStudioHUDProps {
  collectors: Collector[];
  onNavigateToHealer: (collectorId: string) => void;
}

export const ScraperStudioHUD: React.FC<ScraperStudioHUDProps> = ({ collectors, onNavigateToHealer }) => {
  const [selectedCollector, setSelectedCollector] = useState<Collector | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [runningId, setRunningId] = useState<string | null>(null);

  // Form state for creating new scraper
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
    <div className="space-y-6">
      {/* Top Stats HUD */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="pixel-box p-4 border-l-4 border-l-amber-primary">
          <div className="flex items-center justify-between">
            <span className="font-silkscreen text-xs text-slate-400">ACTIVE COLLECTORS</span>
            <Server className="w-4 h-4 text-amber-primary" />
          </div>
          <div className="mt-2 font-pixel text-2xl text-amber-bright">
            {stats.activeCollectors} / {collectors.length}
          </div>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Deployed Bright Data Endpoints
          </p>
        </div>

        <div className="pixel-box p-4 border-l-4 border-l-cyan-primary">
          <div className="flex items-center justify-between">
            <span className="font-silkscreen text-xs text-slate-400">TOTAL ROWS HARVESTED</span>
            <Activity className="w-4 h-4 text-cyan-primary" />
          </div>
          <div className="mt-2 font-pixel text-2xl text-cyan-bright">
            {stats.totalRowsHarvested.toLocaleString()}
          </div>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Structured Records Harvested
          </p>
        </div>

        <div className="pixel-box p-4 border-l-4 border-l-amber-primary">
          <div className="flex items-center justify-between">
            <span className="font-silkscreen text-xs text-slate-400">AUTO-HEALS EXECUTED</span>
            <RefreshCw className="w-4 h-4 text-amber-primary" />
          </div>
          <div className="mt-2 font-pixel text-2xl text-amber-glow">
            {stats.autoHealsCompleted}
          </div>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Zero-Downtime Repaired Scrapers
          </p>
        </div>

        <div className="pixel-box p-4 border-l-4 border-l-cyan-primary">
          <div className="flex items-center justify-between">
            <span className="font-silkscreen text-xs text-slate-400">UPTIME RELIABILITY</span>
            <ShieldCheck className="w-4 h-4 text-cyan-primary" />
          </div>
          <div className="mt-2 font-pixel text-2xl text-cyan-bright">
            {stats.averageUptimePct}%
          </div>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Schema Fidelity Guarantee
          </p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-arcade-panel p-4 border-2 border-arcade-border">
        <div>
          <h2 className="font-pixel text-base text-amber-primary flex items-center gap-2">
            <span>COLLECTOR MATRIX</span>
            <span className="text-xs font-silkscreen text-slate-400">({collectors.length} DEPLOYED)</span>
          </h2>
          <p className="font-mono text-xs text-slate-400 mt-1">
            Targeting long-tail, unindexed public data sources via Bright Data Scraper Studio CLI (<code className="text-amber-glow">bdata</code>).
          </p>
        </div>

        <button
          onClick={() => { soundEngine.playChirp(); setShowCreateModal(true); }}
          className="pixel-btn pixel-btn-amber text-xs gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>NEW SCRAPER (1-PROMPT)</span>
        </button>
      </div>

      {/* Collector Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {collectors.map((collector) => {
          const isHealthy = collector.status === 'HEALTHY';
          const isDrift = collector.status === 'DRIFT_DETECTED';
          const isRunning = runningId === collector.id || collector.status === 'RUNNING';

          return (
            <div
              key={collector.id}
              className={`pixel-box p-5 transition-all cursor-pointer ${
                isDrift ? 'pixel-box-crimson animate-pixel-glitch' : 'hover:border-amber-primary'
              }`}
              onClick={() => { soundEngine.playChirp(); setSelectedCollector(collector); }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-silkscreen text-sm text-slate-100 font-bold">
                      {collector.name}
                    </span>
                    <span className="pixel-tag border-cyan-dark bg-cyan-deep/40 text-cyan-bright">
                      {collector.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-2 font-mono text-xs text-slate-400">
                    <button
                      onClick={(e) => handleCopyId(collector.id, e)}
                      className="inline-flex items-center gap-1 bg-arcade-card hover:bg-arcade-border px-2 py-0.5 border border-arcade-border text-amber-bright transition-colors"
                      title="Click to copy Collector ID"
                    >
                      <span>{collector.id}</span>
                      {copiedId === collector.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-400" />}
                    </button>
                    <span>·</span>
                    <span className="text-slate-400 truncate max-w-[200px]" title={collector.targetUrl}>
                      {collector.targetUrl}
                    </span>
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="shrink-0 flex flex-col items-end">
                  <span className={`pixel-tag ${
                    isHealthy
                      ? 'border-cyan-primary bg-cyan-deep text-cyan-bright'
                      : isDrift
                      ? 'border-crimson-primary bg-crimson-dark text-crimson-bright animate-pulse'
                      : 'border-amber-primary bg-amber-deep text-amber-bright'
                  }`}>
                    {collector.status}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 mt-1">
                    Cron: {collector.cronSchedule}
                  </span>
                </div>
              </div>

              {/* Health Gauge (HP Bar) */}
              <div className="mt-4">
                <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-primary" />
                    <span>EXTRACTOR HP HEALTH</span>
                  </span>
                  <span className={`font-bold ${collector.healthScore > 50 ? 'text-cyan-bright' : 'text-crimson-bright'}`}>
                    {collector.healthScore} / 100 HP
                  </span>
                </div>
                <div className="pixel-hp-container">
                  <div
                    className={`pixel-hp-bar ${collector.healthScore > 50 ? 'text-cyan-bright bg-cyan-bright' : 'text-crimson-bright bg-crimson-bright'}`}
                    style={{ width: `${collector.healthScore}%` }}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="mt-3 font-mono text-xs text-slate-300 line-clamp-2">
                {collector.description}
              </p>

              {/* Fields preview */}
              <div className="mt-4 pt-3 border-t border-arcade-border flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {collector.fields.map(f => (
                    <span 
                      key={f.name}
                      className={`text-[10px] font-mono px-1.5 py-0.5 border ${
                        f.isBroken 
                          ? 'border-crimson-primary bg-crimson-dark/60 text-crimson-bright font-bold animate-pulse' 
                          : 'border-arcade-border bg-arcade-card text-slate-300'
                      }`}
                    >
                      {f.isBroken ? '⚠ ' : ''}{f.name}
                    </span>
                  ))}
                </div>

                <div className="font-mono text-[11px] text-slate-400">
                  <span>{collector.rowsExtracted} rows</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="mt-4 pt-3 border-t border-arcade-border flex items-center justify-between gap-2">
                <button
                  onClick={(e) => handleRunScraper(collector, e)}
                  disabled={isRunning}
                  className="pixel-btn pixel-btn-cyan text-[10px] gap-1 py-1 px-2.5"
                >
                  <Play className={`w-3 h-3 ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'RUNNING...' : 'RUN SCRAPER'}</span>
                </button>

                {collector.breakageScenario && (
                  <button
                    onClick={(e) => handleSimulateBreakage(collector, e)}
                    className="pixel-btn pixel-btn-crimson text-[10px] gap-1 py-1 px-2.5"
                    title="Simulate DOM mutation / layout shift to trigger auto-healing watchdog"
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span>SIMULATE BREAKAGE</span>
                  </button>
                )}

                <button
                  onClick={() => onNavigateToHealer(collector.id)}
                  className="pixel-btn pixel-btn-dark text-[10px] gap-1 py-1 px-2"
                >
                  <RefreshCw className="w-3 h-3" />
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
          <div className="pixel-box-amber p-6 max-w-lg w-full bg-arcade-panel space-y-4">
            <div className="flex items-center justify-between border-b-2 border-arcade-border pb-3">
              <h3 className="font-pixel text-sm text-amber-bright flex items-center gap-2">
                <Plus className="w-4 h-4 text-amber-primary" />
                <span>BUILD AI SCRAPER (SCRAPER STUDIO)</span>
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="font-pixel text-xs text-slate-400 hover:text-amber-bright"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateScraper} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">SCRAPER / TARGET NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Texas Clean Energy Procurement Feed"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-arcade-bg border-2 border-arcade-border px-3 py-2 text-slate-100 focus:border-amber-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">TARGET WEBSITE URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://example-portal.gov/tenders"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  className="w-full bg-arcade-bg border-2 border-arcade-border px-3 py-2 text-slate-100 focus:border-amber-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">SCRAPER TYPE</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as Collector['type'])}
                  className="w-full bg-arcade-bg border-2 border-arcade-border px-3 py-2 text-slate-100 focus:border-amber-primary outline-none"
                >
                  <option value="discovery_pdp">Discovery + PDP (Listing & Detail pages)</option>
                  <option value="single_page">Single Page (Direct tables & spot rates)</option>
                  <option value="sitemap">Sitemap (Entire documentation/archive)</option>
                  <option value="search">Keyword Search Scraper</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">PLAIN-LANGUAGE EXTRACTION PROMPT</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Extract title, estimated budget, submission deadline, and issuing department for each contract..."
                  value={formPrompt}
                  onChange={(e) => setFormPrompt(e.target.value)}
                  className="w-full bg-arcade-bg border-2 border-arcade-border px-3 py-2 text-slate-100 focus:border-amber-primary outline-none"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Executes <code className="text-amber-glow">bdata scraper create &lt;url&gt; "&lt;prompt&gt;"</code>. Bright Data generates the Collector ID.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-arcade-border">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="pixel-btn pixel-btn-dark text-xs"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="pixel-btn pixel-btn-amber text-xs gap-2"
                >
                  <Flame className="w-3.5 h-3.5" />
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
