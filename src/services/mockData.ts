import { Collector, ScrapedRecord, HealingEvent, SystemStats } from '../types/scraper';

export const INITIAL_COLLECTORS: Collector[] = [
  {
    id: 'c_mt518s6d19s38u42k2',
    name: 'HackerNews Pulse (Tech & AI Radar)',
    category: 'GovProcure' as any, // Using existing category enum for compatibility
    targetUrl: 'https://news.ycombinator.com',
    description: 'Autonomous scraper extracting top Hacker News tech breakthroughs, discussion volume, submitters, and external URLs powered by Bright Data Scraper Studio.',
    type: 'discovery_pdp',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'title', type: 'string', selector: '.titleline > a', description: 'Headline of the tech submission', required: true },
      { name: 'url', type: 'url', selector: '.titleline > a[href]', description: 'Source destination link', required: true },
      { name: 'points', type: 'number', selector: '.score', description: 'Upvote points score', required: true },
      { name: 'author', type: 'string', selector: '.hnuser', description: 'Original poster username', required: true },
      { name: 'comment_count', type: 'number', selector: '.subtext a:last-child', description: 'Total discussion replies', required: false },
    ],
    lastRunTimestamp: 'Just now',
    rowsExtracted: 30,
    healingCount: 2,
    cronSchedule: '*/15 * * * *',
    breakageScenario: {
      brokenField: 'title',
      oldSelector: '.titleline > a',
      newBrokenDOM: '<tr class="athing-v2"><td class="story-container"><div class="headline-flex"><a class="story-link-revised" href="https://example.com">OzBrain: Shared Memory</a></div></td></tr>',
      healedSelector: 'tr.athing-v2 .headline-flex > a.story-link-revised',
      healPrompt: 'Hacker News deployed revised layout nesting stories inside .headline-flex > a.story-link-revised. Update extractor for article title.',
      reason: 'HN frontpage updated HTML markup wrapping title inside modern CSS flexbox container.'
    }
  },
  {
    id: 'c_mt519fyr2m7k1224av',
    name: 'GitHub Trending Velocity (Dev Ecosystem)',
    category: 'DevChangelog' as any,
    targetUrl: 'https://github.com/trending',
    description: 'Surveillance of breakout open-source AI tools, developer frameworks, star acceleration rates, and maintainer activity on GitHub.',
    type: 'single_page',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'product_page_url', type: 'url', selector: 'article.Box-row h2 a', description: 'Repository URL path', required: true },
      { name: 'repository_name', type: 'string', selector: 'article.Box-row h2', description: 'Repo owner and project name', required: true },
      { name: 'language', type: 'string', selector: '[itemprop="programmingLanguage"]', description: 'Primary codebase language', required: false },
      { name: 'stars', type: 'number', selector: 'article.Box-row a[href*="/stargazers"]', description: 'Total repository stars', required: false },
    ],
    lastRunTimestamp: '5 mins ago',
    rowsExtracted: 25,
    healingCount: 1,
    cronSchedule: '0 */1 * * *',
    breakageScenario: {
      brokenField: 'product_page_url',
      oldSelector: 'article.Box-row h2 a',
      newBrokenDOM: '<div data-component="repo-card"><header><h3><a href="/anthropics/claude-code" class="Link--primary">claude-code</a></h3></header></div>',
      healedSelector: 'div[data-component="repo-card"] header h3 a.Link--primary',
      healPrompt: 'GitHub migrated trending page to Primer React components. Extract repository link from div[data-component=repo-card] header h3 a.',
      reason: 'GitHub migrated legacy Box-row layout to Primer component design tokens.'
    }
  },
  {
    id: 'c_mt51hkdgs743ye9fk',
    name: 'Remote Tech Talent Index (Global Engineering)',
    category: 'AgriCommodity' as any,
    targetUrl: 'https://weworkremotely.com/categories/remote-programming-jobs',
    description: 'Real-time pipeline monitoring distributed software engineering roles, compensation ranges, tech stacks, and remote geographic allowances.',
    type: 'discovery_pdp',
    status: 'HEALTHY',
    healthScore: 100,
    fields: [
      { name: 'job_title', type: 'string', selector: 'li.feature .title', description: 'Role job title', required: true },
      { name: 'company_name', type: 'string', selector: 'li.feature .company', description: 'Hiring enterprise organization', required: true },
      { name: 'region', type: 'string', selector: 'li.feature .region', description: 'Remote geographic requirements', required: false },
      { name: 'posting_link', type: 'url', selector: 'li.feature a', description: 'Application target link', required: true },
    ],
    lastRunTimestamp: '12 mins ago',
    rowsExtracted: 45,
    healingCount: 3,
    cronSchedule: '0 */4 * * *',
    breakageScenario: {
      brokenField: 'job_title',
      oldSelector: 'li.feature .title',
      newBrokenDOM: '<article class="listing-item"><div class="role-meta"><h4 class="job-heading">Senior AI Platform Engineer</h4></div></article>',
      healedSelector: 'article.listing-item h4.job-heading',
      healPrompt: 'Portal changed list elements to semantic article tags. Extract job title from h4.job-heading.',
      reason: 'Job board updated template to semantic HTML5 article items.'
    }
  }
];

