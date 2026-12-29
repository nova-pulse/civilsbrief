'use strict';

const http = require('http');
const https = require('https');
const { URL } = require('url');

const DEFAULT_FEEDS = [
  { id: 'the-hindu-national', source: 'The Hindu', category: 'National', url: 'https://www.thehindu.com/news/national/feeder/default.rss', weight: 1.0 },
  { id: 'the-hindu-editorial', source: 'The Hindu', category: 'Editorial', url: 'https://www.thehindu.com/opinion/editorial/feeder/default.rss', weight: 1.15 },
  { id: 'the-hindu-economy', source: 'The Hindu', category: 'Economy', url: 'https://www.thehindu.com/business/Economy/feeder/default.rss', weight: 1.05 },
  { id: 'the-hindu-international', source: 'The Hindu', category: 'World / IR', url: 'https://www.thehindu.com/news/international/feeder/default.rss', weight: 1.05 },
  { id: 'the-hindu-scitech', source: 'The Hindu', category: 'Sci & Tech', url: 'https://www.thehindu.com/sci-tech/science/feeder/default.rss', weight: 1.0 },
  { id: 'the-hindu-environment', source: 'The Hindu', category: 'Environment', url: 'https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss', weight: 1.1 },
  { id: 'indian-express-explained', source: 'Indian Express', category: 'Explained', url: 'https://indianexpress.com/section/explained/feed/', weight: 1.1 },
  { id: 'indian-express-india', source: 'Indian Express', category: 'India', url: 'https://indianexpress.com/section/india/feed/', weight: 0.95 },
  { id: 'livemint-economy', source: 'Mint/ET', category: 'Economy', url: 'https://www.livemint.com/rss/economy', weight: 1.0 },
  { id: 'pib-releases', source: 'PIB', category: 'Official', url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3', weight: 1.2 }
];

const SUBJECT_RULES = [
  {
    subject: 'Polity',
    gsPaper: 'GS-II',
    syllabus: 'Indian Constitution, Parliament, Judiciary, Federalism, Statutory & Regulatory Bodies',
    keywords: [
      'supreme court', 'high court', 'parliament', 'lok sabha', 'rajya sabha', 'constitution',
      'amendment', 'article ', 'governor', 'election commission', 'bill ', 'ordinance',
      'federalism', 'panchayat', 'cag', 'tribunal', 'cabinet', 'fundamental right', 'dpsp',
      'judicial', 'attorney general', 'solicitor', 'delimitation', 'anti-defection', 'rti',
      'lokpal', 'sebi', 'cci', 'ncst', 'ncsc', 'ncbc', 'nhrc', 'uniform civil', 'waqf',
      'data protection', 'e-governance', 'digital public', 'aadhaar', 'census'
    ]
  },
  {
    subject: 'International Relations',
    gsPaper: 'GS-II',
    syllabus: 'India & Neighbourhood, Bilateral/Multilateral Groupings, Global Treaties',
    keywords: [
      'unsc', 'united nations', 'g20', 'g7', 'brics', 'sco', 'quad', 'asean', 'bimstec',
      'saarc', 'nato', 'wto', 'imf', 'world bank', 'treaty', 'bilateral', 'summit',
      'diplomatic', 'foreign minister', 'embassy', 'extradition', 'indo-pacific',
      'china', 'pakistan', 'bangladesh', 'sri lanka', 'nepal', 'maldives', 'bhutan',
      'myanmar', 'russia', 'ukraine', 'israel', 'iran', 'palestine', 'taiwan', 'usa',
      'european union', 'african union', 'fta', 'cepa', 'trade pact', 'maritime security'
    ]
  },
  {
    subject: 'Economy',
    gsPaper: 'GS-III',
    syllabus: 'Indian Economy, Monetary & Fiscal Policy, Inflation, Banking, Growth & Trade',
    keywords: [
      'rbi', 'repo rate', 'monetary policy', 'inflation', 'cpi', 'wpi', 'gdp', 'fiscal',
      'deficit', 'budget', 'gst', 'finance commission', 'forex', 'rupee', 'current account',
      'fdi', 'fpi', 'sebi', 'bond', 'g-sec', 'sovereign', 'disinvestment', 'privatisation',
      'msme', 'pli', 'semiconductor', 'manufacturing', 'pmi', 'exports', 'imports', 'tariff',
      'cbdc', 'upi', 'npci', 'banking', 'npa', 'credit', 'subsidy', 'tax', 'customs', 'niti aayog',
      'economic survey', 'poverty', 'inequality', 'unemployment', 'plfs', 'infrastructure'
    ]
  },
  {
    subject: 'Environment',
    gsPaper: 'GS-III',
    syllabus: 'Conservation, Climate Change, Biodiversity, Pollution, Environmental Legislation',
    keywords: [
      'climate', 'cop29', 'cop30', 'unfccc', 'carbon', 'emission', 'net zero', 'greenhouse',
      'renewable', 'solar', 'wind energy', 'hydrogen', 'biodiversity', 'ramsar', 'wetland',
      'tiger', 'lion', 'cheetah', 'elephant', 'iucn', 'endangered', 'national park', 'wildlife',
      'forest', 'deforestation', 'air quality', 'aqi', 'pollution', 'pm2.5', 'el nino', 'la nina',
      'monsoon', 'glacier', 'heatwave', 'cyclone', 'coral', 'mangrove', 'plastic', 'e-waste',
      'ngt', 'eia', 'cites', 'cbd', 'biosphere', 'green credit', 'biodiversity act'
    ]
  },
  {
    subject: 'Science & Tech',
    gsPaper: 'GS-III',
    syllabus: 'Space, AI, Biotechnology, Quantum, Cyber Security, IT & Indigenisation',
    keywords: [
      'isro', 'pslv', 'gslv', 'lvm3', 'sslv', 'gaganyaan', 'chandrayaan', 'aditya-l1', 'satellite',
      'orbit', 'nasa', 'esa', 'space', 'quantum', 'artificial intelligence', ' ai ', 'llm',
      'deepfake', 'semiconductor', 'chip', '5g', '6g', 'crispr', 'gene', 'mrna', 'vaccine',
      'biotech', 'stem cell', 'nuclear', 'fusion', 'tokamak', 'supercomputer', 'cyber',
      'malware', 'ransomware', 'blockchain', 'drone', 'lidar', 'dark matter', 'exoplanet'
    ]
  },
  {
    subject: 'Defence & Security',
    gsPaper: 'GS-III',
    syllabus: 'Internal Security, Border Management, Defence Modernisation, Extremism',
    keywords: [
      'drdo', 'missile', 'agni', 'brahmos', 'tejas', 'submarine', 'aircraft carrier', 'rafale',
      'army', 'navy', 'air force', 'cds', 'border', 'lac', 'loc', 'naxal', 'maoist', 'insurgency',
      'terrorism', 'uapa', 'pmla', 'money laundering', 'coast guard', 'defence', 'military exercise',
      'cyber defence', 'narcotics', 'afspa', 'capf', 'bsf', 'crpf'
    ]
  },
  {
    subject: 'Agriculture',
    gsPaper: 'GS-III',
    syllabus: 'Cropping Patterns, MSP, PDS, Irrigation, Food Security, Allied Sectors',
    keywords: [
      'msp', 'agriculture', 'farmer', 'kharif', 'rabi', 'wheat', 'rice', 'pulses', 'oilseed',
      'millet', 'shree anna', 'fertilizer', 'urea', 'pds', 'fci', 'irrigation', 'drip',
      'horticulture', 'dairy', 'fisheries', 'livestock', 'pm-kisan', 'crop insurance', 'fpo',
      'e-nam', 'soil health', 'food processing', 'gm crop', 'drought', 'sugar', 'ethanol'
    ]
  },
  {
    subject: 'Art & Culture',
    gsPaper: 'GS-I',
    syllabus: 'Art, Architecture, Literature, UNESCO Heritage, Tribes & Festivals',
    keywords: [
      'unesco', 'world heritage', 'gi tag', 'classical language', 'temple', 'archaeology',
      'asi ', 'excavation', 'indus valley', 'harappa', 'buddhist', 'jain', 'manuscript',
      'tribal', 'festival', 'dance', 'music', 'museum', 'sculpture', 'monument', 'heritage'
    ]
  },
  {
    subject: 'Society',
    gsPaper: 'GS-I',
    syllabus: 'Health, Education, Gender, Vulnerable Sections, Urbanisation, Welfare Schemes',
    keywords: [
      'health', 'ayushman', 'nfhs', 'malnutrition', 'stunting', 'maternal', 'mental health',
      'education', 'nep', 'ncert', 'ugc', 'literacy', 'women', 'gender', 'poshan', 'child',
      'elderly', 'disability', 'migration', 'urbanisation', 'smart city', 'housing', 'sanitation',
      'swachh', 'mgnrega', 'social security', 'gig worker', 'tribal welfare', 'pvtg', 'reservation'
    ]
  },
  {
    subject: 'Ethics',
    gsPaper: 'GS-IV',
    syllabus: 'Public Service Values, Accountability, Probity, Corporate Governance, Bioethics',
    keywords: [
      'ethics', 'corruption', 'whistleblower', 'conflict of interest', 'accountability',
      'transparency', 'probity', 'code of conduct', 'ai ethics', 'privacy', 'compassion',
      'governance reform', 'vigilance', 'cvc', 'civil service', 'corporate governance'
    ]
  }
];

const LOW_VALUE_TERMS = [
  'ipl', 'cricket', 'bollywood', 'box office', 'celebrity', 'horoscope', 'actor', 'actress',
  'trailer', 'big boss', 'wedding', 'fashion week', 'stock tip', 'sensex falls', 'sensex rises',
  'murder case', 'accident kills', 'robbery', 'viral video', 'meme', 'recipe', 'lifestyle'
];

const feedCache = { timestamp: 0, ttlMs: 15 * 60 * 1000, data: null };

function decodeHtmlEntities(str = '') {
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripTags(str = '') {
  return decodeHtmlEntities(str)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(re);
  return match ? match[1].trim() : '';
}

function extractLink(block) {
  const tagLink = extractTag(block, 'link');
  if (tagLink && /^https?:\/\//i.test(stripTags(tagLink))) return stripTags(tagLink);
  const attrMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
  return attrMatch ? decodeHtmlEntities(attrMatch[1].trim()) : '';
}

function hashText(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function classifyForUpsc(title, summary, feedMeta = { source: 'News', category: 'General', weight: 1.0 }) {
  const haystack = ` ${title} ${summary} `.toLowerCase();
  let best = {
    subject: 'Polity',
    gsPaper: 'GS-II',
    syllabus: 'Governance, Current Events of National & International Importance',
    hits: 0,
    matchedKeywords: []
  };

  for (const rule of SUBJECT_RULES) {
    const matched = [];
    for (const kw of rule.keywords) {
      if (haystack.includes(kw.toLowerCase())) matched.push(kw.trim());
    }
    if (matched.length > best.hits) {
      best = { subject: rule.subject, gsPaper: rule.gsPaper, syllabus: rule.syllabus, hits: matched.length, matchedKeywords: matched.slice(0, 5) };
    }
  }

  let rawScore = 46 + best.hits * 9;
  if (feedMeta.category === 'Editorial' || feedMeta.category === 'Explained' || feedMeta.category === 'Official') rawScore += 14;
  if (feedMeta.source === 'PIB' || feedMeta.source === 'Down To Earth') rawScore += 6;
  rawScore = Math.round(rawScore * (feedMeta.weight || 1.0));
  for (const noise of LOW_VALUE_TERMS) {
    if (haystack.includes(noise)) rawScore -= 35;
  }

  const score = Math.max(15, Math.min(98, rawScore));
  const priority = score >= 74 ? 'Must Read' : score >= 56 ? 'Important' : 'Good to Know';
  return { subject: best.subject, gsPaper: best.gsPaper, syllabus: best.syllabus, score, priority, matchedKeywords: best.matchedKeywords };
}

function parseRssOrAtom(xml, feedMeta) {
  const items = [];
  const itemMatches = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const block of itemMatches.slice(0, 22)) {
    const title = stripTags(extractTag(block, 'title'));
    if (!title || title.length < 12) continue;
    const rawDesc = extractTag(block, 'description') || extractTag(block, 'summary') || extractTag(block, 'content:encoded') || extractTag(block, 'content');
    const summary = stripTags(rawDesc).slice(0, 480);
    const link = extractLink(block);
    const pubRaw = stripTags(extractTag(block, 'pubDate')) || stripTags(extractTag(block, 'published')) || stripTags(extractTag(block, 'updated')) || stripTags(extractTag(block, 'dc:date'));
    let publishedAt = new Date().toISOString();
    if (pubRaw) {
      const parsed = Date.parse(pubRaw);
      if (!Number.isNaN(parsed)) publishedAt = new Date(parsed).toISOString();
    }
    const c = classifyForUpsc(title, summary, feedMeta);
    items.push({
      id: `${feedMeta.id}-${hashText(title)}`,
      title,
      summary: summary || 'Summary not provided in RSS feed. Open original source for full reporting.',
      link,
      source: feedMeta.source,
      category: feedMeta.category,
      publishedAt,
      gsPaper: c.gsPaper,
      subject: c.subject,
      syllabus: c.syllabus,
      score: c.score,
      priority: c.priority,
      matchedKeywords: c.matchedKeywords,
      isLive: true
    });
  }
  return items;
}

function normalizeTokens(text) {
  const stop = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'over', 'amid', 'after', 'will', 'have', 'has', 'are', 'was', 'were', 'not', 'but', 'about', 'more', 'than', 'says', 'said', 'india', 'indian', 'government', 'govt', 'new', 'union', 'state']);
  return new Set(String(text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 4 && !stop.has(w)));
}

function clusterSimilarArticles(items) {
  const clusters = [];
  for (const item of items) {
    const tokens = normalizeTokens(item.title);
    let placed = false;
    for (const cluster of clusters) {
      let overlap = 0;
      for (const tok of tokens) if (cluster.tokens.has(tok)) overlap++;
      const denom = Math.min(tokens.size, cluster.tokens.size) || 1;
      if (overlap >= 3 || overlap / denom >= 0.55) {
        cluster.items.push(item);
        if (!cluster.sources.includes(item.source)) cluster.sources.push(item.source);
        cluster.maxScore = Math.max(cluster.maxScore, item.score);
        placed = true;
        break;
      }
    }
    if (!placed) clusters.push({ id: `cluster-${hashText(item.title)}`, tokens, items: [item], sources: [item.source], maxScore: item.score });
  }
  return clusters;
}

function synthesizeBriefFromCluster(cluster) {
  const ordered = [...cluster.items].sort((a, b) => b.score - a.score);
  const lead = ordered[0];
  const kwText = lead.matchedKeywords.length ? lead.matchedKeywords.join(', ') : lead.subject;
  const finalScore = Math.min(99, cluster.maxScore + Math.min(10, (cluster.sources.length - 1) * 6));
  const priority = finalScore >= 75 ? 'Must Read' : finalScore >= 58 ? 'Important' : 'Good to Know';

  return {
    id: `live-${hashText(lead.title)}`,
    title: lead.title,
    editionDate: lead.publishedAt.slice(0, 10),
    gsPaper: lead.gsPaper,
    subject: lead.subject,
    priority,
    score: finalScore,
    readTime: cluster.sources.length > 1 ? '4 min' : '3 min',
    isLive: true,
    sources: cluster.sources,
    primaryUrl: lead.link,
    whyInNews: lead.summary,
    summary: cluster.items.length > 1 ? `Synthesized from ${cluster.items.length} reports across ${cluster.sources.join(', ')}. ${lead.summary}` : lead.summary,
    background: `Categorised under ${lead.subject}. Expand the Static Linkage drawer below to connect this current update to core static textbook chapters.`,
    keyHighlights: cluster.items.slice(0, 4).map((it) => `${it.source}: ${it.title}`),
    prelimsPointers: [
      `Subject: ${lead.subject} — linked keywords: ${kwText}.`,
      `Cross-source coverage across ${cluster.sources.length} feed(s): ${cluster.sources.join(', ')}.`,
      'Verify exact constitutional Articles, implementing ministry/statutory body, and year in the full article.'
    ],
    sourceBreakdown: cluster.items.slice(0, 4).map((it) => ({ source: it.source, category: it.category, angle: it.summary.slice(0, 220), url: it.link })),
    mainsAngle: {
      dimensions: [
        `Constitutional / Statutory / Policy framing relevant to ${lead.subject}.`,
        'Multi-stakeholder impact: citizens, states, economy, environment, and global standing.',
        'Implementation bottlenecks: institutional capacity, fiscal space, and data gaps.'
      ],
      wayForward: [
        'Adopt evidence-based monitoring with clear outcome indicators.',
        'Strengthen Centre-State coordination and institutional transparency.'
      ],
      practiceQuestion: `Critically examine the significance and key challenges of "${lead.title}" in the context of ${lead.subject}. (150 words / 10 marks)`,
      answerStructure: 'Intro (Current context + key fact) → Body 1 (Significance/provisions) → Body 2 (Challenges) → Conclusion (Balanced way forward).'
    },
    staticLink: lead.syllabus,
    tags: Array.from(new Set([lead.subject, ...lead.matchedKeywords.slice(0, 3)]))
  };
}

function synthesizeCustomBrief({ title, content, source, url }) {
  const cleanTitle = String(title || '').trim();
  const cleanContent = String(content || '').trim();
  const cleanSource = String(source || 'Custom Source').trim();
  const cleanUrl = String(url || '').trim();

  if (cleanTitle.length < 5 || cleanContent.length < 20) {
    const err = new Error('Please enter a headline (5+ chars) and article text or summary (20+ chars).');
    err.statusCode = 400;
    throw err;
  }

  const c = classifyForUpsc(cleanTitle, cleanContent, { source: cleanSource, category: 'Custom', weight: 1.05 });
  const sentences = cleanContent.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 20);

  return {
    id: `custom-${hashText(cleanTitle + Date.now())}`,
    title: cleanTitle,
    editionDate: new Date().toISOString().slice(0, 10),
    gsPaper: c.gsPaper,
    subject: c.subject,
    priority: c.priority,
    score: c.score,
    readTime: `${Math.max(2, Math.ceil(cleanContent.split(/\s+/).length / 180))} min`,
    isLive: false,
    isCustom: true,
    sources: [cleanSource],
    primaryUrl: /^https?:\/\//i.test(cleanUrl) ? cleanUrl : '',
    whyInNews: sentences[0] || cleanContent.slice(0, 220),
    summary: sentences.slice(0, 3).join(' ') || cleanContent.slice(0, 360),
    background: `Added from ${cleanSource} under ${c.subject}. Expand the Static Linkage drawer below to link with core textbook concepts.`,
    keyHighlights: sentences.slice(0, 4).length ? sentences.slice(0, 4) : [cleanContent.slice(0, 200)],
    prelimsPointers: [
      `Subject: ${c.subject}.`,
      c.matchedKeywords.length ? `Detected exam triggers: ${c.matchedKeywords.join(', ')}.` : 'Note key dates, statutory bodies, and numerical thresholds.',
      'Re-check official ministry notification / Act text for Prelims accuracy.'
    ],
    sourceBreakdown: [{ source: cleanSource, category: 'User Input', angle: cleanContent.slice(0, 240), url: /^https?:\/\//i.test(cleanUrl) ? cleanUrl : '' }],
    mainsAngle: {
      dimensions: [
        `Evaluate institutional, legal, and socio-economic impacts under ${c.subject}.`,
        'Compare short-term operational challenges with long-term policy outcomes.'
      ],
      wayForward: ['Use evidence from committees, constitutional norms, and global best practices.'],
      practiceQuestion: `Examine the key implications of "${cleanTitle}" for India’s policy landscape in ${c.subject}. (150 words / 10 marks)`,
      answerStructure: 'Context/Trigger → Key Provisions & Data → Core Challenges → Way Forward.'
    },
    staticLink: c.syllabus,
    tags: Array.from(new Set([c.subject, ...c.matchedKeywords.slice(0, 2)]))
  };
}

function fetchUrl(targetUrl, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 4) return reject(new Error('Too many redirects'));
    let parsed;
    try { parsed = new URL(targetUrl); } catch { return reject(new Error('Invalid URL')); }
    const client = parsed.protocol === 'https:' ? https : http;
    const req = client.get(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
        path: parsed.pathname + parsed.search,
        headers: { 'User-Agent': 'CivilsBrief-UPSC-Aggregator/1.0', Accept: 'application/rss+xml, application/xml, text/xml, application/atom+xml, */*' },
        timeout: 8000
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          return resolve(fetchUrl(new URL(res.headers.location, targetUrl).toString(), redirectCount + 1));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
          body += chunk;
          if (body.length > 2 * 1024 * 1024) { req.destroy(); reject(new Error('Feed payload too large')); }
        });
        res.on('end', () => resolve(body));
      }
    );
    req.on('timeout', () => { req.destroy(); reject(new Error('Request timed out')); });
    req.on('error', reject);
  });
}

