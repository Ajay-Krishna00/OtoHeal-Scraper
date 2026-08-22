// Data Type Definitions for OtoHeal Scraper

export type ScraperStatus = 'HEALTHY' | 'DEGRADED' | 'HEALING' | 'RUNNING' | 'DRIFT_DETECTED';

export type ScraperType = 'discovery_pdp' | 'sitemap' | 'search' | 'single_page';

export interface FieldDefinition {
  name: string;
  type: 'string' | 'number' | 'currency' | 'date' | 'url' | 'array';
  selector: string;
  description: string;
  required: boolean;
  isBroken?: boolean;
}

export interface Collector {
  id: string; // e.g. c_gov_8f2a91
  name: string;
  category: 'GovProcure' | 'AgriCommodity' | 'BioRegulatory' | 'DevChangelog';
  targetUrl: string;
  description: string;
  type: ScraperType;
  status: ScraperStatus;
  healthScore: number; // 0 - 100
  fields: FieldDefinition[];
  lastRunTimestamp: string;
  rowsExtracted: number;
  healingCount: number;
  cronSchedule: string; // e.g. "0 */4 * * *"
  breakageScenario?: {
    brokenField: string;
    oldSelector: string;
    newBrokenDOM: string;
    healedSelector: string;
    healPrompt: string;
    reason: string;
  };
}

export interface ScrapedRecord {
  id: string;
  collectorId: string;
  category: string;
  title: string;
  url: string;
  timestamp: string;
  data: Record<string, string | number | boolean | string[]>;
  confidence: number; // 0.0 - 1.0
  isAnomaly?: boolean;
  anomalyReason?: string;
}

export interface HealingEvent {
  id: string;
  collectorId: string;
  collectorName: string;
  timestamp: string;
  fieldAffected: string;
  oldSelector: string;
  healedSelector: string;
  reason: string;
  promptUsed: string;
  rowsRecovered: number;
  durationMs: number;
  status: 'SUCCESS' | 'FAILED' | 'IN_PROGRESS';
}

export interface RAGMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  content: string;
  timestamp: string;
  citations?: Array<{
    recordId: string;
    title: string;
    sourceUrl: string;
    keyMetric: string;
  }>;
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  level: 'info' | 'cmd' | 'success' | 'warn' | 'error' | 'heal';
  text: string;
}

export interface SystemStats {
  activeCollectors: number;
  totalRowsHarvested: number;
  autoHealsCompleted: number;
  averageUptimePct: number;
  savedCreditsUsd: number;
}