export const INITIAL_RECORDS: ScrapedRecord[] = [
  {
    id: 'rec_hn_01',
    collectorId: 'c_mt518s6d19s38u42k2',
    category: 'TechNews',
    title: 'Show HN: OzBrain, a shared brain for knowledge between agents and your team',
    url: 'https://ozbrain.com/',
    timestamp: '2026-08-23 05:20:00',
    data: {
      title: 'Show HN: OzBrain, a shared brain for knowledge between agents and your team',
      url: 'https://ozbrain.com/',
      points: 75,
      author: 'dariusmonsef',
      comment_count: 164,
      source_platform: 'Hacker News Live',
      collector: 'c_mt518s6d19s38u42k2'
    },
    confidence: 0.99
  },
  {
    id: 'rec_hn_02',
    collectorId: 'c_mt518s6d19s38u42k2',
    category: 'TechNews',
    title: 'Anthropic appears to be A/B testing reduced effort levels in Claude Code',
    url: 'https://twitter.com/argofowl/status/2091150597374537729',
    timestamp: '2026-08-23 05:18:22',
    data: {
      title: 'Anthropic appears to be A/B testing reduced effort levels in Claude Code',
      url: 'https://twitter.com/argofowl/status/2091150597374537729',
      points: 157,
      author: 'matthieu_bl',
      comment_count: 614,
      source_platform: 'Hacker News Live'
    },
    confidence: 0.99,
    isAnomaly: true,
    anomalyReason: 'High discussion velocity (+614 comments in under 2 hours) on agent performance changes.'
  },
  {
    id: 'rec_hn_03',
    collectorId: 'c_mt518s6d19s38u42k2',
    category: 'TechNews',
    title: 'Rust Glancer: Rust LSP using 100x less RAM',
    url: 'https://rust-glancer.github.io/blog/hello-world/',
    timestamp: '2026-08-23 05:15:00',
    data: {
      title: 'Rust Glancer: Rust LSP using 100x less RAM',
      url: 'https://rust-glancer.github.io/blog/hello-world/',
      points: 392,
      author: 'matklad',
      comment_count: 239,
      source_platform: 'Hacker News Live'
    },
    confidence: 0.98
  },
  {
    id: 'rec_hn_04',
    collectorId: 'c_mt518s6d19s38u42k2',
    category: 'TechNews',
    title: 'New Model Context Protocol (MCP) Roadmap & Spec',
    url: 'https://blog.modelcontextprotocol.io/posts/mcp-roadmap/',
    timestamp: '2026-08-23 05:10:00',
    data: {
      title: 'New Model Context Protocol (MCP) Roadmap & Spec',
      url: 'https://blog.modelcontextprotocol.io/posts/mcp-roadmap/',
      points: 170,
      author: 'pentagrama',
      comment_count: 101,
      source_platform: 'Hacker News Live'
    },
    confidence: 0.99
  },
  {
    id: 'rec_gh_01',
    collectorId: 'c_mt519fyr2m7k1224av',
    category: 'DevEcosystem',
    title: 'anthropics/claude-code — Agentic CLI coding tool',
    url: 'https://github.com/anthropics/claude-code',
    timestamp: '2026-08-23 05:22:00',
    data: {
      repo_name: 'anthropics/claude-code',
      product_page_url: 'https://github.com/anthropics/claude-code',
      primary_language: 'TypeScript',
      trend_velocity: 'Breakout +1,420 stars today',
      category: 'Agent Tooling'
    },
    confidence: 0.99,
    isAnomaly: true,
    anomalyReason: 'Record surge in GitHub Trending ranking in developer tools category.'
  },
  {
    id: 'rec_gh_02',
    collectorId: 'c_mt519fyr2m7k1224av',
    category: 'DevEcosystem',
    title: 'cursor/plugins — Official plugin ecosystem for Cursor IDE',
    url: 'https://github.com/cursor/plugins',
    timestamp: '2026-08-23 05:21:00',
    data: {
      repo_name: 'cursor/plugins',
      product_page_url: 'https://github.com/cursor/plugins',
      primary_language: 'TypeScript / JSON',
      trend_velocity: '+890 stars today'
    },
    confidence: 0.98
  },
  {
    id: 'rec_gh_03',
    collectorId: 'c_mt519fyr2m7k1224av',
    category: 'DevEcosystem',
    title: 'openai/codex — Research previews and benchmarks',
    url: 'https://github.com/openai/codex',
    timestamp: '2026-08-23 05:19:00',
    data: {
      repo_name: 'openai/codex',
      product_page_url: 'https://github.com/openai/codex',
      primary_language: 'Python',
      trend_velocity: '+650 stars today'
    },
    confidence: 0.97
  },
  {
    id: 'rec_gh_04',
    collectorId: 'c_mt519fyr2m7k1224av',
    category: 'DevEcosystem',
    title: 'PostHog/posthog — Open-source product analytics & feature flags',
    url: 'https://github.com/PostHog/posthog',
    timestamp: '2026-08-23 05:17:00',
    data: {
      repo_name: 'PostHog/posthog',
      product_page_url: 'https://github.com/PostHog/posthog',
      primary_language: 'TypeScript / Python',
      trend_velocity: '+420 stars today'
    },
    confidence: 0.99
  }
];

