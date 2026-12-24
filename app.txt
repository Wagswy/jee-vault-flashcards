// JEE Vault v2 — Main Application Controller
(function () {
  'use strict';

  const STORAGE_KEYS = {
    PROGRESS: 'jee_vault_v2_progress',
    BOOKMARKS: 'jee_vault_v2_bookmarks',
    CUSTOM_CARDS: 'jee_vault_v2_custom_cards',
    SPRINT: 'jee_vault_v2_sprint',
    THEME: 'jee_vault_v2_theme',
    SESSION: 'jee_vault_v2_session'
  };

  const DAILY_SPRINT_GOAL = 25;

  const STUDY_STACKS = [
    {
      name: '99+ %ile JEE Main Stack',
      badge: 'Speed & Accuracy',
      color: 'indigo',
      summary: 'NCERT line-by-line (Chem + Phy) + HCV/DCP Level 1 + Cengage/PYQs (2019–26). Skip Olympiad problems.'
    },
    {
      name: 'Balanced Main + Adv Stack',
      badge: 'Top-3000 Target',
      color: 'emerald',
      summary: 'NCERT + HCV + Physics Galaxy + N. Avasthi / MS Chouhan / VK Jaiswal + Cengage Maths + 15-yr Adv PYQs.'
    },
    {
      name: 'Top-500 Advanced Stack',
      badge: 'Rank Booster',
      color: 'violet',
      summary: 'Coaching modules + Selected Irodov/Krotov/Pathfinder + Peter Sykes/Neeraj Kumar + Black Book + Sameer Bansal.'
    },
    {
      name: '90-Day High-ROI Sprint',
      badge: 'Last-Lap Revision',
      color: 'amber',
      summary: 'All High-ROI chapters in JEE Vault Cram Sheet + NTA 2022–26 PYQs + Mock Test error notebook.'
    }
  ];

  // ==================== SAFE STORAGE HELPERS ====================
  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota or sandbox restrictions
    }
  }

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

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
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    '₊': '+', '₋': '−', '₌': '=', '₍': '(', '₎': ')',
    'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₚ': 'p', 'ₛ': 's', 'ₜ': 't'
  };
  const SUP_REGEX = new RegExp('[' + Object.keys(SUP_MAP).join('') + ']+', 'g');
  const SUB_REGEX = new RegExp('[' + Object.keys(SUB_MAP).join('') + ']+', 'g');

  function formatScienceHtml(str) {
    if (!str) return '';
    let s = escapeHtml(str);
    // Clean ASCII math/chemistry operators
    s = s.replace(/&lt;-&gt;/g, '⇌')
         .replace(/-&gt;/g, '→')
         .replace(/=&gt;/g, '⇒')
         .replace(/&gt;=/g, '≥')
         .replace(/&lt;=/g, '≤')
         .replace(/!=/g, '≠')
         .replace(/\+-/g, '±');
    // Convert Unicode superscript/subscript runs into crisp styled HTML tags
    s = s.replace(SUP_REGEX, (m) => '<sup class="sci-sup">' + m.split('').map((ch) => SUP_MAP[ch] || ch).join('') + '</sup>');
    s = s.replace(SUB_REGEX, (m) => '<sub class="sci-sub">' + m.split('').map((ch) => SUB_MAP[ch] || ch).join('') + '</sub>');
    // Braced superscripts & subscripts: ^{...}, _{...}
    s = s.replace(/\^\{([^}]+)\}/g, '<sup class="sci-sup">$1</sup>');
    s = s.replace(/_\{([^}]+)\}/g, '<sub class="sci-sub">$1</sub>');
    // Caret superscripts: e.g., x^2, 10^-3, A^T, e^x
    s = s.replace(/([A-Za-z0-9)\]α-ωΑ-Ω])\^([+-]?[A-Za-z0-9]+(?:\/[A-Za-z0-9]+)?)/g, '$1<sup class="sci-sup">$2</sup>');
    // Underscore subscripts: e.g., LC_v, k_B, v_b, R_max, I_cm, Δt_stopwatch, t_1/2
    s = s.replace(/([A-Za-z0-9)\]α-ωΑ-ΩΔ])_([A-Za-z0-9]+(?:\/[A-Za-z0-9]+)?)/g, '$1<sub class="sci-sub">$2</sub>');
    // Subtle accent styling for prominent math/chem arrows & symbols
    s = s.replace(/([→⇌⇒∫∑√∞±≈∝⊥∥])/g, '<span class="sci-sym">$1</span>');
    return s;
  }

  let saveTimer = null;
  function pulseSaveIndicator(label) {
    const txt = document.getElementById('save-status-text');
    const dot = document.getElementById('save-status-dot');
    if (txt) txt.textContent = label || 'Saved';
    if (dot) {
      dot.classList.add('scale-125');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        dot.classList.remove('scale-125');
        if (txt) txt.textContent = 'Saved';
      }, 900);
    }
  }

  function saveSessionState() {
    const activeCard = state.filteredCards[state.currentIndex];
    safeSet(STORAGE_KEYS.SESSION, {
      sidebarSubject: state.sidebarSubject,
      selectedSubject: state.selectedSubject,
      selectedChapterId: state.selectedChapterId,
      filterClass: state.filterClass,
      filterPriority: state.filterPriority,
      filterStatus: state.filterStatus,
      studyMode: state.studyMode,
      currentIndex: state.currentIndex,
      currentCardId: activeCard ? activeCard.id : null
    });
    pulseSaveIndicator('Saved');
  }

  function restoreSessionState() {
    const sess = safeGet(STORAGE_KEYS.SESSION, null);
    if (!sess || typeof sess !== 'object') return;
    if (sess.sidebarSubject) state.sidebarSubject = sess.sidebarSubject;
    if (sess.selectedSubject) state.selectedSubject = sess.selectedSubject;
    if (sess.selectedChapterId) state.selectedChapterId = sess.selectedChapterId;
    if (sess.filterClass) state.filterClass = sess.filterClass;
    if (sess.filterPriority) state.filterPriority = sess.filterPriority;
    if (sess.filterStatus) state.filterStatus = sess.filterStatus;
    if (sess.studyMode === 'cram' || sess.studyMode === 'flip') state.studyMode = sess.studyMode;

    const setVal = (id, v) => { const el = document.getElementById(id); if (el && v) el.value = v; };
    setVal('filter-class', state.filterClass);
    setVal('filter-priority', state.filterPriority);
    setVal('filter-status', state.filterStatus);

    computeFilteredDeck(false);
    if (sess.currentCardId) {
      const idx = state.filteredCards.findIndex((c) => c.id === sess.currentCardId);
      if (idx >= 0) state.currentIndex = idx;
      else if (typeof sess.currentIndex === 'number' && sess.currentIndex < state.filteredCards.length) {
        state.currentIndex = Math.max(0, sess.currentIndex);
      }
    }
  }

  // ==================== STATE ====================
  const state = {
    allBooks: [],
    allChapters: [],
    baseCards: [],
    customCards: safeGet(STORAGE_KEYS.CUSTOM_CARDS, []),
    progress: safeGet(STORAGE_KEYS.PROGRESS, {}), // { cardId: 'again' | 'hard' | 'mastered' }
    bookmarks: new Set(safeGet(STORAGE_KEYS.BOOKMARKS, [])),
    sprint: safeGet(STORAGE_KEYS.SPRINT, { date: getTodayKey(), count: 0 }),

    activeView: 'study',
    studyMode: 'flip', // 'flip' | 'cram'
    focusMode: false,

    // Study Filters
    sidebarSubject: 'All',
    sidebarSearch: '',
    selectedSubject: 'All',
    selectedChapterId: 'All',
    filterClass: 'All',
    filterPriority: 'All',
    filterStatus: 'All',
    filterSearch: '',

    // Active Deck
    filteredCards: [],
    currentIndex: 0,
    isFlipped: false,

    // Charts
    charts: {
      subject: null,
      doughnut: null,
      weightage: null
    }
  };

  // Reset sprint count if it's a new calendar day
  if (!state.sprint || state.sprint.date !== getTodayKey()) {
    state.sprint = { date: getTodayKey(), count: 0 };
    safeSet(STORAGE_KEYS.SPRINT, state.sprint);
  }

  // ==================== DATA INITIALIZATION ====================
  function loadDataModules() {
    const rawModules = Array.isArray(window.JEE_DATA) ? window.JEE_DATA : [];
    state.allBooks = [];
    state.allChapters = [];
    state.baseCards = [];

    rawModules.forEach((mod) => {
      const subj = mod.subject || 'General';
      if (Array.isArray(mod.books)) {
        mod.books.forEach((b) => {
          state.allBooks.push({ ...b, subject: b.subject || subj });
        });
      }
      if (Array.isArray(mod.chapters)) {
        mod.chapters.forEach((ch) => {
          const chapterObj = {
            ...ch,
            subject: subj,
            cardCount: Array.isArray(ch.cards) ? ch.cards.length : 0
          };
          state.allChapters.push(chapterObj);

          if (Array.isArray(ch.cards)) {
            ch.cards.forEach((card, idx) => {
              state.baseCards.push({
                id: `${ch.id}-c${idx + 1}`,
                subject: subj,
                chapterId: ch.id,
                chapterName: ch.name,
                classLevel: String(ch.class || '11'),
                section: ch.section || '',
                priority: ch.priority || 'Medium',
                weightage: Number(ch.weightage || 0),
                books: ch.books || '',
                q: card.q || '',
                a: card.a || '',
                trap: card.trap || '',
                isCustom: false
              });
            });
          }
        });
      }
    });
  }

  function getAllCards() {
    return [...state.baseCards, ...state.customCards];
  }

  // ==================== UI HELPERS ====================
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-animate pointer-events-auto px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold shadow-lg flex items-center gap-2';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function subjectBadgeClasses(subject) {
    if (subject === 'Physics') return 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/70';
    if (subject === 'Chemistry') return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/70';
    return 'bg-violet-50 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300 border border-violet-200/70 dark:border-violet-800/70';
  }

  function priorityBadgeClasses(priority) {
    if (priority === 'High') return 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300';
    if (priority === 'Medium') return 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300';
    return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
  }

  function statusBadgeInfo(status) {
    if (status === 'mastered') return { label: 'Mastered', cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' };
    if (status === 'hard') return { label: 'Hard', cls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' };
    if (status === 'again') return { label: 'Again', cls: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' };
    return { label: 'Unseen', cls: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400' };
  }

  // ==================== THEME ====================
  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    }
    refreshIcons();
    if (state.activeView === 'analytics') {
      renderAnalytics();
    }
  }

  function initTheme() {
    const saved = safeGet(STORAGE_KEYS.THEME, null);
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else {
      applyTheme('dark');
    }
  }

  // ==================== FILTERING & DECK COMPUTATION ====================
  function computeFilteredDeck(preserveCurrentId) {
    const prevId = preserveCurrentId && state.filteredCards[state.currentIndex]
      ? state.filteredCards[state.currentIndex].id
      : null;

    const query = state.filterSearch.trim().toLowerCase();
    const allCards = getAllCards();

    state.filteredCards = allCards.filter((card) => {
      if (state.selectedSubject !== 'All' && card.subject !== state.selectedSubject) return false;
      if (state.selectedChapterId !== 'All' && card.chapterId !== state.selectedChapterId) return false;
      if (state.filterClass !== 'All' && card.classLevel !== state.filterClass) return false;
      if (state.filterPriority !== 'All' && card.priority !== state.filterPriority) return false;

      const st = state.progress[card.id] || 'unseen';
      if (state.filterStatus === 'unseen' && st !== 'unseen') return false;
      if (state.filterStatus === 'weak' && st !== 'again' && st !== 'hard') return false;
      if (state.filterStatus === 'mastered' && st !== 'mastered') return false;
      if (state.filterStatus === 'bookmarked' && !state.bookmarks.has(card.id)) return false;

      if (query) {
        const hay = `${card.q} ${card.a} ${card.trap} ${card.chapterName} ${card.subject}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (prevId) {
      const idx = state.filteredCards.findIndex((c) => c.id === prevId);
      state.currentIndex = idx >= 0 ? idx : 0;
    } else {
      state.currentIndex = 0;
    }
    state.isFlipped = false;
  }

  // ==================== RENDER: HEADER & STATS ====================
  function updateHeroStats() {
    const allCards = getAllCards();
    const total = allCards.length;
    let mastered = 0;
    let review = 0;

    allCards.forEach((c) => {
      const st = state.progress[c.id];
      if (st === 'mastered') mastered++;
      else if (st === 'again' || st === 'hard') review++;
    });

    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    const deckEl = document.getElementById('stat-deck-count');
    const mastEl = document.getElementById('stat-mastered-count');
    const revEl = document.getElementById('stat-review-count');
    const sprintEl = document.getElementById('sprint-count-text');

    if (deckEl) deckEl.textContent = `${state.filteredCards.length} / ${total}`;
    if (mastEl) mastEl.innerHTML = `${mastered} <span class="text-xs font-medium text-slate-400">(${pct}%)</span>`;
    if (revEl) revEl.textContent = String(review);
    if (sprintEl) sprintEl.textContent = `${state.sprint.count} / ${DAILY_SPRINT_GOAL} Today`;
  }

  // ==================== RENDER: LEFT CHAPTER SIDEBAR ====================
  function renderChapterSidebar() {
    const listEl = document.getElementById('sidebar-chapter-list');
    if (!listEl) return;

    // Highlight sidebar subject pills
    document.querySelectorAll('.side-subj-btn').forEach((btn) => {
      const isActive = btn.dataset.sideSubj === state.sidebarSubject;
      btn.className = 'side-subj-btn px-1.5 py-1 rounded-lg text-[11px] font-bold transition-colors ' + (
        isActive
          ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
      );
    });

    const allCards = getAllCards();
    const q = state.sidebarSearch.trim().toLowerCase();

    // Compute per-chapter mastery stats
    const chapterStats = {};
    allCards.forEach((c) => {
      if (!chapterStats[c.chapterId]) {
        chapterStats[c.chapterId] = { total: 0, mastered: 0, touched: 0 };
      }
      chapterStats[c.chapterId].total++;
      const st = state.progress[c.id];
      if (st) chapterStats[c.chapterId].touched++;
      if (st === 'mastered') chapterStats[c.chapterId].mastered++;
    });

    const filteredChapters = state.allChapters.filter((ch) => {
      if (state.sidebarSubject !== 'All' && ch.subject !== state.sidebarSubject) return false;
      if (q && !ch.name.toLowerCase().includes(q) && !ch.section.toLowerCase().includes(q)) return false;
      return true;
    });

    const isAllSelected = state.selectedChapterId === 'All' && state.selectedSubject === state.sidebarSubject;
    let html = `
      <button type="button" data-ch-jump="All" class="w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
        isAllSelected
          ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
      }">
        <span>All ${state.sidebarSubject === 'All' ? '87 Chapters' : state.sidebarSubject + ' Chapters'}</span>
        <span class="text-[11px] opacity-75">${filteredChapters.reduce((sum, ch) => sum + (chapterStats[ch.id]?.total || 0), 0)}</span>
      </button>
    `;

    filteredChapters.forEach((ch) => {
      const st = chapterStats[ch.id] || { total: 0, mastered: 0, touched: 0 };
      const isSelected = state.selectedChapterId === ch.id;
      let dotClass = 'bg-slate-300 dark:bg-slate-600';
      if (st.total > 0 && st.mastered === st.total) dotClass = 'bg-emerald-500';
      else if (st.touched > 0) dotClass = 'bg-amber-400';

      const subjDot = ch.subject === 'Physics' ? 'P' : ch.subject === 'Chemistry' ? 'C' : 'M';
      html += `
        <button type="button" data-ch-jump="${escapeHtml(ch.id)}" class="w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
          isSelected
            ? 'bg-indigo-600 text-white font-semibold shadow-xs'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
        }">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-white' : dotClass}"></span>
            <span class="truncate">${escapeHtml(ch.name)}</span>
          </div>
          <span class="text-[10px] font-bold shrink-0 px-1.5 py-0.5 rounded-md ${
            isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
          }">${state.sidebarSubject === 'All' ? subjDot + '·' : ''}${st.mastered}/${st.total}</span>
        </button>
      `;
    });

    listEl.innerHTML = html;
  }

  // ==================== RENDER: STUDY STAGE (FLIP + CRAM) ====================
  function renderStudyStage() {
    updateHeroStats();

    const flipContainer = document.getElementById('flip-mode-container');
    const cramContainer = document.getElementById('cram-mode-container');
    const emptyState = document.getElementById('empty-deck-state');
    const scopeBadge = document.getElementById('active-scope-badge');
    const posLabel = document.getElementById('deck-position-label');
    const progBar = document.getElementById('deck-progress-bar');

    // Update mode buttons
    const flipBtn = document.getElementById('mode-flip-btn');
    const cramBtn = document.getElementById('mode-cram-btn');
    if (flipBtn && cramBtn) {
      const activeCls = 'px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white transition-colors flex items-center gap-1.5';
      const idleCls = 'px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5';
      flipBtn.className = state.studyMode === 'flip' ? activeCls : idleCls;
      cramBtn.className = state.studyMode === 'cram' ? activeCls : idleCls;
    }

    // Scope badge text
    let scopeText = state.selectedSubject === 'All' ? 'All Subjects' : state.selectedSubject;
    if (state.selectedChapterId !== 'All') {
      const ch = state.allChapters.find((c) => c.id === state.selectedChapterId);
      scopeText = ch ? `${ch.subject} · ${ch.name}` : scopeText;
    } else {
      scopeText += ' · All Chapters';
    }
    if (scopeBadge) scopeBadge.textContent = scopeText;

    const count = state.filteredCards.length;
    if (count === 0) {
      flipContainer.classList.add('hidden');
      cramContainer.classList.add('hidden');
      emptyState.classList.remove('hidden');
      if (posLabel) posLabel.textContent = '0 cards';
      if (progBar) progBar.style.width = '0%';
      refreshIcons();
      return;
    }

    emptyState.classList.add('hidden');

    if (state.studyMode === 'cram') {
      flipContainer.classList.add('hidden');
      cramContainer.classList.remove('hidden');
      if (posLabel) posLabel.textContent = `${count} cards in Cram Sheet`;
      if (progBar) progBar.style.width = '100%';
      renderCramSheet();
      return;
    }

    // Flip mode
    cramContainer.classList.add('hidden');
    flipContainer.classList.remove('hidden');

    if (state.currentIndex >= count) state.currentIndex = 0;
    const card = state.filteredCards[state.currentIndex];
    if (posLabel) posLabel.textContent = `Card ${state.currentIndex + 1} of ${count}`;
    if (progBar) progBar.style.width = `${Math.max(2, Math.round(((state.currentIndex + 1) / count) * 100))}%`;

    const inner = document.getElementById('flashcard-inner');
    if (inner) {
      if (state.isFlipped) inner.classList.add('is-flipped');
      else inner.classList.remove('is-flipped');
    }

    // Populate Front
    const subjPill = document.getElementById('card-subject-pill');
    const chPill = document.getElementById('card-chapter-pill');
    const prioPill = document.getElementById('card-priority-pill');
    const statPill = document.getElementById('card-status-pill');
    const bmBtn = document.getElementById('card-bookmark-btn');

    if (subjPill) {
      subjPill.textContent = card.subject;
      subjPill.className = 'px-2.5 py-1 rounded-lg text-xs font-bold ' + subjectBadgeClasses(card.subject);
    }
    if (chPill) chPill.textContent = card.chapterName;
    if (prioPill) {
      prioPill.textContent = `${card.priority} ROI`;
      prioPill.className = 'px-2 py-1 rounded-lg text-[11px] font-bold ' + priorityBadgeClasses(card.priority);
    }
    if (statPill) {
      const info = statusBadgeInfo(state.progress[card.id]);
      statPill.textContent = info.label;
      statPill.className = 'px-2 py-1 rounded-lg text-[11px] font-semibold ' + info.cls;
    }
    if (bmBtn) {
      const isBm = state.bookmarks.has(card.id);
      bmBtn.className = 'p-2 rounded-xl transition-colors ' + (
        isBm
          ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
          : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40'
      );
      bmBtn.innerHTML = `<i data-lucide="bookmark" class="w-5 h-5 ${isBm ? 'fill-current' : ''}"></i>`;
    }

    document.getElementById('card-front-text').innerHTML = formatScienceHtml(card.q);
    document.getElementById('card-meta-info').textContent = `Class ${card.classLevel} · Weightage ~${card.weightage}% · ${card.section || card.subject}`;

    // Populate Back
    document.getElementById('card-back-chapter').textContent = card.chapterName;
    document.getElementById('card-back-text').innerHTML = formatScienceHtml(card.a);
    const trapBox = document.getElementById('card-trap-box');
    const trapText = document.getElementById('card-trap-text');
    if (card.trap && card.trap.trim()) {
      trapBox.classList.remove('hidden');
      trapText.innerHTML = formatScienceHtml(card.trap);
    } else {
      trapBox.classList.add('hidden');
    }
    document.getElementById('card-books-hint').textContent = card.books ? `Recommended: ${card.books}` : 'Custom Flashcard';

    refreshIcons();
  }

  function renderCramSheet() {
    const cramContainer = document.getElementById('cram-mode-container');
    if (!cramContainer) return;

    const maxRender = 120;
    const slice = state.filteredCards.slice(0, maxRender);
    let html = '';

    if (state.filteredCards.length > maxRender) {
      html += `
        <div class="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/60 px-4 py-2.5 text-xs text-indigo-800 dark:text-indigo-200">
          Showing first ${maxRender} of ${state.filteredCards.length} cards in Cram Sheet. Pick a specific chapter in the left sidebar for laser-focused revision.
        </div>
      `;
    }

    slice.forEach((card, idx) => {
      const st = state.progress[card.id] || 'unseen';
      const stInfo = statusBadgeInfo(st);
      html += `
        <article class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-xs font-bold text-slate-400">#${idx + 1}</span>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${subjectBadgeClasses(card.subject)}">${escapeHtml(card.subject)}</span>
              <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">${escapeHtml(card.chapterName)}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${stInfo.cls}">${stInfo.label}</span>
              <button type="button" data-cram-rate="mastered" data-card-id="${escapeHtml(card.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 transition-colors">✓ Master</button>
              <button type="button" data-cram-rate="again" data-card-id="${escapeHtml(card.id)}" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 transition-colors">↻ Again</button>
            </div>
          </div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">${formatScienceHtml(card.q)}</h3>
          <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 p-3.5 text-sm font-medium text-slate-800 dark:text-slate-200 formula-text whitespace-pre-line">${formatScienceHtml(card.a)}</div>
          ${card.trap ? `<p class="text-xs text-rose-700 dark:text-rose-300 bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/60 rounded-xl px-3 py-2 leading-relaxed"><strong>Trap:</strong> ${formatScienceHtml(card.trap)}</p>` : ''}
        </article>
      `;
    });

    cramContainer.innerHTML = html;
  }

  // ==================== RENDER: A-Z CHAPTERS ATLAS ====================
  function renderChaptersAtlas() {
    const grid = document.getElementById('atlas-grid');
    if (!grid) return;

    const search = (document.getElementById('atlas-search')?.value || '').trim().toLowerCase();
    const subj = document.getElementById('atlas-subject')?.value || 'All';
    const prio = document.getElementById('atlas-priority')?.value || 'All';

    const allCards = getAllCards();
    const statsByChapter = {};
    allCards.forEach((c) => {
      if (!statsByChapter[c.chapterId]) statsByChapter[c.chapterId] = { total: 0, mastered: 0 };
      statsByChapter[c.chapterId].total++;
      if (state.progress[c.id] === 'mastered') statsByChapter[c.chapterId].mastered++;
    });

    const chapters = state.allChapters.filter((ch) => {
      if (subj !== 'All' && ch.subject !== subj) return false;
      if (prio !== 'All' && ch.priority !== prio) return false;
      if (search && !`${ch.name} ${ch.section} ${ch.strategy} ${ch.books}`.toLowerCase().includes(search)) return false;
      return true;
    });

    if (chapters.length === 0) {
      grid.innerHTML = '<div class="col-span-full text-center py-12 text-slate-500 text-sm">No chapters match your filter.</div>';
      return;
    }

    grid.innerHTML = chapters.map((ch) => {
      const st = statsByChapter[ch.id] || { total: 0, mastered: 0 };
      const pct = st.total > 0 ? Math.round((st.mastered / st.total) * 100) : 0;
      return `
        <article class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${subjectBadgeClasses(ch.subject)}">${escapeHtml(ch.subject)} · Cl ${escapeHtml(ch.class)}</span>
              <div class="flex items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${priorityBadgeClasses(ch.priority)}">${escapeHtml(ch.priority)}</span>
                <span class="text-xs font-extrabold text-slate-700 dark:text-slate-300">${Number(ch.weightage).toFixed(1)}%</span>
              </div>
            </div>
            <div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white leading-snug">${escapeHtml(ch.name)}</h3>
              <p class="text-[11px] font-medium text-slate-400 mt-0.5">${escapeHtml(ch.section)} · Scope: ${escapeHtml(ch.scope)}</p>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(ch.strategy)}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3 py-2 border border-slate-200/60 dark:border-slate-700/60">
              <strong class="text-slate-700 dark:text-slate-200">Books:</strong> ${escapeHtml(ch.books)}
            </p>
          </div>
          <div class="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-500 dark:text-slate-400 font-medium">${st.mastered} / ${st.total} mastered (${pct}%)</span>
              <button type="button" data-atlas-study="${escapeHtml(ch.id)}" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors">
                Study ${st.total} Cards →
              </button>
            </div>
            <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full" style="width: ${pct}%;"></div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // ==================== RENDER: REFERENCE BOOKS ====================
  function renderBooksView() {
    const stacksGrid = document.getElementById('study-stacks-grid');
    const booksGrid = document.getElementById('books-grid');
    if (!stacksGrid || !booksGrid) return;

    stacksGrid.innerHTML = STUDY_STACKS.map((s) => `
      <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
        <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300">${escapeHtml(s.badge)}</span>
        <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHtml(s.name)}</h3>
        <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(s.summary)}</p>
      </div>
    `).join('');

    const subj = document.getElementById('books-subject')?.value || 'All';
    const books = state.allBooks.filter((b) => subj === 'All' || b.subject === subj);

    booksGrid.innerHTML = books.map((b) => `
      <article class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${subjectBadgeClasses(b.subject)}">${escapeHtml(b.subject)}</span>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(b.level)}</span>
            </div>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(b.title)}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(b.author)} · ${escapeHtml(b.branch)}</p>
          </div>
        </div>
        <div class="space-y-2 text-xs leading-relaxed">
          <p class="text-slate-700 dark:text-slate-300"><strong>Best For:</strong> ${escapeHtml(b.bestFor)}</p>
          <p class="text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl px-3 py-2 border border-emerald-200/60 dark:border-emerald-900/50"><strong>Where It Shines:</strong> ${escapeHtml(b.shines)}</p>
          <p class="text-rose-800 dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/30 rounded-xl px-3 py-2 border border-rose-200/60 dark:border-rose-900/50"><strong>Trap to Avoid:</strong> ${escapeHtml(b.trap)}</p>
        </div>
      </article>
    `).join('');
  }

  // ==================== RENDER: ANALYTICS ====================
  function renderAnalytics() {
    const cardsContainer = document.getElementById('analytics-subject-cards');
    if (!cardsContainer) return;

    const allCards = getAllCards();
    const subjects = ['Physics', 'Chemistry', 'Mathematics'];
    const isDark = document.documentElement.classList.contains('dark');
    const textColor = isDark ? '#cbd5e1' : '#475569';
    const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.2)';

    const perSubj = {};
    subjects.forEach((s) => {
      perSubj[s] = { total: 0, mastered: 0, hard: 0, again: 0, unseen: 0 };
    });

    allCards.forEach((c) => {
      if (!perSubj[c.subject]) return;
      perSubj[c.subject].total++;
      const st = state.progress[c.id] || 'unseen';
      if (st === 'mastered') perSubj[c.subject].mastered++;
      else if (st === 'hard') perSubj[c.subject].hard++;
      else if (st === 'again') perSubj[c.subject].again++;
      else perSubj[c.subject].unseen++;
    });

    cardsContainer.innerHTML = subjects.map((s) => {
      const d = perSubj[s];
      const pct = d.total > 0 ? Math.round((d.mastered / d.total) * 100) : 0;
      const barColor = s === 'Physics' ? 'bg-blue-600' : s === 'Chemistry' ? 'bg-emerald-600' : 'bg-violet-600';
      return `
        <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${subjectBadgeClasses(s)}">${s}</span>
            <span class="text-lg font-extrabold text-slate-900 dark:text-white">${pct}%</span>
          </div>
          <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div class="h-full ${barColor} rounded-full transition-all" style="width: ${pct}%;"></div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-center text-xs pt-1">
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2">
              <div class="font-extrabold text-emerald-600 dark:text-emerald-400">${d.mastered}</div>
              <div class="text-[10px] text-slate-500">Mastered</div>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2">
              <div class="font-extrabold text-amber-600 dark:text-amber-400">${d.hard + d.again}</div>
              <div class="text-[10px] text-slate-500">Review</div>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2">
              <div class="font-extrabold text-slate-700 dark:text-slate-300">${d.unseen}</div>
              <div class="text-[10px] text-slate-500">Unseen</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (typeof window.Chart !== 'function') return;

    // Destroy old charts before redraw
    Object.keys(state.charts).forEach((k) => {
      if (state.charts[k]) {
        state.charts[k].destroy();
        state.charts[k] = null;
      }
    });

    // 1. Stacked Bar by Subject
    const ctx1 = document.getElementById('chart-subject-mastery');
    if (ctx1) {
      state.charts.subject = new window.Chart(ctx1, {
        type: 'bar',
        data: {
          labels: subjects,
          datasets: [
            { label: 'Mastered', data: subjects.map((s) => perSubj[s].mastered), backgroundColor: '#10b981', borderRadius: 6 },
            { label: 'Hard / Again', data: subjects.map((s) => perSubj[s].hard + perSubj[s].again), backgroundColor: '#f59e0b', borderRadius: 6 },
            { label: 'Unseen', data: subjects.map((s) => perSubj[s].unseen), backgroundColor: isDark ? '#334155' : '#cbd5e1', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            x: { stacked: true, ticks: { color: textColor }, grid: { display: false } },
            y: { stacked: true, ticks: { color: textColor }, grid: { color: gridColor } }
          }
        }
      });
    }

    // 2. Overall Doughnut
    const ctx2 = document.getElementById('chart-overall-doughnut');
    if (ctx2) {
      const totMastered = subjects.reduce((a, s) => a + perSubj[s].mastered, 0);
      const totHard = subjects.reduce((a, s) => a + perSubj[s].hard, 0);
      const totAgain = subjects.reduce((a, s) => a + perSubj[s].again, 0);
      const totUnseen = subjects.reduce((a, s) => a + perSubj[s].unseen, 0);
      state.charts.doughnut = new window.Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['Mastered', 'Hard', 'Again', 'Unseen'],
          datasets: [{
            data: [totMastered, totHard, totAgain, totUnseen],
            backgroundColor: ['#10b981', '#f59e0b', '#f43f5e', isDark ? '#334155' : '#cbd5e1'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '66%',
          plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
        }
      });
    }

    // 3. Top 12 Weightage Chapters
    const ctx3 = document.getElementById('chart-top-weightage');
    if (ctx3) {
      const top12 = [...state.allChapters]
        .sort((a, b) => Number(b.weightage) - Number(a.weightage))
        .slice(0, 12);
      state.charts.weightage = new window.Chart(ctx3, {
        type: 'bar',
        data: {
          labels: top12.map((c) => c.name.length > 26 ? c.name.slice(0, 26) + '…' : c.name),
          datasets: [{
            label: 'JEE Main PYQ Weightage (%)',
            data: top12.map((c) => Number(c.weightage)),
            backgroundColor: top12.map((c) => c.subject === 'Physics' ? '#3b82f6' : c.subject === 'Chemistry' ? '#10b981' : '#8b5cf6'),
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: textColor }, grid: { color: gridColor } },
            y: { ticks: { color: textColor, font: { size: 11 } }, grid: { display: false } }
          }
        }
      });
    }
  }

  // ==================== ACTIONS ====================
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.app-view').forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== `view-${viewName}`);
    });
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('bg-white', active);
      btn.classList.toggle('dark:bg-slate-900', active);
      btn.classList.toggle('text-indigo-600', active);
      btn.classList.toggle('dark:text-indigo-300', active);
      btn.classList.toggle('shadow-xs', active);
      btn.classList.toggle('text-slate-600', !active);
      btn.classList.toggle('dark:text-slate-400', !active);
    });

    if (viewName === 'study') {
      renderChapterSidebar();
      renderStudyStage();
    } else if (viewName === 'chapters') {
      renderChaptersAtlas();
    } else if (viewName === 'books') {
      renderBooksView();
    } else if (viewName === 'analytics') {
      renderAnalytics();
    }
    refreshIcons();
  }

  function flipCard() {
    if (state.filteredCards.length === 0) return;
    state.isFlipped = !state.isFlipped;
    const inner = document.getElementById('flashcard-inner');
    if (inner) inner.classList.toggle('is-flipped', state.isFlipped);
  }

  function stepCard(delta) {
    if (state.filteredCards.length === 0) return;
    state.currentIndex = (state.currentIndex + delta + state.filteredCards.length) % state.filteredCards.length;
    state.isFlipped = false;
    renderStudyStage();
    saveSessionState();
  }

  function rateCard(cardId, rating, advance) {
    state.progress[cardId] = rating;
    safeSet(STORAGE_KEYS.PROGRESS, state.progress);

    // Increment daily sprint
    const today = getTodayKey();
    if (state.sprint.date !== today) {
      state.sprint = { date: today, count: 0 };
    }
    state.sprint.count++;
    safeSet(STORAGE_KEYS.SPRINT, state.sprint);

    renderChapterSidebar();
    if (advance && state.studyMode === 'flip' && state.filteredCards.length > 1) {
      state.currentIndex = (state.currentIndex + 1) % state.filteredCards.length;
      state.isFlipped = false;
    }
    renderStudyStage();
    saveSessionState();
  }

  function toggleBookmarkCurrent() {
    if (state.filteredCards.length === 0) return;
    const card = state.filteredCards[state.currentIndex];
    if (state.bookmarks.has(card.id)) {
      state.bookmarks.delete(card.id);
      showToast('Removed bookmark');
    } else {
      state.bookmarks.add(card.id);
      showToast('Card bookmarked');
    }
    safeSet(STORAGE_KEYS.BOOKMARKS, Array.from(state.bookmarks));
    renderStudyStage();
    pulseSaveIndicator('Saved');
  }

  function shuffleDeck() {
    for (let i = state.filteredCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.filteredCards[i], state.filteredCards[j]] = [state.filteredCards[j], state.filteredCards[i]];
    }
    state.currentIndex = 0;
    state.isFlipped = false;
    renderStudyStage();
    showToast('Deck shuffled');
  }

  function toggleFocusMode() {
    state.focusMode = !state.focusMode;
    document.body.classList.toggle('focus-mode', state.focusMode);
    const lbl = document.getElementById('focus-mode-label');
    if (lbl) lbl.textContent = state.focusMode ? 'Exit Zen' : 'Zen Mode';
    showToast(state.focusMode ? 'Zen Focus Mode ON (Press F to exit)' : 'Zen Focus Mode OFF');
  }

  function resetAllFilters() {
    state.sidebarSubject = 'All';
    state.sidebarSearch = '';
    state.selectedSubject = 'All';
    state.selectedChapterId = 'All';
    state.filterClass = 'All';
    state.filterPriority = 'All';
    state.filterStatus = 'All';
    state.filterSearch = '';

    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    setVal('sidebar-chapter-search', '');
    setVal('filter-search', '');
    setVal('filter-class', 'All');
    setVal('filter-priority', 'All');
    setVal('filter-status', 'All');

    computeFilteredDeck(false);
    renderChapterSidebar();
    renderStudyStage();
  }

  // ==================== CUSTOM CARD MODAL ====================
  function populateCustomChapterSelect(subject) {
    const sel = document.getElementById('custom-chapter');
    if (!sel) return;
    const chapters = state.allChapters.filter((c) => c.subject === subject);
    sel.innerHTML = chapters.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('');
  }

  function openAddCardModal() {
    const modal = document.getElementById('add-card-modal');
    if (!modal) return;
    const subjSel = document.getElementById('custom-subject');
    populateCustomChapterSelect(subjSel ? subjSel.value : 'Physics');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeAddCardModal() {
    const modal = document.getElementById('add-card-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  // ==================== MOBILE SIDEBAR DRAWER ====================
  function setMobileSidebar(open) {
    const sidebar = document.getElementById('chapter-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    if (!sidebar || !backdrop) return;
    if (open) {
      sidebar.classList.remove('-translate-x-full');
      backdrop.classList.remove('hidden');
    } else {
      sidebar.classList.add('-translate-x-full');
      backdrop.classList.add('hidden');
    }
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Nav Tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Theme Toggle
    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      safeSet(STORAGE_KEYS.THEME, next);
      applyTheme(next);
    });

    // Mobile Sidebar
    document.getElementById('mobile-sidebar-btn')?.addEventListener('click', () => setMobileSidebar(true));
    document.getElementById('close-mobile-sidebar-btn')?.addEventListener('click', () => setMobileSidebar(false));
    document.getElementById('mobile-sidebar-backdrop')?.addEventListener('click', () => setMobileSidebar(false));

    // Sidebar Subject Pills
    document.querySelectorAll('.side-subj-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sidebarSubject = btn.dataset.sideSubj;
        state.selectedSubject = state.sidebarSubject;
        state.selectedChapterId = 'All';
        computeFilteredDeck(false);
        renderChapterSidebar();
        renderStudyStage();
      });
    });

    // Sidebar Search
    document.getElementById('sidebar-chapter-search')?.addEventListener('input', (e) => {
      state.sidebarSearch = e.target.value;
      renderChapterSidebar();
    });

    // Sidebar Chapter Click (Event Delegation)
    document.getElementById('sidebar-chapter-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ch-jump]');
      if (!btn) return;
      const chId = btn.dataset.chJump;
      if (chId === 'All') {
        state.selectedSubject = state.sidebarSubject;
        state.selectedChapterId = 'All';
      } else {
        const ch = state.allChapters.find((c) => c.id === chId);
        if (ch) {
          state.selectedSubject = ch.subject;
          state.selectedChapterId = ch.id;
        }
      }
      computeFilteredDeck(false);
      renderChapterSidebar();
      renderStudyStage();
      saveSessionState();
      setMobileSidebar(false);
    });

    // Filter Bar
    document.getElementById('filter-search')?.addEventListener('input', (e) => {
      state.filterSearch = e.target.value;
      computeFilteredDeck(false);
      renderStudyStage();
    });
    document.getElementById('filter-class')?.addEventListener('change', (e) => {
      state.filterClass = e.target.value;
      computeFilteredDeck(false);
      renderStudyStage();
    });
    document.getElementById('filter-priority')?.addEventListener('change', (e) => {
      state.filterPriority = e.target.value;
      computeFilteredDeck(false);
      renderStudyStage();
    });
    document.getElementById('filter-status')?.addEventListener('change', (e) => {
      state.filterStatus = e.target.value;
      computeFilteredDeck(false);
      renderStudyStage();
    });
    document.getElementById('reset-filters-btn')?.addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);

    // Quick Weak/Unseen Drill
    document.getElementById('quick-weak-btn')?.addEventListener('click', () => {
      const hasWeak = getAllCards().some((c) => state.progress[c.id] === 'again' || state.progress[c.id] === 'hard');
      state.filterStatus = hasWeak ? 'weak' : 'unseen';
      const statusSel = document.getElementById('filter-status');
      if (statusSel) statusSel.value = state.filterStatus;
      computeFilteredDeck(false);
      renderStudyStage();
      showToast(hasWeak ? 'Loaded Needs Review queue' : 'Loaded Unseen cards queue');
    });

    // Mode Toggles & Focus Mode
    document.getElementById('mode-flip-btn')?.addEventListener('click', () => {
      state.studyMode = 'flip';
      renderStudyStage();
      saveSessionState();
    });
    document.getElementById('mode-cram-btn')?.addEventListener('click', () => {
      state.studyMode = 'cram';
      renderStudyStage();
      saveSessionState();
    });
    document.getElementById('shuffle-deck-btn')?.addEventListener('click', shuffleDeck);
    document.getElementById('focus-mode-btn')?.addEventListener('click', toggleFocusMode);

    // Flashcard Controls
    document.getElementById('flashcard-inner')?.addEventListener('click', (e) => {
      if (e.target.closest('#card-bookmark-btn')) return;
      flipCard();
    });
    document.getElementById('card-bookmark-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBookmarkCurrent();
    });
    document.getElementById('flip-card-btn')?.addEventListener('click', flipCard);
    document.getElementById('prev-card-btn')?.addEventListener('click', () => stepCard(-1));
    document.getElementById('next-card-btn')?.addEventListener('click', () => stepCard(1));

    // Rating Buttons (Flip Mode)
    document.querySelectorAll('.rate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.filteredCards.length === 0) return;
        const card = state.filteredCards[state.currentIndex];
        rateCard(card.id, btn.dataset.rate, true);
      });
    });

    // Cram Sheet Rating Buttons (Delegated)
    document.getElementById('cram-mode-container')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cram-rate]');
      if (!btn) return;
      rateCard(btn.dataset.cardId, btn.dataset.cramRate, false);
      showToast(btn.dataset.cramRate === 'mastered' ? 'Marked Mastered' : 'Marked for Review');
    });

    // Atlas Controls
    document.getElementById('atlas-search')?.addEventListener('input', renderChaptersAtlas);
    document.getElementById('atlas-subject')?.addEventListener('change', renderChaptersAtlas);
    document.getElementById('atlas-priority')?.addEventListener('change', renderChaptersAtlas);
    document.getElementById('atlas-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-atlas-study]');
      if (!btn) return;
      const ch = state.allChapters.find((c) => c.id === btn.dataset.atlasStudy);
      if (!ch) return;
      state.sidebarSubject = ch.subject;
      state.selectedSubject = ch.subject;
      state.selectedChapterId = ch.id;
      computeFilteredDeck(false);
      switchView('study');
      showToast(`Studying ${ch.name}`);
    });

    // Books Controls
    document.getElementById('books-subject')?.addEventListener('change', renderBooksView);

    // Custom Card Modal
    document.getElementById('open-add-card-btn')?.addEventListener('click', openAddCardModal);
    document.getElementById('close-add-card-btn')?.addEventListener('click', closeAddCardModal);
    document.getElementById('cancel-add-card-btn')?.addEventListener('click', closeAddCardModal);
    document.getElementById('custom-subject')?.addEventListener('change', (e) => {
      populateCustomChapterSelect(e.target.value);
    });
    document.getElementById('add-card-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const subj = document.getElementById('custom-subject').value;
      const chId = document.getElementById('custom-chapter').value;
      const q = document.getElementById('custom-q').value.trim();
      const a = document.getElementById('custom-a').value.trim();
      const trap = document.getElementById('custom-trap').value.trim();
      if (!q || !a) return;

      const ch = state.allChapters.find((c) => c.id === chId) || { name: subj, class: '11', priority: 'High', weightage: 3.0, section: subj, books: 'Custom Note' };
      const newCard = {
        id: 'custom-' + Date.now(),
        subject: subj,
        chapterId: chId,
        chapterName: ch.name,
        classLevel: String(ch.class || '11'),
        section: ch.section || subj,
        priority: ch.priority || 'High',
        weightage: Number(ch.weightage || 3.0),
        books: ch.books || 'Custom Note',
        q,
        a,
        trap,
        isCustom: true
      };
      state.customCards.unshift(newCard);
      safeSet(STORAGE_KEYS.CUSTOM_CARDS, state.customCards);
      document.getElementById('add-card-form').reset();
      closeAddCardModal();
      computeFilteredDeck(false);
      renderChapterSidebar();
      renderStudyStage();
      showToast('Custom flashcard added!');
    });

    // Export / Import / Reset Progress
    document.getElementById('export-progress-btn')?.addEventListener('click', () => {
      const payload = {
        version: 2,
        exportedAt: new Date().toISOString(),
        progress: state.progress,
        bookmarks: Array.from(state.bookmarks),
        customCards: state.customCards,
        sprint: state.sprint
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jee-vault-backup-${getTodayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Backup JSON downloaded');
    });

    document.getElementById('import-progress-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || '{}'));
          if (data.progress && typeof data.progress === 'object') {
            state.progress = data.progress;
            safeSet(STORAGE_KEYS.PROGRESS, state.progress);
          }
          if (Array.isArray(data.bookmarks)) {
            state.bookmarks = new Set(data.bookmarks);
            safeSet(STORAGE_KEYS.BOOKMARKS, data.bookmarks);
          }
          if (Array.isArray(data.customCards)) {
            state.customCards = data.customCards;
            safeSet(STORAGE_KEYS.CUSTOM_CARDS, state.customCards);
          }
          computeFilteredDeck(false);
          renderChapterSidebar();
          renderStudyStage();
          renderAnalytics();
          showToast('Progress imported successfully');
        } catch (err) {
          showToast('Invalid backup JSON file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('open-reset-modal-btn')?.addEventListener('click', () => {
      const m = document.getElementById('reset-modal');
      m?.classList.remove('hidden');
      m?.classList.add('flex');
    });
    document.getElementById('cancel-reset-btn')?.addEventListener('click', () => {
      const m = document.getElementById('reset-modal');
      m?.classList.add('hidden');
      m?.classList.remove('flex');
    });
    document.getElementById('confirm-reset-btn')?.addEventListener('click', () => {
      state.progress = {};
      state.bookmarks = new Set();
      state.sprint = { date: getTodayKey(), count: 0 };
      safeSet(STORAGE_KEYS.PROGRESS, state.progress);
      safeSet(STORAGE_KEYS.BOOKMARKS, []);
      safeSet(STORAGE_KEYS.SPRINT, state.sprint);
      const m = document.getElementById('reset-modal');
      m?.classList.add('hidden');
      m?.classList.remove('flex');
      computeFilteredDeck(false);
      renderChapterSidebar();
      renderStudyStage();
      renderAnalytics();
      showToast('All study progress reset');
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (state.activeView !== 'study') return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (state.studyMode === 'flip') flipCard();
      } else if (e.key === 'ArrowRight') {
        if (state.studyMode === 'flip') stepCard(1);
      } else if (e.key === 'ArrowLeft') {
        if (state.studyMode === 'flip') stepCard(-1);
      } else if (e.key === '1' && state.studyMode === 'flip' && state.filteredCards.length) {
        rateCard(state.filteredCards[state.currentIndex].id, 'again', true);
      } else if (e.key === '2' && state.studyMode === 'flip' && state.filteredCards.length) {
        rateCard(state.filteredCards[state.currentIndex].id, 'hard', true);
      } else if (e.key === '3' && state.studyMode === 'flip' && state.filteredCards.length) {
        rateCard(state.filteredCards[state.currentIndex].id, 'mastered', true);
      } else if (e.key.toLowerCase() === 'b' && state.studyMode === 'flip') {
        toggleBookmarkCurrent();
      } else if (e.key.toLowerCase() === 's') {
        shuffleDeck();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFocusMode();
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    loadDataModules();
    initTheme();
    bindEvents();
    computeFilteredDeck(false);
    restoreSessionState();
    switchView('study');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
