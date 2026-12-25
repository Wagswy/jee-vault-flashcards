// JEE Vault v5 — Auto-Resume Last Deck + Slide-Over Chapters Menu Drawer (Obsidian & Champagne Gold)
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
      dot: 'bg-[#e09f3e]'
    },
    Chemistry: {
      accent: '#d86375',
      bar: 'bg-gradient-to-r from-[#b8475a] to-[#e48695]',
      pill: 'bg-[#d86375]/15 text-[#b33d51] dark:text-[#ec8b9a] border border-[#d86375]/35',
      dot: 'bg-[#d86375]'
    },
    Mathematics: {
      accent: '#9b82f3',
      bar: 'bg-gradient-to-r from-[#7a5ee0] to-[#b8a4fb]',
      pill: 'bg-[#9b82f3]/15 text-[#6648cc] dark:text-[#c2b0ff] border border-[#9b82f3]/35',
      dot: 'bg-[#9b82f3]'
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
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold vault-text-primary">$1</strong>');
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
    view: 'study', // 'study' | 'books' | 'analytics'
    drawerOpen: false,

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
    d.className = 'toast-animate px-4 py-2.5 rounded-xl vault-surface vault-text-primary text-xs sm:text-sm font-semibold shadow-lg border border-[#d8a448]/35';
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

  function getDefaultChapterId() {
    if (state.lastSession && state.lastSession.chapterId) {
      const exists = manifest.chapters.some((c) => c.id === state.lastSession.chapterId);
      if (exists) return state.lastSession.chapterId;
    }
    const flagship = manifest.chapters.find((c) => c.id === 'phy-19') || manifest.chapters.find((c) => c.upgraded) || manifest.chapters[0];
    return flagship ? flagship.id : null;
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
      { id: 'nav-study-btn', active: name === 'study' },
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
    if (name === 'books') renderBooks();
    else if (name === 'analytics') renderAnalytics();
    refreshIcons();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== SLIDE-OVER CHAPTERS DRAWER ====================
  function openChaptersDrawer() {
    state.drawerOpen = true;
    renderChaptersMenu();
    const drawer = document.getElementById('chapters-drawer');
    const backdrop = document.getElementById('chapters-drawer-backdrop');
    if (backdrop) {
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => backdrop.classList.add('is-open'));
    }
    if (drawer) {
      drawer.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => drawer.classList.add('is-open'));
    }
    document.body.style.overflow = 'hidden';
  }

  function closeChaptersDrawer() {
    state.drawerOpen = false;
    const drawer = document.getElementById('chapters-drawer');
    const backdrop = document.getElementById('chapters-drawer-backdrop');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) {
      backdrop.classList.remove('is-open');
      setTimeout(() => {
        if (!state.drawerOpen) backdrop.classList.add('hidden');
      }, 220);
    }
    document.body.style.overflow = '';
  }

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
      if (ch.upgraded || ch.id === state.activeChapterId) {
        state.openSections.add(`${ch.subject}::${ch.section || 'General'}`);
      }
    });
  }

  function renderChaptersMenu() {
    ensureOpenSectionsInitialized();

    // Summary header inside drawer
    const totalAllCards = manifest.chapters.reduce((acc, c) => acc + getChapterCardCount(c), 0);
    const totalUpgraded = manifest.chapters.filter((c) => c.upgraded).length;
    const totalKnown = Object.values(state.progress).filter((v) => v === 'know').length;
    const totalReviseGlobal = getGlobalReviseCount();
    const globalPct = totalAllCards > 0 ? Math.min(100, Math.round((totalKnown / totalAllCards) * 100)) : 0;

    const upgPill = document.getElementById('drawer-upgraded-pill');
    const summaryEl = document.getElementById('drawer-mastery-summary');
    const statBar = document.getElementById('drawer-stat-bar');
    if (upgPill) upgPill.textContent = `${totalUpgraded} Upgraded`;
    if (summaryEl) summaryEl.textContent = `${totalKnown} / ${totalAllCards} mastered · ${globalPct}% overall`;
    if (statBar) statBar.style.width = `${globalPct}%`;

    const reviseBtn = document.getElementById('drawer-revise-deck-btn');
    if (reviseBtn) {
      if (totalReviseGlobal > 0) {
        reviseBtn.classList.remove('hidden');
        reviseBtn.classList.add('inline-flex');
        document.getElementById('drawer-revise-count').textContent = `Review (${totalReviseGlobal})`;
      } else {
        reviseBtn.classList.add('hidden');
        reviseBtn.classList.remove('inline-flex');
      }
    }

    // Subject Tabs
    const tabItems = [
      { key: 'All', label: 'All' },
      { key: 'Physics', label: 'Physics' },
      { key: 'Chemistry', label: 'Chem' },
      { key: 'Mathematics', label: 'Maths' }
    ];
    const tabsEl = document.getElementById('drawer-subject-tabs');
    if (tabsEl) {
      tabsEl.innerHTML = tabItems.map((t) => {
        const active = state.homeSubject === t.key;
        return `
          <button type="button" data-pick-subject="${t.key}" class="px-2 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            active ? 'vault-chip-active' : 'vault-chip'
          }">${t.label}</button>
        `;
      }).join('');
    }

    const quickUpg = document.getElementById('quick-upgraded-btn');
    if (quickUpg) quickUpg.classList.toggle('vault-chip-active', state.homeStatus === 'upgraded');
    const resetBtn = document.getElementById('home-reset-filters-btn');
    if (resetBtn) {
      const activeFilters = hasActiveHomeFilters();
      resetBtn.classList.toggle('hidden', !activeFilters);
      resetBtn.classList.toggle('inline-flex', activeFilters);
    }

    // Filter & Sort Chapters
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

    const countEl = document.getElementById('home-chapters-count');
    if (countEl) countEl.textContent = `${list.length} ch`;

    const container = document.getElementById('home-chapters-grid');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="vault-inset rounded-2xl p-8 text-center space-y-1.5">
          <p class="text-sm font-bold vault-text-primary">No matching chapters</p>
          <p class="text-xs vault-text-muted">Try clearing search or resetting filters.</p>
        </div>`;
      refreshIcons();
      return;
    }

    // Group into collapsible Subject :: Section dropdowns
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
      const secUpg = g.chapters.filter((c) => c.upgraded).length;

      const rowsHtml = isOpen ? `
        <div class="section-dropdown-body space-y-1.5">
          ${g.chapters.map((ch) => {
            const total = getChapterCardCount(ch);
            const counts = getChapterProgressCounts(ch.id);
            const pct = total > 0 ? Math.min(100, Math.round((counts.know / total) * 100)) : 0;
            const isActive = ch.id === state.activeChapterId;
            return `
              <button type="button" data-open-chapter="${escapeHtml(ch.id)}" class="drawer-chapter-row ${isActive ? 'is-active' : ''} w-full text-left rounded-xl px-3 py-2.5 space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="text-xs sm:text-[13px] font-bold vault-text-primary leading-snug">${escapeHtml(ch.name)}</div>
                    <div class="flex flex-wrap items-center gap-1.5 mt-1">
                      <span class="text-[10px] font-mono vault-text-muted">Cl ${escapeHtml(ch.class)}</span>
                      ${ch.upgraded ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded vault-gold-chip leading-none">★ 2027</span>' : ''}
                      ${counts.revise > 0 ? `<span class="text-[10px] font-semibold text-[#e09f3e]">${counts.revise} rev</span>` : ''}
                    </div>
                  </div>
                  <span class="shrink-0 px-2 py-0.5 rounded-md ${st.pill} text-[10px] font-mono font-bold">${total}</span>
                </div>
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-1 rounded-full vault-track overflow-hidden">
                    <div class="h-full rounded-full ${st.bar}" style="width: ${pct}%;"></div>
                  </div>
                  <span class="text-[10px] font-mono vault-text-muted w-7 text-right">${pct}%</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      ` : '';

      return `
        <div class="section-dropdown ${isOpen ? 'is-open' : ''}">
          <button type="button" class="section-dropdown-trigger" data-toggle-section="${escapeHtml(g.key)}" aria-expanded="${isOpen ? 'true' : 'false'}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-2 h-2 rounded-full ${st.dot} shrink-0"></span>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-xs sm:text-sm font-bold vault-text-primary truncate">${escapeHtml(g.section)}</span>
                  ${secUpg > 0 ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold vault-gold-chip leading-none">${secUpg} ★</span>` : ''}
                </div>
                <div class="text-[10px] font-medium vault-text-muted mt-0.5">${escapeHtml(g.subject)} · ${g.chapters.length} ch · ${secCards} cards</div>
              </div>
            </div>
            <i data-lucide="chevron-down" class="section-chevron w-4 h-4 vault-text-muted shrink-0"></i>
          </button>
          ${rowsHtml}
        </div>
      `;
    }).join('');

    refreshIcons();
  }

  // ==================== STUDY SCREEN ====================
  async function openChapter(chapterId, options = {}) {
    if (!chapterId) return;
    state.activeChapterId = chapterId;
    state.reviseOnly = Boolean(options.reviseOnly);
    state.cramMode = false;
    state.typeFilter = 'all';
    state.isFlipped = Boolean(options.startFlipped);

    if (state.drawerOpen) closeChaptersDrawer();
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

      // Resume exact last card index if reopening the same chapter
      if (typeof options.cardIndex === 'number' && options.cardIndex < state.filteredCards.length) {
        state.currentIndex = options.cardIndex;
      } else if (state.lastSession && state.lastSession.chapterId === chapterId && !options.reviseOnly) {
        const idx = state.filteredCards.findIndex((c) => c.id === state.lastSession.cardId);
        state.currentIndex = idx >= 0 ? idx : Math.min(state.lastSession.cardIndex || 0, Math.max(0, state.filteredCards.length - 1));
      } else {
        state.currentIndex = 0;
      }

      loadingEl.classList.add('hidden');
      saveLastSession();
      renderStudyScreen();
    } catch (err) {
      loadingEl.classList.add('hidden');
      showToast('Could not load chapter data.');
      openChaptersDrawer();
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
        <button type="button" data-type-filter="${t.key}" class="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
          active ? 'vault-chip-active' : 'vault-chip'
        }">
          <span>${t.label}</span>
          <span class="text-[10px] font-mono opacity-75">${counts[t.key] || 0}</span>
        </button>
      `;
    }).join('');
  }

  function renderStudyScreen() {
    const ch = state.activeChapter;
    if (!ch) return;

    const st = SUBJECT_THEME[ch.subject] || SUBJECT_THEME.Physics;
    document.getElementById('study-chapter-title').textContent = ch.name;

    const subjPill = document.getElementById('study-subject-pill');
    if (subjPill) {
      subjPill.textContent = ch.subject;
      subjPill.className = 'px-2.5 py-0.5 rounded-full text-[11px] font-bold ' + st.pill;
    }

    const reviseCount = state.activeCards.filter((c) => state.progress[c.id] === 'revise').length;
    const revBtn = document.getElementById('study-revise-toggle');
    document.getElementById('study-revise-badge').textContent = String(reviseCount);
    revBtn.className = state.reviseOnly
      ? 'vault-btn-revise px-2.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5'
      : 'vault-icon-btn px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5';

    const cramBtn = document.getElementById('study-cram-toggle');
    if (cramBtn) {
      cramBtn.className = state.cramMode
        ? 'vault-chip-active p-2 rounded-xl border'
        : 'vault-icon-btn p-2 rounded-xl';
    }

    renderStudyTypePills();

    const stageEl = document.getElementById('study-card-stage');
    const cramEl = document.getElementById('study-cram-list');
    const emptyEl = document.getElementById('study-empty-state');
    const progBar = document.getElementById('study-progress-bar');
    const counterEl = document.getElementById('study-chapter-counter');
    progBar.className = 'h-full rounded-full transition-all duration-300 ' + st.bar;

    const total = state.filteredCards.length;
    if (total === 0) {
      if (counterEl) counterEl.textContent = '0 cards';
      progBar.style.width = '0%';
      stageEl.classList.add('hidden');
      cramEl.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      document.getElementById('study-empty-title').textContent = state.reviseOnly
        ? 'Review deck is clear!'
        : 'No cards match this filter';
      return;
    }

    emptyEl.classList.add('hidden');

    if (state.cramMode) {
      stageEl.classList.add('hidden');
      cramEl.classList.remove('hidden');
      if (counterEl) counterEl.textContent = `Cram Sheet · ${total} cards`;
      progBar.style.width = '100%';
      renderCramList();
      return;
    }

    cramEl.classList.add('hidden');
    stageEl.classList.remove('hidden');

    const card = state.filteredCards[state.currentIndex];
    if (counterEl) counterEl.textContent = `Card ${state.currentIndex + 1} of ${total}`;
    progBar.style.width = `${Math.max(4, Math.round(((state.currentIndex + 1) / total) * 100))}%`;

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

    const pyqPill = document.getElementById('card-pyq-pill');
    if (pyqPill) {
      if (card.pyq) {
        pyqPill.textContent = card.pyq;
        pyqPill.classList.remove('hidden');
      } else {
        pyqPill.classList.add('hidden');
      }
    }

    const cardStatus = state.progress[card.id];
    const statusPill = document.getElementById('card-status-pill');
    if (statusPill) {
      if (cardStatus === 'know') {
        statusPill.textContent = 'Mastered';
        statusPill.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#4ea87a]/15 text-[#4ea87a] border border-[#4ea87a]/30';
      } else if (cardStatus === 'revise') {
        statusPill.textContent = 'Needs Review';
        statusPill.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#e09f3e]/15 text-[#e09f3e] border border-[#e09f3e]/30';
      } else {
        statusPill.textContent = 'New';
        statusPill.className = 'text-[11px] font-semibold px-2.5 py-0.5 rounded-full vault-subtle-pill';
      }
    }

    const isBm = state.bookmarks.has(card.id);
    document.querySelectorAll('.bookmark-toggle').forEach((bmBtn) => {
      bmBtn.className = 'bookmark-toggle p-2 rounded-xl transition-colors shrink-0 ' + (
        isBm
          ? 'text-[#d8a448] bg-[#d8a448]/12'
          : 'vault-text-muted hover:text-[#d8a448]'
      );
      bmBtn.innerHTML = `<i data-lucide="star" class="w-5 h-5 ${isBm ? 'fill-current' : ''}"></i>`;
    });

    const cardQ = card.q || card.front || '';
    const cardA = card.a || card.back || '';
    renderRichContent(document.getElementById('card-front-content'), cardQ);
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

    renderRichContent(document.getElementById('card-back-question-mini'), cardQ);
    renderRichContent(document.getElementById('card-back-content'), cardA);
    const backDiagBox = document.getElementById('card-back-diagram-box');
    if (backDiagBox) {
      if (card.diagramSvg) {
        backDiagBox.innerHTML = card.diagramSvg;
        backDiagBox.classList.remove('hidden');
      } else {
        backDiagBox.innerHTML = '';
        backDiagBox.classList.add('hidden');
      }
    }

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

    const card3d = document.getElementById('flashcard-3d');
    if (card3d) {
      card3d.classList.toggle('is-flipped', state.isFlipped);
    }

    refreshIcons();
  }

  function renderCramList() {
    const listEl = document.getElementById('study-cram-list');
    listEl.innerHTML = state.filteredCards.map((card, i) => `
      <article class="rounded-2xl vault-surface p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-mono font-semibold vault-text-muted">#${i + 1} · ${escapeHtml((card.type || 'concept').toUpperCase())}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-cram-mark="revise" data-id="${escapeHtml(card.id)}" class="vault-btn-revise px-2.5 py-1 rounded-lg text-[11px] font-bold">Review</button>
            <button type="button" data-cram-mark="know" data-id="${escapeHtml(card.id)}" class="vault-btn-know px-2.5 py-1 rounded-lg text-[11px] font-bold">Got It</button>
          </div>
        </div>
        <div class="cram-q card-rich-body text-sm sm:text-base font-bold vault-text-primary" data-idx="${i}"></div>
        ${card.diagramSvg ? `<div class="card-diagram-box card-diagram-box-compact w-full rounded-xl vault-inset p-3">${card.diagramSvg}</div>` : ''}
        <div class="cram-a card-rich-body text-sm vault-text-secondary rounded-xl vault-answer-box p-3.5" data-idx="${i}"></div>
        ${card.trap ? `<div class="cram-t card-rich-body text-xs vault-text-primary vault-trap-box rounded-xl px-3.5 py-2.5" data-idx="${i}"></div>` : ''}
      </article>
    `).join('');

    listEl.querySelectorAll('.cram-q').forEach((el) => { const c = state.filteredCards[Number(el.dataset.idx)]; renderRichContent(el, c.q || c.front || ''); });
    listEl.querySelectorAll('.cram-a').forEach((el) => { const c = state.filteredCards[Number(el.dataset.idx)]; renderRichContent(el, c.a || c.back || ''); });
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
        <article class="rounded-2xl vault-surface p-5 space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${st.pill}">${escapeHtml(b.subject)}</span>
            <span class="text-[11px] font-semibold vault-text-muted">${escapeHtml(b.level)}</span>
          </div>
          <div>
            <h3 class="text-sm sm:text-base font-extrabold vault-text-primary">${escapeHtml(b.title)}</h3>
            <p class="text-xs vault-text-muted">${escapeHtml(b.author)}</p>
          </div>
          <p class="text-xs vault-text-secondary leading-relaxed"><strong class="vault-text-primary">Best For:</strong> ${escapeHtml(b.bestFor)}</p>
          <p class="text-xs vault-text-primary vault-trap-box rounded-xl p-2.5"><strong class="text-[#d86375]">Trap:</strong> ${escapeHtml(b.trap)}</p>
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
        <div class="rounded-2xl vault-surface p-5 space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${st.pill}">${s}</span>
            <span class="text-lg font-mono font-extrabold vault-text-primary">${pct}%</span>
          </div>
          <div class="w-full h-1.5 rounded-full vault-track overflow-hidden">
            <div class="h-full rounded-full ${st.bar}" style="width: ${pct}%;"></div>
          </div>
          <div class="flex justify-between text-xs vault-text-muted">
            <span>${d.know} known</span>
            <span>${d.revise} review</span>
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
    const textColor = isDark ? '#beb8c7' : '#524b45';
    const ctx = document.getElementById('analytics-chart');
    if (ctx) {
      state.chartInstance = new window.Chart(ctx, {
        type: 'bar',
        data: {
          labels: subjects,
          datasets: [
            { label: 'Got It', data: subjects.map((s) => data[s].know), backgroundColor: '#4ea87a', borderRadius: 6 },
            { label: 'Review Again', data: subjects.map((s) => data[s].revise), backgroundColor: '#e09f3e', borderRadius: 6 },
            { label: 'New', data: subjects.map((s) => data[s].unseen), backgroundColor: isDark ? '#252534' : '#e6dfd1', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            x: { stacked: true, ticks: { color: textColor }, grid: { display: false } },
            y: { stacked: true, ticks: { color: textColor }, grid: { color: isDark ? 'rgba(245,240,230,0.07)' : 'rgba(28,25,23,0.08)' } }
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

  function returnToStudy() {
    if (state.activeChapterId) {
      showView('study');
    } else {
      const defId = getDefaultChapterId();
      if (defId) openChapter(defId);
    }
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Top nav & Drawer triggers
    document.getElementById('open-chapters-menu-btn')?.addEventListener('click', openChaptersDrawer);
    document.getElementById('study-switch-deck-btn')?.addEventListener('click', openChaptersDrawer);
    document.getElementById('close-chapters-drawer-btn')?.addEventListener('click', closeChaptersDrawer);
    document.getElementById('chapters-drawer-backdrop')?.addEventListener('click', closeChaptersDrawer);

    document.getElementById('brand-home-btn')?.addEventListener('click', returnToStudy);
    document.getElementById('nav-study-btn')?.addEventListener('click', returnToStudy);
    document.getElementById('nav-books-btn')?.addEventListener('click', () => showView('books'));
    document.getElementById('nav-analytics-btn')?.addEventListener('click', () => showView('analytics'));
    document.querySelectorAll('[data-go-study]').forEach((b) => b.addEventListener('click', returnToStudy));

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      safeSet(STORAGE.THEME, next);
      applyTheme(next);
    });

    // Drawer filters & dropdowns
    document.getElementById('drawer-revise-deck-btn')?.addEventListener('click', () => {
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
      renderChaptersMenu();
    });
    searchClear?.addEventListener('click', () => {
      state.homeSearch = '';
      if (searchInput) searchInput.value = '';
      searchClear.classList.add('hidden');
      renderChaptersMenu();
    });

    document.getElementById('drawer-subject-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-subject]');
      if (!btn) return;
      state.homeSubject = btn.dataset.pickSubject;
      renderChaptersMenu();
    });

    document.getElementById('home-chapters-grid')?.addEventListener('click', (e) => {
      const secBtn = e.target.closest('[data-toggle-section]');
      if (secBtn) {
        ensureOpenSectionsInitialized();
        const key = secBtn.dataset.toggleSection;
        if (state.openSections.has(key)) state.openSections.delete(key);
        else state.openSections.add(key);
        renderChaptersMenu();
        return;
      }
      const btn = e.target.closest('[data-open-chapter]');
      if (!btn) return;
      openChapter(btn.dataset.openChapter);
    });

    document.getElementById('filter-class')?.addEventListener('change', (e) => {
      state.homeClass = e.target.value;
      renderChaptersMenu();
    });
    document.getElementById('filter-status')?.addEventListener('change', (e) => {
      state.homeStatus = e.target.value;
      renderChaptersMenu();
    });
    document.getElementById('filter-priority')?.addEventListener('change', (e) => {
      state.homePriority = e.target.value;
      renderChaptersMenu();
    });
    document.getElementById('filter-sort')?.addEventListener('change', (e) => {
      state.homeSort = e.target.value;
      renderChaptersMenu();
    });
    document.getElementById('quick-upgraded-btn')?.addEventListener('click', () => {
      state.homeStatus = state.homeStatus === 'upgraded' ? 'All' : 'upgraded';
      const sel = document.getElementById('filter-status');
      if (sel) sel.value = state.homeStatus;
      renderChaptersMenu();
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
      renderChaptersMenu();
    });
    document.getElementById('toggle-all-dropdowns-btn')?.addEventListener('click', () => {
      ensureOpenSectionsInitialized();
      const allKeys = Array.from(new Set(manifest.chapters.map((c) => `${c.subject}::${c.section || 'General'}`)));
      const anyClosed = allKeys.some((k) => !state.openSections.has(k));
      if (anyClosed) allKeys.forEach((k) => state.openSections.add(k));
      else state.openSections.clear();
      renderChaptersMenu();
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
      showToast(btn.dataset.cramMark === 'know' ? 'Marked Got It' : 'Added to Review');
      renderStudyScreen();
    });

    // Books filter
    document.getElementById('books-subject-filter')?.addEventListener('change', renderBooks);

    // Add Custom Card Modal
    const addModal = document.getElementById('add-card-modal');
    document.getElementById('open-add-card-btn')?.addEventListener('click', () => {
      if (state.activeChapter && state.activeChapter.subject) {
        const subjSel = document.getElementById('custom-subject');
        if (subjSel) subjSel.value = state.activeChapter.subject;
      }
      populateCustomChapters(document.getElementById('custom-subject').value);
      if (state.activeChapterId) {
        const chSel = document.getElementById('custom-chapter');
        if (chSel && Array.from(chSel.options).some((o) => o.value === state.activeChapterId)) {
          chSel.value = state.activeChapterId;
        }
      }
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
      if (state.activeChapterId === chId) {
        openChapter(chId);
      } else if (state.drawerOpen) {
        renderChaptersMenu();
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
    const closeReset = () => { resetModal.classList.add('hidden'); resetModal.classList.remove('flex'); };
    document.getElementById('cancel-reset-btn')?.addEventListener('click', closeReset);
    document.getElementById('confirm-reset-btn')?.addEventListener('click', () => {
      state.progress = {};
      state.bookmarks = new Set();
      state.lastSession = null;
      safeSet(STORAGE.PROGRESS, {});
      safeSet(STORAGE.BOOKMARKS, []);
      safeSet(STORAGE.LAST, null);
      closeReset();
      renderAnalytics();
      showToast('Progress reset');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.drawerOpen) closeChaptersDrawer();
        closeAdd();
        closeReset();
        return;
      }
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        if (state.drawerOpen) closeChaptersDrawer();
        else openChaptersDrawer();
        return;
      }

      if (state.drawerOpen || state.view !== 'study' || state.cramMode) return;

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

  // ==================== BOOTSTRAP: AUTO-OPEN LAST SEEN DECK ====================
  function handleInitialRoute() {
    const hash = window.location.hash || '';
    const m = hash.match(/^#study\/([a-z0-9-]+)(\/back)?$/i);
    if (m) {
      openChapter(m[1], { startFlipped: Boolean(m[2]) });
      return;
    }
    const defaultId = getDefaultChapterId();
    if (defaultId) {
      openChapter(defaultId);
    } else {
      showView('study');
      openChaptersDrawer();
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
