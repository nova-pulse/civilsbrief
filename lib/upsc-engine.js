'use strict';

const http = require('http');
const https = require('https');
const { URL } = require('url');

// Focused strictly on high-yield UPSC sources: The Hindu (incl. Editorial) + PIB
const DEFAULT_FEEDS = [
  { id: 'the-hindu-editorial', source: 'The Hindu', category: 'Editorial', url: 'https://www.thehindu.com/opinion/editorial/feeder/default.rss', weight: 1.25 },
  { id: 'the-hindu-lead', source: 'The Hindu', category: 'Editorial', url: 'https://www.thehindu.com/opinion/lead/feeder/default.rss', weight: 1.2 },
  { id: 'the-hindu-national', source: 'The Hindu', category: 'National', url: 'https://www.thehindu.com/news/national/feeder/default.rss', weight: 1.0 },
  { id: 'the-hindu-economy', source: 'The Hindu', category: 'Economy', url: 'https://www.thehindu.com/business/Economy/feeder/default.rss', weight: 1.05 },
  { id: 'the-hindu-international', source: 'The Hindu', category: 'World / IR', url: 'https://www.thehindu.com/news/international/feeder/default.rss', weight: 1.05 },
  { id: 'the-hindu-scitech', source: 'The Hindu', category: 'Sci & Tech', url: 'https://www.thehindu.com/sci-tech/science/feeder/default.rss', weight: 1.0 },
  { id: 'the-hindu-environment', source: 'The Hindu', category: 'Environment', url: 'https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss', weight: 1.15 },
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
      'data protection', 'e-governance', 'digital public', 'aadhaar', 'census', 'statehood', 'voter'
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
      'fdi', 'fpi', 'bond', 'g-sec', 'sovereign', 'disinvestment', 'privatisation',
      'msme', 'pli', 'semiconductor', 'manufacturing', 'pmi', 'exports', 'imports', 'tariff',
      'cbdc', 'upi', 'npci', 'banking', 'npa', 'credit', 'subsidy', 'tax', 'customs', 'niti aayog',
      'economic survey', 'poverty', 'inequality', 'unemployment', 'plfs', 'infrastructure'
    ]
  },
  {
    subject: 'Environment',
    gsPaper: 'GS-III',
    syllabus: 'Conservation, Climate Change, Biodiversity, Disaster Management, Environmental Laws',
    keywords: [
      'climate', 'cop29', 'cop30', 'unfccc', 'carbon', 'emission', 'net zero', 'greenhouse',
      'renewable', 'solar', 'wind energy', 'hydrogen', 'biodiversity', 'ramsar', 'wetland',
      'tiger', 'lion', 'cheetah', 'elephant', 'iucn', 'endangered', 'national park', 'wildlife',
      'forest', 'deforestation', 'air quality', 'aqi', 'pollution', 'pm2.5', 'el nino', 'la nina',
      'monsoon', 'glacier', 'heatwave', 'cyclone', 'coral', 'mangrove', 'plastic', 'e-waste',
      'ngt', 'eia', 'cites', 'cbd', 'biosphere', 'green credit', 'biodiversity act',
      'flood', 'landslide', 'cloudburst', 'glof', 'disaster', 'cascading risk', 'earthquake', 'jammu and kashmir', 'himalaya'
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
  'ipl', 'cricket', 'football', 'tennis', 'bollywood', 'box office', 'celebrity', 'horoscope',
  'actor', 'actress', 'trailer', 'big boss', 'wedding', 'fashion week', 'stock tip',
  'sensex falls', 'sensex rises', 'murder', 'accident kills', 'robbery', 'viral video',
  'meme', 'recipe', 'lifestyle', 'crossword', 'quiz', 'watch:', 'podcast:'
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

function classifyForUpsc(title, summary, feedMeta = { source: 'The Hindu', category: 'National', weight: 1.0 }) {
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

  let rawScore = 44 + best.hits * 9;
  if (feedMeta.category === 'Editorial') rawScore += 18;
  if (feedMeta.category === 'Official') rawScore += 14;
  if (feedMeta.category === 'Environment' || feedMeta.category === 'Economy') rawScore += 6;
  rawScore = Math.round(rawScore * (feedMeta.weight || 1.0));
  for (const noise of LOW_VALUE_TERMS) {
    if (haystack.includes(noise)) rawScore -= 45;
  }

  const score = Math.max(10, Math.min(98, rawScore));
  const priority = score >= 76 ? 'Must Read' : score >= 58 ? 'Important' : 'Good to Know';
  return { subject: best.subject, gsPaper: best.gsPaper, syllabus: best.syllabus, score, priority, matchedKeywords: best.matchedKeywords };
}

function parseRssOrAtom(xml, feedMeta) {
  const items = [];
  const itemMatches = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const block of itemMatches.slice(0, 20)) {
    const title = stripTags(extractTag(block, 'title'));
    if (!title || title.length < 12) continue;
    const rawDesc = extractTag(block, 'description') || extractTag(block, 'summary') || extractTag(block, 'content:encoded') || extractTag(block, 'content');
    const summary = stripTags(rawDesc).slice(0, 520);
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
      summary: summary || '',
      link,
      source: feedMeta.source,
      category: feedMeta.category,
      isEditorial: feedMeta.category === 'Editorial',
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
        cluster.isEditorial = cluster.isEditorial || Boolean(item.isEditorial);
        cluster.maxScore = Math.max(cluster.maxScore, item.score);
        placed = true;
        break;
      }
    }
    if (!placed) {
      clusters.push({
        id: `cluster-${hashText(item.title)}`,
        tokens,
        items: [item],
        sources: [item.source],
        isEditorial: Boolean(item.isEditorial),
        maxScore: item.score
      });
    }
  }
  return clusters;
}

