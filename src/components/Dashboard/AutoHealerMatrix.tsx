import React, { useState } from 'react';
import { Collector, HealingEvent } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { firePixelConfetti } from '../../services/pixelConfetti';
import { 
  RefreshCw, Sparkles, Clock, Flame, Bug, FileCode
} from 'lucide-react';

interface AutoHealerMatrixProps {
  collectors: Collector[];
  healingHistory: HealingEvent[];
  selectedCollectorId?: string;
}

export const AutoHealerMatrix: React.FC<AutoHealerMatrixProps> = ({ 
  collectors, 
  healingHistory, 
  selectedCollectorId 
}) => {
  const [activeCollectorId, setActiveCollectorId] = useState<string>(
    selectedCollectorId || collectors[0]?.id || 'c_gov_8f2a91'
  );
  const [isHealing, setIsHealing] = useState(false);
  const [healingPhase, setHealingPhase] = useState<number>(0);
  const [customPrompt] = useState('');

  const currentCollector = collectors.find(c => c.id === activeCollectorId) || collectors[0];
  const isBroken = currentCollector?.status === 'DRIFT_DETECTED';
  const scenario = currentCollector?.breakageScenario;

  const handleSimulateBreak = () => {
    if (!currentCollector) return;
    scraperEngine.simulateBreakage(currentCollector.id);
    setHealingPhase(0);
  };

  const handleTriggerHeal = async () => {
    if (!currentCollector) return;
    setIsHealing(true);
    setHealingPhase(1);

    const timer1 = setTimeout(() => setHealingPhase(2), 900);
    const timer2 = setTimeout(() => setHealingPhase(3), 2000);
    const timer3 = setTimeout(() => setHealingPhase(4), 2900);

    await scraperEngine.executeSelfHealing(
      currentCollector.id, 
      customPrompt || undefined
    );

    clearTimeout(timer1);
    clearTimeout(timer2);
    clearTimeout(timer3);
    setIsHealing(false);
    setHealingPhase(4);

    // Fire 8-bit retro pixel confetti
    firePixelConfetti();
  };

  return (
    <div className="space-y-6">
      {/* Header & Concept Introduction */}
      <div className="pixel-box-amber p-5 bg-arcade-panel space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-primary" />
              <h2 className="font-pixel text-base text-amber-bright">
                AUTONOMOUS SELF-HEALING ENGINE
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-300 mt-1 max-w-3xl">
              When target sites change their layout or class names, traditional scrapers fail silently. 
              <strong> OtoHeal Watchdog</strong> catches empty extraction anomalies and executes <code className="text-amber-glow">bdata scraper heal</code> in real time. Same Collector ID, zero downstream gap.
            </p>
          </div>

          {/* Collector Picker */}
          <div className="shrink-0 flex items-center gap-2 bg-arcade-bg p-2 border border-arcade-border">
            <span className="font-silkscreen text-[11px] text-slate-400">TARGET:</span>
            <select
              value={activeCollectorId}
              onChange={(e) => {
                soundEngine.playChirp();
                setActiveCollectorId(e.target.value);
                setHealingPhase(0);
              }}
              className="bg-arcade-card border border-arcade-border text-amber-bright font-mono text-xs px-2 py-1 outline-none"
            >
              {collectors.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.id})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Interactive Simulation Cockpit */}
      <div className={`pixel-box p-6 transition-all ${
        isBroken ? 'pixel-box-crimson' : 'border-arcade-border'
      }`}>
        {/* Cockpit Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-arcade-border pb-4">
          <div className="flex items-center gap-3">
            <div className={`w-3.5 h-3.5 ${
              isBroken ? 'bg-crimson-bright animate-ping' : isHealing ? 'bg-amber-bright animate-spin' : 'bg-cyan-bright'
            }`} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-silkscreen text-sm text-slate-100 font-bold">
                  {currentCollector.name}
                </span>
                <span className="font-mono text-xs text-slate-400">[{currentCollector.id}]</span>
              </div>
              <p className="font-mono text-[11px] text-slate-400">
                {currentCollector.targetUrl}
              </p>
            </div>
          </div>

          {/* Live Action Buttons */}
          <div className="flex items-center gap-3">
            {scenario && !isBroken && !isHealing && (
              <button
                onClick={handleSimulateBreak}
                className="pixel-btn pixel-btn-crimson text-xs gap-1.5"
                title="Mutate target DOM to simulate website redesign"
              >
                <Bug className="w-4 h-4" />
                <span>1. SIMULATE BREAKAGE</span>
              </button>
            )}

            {(isBroken || isHealing) && (
              <button
                onClick={handleTriggerHeal}
                disabled={isHealing}
                className="pixel-btn pixel-btn-amber text-xs gap-1.5 animate-pulse-glow"
              >
                <RefreshCw className={`w-4 h-4 ${isHealing ? 'animate-spin' : ''}`} />
                <span>{isHealing ? 'HEALING IN PROGRESS...' : '2. EXECUTE BDATA HEAL'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Health State & Diagnosis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          <div className="bg-arcade-card p-3 border border-arcade-border">
            <span className="font-silkscreen text-[10px] text-slate-400 block mb-1">CURRENT HP GAUGE</span>
            <div className="flex items-center justify-between font-mono text-xs mb-1">
              <span className={currentCollector.healthScore > 50 ? 'text-cyan-bright font-bold' : 'text-crimson-bright font-bold'}>
                {currentCollector.healthScore}% {isBroken ? 'CRITICAL DRIFT' : 'OPTIMAL'}
              </span>
              <span className="text-slate-400">{currentCollector.healingCount} Total Heals</span>
            </div>
            <div className="pixel-hp-container">
              <div
                className={`pixel-hp-bar ${currentCollector.healthScore > 50 ? 'text-cyan-bright bg-cyan-bright' : 'text-crimson-bright bg-crimson-bright'}`}
                style={{ width: `${currentCollector.healthScore}%` }}
              />
            </div>
          </div>

          <div className="bg-arcade-card p-3 border border-arcade-border">
            <span className="font-silkscreen text-[10px] text-slate-400 block mb-1">WATCHDOG CIRCUIT STATUS</span>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className={isBroken ? 'text-crimson-bright font-bold' : 'text-cyan-bright font-bold'}>
                {isBroken ? '⚠ SCHEMA ANOMALY DETECTED' : '✓ EXTRACTION INTEGRITY 100%'}
              </span>
            </div>
            <p className="font-mono text-[10px] text-slate-400 mt-1">
              {isBroken ? `Null field: '${scenario?.brokenField}'` : 'Zero missing required fields'}
            </p>
          </div>

          <div className="bg-arcade-card p-3 border border-arcade-border">
            <span className="font-silkscreen text-[10px] text-slate-400 block mb-1">ZERO-DOWNTIME PROXY API</span>
            <div className="font-mono text-xs text-amber-bright truncate">
              POST /dca/trigger?collector={currentCollector.id}
            </div>
            <p className="font-mono text-[10px] text-slate-400 mt-1">
              Downstream consumer pipelines continue running
            </p>
          </div>
        </div>

        {/* 4-Step Healing Progress Bar */}
        {(isHealing || healingPhase > 0) && (
          <div className="mt-6 bg-arcade-bg p-4 border-2 border-amber-primary/50 space-y-3">
            <div className="flex items-center justify-between font-silkscreen text-xs text-amber-bright">
              <span className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-primary animate-pulse" />
                <span>AUTONOMOUS REPAIR PIPELINE (4 PHASES)</span>
              </span>
              <span className="font-mono text-xs">{healingPhase}/4 PHASES COMPLETE</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-xs">
              <div className={`p-2 border ${healingPhase >= 1 ? 'border-amber-primary bg-amber-deep/30 text-amber-bright' : 'border-arcade-border bg-arcade-card text-slate-500'}`}>
                <span className="font-bold block">1. DOM SCAN</span>
                <span className="text-[10px]">Isolate null schema fields</span>
              </div>
              <div className={`p-2 border ${healingPhase >= 2 ? 'border-amber-primary bg-amber-deep/30 text-amber-bright' : 'border-arcade-border bg-arcade-card text-slate-500'}`}>
                <span className="font-bold block">2. BDATA HEAL</span>
                <span className="text-[10px]">Scraper Studio AI synthesis</span>
              </div>
              <div className={`p-2 border ${healingPhase >= 3 ? 'border-amber-primary bg-amber-deep/30 text-amber-bright' : 'border-arcade-border bg-arcade-card text-slate-500'}`}>
                <span className="font-bold block">3. RULE VALIDATION</span>
                <span className="text-[10px]">Verify payload schema integrity</span>
              </div>
              <div className={`p-2 border ${healingPhase >= 4 ? 'border-cyan-primary bg-cyan-deep/30 text-cyan-bright' : 'border-arcade-border bg-arcade-card text-slate-500'}`}>
                <span className="font-bold block">4. ZERO DOWNTIME</span>
                <span className="text-[10px]">Restore 100% data flow</span>
              </div>
            </div>
          </div>
        )}

        {/* Side-by-Side Visual DOM Diff Viewer */}
        {scenario && (
          <div className="mt-6 space-y-2">
            <h3 className="font-pixel text-xs text-slate-300 flex items-center gap-2">
              <FileCode className="w-4 h-4 text-amber-primary" />
              <span>VISUAL EXTRACTION INSPECTOR & DOM DIFF</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 font-mono text-xs">
              {/* Left Box: Broken Target State */}
              <div className="pixel-box p-4 border-crimson-dark bg-arcade-panel space-y-2">
                <div className="flex items-center justify-between border-b border-arcade-border pb-2">
                  <span className="font-silkscreen text-[11px] text-crimson-bright font-bold">
                    [BEFORE] BROKEN TARGET DOM
                  </span>
                  <span className="text-[10px] text-crimson-bright">0 Rows Extracted</span>
                </div>

                <div>
                  <span className="text-slate-400 text-[11px] block">Legacy Extractor Rule:</span>
                  <code className="text-crimson-bright bg-arcade-bg px-2 py-1 block mt-1 border border-crimson-dark/50 text-[11px]">
                    {scenario.oldSelector}
                  </code>
                </div>

                <div>
                  <span className="text-slate-400 text-[11px] block">Mutated Target HTML Snippet:</span>
                  <pre className="bg-arcade-bg p-2 text-[10px] text-slate-300 border border-arcade-border overflow-x-auto mt-1 max-h-24">
                    {scenario.newBrokenDOM}
                  </pre>
                </div>

                <div className="p-2 bg-crimson-dark/20 border border-crimson-dark/40 text-[10px] text-crimson-bright">
                  <strong>Cause:</strong> {scenario.reason}
                </div>
              </div>

              {/* Center Box: Bright Data Scraper Studio Action */}
              <div className="pixel-box-amber p-4 bg-arcade-panel space-y-2 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-arcade-border pb-2">
                    <span className="font-silkscreen text-[11px] text-amber-bright font-bold">
                      [ACTION] BDATA HEAL ENGINE
                    </span>
                    <Flame className="w-3.5 h-3.5 text-amber-primary" />
                  </div>

                  <div className="mt-2">
                    <span className="text-slate-400 text-[11px] block">Plain-Language Repair Prompt:</span>
                    <p className="text-amber-glow bg-arcade-bg p-2 border border-amber-dark/60 text-[11px] mt-1 italic">
                      "{scenario.healPrompt}"
                    </p>
                  </div>

                  <div className="mt-3">
                    <span className="text-slate-400 text-[11px] block">Executed Terminal Command:</span>
                    <code className="text-slate-200 bg-arcade-bg p-2 border border-arcade-border block mt-1 text-[10px] text-pretty">
                      bdata scraper heal {currentCollector.id} "{scenario.healPrompt.slice(0, 45)}..."
                    </code>
                  </div>
                </div>

                <div className="p-2 bg-amber-deep/20 border border-amber-dark/40 text-[10px] text-amber-bright mt-3">
                  <strong>Engine:</strong> Scraper Studio rewrites selectors in &lt;4s with no human intervention needed.
                </div>
              </div>

              {/* Right Box: Repaired Target State */}
              <div className="pixel-box p-4 border-cyan-dark bg-arcade-panel space-y-2">
                <div className="flex items-center justify-between border-b border-arcade-border pb-2">
                  <span className="font-silkscreen text-[11px] text-cyan-bright font-bold">
                    [AFTER] REPAIRED EXTRACTION
                  </span>
                  <span className="text-[10px] text-cyan-bright font-bold">1,284 Rows Recovered</span>
                </div>

                <div>
                  <span className="text-slate-400 text-[11px] block">Synthesized Extractor Rule:</span>
                  <code className="text-cyan-bright bg-arcade-bg px-2 py-1 block mt-1 border border-cyan-dark/50 text-[11px]">
                    {scenario.healedSelector}
                  </code>
                </div>

                <div>
                  <span className="text-slate-400 text-[11px] block">Verified Structured Output:</span>
                  <pre className="bg-arcade-bg p-2 text-[10px] text-cyan-bright border border-arcade-border overflow-x-auto mt-1 max-h-24">
{JSON.stringify({
  field: scenario.brokenField,
  extracted_value: "$18,450,000",
  confidence: 0.99,
  status: "RESTORED"
}, null, 2)}
                  </pre>
                </div>

                <div className="p-2 bg-cyan-deep/20 border border-cyan-dark/40 text-[10px] text-cyan-bright">
                  <strong>Outcome:</strong> Collector restored to 100% HP. Zero missing records.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Self-Healing Audit Trail Table */}
      <div className="pixel-box p-5 bg-arcade-panel space-y-4">
        <div className="flex items-center justify-between border-b-2 border-arcade-border pb-3">
          <div>
            <h3 className="font-pixel text-sm text-amber-primary flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-primary" />
              <span>SELF-HEALING AUDIT TRAIL</span>
            </h3>
            <p className="font-mono text-xs text-slate-400 mt-0.5">
              Historical record of automatic extractor reconstructions across production scrapers.
            </p>
          </div>
          <span className="pixel-tag border-amber-primary text-amber-bright bg-amber-deep/40">
            {healingHistory.length} EVENTS LOGGED
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-arcade-border bg-arcade-card text-slate-400 text-[11px] font-silkscreen">
                <th className="p-3">TIMESTAMP</th>
                <th className="p-3">COLLECTOR</th>
                <th className="p-3">FIELD MUTATION</th>
                <th className="p-3">SYNTHESIZED RULE</th>
                <th className="p-3">ROWS RECOVERED</th>
                <th className="p-3">REPAIR DURATION</th>
                <th className="p-3">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-arcade-border">
              {healingHistory.map((evt) => (
                <tr key={evt.id} className="hover:bg-arcade-card/50 transition-colors">
                  <td className="p-3 text-slate-400 whitespace-nowrap">{evt.timestamp}</td>
                  <td className="p-3">
                    <span className="text-amber-bright font-bold block">{evt.collectorName}</span>
                    <span className="text-[10px] text-slate-500">{evt.collectorId}</span>
                  </td>
                  <td className="p-3 text-slate-300">
                    <code className="text-crimson-bright text-[10px]">{evt.fieldAffected}</code>
                  </td>
                  <td className="p-3 text-cyan-bright">
                    <code className="text-[11px] bg-arcade-bg px-1.5 py-0.5 border border-arcade-border">
                      {evt.healedSelector}
                    </code>
                  </td>
                  <td className="p-3 text-slate-200 font-bold">
                    +{evt.rowsRecovered.toLocaleString()} rows
                  </td>
                  <td className="p-3 text-slate-400">
                    {(evt.durationMs / 1000).toFixed(1)}s
                  </td>
                  <td className="p-3">
                    <span className="pixel-tag border-cyan-primary bg-cyan-deep text-cyan-bright text-[10px]">
                      ✓ {evt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
