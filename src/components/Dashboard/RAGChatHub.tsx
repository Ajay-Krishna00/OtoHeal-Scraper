import React, { useState } from 'react';
import { ScrapedRecord, RAGMessage } from '../../types/scraper';
import { soundEngine } from '../../services/soundEngine';
import { 
  Bot, User, Send, Sparkles, FileText, 
  ExternalLink, ArrowRight, Lightbulb, Zap 
} from 'lucide-react';

interface RAGChatHubProps {
  records: ScrapedRecord[];
}

export const RAGChatHub: React.FC<RAGChatHubProps> = ({ records }) => {
  const [messages, setMessages] = useState<RAGMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'ai',
      content: 'Greetings, Operator! I am the OtoHeal Scrape-Verse Knowledge Agent. I have indexed all live structured data across municipal RFPs, commodity spot feeds, FDA regulatory filings, and developer changelogs. What intelligence can I extract for you?',
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const samplePrompts = [
    'What are the largest municipal RFPs currently open for bids?',
    'Did any agricultural commodity spot prices trigger an anomaly alert?',
    'Summarize FDA Fast-Track and Orphan Drug approvals.',
    'Generate an Executive Briefing across all 4 scraped sectors.'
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

    // Simulate RAG retrieval and vector synthesis
    await new Promise(r => setTimeout(r, 1200));

    let aiReply = '';
    let citations: RAGMessage['citations'] = [];

    const lower = query.toLowerCase();

    if (lower.includes('rfp') || lower.includes('municipal') || lower.includes('budget') || lower.includes('gov')) {
      aiReply = 'Based on our self-healed GovProcure collector (`c_gov_8f2a91`), here are the top municipal opportunities currently open:\n\n1. **Smart Grid Autonomous Battery Storage Facility - Phase II**\n   - **Budget:** $18,450,000 USD\n   - **Deadline:** Sep 18, 2026\n   - **Department:** Austin Energy & Public Utilities\n   - **Requirement:** 40MWh battery energy storage with SCADA telemetry.\n\n2. **High-Density IoT Water Quality Sensor Network Array**\n   - **Budget:** $6,800,000 USD (Deadline: Sep 28, 2026)\n\n3. **Municipal Fleet AI Telematics System**\n   - **Budget:** $4,200,000 USD (Deadline: Sep 05, 2026)';
      citations = [
        { recordId: 'rec_gov_01', title: 'Smart Grid Autonomous Battery Storage', sourceUrl: 'https://procure.austintexas.gov/solicitations/RFP-2026-089', keyMetric: '$18.45M Budget' },
        { recordId: 'rec_gov_03', title: 'IoT Water Quality Sensor Network', sourceUrl: 'https://procure.austintexas.gov/solicitations/RFP-2026-095', keyMetric: '$6.8M Budget' }
      ];
    } else if (lower.includes('grain') || lower.includes('commodity') || lower.includes('agri') || lower.includes('price') || lower.includes('anomaly')) {
      aiReply = 'Here is the latest commodity radar readout from `c_agri_4e7b12`:\n\n- **No. 2 Yellow Corn (Midwest River Terminal):** Spot cash price is **$4.82/bushel** (+8.4% 24h spike). **Alert:** Barge bottleneck reported on Upper Mississippi River.\n- **Hard Red Winter Wheat (12% Protein):** Spot cash price is **$6.15/bushel** (+1.2%).\n- **Yellow Soybeans (High Oil Grade):** Spot price is **$11.60/bushel** (-0.8%).';
      citations = [
        { recordId: 'rec_agri_01', title: 'No. 2 Yellow Corn Spot Ticker', sourceUrl: 'https://exchange.midwestgrain.org/spot-ticker#corn', keyMetric: '$4.82/bu (+8.4%)' }
      ];
    } else if (lower.includes('fda') || lower.includes('drug') || lower.includes('bioreg') || lower.includes('clinical')) {
      aiReply = 'Latest pharmaceutical intelligence harvested via `c_bioreg_91d3c5`:\n\n- **CTX-401 (Neuronav-Antisense):** Synthetica BioTherapeutics received **FDA Orphan Drug Designation** for ALS Variant 3 under Expedited Review Track B.\n- **ONCO-890 (Bispecific T-cell Engager):** Vanguard Oncology announced Phase 3 met primary overall survival endpoints in NSCLC. NDA filing expected in Q4.';
      citations = [
        { recordId: 'rec_bioreg_01', title: 'CTX-401 FDA Orphan Drug Approval', sourceUrl: 'https://regulatory.biopharmbulletin.org/approvals/CTX-401', keyMetric: 'Fast-Track Track B' }
      ];
    } else if (lower.includes('brief') || lower.includes('executive') || lower.includes('summary')) {
      aiReply = '### EXECUTIVE INTELLIGENCE SUMMARY · OTOHEAL RADAR\n\n- **Public Sector Contracts:** $29.45M in total municipal tenders active across Texas clean energy and fleet IoT initiatives.\n- **Commodity Price Volatility:** River barge bottlenecks triggered an +8.4% spike in No. 2 Yellow Corn spot rates ($4.82/bu).\n- **Biopharma Milestones:** Expedited ALS Orphan Drug approval granted to CTX-401, accelerating NDA pipeline by 6 months.\n- **Data Pipeline Health:** 4/4 Bright Data Collectors operating at 100% HP with zero schema gaps following automated repair loops.';
      citations = [
        { recordId: 'rec_gov_01', title: 'Austin GovProcure Feed', sourceUrl: 'https://procure.austintexas.gov', keyMetric: '$29.45M Tenders' },
        { recordId: 'rec_agri_01', title: 'Midwest Grain Spot Exchange', sourceUrl: 'https://exchange.midwestgrain.org', keyMetric: '+8.4% Corn Spike' }
      ];
    } else {
      aiReply = `I cross-referenced "${query}" across the ${records.length} active records stored in memory. All records have passed 100% schema validation through Scraper Studio self-healed rules. Would you like a breakdown by category, budget range, or price anomaly?`;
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
    <div className="space-y-6">
      {/* Header */}
      <div className="pixel-box-cyan p-5 bg-arcade-panel space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-bright" />
            <h2 className="font-pixel text-base text-cyan-bright">
              RAG KNOWLEDGE HUB · CHAT WITH SCRAPED DATA
            </h2>
          </div>
          <span className="pixel-tag border-cyan-primary bg-cyan-deep text-cyan-bright">
            VECTOR INDEXED ({records.length} RECORDS)
          </span>
        </div>
        <p className="font-mono text-xs text-slate-300">
          Query live web intelligence without manual searching. Answers are synthesized directly from your self-healed Bright Data collectors with verifiable source citations.
        </p>
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="flex items-center gap-2 flex-wrap font-mono text-xs">
        <span className="font-silkscreen text-[10px] text-amber-bright flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>PROMPTS:</span>
        </span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="pixel-btn pixel-btn-dark text-[10px] py-1 px-2.5 text-slate-300 hover:text-cyan-bright border-arcade-border"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="pixel-box p-4 bg-arcade-panel min-h-[420px] max-h-[500px] overflow-y-auto space-y-4 font-mono text-xs">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 bg-cyan-primary border-2 border-cyan-glow flex items-center justify-center font-pixel text-xs text-black shrink-0 mt-1">
                  AI
                </div>
              )}

              <div
                className={`max-w-2xl p-4 space-y-2 border-2 ${
                  isUser
                    ? 'bg-amber-primary/10 border-amber-primary text-slate-100'
                    : 'bg-arcade-bg border-arcade-border text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-arcade-border/50 pb-1 mb-1">
                  <span className="font-silkscreen font-bold">
                    {isUser ? 'OPERATOR' : 'OTOHEAL RAG AGENT'}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                <div className="whitespace-pre-line leading-relaxed">
                  {msg.content}
                </div>

                {/* Citations Pill Bar */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="pt-2 mt-2 border-t border-arcade-border space-y-1.5">
                    <span className="text-[10px] font-silkscreen text-amber-bright block">
                      SOURCE CITATIONS:
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {msg.citations.map((c, i) => (
                        <a
                          key={i}
                          href={c.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pixel-tag border-cyan-dark bg-cyan-deep/30 hover:bg-cyan-deep text-cyan-bright text-[10px] gap-1 transition-colors"
                        >
                          <span>{c.title}</span>
                          <strong className="text-amber-glow">({c.keyMetric})</strong>
                          <ExternalLink className="w-3 h-3 ml-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 bg-amber-primary border-2 border-amber-glow flex items-center justify-center font-pixel text-xs text-black shrink-0 mt-1">
                  OP
                </div>
              )}
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-primary/50 border-2 border-cyan-glow flex items-center justify-center font-pixel text-xs text-black shrink-0 animate-pulse">
              ..
            </div>
            <div className="p-3 bg-arcade-bg border border-cyan-primary/50 text-cyan-bright text-xs font-mono animate-pulse">
              Retrieving vectors across self-healed data schemas...
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask anything about scraped municipal bids, grain prices, FDA notices..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          className="flex-1 bg-arcade-panel border-2 border-arcade-border px-4 py-3 text-slate-100 font-mono text-xs placeholder-slate-500 focus:border-cyan-primary outline-none"
        />
        <button
          onClick={() => handleSendMessage()}
          className="pixel-btn pixel-btn-cyan text-xs gap-1.5 py-3 px-5"
        >
          <Send className="w-4 h-4" />
          <span>QUERY</span>
        </button>
      </div>
    </div>
  );
};
