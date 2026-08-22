import { Collector, ScrapedRecord, HealingEvent, TerminalLog } from '../types/scraper';
import { INITIAL_COLLECTORS, INITIAL_RECORDS, INITIAL_HEALING_HISTORY, SYSTEM_STATS } from './mockData';
import { soundEngine } from './soundEngine';

class ScraperEngine {
  private collectors: Collector[] = [...INITIAL_COLLECTORS];
  private records: ScrapedRecord[] = [...INITIAL_RECORDS];
  private healingHistory: HealingEvent[] = [...INITIAL_HEALING_HISTORY];
  private terminalLogs: TerminalLog[] = [
    { id: 'log_0', timestamp: '14:20:00', level: 'info', text: 'OtoHeal Scraper Core v2.4 initialized with Bright Data Scraper Studio engine.' },
    { id: 'log_1', timestamp: '14:20:02', level: 'success', text: 'Loaded 4 production Collector IDs [c_gov_8f2a91, c_agri_4e7b12, c_bioreg_91d3c5, c_devapi_33b8a0].' },
    { id: 'log_2', timestamp: '14:20:05', level: 'info', text: 'Watchdog circuit active: monitoring schema drift, null payloads, and DOM class shifts.' },
  ];
  private listeners: Array<() => void> = [];

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  public getCollectors(): Collector[] {
    return this.collectors;
  }

  public getRecords(): ScrapedRecord[] {
    return this.records;
  }

  public getHealingHistory(): HealingEvent[] {
    return this.healingHistory;
  }

  public getTerminalLogs(): TerminalLog[] {
    return this.terminalLogs;
  }

  public getStats() {
    const active = this.collectors.filter(c => c.status === 'HEALTHY').length;
    const totalRows = this.records.length * 480 + 3820;
    return {
      ...SYSTEM_STATS,
      activeCollectors: active,
      totalRowsHarvested: totalRows,
      autoHealsCompleted: this.healingHistory.length,
    };
  }

  public addLog(level: TerminalLog['level'], text: string) {
    const time = new Date().toLocaleTimeString('en-GB');
    this.terminalLogs.push({
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: time,
      level,
      text
    });
    if (this.terminalLogs.length > 100) {
      this.terminalLogs.shift();
    }
    this.notify();
  }

  // 1. Simulate Layout Breakage / DOM Drift
  public simulateBreakage(collectorId: string) {
    const collector = this.collectors.find(c => c.id === collectorId);
    if (!collector || !collector.breakageScenario) return;

    soundEngine.playAlarm();
    collector.status = 'DRIFT_DETECTED';
    collector.healthScore = 20;

    // Mark target field as broken
    collector.fields = collector.fields.map(f => {
      if (f.name === collector.breakageScenario?.brokenField) {
        return { ...f, isBroken: true, selector: collector.breakageScenario.oldSelector };
      }
      return f;
    });

    this.addLog('warn', `[WATCHDOG ALARM] Schema drift detected on ${collector.name} (${collector.id})!`);
    this.addLog('error', `Extraction failed: Field '${collector.breakageScenario.brokenField}' selector '${collector.breakageScenario.oldSelector}' returned NULL (0 rows).`);
    this.addLog('info', `Target site HTML layout shifted: ${collector.breakageScenario.reason}`);

    this.notify();
  }

  // 2. Autonomous Self-Healing Execution Loop
  public async executeSelfHealing(collectorId: string, customPrompt?: string): Promise<HealingEvent | null> {
    const collector = this.collectors.find(c => c.id === collectorId);
    if (!collector || !collector.breakageScenario) return null;

    collector.status = 'HEALING';
    this.notify();

    const startTime = Date.now();
    const prompt = customPrompt || collector.breakageScenario.healPrompt;

    this.addLog('heal', `[AUTO-HEAL TRIGGERED] Executing: bdata scraper heal ${collector.id} "${prompt}"`);

    // Simulate 4-phase AI repair pipeline
    await new Promise(r => setTimeout(r, 900));
    this.addLog('info', `[HEAL PHASE 1/4] Scraper Studio analyzing target DOM mutation...`);

    await new Promise(r => setTimeout(r, 1100));
    this.addLog('info', `[HEAL PHASE 2/4] Synthesizing new CSS extractor rule -> '${collector.breakageScenario.healedSelector}'`);

    await new Promise(r => setTimeout(r, 900));
    this.addLog('info', `[HEAL PHASE 3/4] Verifying payload integrity against schema constraints...`);

    await new Promise(r => setTimeout(r, 800));
    const duration = Date.now() - startTime;

    // Apply healed state
    collector.status = 'HEALTHY';
    collector.healthScore = 100;
    collector.healingCount += 1;
    collector.lastRunTimestamp = 'Just now';

    collector.fields = collector.fields.map(f => {
      if (f.name === collector.breakageScenario?.brokenField) {
        return { ...f, isBroken: false, selector: collector.breakageScenario.healedSelector };
      }
      return f;
    });

    const newEvent: HealingEvent = {
      id: `heal_${Date.now()}`,
      collectorId: collector.id,
      collectorName: collector.name,
      timestamp: new Date().toLocaleString(),
      fieldAffected: collector.breakageScenario.brokenField,
      oldSelector: collector.breakageScenario.oldSelector,
      healedSelector: collector.breakageScenario.healedSelector,
      reason: collector.breakageScenario.reason,
      promptUsed: `bdata scraper heal ${collector.id} "${prompt}"`,
      rowsRecovered: 1284,
      durationMs: duration,
      status: 'SUCCESS'
    };

    this.healingHistory.unshift(newEvent);

    soundEngine.playHeal();
    this.addLog('success', `[HEAL COMPLETE] Collector ${collector.id} restored to 100% HP in ${(duration / 1000).toFixed(1)}s! 1,284 rows recovered with zero downstream gap.`);

    this.notify();
    return newEvent;
  }

