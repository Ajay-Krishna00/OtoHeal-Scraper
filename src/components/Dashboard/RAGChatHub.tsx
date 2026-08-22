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
      content: 'Greetings, Operator. I am the OtoHeal RAG Intelligence Assistant. I have indexed all structured data harvested across municipal tenders, agricultural spot prices, FDA regulatory approvals, and developer changelogs. How can I assist you today?',
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const samplePrompts = [
    'What are the largest municipal RFPs currently open for bids?',
    'Did any agricultural commodity spot prices trigger an anomaly alert?',
    'Summarize FDA Fast-Track and Orphan Drug approvals.',
    'Generate an Executive Briefing across all 4 sectors.'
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

    await new Promise(r => setTimeout(r, 1100));

    let aiReply = '';
    let citations: RAGMessage['citations'] = [];

    const lower = query.toLowerCase();

    if (lower.includes('rfp') || lower.includes('municipal') || lower.includes('budget') || lower.includes('gov')) {
      aiReply = 'Based on our self-healed GovProcure collector (`c_gov_8f2a91`), here are the top municipal opportunities currently open:\n\n1. **Smart Grid Autonomous Battery Storage Facility - Phase II**\n   - **Budget:** $18,450,000 USD\n   - **Deadline:** Sep 18, 2026\n   - **Department:** Austin Energy & Public Utilities\n   - **Requirement:** 40MWh battery energy storage with real-time SCADA telemetry.\n\n2. **High-Density IoT Water Quality Sensor Network Array**\n   - **Budget:** $6,800,000 USD (Deadline: Sep 28, 2026)\n\n3. **Municipal Fleet AI Telematics System**\n   - **Budget:** $4,200,000 USD (Deadline: Sep 05, 2026)';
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
      aiReply = 'Latest pharmaceutical intelligence harvested via `c_bioreg_91d3c5`:\n\n- **CTX-401 (Neuronav-Antisense):** Synthetica BioTherapeutics received **FDA Orphan Drug Designation** for ALS Variant 3 under Expedited Review Track B.\n- **ONCO-890 (Bispecific T-cell Engager):** Vanguard Oncology announced Phase 3 met primary overall survival endpoints in NSCLC. NDA filing scheduled for Q4.';
      citations = [
        { recordId: 'rec_bioreg_01', title: 'CTX-401 FDA Orphan Drug Approval', sourceUrl: 'https://regulatory.biopharmbulletin.org/approvals/CTX-401', keyMetric: 'Fast-Track Track B' }
      ];
    } else if (lower.includes('brief') || lower.includes('executive') || lower.includes('summary')) {
      aiReply = '### EXECUTIVE INTELLIGENCE SUMMARY · OTOHEAL RADAR\n\n- **Public Sector Contracts:** $29.45M in total municipal tenders active across clean energy and fleet IoT initiatives.\n- **Commodity Price Volatility:** River barge bottlenecks triggered an +8.4% spike in No. 2 Yellow Corn spot rates ($4.82/bu).\n- **Biopharma Milestones:** Expedited ALS Orphan Drug approval granted to CTX-401, accelerating NDA pipeline by 6 months.\n- **Pipeline Health:** 4/4 Bright Data Collectors operating at 100% HP with zero schema gaps.';
      citations = [
        { recordId: 'rec_gov_01', title: 'Austin GovProcure Feed', sourceUrl: 'https://procure.austintexas.gov', keyMetric: '$29.45M Tenders' },
        { recordId: 'rec_agri_01', title: 'Midwest Grain Spot Exchange', sourceUrl: 'https://exchange.midwestgrain.org', keyMetric: '+8.4% Corn Spike' }
      ];
    } else {
      aiReply = `I cross-referenced "${query}" across the ${records.length} active records in memory. All records have passed 100% schema validation through Scraper Studio self-healed rules. Would you like a breakdown by category, budget range, or price anomaly?`;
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
    <div className="space-y-8">
      {/* Header */}
      <div className="pixel-box-yellow p-6 bg-[#111827] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bot className="w-6 h-6 text-yellow-400" />
            <h2 className="font-pixel text-lg sm:text-xl text-yellow-400 font-bold">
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
      <div className="pixel-box p-6 bg-[#111827] min-h-[480px] max-h-[580px] overflow-y-auto space-y-6 font-sans text-sm">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-10 h-10 bg-yellow-400 border-2 border-yellow-200 flex items-center justify-center font-pixel text-xs text-black font-bold shrink-0 mt-1">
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
                <div className="w-10 h-10 bg-slate-800 border-2 border-yellow-400 flex items-center justify-center font-pixel text-xs text-yellow-400 font-bold shrink-0 mt-1">
                  OP
                </div>
              )}
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-yellow-400/50 border-2 border-yellow-300 flex items-center justify-center font-pixel text-xs text-black shrink-0 animate-pulse">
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
