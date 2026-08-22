import React, { useState } from 'react';
import { Collector } from '../../types/scraper';
import { soundEngine } from '../../services/soundEngine';
import { Code, GitBranch, Copy, Check, FileText } from 'lucide-react';

interface DeveloperExportProps {
  collectors: Collector[];
}

export const DeveloperExport: React.FC<DeveloperExportProps> = ({ collectors }) => {
  const [activeSnippetTab, setActiveSnippetTab] = useState<'rules' | 'github_action' | 'python' | 'node'>('rules');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, content: string) => {
    soundEngine.playChirp();
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const claudeRulesContent = `# OtoHeal Scraper · Coding Agent Rules (CLAUDE.md / .cursor/rules)
# Pinned Bright Data Scraper Studio Collector IDs

## Active Production Collectors:
${collectors.map(c => `- **${c.id}**: ${c.name}
  - URL: ${c.targetUrl}
  - Trigger: POST https://api.brightdata.com/dca/trigger?collector=${c.id}
  - Cron: \`${c.cronSchedule}\``).join('\n\n')}

## Autonomous CLI Commands:
- Trigger run: \`npx -p @brightdata/cli bdata scraper run <collector_id> <url> --pretty\`
- Self-heal extractor: \`npx -p @brightdata/cli bdata scraper heal <collector_id> "<description of broken field>"\`
- Generate new: \`npx -p @brightdata/cli bdata scraper create <url> "<fields to extract>"\`
`;

  const githubActionContent = `name: OtoHeal Scraper Autonomous Daily Cron

on:
  schedule:
    # Run every 6 hours
    - cron: '0 */6 * * *'
  workflow_dispatch:

jobs:
  scrape-and-heal:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Codebase
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install Bright Data CLI
        run: npm install -g @brightdata/cli

      - name: Execute Scrapers & Auto-Heal Watchdog
        env:
          BRIGHTDATA_API_TOKEN: \${{ secrets.BRIGHTDATA_API_TOKEN }}
        run: |
          echo "Triggering Collector Runs..."
          ${collectors.map(c => `bdata scraper run ${c.id} "${c.targetUrl}" --pretty > data_${c.id}.json || bdata scraper heal ${c.id} "Auto-healing DOM drift"`).join('\n          ')}

      - name: Upload Harvested Artifacts
        uses: actions/upload-artifact@v4
        with:
          name: scraped-intelligence
          path: data_*.json
`;

  const pythonScriptContent = `import os
import requests
import json

# Production OtoHeal Scraper Python Client
BRIGHTDATA_API_TOKEN = os.getenv("BRIGHTDATA_API_TOKEN", "YOUR_API_KEY")

COLLECTORS = {
${collectors.map(c => `    "${c.id}": "${c.targetUrl}"`).join(',\n')}
}

def trigger_collector(collector_id, target_url):
    endpoint = f"https://api.brightdata.com/dca/trigger?collector={collector_id}"
    headers = {
        "Authorization": f"Bearer {BRIGHTDATA_API_TOKEN}",
        "Content-Type": "application/json"
    }
    payload = {"url": target_url}
    
    print(f"Triggering {collector_id} -> {target_url}")
    response = requests.post(endpoint, json=payload, headers=headers)
    response.raise_for_status()
    return response.json()

if __name__ == "__main__":
    for col_id, url in COLLECTORS.items():
        data = trigger_collector(col_id, url)
        print(f"Harvested {len(data)} items for {col_id}")
`;

  const nodeScriptContent = `import fetch from 'node-fetch';

const BRIGHTDATA_API_TOKEN = process.env.BRIGHTDATA_API_TOKEN || 'YOUR_API_KEY';

const collectors = [
${collectors.map(c => `  { id: '${c.id}', url: '${c.targetUrl}' }`).join(',\n')}
];

async function runCollector(collectorId, url) {
  const endpoint = \`https://api.brightdata.com/dca/trigger?collector=\${collectorId}\`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${BRIGHTDATA_API_TOKEN}\`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ url })
  });
  return await response.json();
}

async function main() {
  for (const col of collectors) {
    const data = await runCollector(col.id, col.url);
    console.log(\`Successfully pulled \${data.length} records for \${col.id}\`);
  }
}

main().catch(console.error);
`;

  const snippets = {
    rules: { title: 'CLAUDE.md / .cursor/rules', content: claudeRulesContent, desc: 'Pin Collector IDs inside coding agent rules for session persistence' },
    github_action: { title: '.github/workflows/otoheal-cron.yml', content: githubActionContent, desc: 'Autonomous GitHub Action with scheduled cron & auto-healing fallback' },
    python: { title: 'otoheal_client.py', content: pythonScriptContent, desc: 'Standalone Python 3 client calling Bright Data DCA endpoints' },
    node: { title: 'otoheal_client.js', content: nodeScriptContent, desc: 'Production Node.js fetch script for backend integration' },
  };

  const current = snippets[activeSnippetTab];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="pixel-box-yellow p-6 bg-[#111827] space-y-3">
        <div className="flex items-center gap-3">
          <GitBranch className="w-6 h-6 text-yellow-400" />
          <h2 className="font-pixel text-lg sm:text-xl text-yellow-400 font-bold">
            DEVELOPER EXPORT & CI/CD PIPELINE
          </h2>
        </div>
        <p className="font-sans text-sm text-slate-200 leading-relaxed font-normal">
          Every scraper designed in Scraper Studio returns a production <code className="text-yellow-300 font-bold font-mono">c_*</code> Collector ID. Export GitHub Actions, coding agent rules, and backend scripts ready for instant deployment.
        </p>
      </div>

      {/* Snippet Tabs */}
      <div className="flex items-center gap-3 flex-wrap font-sans text-xs">
        <button
          onClick={() => { soundEngine.playChirp(); setActiveSnippetTab('rules'); }}
          className={`pixel-btn text-xs py-2.5 px-4 font-bold ${activeSnippetTab === 'rules' ? 'pixel-btn-yellow' : 'pixel-btn-dark'}`}
        >
          <FileText className="w-4 h-4 mr-2" />
          <span>AGENT RULES (CLAUDE.MD)</span>
        </button>

        <button
          onClick={() => { soundEngine.playChirp(); setActiveSnippetTab('github_action'); }}
          className={`pixel-btn text-xs py-2.5 px-4 font-bold ${activeSnippetTab === 'github_action' ? 'pixel-btn-yellow' : 'pixel-btn-dark'}`}
        >
          <GitBranch className="w-4 h-4 mr-2" />
          <span>GITHUB ACTION CI/CD</span>
        </button>

        <button
          onClick={() => { soundEngine.playChirp(); setActiveSnippetTab('python'); }}
          className={`pixel-btn text-xs py-2.5 px-4 font-bold ${activeSnippetTab === 'python' ? 'pixel-btn-yellow' : 'pixel-btn-dark'}`}
        >
          <Code className="w-4 h-4 mr-2" />
          <span>PYTHON 3 SDK</span>
        </button>

        <button
          onClick={() => { soundEngine.playChirp(); setActiveSnippetTab('node'); }}
          className={`pixel-btn text-xs py-2.5 px-4 font-bold ${activeSnippetTab === 'node' ? 'pixel-btn-yellow' : 'pixel-btn-dark'}`}
        >
          <Code className="w-4 h-4 mr-2" />
          <span>NODE.JS SCRIPT</span>
        </button>
      </div>

      {/* Code Viewer */}
      <div className="pixel-box p-6 bg-[#111827] space-y-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b-2 border-slate-700 pb-4">
          <div>
            <span className="font-silkscreen text-base text-white font-bold block">{current.title}</span>
            <span className="text-xs text-slate-300 font-sans mt-1 block font-medium">{current.desc}</span>
          </div>

          <button
            onClick={() => handleCopy(activeSnippetTab, current.content)}
            className="pixel-btn pixel-btn-yellow text-xs gap-2 py-2.5 px-5 font-bold"
          >
            {copiedKey === activeSnippetTab ? <Check className="w-4 h-4 text-black font-bold" /> : <Copy className="w-4 h-4" />}
            <span>{copiedKey === activeSnippetTab ? 'COPIED TO CLIPBOARD' : 'COPY SNIPPET'}</span>
          </button>
        </div>

        <pre className="bg-[#06080D] p-6 border-2 border-slate-700 text-yellow-300 font-mono text-xs sm:text-sm overflow-x-auto max-h-[500px] leading-relaxed select-all">
          {current.content}
        </pre>
      </div>
    </div>
  );
};