async function discoverFeeds({ customFeeds = [], force = false } = {}) {
  if (!force && feedCache.data && Date.now() - feedCache.timestamp < feedCache.ttlMs) {
    return { ...feedCache.data, cached: true };
  }

  const sanitizedCustom = (Array.isArray(customFeeds) ? customFeeds : [])
    .filter((f) => f && typeof f.url === 'string' && /^https?:\/\//i.test(f.url))
    .slice(0, 6)
    .map((f, idx) => ({ id: `custom-${idx}`, source: String(f.source || 'Custom Feed').slice(0, 40), category: String(f.category || 'General').slice(0, 30), url: f.url, weight: 1.0 }));

  const feedsToCheck = [...DEFAULT_FEEDS, ...sanitizedCustom];
  const results = await Promise.allSettled(
    feedsToCheck.map(async (feed) => ({ feed, items: parseRssOrAtom(await fetchUrl(feed.url), feed) }))
  );

  const feedStatuses = [];
  let allItems = [];
  results.forEach((result, i) => {
    const meta = feedsToCheck[i];
    if (result.status === 'fulfilled') {
      feedStatuses.push({ id: meta.id, source: meta.source, category: meta.category, url: meta.url, status: 'ok', count: result.value.items.length });
      allItems = allItems.concat(result.value.items);
    } else {
      feedStatuses.push({ id: meta.id, source: meta.source, category: meta.category, url: meta.url, status: 'error', error: result.reason ? result.reason.message : 'Fetch failed', count: 0 });
    }
  });

  allItems.sort((a, b) => b.score - a.score || Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const relevantItems = allItems.filter((it) => it.score >= 38).slice(0, 60);
  const synthesizedBriefs = clusterSimilarArticles(relevantItems.slice(0, 45)).map(synthesizeBriefFromCluster).sort((a, b) => b.score - a.score).slice(0, 16);

  const payload = {
    ok: feedStatuses.some((f) => f.status === 'ok'),
    fetchedAt: new Date().toISOString(),
    feedStatuses,
    totalDiscovered: allItems.length,
    filteredCount: relevantItems.length,
    items: relevantItems,
    synthesizedBriefs
  };

  if (payload.ok) {
    feedCache.data = payload;
    feedCache.timestamp = Date.now();
  }
  return payload;
}

function parseRequestBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string' && req.body.trim()) {
    try { return Promise.resolve(JSON.parse(req.body)); } catch { return Promise.reject(new Error('Invalid JSON payload')); }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) { reject(new Error('Body too large')); req.destroy(); }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try { resolve(JSON.parse(raw)); } catch { reject(new Error('Invalid JSON payload')); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

module.exports = { DEFAULT_FEEDS, discoverFeeds, synthesizeCustomBrief, parseRequestBody, sendJson };
