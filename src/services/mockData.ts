import { Collector, ScrapedRecord, HealingEvent, SystemStats } from '../types/scraper';

export const INITIAL_COLLECTORS: Collector[] = [
  {
    id: 'c_gov_8f2a91',
    name: 'GovProcure Pulse (Municipal RFPs)',
    category: 'GovProcure',
    targetUrl: 'https://procure.austintexas.gov/solicitations/active',
    description: 'Autonomous scraper extracting active municipal infrastructure RFPs, budget ceilings, submission deadlines, and procurement contact emails.',
    type: 'discovery_pdp',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'rfp_id', type: 'string', selector: '.solicitation-item > .code', description: 'Unique government solicitation identifier', required: true },
      { name: 'title', type: 'string', selector: '.solicitation-item > h3.title', description: 'Title of municipal project', required: true },
      { name: 'estimated_budget', type: 'currency', selector: '.solicitation-item .budget-val', description: 'Estimated budget allocation in USD', required: true },
      { name: 'deadline', type: 'date', selector: '.solicitation-item .deadline-date', description: 'Final RFP bid submission deadline', required: true },
      { name: 'department', type: 'string', selector: '.solicitation-item .dept-tag', description: 'Issuing municipal agency', required: false },
    ],
    lastRunTimestamp: '2 mins ago',
    rowsExtracted: 1480,
    healingCount: 3,
    cronSchedule: '0 */4 * * *',
    breakageScenario: {
      brokenField: 'estimated_budget',
      oldSelector: '.solicitation-item .budget-val',
      newBrokenDOM: '<div data-v-rfp="card"><span class="hdr">Budget</span><div data-role="estimated-value"><span class="amt">$4,200,000</span></div></div>',
      healedSelector: '[data-role="estimated-value"] > span.amt',
      healPrompt: 'The city redesigned the RFP card. Extract the USD budget amount located inside the estimated-value container rather than the old budget-val class.',
      reason: 'Municipal CMS upgraded to Vue 3 component architecture, renaming legacy class names to data-role attributes.'
    }
  },
  {
    id: 'c_agri_4e7b12',
    name: 'AgriPrice Terminal (Regional Spot Grain)',
    category: 'AgriCommodity',
    targetUrl: 'https://exchange.midwestgrain.org/spot-ticker',
    description: 'Live surveillance of regional grain elevator spot prices, moisture content grade, basis bids, and railcar delivery schedules across Midwest hubs.',
    type: 'single_page',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'commodity_name', type: 'string', selector: 'table.spot-grid tr td:nth-child(1)', description: 'Crop name (Hard Red Winter Wheat, Yellow Corn)', required: true },
      { name: 'cash_price_bushel', type: 'currency', selector: 'table.spot-grid tr td.price-bushel', description: 'Spot cash price per bushel in USD', required: true },
      { name: 'delivery_month', type: 'string', selector: 'table.spot-grid tr td.delivery-period', description: 'Contract settlement month', required: true },
      { name: 'moisture_spec', type: 'string', selector: 'table.spot-grid tr td.grade-spec', description: 'Moisture tolerance percentage', required: false },
    ],
    lastRunTimestamp: '12 mins ago',
    rowsExtracted: 3820,
    healingCount: 1,
    cronSchedule: '*/30 * * * *',
    breakageScenario: {
      brokenField: 'cash_price_bushel',
      oldSelector: 'table.spot-grid tr td.price-bushel',
      newBrokenDOM: '<tr class="ticker-row"><td class="crop">Yellow Corn</td><td class="ticker-spot-val" data-unit="bu"><strong>$4.82</strong></td></tr>',
      healedSelector: 'tr.ticker-row > td.ticker-spot-val > strong',
      healPrompt: 'Grain exchange converted table into responsive ticker rows. Extract spot dollar price from td.ticker-spot-val strong.',
      reason: 'Exchange upgraded to responsive mobile table layout, wrapping price cells inside strong elements with ticker-spot-val.'
    }
  },
  {
    id: 'c_bioreg_91d3c5',
    name: 'BioReg Sentinel (FDA Fast-Track Bulletins)',
    category: 'BioRegulatory',
    targetUrl: 'https://regulatory.biopharmbulletin.org/approvals',
    description: 'Continuous monitoring of orphan drug designations, FDA Fast Track milestones, and clinical trial phase 3 primary endpoint readouts.',
    type: 'discovery_pdp',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'molecule_code', type: 'string', selector: '.card-header > .chem-id', description: 'Compound code or generic drug name', required: true },
      { name: 'indication', type: 'string', selector: '.card-body > .disease-target', description: 'Target clinical disease or oncology indication', required: true },
      { name: 'regulatory_status', type: 'string', selector: '.card-footer .bulletin-status', description: 'Approval stage or fast track milestone', required: true },
      { name: 'sponsor_company', type: 'string', selector: '.card-body .sponsor-name', description: 'Lead biotech / pharmaceutical sponsor', required: true },
    ],
    lastRunTimestamp: '45 mins ago',
    rowsExtracted: 940,
    healingCount: 2,
    cronSchedule: '0 0 * * *',
    breakageScenario: {
      brokenField: 'regulatory_status',
      oldSelector: '.card-footer .bulletin-status',
      newBrokenDOM: '<article class="entry"><header><h3>CTX-401</h3></header><div class="meta"><span class="badge-fasttrack">Orphan Drug Granted</span></div></article>',
      healedSelector: 'article.entry .meta > span[class*="badge-"]',
      healPrompt: 'Bulletin portal replaced card-footer with header/meta tags. Regulatory status is now in span with badge class prefix.',
      reason: 'Regulatory news portal migrated frontend to modern Next.js design.'
    }
  },
  {
    id: 'c_devapi_33b8a0',
    name: 'DevChangelog Matrix (AI Model SDK Tracker)',
    category: 'DevChangelog',
    targetUrl: 'https://docs.anthropic-ecosystem.io/changelog',
    description: 'Automated extraction of SDK deprecation notices, breaking API parameter changes, context window upgrades, and rate limit adjustments.',
    type: 'sitemap',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'version_tag', type: 'string', selector: '.release-block h2.tag', description: 'SDK / API semantic version', required: true },
      { name: 'breaking_changes', type: 'array', selector: '.release-block ul.breaking li', description: 'List of breaking change descriptions', required: true },
      { name: 'release_date', type: 'date', selector: '.release-block time.date', description: 'Release publication date', required: true },
    ],
    lastRunTimestamp: '1 hour ago',
    rowsExtracted: 520,
    healingCount: 1,
    cronSchedule: '0 12 * * *',
  }
];

