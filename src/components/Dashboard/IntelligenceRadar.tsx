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

  const categories = ['ALL', 'TechNews', 'DevEcosystem', 'TalentMarket'];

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
    <div className="space-y-10">
      {/* Anomaly Alerts */}
      {anomalies.length > 0 && (
        <div className="pixel-box-coral p-8 bg-[#140C12] space-y-4">
          <div className="flex items-center gap-2.5 text-rose-300 font-silkscreen text-xs font-bold">
            <AlertOctagon className="w-5 h-5 text-rose-400" />
            <span>RADAR ANOMALY DETECTION ({anomalies.length} ALERTS)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {anomalies.map(anom => (
              <div key={anom.id} className="p-6 bg-black/60 border-2 border-rose-700 font-sans text-xs flex items-start gap-4">
                <span className="w-3 h-3 bg-rose-500 mt-1 shrink-0 rounded-full animate-ping" />
                <div>
                  <span className="text-white font-bold text-base block">{anom.title}</span>
                  <p className="text-rose-300 text-sm mt-1.5 leading-relaxed font-normal">{anom.anomalyReason}</p>
                  <span className="text-slate-400 text-xs mt-2 block font-mono font-medium">Source: {anom.collectorId} · {anom.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="pixel-box p-8 bg-[#111827] space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          {/* Category Tabs */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { soundEngine.playChirp(); setSelectedCategory(cat); }}
                className={`pixel-btn text-xs py-2.5 px-4 font-bold ${
                  selectedCategory === cat ? 'pixel-btn-yellow' : 'pixel-btn-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Export Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleExportJSON}
              className="pixel-btn pixel-btn-yellow text-xs gap-2 py-2.5 px-4 font-bold"
            >
              <FileJson className="w-4 h-4" />
              <span>EXPORT JSON</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="pixel-btn pixel-btn-dark text-xs gap-2 py-2.5 px-4 font-bold"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>EXPORT CSV</span>
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative font-sans text-sm">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search across extracted municipal budgets, grain spot bids, FDA bulletins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B0F19] border-2 border-slate-600 pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-yellow-400 outline-none text-base"
          />
        </div>
      </div>

      {/* Data Stream */}
      <div className="space-y-4">
        <div className="flex items-center justify-between font-silkscreen text-xs text-slate-300 px-1 font-bold">
          <span>LIVE STRUCTURED DATA STREAM</span>
          <span>{filteredRecords.length} ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 gap-5 font-sans">
          {filteredRecords.map(record => (
            <div
              key={record.id}
              onClick={() => { soundEngine.playChirp(); setActiveRecordModal(record); }}
              className="pixel-box p-7 bg-[#111827] hover:border-yellow-400 transition-all cursor-pointer space-y-4 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="pixel-tag border-slate-600 bg-slate-800 text-yellow-400 font-bold text-xs">
                      {record.category}
                    </span>
                    <span className="font-silkscreen text-base text-white font-bold group-hover:text-yellow-300 transition-colors">
                      {record.title}
                    </span>
                  </div>
                  <span className="text-xs text-slate-300 mt-2 block font-mono">
                    Collector: <code className="text-yellow-400 font-bold">{record.collectorId}</code> · {record.timestamp}
                  </span>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <span className="pixel-tag border-yellow-400 text-yellow-300 bg-yellow-950 text-xs font-bold font-mono">
                    {(record.confidence * 100).toFixed(0)}% MATCH
                  </span>
                  <button className="p-2 text-slate-400 group-hover:text-yellow-300">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-700">
                {Object.entries(record.data).slice(0, 4).map(([key, val]) => (
                  <div key={key} className="bg-[#0B0F19] p-3.5 border border-slate-700 text-xs truncate">
                    <span className="text-slate-400 block uppercase text-[10px] font-silkscreen mb-1 font-bold">{key.replace(/_/g, ' ')}</span>
                    <span className="text-white font-bold truncate block text-sm">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Record Modal */}
      {activeRecordModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-[999] overflow-y-auto">
          <div className="pixel-box-yellow p-8 max-w-2xl w-full bg-[#111827] space-y-6 max-h-[90vh] overflow-y-auto my-auto shadow-2xl">
            <div className="flex items-center justify-between border-b-2 border-slate-700 pb-4">
              <div className="flex items-center gap-3">
                <FileJson className="w-6 h-6 text-yellow-400" />
                <h3 className="font-pixel text-base text-yellow-300 font-bold">
                  STRUCTURED RECORD INSPECTOR
                </h3>
              </div>
              <button
                onClick={() => setActiveRecordModal(null)}
                className="font-pixel text-sm text-slate-400 hover:text-white font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 font-sans text-sm">
              <div>
                <span className="text-slate-400 text-xs block mb-1 font-bold">TITLE</span>
                <span className="text-white font-bold text-base">{activeRecordModal.title}</span>
              </div>

              <div className="flex items-center gap-6 text-slate-300 text-sm">
                <span>Category: <strong className="text-yellow-400">{activeRecordModal.category}</strong></span>
                <span>Collector: <strong className="text-white font-mono font-bold">{activeRecordModal.collectorId}</strong></span>
                <span>Confidence: <strong className="text-emerald-400 font-bold">{(activeRecordModal.confidence * 100)}%</strong></span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-xs font-bold">RAW JSON DATA PAYLOAD</span>
                  <button
                    onClick={handleCopyModalRaw}
                    className="inline-flex items-center gap-1.5 text-xs text-yellow-400 hover:underline font-bold"
                  >
                    {copiedRaw ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedRaw ? 'COPIED' : 'COPY JSON'}</span>
                  </button>
                </div>
                <pre className="bg-[#0B0F19] p-4 border-2 border-slate-700 text-yellow-300 font-mono text-xs overflow-x-auto max-h-72 leading-relaxed">
                  {JSON.stringify(activeRecordModal, null, 2)}
                </pre>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                <a
                  href={activeRecordModal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-yellow-400 text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Scraped Source URL</span>
                </a>
                <button
                  onClick={() => setActiveRecordModal(null)}
                  className="pixel-btn pixel-btn-dark text-xs py-2.5 px-5 font-bold"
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
