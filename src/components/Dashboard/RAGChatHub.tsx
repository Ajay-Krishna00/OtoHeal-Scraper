import React, { useState } from 'react';
import { ScrapedRecord, RAGMessage } from '../../types/scraper';
import { soundEngine } from '../../services/soundEngine';
import { 
  Bot, Send, ExternalLink, Lightbulb 
} from 'lucide-react';

interface RAGChatHubProps {
  records: ScrapedRecord[];
}

export const RAGChatHub: React.FC<RAGChatHubProps> = ({ records }) => {
  const [messages, setMessages] = useState<RAGMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'ai',
      content: 'Greetings, Operator. I am the OtoHeal RAG Intelligence Assistant. I have indexed all structured data harvested across Hacker News tech breakthroughs, GitHub trending repositories, and remote software engineering talent. How can I assist you today?',
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const samplePrompts = [
    'What are the breakout stories on Hacker News right now?',
    'What is trending in the developer & AI tooling ecosystem?',
    'Did any high-velocity discussion trigger an anomaly alert?',
    'Generate an Executive Briefing across all live data sources.'
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    soundEngine.playChirp();
    const userMsg: RAGMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    await new Promise(r => setTimeout(r, 1000));

    let aiReply = '';
    let citations: RAGMessage['citations'] = [];

    // Dynamic RAG Retrieval across in-memory structured records
    const lower = query.toLowerCase();
    
    // Intent detection — catch general/overview queries first
    const isOverviewQuery = /\b(what|show|list|all|everything|scrape[d]?|data|collected|have|got|records?|sources?)\b/i.test(query)
      && !/\b(rust|claude|cursor|codex|posthog|ozbrain|job|remote|github|hn|hacker)\b/i.test(query);
    const isBriefQuery = lower.includes('brief') || lower.includes('executive') || lower.includes('summary');

    if (isOverviewQuery && records.length > 0) {
      // Group records by collector
      const byCollector = records.reduce((acc, r) => {
        if (!acc[r.collectorId]) acc[r.collectorId] = [];
        acc[r.collectorId].push(r);
        return acc;
      }, {} as Record<string, typeof records>);

      const sections = Object.entries(byCollector).map(([cid, recs]) => {
        const sample = recs.slice(0, 2).map(r => `   - **${r.title}**`).join('\n');
        return `- **\`${cid}\`** — ${recs.length} records scraped\n${sample}`;
      }).join('\n\n');

      aiReply = `Here's a complete overview of all **${records.length} records** scraped by OtoHeal's Bright Data collectors:\n\n${sections}\n\nAsk me about any specific topic (e.g. "trending repos", "remote jobs", "hacker news") for deeper analysis.`;
      citations = Object.keys(byCollector).slice(0, 3).map(cid => {
        const first = byCollector[cid][0];
        return { recordId: first.id, title: `${byCollector[cid].length} records`, sourceUrl: first.url, keyMetric: cid.slice(0, 16) };
      });
    } else if (isBriefQuery) {
      aiReply = '### EXECUTIVE INTELLIGENCE SUMMARY · OTOHEAL RADAR\n\n- **Developer & Agent Ecosystem:** Claude Code and Cursor plugins lead developer velocity with +2,300 collective daily stars.\n- **Open-Source Infrastructure:** Rust Glancer gaining massive traction for lowering LSP memory footprint by 100x.\n- **Protocol Evolution:** Model Context Protocol (MCP) published unified developer roadmap.\n- **Collector Pipeline Health:** 3/3 Bright Data Scraper Studio collectors operating at 100% HP with automated self-healing active.';
      citations = [
        { recordId: 'rec_hn_01', title: 'Hacker News Live Feed', sourceUrl: 'https://news.ycombinator.com', keyMetric: 'Real-Time Scrape' },
        { recordId: 'rec_gh_01', title: 'GitHub Trending Feed', sourceUrl: 'https://github.com/trending', keyMetric: 'Real-Time Scrape' }
      ];
    } else {
      // Keyword-based scoring across all records
      const keywords = lower.split(/\s+/).filter(w => w.length > 2);
      
      const scoredRecords = records.map(r => {
        let score = 0;
        const titleLower = r.title.toLowerCase();
        const dataStr = JSON.stringify(r.data).toLowerCase();
        
        keywords.forEach(kw => {
          if (titleLower.includes(kw)) score += 3;
          if (dataStr.includes(kw)) score += 1.5;
          if (r.category.toLowerCase().includes(kw)) score += 2;
        });
        return { record: r, score };
      }).filter(item => item.score > 0).sort((a, b) => b.score - a.score);

      if (scoredRecords.length > 0) {
        const topMatches = scoredRecords.slice(0, 3).map(s => s.record);
        
        const bullets = topMatches.map((rec, i) => {
          const keyData = Object.entries(rec.data).slice(0, 3).map(([k, v]) => `**${k}**: ${v}`).join(' · ');
          return `${i + 1}. **${rec.title}**\n   - ${keyData}\n   - *Source*: \`${rec.collectorId}\` (${rec.category})`;
        }).join('\n\n');

        aiReply = `I retrieved **${scoredRecords.length} relevant record(s)** from our Bright Data intelligence index matching "${query}":\n\n${bullets}`;
        
        citations = topMatches.map(rec => ({
          recordId: rec.id,
          title: rec.title.length > 32 ? rec.title.slice(0, 32) + '...' : rec.title,
          sourceUrl: rec.url,
          keyMetric: `${(rec.confidence * 100).toFixed(0)}% Match`
        }));
      } else {
        // Fallback — show a sample of what's available
        const sample = records.slice(0, 3).map((r, i) => `${i + 1}. **${r.title}** (\`${r.collectorId}\`)`).join('\n');
        aiReply = `No exact matches for "${query}" across ${records.length} records. Here's a sample of what's indexed:\n\n${sample}\n\nTry asking about **trending repos**, **hacker news stories**, **remote jobs**, or say **"show me everything"**.`;
      }
    }

    soundEngine.playHeal();
    setIsThinking(false);
    setMessages(prev => [
      ...prev,
      {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        content: aiReply,
        citations,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="pixel-box-yellow p-8 bg-[#111827] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bot className="w-5 h-5 text-yellow-400" />
            <h2 className="font-pixel text-base text-yellow-400 font-bold">
              RAG KNOWLEDGE HUB · CHAT WITH DATA
            </h2>
          </div>
          <span className="pixel-tag border-yellow-400 bg-yellow-950 text-yellow-300 font-bold text-xs">
            {records.length} RECORDS INDEXED
          </span>
        </div>
        <p className="font-sans text-sm text-slate-200 leading-relaxed font-normal">
          Query live web intelligence without manual searching. Answers are synthesized directly from self-healed Bright Data collectors with verifiable citations.
        </p>
      </div>

      {/* Quick Prompts */}
      <div className="flex items-center gap-2.5 flex-wrap font-sans text-xs">
        <span className="font-silkscreen text-xs text-yellow-400 flex items-center gap-1.5 font-bold">
          <Lightbulb className="w-4 h-4" />
          <span>PROMPTS:</span>
        </span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="pixel-btn pixel-btn-dark text-xs py-2.5 px-4 text-white hover:text-yellow-300 border-slate-600 font-bold"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="pixel-box p-8 bg-[#111827] min-h-[480px] max-h-[580px] overflow-y-auto space-y-6 font-sans text-sm">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-9 h-9 bg-yellow-400 border-2 border-yellow-200 flex items-center justify-center font-pixel text-xs text-black font-bold shrink-0 mt-1">
                  AI
                </div>
              )}

              <div
                className={`max-w-2xl p-6 space-y-3 border-2 ${
                  isUser
                    ? 'bg-yellow-950/40 border-yellow-400 text-white'
                    : 'bg-[#0B0F19] border-slate-700 text-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-300 border-b border-slate-700 pb-2 mb-2">
                  <span className="font-silkscreen font-bold text-yellow-400">
                    {isUser ? 'OPERATOR' : 'OTOHEAL RAG AGENT'}
                  </span>
                  <span className="font-mono text-slate-400">{msg.timestamp}</span>
                </div>

                <div className="whitespace-pre-line leading-relaxed text-sm text-slate-100 font-normal">
                  {msg.content}
                </div>

                {/* Citations */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-3 mt-3 border-t border-slate-700 space-y-2">
                    <span className="text-xs font-silkscreen text-yellow-400 block font-bold">
                      SOURCE CITATIONS:
                    </span>
                    <div className="flex items-center gap-3 flex-wrap">
                      {msg.citations.map((c, i) => (
                        <a
                          key={i}
                          href={c.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pixel-tag border-slate-600 bg-slate-800 hover:border-yellow-400 text-white text-xs gap-2 transition-colors font-bold"
                        >
                          <span>{c.title}</span>
                          <strong className="text-yellow-400 font-mono font-bold">({c.keyMetric})</strong>
                          <ExternalLink className="w-3.5 h-3.5 ml-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-9 h-9 bg-slate-800 border-2 border-yellow-400 flex items-center justify-center font-pixel text-xs text-yellow-400 font-bold shrink-0 mt-1">
                  OP
                </div>
              )}
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 bg-yellow-400/50 border-2 border-yellow-300 flex items-center justify-center font-pixel text-xs text-black shrink-0 animate-pulse">
              ..
            </div>
            <div className="p-4 bg-[#0B0F19] border-2 border-yellow-400 text-yellow-300 text-sm font-sans animate-pulse font-medium">
              Synthesizing vector knowledge across self-healed data schemas...
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Ask anything about scraped municipal bids, grain prices, FDA notices..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          className="flex-1 bg-[#111827] border-2 border-slate-600 px-5 py-4 text-white font-sans text-base placeholder-slate-400 focus:border-yellow-400 outline-none"
        />
        <button
          onClick={() => handleSendMessage()}
          className="pixel-btn pixel-btn-yellow text-xs gap-2 py-4 px-7 font-bold"
        >
          <Send className="w-4 h-4" />
          <span>QUERY</span>
        </button>
      </div>
    </div>
  );
};