export const INITIAL_RECORDS: ScrapedRecord[] = [
  {
    id: 'rec_gov_01',
    collectorId: 'c_gov_8f2a91',
    category: 'GovProcure',
    title: 'Smart Grid Autonomous Battery Storage Facility - Phase II',
    url: 'https://procure.austintexas.gov/solicitations/RFP-2026-089',
    timestamp: '2026-08-22 14:30:12',
    data: {
      rfp_id: 'RFP-2026-089',
      title: 'Smart Grid Autonomous Battery Storage Facility - Phase II',
      estimated_budget: '$18,450,000',
      deadline: '2026-09-18',
      department: 'Austin Energy & Public Utilities',
      status: 'OPEN_FOR_BIDS',
      key_spec: 'Requires 40MWh battery energy storage system with real-time SCADA telemetry'
    },
    confidence: 0.99
  },
  {
    id: 'rec_gov_02',
    collectorId: 'c_gov_8f2a91',
    category: 'GovProcure',
    title: 'Municipal Fleet AI-Assisted Dispatch & Telematics System',
    url: 'https://procure.austintexas.gov/solicitations/RFP-2026-092',
    timestamp: '2026-08-22 13:15:00',
    data: {
      rfp_id: 'RFP-2026-092',
      title: 'Municipal Fleet AI-Assisted Dispatch & Telematics System',
      estimated_budget: '$4,200,000',
      deadline: '2026-09-05',
      department: 'Fleet Management Services',
      status: 'OPEN_FOR_BIDS',
      key_spec: 'Real-time GPS route optimization for 1,200 emergency & service vehicles'
    },
    confidence: 0.98
  },
  {
    id: 'rec_gov_03',
    collectorId: 'c_gov_8f2a91',
    category: 'GovProcure',
    title: 'High-Density IoT Water Quality Sensor Network Array',
    url: 'https://procure.austintexas.gov/solicitations/RFP-2026-095',
    timestamp: '2026-08-22 11:45:22',
    data: {
      rfp_id: 'RFP-2026-095',
      title: 'High-Density IoT Water Quality Sensor Network Array',
      estimated_budget: '$6,800,000',
      deadline: '2026-09-28',
      department: 'Austin Water Resource Protection',
      status: 'OPEN_FOR_BIDS',
      key_spec: 'Solar-powered optical turbidity and chemical runoff probes'
    },
    confidence: 0.97
  },
  {
    id: 'rec_agri_01',
    collectorId: 'c_agri_4e7b12',
    category: 'AgriCommodity',
    title: 'No. 2 Yellow Corn - Midwest River Terminal Spot',
    url: 'https://exchange.midwestgrain.org/spot-ticker#corn',
    timestamp: '2026-08-22 15:10:00',
    data: {
      commodity_name: 'No. 2 Yellow Corn',
      cash_price_bushel: '$4.82',
      delivery_month: 'Sep 2026',
      moisture_spec: 'Max 15.0% moisture',
      terminal_hub: 'Peoria Illinois River Terminal',
      price_change_24h: '+8.4%'
    },
    confidence: 0.99,
    isAnomaly: true,
    anomalyReason: 'Spot price surged +8.4% due to barge traffic bottleneck on Upper Mississippi.'
  },
  {
    id: 'rec_agri_02',
    collectorId: 'c_agri_4e7b12',
    category: 'AgriCommodity',
    title: 'Hard Red Winter Wheat (12% Protein) - Kansas Hub',
    url: 'https://exchange.midwestgrain.org/spot-ticker#hrw',
    timestamp: '2026-08-22 14:55:00',
    data: {
      commodity_name: 'Hard Red Winter Wheat (12% Protein)',
      cash_price_bushel: '$6.15',
      delivery_month: 'Aug/Sep 2026',
      moisture_spec: 'Max 13.5% moisture',
      terminal_hub: 'Salina Kansas Rail Terminal',
      price_change_24h: '+1.2%'
    },
    confidence: 0.98
  },
  {
    id: 'rec_agri_03',
    collectorId: 'c_agri_4e7b12',
    category: 'AgriCommodity',
    title: 'Yellow Soybeans - High Oil Grade',
    url: 'https://exchange.midwestgrain.org/spot-ticker#soy',
    timestamp: '2026-08-22 14:20:00',
    data: {
      commodity_name: 'Yellow Soybeans',
      cash_price_bushel: '$11.60',
      delivery_month: 'Oct 2026',
      moisture_spec: 'Max 13.0% moisture',
      terminal_hub: 'Decatur Processing Hub',
      price_change_24h: '-0.8%'
    },
    confidence: 0.99
  },
  {
    id: 'rec_bioreg_01',
    collectorId: 'c_bioreg_91d3c5',
    category: 'BioRegulatory',
    title: 'CTX-401 Granted FDA Orphan Drug Designation for ALS Variant 3',
    url: 'https://regulatory.biopharmbulletin.org/approvals/CTX-401',
    timestamp: '2026-08-22 12:00:00',
    data: {
      molecule_code: 'CTX-401 (Neuronav-Antisense)',
      indication: 'Amyotrophic Lateral Sclerosis (ALS-V3)',
      regulatory_status: 'FDA Orphan Drug Designation Granted',
      sponsor_company: 'Synthetica BioTherapeutics Inc.',
      fast_track_eligible: 'YES - Expedited Review Track B'
    },
    confidence: 0.99,
    isAnomaly: true,
    anomalyReason: 'Rare Breakthrough Designation accelerated 6 months ahead of forecasted calendar.'
  },
  {
    id: 'rec_bioreg_02',
    collectorId: 'c_bioreg_91d3c5',
    category: 'BioRegulatory',
    title: 'ONCO-890 Phase 3 Met Primary Overall Survival Endpoint in NSCLC',
    url: 'https://regulatory.biopharmbulletin.org/approvals/ONCO-890',
    timestamp: '2026-08-22 09:30:00',
    data: {
      molecule_code: 'ONCO-890 (Bispecific T-cell Engager)',
      indication: 'Refractory Non-Small Cell Lung Cancer',
      regulatory_status: 'Phase 3 Endpoint Met · NDA Filing Scheduled Q4',
      sponsor_company: 'Vanguard Oncology Labs',
      fast_track_eligible: 'YES'
    },
    confidence: 0.98
  }
];

