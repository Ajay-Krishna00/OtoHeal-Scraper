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

    // Fire pixel confetti
    firePixelConfetti();
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="pixel-box-yellow p-6 bg-dark-surface space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-yellow-primary" />
              <h2 className="font-pixel text-base sm:text-lg text-yellow-bright">
                AUTONOMOUS SELF-HEALING ENGINE
              </h2>
            </div>
            <p className="font-mono text-xs sm:text-sm text-zinc-slate mt-1.5 max-w-3xl leading-relaxed">
              When target sites alter their DOM or class names, the <strong>OtoHeal Watchdog</strong> catches empty extraction anomalies and executes <code className="text-yellow-bright font-bold">bdata scraper heal</code> in real time with zero downstream downtime.
            </p>
          </div>

          {/* Collector Target Picker */}
          <div className="shrink-0 flex items-center gap-2.5 bg-dark-bg p-2.5 border border-dark-border">
            <span className="font-silkscreen text-xs text-zinc-slate">TARGET:</span>
            <select
              value={activeCollectorId}
              onChange={(e) => {
                soundEngine.playChirp();
                setActiveCollectorId(e.target.value);
                setHealingPhase(0);
              }}
              className="bg-dark-card border border-dark-border text-yellow-primary font-mono text-xs px-3 py-1.5 outline-none font-bold"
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
        isBroken ? 'pixel-box-coral' : 'border-dark-border'
      }`}>
        {/* Cockpit Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-dark-border pb-5">
          <div className="flex items-center gap-3.5">
            <div className={`w-4 h-4 ${
              isBroken ? 'bg-coral-primary animate-ping' : isHealing ? 'bg-yellow-bright animate-spin' : 'bg-yellow-primary'
            }`} />
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-silkscreen text-base text-zinc-light font-bold">
                  {currentCollector.name}
                </span>
                <span className="font-mono text-xs text-yellow-primary font-bold">[{currentCollector.id}]</span>
              </div>
              <p className="font-mono text-xs text-zinc-slate mt-0.5">
                {currentCollector.targetUrl}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {scenario && !isBroken && !isHealing && (
              <button
                onClick={handleSimulateBreak}
                className="pixel-btn pixel-btn-coral text-xs gap-2 py-2 px-4"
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
                className="pixel-btn pixel-btn-yellow text-xs gap-2 py-2 px-4"
              >
                <RefreshCw className={`w-4 h-4 ${isHealing ? 'animate-spin' : ''}`} />
                <span>{isHealing ? 'HEALING IN PROGRESS...' : '2. EXECUTE BDATA HEAL'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Health State & Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          <div className="bg-dark-card p-4 border border-dark-border">
            <span className="font-silkscreen text-xs text-zinc-slate block mb-1.5">COLLECTOR HEALTH</span>
            <div className="flex items-center justify-between font-mono text-sm mb-1.5">
              <span className={currentCollector.healthScore > 50 ? 'text-yellow-primary font-bold' : 'text-coral-primary font-bold'}>
                {currentCollector.healthScore}% {isBroken ? 'CRITICAL DRIFT' : 'OPTIMAL'}
              </span>
              <span className="text-zinc-slate text-xs">{currentCollector.healingCount} Total Heals</span>
            </div>
            <div className="pixel-hp-container">
              <div
                className={`pixel-hp-bar ${currentCollector.healthScore > 50 ? 'bg-yellow-primary' : 'bg-coral-primary'}`}
                style={{ width: `${currentCollector.healthScore}%` }}
              />
            </div>
          </div>

          <div className="bg-dark-card p-4 border border-dark-border">
            <span className="font-silkscreen text-xs text-zinc-slate block mb-1.5">WATCHDOG CIRCUIT STATUS</span>
            <div className="flex items-center gap-2 font-mono text-sm">
              <ShieldCheck className={`w-4 h-4 ${isBroken ? 'text-coral-primary' : 'text-yellow-primary'}`} />
              <span className={isBroken ? 'text-coral-primary font-bold' : 'text-zinc-light font-bold'}>
                {isBroken ? 'SCHEMA ANOMALY DETECTED' : 'EXTRACTION INTEGRITY 100%'}
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-slate mt-1">
              {isBroken ? `Null field: '${scenario?.brokenField}'` : 'Zero missing required fields'}
            </p>
          </div>

          <div className="bg-dark-card p-4 border border-dark-border">
            <span className="font-silkscreen text-xs text-zinc-slate block mb-1.5">ZERO-DOWNTIME PROXY API</span>
            <div className="font-mono text-xs text-yellow-primary truncate font-bold">
              POST /dca/trigger?collector={currentCollector.id}
            </div>
            <p className="font-mono text-xs text-zinc-slate mt-1">
              Downstream consumer pipelines continue running
            </p>
          </div>
        </div>

        {/* 4-Step Healing Progress */}
        {(isHealing || healingPhase > 0) && (
          <div className="mt-6 bg-dark-bg p-5 border-2 border-yellow-primary/40 space-y-3">
            <div className="flex items-center justify-between font-silkscreen text-xs text-yellow-primary">
              <span className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-yellow-primary" />
                <span>AUTONOMOUS REPAIR PIPELINE</span>
              </span>
              <span className="font-mono text-xs">{healingPhase}/4 PHASES COMPLETE</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              <div className={`p-3 border ${healingPhase >= 1 ? 'border-yellow-primary bg-yellow-deep/20 text-yellow-bright' : 'border-dark-border bg-dark-card text-zinc-slate'}`}>
                <span className="font-bold block text-sm">1. DOM SCAN</span>
                <span className="text-xs">Isolate null schema fields</span>
              </div>
              <div className={`p-3 border ${healingPhase >= 2 ? 'border-yellow-primary bg-yellow-deep/20 text-yellow-bright' : 'border-dark-border bg-dark-card text-zinc-slate'}`}>
                <span className="font-bold block text-sm">2. BDATA HEAL</span>
                <span className="text-xs">Scraper Studio AI synthesis</span>
              </div>
              <div className={`p-3 border ${healingPhase >= 3 ? 'border-yellow-primary bg-yellow-deep/20 text-yellow-bright' : 'border-dark-border bg-dark-card text-zinc-slate'}`}>
                <span className="font-bold block text-sm">3. RULE VALIDATE</span>
                <span className="text-xs">Verify payload schema integrity</span>
              </div>
              <div className={`p-3 border ${healingPhase >= 4 ? 'border-yellow-primary bg-yellow-deep/30 text-yellow-bright' : 'border-dark-border bg-dark-card text-zinc-slate'}`}>
                <span className="font-bold block text-sm">4. RESTORE</span>
                <span className="text-xs">100% data fidelity restored</span>
              </div>
            </div>
          </div>
        )}

        {/* Side-by-Side Visual DOM Diff */}
        {scenario && (
          <div className="mt-8 space-y-3">
            <h3 className="font-pixel text-sm text-zinc-light flex items-center gap-2">
              <FileCode className="w-4 h-4 text-yellow-primary" />
              <span>VISUAL EXTRACTION INSPECTOR & DOM DIFF</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 font-mono text-xs">
              {/* Left Box: Broken Target State */}
              <div className="pixel-box p-5 border-coral-dark bg-dark-surface space-y-3">
                <div className="flex items-center justify-between border-b border-dark-border pb-2.5">
                  <span className="font-silkscreen text-xs text-coral-bright font-bold">
                    [BEFORE] BROKEN TARGET DOM
                  </span>
                  <span className="text-xs text-coral-bright">0 Rows Extracted</span>
                </div>

                <div>
                  <span className="text-zinc-slate text-xs block mb-1">Legacy Extractor Rule:</span>
                  <code className="text-coral-bright bg-dark-bg px-2.5 py-1.5 block border border-coral-dark/50 text-xs">
                    {scenario.oldSelector}
                  </code>
                </div>

                <div>
                  <span className="text-zinc-slate text-xs block mb-1">Mutated Target HTML:</span>
                  <pre className="bg-dark-bg p-3 text-xs text-zinc-light border border-dark-border overflow-x-auto max-h-28">
                    {scenario.newBrokenDOM}
                  </pre>
                </div>

                <div className="p-2.5 bg-coral-dark/20 border border-coral-dark/40 text-xs text-coral-bright">
                  <strong>Cause:</strong> {scenario.reason}
                </div>
              </div>

              {/* Center Box: Bright Data Scraper Studio Action */}
              <div className="pixel-box-yellow p-5 bg-dark-surface space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-dark-border pb-2.5">
                    <span className="font-silkscreen text-xs text-yellow-bright font-bold">
                      [ACTION] BDATA HEAL ENGINE
                    </span>
                    <Flame className="w-4 h-4 text-yellow-primary" />
                  </div>

                  <div className="mt-3">
                    <span className="text-zinc-slate text-xs block mb-1">Plain-Language Repair Prompt:</span>
                    <p className="text-yellow-bright bg-dark-bg p-3 border border-yellow-dark/60 text-xs italic leading-relaxed">
                      "{scenario.healPrompt}"
                    </p>
                  </div>

                  <div className="mt-3">
                    <span className="text-zinc-slate text-xs block mb-1">Executed Terminal Command:</span>
                    <code className="text-zinc-light bg-dark-bg p-2.5 border border-dark-border block text-xs">
                      bdata scraper heal {currentCollector.id} "{scenario.healPrompt.slice(0, 40)}..."
                    </code>
                  </div>
                </div>

                <div className="p-2.5 bg-yellow-deep/20 border border-yellow-dark/40 text-xs text-yellow-bright mt-3">
                  <strong>Engine:</strong> Scraper Studio rewrites selectors in &lt;4s autonomously.
                </div>
              </div>

              {/* Right Box: Repaired Target State */}
              <div className="pixel-box p-5 border-yellow-dark bg-dark-surface space-y-3">
                <div className="flex items-center justify-between border-b border-dark-border pb-2.5">
                  <span className="font-silkscreen text-xs text-yellow-bright font-bold">
                    [AFTER] REPAIRED EXTRACTION
                  </span>
                  <span className="text-xs text-yellow-bright font-bold">1,284 Rows Recovered</span>
                </div>

                <div>
                  <span className="text-zinc-slate text-xs block mb-1">Synthesized Extractor Rule:</span>
                  <code className="text-yellow-bright bg-dark-bg px-2.5 py-1.5 block border border-yellow-dark/50 text-xs">
                    {scenario.healedSelector}
                  </code>
                </div>

                <div>
                  <span className="text-zinc-slate text-xs block mb-1">Verified Structured Output:</span>
                  <pre className="bg-dark-bg p-3 text-xs text-yellow-bright border border-dark-border overflow-x-auto max-h-28">
{JSON.stringify({
  field: scenario.brokenField,
  extracted_value: "$18,450,000",
  confidence: 0.99,
  status: "RESTORED"
}, null, 2)}
                  </pre>
                </div>

                <div className="p-2.5 bg-yellow-deep/20 border border-yellow-dark/40 text-xs text-yellow-bright">
                  <strong>Outcome:</strong> Collector restored to 100% HP. Zero missing records.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Self-Healing Audit Trail */}
      <div className="pixel-box p-6 bg-dark-surface space-y-4">
        <div className="flex items-center justify-between border-b-2 border-dark-border pb-3.5">
          <div>
            <h3 className="font-pixel text-sm text-yellow-primary flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-primary" />
              <span>SELF-HEALING AUDIT TRAIL</span>
            </h3>
            <p className="font-mono text-xs text-zinc-slate mt-1">
              Historical ledger of automated extractor reconstructions across production scrapers.
            </p>
          </div>
          <span className="pixel-tag border-yellow-primary text-yellow-bright bg-yellow-deep/40">
            {healingHistory.length} EVENTS LOGGED
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-dark-border bg-dark-card text-zinc-slate text-xs font-silkscreen">
                <th className="p-3.5">TIMESTAMP</th>
                <th className="p-3.5">COLLECTOR</th>
                <th className="p-3.5">FIELD MUTATION</th>
                <th className="p-3.5">SYNTHESIZED RULE</th>
                <th className="p-3.5">ROWS RECOVERED</th>
                <th className="p-3.5">DURATION</th>
                <th className="p-3.5">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border">
              {healingHistory.map((evt) => (
                <tr key={evt.id} className="hover:bg-dark-card/50 transition-colors">
                  <td className="p-3.5 text-zinc-slate whitespace-nowrap">{evt.timestamp}</td>
                  <td className="p-3.5">
                    <span className="text-zinc-light font-bold block">{evt.collectorName}</span>
                    <span className="text-xs text-yellow-primary font-mono">{evt.collectorId}</span>
                  </td>
                  <td className="p-3.5 text-zinc-light">
                    <code className="text-coral-bright text-xs">{evt.fieldAffected}</code>
                  </td>
                  <td className="p-3.5 text-yellow-bright">
                    <code className="text-xs bg-dark-bg px-2 py-1 border border-dark-border">
                      {evt.healedSelector}
                    </code>
                  </td>
                  <td className="p-3.5 text-zinc-light font-bold">
                    +{evt.rowsRecovered.toLocaleString()} rows
                  </td>
                  <td className="p-3.5 text-zinc-slate">
                    {(evt.durationMs / 1000).toFixed(1)}s
                  </td>
                  <td className="p-3.5">
                    <span className="pixel-tag border-yellow-primary bg-yellow-deep text-yellow-bright text-xs font-bold">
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
