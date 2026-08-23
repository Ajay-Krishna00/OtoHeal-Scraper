import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Collector } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { 
  Plus, Play, RefreshCw, AlertTriangle, ShieldCheck, 
  Copy, Check, Flame, Server, Activity, ExternalLink 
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
    <div className="space-y-10">
      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="pixel-box p-7 border-l-4 border-l-yellow-400">
          <div className="flex items-center justify-between text-slate-300 font-silkscreen text-xs font-bold">
            <span>ACTIVE COLLECTORS</span>
            <Server className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-2.5 font-pixel text-xl text-yellow-400 font-bold">
            {stats.activeCollectors} / {collectors.length}
          </div>
          <p className="mt-1 font-sans text-xs text-slate-300">
            Deployed Endpoints
          </p>
        </div>

        <div className="pixel-box p-7 border-l-4 border-l-yellow-400">
          <div className="flex items-center justify-between text-slate-300 font-silkscreen text-xs font-bold">
            <span>ROWS HARVESTED</span>
            <Activity className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-2.5 font-pixel text-xl text-white font-bold">
            {stats.totalRowsHarvested.toLocaleString()}
          </div>
          <p className="mt-1 font-sans text-xs text-slate-300">
            Structured Data Records
          </p>
        </div>

        <div className="pixel-box p-7 border-l-4 border-l-yellow-400">
          <div className="flex items-center justify-between text-slate-300 font-silkscreen text-xs font-bold">
            <span>AUTO-HEALS EXECUTED</span>
            <RefreshCw className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-2.5 font-pixel text-xl text-yellow-300 font-bold">
            {stats.autoHealsCompleted}
          </div>
          <p className="mt-1 font-sans text-xs text-slate-300">
            Zero-Downtime Repaired
          </p>
        </div>

        <div className="pixel-box p-7 border-l-4 border-l-yellow-400">
          <div className="flex items-center justify-between text-slate-300 font-silkscreen text-xs font-bold">
            <span>UPTIME RELIABILITY</span>
            <ShieldCheck className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="mt-2.5 font-pixel text-xl text-white font-bold">
            {stats.averageUptimePct}%
          </div>
          <p className="mt-1 font-sans text-xs text-slate-300">
            Schema Fidelity Guarantee
          </p>
        </div>
      </div>

      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#111827] p-8 border-2 border-slate-700">
        <div>
          <h2 className="font-pixel text-base text-yellow-400 font-bold flex items-center gap-3">
            <span>COLLECTOR MATRIX</span>
            <span className="text-xs font-silkscreen text-slate-300 font-normal">({collectors.length} DEPLOYED)</span>
          </h2>
          <p className="font-sans text-sm text-slate-300 mt-1 font-medium">
            Autonomous web scrapers extracting long-tail, unindexed public data sources.
          </p>
        </div>

        <button
          onClick={() => { soundEngine.playChirp(); setShowCreateModal(true); }}
          className="pixel-btn pixel-btn-yellow text-xs gap-2 shrink-0 py-3 px-5 font-bold"
        >
          <Plus className="w-4 h-4" />
          <span>NEW SCRAPER</span>
        </button>
      </div>

      {/* Collector Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {collectors.map((collector) => {
          const isHealthy = collector.status === 'HEALTHY';
          const isDrift = collector.status === 'DRIFT_DETECTED';
          const isRunning = runningId === collector.id || collector.status === 'RUNNING';

          return (
            <div
              key={collector.id}
              className={`pixel-box p-8 transition-all ${
                isDrift ? 'pixel-box-coral' : 'hover:border-yellow-400'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-silkscreen text-base text-white font-bold">
                      {collector.name}
                    </span>
                    <span className="pixel-tag border-slate-600 bg-slate-800 text-yellow-400 font-bold text-xs">
                      {collector.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 font-mono text-xs text-slate-300">
                    <button
                      onClick={(e) => handleCopyId(collector.id, e)}
                      className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 px-3 py-1 border border-slate-600 text-yellow-300 font-bold transition-colors"
                      title="Click to copy Collector ID"
                    >
                      <span>{collector.id}</span>
                      {copiedId === collector.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    </button>
                    <span>·</span>
                    <span className="text-slate-300 truncate max-w-[240px]" title={collector.targetUrl}>
                      {collector.targetUrl}
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="shrink-0 flex flex-col items-end">
                  <span className={`pixel-tag ${
                    isHealthy
                      ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300 font-bold'
                      : isDrift
                      ? 'border-rose-500 bg-rose-950 text-rose-300 font-bold'
                      : 'border-yellow-500 bg-yellow-950 text-yellow-300 font-bold'
                  }`}>
                    {collector.status}
                  </span>
                  <span className="font-mono text-xs text-slate-300 mt-1.5 font-medium">
                    Cron: {collector.cronSchedule}
                  </span>
                </div>
              </div>

              {/* Health Gauge */}
              <div className="mt-6">
                <div className="flex items-center justify-between font-sans text-sm mb-1.5">
                  <span className="text-slate-300 font-medium flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-yellow-400" />
                    <span>EXTRACTOR HEALTH</span>
                  </span>
                  <span className={`font-bold font-mono ${collector.healthScore > 50 ? 'text-yellow-400' : 'text-rose-400'}`}>
                    {collector.healthScore} / 100 HP
                  </span>
                </div>
                <div className="pixel-hp-container">
                  <div
                    className={`pixel-hp-bar ${collector.healthScore > 50 ? 'bg-yellow-400' : 'bg-rose-500'}`}
                    style={{ width: `${collector.healthScore}%` }}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="mt-5 font-sans text-sm text-slate-200 leading-relaxed font-normal">
                {collector.description}
              </p>

              {/* Fields preview */}
              <div className="mt-5 pt-5 border-t border-slate-700 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  {collector.fields.map(f => (
                    <span 
                      key={f.name}
                      className={`text-xs font-mono px-2.5 py-1 border font-bold ${
                        f.isBroken 
                          ? 'border-rose-500 bg-rose-950 text-rose-300' 
                          : 'border-slate-600 bg-slate-800 text-white'
                      }`}
                    >
                      {f.isBroken ? '⚠ ' : ''}{f.name}
                    </span>
                  ))}
                </div>

                <div className="font-sans text-xs text-slate-300 font-bold">
                  <span>{collector.rowsExtracted} rows</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-slate-700 flex items-center justify-between gap-3">
                <button
                  onClick={(e) => handleRunScraper(collector, e)}
                  disabled={isRunning}
                  className="pixel-btn pixel-btn-yellow text-xs gap-2 py-2.5 px-4 font-bold"
                >
                  <Play className={`w-4 h-4 ${isRunning ? 'animate-spin' : ''}`} />
                  <span>{isRunning ? 'RUNNING...' : 'RUN SCRAPER'}</span>
                </button>

                {collector.breakageScenario && (
                  <button
                    onClick={(e) => handleSimulateBreakage(collector, e)}
                    className="pixel-btn pixel-btn-coral text-xs gap-2 py-2.5 px-4 font-bold"
                    title="Simulate DOM mutation to trigger auto-healing watchdog"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>SIMULATE BREAKAGE</span>
                  </button>
                )}

                <button
                  onClick={() => onNavigateToHealer(collector.id)}
                  className="pixel-btn pixel-btn-dark text-xs gap-2 py-2.5 px-4 font-bold"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>HEAL VIEW</span>
                </button>

                <a
                  href={`https://brightdata.com/cp/scrapers/${collector.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn pixel-btn-dark text-xs gap-2 py-2.5 px-4 font-bold"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>SCRAPER STUDIO</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Scraper Modal — portalled to document.body to escape sticky header stacking */}
      {showCreateModal && createPortal(
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] overflow-y-auto">
          <div className="pixel-box-yellow p-8 max-w-xl w-full bg-[#111827] space-y-6 max-h-[90vh] overflow-y-auto my-auto shadow-2xl">
            <div className="flex items-center justify-between border-b-2 border-slate-700 pb-4">
              <h3 className="font-pixel text-base text-yellow-400 font-bold flex items-center gap-2.5">
                <Plus className="w-5 h-5 text-yellow-400" />
                <span>BUILD AI SCRAPER</span>
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="font-pixel text-sm text-slate-400 hover:text-white font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateScraper} className="space-y-5 font-sans text-sm">
              <div>
                <label className="block text-white font-bold mb-2">SCRAPER NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Texas Clean Energy Procurement Feed"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-[#0B0F19] border-2 border-slate-600 px-4 py-3 text-white focus:border-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-bold mb-2">TARGET URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://example-portal.gov/tenders"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  className="w-full bg-[#0B0F19] border-2 border-slate-600 px-4 py-3 text-white focus:border-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-bold mb-2">SCRAPER TYPE</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as Collector['type'])}
                  className="w-full bg-[#0B0F19] border-2 border-slate-600 px-4 py-3 text-white focus:border-yellow-400 outline-none font-sans"
                >
                  <option value="discovery_pdp">Discovery + PDP (Listing & Detail pages)</option>
                  <option value="single_page">Single Page (Direct tables & spot rates)</option>
                  <option value="sitemap">Sitemap (Entire documentation/archive)</option>
                  <option value="search">Keyword Search Scraper</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-bold mb-2">EXTRACTION PROMPT</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Extract title, estimated budget, submission deadline, and issuing department..."
                  value={formPrompt}
                  onChange={(e) => setFormPrompt(e.target.value)}
                  className="w-full bg-[#0B0F19] border-2 border-slate-600 px-4 py-3 text-white focus:border-yellow-400 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="pixel-btn pixel-btn-dark text-xs py-3 px-5 font-bold"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="pixel-btn pixel-btn-yellow text-xs gap-2 py-3 px-6 font-bold"
                >
                  <Flame className="w-4 h-4" />
                  <span>GENERATE COLLECTOR</span>
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