export const INITIAL_HEALING_HISTORY: HealingEvent[] = [
  {
    id: 'heal_evt_01',
    collectorId: 'c_gov_8f2a91',
    collectorName: 'GovProcure Pulse',
    timestamp: '2026-08-21 21:04:18',
    fieldAffected: 'estimated_budget',
    oldSelector: '.solicitation-item .budget-val',
    healedSelector: '[data-role="estimated-value"] > span.amt',
    reason: 'Target site DOM migration: class .budget-val removed; budget moved to data-role container.',
    promptUsed: 'bdata scraper heal c_gov_8f2a91 "The budget value moved from .budget-val to data-role=estimated-value child span.amt"',
    rowsRecovered: 1284,
    durationMs: 3820,
    status: 'SUCCESS'
  },
  {
    id: 'heal_evt_02',
    collectorId: 'c_bioreg_91d3c5',
    collectorName: 'BioReg Sentinel',
    timestamp: '2026-08-20 18:22:05',
    fieldAffected: 'regulatory_status',
    oldSelector: '.card-footer .bulletin-status',
    healedSelector: 'article.entry .meta > span[class*="badge-"]',
    reason: 'Portal switched from Bootstrap card-footer to semantic article meta tags.',
    promptUsed: 'bdata scraper heal c_bioreg_91d3c5 "Regulatory status now located in semantic article meta span badge"',
    rowsRecovered: 940,
    durationMs: 4100,
    status: 'SUCCESS'
  }
];

export const SYSTEM_STATS: SystemStats = {
  activeCollectors: 4,
  totalRowsHarvested: 6760,
  autoHealsCompleted: 7,
  averageUptimePct: 99.94,
  savedCreditsUsd: 142.50
};