export const INITIAL_HEALING_HISTORY: HealingEvent[] = [
  {
    id: 'heal_evt_01',
    collectorId: 'c_mt518s6d19s38u42k2',
    collectorName: 'HackerNews Pulse',
    timestamp: '2026-08-23 04:30:18',
    fieldAffected: 'title',
    oldSelector: '.titleline > a',
    healedSelector: 'tr.athing-v2 .headline-flex > a.story-link-revised',
    reason: 'Frontpage markup migrated from table elements to flex container layout.',
    promptUsed: 'bdata scraper heal c_mt518s6d19s38u42k2 "Extract story title from headline-flex story-link-revised"',
    rowsRecovered: 30,
    durationMs: 3420,
    status: 'SUCCESS'
  },
  {
    id: 'heal_evt_02',
    collectorId: 'c_mt519fyr2m7k1224av',
    collectorName: 'GitHub Trending Velocity',
    timestamp: '2026-08-22 22:15:05',
    fieldAffected: 'product_page_url',
    oldSelector: 'article.Box-row h2 a',
    healedSelector: 'div[data-component="repo-card"] header h3 a.Link--primary',
    reason: 'GitHub migrated legacy Box-row layout to Primer component tokens.',
    promptUsed: 'bdata scraper heal c_mt519fyr2m7k1224av "Extract repository link from data-component repo-card Link--primary"',
    rowsRecovered: 25,
    durationMs: 2890,
    status: 'SUCCESS'
  }
];

export const SYSTEM_STATS: SystemStats = {
  activeCollectors: 3,
  totalRowsHarvested: 1840,
  autoHealsCompleted: 3,
  averageUptimePct: 99.98,
  savedCreditsUsd: 85.00
};
