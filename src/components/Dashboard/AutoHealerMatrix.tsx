import React, { useState } from 'react';
import { Collector, HealingEvent } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { firePixelConfetti } from '../../services/pixelConfetti';
import { 
  RefreshCw, Sparkles, Clock, Flame, Bug, FileCode, ShieldCheck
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

    firePixelConfetti();
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="pixel-box-yellow p-6 bg-[#111827] space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-yellow-400" />
              <h2 className="font-pixel text-lg sm:text-xl text-yellow-400 font-bold">
                AUTONOMOUS SELF-HEALING ENGINE
              </h2>
            </div>
            <p className="font-sans text-sm text-slate-200 mt-2 max-w-3xl leading-relaxed font-normal">
              When target sites change their layout or class names, the <strong>OtoHeal Watchdog</strong> catches empty extraction anomalies and executes <code className="text-yellow-300 font-bold bg-slate-800 px-2 py-0.5 border border-slate-600">bdata scraper heal</code> in real time with zero downstream gap.
            </p>
          </div>

          {/* Collector Target Picker */}
          <div className="shrink-0 flex items-center gap-3 bg-[#0B0F19] p-3 border-2 border-slate-700">
            <span className="font-silkscreen text-xs text-white font-bold">TARGET:</span>
            <select
              value={activeCollectorId}
              onChange={(e) => {
                soundEngine.playChirp();
                setActiveCollectorId(e.target.value);
                setHealingPhase(0);
              }}
              className="bg-slate-800 border border-slate-600 text-yellow-300 font-mono text-sm px-3 py-1.5 outline-none font-bold"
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
        isBroken ? 'pixel-box-coral' : 'border-slate-700'
      }`}>
        {/* Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-700 pb-5">
          <div className="flex items-center gap-4">
            <div className={`w-4 h-4 rounded-none ${
              isBroken ? 'bg-rose-500 animate-ping' : isHealing ? 'bg-yellow-400 animate-spin' : 'bg-yellow-400'
            }`} />
            <div>
              <div className="flex items-center gap-3">
                <span className="font-silkscreen text-lg text-white font-bold">
                  {currentCollector.name}
                </span>
                <span className="font-mono text-sm text-yellow-400 font-bold">[{currentCollector.id}]</span>
              </div>
              <p className="font-sans text-sm text-slate-300 mt-1">
                {currentCollector.targetUrl}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {scenario && !isBroken && !isHealing && (
              <button
                onClick={handleSimulateBreak}
                className="pixel-btn pixel-btn-coral text-xs gap-2 py-3 px-5 font-bold"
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
                className="pixel-btn pixel-btn-yellow text-xs gap-2 py-3 px-5 font-bold"
              >
                <RefreshCw className={`w-4 h-4 ${isHealing ? 'animate-spin' : ''}`} />
                <span>{isHealing ? 'HEALING IN PROGRESS...' : '2. EXECUTE BDATA HEAL'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Health State & Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-slate-800/80 p-5 border-2 border-slate-700">
            <span className="font-silkscreen text-xs text-slate-300 block mb-2 font-bold">COLLECTOR HEALTH</span>
            <div className="flex items-center justify-between font-sans text-base mb-2">
              <span className={`font-bold font-mono ${currentCollector.healthScore > 50 ? 'text-yellow-400' : 'text-rose-400'}`}>
                {currentCollector.healthScore}% {isBroken ? 'CRITICAL DRIFT' : 'OPTIMAL'}
              </span>
              <span className="text-slate-300 text-xs font-bold">{currentCollector.healingCount} Total Heals</span>
            </div>
            <div className="pixel-hp-container">
              <div
                className={`pixel-hp-bar ${currentCollector.healthScore > 50 ? 'bg-yellow-400' : 'bg-rose-500'}`}
                style={{ width: `${currentCollector.healthScore}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-800/80 p-5 border-2 border-slate-700">
            <span className="font-silkscreen text-xs text-slate-300 block mb-2 font-bold">WATCHDOG STATUS</span>
            <div className="flex items-center gap-2 font-sans text-base">
              <ShieldCheck className={`w-5 h-5 ${isBroken ? 'text-rose-400' : 'text-yellow-400'}`} />
              <span className={isBroken ? 'text-rose-400 font-bold' : 'text-white font-bold'}>
                {isBroken ? 'SCHEMA DRIFT DETECTED' : 'EXTRACTION INTEGRITY 100%'}
              </span>
            </div>
            <p className="font-sans text-xs text-slate-300 mt-1 font-medium">
              {isBroken ? `Null field detected: '${scenario?.brokenField}'` : 'Zero missing required fields'}
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 border-2 border-slate-700">
            <span className="font-silkscreen text-xs text-slate-300 block mb-2 font-bold">ZERO-DOWNTIME PROXY API</span>
            <div className="font-mono text-xs text-yellow-300 truncate font-bold">
              POST /dca/trigger?collector={currentCollector.id}
            </div>
            <p className="font-sans text-xs text-slate-300 mt-1 font-medium">
              Downstream consumer pipelines continue running
            </p>
          </div>
        </div>

        {/* 4-Step Healing Progress */}
        {(isHealing || healingPhase > 0) && (
          <div className="mt-6 bg-[#0B0F19] p-6 border-2 border-yellow-400 space-y-4">
            <div className="flex items-center justify-between font-silkscreen text-sm text-yellow-400 font-bold">
              <span className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-yellow-400" />
                <span>AUTONOMOUS REPAIR PIPELINE</span>
              </span>
              <span className="font-mono text-sm">{healingPhase}/4 PHASES COMPLETE</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans text-xs">
              <div className={`p-4 border-2 ${healingPhase >= 1 ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300' : 'border-slate-700 bg-slate-800 text-slate-400'}`}>
                <span className="font-bold block text-sm mb-1 font-silkscreen">1. DOM SCAN</span>
                <span className="text-xs font-medium">Isolate null schema fields</span>
              </div>
              <div className={`p-4 border-2 ${healingPhase >= 2 ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300' : 'border-slate-700 bg-slate-800 text-slate-400'}`}>
                <span className="font-bold block text-sm mb-1 font-silkscreen">2. BDATA HEAL</span>
                <span className="text-xs font-medium">Scraper Studio AI synthesis</span>
              </div>
              <div className={`p-4 border-2 ${healingPhase >= 3 ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300' : 'border-slate-700 bg-slate-800 text-slate-400'}`}>
                <span className="font-bold block text-sm mb-1 font-silkscreen">3. VALIDATE</span>
                <span className="text-xs font-medium">Verify payload schema integrity</span>
              </div>
              <div className={`p-4 border-2 ${healingPhase >= 4 ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300' : 'border-slate-700 bg-slate-800 text-slate-400'}`}>
                <span className="font-bold block text-sm mb-1 font-silkscreen">4. RESTORE</span>
                <span className="text-xs font-medium">100% data fidelity restored</span>
              </div>
            </div>
          </div>
        )}

        {/* Side-by-Side Visual DOM Diff */}
        {scenario && (
          <div className="mt-8 space-y-4">
            <h3 className="font-pixel text-base text-white flex items-center gap-2.5 font-bold">
              <FileCode className="w-5 h-5 text-yellow-400" />
              <span>VISUAL EXTRACTION INSPECTOR & DOM DIFF</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
              {/* Left Box: Broken Target State */}
              <div className="pixel-box p-6 border-rose-600 bg-[#140C12] space-y-4">
                <div className="flex items-center justify-between border-b border-rose-800 pb-3">
                  <span className="font-silkscreen text-xs text-rose-300 font-bold">
                    [BEFORE] BROKEN DOM
                  </span>
                  <span className="text-xs text-rose-400 font-bold">0 Rows</span>
                </div>

                <div>
                  <span className="text-slate-300 text-xs block mb-1.5 font-sans font-medium">Legacy Extractor Rule:</span>
                  <code className="text-rose-300 bg-black/70 px-3 py-2 block border border-rose-700 text-xs font-bold">
                    {scenario.oldSelector}
                  </code>
                </div>

                <div>
                  <span className="text-slate-300 text-xs block mb-1.5 font-sans font-medium">Mutated Target HTML:</span>
                  <pre className="bg-black/70 p-3 text-xs text-slate-200 border border-slate-700 overflow-x-auto max-h-32 leading-relaxed">
                    {scenario.newBrokenDOM}
                  </pre>
                </div>

                <div className="p-3 bg-rose-950/80 border border-rose-700 text-xs text-rose-200 font-sans leading-relaxed">
                  <strong>Cause:</strong> {scenario.reason}
                </div>
              </div>

              {/* Center Box: Bright Data Scraper Studio Action */}
              <div className="pixel-box-yellow p-6 bg-[#111827] space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                    <span className="font-silkscreen text-xs text-yellow-300 font-bold">
                      [ACTION] BDATA HEAL
                    </span>
                    <Flame className="w-4 h-4 text-yellow-400" />
                  </div>

                  <div className="mt-3">
                    <span className="text-slate-300 text-xs block mb-1.5 font-sans font-medium">Plain-Language Repair Prompt:</span>
                    <p className="text-yellow-300 bg-[#0B0F19] p-3 border border-yellow-500/60 text-xs italic leading-relaxed font-sans">
                      "{scenario.healPrompt}"
                    </p>
                  </div>

                  <div className="mt-3">
                    <span className="text-slate-300 text-xs block mb-1.5 font-sans font-medium">Executed Terminal Command:</span>
                    <code className="text-white bg-[#0B0F19] p-3 border border-slate-700 block text-xs font-bold leading-relaxed">
                      bdata scraper heal {currentCollector.id} "{scenario.healPrompt.slice(0, 40)}..."
                    </code>
                  </div>
                </div>

                <div className="p-3 bg-yellow-950/60 border border-yellow-500/50 text-xs text-yellow-200 font-sans mt-3 leading-relaxed">
                  <strong>Engine:</strong> Scraper Studio rewrites selectors in &lt;4s autonomously.
                </div>
              </div>

              {/* Right Box: Repaired Target State */}
              <div className="pixel-box p-6 border-yellow-500 bg-[#111827] space-y-4">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <span className="font-silkscreen text-xs text-yellow-300 font-bold">
                    [AFTER] REPAIRED EXTRACTION
                  </span>
                  <span className="text-xs text-yellow-400 font-bold">1,284 Rows</span>
                </div>

                <div>
                  <span className="text-slate-300 text-xs block mb-1.5 font-sans font-medium">Synthesized Extractor Rule:</span>
                  <code className="text-yellow-300 bg-black/70 px-3 py-2 block border border-yellow-500/60 text-xs font-bold">
                    {scenario.healedSelector}
                  </code>
                </div>

                <div>
                  <span className="text-slate-300 text-xs block mb-1.5 font-sans font-medium">Verified Structured Output:</span>
                  <pre className="bg-black/70 p-3 text-xs text-yellow-300 border border-slate-700 overflow-x-auto max-h-32 leading-relaxed">
{JSON.stringify({
  field: scenario.brokenField,
  extracted_value: "$18,450,000",
  confidence: 0.99,
  status: "RESTORED"
}, null, 2)}
                  </pre>
                </div>

                <div className="p-3 bg-yellow-950/60 border border-yellow-500/50 text-xs text-yellow-200 font-sans leading-relaxed">
                  <strong>Outcome:</strong> Collector restored to 100% HP. Zero missing records.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Audit Trail */}
      <div className="pixel-box p-6 bg-[#111827] space-y-4">
        <div className="flex items-center justify-between border-b-2 border-slate-700 pb-4">
          <div>
            <h3 className="font-pixel text-base text-yellow-400 flex items-center gap-2.5 font-bold">
              <Clock className="w-5 h-5 text-yellow-400" />
              <span>SELF-HEALING AUDIT TRAIL</span>
            </h3>
            <p className="font-sans text-sm text-slate-300 mt-1 font-medium">
              Historical ledger of automated extractor reconstructions across production scrapers.
            </p>
          </div>
          <span className="pixel-tag border-yellow-400 text-yellow-300 bg-yellow-950/80 text-xs font-bold">
            {healingHistory.length} EVENTS LOGGED
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-700 bg-slate-800 text-white font-silkscreen text-xs font-bold">
                <th className="p-4">TIMESTAMP</th>
                <th className="p-4">COLLECTOR</th>
                <th className="p-4">FIELD MUTATION</th>
                <th className="p-4">SYNTHESIZED RULE</th>
                <th className="p-4">ROWS RECOVERED</th>
                <th className="p-4">DURATION</th>
                <th className="p-4">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {healingHistory.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-800/60 transition-colors">
                  <td className="p-4 text-slate-300 whitespace-nowrap font-mono text-xs">{evt.timestamp}</td>
                  <td className="p-4">
                    <span className="text-white font-bold block">{evt.collectorName}</span>
                    <span className="text-xs text-yellow-400 font-mono font-bold">{evt.collectorId}</span>
                  </td>
                  <td className="p-4 text-white">
                    <code className="text-rose-400 font-mono text-xs font-bold bg-rose-950 px-2 py-0.5 border border-rose-700">{evt.fieldAffected}</code>
                  </td>
                  <td className="p-4 text-yellow-300 font-mono text-xs">
                    <code className="bg-black/60 px-2.5 py-1 border border-slate-700 block text-xs">
                      {evt.healedSelector}
                    </code>
                  </td>
                  <td className="p-4 text-white font-bold font-mono">
                    +{evt.rowsRecovered.toLocaleString()} rows
                  </td>
                  <td className="p-4 text-slate-300 font-mono text-xs">
                    {(evt.durationMs / 1000).toFixed(1)}s
                  </td>
                  <td className="p-4">
                    <span className="pixel-tag border-yellow-400 bg-yellow-950 text-yellow-300 text-xs font-bold">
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
