import React, { useState } from 'react';
import { ScrapedRecord } from '../../types/scraper';
import { soundEngine } from '../../services/soundEngine';
import { 
  Radio, Search, Download, ExternalLink, AlertOctagon, 
  CheckCircle2, FileJson, FileSpreadsheet, Eye, Copy, Check 
} from 'lucide-react';

interface IntelligenceRadarProps {
  records: ScrapedRecord[];
}

export const IntelligenceRadar: React.FC<IntelligenceRadarProps> = ({ records }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeRecordModal, setActiveRecordModal] = useState<ScrapedRecord | null>(null);
  const [copiedRaw, setCopiedRaw] = useState(false);

  const categories = ['ALL', 'GovProcure', 'AgriCommodity', 'BioRegulatory', 'DevChangelog'];

  const filteredRecords = records.filter(r => {
    const matchesCat = selectedCategory === 'ALL' || r.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      JSON.stringify(r.data).toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const anomalies = records.filter(r => r.isAnomaly);

  const handleExportJSON = () => {
    soundEngine.playChirp();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredRecords, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `otoheal_scraped_intelligence_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportCSV = () => {
    soundEngine.playChirp();
    if (filteredRecords.length === 0) return;

    const headers = ['id', 'collectorId', 'category', 'title', 'timestamp', 'url', 'confidence'];
    const csvRows = [headers.join(',')];

    filteredRecords.forEach(r => {
      const row = [
        r.id,
        r.collectorId,
        r.category,
        `"${r.title.replace(/"/g, '""')}"`,
        r.timestamp,
        r.url,
        r.confidence
      ];
      csvRows.push(row.join(','));
    });

    const csvStr = "data:text/csv;charset=utf-8," + encodeURIComponent(csvRows.join('\n'));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", csvStr);
    downloadAnchor.setAttribute("download", `otoheal_scraped_intelligence_${Date.now()}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCopyModalRaw = () => {
    if (!activeRecordModal) return;
    soundEngine.playChirp();
    navigator.clipboard.writeText(JSON.stringify(activeRecordModal, null, 2));
    setCopiedRaw(true);
    setTimeout(() => setCopiedRaw(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Anomaly Radar Alert Feed */}
      {anomalies.length > 0 && (
        <div className="pixel-box-amber p-4 bg-arcade-panel space-y-2">
          <div className="flex items-center gap-2 text-amber-bright font-silkscreen text-xs">
            <AlertOctagon className="w-4 h-4 text-amber-primary animate-pulse" />
            <span>RADAR ANOMALY DETECTION ENGINE ({anomalies.length} ALERTS)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
            {anomalies.map(anom => (
              <div key={anom.id} className="p-3 bg-arcade-bg border border-amber-primary/40 font-mono text-xs flex items-start gap-2.5">
                <span className="w-2 h-2 bg-amber-primary mt-1 shrink-0 animate-ping" />
                <div>
                  <span className="text-amber-glow font-bold block">{anom.title}</span>
                  <p className="text-slate-300 text-[11px] mt-0.5">{anom.anomalyReason}</p>
                  <span className="text-[10px] text-slate-500 mt-1 block">Source: {anom.collectorId} · {anom.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="pixel-box p-4 bg-arcade-panel space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { soundEngine.playChirp(); setSelectedCategory(cat); }}
                className={`pixel-btn text-[10px] py-1 px-2.5 ${
                  selectedCategory === cat ? 'pixel-btn-amber' : 'pixel-btn-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Export Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleExportJSON}
              className="pixel-btn pixel-btn-cyan text-[10px] gap-1 py-1 px-2.5"
            >
              <FileJson className="w-3.5 h-3.5" />
              <span>EXPORT JSON</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="pixel-btn pixel-btn-dark text-[10px] gap-1 py-1 px-2.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>EXPORT CSV</span>
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative font-mono text-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search across extracted municipal budgets, grain spot bids, FDA bulletins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-arcade-bg border-2 border-arcade-border pl-9 pr-4 py-2 text-slate-200 placeholder-slate-500 focus:border-amber-primary outline-none"
          />
        </div>
      </div>

      {/* Structured Records Feed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between font-silkscreen text-xs text-slate-400 px-1">
          <span>LIVE STRUCTURED DATA STREAM</span>
          <span>{filteredRecords.length} ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 gap-3 font-mono">
          {filteredRecords.map(record => (
            <div
              key={record.id}
              onClick={() => { soundEngine.playChirp(); setActiveRecordModal(record); }}
              className="pixel-box p-4 bg-arcade-panel hover:border-cyan-primary transition-all cursor-pointer space-y-2 group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="pixel-tag border-cyan-dark bg-cyan-deep/30 text-cyan-bright">
                      {record.category}
                    </span>
                    <span className="font-silkscreen text-xs text-slate-100 font-bold group-hover:text-cyan-bright transition-colors">
                      {record.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Collector: <code className="text-amber-glow">{record.collectorId}</code> · {record.timestamp}
                  </span>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="pixel-tag border-amber-primary/60 text-amber-bright text-[10px]">
                    {(record.confidence * 100).toFixed(0)}% MATCH
                  </span>
                  <button className="p-1 text-slate-400 group-hover:text-cyan-bright">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Data Key-Value Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 pt-2 border-t border-arcade-border">
                {Object.entries(record.data).slice(0, 4).map(([key, val]) => (
                  <div key={key} className="bg-arcade-bg p-2 border border-arcade-border text-[11px] truncate">
                    <span className="text-slate-500 block uppercase text-[9px] font-silkscreen">{key.replace(/_/g, ' ')}</span>
                    <span className="text-slate-200 font-bold truncate block">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Record Inspection Modal */}
      {activeRecordModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="pixel-box-cyan p-6 max-w-2xl w-full bg-arcade-panel space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-arcade-border pb-3">
              <div className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-cyan-bright" />
                <h3 className="font-pixel text-sm text-cyan-bright">
                  STRUCTURED RECORD INSPECTOR
                </h3>
              </div>
              <button
                onClick={() => setActiveRecordModal(null)}
                className="font-pixel text-xs text-slate-400 hover:text-cyan-bright"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-slate-400 text-[10px] block">TITLE</span>
                <span className="text-slate-100 font-bold text-sm">{activeRecordModal.title}</span>
              </div>

              <div className="flex items-center gap-4 text-slate-400 text-[11px]">
                <span>Category: <strong className="text-cyan-bright">{activeRecordModal.category}</strong></span>
                <span>Collector: <strong className="text-amber-bright">{activeRecordModal.collectorId}</strong></span>
                <span>Confidence: <strong className="text-emerald-400">{(activeRecordModal.confidence * 100)}%</strong></span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-400 text-[10px]">RAW JSON DATA PAYLOAD</span>
                  <button
                    onClick={handleCopyModalRaw}
                    className="inline-flex items-center gap-1 text-[10px] text-cyan-bright hover:underline"
                  >
                    {copiedRaw ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedRaw ? 'COPIED' : 'COPY JSON'}</span>
                  </button>
                </div>
                <pre className="bg-arcade-bg p-3 border-2 border-arcade-border text-cyan-glow text-[11px] overflow-x-auto max-h-60">
                  {JSON.stringify(activeRecordModal, null, 2)}
                </pre>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-arcade-border">
                <a
                  href={activeRecordModal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-cyan-bright text-[11px]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Scraped Source URL</span>
                </a>
                <button
                  onClick={() => setActiveRecordModal(null)}
                  className="pixel-btn pixel-btn-dark text-xs"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