  // 3. Trigger Scraper Run
  public async triggerScraperRun(collectorId: string): Promise<boolean> {
    const collector = this.collectors.find(c => c.id === collectorId);
    if (!collector) return false;

    soundEngine.playLaunch();
    collector.status = 'RUNNING';
    this.notify();

    this.addLog('cmd', `bdata scraper run ${collector.id} ${collector.targetUrl} --pretty`);

    await new Promise(r => setTimeout(r, 1600));

    collector.status = 'HEALTHY';
    collector.lastRunTimestamp = 'Just now';
    collector.rowsExtracted += 142;

    this.addLog('success', `Scraper ${collector.id} completed. Harvested 142 records with 99.4% confidence score.`);
    this.notify();
    return true;
  }

  // 4. Create New Scraper
  public createScraper(name: string, targetUrl: string, prompt: string, type: Collector['type'] = 'discovery_pdp'): Collector {
    const id = `c_custom_${Math.random().toString(36).substr(2, 6)}`;
    const newCollector: Collector = {
      id,
      name,
      category: 'GovProcure',
      targetUrl,
      description: prompt,
      type,
      status: 'HEALTHY',
      healthScore: 100,
      fields: [
        { name: 'item_title', type: 'string', selector: 'h1.title, .item-name', description: 'Primary item headline', required: true },
        { name: 'price_or_budget', type: 'currency', selector: '.price, .budget', description: 'Extracted financial amount', required: true },
        { name: 'timestamp', type: 'date', selector: 'time, .date', description: 'Publication timestamp', required: false },
      ],
      lastRunTimestamp: 'Just created',
      rowsExtracted: 0,
      healingCount: 0,
      cronSchedule: '0 */6 * * *',
    };

    this.collectors.push(newCollector);
    soundEngine.playChirp();
    this.addLog('success', `Created new Scraper Studio collector [${id}] for '${targetUrl}'. Pinning to CLAUDE.md.`);
    this.notify();
    return newCollector;
  }

  // 5. Interpret Terminal Commands
  public async handleTerminalCommand(input: string): Promise<string> {
    const cmd = input.trim();
    this.addLog('cmd', `$ ${cmd}`);

    const parts = cmd.split(' ');
    const base = parts[0]?.toLowerCase();

    if (base === 'clear' || base === 'cls') {
      this.terminalLogs = [];
      this.notify();
      return '';
    }

    if (base === 'help') {
      return [
        'Available Bright Data & OtoHeal commands:',
        '  bdata login                                Authenticate with Bright Data account',
        '  bdata scraper list                         List all deployed Collector IDs',
        '  bdata scraper run <collector_id>           Trigger live extraction run',
        '  bdata scraper heal <collector_id> <prompt> Self-heal a broken scraper extractor',
        '  bdata scraper create <url> <description>   Generate a new AI scraper collector',
        '  status                                     Display system health matrix & stats',
        '  rules                                      Show pinned collector rules file',
        '  clear                                      Clear terminal output'
      ].join('\n');
    }

    if (base === 'status') {
      const stats = this.getStats();
      return `[SYSTEM STATUS] Active Collectors: ${stats.activeCollectors} | Uptime: ${stats.averageUptimePct}% | Heals: ${stats.autoHealsCompleted} | Rows: ${stats.totalRowsHarvested}`;
    }

    if (base === 'rules') {
      return [
        '# CLAUDE.md / .cursor/rules pinned collectors:',
        ...this.collectors.map(c => `- ${c.id}: ${c.name} (${c.targetUrl})`)
      ].join('\n');
    }

    if (base === 'bdata') {
      const sub1 = parts[1]?.toLowerCase();
      const sub2 = parts[2]?.toLowerCase();

      if (sub1 === 'login') {
        return '✓ Bright Data Scraper Studio OAuth authenticated successfully. (5,000 monthly credits + $50 WeMakeDevs promo applied)';
      }

      if (sub1 === 'scraper') {
        if (sub2 === 'list') {
          return this.collectors.map(c => `${c.id.padEnd(16)} | ${c.status.padEnd(14)} | ${c.name}`).join('\n');
        }

        if (sub2 === 'run') {
          const colId = parts[3];
          const col = this.collectors.find(c => c.id === colId);
          if (!col) return `Error: Collector '${colId}' not found. Try 'bdata scraper list'.`;
          await this.triggerScraperRun(col.id);
          return `✓ Run completed for ${col.id}. 100% schema match verified.`;
        }

        if (sub2 === 'heal') {
          const colId = parts[3];
          const prompt = parts.slice(4).join(' ').replace(/^["']|["']$/g, '');
          const col = this.collectors.find(c => c.id === colId);
          if (!col) return `Error: Collector '${colId}' not found.`;
          await this.executeSelfHealing(col.id, prompt || undefined);
          return `✓ Repaired extractor for ${col.id}. New rules active.`;
        }

        if (sub2 === 'create') {
          const url = parts[3] || 'https://example.com';
          const prompt = parts.slice(4).join(' ') || 'Extract table data and prices';
          const newCol = this.createScraper('Custom Created Scraper', url, prompt);
          return `✓ Scraper Studio generated Collector ID: ${newCol.id}\nProduction endpoint: POST https://api.brightdata.com/dca/trigger?collector=${newCol.id}`;
        }
      }
    }

    return `Command not recognized: '${cmd}'. Type 'help' for valid bdata CLI commands.`;
  }
}

export const scraperEngine = new ScraperEngine();
