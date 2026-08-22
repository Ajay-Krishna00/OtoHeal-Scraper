import React, { useState, useRef, useEffect } from 'react';
import { TerminalLog } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { Terminal as TermIcon, Trash2, Copy, Check } from 'lucide-react';

interface TerminalConsoleProps {
  logs: TerminalLog[];
}

export const TerminalConsole: React.FC<TerminalConsoleProps> = ({ logs }) => {
  const [input, setInput] = useState('');
  const [copiedLogs, setCopiedLogs] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    soundEngine.playTerminal();
    const cmd = input;
    setInput('');
    const output = await scraperEngine.handleTerminalCommand(cmd);
    if (output) {
      scraperEngine.addLog('info', output);
    }
  };

  const handleQuickCommand = async (cmd: string) => {
    soundEngine.playTerminal();
    const output = await scraperEngine.handleTerminalCommand(cmd);
    if (output) {
      scraperEngine.addLog('info', output);
    }
  };

  const handleCopyLogs = () => {
    soundEngine.playChirp();
    const logText = logs.map(l => `[${l.timestamp}] [${l.level.toUpperCase()}] ${l.text}`).join('\n');
    navigator.clipboard.writeText(logText);
    setCopiedLogs(true);
    setTimeout(() => setCopiedLogs(false), 2000);
  };

  const quickCommands = [
    { label: 'bdata login', cmd: 'bdata login' },
    { label: 'bdata scraper list', cmd: 'bdata scraper list' },
    { label: 'bdata run gov', cmd: 'bdata scraper run c_gov_8f2a91' },
    { label: 'bdata heal gov', cmd: 'bdata scraper heal c_gov_8f2a91 "The budget value moved to data-role=estimated-value child span.amt"' },
    { label: 'status', cmd: 'status' },
    { label: 'rules (CLAUDE.md)', cmd: 'rules' },
    { label: 'help', cmd: 'help' },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Quick Commands */}
      <div className="pixel-box-yellow p-6 bg-dark-surface space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <TermIcon className="w-5 h-5 text-yellow-primary" />
            <h2 className="font-pixel text-base sm:text-lg text-yellow-bright">
              BRIGHT DATA CLI TERMINAL (<code className="text-yellow-bright font-bold">bdata</code>)
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyLogs}
              className="pixel-btn pixel-btn-dark text-xs gap-1.5 py-2 px-3.5"
            >
              {copiedLogs ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLogs ? 'COPIED' : 'COPY LOGS'}</span>
            </button>
            <button
              onClick={() => scraperEngine.handleTerminalCommand('clear')}
              className="pixel-btn pixel-btn-dark text-xs gap-1.5 py-2 px-3.5 text-zinc-slate hover:text-coral-primary"
            >
              <Trash2 className="w-4 h-4" />
              <span>CLEAR</span>
            </button>
          </div>
        </div>

        {/* Quick Command Chips */}
        <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-dark-border">
          <span className="font-silkscreen text-xs text-zinc-slate mr-1.5">QUICK RUN:</span>
          {quickCommands.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickCommand(q.cmd)}
              className="font-mono text-xs bg-dark-bg hover:bg-yellow-primary/10 text-yellow-primary border border-dark-border px-3 py-1.5 transition-colors font-bold"
            >
              $ {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="pixel-box p-6 bg-[#06080D] font-mono text-xs sm:text-sm border-2 border-dark-border min-h-[480px] max-h-[580px] overflow-y-auto flex flex-col justify-between">
        <div className="space-y-3">
          <div className="text-zinc-slate text-xs pb-3 border-b border-dark-border/40 font-silkscreen">
            BRIGHT DATA SCRAPER STUDIO v1.4.0 · TERMINAL RUNNER ACTIVE
          </div>

          {logs.map((log) => {
            let badgeClass = 'text-zinc-slate border-zinc-dark bg-dark-card';
            if (log.level === 'cmd') badgeClass = 'text-yellow-bright border-yellow-dark bg-yellow-deep font-bold';
            if (log.level === 'success') badgeClass = 'text-yellow-primary border-yellow-dark bg-yellow-deep font-bold';
            if (log.level === 'heal') badgeClass = 'text-yellow-bright border-yellow-primary bg-yellow-deep font-bold';
            if (log.level === 'warn') badgeClass = 'text-yellow-bright border-yellow-dark bg-yellow-deep';
            if (log.level === 'error') badgeClass = 'text-coral-bright border-coral-dark bg-coral-dark font-bold';

            return (
              <div key={log.id} className="flex items-start gap-3 leading-relaxed">
                <span className="text-zinc-slate text-xs shrink-0 select-none">
                  [{log.timestamp}]
                </span>
                <span className={`text-[10px] px-1.5 py-0.5 border uppercase shrink-0 font-silkscreen ${badgeClass}`}>
                  {log.level}
                </span>
                <span className={`whitespace-pre-wrap ${
                  log.level === 'cmd' ? 'text-yellow-bright font-bold' :
                  log.level === 'heal' ? 'text-yellow-primary' :
                  log.level === 'success' ? 'text-zinc-light' :
                  log.level === 'error' ? 'text-coral-bright' : 'text-zinc-slate'
                }`}>
                  {log.text}
                </span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleCommandSubmit} className="mt-5 pt-3.5 border-t border-dark-border flex items-center gap-3">
          <span className="text-yellow-primary font-bold text-base select-none">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'bdata scraper list', 'bdata scraper heal c_gov_8f2a91' or 'help'..."
            className="flex-1 bg-transparent text-yellow-bright font-mono text-sm outline-none placeholder-zinc-slate"
            autoFocus
          />
          <span className="pixel-cursor" />
        </form>
      </div>
    </div>
  );
};
