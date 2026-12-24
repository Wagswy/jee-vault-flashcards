// JEE Vault v3 — Uncluttered Home + Lazy-Loaded Study Engine (KaTeX + mhchem + Swipe)
(function () {
  'use strict';

  const STORAGE = {
    PROGRESS: 'jee_vault_v3_progress',     // { cardId: 'know' | 'revise' }
    BOOKMARKS: 'jee_vault_v3_bookmarks',   // [cardId, ...]
    CUSTOM: 'jee_vault_v3_custom_cards',   // { chapterId: [card, ...] }
    LAST: 'jee_vault_v3_last_session',     // { chapterId, cardIndex, cardId }
    THEME: 'jee_vault_v3_theme'            // 'dark' | 'light'
  };

  const CARD_TYPES = [
    { key: 'all', label: 'All' },
    { key: 'formula', label: 'Formula' },
    { key: 'concept', label: 'Concept' },
    { key: 'problem', label: 'Problem / PYQ' },
    { key: 'trap', label: 'Exception / Trap' },
    { key: 'reaction', label: 'Reaction' },
    { key: 'diagram', label: 'Diagram' }
  ];

  // Obsidian & Champagne Gold subject accents (zero neon blue/green)
  const SUBJECT_THEME = {
    Physics: {
      accent: '#e09f3e',
      bar: 'bg-gradient-to-r from-[#c87d28] to-[#eab963]',
      pill: 'bg-[#e09f3e]/15 text-[#b87a1c] dark:text-[#eab963] border border-[#e09f3e]/35',
      ring: 'ring-2 ring-[#e09f3e]/70 border-[#e09f3e]/70 shadow-md',
      dot: 'bg-[#e09f3e]',
      hoverBorder: 'hover:border-[#e09f3e]/55 hover:shadow-md',
      hoverTitle: 'group-hover:text-[#c87d28] dark:group-hover:text-[#eab963]',
      icon: 'atom'
    },
    Chemistry: {
      accent: '#d86375',
      bar: 'bg-gradient-to-r from-[#b8475a] to-[#e48695]',
      pill: 'bg-[#d86375]/15 text-[#b33d51] dark:text-[#ec8b9a] border border-[#d86375]/35',
      ring: 'ring-2 ring-[#d86375]/70 border-[#d86375]/70 shadow-md',
      dot: 'bg-[#d86375]',
      hoverBorder: 'hover:border-[#d86375]/55 hover:shadow-md',
      hoverTitle: 'group-hover:text-[#b33d51] dark:group-hover:text-[#ec8b9a]',
      icon: 'flask-conical'
    },
    Mathematics: {
      accent: '#9b82f3',
      bar: 'bg-gradient-to-r from-[#7a5ee0] to-[#b8a4fb]',
      pill: 'bg-[#9b82f3]/15 text-[#6648cc] dark:text-[#c2b0ff] border border-[#9b82f3]/35',
      ring: 'ring-2 ring-[#9b82f3]/70 border-[#9b82f3]/70 shadow-md',
      dot: 'bg-[#9b82f3]',
      hoverBorder: 'hover:border-[#9b82f3]/55 hover:shadow-md',
      hoverTitle: 'group-hover:text-[#6648cc] dark:group-hover:text-[#c2b0ff]',
      icon: 'sigma'
    }
  };

  // ==================== SAFE STORAGE ====================
  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      pulseSaved();
    } catch (e) {
      // Ignore sandbox storage restrictions
    }
  }

  // Migrate v2 progress if present
  function loadInitialProgress() {
    const v3 = safeGet(STORAGE.PROGRESS, null);
    if (v3 && typeof v3 === 'object') return v3;
    const v2 = safeGet('jee_vault_v2_progress', null);
    if (v2 && typeof v2 === 'object') {
      const migrated = {};
      Object.keys(v2).forEach((k) => {
        migrated[k] = v2[k] === 'mastered' ? 'know' : 'revise';
      });
      safeSet(STORAGE.PROGRESS, migrated);
      return migrated;
    }
    return {};
  }

  let saveTimer = null;
  function pulseSaved() {
    const dot = document.getElementById('save-dot');
    const txt = document.getElementById('save-text');
    if (txt) txt.textContent = 'Saved';
    if (dot) {
      dot.classList.add('scale-125');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => dot.classList.remove('scale-125'), 700);
    }
  }

  // ==================== CHAPTER LAZY LOADER ====================
  const chapterCache = {};
  const pendingResolvers = {};

  window.JEE_REGISTER_CHAPTER = function (chapterObj) {
    if (!chapterObj || !chapterObj.id) return;
    chapterCache[chapterObj.id] = chapterObj;
    if (pendingResolvers[chapterObj.id]) {
      pendingResolvers[chapterObj.id].forEach((fn) => fn(chapterObj));
      delete pendingResolvers[chapterObj.id];
    }
  };

  function loadChapterData(chapterId) {
    if (chapterCache[chapterId]) {
      return Promise.resolve(chapterCache[chapterId]);
    }
    return new Promise((resolve, reject) => {
      if (!pendingResolvers[chapterId]) pendingResolvers[chapterId] = [];
      pendingResolvers[chapterId].push(resolve);

      const scriptId = 'jee-ch-script-' + chapterId;
      if (document.getElementById(scriptId)) return;

      const s = document.createElement('script');
      s.id = scriptId;
      s.src = `data/chapters/${chapterId}.js`;
      s.async = true;
      s.onerror = () => {
        // Fallback to legacy subject bundle on GitHub Pages for chapters not yet individually uploaded
        const subjFile = chapterId.startsWith('phy-') ? 'data/physics.js'
          : chapterId.startsWith('chem-') ? 'data/chemistry.js'
          : 'data/maths.js';
        const subjVar = chapterId.startsWith('phy-') ? 'PHYSICS_DATA'
          : chapterId.startsWith('chem-') ? 'CHEMISTRY_DATA'
          : 'MATHS_DATA';
        const resolveFromLegacy = () => {
          const list = window[subjVar] || [];
          const found = list.find((c) => c.id === chapterId);
          if (found) {
            window.JEE_REGISTER_CHAPTER(found);
          } else {
            delete pendingResolvers[chapterId];
            reject(new Error('Failed to load chapter ' + chapterId));
          }
        };
        if (window[subjVar]) {
          resolveFromLegacy();
          return;
        }
        const legId = 'jee-legacy-' + subjVar;
        let leg = document.getElementById(legId);
        if (leg) {
          leg.addEventListener('load', resolveFromLegacy, { once: true });
          return;
        }
        leg = document.createElement('script');
        leg.id = legId;
        leg.src = subjFile;
        leg.async = true;
        leg.onload = resolveFromLegacy;
        leg.onerror = () => {
          delete pendingResolvers[chapterId];
          reject(new Error('Failed to load chapter ' + chapterId));
        };
        document.body.appendChild(leg);
      };
      document.body.appendChild(s);
    });
  }

  // ==================== RICH MATH & SCIENCE RENDERER ====================
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const SUP_MAP = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
    '⁺': '+', '⁻': '−', '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n', 'ⁱ': 'i',
    'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ᶠ': 'f', 'ᵍ': 'g', 'ʰ': 'h', 'ʲ': 'j', 'ᵏ': 'k',
    'ˡ': 'l', 'ᵐ': 'm', 'ᵒ': 'o', 'ᵖ': 'p', 'ʳ': 'r', 'ˢ': 's', 'ᵗ': 't', 'ᵘ': 'u', 'ᵛ': 'v', 'ʷ': 'w',
    'ˣ': 'x', 'ʸ': 'y', 'ᶻ': 'z'
  };
  const SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '⁸': '8', '₉': '9',
    '₊': '+', '₋': '−', '₌': '=', '₍': '(', '₎': ')',
    'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₚ': 'p', 'ₛ': 's', 'ₜ': 't'
  };
  const SUP_RE = new RegExp('[' + Object.keys(SUP_MAP).join('') + ']+', 'g');
  const SUB_RE = new RegExp('[' + Object.keys(SUB_MAP).join('') + ']+', 'g');

  function formatNonLatexSegment(seg) {
    let s = escapeHtml(seg);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    s = s.replace(/&lt;-&gt;/g, '⇌').replace(/-&gt;/g, '→').replace(/=&gt;/g, '⇒');
    s = s.replace(SUP_RE, (m) => '<sup class="sci-sup">' + m.split('').map((c) => SUP_MAP[c] || c).join('') + '</sup>');
    s = s.replace(SUB_RE, (m) => '<sub class="sci-sub">' + m.split('').map((c) => SUB_MAP[c] || c).join('') + '</sub>');
    s = s.replace(/([A-Za-z0-9)\]\u03b1-\u03c9\u0391-\u03a9\u0394])_([A-Za-z0-9]+)/g, '$1<sub class="sci-sub">$2</sub>');
    s = s.replace(/\n/g, '<br />');
    return s;
  }

  function renderRichContent(el, rawText) {
    if (!el) return;
    const text = String(rawText || '');
    const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    const hasKatex = Boolean(window.katex && typeof window.katex.renderToString === 'function');

    const html = parts.map((part) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const tex = part.slice(2, -2).trim();
        if (hasKatex) {
          try {
            return '<div class="katex-display">' + window.katex.renderToString(tex, { displayMode: true, throwOnError: false, strict: false }) + '</div>';
          } catch (e) { /* fall through */ }
        }
        return escapeHtml(part);
      }
      if (part.startsWith('$') && part.endsWith('$')) {
        const tex = part.slice(1, -1).trim();
        if (hasKatex) {
          try {
            return window.katex.renderToString(tex, { displayMode: false, throwOnError: false, strict: false });
          } catch (e) { /* fall through */ }
        }
        return escapeHtml(part);
      }
      return formatNonLatexSegment(part);
    }).join('');

    el.innerHTML = html;
  }

  // ==================== APP STATE ====================
  const manifest = window.JEE_MANIFEST || { books: [], chapters: [] };

  const state = {
    view: 'home', // 'home' | 'study' | 'books' | 'analytics'
    homeSubject: 'All', // 'All' | 'Physics' | 'Chemistry' | 'Mathematics'
    homeSearch: '',
    homeClass: 'All',
    homeStatus: 'All',
    homePriority: 'All',
    homeSort: 'syllabus',
    openSections: null,

    progress: loadInitialProgress(),
    bookmarks: new Set(safeGet(STORAGE.BOOKMARKS, [])),
    customCards: safeGet(STORAGE.CUSTOM, {}),
    lastSession: safeGet(STORAGE.LAST, null),

    // Active study session
    activeChapterId: null,
    activeChapter: null,
    activeCards: [],
    filteredCards: [],
    currentIndex: 0,
    isFlipped: false,
    reviseOnly: false,
    cramMode: false,
    typeFilter: 'all',

    chartInstance: null
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function showToast(msg) {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const d = document.createElement('div');
    d.className = 'toast-animate px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-lg';
    d.textContent = msg;
    c.appendChild(d);
    setTimeout(() => {
      d.style.opacity = '0';
      d.style.transition = 'opacity 0.2s ease';
      setTimeout(() => d.remove(), 220);
    }, 1800);
  }

  // ==================== STATS HELPERS ====================
  function getChapterCardCount(ch) {
    const custom = Array.isArray(state.customCards[ch.id]) ? state.customCards[ch.id].length : 0;
    return (ch.cardCount || 0) + custom;
  }

  function getChapterProgressCounts(chapterId) {
    const prefix = chapterId + '-';
    let know = 0;
    let revise = 0;
    Object.keys(state.progress).forEach((cardId) => {
      if (cardId.startsWith(prefix)) {
        if (state.progress[cardId] === 'know') know++;
        else if (state.progress[cardId] === 'revise') revise++;
      }
    });
    return { know, revise };
  }

  function getGlobalReviseCount() {
    return Object.values(state.progress).filter((v) => v === 'revise').length;
  }

  // ==================== THEME ====================
  function applyTheme(mode) {
    const isDark = mode === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    refreshIcons();
    if (state.view === 'analytics') renderAnalytics();
  }

  function initTheme() {
    const saved = safeGet(STORAGE.THEME, null);
    applyTheme(saved === 'light' ? 'light' : 'dark');
  }

  // ==================== VIEW SWITCHING ====================
  function showView(name) {
    state.view = name;
    document.querySelectorAll('.app-view').forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== `view-${name}`);
    });
    const navMap = [
      { id: 'nav-home-btn', active: name === 'home' || name === 'study' },
      { id: 'nav-books-btn', active: name === 'books' },
      { id: 'nav-analytics-btn', active: name === 'analytics' }
    ];
    navMap.forEach((item) => {
      const btn = document.getElementById(item.id);
      if (!btn) return;
      btn.className = item.active
        ? 'nav-pill nav-pill-active shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all'
        : 'nav-pill shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all';
    });
    if (name === 'home') renderHome();
    else if (name === 'books') renderBooks();
    else if (name === 'analytics') renderAnalytics();
    refreshIcons();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== HOME SCREEN ====================
  function hasActiveHomeFilters() {
    return Boolean(
      state.homeSearch.trim() ||
      state.homeSubject !== 'All' ||
      state.homeClass !== 'All' ||
      state.homeStatus !== 'All' ||
      state.homePriority !== 'All' ||
      state.homeSort !== 'syllabus'
    );
  }

  function ensureOpenSectionsInitialized() {
    if (state.openSections instanceof Set) return;
    state.openSections = new Set();
    manifest.chapters.forEach((ch) => {
      if (ch.upgraded) {
        state.openSections.add(`${ch.subject}::${ch.section || 'General'}`);
      }
    });
  }

  function renderHome() {
    ensureOpenSectionsInitialized();

    // 0. Overall Mastery Dashboard Strip
    const totalAllCards = manifest.chapters.reduce((acc, c) => acc + getChapterCardCount(c), 0);
    const totalUpgraded = manifest.chapters.filter((c) => c.upgraded).length;
    const totalKnown = Object.values(state.progress).filter((v) => v === 'know').length;
    const totalReviseGlobal = getGlobalReviseCount();
    const totalBookmarked = state.bookmarks.size;
    const globalPct = totalAllCards > 0 ? Math.min(100, Math.round((totalKnown / totalAllCards) * 100)) : 0;

    const elKnown = document.getElementById('home-stat-known');
    const elTotal = document.getElementById('home-stat-total');
    const elRev = document.getElementById('home-stat-revise');
    const elBm = document.getElementById('home-stat-bookmarked');
    const elPct = document.getElementById('home-stat-percent');
    const elBar = document.getElementById('home-stat-bar');
    const elUpgradedPill = document.getElementById('home-upgraded-pill');
    if (elKnown) elKnown.textContent = String(totalKnown);
    if (elTotal) elTotal.textContent = `/ ${totalAllCards}`;
    if (elRev) elRev.textContent = String(totalReviseGlobal);
    if (elBm) elBm.textContent = String(totalBookmarked);
    if (elPct) elPct.textContent = `${globalPct}%`;
    if (elBar) elBar.style.width = `${globalPct}%`;
    if (elUpgradedPill) elUpgradedPill.textContent = `${totalUpgraded} Upgraded 2027`;

    // 1. Continue Where You Left Off Card
    const defaultCh = manifest.chapters.find((c) => c.id === 'phy-19') || manifest.chapters[0];
    const lastId = state.lastSession && state.lastSession.chapterId ? state.lastSession.chapterId : (defaultCh ? defaultCh.id : null);
    const contCh = manifest.chapters.find((c) => c.id === lastId) || defaultCh;

    if (contCh) {
      const st = SUBJECT_THEME[contCh.subject] || SUBJECT_THEME.Physics;
      const total = getChapterCardCount(contCh);
      const counts = getChapterProgressCounts(contCh.id);
      const pct = total > 0 ? Math.min(100, Math.round((counts.know / total) * 100)) : 0;

      const pill = document.getElementById('continue-subj-pill');
      pill.textContent = contCh.subject;
      pill.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold ' + st.pill;

      document.getElementById('continue-title').textContent = contCh.name;
      const bar = document.getElementById('continue-bar');
      bar.className = 'h-full rounded-full transition-all duration-300 ' + st.bar;
      bar.style.width = `${pct}%`;
      document.getElementById('continue-meta').textContent = `${counts.know} / ${total} known · ${pct}%`;
      document.getElementById('continue-open-btn').dataset.chapterId = contCh.id;
    }

    const reviseBtn = document.getElementById('home-revise-deck-btn');
    if (reviseBtn) {
      if (totalReviseGlobal > 0) {
        reviseBtn.classList.remove('hidden');
        reviseBtn.classList.add('inline-flex');
        document.getElementById('home-revise-count').textContent = `Revise (${totalReviseGlobal})`;
      } else {
        reviseBtn.classList.add('hidden');
        reviseBtn.classList.remove('inline-flex');
      }
    }

    // 2. Subject Cards
    const subjects = ['Physics', 'Chemistry', 'Mathematics'];
    const subjGrid = document.getElementById('home-subjects-grid');
    subjGrid.innerHTML = subjects.map((subj) => {
      const chs = manifest.chapters.filter((c) => c.subject === subj);
      const upgCount = chs.filter((c) => c.upgraded).length;
      const totalCards = chs.reduce((acc, c) => acc + getChapterCardCount(c), 0);
      const knownCards = chs.reduce((acc, c) => acc + getChapterProgressCounts(c.id).know, 0);
      const pct = totalCards > 0 ? Math.min(100, Math.round((knownCards / totalCards) * 100)) : 0;
      const st = SUBJECT_THEME[subj];
      const active = state.homeSubject === subj;
      const shortName = subj === 'Mathematics' ? 'Maths' : subj;

      return `
        <button type="button" data-pick-subject="${subj}" class="vault-card-hover text-left rounded-2xl vault-surface overflow-hidden ${active ? st.ring : st.hoverBorder} flex flex-col">
          <div class="h-1.5 w-full ${st.bar}"></div>
          <div class="p-3.5 sm:p-5 space-y-2.5 sm:space-y-3 w-full">
            <div class="flex items-center justify-between gap-1">
              <span class="w-8 h-8 rounded-xl ${st.dot} text-[#120f0a] flex items-center justify-center shadow-xs">
                <i data-lucide="${st.icon}" class="w-4 h-4"></i>
              </span>
              <span class="text-[11px] font-mono font-bold vault-text-secondary">${pct}%</span>
            </div>
            <div>
              <div class="text-sm sm:text-base font-extrabold vault-text-primary truncate">
                <span class="sm:hidden">${shortName}</span>
                <span class="hidden sm:inline">${subj}</span>
              </div>
              <div class="text-[11px] font-medium vault-text-muted mt-0.5">${chs.length} ch · ${totalCards} cards${upgCount ? ` · <span class="vault-gold-text font-semibold">${upgCount} ★</span>` : ''}</div>
            </div>
            <div class="w-full h-1.5 rounded-full vault-track overflow-hidden">
              <div class="h-full rounded-full ${st.bar}" style="width: ${pct}%;"></div>
            </div>
          </div>
        </button>
      `;
    }).join('');

    const quickUpg = document.getElementById('quick-upgraded-btn');
    if (quickUpg) quickUpg.classList.toggle('vault-chip-active', state.homeStatus === 'upgraded');
    const resetBtn = document.getElementById('home-reset-filters-btn');
    if (resetBtn) {
      const activeFilters = hasActiveHomeFilters();
      resetBtn.classList.toggle('hidden', !activeFilters);
      resetBtn.classList.toggle('inline-flex', activeFilters);
    }

    // 3. Filter & Sort Chapters
    const q = state.homeSearch.trim().toLowerCase();
    let list = manifest.chapters.filter((ch) => {
      if (state.homeSubject !== 'All' && ch.subject !== state.homeSubject) return false;
      if (state.homeClass !== 'All' && String(ch.class) !== state.homeClass) return false;
      if (state.homePriority === 'High' && ch.priority !== 'High') return false;
      if (q && !`${ch.name} ${ch.subject} ${ch.section} class ${ch.class}`.toLowerCase().includes(q)) return false;

      if (state.homeStatus !== 'All') {
        const counts = getChapterProgressCounts(ch.id);
        if (state.homeStatus === 'upgraded' && !ch.upgraded) return false;
        if (state.homeStatus === 'in-progress' && !(counts.know > 0 || counts.revise > 0)) return false;
        if (state.homeStatus === 'not-started' && (counts.know > 0 || counts.revise > 0)) return false;
        if (state.homeStatus === 'revise' && counts.revise === 0) return false;
      }
      return true;
    });

    if (state.homeSort === 'weightage') {
      list = list.slice().sort((a, b) => (b.weightage || 0) - (a.weightage || 0));
    } else if (state.homeSort === 'cards') {
      list = list.slice().sort((a, b) => getChapterCardCount(b) - getChapterCardCount(a));
    } else if (state.homeSort === 'mastery') {
      list = list.slice().sort((a, b) => {
        const pa = getChapterProgressCounts(a.id).know / Math.max(1, getChapterCardCount(a));
        const pb = getChapterProgressCounts(b.id).know / Math.max(1, getChapterCardCount(b));
        return pa - pb;
      });
    }

    document.getElementById('home-chapters-heading').textContent =
      state.homeSubject === 'All' ? 'Chapters by Section' : `${state.homeSubject} · Chapters by Section`;
    document.getElementById('home-chapters-count').textContent = `${list.length} chapter${list.length === 1 ? '' : 's'}`;

    const container = document.getElementById('home-chapters-grid');
    if (list.length === 0) {
      container.innerHTML = `
        <div class="vault-surface rounded-2xl p-10 text-center space-y-2">
          <p class="text-sm font-bold vault-text-primary">No chapters match your current filters</p>
          <p class="text-xs vault-text-muted">Try clearing search or resetting filters above.</p>
        </div>`;
      refreshIcons();
      return;
    }

    // Group chapters into collapsible Subject :: Section dropdowns
    const groupsMap = new Map();
    list.forEach((ch) => {
      const key = `${ch.subject}::${ch.section || 'General'}`;
      if (!groupsMap.has(key)) {
        groupsMap.set(key, { key, subject: ch.subject, section: ch.section || 'General', chapters: [] });
      }
      groupsMap.get(key).chapters.push(ch);
    });

    const groups = Array.from(groupsMap.values());
    const forceExpand = Boolean(q || state.homeClass !== 'All' || state.homeStatus !== 'All' || state.homePriority !== 'All');

    const toggleAllBtn = document.getElementById('toggle-all-dropdowns-btn');
    const allOpen = groups.every((g) => forceExpand || state.openSections.has(g.key));
    if (toggleAllBtn) toggleAllBtn.textContent = allOpen ? 'Collapse All' : 'Expand All';

    container.innerHTML = groups.map((g) => {
      const st = SUBJECT_THEME[g.subject] || SUBJECT_THEME.Physics;
      const isOpen = forceExpand || state.openSections.has(g.key);
      const secCards = g.chapters.reduce((acc, c) => acc + getChapterCardCount(c), 0);
      const secKnown = g.chapters.reduce((acc, c) => acc + getChapterProgressCounts(c.id).know, 0);
      const secUpg = g.chapters.filter((c) => c.upgraded).length;
      const secPct = secCards > 0 ? Math.min(100, Math.round((secKnown / secCards) * 100)) : 0;

      const cardsHtml = isOpen ? `
        <div class="section-dropdown-body">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${g.chapters.map((ch) => {
              const total = getChapterCardCount(ch);
              const counts = getChapterProgressCounts(ch.id);
              const pct = total > 0 ? Math.min(100, Math.round((counts.know / total) * 100)) : 0;
              return `
                <button type="button" data-open-chapter="${escapeHtml(ch.id)}" class="vault-card-hover text-left rounded-xl vault-surface ${st.hoverBorder} p-4 flex flex-col justify-between gap-3 group">
                  <div class="flex items-start justify-between gap-2.5">
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span class="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded vault-subtle-pill">Cl ${escapeHtml(ch.class)}</span>
                        ${ch.upgraded ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded vault-gold-chip">★ 2027</span>' : ''}
                        ${ch.weightage >= 3.5 ? `<span class="text-[10px] font-mono vault-text-muted">${ch.weightage}%</span>` : ''}
                      </div>
                      <h3 class="text-sm font-bold vault-text-primary leading-snug ${st.hoverTitle} transition-colors">${escapeHtml(ch.name)}</h3>
                    </div>
                    <span class="shrink-0 px-2.5 py-1 rounded-lg ${st.pill} text-[11px] font-mono font-bold">${total}</span>
                  </div>

                  <div class="space-y-1.5">
                    <div class="flex items-center justify-between text-[11px] font-semibold">
                      <span class="vault-text-muted">${counts.know} / ${total} known</span>
                      ${counts.revise > 0
                        ? `<span class="text-[#e09f3e]">${counts.revise} review</span>`
                        : `<span class="font-mono vault-text-muted">${pct}%</span>`
                      }
                    </div>
                    <div class="w-full h-1.5 rounded-full vault-track overflow-hidden">
                      <div class="h-full rounded-full ${st.bar} transition-all" style="width: ${pct}%;"></div>
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      return `
        <div class="section-dropdown ${isOpen ? 'is-open' : ''}">
          <button type="button" class="section-dropdown-trigger" data-toggle-section="${escapeHtml(g.key)}" aria-expanded="${isOpen ? 'true' : 'false'}">
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full ${st.dot} shrink-0"></span>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-sm sm:text-base font-extrabold vault-text-primary truncate">${escapeHtml(g.section)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${st.pill}">${escapeHtml(g.subject)}</span>
                  ${secUpg > 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold vault-gold-chip">${secUpg} Upgraded</span>` : ''}
                </div>
                <div class="text-[11px] font-medium vault-text-muted mt-0.5">${g.chapters.length} chapter${g.chapters.length === 1 ? '' : 's'} · ${secCards} cards</div>
              </div>
            </div>

            <div class="flex items-center gap-3 shrink-0">
              <div class="hidden sm:flex items-center gap-2 w-28">
                <div class="flex-1 h-1.5 rounded-full vault-track overflow-hidden">
                  <div class="h-full rounded-full ${st.bar}" style="width: ${secPct}%;"></div>
                </div>
                <span class="text-[11px] font-mono font-semibold vault-text-muted w-8 text-right">${secPct}%</span>
              </div>
              <i data-lucide="chevron-down" class="section-chevron w-4 h-4 vault-text-muted"></i>
            </div>
          </button>
          ${cardsHtml}
        </div>
      `;
    }).join('');

    refreshIcons();
  }

  // ==================== STUDY SCREEN ====================
  async function openChapter(chapterId, options = {}) {
    state.activeChapterId = chapterId;
    state.reviseOnly = Boolean(options.reviseOnly);
    state.cramMode = false;
    state.typeFilter = 'all';
    state.isFlipped = Boolean(options.startFlipped);

    showView('study');

    const loadingEl = document.getElementById('study-loading');
    const stageEl = document.getElementById('study-card-stage');
    const cramEl = document.getElementById('study-cram-list');
    const emptyEl = document.getElementById('study-empty-state');

    loadingEl.classList.remove('hidden');
    stageEl.classList.add('hidden');
    cramEl.classList.add('hidden');
    emptyEl.classList.add('hidden');

    try {
      const ch = await loadChapterData(chapterId);
      state.activeChapter = ch;
      const custom = Array.isArray(state.customCards[chapterId]) ? state.customCards[chapterId] : [];
      state.activeCards = [...custom, ...(ch.cards || [])];

      filterStudyDeck(false);

      // Resume last card index if reopening the same chapter
      if (typeof options.cardIndex === 'number' && options.cardIndex < state.filteredCards.length) {
        state.currentIndex = options.cardIndex;
      } else if (state.lastSession && state.lastSession.chapterId === chapterId && !options.reviseOnly) {
        const idx = state.filteredCards.findIndex((c) => c.id === state.lastSession.cardId);
        state.currentIndex = idx >= 0 ? idx : 0;
      } else {
        state.currentIndex = 0;
      }

      loadingEl.classList.add('hidden');
      saveLastSession();
      renderStudyScreen();
    } catch (err) {
      loadingEl.classList.add('hidden');
      showToast('Could not load chapter data.');
      showView('home');
    }
  }

  function saveLastSession() {
    if (!state.activeChapterId) return;
    const card = state.filteredCards[state.currentIndex];
    state.lastSession = {
      chapterId: state.activeChapterId,
      cardIndex: state.currentIndex,
      cardId: card ? card.id : null
    };
    safeSet(STORAGE.LAST, state.lastSession);
  }

  function filterStudyDeck(resetIndex) {
    state.filteredCards = state.activeCards.filter((card) => {
      if (state.reviseOnly && state.progress[card.id] !== 'revise') return false;
      if (state.typeFilter !== 'all' && (card.type || 'concept') !== state.typeFilter) return false;
      return true;
    });
    if (resetIndex) {
      state.currentIndex = 0;
      state.isFlipped = false;
    } else if (state.currentIndex >= state.filteredCards.length) {
      state.currentIndex = Math.max(0, state.filteredCards.length - 1);
    }
  }

  function renderStudyTypePills() {
    const container = document.getElementById('study-type-filters');
    if (!container) return;

    const counts = { all: state.activeCards.length };
    state.activeCards.forEach((c) => {
      const t = c.type || 'concept';
      counts[t] = (counts[t] || 0) + 1;
    });

    container.innerHTML = CARD_TYPES.filter((t) => t.key === 'all' || (counts[t.key] || 0) > 0).map((t) => {
      const active = state.typeFilter === t.key;
      return `
        <button type="button" data-type-filter="${t.key}" class="shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
          active
            ? 'bg-amber-600 text-white border-amber-600 shadow-sm shadow-amber-500/25'
            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 hover:text-amber-600 dark:hover:text-amber-400'
        }">
          <span>${t.label}</span>
          <span class="text-[11px] ${active ? 'text-amber-100' : 'text-slate-400 dark:text-slate-500'}">${counts[t.key] || 0}</span>
        </button>
      `;
    }).join('');
  }

  function renderStudyScreen() {
    const ch = state.activeChapter;
    if (!ch) return;

    const st = SUBJECT_THEME[ch.subject] || SUBJECT_THEME.Physics;
    document.getElementById('study-chapter-title').textContent = ch.name;

    const reviseCount = state.activeCards.filter((c) => state.progress[c.id] === 'revise').length;
    const revBtn = document.getElementById('study-revise-toggle');
    document.getElementById('study-revise-badge').textContent = String(reviseCount);
    revBtn.className = 'px-2.5 py-2 rounded-xl border text-xs font-bold transition-colors flex items-center gap-1 ' + (
      state.reviseOnly
        ? 'bg-amber-500 text-white border-amber-500'
        : 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
    );

    renderStudyTypePills();

    const stageEl = document.getElementById('study-card-stage');
    const cramEl = document.getElementById('study-cram-list');
    const emptyEl = document.getElementById('study-empty-state');
    const progBar = document.getElementById('study-progress-bar');
    progBar.className = 'h-full rounded-full transition-all duration-300 ' + st.bar;
    const accentTop = document.getElementById('card-accent-top');
    if (accentTop) accentTop.className = 'h-1.5 w-full shrink-0 ' + st.bar;

    const total = state.filteredCards.length;
    if (total === 0) {
      document.getElementById('study-chapter-sub').textContent = `${ch.subject} · 0 cards`;
      progBar.style.width = '0%';
      stageEl.classList.add('hidden');
      cramEl.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      document.getElementById('study-empty-title').textContent = state.reviseOnly
        ? 'Revise-again deck is clear!'
        : 'No cards match this card type';
      return;
    }

    emptyEl.classList.add('hidden');

    if (state.cramMode) {
      stageEl.classList.add('hidden');
      cramEl.classList.remove('hidden');
      document.getElementById('study-chapter-sub').textContent = `${ch.subject} · Cram Sheet (${total} cards)`;
      progBar.style.width = '100%';
      renderCramList();
      return;
    }

    cramEl.classList.add('hidden');
    stageEl.classList.remove('hidden');

    const card = state.filteredCards[state.currentIndex];
    document.getElementById('study-chapter-sub').textContent = `${ch.subject} · Card ${state.currentIndex + 1} of ${total}`;
    progBar.style.width = `${Math.max(4, Math.round(((state.currentIndex + 1) / total) * 100))}%`;

    // Type pill (PhysDeck warm amber pill)
    const typeObj = CARD_TYPES.find((t) => t.key === (card.type || 'concept')) || CARD_TYPES[2];
    const typePill = document.getElementById('card-type-pill');
    if (typePill) {
      typePill.textContent = typeObj.label;
      typePill.className = 'text-xs font-bold px-3 py-1 rounded-full ' + st.pill;
    }

    const kicker = document.getElementById('card-front-kicker');
    if (kicker) {
      const kickerMap = {
        formula: 'Formula & Conditions',
        concept: 'Core Concept',
        problem: 'JEE Practice Problem',
        trap: 'Exception & Exam Trap',
        reaction: 'Reaction & Mechanism',
        diagram: 'Visual Diagram & Concept'
      };
      kicker.textContent = kickerMap[card.type || 'concept'] || 'Law / Formula / Concept';
    }

    // Optional PYQ pill
    const pyqPill = document.getElementById('card-pyq-pill');
    if (pyqPill) {
      if (card.pyq) {
        pyqPill.textContent = card.pyq;
        pyqPill.classList.remove('hidden');
      } else {
        pyqPill.classList.add('hidden');
      }
    }

    // Status pill
    const cardStatus = state.progress[card.id];
    const statusPill = document.getElementById('card-status-pill');
    if (statusPill) {
      if (cardStatus === 'know') {
        statusPill.textContent = 'Mastered';
        statusPill.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300';
      } else if (cardStatus === 'revise') {
        statusPill.textContent = 'Needs Review';
        statusPill.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300';
      } else {
        statusPill.textContent = 'New';
        statusPill.className = 'text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400';
      }
    }

    // Star bookmark buttons on both front and back faces
    const isBm = state.bookmarks.has(card.id);
    document.querySelectorAll('.bookmark-toggle').forEach((bmBtn) => {
      bmBtn.className = 'bookmark-toggle p-2 rounded-xl transition-colors shrink-0 ' + (
        isBm
          ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40'
          : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40'
      );
      bmBtn.innerHTML = `<i data-lucide="star" class="w-5 h-5 ${isBm ? 'fill-current' : ''}"></i>`;
    });

    // Render BOTH Front and Back faces for smooth 3D flip
    renderRichContent(document.getElementById('card-front-content'), card.q);
    const diagBox = document.getElementById('card-diagram-box');
    if (diagBox) {
      if (card.diagramSvg) {
        diagBox.innerHTML = card.diagramSvg;
        diagBox.classList.remove('hidden');
      } else {
        diagBox.innerHTML = '';
        diagBox.classList.add('hidden');
      }
    }

    renderRichContent(document.getElementById('card-back-question-mini'), card.q);
    renderRichContent(document.getElementById('card-back-content'), card.a);

    const trapBox = document.getElementById('card-trap-box');
    if (trapBox) {
      if (card.trap && card.trap.trim()) {
        trapBox.classList.remove('hidden');
        trapBox.classList.add('flex');
        renderRichContent(document.getElementById('card-trap-content'), card.trap);
      } else {
        trapBox.classList.add('hidden');
        trapBox.classList.remove('flex');
      }
    }

    // Apply 3D flip state
    const card3d = document.getElementById('flashcard-3d');
    if (card3d) {
      card3d.classList.toggle('is-flipped', state.isFlipped);
    }

    refreshIcons();
  }

  function renderCramList() {
    const listEl = document.getElementById('study-cram-list');
    listEl.innerHTML = state.filteredCards.map((card, i) => `
      <article class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-400">#${i + 1} · ${escapeHtml((card.type || 'concept').toUpperCase())}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-cram-mark="revise" data-id="${escapeHtml(card.id)}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400">Revise</button>
            <button type="button" data-cram-mark="know" data-id="${escapeHtml(card.id)}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">Know it</button>
          </div>
        </div>
        <div class="cram-q card-rich-body text-sm sm:text-base font-bold text-slate-900 dark:text-white" data-idx="${i}"></div>
        <div class="cram-a card-rich-body text-sm text-slate-700 dark:text-slate-200 rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3.5 border border-slate-200/60 dark:border-slate-800" data-idx="${i}"></div>
        ${card.trap ? `<div class="cram-t card-rich-body text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 rounded-xl px-3.5 py-2.5 border border-amber-200/60 dark:border-amber-800/40" data-idx="${i}"></div>` : ''}
      </article>
    `).join('');

    listEl.querySelectorAll('.cram-q').forEach((el) => renderRichContent(el, state.filteredCards[Number(el.dataset.idx)].q));
    listEl.querySelectorAll('.cram-a').forEach((el) => renderRichContent(el, state.filteredCards[Number(el.dataset.idx)].a));
    listEl.querySelectorAll('.cram-t').forEach((el) => renderRichContent(el, '**Trap:** ' + state.filteredCards[Number(el.dataset.idx)].trap));
  }

  function markCurrentCard(status, animateDir) {
    if (state.filteredCards.length === 0) return;
    const card = state.filteredCards[state.currentIndex];
    state.progress[card.id] = status;
    safeSet(STORAGE.PROGRESS, state.progress);

    const shell = document.getElementById('study-card-shell');
    const advance = () => {
      if (shell) {
        shell.classList.remove('swipe-out-right', 'swipe-out-left');
        shell.style.transform = '';
      }
      if (state.reviseOnly && status === 'know') {
        filterStudyDeck(false);
      } else if (state.filteredCards.length > 1) {
        state.currentIndex = (state.currentIndex + 1) % state.filteredCards.length;
      }
      state.isFlipped = false;
      saveLastSession();
      renderStudyScreen();
    };

    if (animateDir && shell) {
      shell.classList.add(animateDir === 'right' ? 'swipe-out-right' : 'swipe-out-left');
      setTimeout(advance, 190);
    } else {
      advance();
    }
  }

  // ==================== SWIPE & TAP GESTURE ENGINE ====================
  function bindCardSwipe() {
    const shell = document.getElementById('study-card-shell');
    const stampKnow = document.getElementById('stamp-know');
    const stampRevise = document.getElementById('stamp-revise');
    if (!shell) return;

    let startX = 0;
    let startY = 0;
    let dx = 0;
    let tracking = false;
    let horizontalLocked = false;
    let dragged = false;

    shell.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('.katex-display')) return;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      tracking = true;
      horizontalLocked = false;
      dragged = false;
    });

    shell.addEventListener('pointermove', (e) => {
      if (!tracking) return;
      const curDx = e.clientX - startX;
      const curDy = e.clientY - startY;

      if (!horizontalLocked) {
        if (Math.abs(curDx) > 12 && Math.abs(curDx) > Math.abs(curDy) * 1.25) {
          horizontalLocked = true;
          dragged = true;
          shell.classList.add('is-dragging');
        } else if (Math.abs(curDy) > 12) {
          tracking = false;
          return;
        }
      }

      if (horizontalLocked) {
        dx = curDx;
        const rot = Math.max(-10, Math.min(10, dx / 24));
        shell.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
        const ratio = Math.min(1, Math.abs(dx) / 90);
        if (dx > 0) {
          stampKnow.style.opacity = String(ratio);
          stampRevise.style.opacity = '0';
        } else {
          stampRevise.style.opacity = String(ratio);
          stampKnow.style.opacity = '0';
        }
      }
    });

    const endDrag = () => {
      if (!tracking) return;
      tracking = false;
      shell.classList.remove('is-dragging');
      stampKnow.style.opacity = '0';
      stampRevise.style.opacity = '0';

      if (horizontalLocked) {
        if (dx > 85) {
          markCurrentCard('know', 'right');
        } else if (dx < -85) {
          markCurrentCard('revise', 'left');
        } else {
          shell.style.transform = '';
        }
        setTimeout(() => { dragged = false; }, 50);
      }
    };

    shell.addEventListener('pointerup', endDrag);
    shell.addEventListener('pointercancel', endDrag);

    shell.addEventListener('click', (e) => {
      if (dragged || e.target.closest('button')) return;
      state.isFlipped = !state.isFlipped;
      const card3d = document.getElementById('flashcard-3d');
      if (card3d) card3d.classList.toggle('is-flipped', state.isFlipped);
    });
  }

  // ==================== BOOKS & ANALYTICS ====================
  function renderBooks() {
    const subj = document.getElementById('books-subject-filter')?.value || 'All';
    const books = (manifest.books || []).filter((b) => subj === 'All' || b.subject === subj);
    document.getElementById('books-grid').innerHTML = books.map((b) => {
      const st = SUBJECT_THEME[b.subject] || SUBJECT_THEME.Physics;
      return `
        <article class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${st.pill}">${escapeHtml(b.subject)}</span>
            <span class="text-[11px] font-semibold text-slate-400">${escapeHtml(b.level)}</span>
          </div>
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(b.title)}</h3>
            <p class="text-xs text-slate-500">${escapeHtml(b.author)}</p>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed"><strong>Best For:</strong> ${escapeHtml(b.bestFor)}</p>
          <p class="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 rounded-xl p-2.5"><strong>Trap:</strong> ${escapeHtml(b.trap)}</p>
        </article>
      `;
    }).join('');
  }

  function renderAnalytics() {
    const subjects = ['Physics', 'Chemistry', 'Mathematics'];
    const data = {};
    subjects.forEach((s) => {
      const chs = manifest.chapters.filter((c) => c.subject === s);
      const total = chs.reduce((a, c) => a + getChapterCardCount(c), 0);
      const know = chs.reduce((a, c) => a + getChapterProgressCounts(c.id).know, 0);
      const revise = chs.reduce((a, c) => a + getChapterProgressCounts(c.id).revise, 0);
      data[s] = { total, know, revise, unseen: Math.max(0, total - know - revise) };
    });

    document.getElementById('analytics-subject-cards').innerHTML = subjects.map((s) => {
      const d = data[s];
      const pct = d.total > 0 ? Math.round((d.know / d.total) * 100) : 0;
      const st = SUBJECT_THEME[s];
      return `
        <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${st.pill}">${s}</span>
            <span class="text-lg font-extrabold text-slate-900 dark:text-white">${pct}%</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div class="h-full rounded-full ${st.bar}" style="width: ${pct}%;"></div>
          </div>
          <div class="flex justify-between text-xs text-slate-500">
            <span>${d.know} known</span>
            <span>${d.revise} revise</span>
            <span>${d.unseen} new</span>
          </div>
        </div>
      `;
    }).join('');

    if (typeof window.Chart !== 'function') return;
    if (state.chartInstance) {
      state.chartInstance.destroy();
      state.chartInstance = null;
    }
    const isDark = document.documentElement.classList.contains('dark');
    const textColor = isDark ? '#cbd5e1' : '#475569';
    const ctx = document.getElementById('analytics-chart');
    if (ctx) {
      state.chartInstance = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels: subjects,
          datasets: [
            { label: 'Know it', data: subjects.map((s) => data[s].know), backgroundColor: '#10b981', borderRadius: 6 },
            { label: 'Revise again', data: subjects.map((s) => data[s].revise), backgroundColor: '#f59e0b', borderRadius: 6 },
            { label: 'New', data: subjects.map((s) => data[s].unseen), backgroundColor: isDark ? '#334155' : '#cbd5e1', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            x: { stacked: true, ticks: { color: textColor }, grid: { display: false } },
            y: { stacked: true, ticks: { color: textColor }, grid: { color: isDark ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.2)' } }
          }
        }
      });
    }
  }

  // ==================== CUSTOM CARD MODAL ====================
  function populateCustomChapters(subject) {
    const sel = document.getElementById('custom-chapter');
    if (!sel) return;
    sel.innerHTML = manifest.chapters
      .filter((c) => c.subject === subject)
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`)
      .join('');
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    document.getElementById('brand-home-btn')?.addEventListener('click', () => showView('home'));
    document.getElementById('nav-home-btn')?.addEventListener('click', () => showView('home'));
    document.getElementById('study-back-btn')?.addEventListener('click', () => showView('home'));
    document.getElementById('nav-books-btn')?.addEventListener('click', () => showView('books'));
    document.getElementById('nav-analytics-btn')?.addEventListener('click', () => showView('analytics'));
    document.querySelectorAll('[data-go-home]').forEach((b) => b.addEventListener('click', () => showView('home')));

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      safeSet(STORAGE.THEME, next);
      applyTheme(next);
    });

    // Home interactions
    document.getElementById('continue-open-btn')?.addEventListener('click', (e) => {
      const chId = e.currentTarget.dataset.chapterId;
      if (chId) openChapter(chId);
    });

    document.getElementById('home-revise-deck-btn')?.addEventListener('click', () => {
      const firstReviseId = Object.keys(state.progress).find((id) => state.progress[id] === 'revise');
      if (!firstReviseId) return;
      const ch = manifest.chapters.find((c) => firstReviseId.startsWith(c.id + '-'));
      if (ch) openChapter(ch.id, { reviseOnly: true });
    });

    const searchInput = document.getElementById('home-search-input');
    const searchClear = document.getElementById('home-search-clear');
    searchInput?.addEventListener('input', (e) => {
      state.homeSearch = e.target.value;
      searchClear?.classList.toggle('hidden', !state.homeSearch);
      renderHome();
    });
    searchClear?.addEventListener('click', () => {
      state.homeSearch = '';
      if (searchInput) searchInput.value = '';
      searchClear.classList.add('hidden');
      renderHome();
    });

    document.getElementById('subject-all-btn')?.addEventListener('click', () => {
      state.homeSubject = 'All';
      renderHome();
    });

    document.getElementById('home-subjects-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-subject]');
      if (!btn) return;
      const s = btn.dataset.pickSubject;
      state.homeSubject = state.homeSubject === s ? 'All' : s;
      renderHome();
    });

    document.getElementById('home-chapters-grid')?.addEventListener('click', (e) => {
      const secBtn = e.target.closest('[data-toggle-section]');
      if (secBtn) {
        ensureOpenSectionsInitialized();
        const key = secBtn.dataset.toggleSection;
        if (state.openSections.has(key)) state.openSections.delete(key);
        else state.openSections.add(key);
        renderHome();
        return;
      }
      const btn = e.target.closest('[data-open-chapter]');
      if (!btn) return;
      openChapter(btn.dataset.openChapter);
    });

    document.getElementById('filter-class')?.addEventListener('change', (e) => {
      state.homeClass = e.target.value;
      renderHome();
    });
    document.getElementById('filter-status')?.addEventListener('change', (e) => {
      state.homeStatus = e.target.value;
      renderHome();
    });
    document.getElementById('filter-priority')?.addEventListener('change', (e) => {
      state.homePriority = e.target.value;
      renderHome();
    });
    document.getElementById('filter-sort')?.addEventListener('change', (e) => {
      state.homeSort = e.target.value;
      renderHome();
    });
    document.getElementById('quick-upgraded-btn')?.addEventListener('click', () => {
      state.homeStatus = state.homeStatus === 'upgraded' ? 'All' : 'upgraded';
      const sel = document.getElementById('filter-status');
      if (sel) sel.value = state.homeStatus;
      renderHome();
    });
    document.getElementById('home-reset-filters-btn')?.addEventListener('click', () => {
      state.homeSubject = 'All';
      state.homeSearch = '';
      state.homeClass = 'All';
      state.homeStatus = 'All';
      state.homePriority = 'All';
      state.homeSort = 'syllabus';
      if (searchInput) searchInput.value = '';
      searchClear?.classList.add('hidden');
      ['filter-class', 'filter-status', 'filter-priority'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = 'All';
      });
      const sortEl = document.getElementById('filter-sort');
      if (sortEl) sortEl.value = 'syllabus';
      renderHome();
    });
    document.getElementById('toggle-all-dropdowns-btn')?.addEventListener('click', () => {
      ensureOpenSectionsInitialized();
      const allKeys = Array.from(new Set(manifest.chapters.map((c) => `${c.subject}::${c.section || 'General'}`)));
      const anyClosed = allKeys.some((k) => !state.openSections.has(k));
      if (anyClosed) allKeys.forEach((k) => state.openSections.add(k));
      else state.openSections.clear();
      renderHome();
    });

    // Study controls
    document.getElementById('study-type-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-type-filter]');
      if (!btn) return;
      state.typeFilter = btn.dataset.typeFilter;
      filterStudyDeck(true);
      renderStudyScreen();
    });

    document.getElementById('study-revise-toggle')?.addEventListener('click', () => {
      state.reviseOnly = !state.reviseOnly;
      filterStudyDeck(true);
      renderStudyScreen();
    });

    document.getElementById('study-cram-toggle')?.addEventListener('click', () => {
      state.cramMode = !state.cramMode;
      renderStudyScreen();
    });

    document.getElementById('study-shuffle-btn')?.addEventListener('click', () => {
      for (let i = state.filteredCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.filteredCards[i], state.filteredCards[j]] = [state.filteredCards[j], state.filteredCards[i]];
      }
      state.currentIndex = 0;
      state.isFlipped = false;
      renderStudyScreen();
      showToast('Shuffled');
    });

    document.getElementById('study-reset-filter-btn')?.addEventListener('click', () => {
      state.reviseOnly = false;
      state.typeFilter = 'all';
      filterStudyDeck(true);
      renderStudyScreen();
    });

    document.getElementById('btn-know-it')?.addEventListener('click', () => markCurrentCard('know', 'right'));
    document.getElementById('btn-revise-again')?.addEventListener('click', () => markCurrentCard('revise', 'left'));
    document.getElementById('btn-flip-card')?.addEventListener('click', () => {
      state.isFlipped = !state.isFlipped;
      const card3d = document.getElementById('flashcard-3d');
      if (card3d) card3d.classList.toggle('is-flipped', state.isFlipped);
    });

    document.getElementById('prev-card-btn')?.addEventListener('click', () => {
      if (!state.filteredCards.length) return;
      state.currentIndex = (state.currentIndex - 1 + state.filteredCards.length) % state.filteredCards.length;
      state.isFlipped = false;
      saveLastSession();
      renderStudyScreen();
    });

    document.getElementById('next-card-btn')?.addEventListener('click', () => {
      if (!state.filteredCards.length) return;
      state.currentIndex = (state.currentIndex + 1) % state.filteredCards.length;
      state.isFlipped = false;
      saveLastSession();
      renderStudyScreen();
    });

    const toggleActiveBookmark = (e) => {
      if (e) e.stopPropagation();
      const card = state.filteredCards[state.currentIndex];
      if (!card) return;
      if (state.bookmarks.has(card.id)) {
        state.bookmarks.delete(card.id);
        showToast('Removed bookmark');
      } else {
        state.bookmarks.add(card.id);
        showToast('Card bookmarked');
      }
      safeSet(STORAGE.BOOKMARKS, Array.from(state.bookmarks));
      renderStudyScreen();
    };
    document.getElementById('card-bookmark-btn')?.addEventListener('click', toggleActiveBookmark);
    document.getElementById('card-bookmark-back-btn')?.addEventListener('click', toggleActiveBookmark);

    document.getElementById('study-cram-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cram-mark]');
      if (!btn) return;
      state.progress[btn.dataset.id] = btn.dataset.cramMark;
      safeSet(STORAGE.PROGRESS, state.progress);
      showToast(btn.dataset.cramMark === 'know' ? 'Marked Know it' : 'Added to Revise again');
      renderStudyScreen();
    });

    // Books filter
    document.getElementById('books-subject-filter')?.addEventListener('change', renderBooks);

    // Add Custom Card Modal
    const addModal = document.getElementById('add-card-modal');
    document.getElementById('open-add-card-btn')?.addEventListener('click', () => {
      populateCustomChapters(document.getElementById('custom-subject').value);
      addModal.classList.remove('hidden');
      addModal.classList.add('flex');
    });
    const closeAdd = () => { addModal.classList.add('hidden'); addModal.classList.remove('flex'); };
    document.getElementById('close-add-modal-btn')?.addEventListener('click', closeAdd);
    document.getElementById('cancel-add-modal-btn')?.addEventListener('click', closeAdd);
    document.getElementById('custom-subject')?.addEventListener('change', (e) => populateCustomChapters(e.target.value));

    document.getElementById('add-card-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const chId = document.getElementById('custom-chapter').value;
      const type = document.getElementById('custom-type').value;
      const q = document.getElementById('custom-q').value.trim();
      const a = document.getElementById('custom-a').value.trim();
      const trap = document.getElementById('custom-trap').value.trim();
      if (!q || !a) return;

      if (!Array.isArray(state.customCards[chId])) state.customCards[chId] = [];
      state.customCards[chId].unshift({ id: `${chId}-custom-${Date.now()}`, type, q, a, trap });
      safeSet(STORAGE.CUSTOM, state.customCards);
      document.getElementById('add-card-form').reset();
      closeAdd();
      showToast('Custom card saved');
      if (state.view === 'study' && state.activeChapterId === chId) {
        openChapter(chId);
      } else {
        renderHome();
      }
    });

    // Export / Import / Reset
    document.getElementById('export-json-btn')?.addEventListener('click', () => {
      const payload = {
        version: 3,
        exportedAt: new Date().toISOString(),
        progress: state.progress,
        bookmarks: Array.from(state.bookmarks),
        customCards: state.customCards,
        lastSession: state.lastSession
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'jee-vault-backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Backup downloaded');
    });

    document.getElementById('import-json-input')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(String(r.result || '{}'));
          if (d.progress) { state.progress = d.progress; safeSet(STORAGE.PROGRESS, state.progress); }
          if (Array.isArray(d.bookmarks)) { state.bookmarks = new Set(d.bookmarks); safeSet(STORAGE.BOOKMARKS, d.bookmarks); }
          if (d.customCards) { state.customCards = d.customCards; safeSet(STORAGE.CUSTOM, state.customCards); }
          renderAnalytics();
          showToast('Progress imported');
        } catch (err) {
          showToast('Invalid JSON file');
        }
      };
      r.readAsText(f);
      e.target.value = '';
    });

    const resetModal = document.getElementById('reset-modal');
    document.getElementById('open-reset-modal-btn')?.addEventListener('click', () => {
      resetModal.classList.remove('hidden');
      resetModal.classList.add('flex');
    });
    document.getElementById('cancel-reset-btn')?.addEventListener('click', () => {
      resetModal.classList.add('hidden');
      resetModal.classList.remove('flex');
    });
    document.getElementById('confirm-reset-btn')?.addEventListener('click', () => {
      state.progress = {};
      state.bookmarks = new Set();
      state.lastSession = null;
      safeSet(STORAGE.PROGRESS, {});
      safeSet(STORAGE.BOOKMARKS, []);
      safeSet(STORAGE.LAST, null);
      resetModal.classList.add('hidden');
      resetModal.classList.remove('flex');
      renderAnalytics();
      showToast('Progress reset');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (state.view !== 'study' || state.cramMode) return;

      if (e.code === 'Space') {
        e.preventDefault();
        state.isFlipped = !state.isFlipped;
        const card3d = document.getElementById('flashcard-3d');
        if (card3d) card3d.classList.toggle('is-flipped', state.isFlipped);
      } else if (e.key === 'b' || e.key === 'B') {
        toggleActiveBookmark();
      } else if (e.key === '1') {
        markCurrentCard('revise', 'left');
      } else if (e.key === '2') {
        markCurrentCard('know', 'right');
      } else if (e.key === 'ArrowRight') {
        document.getElementById('next-card-btn')?.click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('prev-card-btn')?.click();
      }
    });

    bindCardSwipe();
  }

  // ==================== BOOTSTRAP + HASH ROUTING ====================
  function handleInitialRoute() {
    const hash = window.location.hash || '';
    const m = hash.match(/^#study\/([a-z0-9-]+)(\/back)?$/i);
    if (m) {
      openChapter(m[1], { startFlipped: Boolean(m[2]) });
    } else {
      showView('home');
    }
  }

  function init() {
    initTheme();
    bindEvents();
    handleInitialRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', () => {
    if (state.view === 'study') renderStudyScreen();
  });
})();