// Honest, zero-filler brief builder for live RSS items:
// Never duplicates a 1-line summary or injects robotic boilerplate.
function synthesizeBriefFromCluster(cluster) {
  const ordered = [...cluster.items].sort((a, b) => b.score - a.score);
  const lead = ordered[0];
  const cleanSummary = (lead.summary || '').trim();
  const isTeaserOnly = cleanSummary.length < 180;
  const finalScore = Math.min(99, cluster.maxScore + Math.min(8, (cluster.sources.length - 1) * 5));
  const priority = finalScore >= 76 ? 'Must Read' : finalScore >= 58 ? 'Important' : 'Good to Know';

  return {
    id: `live-${hashText(lead.title)}`,
    title: lead.title,
    editionDate: lead.publishedAt.slice(0, 10),
    gsPaper: lead.gsPaper,
    subject: lead.subject,
    priority,
    score: finalScore,
    readTime: isTeaserOnly ? '2 min' : '3 min',
    isLive: true,
    isEditorial: Boolean(cluster.isEditorial),
    isTeaserOnly,
    primaryUrl: lead.link,
    whyInNews: cleanSummary || lead.title,
    summary: isTeaserOnly ? '' : cleanSummary,
    background: '',
    keyHighlights: cluster.items.length > 1 ? cluster.items.slice(1, 4).map((it) => it.title) : [],
    prelimsPointers: [],
    sourceBreakdown: [],
    mainsAngle: null,
    staticLink: lead.syllabus,
    tags: Array.from(new Set([lead.subject, ...(cluster.isEditorial ? ['Editorial'] : []), ...lead.matchedKeywords.slice(0, 3)]))
  };
}

function synthesizeCustomBrief({ title, content, source, url }) {
  const cleanTitle = String(title || '').trim();
  const cleanContent = String(content || '').trim();
  const cleanUrl = String(url || '').trim();

  if (cleanTitle.length < 5 || cleanContent.length < 30) {
    const err = new Error('Please enter a headline (5+ chars) and article text/notes (30+ chars).');
    err.statusCode = 400;
    throw err;
  }

  const c = classifyForUpsc(cleanTitle, cleanContent, { source: source || 'Editorial', category: 'Editorial', weight: 1.1 });
  const sentences = cleanContent.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 25);

  const challengeWords = ['challenge', 'risk', 'lack', 'shortage', 'gap', 'concern', 'hurdle', 'threat', 'vulnerable', 'delay', 'deficit', 'strain'];
  const wayForwardWords = ['should', 'must', 'need to', 'recommend', 'strengthen', 'invest', 'reform', 'ensure', 'policy', 'way forward', 'imperative'];

  const challenges = sentences.filter((s) => challengeWords.some((k) => s.toLowerCase().includes(k))).slice(0, 4);
  const wayForward = sentences.filter((s) => wayForwardWords.some((k) => s.toLowerCase().includes(k))).slice(0, 4);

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
    isEditorial: true,
    isCustom: true,
    isTeaserOnly: false,
    primaryUrl: /^https?:\/\//i.test(cleanUrl) ? cleanUrl : '',
    whyInNews: sentences[0] || cleanContent.slice(0, 220),
    summary: sentences.slice(0, 3).join(' '),
    background: sentences.slice(3, 6).join(' '),
    keyHighlights: sentences.slice(0, 5),
    prelimsPointers: c.matchedKeywords.length ? [`Key terms mentioned: ${c.matchedKeywords.join(', ')}.`] : [],
    sourceBreakdown: [],
    mainsAngle: {
      dimensions: challenges.length ? challenges : [`Key policy implications and stakeholder impacts under ${c.subject}.`],
      wayForward: wayForward.length ? wayForward : ['Strengthen institutional capacity, transparency, and evidence-based monitoring.'],
      practiceQuestion: `Analyse the key issues raised in "${cleanTitle}" and suggest concrete measures the government should adopt. (250 words / 15 marks)`,
      answerStructure: 'Intro (Current context) → Why it is happening → Key Challenges → What Government Should Do (Way Forward).'
    },
    staticLink: c.syllabus,
    tags: Array.from(new Set([c.subject, 'Editorial', ...c.matchedKeywords.slice(0, 2)]))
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
    .map((f, idx) => ({ id: `custom-${idx}`, source: String(f.source || 'Custom Feed').slice(0, 40), category: String(f.category || 'Editorial').slice(0, 30), url: f.url, weight: 1.0 }));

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

  // Sort Editorials & highest UPSC relevance first, drop low-value noise
  allItems.sort((a, b) => Number(b.isEditorial) - Number(a.isEditorial) || b.score - a.score || Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const relevantItems = allItems.filter((it) => it.score >= 52).slice(0, 50);
  const synthesizedBriefs = clusterSimilarArticles(relevantItems.slice(0, 40))
    .map(synthesizeBriefFromCluster)
    .sort((a, b) => Number(b.isEditorial) - Number(a.isEditorial) || b.score - a.score)
    .slice(0, 14);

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
