'use strict';

(() => {
  const STORAGE_KEY = 'civilsbrief_state_v2';

  const DEFAULT_SOURCES = [
    { source: 'The Hindu', category: 'National / Editorial / Econ', status: 'seeded', count: 14 },
    { source: 'PIB', category: 'Official Releases', status: 'seeded', count: 13 },
    { source: 'Indian Express', category: 'Explained / India', status: 'seeded', count: 11 },
    { source: 'Down To Earth', category: 'Environment & Agri', status: 'seeded', count: 7 },
    { source: 'PRS India', category: 'Bills & Analysis', status: 'seeded', count: 4 },
    { source: 'Mint/ET', category: 'Economy & Policy', status: 'seeded', count: 4 }
  ];

  function loadState() {
    const fallback = {
      theme: 'light',
      doneIds: [],
      bookmarks: [],
      notes: {},
      customBriefs: [],
      liveBriefs: [],
      liveWire: [],
      feedStatuses: [],
      lastSyncAt: null,
      customFeeds: [],
      attempts: [],
      weakMcqIds: [],
      dailyGoal: 10,
      streak: { count: 1, lastDate: new Date().toISOString().slice(0, 10) }
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem('civilsbrief_state_v1') || 'null');
      if (!saved) return fallback;
      return { ...fallback, ...saved };
    } catch {
      return fallback;
    }
  }

  const state = loadState();
  const baseMocks = [
    window.CIVILS_MOCK_DAY1,
    window.CIVILS_MOCK_DAY2,
    window.CIVILS_MOCK_DAY3
  ].filter(Boolean);

  // Active UI transient state
  let currentView = 'briefs';
  let selectedDateChip = 'ALL';
  let selectedSubjectChip = 'ALL';
  let selectedBriefId = null;
  let activeVaultTab = 'bookmarks';
  let activeReviewFilter = 'all';

  // Active exam runner state
  let exam = null;
  let timerHandle = null;
  let lastResult = null;
  let returnViewAfterExam = 'mocks';

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
  }

  function normSubject(raw) {
    const map = window.CIVILS_SUBJECT_NORMALIZE || {};
    return map[raw] || raw || 'Polity';
  }

  function subjectMeta(raw) {
    const subj = normSubject(raw);
    const meta = (window.CIVILS_SUBJECT_META || {})[subj];
    return meta || { color: '#1a365d', soft: '#e7eef7', icon: '📘', gsHint: '' };
  }

  function subjectStyleVars(raw) {
    const m = subjectMeta(raw);
    return `--subj-color:${m.color};--subj-soft:${m.soft};`;
  }

  function subjectBadgeHtml(raw, withIcon = true) {
    const subj = normSubject(raw);
    const m = subjectMeta(subj);
    return `<span class="tag tag-subject" style="${subjectStyleVars(subj)}">${withIcon ? `${m.icon} ` : ''}${escapeHtml(subj)}</span>`;
  }

  function escapeHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url || !/^https?:\/\//i.test(String(url))) return '';
    return String(url);
  }

  function toast(msg, ms = 2800) {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, ms);
  }

  function getAllBriefs() {
    const map = new Map();
    [...(state.customBriefs || []), ...(state.liveBriefs || []), ...(window.CIVILS_SEED_ARTICLES || [])].forEach((b) => {
      if (b && b.id && !map.has(b.id)) {
        map.set(b.id, { ...b, subject: normSubject(b.subject) });
      }
    });
    return Array.from(map.values());
  }

  function getAllWire() {
    const map = new Map();
    [...(state.liveWire || []), ...(window.CIVILS_SEED_WIRE || [])].forEach((w) => {
      if (w && w.id && !map.has(w.id)) {
        map.set(w.id, { ...w, subject: normSubject(w.subject) });
      }
    });
    return Array.from(map.values());
  }

  function getAllMockQuestions() {
    return baseMocks.flatMap((m) =>
      m.questions.map((q) => ({ ...q, subject: normSubject(q.subject), mockTitle: m.dayLabel }))
    );
  }

  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (!state.streak) state.streak = { count: 1, lastDate: today };
    if (state.streak.lastDate !== today) {
      const prev = Date.parse(state.streak.lastDate);
      const now = Date.parse(today);
      const diffDays = Math.round((now - prev) / (24 * 3600 * 1000));
      state.streak.count = diffDays === 1 ? state.streak.count + 1 : 1;
      state.streak.lastDate = today;
      saveState();
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  // NAVIGATION
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
    document.querySelectorAll('.view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    if (viewName === 'briefs') renderBriefsView();
    if (viewName === 'wire') renderWireView();
    if (viewName === 'mocks') renderMockLobbyOrActive();
    if (viewName === 'vault') renderVaultView();
    if (viewName === 'progress') renderProgressView();
  }

  function updateHeaderBadges() {
    const briefs = getAllBriefs();
    const wire = getAllWire();
    const totalMockQ = getAllMockQuestions().length;
    const mustRead = briefs.filter((b) => b.priority === 'Must Read').length;
    const doneCount = briefs.filter((b) => state.doneIds.includes(b.id)).length;
    const vaultCount = state.bookmarks.length + state.weakMcqIds.length;

    document.getElementById('badge-briefs').textContent = briefs.length;
    document.getElementById('badge-wire').textContent = wire.length;
    document.getElementById('badge-mocks').textContent = `${baseMocks.length}×30Q`;
    document.getElementById('badge-vault').textContent = vaultCount;

    document.getElementById('pipe-mustread').textContent = mustRead;
    document.getElementById('pipe-mockq').textContent = totalMockQ;
    document.getElementById('streak-mini').textContent = `${state.streak.count}d`;

    const pct = briefs.length ? Math.round((doneCount / briefs.length) * 100) : 0;
    document.getElementById('study-progress-text').textContent = `${doneCount} / ${briefs.length} briefs`;
    document.getElementById('study-progress-bar').style.width = `${pct}%`;

    const pill = document.getElementById('edition-status-pill');
    if (state.liveBriefs.length > 0 && state.lastSyncAt) {
      pill.textContent = 'Live RSS + Curated Edition';
      pill.className = 'pill-live ok';
      document.getElementById('edition-date-label').textContent = new Date(state.lastSyncAt).toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } else {
      pill.textContent = 'Curated Reference Edition';
      pill.className = 'pill-live offline';
    }
  }

  // ==================== VIEW 1: FINAL BRIEFS ====================
  function formatShortDate(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || 'Unknown';
    const [y, m, d] = isoDate.split('-').map(Number);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const todayIso = new Date().toISOString().slice(0, 10);
    const label = `${d} ${months[m - 1] || m}`;
    return isoDate === todayIso ? `${label} (Today)` : label;
  }

  function renderDateRibbon() {
    const ribbon = document.getElementById('brief-date-ribbon');
    if (!ribbon) return;
    const all = getAllBriefs();
    const counts = {};
    all.forEach((b) => {
      const d = (b.editionDate || '2026-12-28').slice(0, 10);
      counts[d] = (counts[d] || 0) + 1;
    });
    const dates = Object.keys(counts).sort((a, b) => b.localeCompare(a));
    if (selectedDateChip !== 'ALL' && !dates.includes(selectedDateChip)) {
      selectedDateChip = 'ALL';
    }
    ribbon.innerHTML = [
      `<button type="button" class="date-chip ${selectedDateChip === 'ALL' ? 'active' : ''}" data-date-chip="ALL">
        <span>All Dates</span><span class="chip-cnt">${all.length}</span>
      </button>`,
      ...dates.map((d) => `
        <button type="button" class="date-chip ${selectedDateChip === d ? 'active' : ''}" data-date-chip="${escapeHtml(d)}">
          <span>${escapeHtml(formatShortDate(d))}</span><span class="chip-cnt">${counts[d]}</span>
        </button>`)
    ].join('');

    ribbon.querySelectorAll('[data-date-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDateChip = btn.dataset.dateChip;
        renderBriefsView();
      });
    });
  }

  function findRelatedArchiveBriefs(target) {
    const stop = new Set(['india', 'indian', 'government', 'state', 'states', 'policy', 'national', 'mission', 'report', 'council', 'centre', 'board', 'rules', 'union', 'under', 'about', 'their', 'which', 'after', 'before', 'today', 'editorial', 'explained', 'press', 'release']);
    const tokensOf = (b) => new Set(
      `${b.title} ${(b.tags || []).join(' ')}`
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 4 && !stop.has(w))
    );
    const mine = tokensOf(target);
    return getAllBriefs()
      .filter((b) => b.id !== target.id)
      .map((b) => {
        let overlap = 0;
        for (const t of tokensOf(b)) if (mine.has(t)) overlap++;
        if (b.subject === target.subject) overlap += 1;
        return { b, overlap };
      })
      .filter((x) => x.overlap >= 2)
      .sort((a, b) => b.overlap - a.overlap || (b.b.editionDate || '').localeCompare(a.b.editionDate || ''))
      .slice(0, 4)
      .map((x) => x.b);
  }

  function renderSubjectRibbon() {
    const briefs = selectedDateChip === 'ALL'
      ? getAllBriefs()
      : getAllBriefs().filter((b) => (b.editionDate || '').slice(0, 10) === selectedDateChip);
    const counts = {};
    briefs.forEach((b) => {
      counts[b.subject] = (counts[b.subject] || 0) + 1;
    });
    const orderedSubjects = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
    const ribbon = document.getElementById('brief-subject-ribbon');
    ribbon.innerHTML = [
      `<button type="button" class="subj-chip ${selectedSubjectChip === 'ALL' ? 'active' : ''}" data-chip="ALL" style="--chip-color:var(--primary);">
        <span>All Subjects</span><span class="chip-cnt">${briefs.length}</span>
      </button>`,
      ...orderedSubjects.map((subj) => {
        const m = subjectMeta(subj);
        return `<button type="button" class="subj-chip ${selectedSubjectChip === subj ? 'active' : ''}" data-chip="${escapeHtml(subj)}" style="--chip-color:${m.color};">
          <span>${m.icon} ${escapeHtml(subj)}</span><span class="chip-cnt">${counts[subj]}</span>
        </button>`;
      })
    ].join('');

    ribbon.querySelectorAll('.subj-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSubjectChip = btn.dataset.chip;
        renderBriefsView();
      });
    });
  }

  function getFilteredBriefs() {
    const q = (document.getElementById('brief-search').value || '').trim().toLowerCase();
    const pri = document.getElementById('filter-priority').value;
    const st = document.getElementById('filter-status').value;

    return getAllBriefs().filter((b) => {
      if (selectedDateChip !== 'ALL' && (b.editionDate || '').slice(0, 10) !== selectedDateChip) return false;
      if (selectedSubjectChip !== 'ALL' && b.subject !== selectedSubjectChip) return false;
      if (pri !== 'ALL' && b.priority !== pri) return false;
      if (st === 'editorial' && !b.isEditorial) return false;
      if (st === 'unread' && state.doneIds.includes(b.id)) return false;
      if (st === 'done' && !state.doneIds.includes(b.id)) return false;
      if (st === 'bookmarked' && !state.bookmarks.includes(b.id)) return false;
      if (q) {
        const ex = window.getStaticExplainerForBrief ? window.getStaticExplainerForBrief(b) : null;
        const hay = `${b.title} ${b.summary} ${b.whyInNews} ${b.subject} ${(b.tags || []).join(' ')} ${(b.prelimsPointers || []).join(' ')} ${ex ? `${ex.topicTitle} ${ex.summary}` : ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderBriefsView() {
    updateHeaderBadges();
    renderDateRibbon();
    renderSubjectRibbon();
    const list = getFilteredBriefs();
    const container = document.getElementById('briefs-list');

    if (!list.length) {
      container.innerHTML = `<div class="reader-empty" style="padding:36px 16px;">No briefs match these filters.<br/><br/><button class="btn btn-ghost btn-sm" id="btn-clear-filters">Reset Filters</button></div>`;
      const clr = document.getElementById('btn-clear-filters');
      if (clr) {
        clr.onclick = () => {
          selectedDateChip = 'ALL';
          selectedSubjectChip = 'ALL';
          document.getElementById('brief-search').value = '';
          ['filter-priority', 'filter-status'].forEach((id) => {
            document.getElementById(id).value = 'ALL';
          });
          renderBriefsView();
        };
      }
      document.getElementById('brief-reader').innerHTML = `<div class="reader-empty">Adjust filters to read UPSC research briefs.</div>`;
      return;
    }

    if (!selectedBriefId || !list.some((b) => b.id === selectedBriefId)) {
      selectedBriefId = list[0].id;
    }

    container.innerHTML = list
      .map((b) => {
        const isDone = state.doneIds.includes(b.id);
        const isBm = state.bookmarks.includes(b.id);
        const isSel = b.id === selectedBriefId;
        const priClass = b.priority === 'Must Read' ? 'tag-must' : b.priority === 'Important' ? 'tag-imp' : '';
        return `
          <div class="brief-card ${isSel ? 'selected' : ''} ${isDone ? 'done' : ''}" style="${subjectStyleVars(b.subject)}" data-bid="${escapeHtml(b.id)}" role="listitem" tabindex="0">
            <div class="brief-card-top">
              <div class="tag-row">
                ${subjectBadgeHtml(b.subject)}
                ${b.isEditorial ? '<span class="tag tag-pattern">Editorial</span>' : ''}
                <span class="tag ${priClass}">${escapeHtml(b.priority)}</span>
                ${b.isLive ? '<span class="tag tag-live">Live</span>' : ''}
              </div>
              <span class="score-pill" title="UPSC Relevance Score">${b.score}/100</span>
            </div>
            <h2 class="brief-card-title">${escapeHtml(b.title)}</h2>
            <p class="brief-card-excerpt">${escapeHtml(b.whyInNews)}</p>
            <div class="brief-card-meta">
              <span>${escapeHtml(formatShortDate((b.editionDate || '').slice(0, 10)))}</span>
              <span>${isBm ? '🔖 ' : ''}${isDone ? '✓ Done' : escapeHtml(b.readTime || '3 min')}</span>
            </div>
          </div>`;
      })
      .join('');

    container.querySelectorAll('.brief-card').forEach((card) => {
      const open = () => {
        selectedBriefId = card.dataset.bid;
        container.querySelectorAll('.brief-card').forEach((c) => c.classList.toggle('selected', c.dataset.bid === selectedBriefId));
        renderBriefReader(selectedBriefId);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });

    renderBriefReader(selectedBriefId);
  }

  function renderBriefReader(id) {
    const reader = document.getElementById('brief-reader');
    const b = getAllBriefs().find((item) => item.id === id);
    if (!b) {
      reader.innerHTML = '<div class="reader-empty">Select a brief to read.</div>';
      return;
    }

    const m = subjectMeta(b.subject);
    reader.style.setProperty('--subj-color', m.color);
    const isDone = state.doneIds.includes(b.id);
    const isBm = state.bookmarks.includes(b.id);
    const userNote = state.notes[b.id] || '';
    const relatedMcqs = getAllMockQuestions().filter((q) => q.articleId === b.id);
    const url = safeUrl(b.primaryUrl);
    const staticExp = (b.aiAnalysis && b.aiAnalysis.staticTopic) ? {
      topicTitle: b.aiAnalysis.staticTopic,
      subject: b.subject,
      summary: b.aiAnalysis.staticSummary || '',
      keyPoints: b.aiAnalysis.staticKeyPoints || [],
      referenceBooks: b.aiAnalysis.referenceBooks || 'Standard NCERT & Reference Books',
      examTip: `Revise these static concepts alongside this ${b.subject} current update.`
    } : (window.getStaticExplainerForBrief ? window.getStaticExplainerForBrief(b) : null);

    const baseEnrich = window.getBriefEnrichment ? window.getBriefEnrichment(b) : null;
    const enrich = b.aiAnalysis ? {
      whatsGoingOn: b.aiAnalysis.whatsGoingOn,
      whyHappening: b.aiAnalysis.whyHappening,
      challenges: b.aiAnalysis.challenges,
      govtShouldDo: b.aiAnalysis.govtShouldDo,
      yearTimeline: b.aiAnalysis.yearTimeline,
      prelimsTraps: b.aiAnalysis.prelimsTraps,
      mnemonic: b.aiAnalysis.mnemonic
    } : baseEnrich;

    const isTeaserOnly = Boolean(
      b.isLive &&
      !enrich &&
      (!b.summary || b.summary === b.whyInNews || b.isTeaserOnly)
    );
    const relatedThread = findRelatedArchiveBriefs(b);
    const cleanHighlights = (b.keyHighlights || []).filter((h) => !/^The Hindu:|^PIB:|^Indian Express:|^Down To Earth:/i.test(String(h).trim()));

    reader.innerHTML = `
      <div class="reader-top-actions">
        <div class="tag-row">
          ${subjectBadgeHtml(b.subject)}
          ${b.isEditorial ? '<span class="tag tag-pattern">Editorial</span>' : ''}
          <span class="tag ${b.priority === 'Must Read' ? 'tag-must' : 'tag-imp'}">${escapeHtml(b.priority)}</span>
          ${b.aiAnalysis ? '<span class="tag tag-live">AI Deep Analysis</span>' : (b.isLive ? '<span class="tag">Daily Update</span>' : '<span class="tag">Core Note</span>')}
        </div>
        <div class="header-actions">
          <button class="btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}" id="btn-rd-done">${isDone ? '✓ Completed' : 'Mark Done'}</button>
          <button class="btn btn-sm ${isBm ? 'btn-primary' : 'btn-secondary'}" id="btn-rd-bm">${isBm ? '🔖 Saved' : 'Bookmark'}</button>
          <button class="btn btn-ghost btn-sm" id="btn-rd-copy">Copy MD</button>
          <button class="btn btn-ghost btn-sm" id="btn-rd-print">Print</button>
        </div>
      </div>

      <div class="mono-meta">Edition: ${escapeHtml(formatShortDate((b.editionDate || '').slice(0, 10)))} · Exam Relevance: <strong>${b.score}/100</strong> · ${escapeHtml(b.readTime || '3 min')} read ${url ? `· <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Open original article ↗</a>` : ''}</div>
      <h1 class="reader-title">${escapeHtml(b.title)}</h1>

      <p class="reader-why"><strong>Why in News:</strong> ${escapeHtml(b.whyInNews)}</p>

      ${isTeaserOnly ? `
      <div class="upsc-why-box">
        <div class="upsc-why-title">⚡ Full Text Needed for Deep Analysis (Zero Filler Guarantee)</div>
        <p style="margin:0 0 10px;font-size:13px;color:var(--text-muted);">
          Public RSS feeds only share a short headline/teaser — not full copyrighted editorial text. Instead of showing repetitive filler, generate a real structured UPSC breakdown (<em>What’s Happening · Why · Challenges · What Govt Should Do · Prelims Traps</em>) below:
        </p>
        <div class="header-actions">
          <button class="btn btn-primary btn-sm" id="btn-ai-explain">✨ Generate Deep UPSC Analysis</button>
          <button class="btn btn-secondary btn-sm" id="btn-paste-analyze">📋 Paste Article Text to Analyze</button>
        </div>
      </div>` : ''}

      ${(enrich && enrich.whatsGoingOn) ? `
      <div class="reader-section">
        <h3>1. What Is Going On?</h3>
        <p>${escapeHtml(enrich.whatsGoingOn)}</p>
        ${(enrich.deepExplanation && enrich.deepExplanation.length) ? enrich.deepExplanation.map((para) => `<p>${escapeHtml(para)}</p>`).join('') : ''}
      </div>

      ${(enrich.whyHappening && enrich.whyHappening.length) ? `
      <div class="reader-section">
        <h3>2. Why Is It Happening?</h3>
        <ul class="reader-list">${enrich.whyHappening.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>` : ''}

      ${(enrich.challenges && enrich.challenges.length) ? `
      <div class="reader-section">
        <h3>3. Key Challenges</h3>
        <ul class="reader-list">${enrich.challenges.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>` : ''}

      ${(enrich.govtShouldDo && enrich.govtShouldDo.length) ? `
      <div class="reader-section mains-box">
        <h3>4. Way Forward — What Government Should Do</h3>
        <ul class="reader-list">${enrich.govtShouldDo.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>` : ''}` : (!isTeaserOnly ? `
      <div class="upsc-why-box">
        <div class="upsc-why-title">🎯 Why This Matters for UPSC (${escapeHtml(b.subject)})</div>
        <div class="upsc-stage-grid">
          <div class="upsc-stage-card prelims">
            <strong>Prelims Angle</strong>
            ${escapeHtml((b.prelimsPointers && b.prelimsPointers[0]) ? b.prelimsPointers[0] : `Key concepts, legal provisions, institutions, and elimination traps in ${b.subject}.`)}
          </div>
          <div class="upsc-stage-card mains">
            <strong>Mains Angle</strong>
            ${escapeHtml((b.mainsAngle && b.mainsAngle.dimensions && b.mainsAngle.dimensions[0]) ? b.mainsAngle.dimensions[0] : `Analytical dimensions, challenges, and balanced way forward under ${b.subject}.`)}
          </div>
        </div>
      </div>

      ${(b.summary && b.summary !== b.whyInNews) ? `
      <div class="reader-section">
        <h3>1. Core Concept &amp; Complete Explanation</h3>
        <p>${escapeHtml(b.summary)}</p>
        ${(enrich && enrich.deepExplanation && enrich.deepExplanation.length) ? enrich.deepExplanation.map((para) => `<p>${escapeHtml(para)}</p>`).join('') : ''}
      </div>` : ''}

      ${(b.background || cleanHighlights.length) ? `
      <div class="reader-section">
        <h3>2. Background &amp; Key Exam Takeaways</h3>
        ${b.background ? `<p>${escapeHtml(b.background)}</p>` : ''}
        ${cleanHighlights.length ? `<ul class="reader-list">${cleanHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
      </div>` : ''}` : '')}

      ${(enrich && enrich.yearTimeline && enrich.yearTimeline.length) ? `
      <div class="reader-section">
        <h3>📅 Recurring in News — Timeline &amp; Context</h3>
        <div class="timeline-strip">
          ${enrich.yearTimeline.map((t) => `<div class="tl-item"><span class="tl-period">${escapeHtml(t.period)}</span>${escapeHtml(t.event)}</div>`).join('')}
        </div>
      </div>` : ''}

      ${((b.prelimsPointers && b.prelimsPointers.length) || (enrich && enrich.prelimsTraps && enrich.prelimsTraps.length)) ? `
      <div class="reader-section prelims-box">
        <h3>⚡ Prelims Focus — Key Facts &amp; Trap Alert</h3>
        ${(b.prelimsPointers && b.prelimsPointers.length) ? `<ul class="reader-list">${b.prelimsPointers.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
        ${(enrich && enrich.prelimsTraps && enrich.prelimsTraps.length) ? `
        <table class="trap-table" aria-label="Prelims Trap vs Reality">
          <thead>
            <tr>
              <th class="col-trap">⚠ Common Prelims Trap</th>
              <th class="col-fact">✓ Actual Fact / Reality</th>
            </tr>
          </thead>
          <tbody>
            ${enrich.prelimsTraps.map((tr) => `
              <tr>
                <td class="col-trap">${escapeHtml(tr.trap)}</td>
                <td class="col-fact">${escapeHtml(tr.reality)}</td>
              </tr>`).join('')}
          </tbody>
        </table>` : ''}
        ${(enrich && enrich.mnemonic) ? `<div class="mnemonic-bar"><strong>🧠 Quick Recall Hook:</strong> ${escapeHtml(enrich.mnemonic)}</div>` : ''}
      </div>` : ''}

      ${(b.mainsAngle || (b.aiAnalysis && b.aiAnalysis.mainsQuestion)) ? `
      <div class="reader-section mains-box">
        <h3>✍ Mains Practice Question</h3>
        ${!(enrich && enrich.whatsGoingOn) && b.mainsAngle ? `
          <ul class="reader-list">
            ${(b.mainsAngle.dimensions || []).map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
          </ul>
          ${(b.mainsAngle.wayForward && b.mainsAngle.wayForward.length) ? `
            <div style="margin-top:10px;">
              <strong style="font-size:12px;color:var(--emerald);">Way Forward / What Govt Should Do:</strong>
              <ul class="reader-list" style="margin-top:4px;">
                ${b.mainsAngle.wayForward.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
              </ul>
            </div>` : ''}` : ''}
        <div class="practice-q">
          <div><strong>Question:</strong> ${escapeHtml((b.aiAnalysis && b.aiAnalysis.mainsQuestion) || b.mainsAngle.practiceQuestion)}</div>
          <details class="answer-details">
            <summary>Show Model Answer Structure</summary>
            <p>${escapeHtml((b.aiAnalysis && b.aiAnalysis.answerStructure) || b.mainsAngle.answerStructure)}</p>
          </details>
        </div>
      </div>` : ''}

      <!-- COLLAPSIBLE STATIC LINKAGE EXPLAINER (MINIMIZED BY DEFAULT) -->
      ${staticExp ? `
      <details class="static-accordion">
        <summary class="static-accordion-summary">
          <div class="static-sum-left">
            <div class="static-sum-icon" aria-hidden="true">📚</div>
            <div>
              <div class="static-sum-title">Static Background — ${escapeHtml(staticExp.topicTitle)}</div>
              <div class="static-sum-sub">Subject: ${escapeHtml(b.subject)} · Minimized by default. Click to read core static concepts &amp; book references.</div>
            </div>
          </div>
          <span class="static-toggle-pill" aria-hidden="true"></span>
        </summary>
        <div class="static-accordion-body">
          <h4>${escapeHtml(staticExp.topicTitle)}</h4>
          <p>${escapeHtml(staticExp.summary)}</p>
          <ul class="reader-list">
            ${(staticExp.keyPoints || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
          <div class="static-book-strip">
            <strong>📖 Standard Source / Textbook:</strong> ${escapeHtml(staticExp.referenceBooks)}
          </div>
          <div class="static-tip-box">
            <strong>🎯 UPSC Prelims / Mains Link Tip:</strong> ${escapeHtml(staticExp.examTip)}
          </div>
        </div>
      </details>` : ''}

      ${relatedThread.length ? `
      <div class="thread-box">
        <h4>🧵 Recurring Topic Thread — Also in Your Archive</h4>
        <div class="thread-list">
          ${relatedThread.map((rb) => `
            <button type="button" class="thread-link" data-open-thread="${escapeHtml(rb.id)}">
              <span>${escapeHtml(rb.title)}</span>
              <span class="mono-meta">${escapeHtml(formatShortDate((rb.editionDate || '').slice(0, 10)))} →</span>
            </button>`).join('')}
        </div>
      </div>` : ''}

      <div class="related-mcq-strip">
        <span><strong>Practice Next:</strong> Explore related questions for <strong>${escapeHtml(b.subject)}</strong></span>
        <div class="header-actions">
          ${relatedMcqs.length ? `<button class="link-btn" id="btn-practice-related">Attempt ${relatedMcqs.length} CA MCQ${relatedMcqs.length > 1 ? 's' : ''} →</button>` : ''}
        </div>
      </div>

      <div class="personal-note-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:12.5px;">My Personal Revision Note</strong>
          <span class="mono-meta" id="note-saved-indicator">Auto-saved locally</span>
        </div>
        <textarea id="reader-personal-note" class="textarea-field" rows="3" placeholder="Write crisp keywords, mnemonics, or data points for quick pre-exam revision...">${escapeHtml(userNote)}</textarea>
      </div>
    `;

    document.getElementById('btn-rd-done').onclick = () => {
      if (state.doneIds.includes(b.id)) {
        state.doneIds = state.doneIds.filter((x) => x !== b.id);
        toast('Marked as unread');
      } else {
        state.doneIds.push(b.id);
        toast('Brief marked completed ✓');
      }
      saveState();
      renderBriefsView();
    };

    document.getElementById('btn-rd-bm').onclick = () => {
      if (state.bookmarks.includes(b.id)) {
        state.bookmarks = state.bookmarks.filter((x) => x !== b.id);
        toast('Removed from Vault');
      } else {
        state.bookmarks.push(b.id);
        toast('Saved to Revision Vault 🔖');
      }
      saveState();
      renderBriefsView();
    };

    document.getElementById('btn-rd-copy').onclick = () => {
      const md = briefToMarkdown(b);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(() => toast('Copied Markdown brief (with Static Explainer)'));
      } else {
        downloadFile(`${b.id}.md`, md, 'text/markdown');
      }
    };

    document.getElementById('btn-rd-print').onclick = () => window.print();

    const aiBtn = document.getElementById('btn-ai-explain');
    if (aiBtn) {
      aiBtn.onclick = async () => {
        aiBtn.disabled = true;
        aiBtn.textContent = 'Analyzing...';
        try {
          const resp = await fetch('/api/ai-explain', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: b.title, context: b.whyInNews, subject: b.subject })
          });
          const data = await resp.json();
          if (!data.ok) {
            toast(data.error || 'AI key not configured — paste article text to analyze!', 5000);
          } else {
            const idx = state.liveBriefs.findIndex((x) => x.id === b.id);
            if (idx >= 0) {
              state.liveBriefs[idx].aiAnalysis = data.analysis;
              state.liveBriefs[idx].isTeaserOnly = false;
            } else {
              state.customBriefs.unshift({ ...b, aiAnalysis: data.analysis, isTeaserOnly: false });
            }
            saveState();
            toast('Deep UPSC analysis generated! ✓');
            renderBriefReader(b.id);
          }
        } catch {
          toast('Could not reach AI endpoint right now.');
        } finally {
          aiBtn.disabled = false;
          aiBtn.textContent = '✨ Generate Deep UPSC Analysis';
        }
      };
    }

    const pasteBtn = document.getElementById('btn-paste-analyze');
    if (pasteBtn) {
      pasteBtn.onclick = () => {
        document.getElementById('az-title').value = b.title;
        document.getElementById('az-url').value = b.primaryUrl || '';
        document.getElementById('az-content').value = '';
        document.getElementById('analyzer-modal').classList.remove('hidden');
      };
    }

    const relBtn = document.getElementById('btn-practice-related');
    if (relBtn) {
      relBtn.onclick = () => startCustomMock(relatedMcqs, `Topic Drill: ${b.title.slice(0, 40)}`, `${relatedMcqs.length} Linked CA MCQs`, 'briefs');
    }

    reader.querySelectorAll('[data-open-thread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDateChip = 'ALL';
        selectedSubjectChip = 'ALL';
        selectedBriefId = btn.dataset.openThread;
        renderBriefsView();
        reader.scrollTop = 0;
      });
    });

    const noteArea = document.getElementById('reader-personal-note');
    let noteTimer = null;
    noteArea.addEventListener('input', () => {
      document.getElementById('note-saved-indicator').textContent = 'Saving...';
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const val = noteArea.value.trim();
        if (val) state.notes[b.id] = val;
        else delete state.notes[b.id];
        saveState();
        document.getElementById('note-saved-indicator').textContent = 'Saved ✓';
        updateHeaderBadges();
      }, 300);
    });
  }

  function briefToMarkdown(b) {
    const ex = window.getStaticExplainerForBrief ? window.getStaticExplainerForBrief(b) : null;
    const en = window.getBriefEnrichment ? window.getBriefEnrichment(b) : null;
    return [
      `# ${b.title}`,
      `**Date:** ${b.editionDate || ''} | **Subject:** ${b.subject} | **Priority:** ${b.priority} | **Exam Relevance:** ${b.score}/100`,
      '',
      `## Why Important for UPSC`,
      `- **Prelims Angle:** ${(b.prelimsPointers && b.prelimsPointers[0]) || b.subject}`,
      `- **Mains Angle:** ${(b.mainsAngle && b.mainsAngle.dimensions && b.mainsAngle.dimensions[0]) || b.subject}`,
      '',
      `> **Why in News:** ${b.whyInNews}`,
      '',
      `## Core Concept & Complete Explanation`,
      b.summary,
      ...(en && en.deepExplanation ? en.deepExplanation : []),
      '',
      en && en.yearTimeline ? `## Recurring News Timeline\n${en.yearTimeline.map((t) => `- **${t.period}:** ${t.event}`).join('\n')}\n` : '',
      `## Key Highlights`,
      ...(b.keyHighlights || []).map((x) => `- ${x}`),
      '',
      `## Prelims Pointers & Trap Alerts`,
      ...(b.prelimsPointers || []).map((x) => `- ${x}`),
      en && en.prelimsTraps ? `\n### Trap vs Reality\n${en.prelimsTraps.map((t) => `- **Trap:** ${t.trap} → **Fact:** ${t.reality}`).join('\n')}` : '',
      en && en.mnemonic ? `\n**Recall Hook:** ${en.mnemonic}` : '',
      '',
      b.mainsAngle ? `## Mains Practice Question\n${b.mainsAngle.practiceQuestion}\n\n**Structure:** ${b.mainsAngle.answerStructure}` : '',
      '',
      ex ? `## Static Concept Explainer — ${ex.topicTitle}\n${ex.summary}\n${ex.keyPoints.map((p) => `- ${p}`).join('\n')}\n\n**Reference:** ${ex.referenceBooks}\n**Exam Tip:** ${ex.examTip}` : '',
      state.notes[b.id] ? `\n## My Note\n${state.notes[b.id]}` : ''
    ].join('\n');
  }

  // ==================== VIEW 2: DISCOVERY WIRE ====================
  function renderWireView() {
    updateHeaderBadges();
    const statusGrid = document.getElementById('source-status-grid');
    const statuses = state.feedStatuses.length ? state.feedStatuses : DEFAULT_SOURCES;
    statusGrid.innerHTML = statuses
      .map((s) => {
        const dotCls = s.status === 'ok' ? 'ok' : s.status === 'error' ? 'err' : '';
        const label = s.status === 'ok' ? `${s.count} live items` : s.status === 'error' ? `Offline (${s.error || 'err'})` : `${s.count} curated`;
        return `
          <div class="src-status-card">
            <div class="src-status-top">
              <span>${escapeHtml(s.source)}</span>
              <span class="dot-status ${dotCls}" title="${escapeHtml(label)}"></span>
            </div>
            <div class="mono-meta">${escapeHtml(s.category || 'Feed')}</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">${escapeHtml(label)}</div>
          </div>`;
      })
      .join('');

    const subjSel = document.getElementById('wire-subject-filter');
    const prevSubj = subjSel.value || 'ALL';
    const subjects = Array.from(new Set(getAllWire().map((w) => w.subject))).sort();
    subjSel.innerHTML = '<option value="ALL">All Subjects</option>' + subjects.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
    if (subjects.includes(prevSubj)) subjSel.value = prevSubj;

    const q = (document.getElementById('wire-search').value || '').trim().toLowerCase();
    const src = document.getElementById('wire-source-filter').value;
    const subj = subjSel.value;

    const items = getAllWire().filter((w) => {
      if (src !== 'ALL' && !w.source.toLowerCase().includes(src.toLowerCase())) return false;
      if (subj !== 'ALL' && w.subject !== subj) return false;
      if (q && !`${w.title} ${w.summary} ${w.subject}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const listEl = document.getElementById('wire-list');
    if (!items.length) {
      listEl.innerHTML = `<div class="reader-empty" style="grid-column:1/-1;">No wire items match your filter.</div>`;
      return;
    }

    const existingIds = new Set(getAllBriefs().map((b) => b.id));
    listEl.innerHTML = items
      .map((w) => {
        const promotedId = `wire-${w.id}`;
        const already = existingIds.has(promotedId);
        const wUrl = safeUrl(w.link);
        return `
          <div class="wire-card" style="${subjectStyleVars(w.subject)}">
            <div class="tag-row">
              ${subjectBadgeHtml(w.subject)}
              <span class="tag tag-source">${escapeHtml(w.source)}</span>
              ${w.isLive ? '<span class="tag tag-live">Live</span>' : ''}
              <span class="score-pill" style="margin-left:auto;">${w.score}/100</span>
            </div>
            <h3>${escapeHtml(w.title)}</h3>
            <p>${escapeHtml(w.summary)}</p>
            <div class="wire-footer">
              <span class="mono-meta">${wUrl ? `<a href="${escapeHtml(wUrl)}" target="_blank" rel="noopener noreferrer">Open source ↗</a>` : 'Curated wire item'}</span>
              <button class="btn btn-sm ${already ? 'btn-ghost' : 'btn-primary'}" data-promote="${escapeHtml(w.id)}" ${already ? 'disabled' : ''}>
                ${already ? 'Added ✓' : '+ Synthesize Brief'}
              </button>
            </div>
          </div>`;
      })
      .join('');

    listEl.querySelectorAll('[data-promote]').forEach((btn) => {
      btn.addEventListener('click', () => promoteWireItem(btn.dataset.promote));
    });
  }

  function promoteWireItem(wireId) {
    const w = getAllWire().find((x) => x.id === wireId);
    if (!w) return;
    const newBrief = {
      id: `wire-${w.id}`,
      title: w.title,
      editionDate: (w.publishedAt || new Date().toISOString()).slice(0, 10),
      subject: normSubject(w.subject),
      priority: w.score >= 78 ? 'Must Read' : w.score >= 60 ? 'Important' : 'Good to Know',
      score: w.score,
      readTime: '3 min',
      isLive: Boolean(w.isLive),
      sources: [w.source],
      primaryUrl: w.link || '',
      whyInNews: w.summary,
      summary: w.summary,
      background: `Important topic under ${normSubject(w.subject)}. Focus on legal/policy provisions, nodal bodies, and exam-relevant facts below.`,
      keyHighlights: [
        w.title,
        `Subject Focus: ${normSubject(w.subject)} (Exam Relevance Score: ${w.score}/100).`,
        'Revise associated constitutional Articles, Acts, committees, and exact numbers.'
      ],
      prelimsPointers: [
        `High-yield ${normSubject(w.subject)} concept — verify parent law, nodal ministry, and scope.`,
        'Watch for extreme Prelims phrasing ("only", "all", "mandatory") while revising.'
      ],
      sourceBreakdown: [],
      mainsAngle: {
        dimensions: [
          `Policy significance and governance impact in ${normSubject(w.subject)}.`,
          'Fiscal, institutional, and implementation bottlenecks.'
        ],
        wayForward: ['Recommend transparent, evidence-based reforms aligned with constitutional values.'],
        practiceQuestion: `Examine the implications of "${w.title}" in the context of ${normSubject(w.subject)}. (150 words / 10 marks)`,
        answerStructure: 'Context → Key Provisions / Facts → Challenges → Way Forward.'
      },
      tags: [normSubject(w.subject), w.source]
    };

    state.customBriefs = [newBrief, ...state.customBriefs.filter((b) => b.id !== newBrief.id)];
    selectedBriefId = newBrief.id;
    saveState();
    toast('Synthesized & added to Final Briefs (with Static Explainer) ✓');
    renderWireView();
  }

  async function syncLiveFeeds() {
    const btn = document.getElementById('btn-sync-live');
    const dot = document.getElementById('sync-dot');
    const label = document.getElementById('sync-label');
    btn.disabled = true;
    dot.classList.add('busy');
    label.textContent = 'Syncing...';

    try {
      const resp = await fetch('/api/discover?force=1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customFeeds: state.customFeeds || [] })
      });
      const data = await resp.json();
      state.feedStatuses = data.feedStatuses || [];
      if (data.ok && (data.items?.length || data.synthesizedBriefs?.length)) {
        // Merge by ID so previous days' CA archives are NEVER wiped!
        const wireMap = new Map((state.liveWire || []).map((w) => [w.id, w]));
        (data.items || []).forEach((w) => wireMap.set(w.id, w));
        state.liveWire = Array.from(wireMap.values()).sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || '')).slice(0, 250);

        const prevCount = (state.liveBriefs || []).length;
        const briefMap = new Map((state.liveBriefs || []).map((b) => [b.id, b]));
        (data.synthesizedBriefs || []).forEach((b) => briefMap.set(b.id, b));
        state.liveBriefs = Array.from(briefMap.values()).sort((a, b) => (b.editionDate || '').localeCompare(a.editionDate || '') || b.score - a.score).slice(0, 160);
        const added = Math.max(0, state.liveBriefs.length - prevCount);

        state.lastSyncAt = data.fetchedAt || new Date().toISOString();
        saveState();
        toast(`Synced live feeds: +${added} new brief(s) archived (previous days kept ✓)!`, 3600);
      } else {
        saveState();
        toast('Live RSS unreachable offline — showing Curated Reference Edition.', 4000);
      }
    } catch {
      toast('Could not reach local RSS endpoint — continuing with Curated Edition.', 4000);
    } finally {
      btn.disabled = false;
      dot.classList.remove('busy');
      label.textContent = 'Sync Live';
      updateHeaderBadges();
      if (currentView === 'briefs') renderBriefsView();
      if (currentView === 'wire') renderWireView();
    }
  }

  // ==================== VIEW 3: DAILY 30-Q MOCK TEST SERIES ====================
  function renderMockLobbyOrActive() {
    updateHeaderBadges();
    const lobby = document.getElementById('mock-lobby');
    const runner = document.getElementById('mock-runner');
    const result = document.getElementById('mock-result');

    if (exam) {
      lobby.classList.add('hidden');
      result.classList.add('hidden');
      runner.classList.remove('hidden');
      renderExamQuestion();
      return;
    }
    if (lastResult) {
      lobby.classList.add('hidden');
      runner.classList.add('hidden');
      result.classList.remove('hidden');
      renderResultView();
      return;
    }
    runner.classList.add('hidden');
    result.classList.add('hidden');
    lobby.classList.remove('hidden');
    renderMockLobby();
  }

  function renderMockLobby() {
    const grid = document.getElementById('mock-cards-grid');
    grid.innerHTML = baseMocks
      .map((m) => {
        const prevAttempts = state.attempts.filter((a) => a.mockId === m.id);
        const best = prevAttempts.length ? Math.max(...prevAttempts.map((a) => a.score)) : null;
        return `
          <div class="mock-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="mock-day-pill">${escapeHtml(m.dayLabel)}</span>
              <span class="tag">${escapeHtml(m.difficulty)}</span>
            </div>
            <h3>${escapeHtml(m.title)}</h3>
            <div class="mock-specs">
              <span>${m.questions.length} Qs (CA Only)</span><span>·</span>
              <span>${m.durationMinutes} min</span><span>·</span>
              <span>Max ${m.questions.length * 2} Marks</span>
            </div>
            <div class="tag-row">
              ${(m.focusAreas || []).map((f) => `<span class="tag">${escapeHtml(f)}</span>`).join('')}
            </div>
            ${best !== null ? `<div class="mock-last-score">Best Score: ${best.toFixed(2)} / ${m.questions.length * 2} (${prevAttempts.length} attempt${prevAttempts.length > 1 ? 's' : ''})</div>` : ''}
            <button class="btn btn-primary btn-block" data-start-mock="${escapeHtml(m.id)}" style="margin-top:auto;">
              ${best !== null ? 'Re-attempt 30-Q Mock' : 'Start 30-Q Mock Test'}
            </button>
          </div>`;
      })
      .join('');

    grid.querySelectorAll('[data-start-mock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mock = baseMocks.find((m) => m.id === btn.dataset.startMock);
        if (mock) startMock(mock, 'mocks');
      });
    });

    const histList = document.getElementById('attempt-history-list');
    if (!state.attempts.length) {
      histList.innerHTML = `<p class="muted-text">No mock attempts yet. Complete a Daily 30-Q CA Mock to track scores and accuracy.</p>`;
    } else {
      histList.innerHTML = `
        <table class="history-table">
          <thead>
            <tr><th>Date</th><th>Test</th><th>Score</th><th>Accuracy</th><th>Correct / Wrong / Skip</th><th>Time</th></tr>
          </thead>
          <tbody>
            ${state.attempts.slice(0, 12).map((a) => `
              <tr>
                <td class="mono-meta">${new Date(a.submittedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                <td><strong>${escapeHtml(a.title)}</strong></td>
                <td class="mono-strong">${a.score.toFixed(2)} / ${a.maxScore}</td>
                <td>${a.accuracy}%</td>
                <td class="mono-meta">${a.correct} ✓ / ${a.wrong} ✕ / ${a.skipped} —</td>
                <td class="mono-meta">${formatDuration(a.timeTakenSec)}</td>
              </tr>`).join('')}
          </tbody>
        </table>`;
    }
  }

  function startMock(mockObj, returnTo = 'mocks') {
    const negEnabled = document.getElementById('toggle-negative-marking').checked;
    const timed = document.getElementById('toggle-timed-mode').checked;
    returnViewAfterExam = returnTo;
    lastResult = null;
    exam = {
      mockId: mockObj.id,
      title: mockObj.title,
      questions: mockObj.questions.map((q) => ({ ...q, subject: normSubject(q.subject) })),
      answers: {},
      marked: {},
      visited: { 0: true },
      eliminated: {},
      currentIdx: 0,
      negEnabled,
      timed,
      totalSeconds: (mockObj.durationMinutes || Math.max(5, Math.ceil(mockObj.questions.length * 1.2))) * 60,
      remainingSeconds: (mockObj.durationMinutes || Math.max(5, Math.ceil(mockObj.questions.length * 1.2))) * 60,
      elapsedSeconds: 0,
      paused: false
    };
    startTimer();
    if (currentView !== 'mocks') switchView('mocks');
    else renderMockLobbyOrActive();
  }

  function startCustomMock(questions, title, subtitle, returnTo = 'mocks') {
    if (!questions.length) return toast('No questions available.');
    startMock({
      id: `custom-${Date.now()}`,
      title,
      subtitle,
      durationMinutes: Math.max(5, Math.ceil(questions.length * 1.2)),
      questions
    }, returnTo);
  }

  function generateFreshMixed30Mock() {
    const all = [...getAllMockQuestions()];
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    startMock({
      id: `mixed-${Date.now()}`,
      title: `Fresh Daily CA Mix #${state.attempts.length + 1} (30 Qs)`,
      durationMinutes: 36,
      questions: all.slice(0, 30)
    }, 'mocks');
  }

  function startTimer() {
    clearInterval(timerHandle);
    timerHandle = setInterval(() => {
      if (!exam || exam.paused) return;
      exam.elapsedSeconds += 1;
      if (exam.timed) {
        exam.remainingSeconds = Math.max(0, exam.remainingSeconds - 1);
        updateTimerUi();
        if (exam.remainingSeconds === 0) {
          toast('Time up! Auto-submitting your test.');
          submitExam();
        }
      } else {
        updateTimerUi();
      }
    }, 1000);
  }

  function updateTimerUi() {
    const el = document.getElementById('exam-timer');
    if (!el || !exam) return;
    if (exam.timed) {
      el.textContent = formatDuration(exam.remainingSeconds);
      el.classList.toggle('warn', exam.remainingSeconds <= 180);
    } else {
      el.textContent = `⏱ ${formatDuration(exam.elapsedSeconds)}`;
      el.classList.remove('warn');
    }
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function renderExamQuestion() {
    if (!exam) return;
    const idx = exam.currentIdx;
    const q = exam.questions[idx];
    exam.visited[idx] = true;

    document.getElementById('exam-title').textContent = exam.title;
    document.getElementById('exam-sub').textContent = `${exam.questions.length} Questions · Current Affairs Only · ${exam.negEnabled ? '+2 / −0.66' : 'Practice (No Negative)'}`;
    updateTimerUi();

    document.getElementById('q-num').textContent = `Q ${idx + 1} / ${exam.questions.length}`;
    const qSubj = document.getElementById('q-subject');
    const sm = subjectMeta(q.subject);
    qSubj.textContent = `${sm.icon} ${q.subject}`;
    qSubj.setAttribute('style', subjectStyleVars(q.subject));

    document.getElementById('q-pattern').textContent = q.topic || q.pattern || 'Concept';
    document.getElementById('q-source').textContent = q.year ? `UPSC ${q.year}` : (q.source || 'CA');
    document.getElementById('q-diff').textContent = q.difficulty || 'Moderate';
    document.getElementById('q-stem').textContent = q.question;

    const letters = ['A', 'B', 'C', 'D'];
    const selectedOpt = exam.answers[idx];
    const elimMap = exam.eliminated[idx] || {};

    const optContainer = document.getElementById('q-options');
    optContainer.innerHTML = q.options
      .map((opt, oi) => {
        const isSel = selectedOpt === oi;
        const isElim = Boolean(elimMap[oi]);
        return `
          <div class="opt-row">
            <button type="button" class="opt-btn ${isSel ? 'selected' : ''} ${isElim ? 'eliminated' : ''}" data-oi="${oi}">
              <span class="opt-letter">${letters[oi]}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
            <button type="button" class="opt-strike" data-strike="${oi}" title="Strike out option">✕</button>
          </div>`;
      })
      .join('');

    optContainer.querySelectorAll('[data-oi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        exam.answers[idx] = Number(btn.dataset.oi);
        renderExamQuestion();
      });
    });
    optContainer.querySelectorAll('[data-strike]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const oi = Number(btn.dataset.strike);
        if (!exam.eliminated[idx]) exam.eliminated[idx] = {};
        exam.eliminated[idx][oi] = !exam.eliminated[idx][oi];
        if (exam.eliminated[idx][oi] && exam.answers[idx] === oi) delete exam.answers[idx];
        renderExamQuestion();
      });
    });

    document.getElementById('btn-q-mark').textContent = exam.marked[idx] ? 'Unmark Review (M)' : 'Mark for Review (M)';
    document.getElementById('btn-q-prev').disabled = idx === 0;
    document.getElementById('btn-q-next').textContent = idx === exam.questions.length - 1 ? 'Save & Finish →' : 'Save & Next (N) →';

    renderPalette();
  }

  function renderPalette() {
    let answered = 0, review = 0, skipped = 0, unvisited = 0;
    const pal = document.getElementById('palette-grid');
    pal.innerHTML = exam.questions
      .map((_, i) => {
        const isAns = exam.answers[i] !== undefined;
        const isRev = Boolean(exam.marked[i]);
        const isVis = Boolean(exam.visited[i]);
        let cls = '';
        if (isRev) { cls = 'review'; review++; }
        else if (isAns) { cls = 'answered'; answered++; }
        else if (isVis) { cls = 'unanswered'; skipped++; }
        else { unvisited++; }
        if (i === exam.currentIdx) cls += ' current';
        return `<button type="button" class="pal-btn ${cls}" data-goto="${i}">${i + 1}</button>`;
      })
      .join('');

    document.getElementById('cnt-answered').textContent = answered;
    document.getElementById('cnt-review').textContent = review;
    document.getElementById('cnt-skipped').textContent = skipped;
    document.getElementById('cnt-unvisited').textContent = unvisited;

    pal.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => {
        exam.currentIdx = Number(btn.dataset.goto);
        renderExamQuestion();
      });
    });
  }

  function submitExam() {
    if (!exam) return;
    clearInterval(timerHandle);
    timerHandle = null;

    let correct = 0, wrong = 0, skipped = 0;
    const bySubject = {};
    const byBucket = {};

    const details = exam.questions.map((q, i) => {
      const userAns = exam.answers[i];
      const status = userAns === undefined ? 'skipped' : userAns === q.answer ? 'correct' : 'wrong';
      if (status === 'correct') correct++;
      else if (status === 'wrong') wrong++;
      else skipped++;

      if (!bySubject[q.subject]) bySubject[q.subject] = { correct: 0, total: 0 };
      bySubject[q.subject].total++;
      if (status === 'correct') bySubject[q.subject].correct++;

      const bucketKey = q.topic || q.pattern || 'General';
      if (!byBucket[bucketKey]) byBucket[bucketKey] = { correct: 0, total: 0 };
      byBucket[bucketKey].total++;
      if (status === 'correct') byBucket[bucketKey].correct++;

      return { ...q, userAns, status };
    });

    const pos = correct * 2;
    const neg = exam.negEnabled ? wrong * 0.66 : 0;
    const score = Number((pos - neg).toFixed(2));
    const maxScore = exam.questions.length * 2;
    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;

    const weakSet = new Set(state.weakMcqIds);
    details.forEach((d) => {
      if (d.status === 'wrong') weakSet.add(d.id);
      if (d.status === 'correct') weakSet.delete(d.id);
    });
    state.weakMcqIds = Array.from(weakSet);

    const record = {
      id: `att-${Date.now()}`,
      mockId: exam.mockId,
      title: exam.title,
      submittedAt: new Date().toISOString(),
      score, maxScore, correct, wrong, skipped,
      negLost: Number(neg.toFixed(2)),
      accuracy,
      timeTakenSec: exam.elapsedSeconds,
      bySubject, byBucket,
      negEnabled: exam.negEnabled
    };

    state.attempts.unshift(record);
    state.attempts = state.attempts.slice(0, 40);
    saveState();

    lastResult = { ...record, details };
    activeReviewFilter = 'all';
    exam = null;
    renderMockLobbyOrActive();
  }

  function renderResultView() {
    const r = lastResult;
    if (!r) return;
    document.getElementById('res-title').textContent = r.title;
    document.getElementById('res-subtitle').textContent = `Submitted ${new Date(r.submittedAt).toLocaleString('en-IN')} · Time: ${formatDuration(r.timeTakenSec)} · Marking: ${r.negEnabled ? '+2 / −0.66' : 'Practice (No Negative)'}`;

    document.getElementById('res-kpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Final Score</div><div class="kpi-value" style="color:var(--primary);">${r.score.toFixed(2)}</div><div class="kpi-sub">out of ${r.maxScore} marks</div></div>
      <div class="kpi-card"><div class="kpi-label">Accuracy</div><div class="kpi-value" style="color:var(--emerald);">${r.accuracy}%</div><div class="kpi-sub">${r.correct} correct of ${r.correct + r.wrong} attempted</div></div>
      <div class="kpi-card"><div class="kpi-label">Negative Lost</div><div class="kpi-value" style="color:var(--danger);">−${r.negLost.toFixed(2)}</div><div class="kpi-sub">${r.wrong} wrong answers</div></div>
      <div class="kpi-card"><div class="kpi-label">Skipped</div><div class="kpi-value" style="color:var(--amber);">${r.skipped}</div><div class="kpi-sub">Ready to re-attempt</div></div>
    `;

    const buildBars = (obj) => Object.entries(obj)
      .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
      .map(([k, v]) => {
        const pct = Math.round((v.correct / v.total) * 100);
        const cls = pct >= 70 ? 'good' : pct >= 45 ? 'mid' : 'bad';
        return `<div class="bar-row"><div class="bar-row-head"><span>${escapeHtml(k)}</span><span class="mono-meta">${v.correct}/${v.total} (${pct}%)</span></div><div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div></div>`;
      }).join('');

    document.getElementById('res-subject-bars').innerHTML = buildBars(r.bySubject);
    document.getElementById('res-pattern-bars').innerHTML = buildBars(r.byBucket);

    document.querySelectorAll('#review-filter-tabs .pill-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.rfilter === activeReviewFilter);
      if (tab.dataset.rfilter === 'all') tab.textContent = `All (${r.details.length})`;
      if (tab.dataset.rfilter === 'wrong') tab.textContent = `Wrong (${r.wrong})`;
      if (tab.dataset.rfilter === 'skipped') tab.textContent = `Skipped (${r.skipped})`;
      if (tab.dataset.rfilter === 'correct') tab.textContent = `Correct (${r.correct})`;
    });

    const filtered = r.details.filter((d) => activeReviewFilter === 'all' || d.status === activeReviewFilter);
    const letters = ['A', 'B', 'C', 'D'];
    const revList = document.getElementById('res-review-list');
    revList.innerHTML = filtered
      .map((d) => `
        <div class="rev-card ${d.status}">
          <div class="tag-row" style="margin-bottom:8px;">
            ${subjectBadgeHtml(d.subject)}
            <span class="tag tag-pattern">${escapeHtml(d.topic || d.pattern || 'MCQ')}</span>
            <span class="tag ${d.year ? 'tag-year' : 'tag-source'}">${escapeHtml(d.year ? `UPSC ${d.year}` : (d.source || 'CA'))}</span>
            <span class="tag" style="margin-left:auto;font-weight:700;text-transform:uppercase;">${d.status}</span>
          </div>
          <div class="q-stem" style="font-size:15.5px;margin-bottom:10px;">${escapeHtml(d.question)}</div>
          ${d.options.map((opt, oi) => {
            const cls = oi === d.answer ? 'is-correct' : oi === d.userAns && d.status === 'wrong' ? 'is-wrong' : '';
            const marker = oi === d.answer ? ' ✓ Correct' : oi === d.userAns && d.status === 'wrong' ? ' ✕ Your Answer' : '';
            return `<div class="rev-opt ${cls}"><strong>${letters[oi]}.</strong> ${escapeHtml(opt)}${marker}</div>`;
          }).join('')}
          <div class="rev-exp">
            <strong>Explanation:</strong> ${escapeHtml(d.explanation)}
            ${d.articleId ? `<div style="margin-top:6px;"><button class="link-btn" data-open-brief="${escapeHtml(d.articleId)}">Open matching Research Brief →</button></div>` : ''}
          </div>
        </div>`)
      .join('');

    revList.querySelectorAll('[data-open-brief]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBriefId = btn.dataset.openBrief;
        switchView('briefs');
      });
    });

    const reBtn = document.getElementById('btn-reattempt-wrong');
    const missQs = r.details.filter((d) => d.status !== 'correct');
    reBtn.disabled = missQs.length === 0;
    reBtn.textContent = missQs.length ? `Re-attempt ${missQs.length} Wrong & Skipped` : 'Perfect Score!';
    document.getElementById('btn-back-lobby').textContent = returnViewAfterExam === 'vault' ? 'Back to Vault' : 'Back to Mock Series';
  }

  // ==================== VIEW 5: REVISION VAULT ====================
  function renderVaultView() {
    updateHeaderBadges();
    const bmBriefs = getAllBriefs().filter((b) => state.bookmarks.includes(b.id));
    const weakQs = getAllMockQuestions().filter((q) => state.weakMcqIds.includes(q.id));
    const noteEntries = Object.entries(state.notes || {});

    document.getElementById('v-cnt-bm').textContent = bmBriefs.length;
    document.getElementById('v-cnt-weak').textContent = weakQs.length;
    document.getElementById('v-cnt-notes').textContent = noteEntries.length;

    document.querySelectorAll('.vault-tabs .pill-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.vtab === activeVaultTab);
    });

    const box = document.getElementById('vault-content');
    if (activeVaultTab === 'bookmarks') {
      if (!bmBriefs.length) {
        box.innerHTML = `<div class="card"><p class="muted-text">No bookmarked briefs yet. Open any research brief and click <strong>Bookmark</strong> to save it here.</p></div>`;
        return;
      }
      box.innerHTML = `<div class="wire-list">${bmBriefs.map((b) => `
        <div class="wire-card" style="${subjectStyleVars(b.subject)}">
          <div class="tag-row">${subjectBadgeHtml(b.subject)}<span class="tag">${escapeHtml(b.priority)}</span></div>
          <h3>${escapeHtml(b.title)}</h3>
          <p>${escapeHtml(b.whyInNews)}</p>
          <div class="wire-footer">
            <button class="btn btn-primary btn-sm" data-open-bm="${escapeHtml(b.id)}">Read Brief</button>
            <button class="btn btn-ghost btn-sm" data-rm-bm="${escapeHtml(b.id)}">Remove</button>
          </div>
        </div>`).join('')}</div>`;
      box.querySelectorAll('[data-open-bm]').forEach((btn) => {
        btn.onclick = () => { selectedBriefId = btn.dataset.openBm; switchView('briefs'); };
      });
      box.querySelectorAll('[data-rm-bm]').forEach((btn) => {
        btn.onclick = () => { state.bookmarks = state.bookmarks.filter((x) => x !== btn.dataset.rmBm); saveState(); renderVaultView(); };
      });
    } else if (activeVaultTab === 'weak') {
      if (!weakQs.length) {
        box.innerHTML = `<div class="card"><p class="muted-text">Zero missed CA MCQs right now! Wrong answers from daily mocks automatically appear here until mastered.</p></div>`;
        return;
      }
      box.innerHTML = `<div class="review-list">${weakQs.map((q) => `
        <div class="rev-card wrong">
          <div class="tag-row" style="margin-bottom:6px;">${subjectBadgeHtml(q.subject)}<span class="tag tag-source">${escapeHtml(q.source)}</span></div>
          <div class="q-stem" style="font-size:15px;margin-bottom:8px;">${escapeHtml(q.question)}</div>
          <div class="rev-exp"><strong>Answer:</strong> ${escapeHtml(q.options[q.answer])}<br/>${escapeHtml(q.explanation)}</div>
        </div>`).join('')}</div>`;
    } else {
      if (!noteEntries.length) {
        box.innerHTML = `<div class="card"><p class="muted-text">No personal notes yet. Use the personal revision note box below any brief.</p></div>`;
        return;
      }
      const allMap = new Map(getAllBriefs().map((b) => [b.id, b]));
      box.innerHTML = `<div class="wire-list">${noteEntries.map(([bid, text]) => {
        const b = allMap.get(bid);
        return `
          <div class="wire-card">
            <h3>${escapeHtml(b ? b.title : bid)}</h3>
            <p style="white-space:pre-line;color:var(--text);">${escapeHtml(text)}</p>
            <div class="wire-footer">
              <button class="btn btn-secondary btn-sm" data-open-nb="${escapeHtml(bid)}">Open Brief</button>
              <button class="btn btn-ghost btn-sm" data-del-note="${escapeHtml(bid)}">Delete Note</button>
            </div>
          </div>`;
      }).join('')}</div>`;
      box.querySelectorAll('[data-open-nb]').forEach((btn) => {
        btn.onclick = () => { selectedBriefId = btn.dataset.openNb; switchView('briefs'); };
      });
      box.querySelectorAll('[data-del-note]').forEach((btn) => {
        btn.onclick = () => { delete state.notes[btn.dataset.delNote]; saveState(); renderVaultView(); };
      });
    }
  }

  // ==================== VIEW 6: PROGRESS & SETTINGS ====================
  function renderProgressView() {
    updateHeaderBadges();
    const briefs = getAllBriefs();
    const doneCount = briefs.filter((b) => state.doneIds.includes(b.id)).length;
    const avgScore = state.attempts.length
      ? (state.attempts.reduce((s, a) => s + a.score, 0) / state.attempts.length).toFixed(1)
      : '—';
    const avgAcc = state.attempts.length
      ? Math.round(state.attempts.reduce((s, a) => s + a.accuracy, 0) / state.attempts.length) + '%'
      : '—';

    document.getElementById('overall-kpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Briefs Completed</div><div class="kpi-value">${doneCount}/${briefs.length}</div><div class="kpi-sub">Daily target: ${state.dailyGoal}</div></div>
      <div class="kpi-card"><div class="kpi-label">Mocks Attempted</div><div class="kpi-value" style="color:var(--primary);">${state.attempts.length}</div><div class="kpi-sub">Avg Score: ${avgScore}</div></div>
      <div class="kpi-card"><div class="kpi-label">Test Accuracy</div><div class="kpi-value" style="color:var(--emerald);">${avgAcc}</div><div class="kpi-sub">CA-only Prelims MCQs</div></div>
      <div class="kpi-card"><div class="kpi-label">Study Streak</div><div class="kpi-value" style="color:var(--accent);">${state.streak.count}d</div><div class="kpi-sub">Weak CA MCQs: ${state.weakMcqIds.length}</div></div>
    `;

    const chartBox = document.getElementById('score-trend-chart');
    if (!state.attempts.length) {
      chartBox.innerHTML = `<p class="muted-text">Complete at least one daily mock test to view your score trend graph.</p>`;
    } else {
      const pts = [...state.attempts].slice(0, 12).reverse();
      const w = 440, h = 190, pad = 28;
      const maxVal = Math.max(10, ...pts.map((p) => p.maxScore || 60));
      const stepX = pts.length > 1 ? (w - pad * 2) / (pts.length - 1) : 0;
      const coords = pts.map((p, i) => ({
        x: pts.length === 1 ? w / 2 : pad + i * stepX,
        y: h - pad - (Math.max(0, p.score) / maxVal) * (h - pad * 2),
        label: `#${i + 1}`,
        score: p.score
      }));
      const poly = coords.map((c) => `${c.x},${c.y}`).join(' ');
      chartBox.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" width="100%" height="190" role="img" aria-label="Test score trend chart">
          <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="var(--border-strong)" stroke-width="1"/>
          <line x1="${pad}" y1="${pad}" x2="${w - pad}" y2="${pad}" stroke="var(--border)" stroke-dasharray="4 4"/>
          ${pts.length > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${poly}" />` : ''}
          ${coords.map((c) => `
            <circle cx="${c.x}" cy="${c.y}" r="4.5" fill="var(--accent)" />
            <text x="${c.x}" y="${c.y - 9}" text-anchor="middle" font-size="10" fill="var(--text)" font-family="var(--font-mono)">${c.score.toFixed(0)}</text>
            <text x="${c.x}" y="${h - 10}" text-anchor="middle" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">${c.label}</text>
          `).join('')}
        </svg>`;
    }

    const subjMap = {};
    briefs.forEach((b) => {
      if (!subjMap[b.subject]) subjMap[b.subject] = { total: 0, done: 0 };
      subjMap[b.subject].total++;
      if (state.doneIds.includes(b.id)) subjMap[b.subject].done++;
    });
    document.getElementById('subject-coverage-bars').innerHTML = Object.entries(subjMap)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([subj, v]) => {
        const pct = v.total ? Math.round((v.done / v.total) * 100) : 0;
        const m = subjectMeta(subj);
        return `
          <div class="bar-row">
            <div class="bar-row-head"><span>${m.icon} <strong>${escapeHtml(subj)}</strong></span><span class="mono-meta">${v.done} / ${v.total} (${pct}%)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${m.color};"></div></div>
          </div>`;
      }).join('');

    const cfList = document.getElementById('custom-feed-list');
    if (!state.customFeeds.length) {
      cfList.innerHTML = `<li class="muted-text">Built-in feeds active: The Hindu (4 sections), PIB Official, Indian Express (2), Down To Earth.</li>`;
    } else {
      cfList.innerHTML = state.customFeeds
        .map((f, i) => `
          <li>
            <span><strong>${escapeHtml(f.source)}</strong> — <span class="mono-meta">${escapeHtml(f.url)}</span></span>
            <button class="btn btn-ghost btn-xs" data-rm-feed="${i}">Remove</button>
          </li>`).join('');
      cfList.querySelectorAll('[data-rm-feed]').forEach((btn) => {
        btn.onclick = () => { state.customFeeds.splice(Number(btn.dataset.rmFeed), 1); saveState(); renderProgressView(); };
      });
    }
    document.getElementById('setting-daily-goal').value = state.dailyGoal || 10;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ==================== EVENT BINDING ====================
  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('brand-home').addEventListener('click', () => switchView('briefs'));
    document.getElementById('btn-jump-mock').addEventListener('click', () => switchView('mocks'));
    document.getElementById('btn-jump-wire').addEventListener('click', () => switchView('wire'));

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    document.getElementById('btn-sync-live').addEventListener('click', syncLiveFeeds);
    document.getElementById('btn-wire-refresh').addEventListener('click', syncLiveFeeds);

    ['brief-search', 'filter-priority', 'filter-status'].forEach((id) => {
      document.getElementById(id).addEventListener('input', renderBriefsView);
      document.getElementById(id).addEventListener('change', renderBriefsView);
    });

    document.getElementById('btn-export-digest').addEventListener('click', () => {
      const md = getFilteredBriefs().map(briefToMarkdown).join('\n\n---\n\n');
      downloadFile(`civilsbrief-digest-${new Date().toISOString().slice(0, 10)}.md`, md, 'text/markdown');
      toast('Exported filtered digest as Markdown');
    });
    document.getElementById('btn-print-digest').addEventListener('click', () => window.print());

    ['wire-search', 'wire-source-filter', 'wire-subject-filter'].forEach((id) => {
      document.getElementById(id).addEventListener('input', renderWireView);
      document.getElementById(id).addEventListener('change', renderWireView);
    });

    document.getElementById('btn-add-top-wire').addEventListener('click', () => {
      [...getAllWire()].sort((a, b) => b.score - a.score).slice(0, 3).forEach((w) => promoteWireItem(w.id));
      toast('Auto-promoted top 3 high-yield wire items!');
    });

    // Analyzer modal
    const modal = document.getElementById('analyzer-modal');
    const closeModal = () => modal.classList.add('hidden');
    document.getElementById('btn-open-analyzer').addEventListener('click', () => modal.classList.remove('hidden'));
    document.getElementById('analyzer-close').addEventListener('click', closeModal);
    document.getElementById('analyzer-cancel').addEventListener('click', closeModal);
    document.getElementById('analyzer-backdrop').addEventListener('click', closeModal);

    document.getElementById('analyzer-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('az-title').value.trim();
      const source = document.getElementById('az-source').value;
      const url = document.getElementById('az-url').value.trim();
      const content = document.getElementById('az-content').value.trim();
      try {
        const res = await fetch('/api/synthesize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, source, url, content })
        });
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || 'Synthesis failed');
        data.brief.subject = normSubject(data.brief.subject);
        state.customBriefs.unshift(data.brief);
        selectedBriefId = data.brief.id;
        saveState();
        closeModal();
        e.target.reset();
        toast('Custom article synthesized with Static Explainer ✓');
        switchView('briefs');
      } catch (err) {
        toast(err.message || 'Could not synthesize article');
      }
    });

    // Mock series controls
    document.getElementById('btn-generate-mixed-mock').addEventListener('click', generateFreshMixed30Mock);
    document.getElementById('btn-exam-pause').addEventListener('click', () => {
      if (!exam) return;
      exam.paused = !exam.paused;
      document.getElementById('btn-exam-pause').textContent = exam.paused ? 'Resume' : 'Pause';
    });
    document.getElementById('btn-exam-submit').addEventListener('click', () => {
      if (confirm('Submit test and evaluate score now?')) submitExam();
    });
    document.getElementById('btn-palette-submit').addEventListener('click', () => {
      if (confirm('Finish & evaluate this test?')) submitExam();
    });
    document.getElementById('btn-exam-exit').addEventListener('click', () => {
      if (confirm('Exit current test? Unsubmitted answers will not be saved.')) {
        clearInterval(timerHandle);
        exam = null;
        lastResult = null;
        switchView(returnViewAfterExam);
      }
    });
    document.getElementById('btn-q-mark').addEventListener('click', () => {
      if (!exam) return;
      exam.marked[exam.currentIdx] = !exam.marked[exam.currentIdx];
      renderExamQuestion();
    });
    document.getElementById('btn-q-clear').addEventListener('click', () => {
      if (!exam) return;
      delete exam.answers[exam.currentIdx];
      renderExamQuestion();
    });
    document.getElementById('btn-q-prev').addEventListener('click', () => {
      if (exam && exam.currentIdx > 0) { exam.currentIdx--; renderExamQuestion(); }
    });
    document.getElementById('btn-q-next').addEventListener('click', () => {
      if (!exam) return;
      if (exam.currentIdx < exam.questions.length - 1) { exam.currentIdx++; renderExamQuestion(); }
      else if (confirm('Reached last question. Submit & evaluate now?')) submitExam();
    });
    document.querySelectorAll('#review-filter-tabs .pill-tab').forEach((tab) => {
      tab.addEventListener('click', () => { activeReviewFilter = tab.dataset.rfilter; renderResultView(); });
    });
    document.getElementById('btn-back-lobby').addEventListener('click', () => {
      lastResult = null;
      switchView(returnViewAfterExam);
    });
    document.getElementById('btn-reattempt-wrong').addEventListener('click', () => {
      if (!lastResult) return;
      const miss = lastResult.details.filter((d) => d.status !== 'correct');
      if (miss.length) startCustomMock(miss, `Re-attempt Missed (${miss.length})`, 'Targeted Drill', returnViewAfterExam);
    });

    // Vault tabs
    document.querySelectorAll('.vault-tabs .pill-tab').forEach((tab) => {
      tab.addEventListener('click', () => { activeVaultTab = tab.dataset.vtab; renderVaultView(); });
    });
    document.getElementById('btn-practice-weak-mcqs').addEventListener('click', () => {
      const weakQs = getAllMockQuestions().filter((q) => state.weakMcqIds.includes(q.id));
      if (!weakQs.length) return toast('No weak MCQs yet! Attempt a daily mock first.');
      startCustomMock(weakQs, `Weak Area Drill (${weakQs.length} Qs)`, 'Missed CA MCQs', 'vault');
    });
    document.getElementById('btn-export-all-vault').addEventListener('click', () => {
      const bm = getAllBriefs().filter((b) => state.bookmarks.includes(b.id));
      const md = bm.length ? bm.map(briefToMarkdown).join('\n\n---\n\n') : '# Revision Vault\nNo bookmarked briefs yet.';
      downloadFile('civilsbrief-revision-vault.md', md, 'text/markdown');
      toast('Exported Revision Vault Markdown');
    });

    // Settings
    document.getElementById('custom-feed-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const source = document.getElementById('cf-name').value.trim();
      const url = document.getElementById('cf-url').value.trim();
      if (!source || !url) return;
      state.customFeeds.push({ source, category: 'Custom', url });
      saveState();
      e.target.reset();
      toast(`Added custom feed: ${source}`);
      renderProgressView();
    });
    document.getElementById('setting-daily-goal').addEventListener('change', (e) => {
      state.dailyGoal = Math.max(3, Math.min(30, Number(e.target.value) || 10));
      saveState();
      toast(`Daily goal updated to ${state.dailyGoal} briefs`);
      renderProgressView();
    });
    document.getElementById('btn-export-json').addEventListener('click', () => {
      downloadFile('civilsbrief-backup.json', JSON.stringify(state, null, 2), 'application/json');
      toast('Exported progress backup JSON');
    });
    document.getElementById('btn-reset-data').addEventListener('click', () => {
      if (confirm('Reset all local study progress, bookmarks, notes, and mock history?')) {
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
      }
    });

    // Keyboard shortcuts during timed test
    document.addEventListener('keydown', (e) => {
      if (!exam || currentView !== 'mocks') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const key = e.key.toLowerCase();
      if (['1', '2', '3', '4'].includes(key)) { exam.answers[exam.currentIdx] = Number(key) - 1; renderExamQuestion(); }
      else if (['a', 'b', 'c', 'd'].includes(key)) { exam.answers[exam.currentIdx] = key.charCodeAt(0) - 97; renderExamQuestion(); }
      else if (key === 'n' && exam.currentIdx < exam.questions.length - 1) { exam.currentIdx++; renderExamQuestion(); }
      else if (key === 'p' && exam.currentIdx > 0) { exam.currentIdx--; renderExamQuestion(); }
      else if (key === 'm') { exam.marked[exam.currentIdx] = !exam.marked[exam.currentIdx]; renderExamQuestion(); }
      else if (key === 'c') { delete exam.answers[exam.currentIdx]; renderExamQuestion(); }
    });
  }

  // INIT
  applyTheme();
  updateStreak();
  bindEvents();
  renderBriefsView();
})();
