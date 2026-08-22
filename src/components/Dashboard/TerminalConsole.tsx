import React, { useState, useRef, useEffect } from 'react';
import { TerminalLog } from '../../types/scraper';
import { scraperEngine } from '../../services/scraperEngine';
import { soundEngine } from '../../services/soundEngine';
import { Terminal as TermIcon, Play, Trash2, HelpCircle, Shield, Copy, Check } from 'lucide-react';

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
    <div className="space-y-4">
      {/* Header & Quick Command Chips */}
      <div className="pixel-box-amber p-4 bg-arcade-panel space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <TermIcon className="w-5 h-5 text-amber-primary" />
            <h2 className="font-pixel text-sm text-amber-bright">
              BRIGHT DATA CLI TERMINAL (<code className="text-amber-glow">bdata</code>)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLogs}
              className="pixel-btn pixel-btn-dark text-[10px] gap-1 py-1 px-2.5"
            >
              {copiedLogs ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedLogs ? 'COPIED' : 'COPY LOGS'}</span>
            </button>
            <button
              onClick={() => scraperEngine.handleTerminalCommand('clear')}
              className="pixel-btn pixel-btn-dark text-[10px] gap-1 py-1 px-2.5 text-slate-400 hover:text-crimson-bright"
            >
              <Trash2 className="w-3 h-3" />
              <span>CLEAR</span>
            </button>
          </div>
        </div>

        {/* Quick Click Chips */}
        <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-arcade-border">
          <span className="font-silkscreen text-[10px] text-slate-400 mr-1">QUICK RUN:</span>
          {quickCommands.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickCommand(q.cmd)}
              className="font-mono text-[10px] bg-arcade-bg hover:bg-amber-primary/20 text-amber-glow hover:text-amber-bright border border-arcade-border px-2 py-1 transition-colors"
            >
              $ {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="pixel-box p-4 bg-[#070A0F] font-mono text-xs border-2 border-arcade-border shadow-pixel-dark min-h-[460px] max-h-[550px] overflow-y-auto flex flex-col justify-between">
        {/* Logs Output */}
        <div className="space-y-2">
          <div className="text-slate-500 text-[11px] pb-2 border-b border-arcade-border/40 font-silkscreen">
            BRIGHT DATA SCRAPER STUDIO v1.4.0 · TERMINAL RUNNER ACTIVE
          </div>

          {logs.map((log) => {
            let badgeClass = 'text-slate-400 border-slate-700 bg-slate-900';
            if (log.level === 'cmd') badgeClass = 'text-amber-bright border-amber-800 bg-amber-950 font-bold';
            if (log.level === 'success') badgeClass = 'text-cyan-bright border-cyan-800 bg-cyan-950 font-bold';
            if (log.level === 'heal') badgeClass = 'text-amber-glow border-amber-600 bg-amber-900 font-bold';
            if (log.level === 'warn') badgeClass = 'text-amber-bright border-amber-800 bg-amber-950';
            if (log.level === 'error') badgeClass = 'text-crimson-bright border-crimson-800 bg-crimson-950 font-bold';

            return (
              <div key={log.id} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-slate-600 text-[10px] shrink-0 select-none">
                  [{log.timestamp}]
                </span>
                <span className={`text-[9px] px-1 py-0.2 border uppercase shrink-0 font-silkscreen ${badgeClass}`}>
                  {log.level}
                </span>
                <span className={`whitespace-pre-wrap ${
                  log.level === 'cmd' ? 'text-amber-bright font-bold' :
                  log.level === 'heal' ? 'text-amber-glow' :
                  log.level === 'success' ? 'text-cyan-bright' :
                  log.level === 'error' ? 'text-crimson-bright' : 'text-slate-300'
                }`}>
                  {log.text}
                </span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Line with Blinking Cursor */}
        <form onSubmit={handleCommandSubmit} className="mt-4 pt-3 border-t border-arcade-border/60 flex items-center gap-2">
          <span className="text-amber-primary font-bold select-none">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'bdata scraper list', 'bdata scraper heal c_gov_8f2a91' or 'help'..."
            className="flex-1 bg-transparent text-amber-bright font-mono text-xs outline-none placeholder-slate-600"
            autoFocus
          />
          <span className="pixel-cursor" />
        </form>
      </div>
    </div>
  );
};
