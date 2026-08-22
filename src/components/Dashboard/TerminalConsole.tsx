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
      <div className="pixel-box-yellow p-6 bg-[#111827] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <TermIcon className="w-6 h-6 text-yellow-400" />
            <h2 className="font-pixel text-lg sm:text-xl text-yellow-400 font-bold">
              BRIGHT DATA CLI TERMINAL (<code className="text-yellow-300 font-bold">bdata</code>)
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyLogs}
              className="pixel-btn pixel-btn-dark text-xs gap-2 py-2.5 px-4 font-bold"
            >
              {copiedLogs ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLogs ? 'COPIED' : 'COPY LOGS'}</span>
            </button>
            <button
              onClick={() => scraperEngine.handleTerminalCommand('clear')}
              className="pixel-btn pixel-btn-dark text-xs gap-2 py-2.5 px-4 font-bold text-rose-400 hover:text-rose-300 border-rose-800"
            >
              <Trash2 className="w-4 h-4" />
              <span>CLEAR</span>
            </button>
          </div>
        </div>

        {/* Quick Command Chips */}
        <div className="flex items-center gap-2.5 flex-wrap pt-3 border-t border-slate-700">
          <span className="font-silkscreen text-xs text-slate-300 mr-2 font-bold">QUICK RUN:</span>
          {quickCommands.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickCommand(q.cmd)}
              className="font-mono text-xs bg-slate-800 hover:bg-slate-700 text-yellow-300 border border-slate-600 px-3.5 py-2 transition-colors font-bold"
            >
              $ {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="pixel-box p-6 bg-[#06080D] font-mono text-sm border-2 border-slate-700 min-h-[500px] max-h-[600px] overflow-y-auto flex flex-col justify-between">
        <div className="space-y-3">
          <div className="text-slate-400 text-xs pb-3 border-b border-slate-800 font-silkscreen font-bold">
            BRIGHT DATA SCRAPER STUDIO v1.4.0 · TERMINAL RUNNER ACTIVE
          </div>

          {logs.map((log) => {
            let badgeClass = 'text-slate-300 border-slate-700 bg-slate-800';
            if (log.level === 'cmd') badgeClass = 'text-black border-yellow-300 bg-yellow-400 font-bold';
            if (log.level === 'success') badgeClass = 'text-yellow-300 border-yellow-500 bg-yellow-950 font-bold';
            if (log.level === 'heal') badgeClass = 'text-yellow-300 border-yellow-400 bg-yellow-950 font-bold';
            if (log.level === 'warn') badgeClass = 'text-yellow-300 border-yellow-500 bg-yellow-950';
            if (log.level === 'error') badgeClass = 'text-white border-rose-500 bg-rose-700 font-bold';

            return (
              <div key={log.id} className="flex items-start gap-3.5 leading-relaxed text-sm">
                <span className="text-slate-500 text-xs shrink-0 select-none font-mono">
                  [{log.timestamp}]
                </span>
                <span className={`text-[10px] px-2 py-0.5 border uppercase shrink-0 font-silkscreen ${badgeClass}`}>
                  {log.level}
                </span>
                <span className={`whitespace-pre-wrap font-mono ${
                  log.level === 'cmd' ? 'text-yellow-300 font-bold' :
                  log.level === 'heal' ? 'text-yellow-400 font-bold' :
                  log.level === 'success' ? 'text-white font-bold' :
                  log.level === 'error' ? 'text-rose-400 font-bold' : 'text-slate-200'
                }`}>
                  {log.text}
                </span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleCommandSubmit} className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-3">
          <span className="text-yellow-400 font-bold text-lg select-none">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'bdata scraper list', 'bdata scraper heal c_gov_8f2a91' or 'help'..."
            className="flex-1 bg-transparent text-yellow-300 font-mono text-base outline-none placeholder-slate-500 font-bold"
            autoFocus
          />
          <span className="pixel-cursor" />
        </form>
      </div>
    </div>
  );
};
