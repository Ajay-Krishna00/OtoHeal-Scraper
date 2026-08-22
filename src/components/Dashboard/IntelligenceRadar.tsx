import React, { useState } from 'react';
import { ScrapedRecord } from '../../types/scraper';
import { soundEngine } from '../../services/soundEngine';
import { 
  Search, ExternalLink, AlertOctagon, 
  FileJson, FileSpreadsheet, Eye, Copy, Check 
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
    <div className="space-y-8">
      {/* Anomaly Alerts */}
      {anomalies.length > 0 && (
        <div className="pixel-box-coral p-5 bg-dark-surface space-y-3">
          <div className="flex items-center gap-2 text-coral-bright font-silkscreen text-xs">
            <AlertOctagon className="w-4 h-4 text-coral-primary" />
            <span>RADAR ANOMALY DETECTION ({anomalies.length} ALERTS)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {anomalies.map(anom => (
              <div key={anom.id} className="p-4 bg-dark-bg border border-coral-dark/50 font-mono text-xs flex items-start gap-3">
                <span className="w-2.5 h-2.5 bg-coral-primary mt-1 shrink-0 rounded-full animate-ping" />
                <div>
                  <span className="text-zinc-light font-bold text-sm block">{anom.title}</span>
                  <p className="text-coral-bright text-xs mt-1">{anom.anomalyReason}</p>
                  <span className="text-zinc-slate text-xs mt-1.5 block">Source: {anom.collectorId} · {anom.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="pixel-box p-6 bg-dark-surface space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { soundEngine.playChirp(); setSelectedCategory(cat); }}
                className={`pixel-btn text-xs py-2 px-3.5 ${
                  selectedCategory === cat ? 'pixel-btn-yellow' : 'pixel-btn-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Export Buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={handleExportJSON}
              className="pixel-btn pixel-btn-yellow text-xs gap-1.5 py-2 px-3.5"
            >
              <FileJson className="w-4 h-4" />
              <span>EXPORT JSON</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="pixel-btn pixel-btn-dark text-xs gap-1.5 py-2 px-3.5"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>EXPORT CSV</span>
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative font-mono text-xs">
          <Search className="w-4 h-4 text-zinc-slate absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search across extracted municipal budgets, grain spot bids, FDA bulletins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-dark-bg border-2 border-dark-border pl-11 pr-4 py-3 text-zinc-light placeholder-zinc-slate focus:border-yellow-primary outline-none text-sm"
          />
        </div>
      </div>

      {/* Data Stream */}
      <div className="space-y-4">
        <div className="flex items-center justify-between font-silkscreen text-xs text-zinc-slate px-1">
          <span>LIVE STRUCTURED DATA STREAM</span>
          <span>{filteredRecords.length} ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 gap-4 font-mono">
          {filteredRecords.map(record => (
            <div
              key={record.id}
              onClick={() => { soundEngine.playChirp(); setActiveRecordModal(record); }}
              className="pixel-box p-5 bg-dark-surface hover:border-yellow-primary transition-all cursor-pointer space-y-3 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="pixel-tag border-dark-border bg-dark-card text-yellow-primary">
                      {record.category}
                    </span>
                    <span className="font-silkscreen text-sm sm:text-base text-zinc-light font-bold group-hover:text-yellow-bright transition-colors">
                      {record.title}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-slate mt-1.5 block">
                    Collector: <code className="text-yellow-primary font-bold">{record.collectorId}</code> · {record.timestamp}
                  </span>
                </div>

                <div className="shrink-0 flex items-center gap-2.5">
                  <span className="pixel-tag border-yellow-primary/40 text-yellow-primary bg-yellow-deep/20 text-xs font-bold">
                    {(record.confidence * 100).toFixed(0)}% MATCH
                  </span>
                  <button className="p-1.5 text-zinc-slate group-hover:text-yellow-bright">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-3 border-t border-dark-border">
                {Object.entries(record.data).slice(0, 4).map(([key, val]) => (
                  <div key={key} className="bg-dark-bg p-2.5 border border-dark-border text-xs truncate">
                    <span className="text-zinc-slate block uppercase text-[10px] font-silkscreen mb-0.5">{key.replace(/_/g, ' ')}</span>
                    <span className="text-zinc-light font-bold truncate block">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Record Modal */}
      {activeRecordModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="pixel-box-yellow p-6 max-w-2xl w-full bg-dark-surface space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b-2 border-dark-border pb-3.5">
              <div className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-yellow-primary" />
                <h3 className="font-pixel text-sm text-yellow-bright">
                  STRUCTURED RECORD INSPECTOR
                </h3>
              </div>
              <button
                onClick={() => setActiveRecordModal(null)}
                className="font-pixel text-xs text-zinc-slate hover:text-yellow-primary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <span className="text-zinc-slate text-xs block mb-1">TITLE</span>
                <span className="text-zinc-light font-bold text-base">{activeRecordModal.title}</span>
              </div>

              <div className="flex items-center gap-5 text-zinc-slate text-xs">
                <span>Category: <strong className="text-yellow-primary">{activeRecordModal.category}</strong></span>
                <span>Collector: <strong className="text-zinc-light">{activeRecordModal.collectorId}</strong></span>
                <span>Confidence: <strong className="text-emerald-400">{(activeRecordModal.confidence * 100)}%</strong></span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-zinc-slate text-xs">RAW JSON DATA PAYLOAD</span>
                  <button
                    onClick={handleCopyModalRaw}
                    className="inline-flex items-center gap-1 text-xs text-yellow-primary hover:underline font-bold"
                  >
                    {copiedRaw ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedRaw ? 'COPIED' : 'COPY JSON'}</span>
                  </button>
                </div>
                <pre className="bg-dark-bg p-4 border-2 border-dark-border text-yellow-bright text-xs overflow-x-auto max-h-64 leading-relaxed">
                  {JSON.stringify(activeRecordModal, null, 2)}
                </pre>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-dark-border">
                <a
                  href={activeRecordModal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-slate hover:text-yellow-bright text-xs"
                >
                  <ExternalLink className="w-4 h-4" />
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
