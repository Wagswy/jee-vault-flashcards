// JEE Vault — Clean Minimal Flashcard Engine (Auto-Resume, Slide-Out Menu, Swipe Feedback, Unit Confetti)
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

  // Soft, high-contrast subject accents (zero harsh neon)
  const SUBJECT_THEME = {
    Physics: {
      label: 'Physics',
      accent: '#d98a2b',
      tintLight: 'rgba(217, 138, 43, 0.08)',
      tintDark: 'rgba(224, 159, 62, 0.12)',
      borderLight: 'rgba(217, 138, 43, 0.26)',
      borderDark: 'rgba(224, 159, 62, 0.30)',
      bar: 'bg-gradient-to-r from-[#c87d28] to-[#eab963]',
      pill: 'bg-[#e09f3e]/15 text-[#9c6314] dark:text-[#f2c472] border border-[#e09f3e]/30',
      dot: 'bg-[#e09f3e]'
    },
    Chemistry: {
      label: 'Chemistry',
      accent: '#d45b72',
      tintLight: 'rgba(212, 91, 114, 0.08)',
      tintDark: 'rgba(216, 99, 117, 0.12)',
      borderLight: 'rgba(212, 91, 114, 0.26)',
      borderDark: 'rgba(216, 99, 117, 0.30)',
      bar: 'bg-gradient-to-r from-[#b8475a] to-[#e48695]',
      pill: 'bg-[#d86375]/15 text-[#a63448] dark:text-[#f29aa8] border border-[#d86375]/30',
      dot: 'bg-[#d86375]'
    },
    Mathematics: {
      label: 'Maths',
      accent: '#7c65e3',
      tintLight: 'rgba(124, 101, 227, 0.08)',
      tintDark: 'rgba(155, 130, 243, 0.12)',
      borderLight: 'rgba(124, 101, 227, 0.26)',
      borderDark: 'rgba(155, 130, 243, 0.30)',
      bar: 'bg-gradient-to-r from-[#6f54d8] to-[#b09bf9]',
      pill: 'bg-[#9b82f3]/15 text-[#583db8] dark:text-[#c6b5ff] border border-[#9b82f3]/30',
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
    } catch (e) {
      // Ignore storage restrictions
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

  // ==================== CONFETTI ENGINE (UNIT COMPLETION) ====================
  function fireUnitConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove('hidden');

    const colors = ['#e0a943', '#d86375', '#9b82f3', '#3d9970', '#f3c969', '#ec8b9a'];
    const particles = [];
    const count = 90;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI) - Math.PI;
      const speed = 5 + Math.random() * 9;
      particles.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.45 + (Math.random() * 60 - 30),
        vx: Math.cos(angle) * speed * (Math.random() < 0.5 ? -1 : 1) * 0.8 + (Math.random() * 4 - 2),
        vy: -Math.abs(Math.sin(angle) * speed) - 2,
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      });
    }

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.013;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          ctx.restore();
        }
      });
      if (alive > 0 && frame < 140) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.add('hidden');
      }
    }
    requestAnimationFrame(tick);
  }

  // ==================== APP STATE ====================
  const manifest = window.JEE_MANIFEST || { books: [], chapters: [] };

  const state = {
    view: 'study', // 'study' | 'books' | 'analytics'
    menuOpen: false,
    chaptersRootOpen: true,
    openSubjects: new Set(['Physics', 'Chemistry', 'Mathematics']),
    menuSearch: '',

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
    celebratedUnits: new Set(),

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
    d.className = 'toast-animate px-4 py-2.5 rounded-xl vault-surface vault-text-primary text-sm font-semibold shadow-lg border border-[#d8a448]/35';
    d.textContent = msg;
    c.appendChild(d);
    setTimeout(() => {
      d.style.opacity = '0';
      d.style.transition = 'opacity 0.2s ease';
      setTimeout(() => d.remove(), 220);
    }, 2000);
  }

  // ==================== STATS & DEFAULTS ====================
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

  // First visit: top-priority completed/upgraded unit by weightage
  function getTopPriorityUnitId() {
    const upgraded = manifest.chapters.filter((c) => c.upgraded);
    const pool = upgraded.length ? upgraded : manifest.chapters;
    if (!pool.length) return null;
    const sorted = pool.slice().sort((a, b) => {
      const pa = a.priority === 'High' ? 1 : 0;
      const pb = b.priority === 'High' ? 1 : 0;
      if (pb !== pa) return pb - pa;
      return (b.weightage || 0) - (a.weightage || 0);
    });
    return sorted[0].id;
  }

  function getInitialChapterId() {
    if (state.lastSession && state.lastSession.chapterId) {
      const exists = manifest.chapters.some((c) => c.id === state.lastSession.chapterId);
      if (exists) return state.lastSession.chapterId;
    }
    return getTopPriorityUnitId();
  }

  // ==================== THEME & SUBJECT ACCENT ====================
  function applySubjectCssVars(subject) {
    const st = SUBJECT_THEME[subject] || SUBJECT_THEME.Physics;
    const isDark = document.documentElement.classList.contains('dark');
    const root = document.documentElement.style;
    root.setProperty('--subj-accent', st.accent);
    root.setProperty('--subj-tint', isDark ? st.tintDark : st.tintLight);
    root.setProperty('--subj-border', isDark ? st.borderDark : st.borderLight);
  }

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    const sw = document.getElementById('theme-toggle-btn');
    if (sw) {
      sw.classList.toggle('is-dark', isDark);
      sw.setAttribute('aria-checked', isDark ? 'true' : 'false');
    }
    const icon = document.getElementById('menu-theme-icon');
    if (icon) icon.setAttribute('data-lucide', isDark ? 'moon' : 'sun');

    if (state.activeChapter) applySubjectCssVars(state.activeChapter.subject);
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
    if (name === 'books') renderBooks();
    else if (name === 'analytics') renderAnalytics();
    refreshIcons();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== SLIDE-OUT MENU ====================
  function openMenu() {
    state.menuOpen = true;
    renderMenu();
    const drawer = document.getElementById('menu-drawer');
    const backdrop = document.getElementById('menu-backdrop');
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

  function closeMenu() {
    state.menuOpen = false;
    const drawer = document.getElementById('menu-drawer');
    const backdrop = document.getElementById('menu-backdrop');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) {
      backdrop.classList.remove('is-open');
      setTimeout(() => {
        if (!state.menuOpen) backdrop.classList.add('hidden');
      }, 220);
    }
    document.body.style.overflow = '';
  }

  function renderMenuTypeFilters() {
    const container = document.getElementById('menu-type-filters');
    if (!container) return;

    const counts = { all: state.activeCards.length };
    state.activeCards.forEach((c) => {
      const t = c.type || 'concept';
      counts[t] = (counts[t] || 0) + 1;
    });

    const resetBtn = document.getElementById('menu-reset-type-btn');
    if (resetBtn) resetBtn.classList.toggle('hidden', state.typeFilter === 'all' && !state.reviseOnly);

    container.innerHTML = CARD_TYPES.filter((t) => t.key === 'all' || (counts[t.key] || 0) > 0).map((t) => {
      const active = state.typeFilter === t.key;
      return `
        <button type="button" data-type-filter="${t.key}" class="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
          active ? 'vault-chip-active' : 'vault-chip'
        }">
          <span>${t.label}</span>
          <span class="text-[11px] font-mono opacity-75">${counts[t.key] || 0}</span>
        </button>
      `;
    }).join('');
  }

  function renderMenu() {
    // 1. Revise-again deck button
    const globalRevise = getGlobalReviseCount();
    const activeRevise = state.activeCards.filter((c) => state.progress[c.id] === 'revise').length;
    const revCountEl = document.getElementById('menu-revise-count');
    const revSubEl = document.getElementById('menu-revise-sub');
    const revBtn = document.getElementById('menu-revise-btn');
    if (revCountEl) revCountEl.textContent = String(globalRevise);
    if (revSubEl) {
      revSubEl.textContent = state.reviseOnly
        ? 'Showing revise-again cards (click to exit)'
        : activeRevise > 0
          ? `${activeRevise} in current unit · ${globalRevise} total`
          : globalRevise > 0
            ? `${globalRevise} cards across units`
            : 'No cards marked yet';
    }
    if (revBtn) {
      revBtn.classList.toggle('border-[#e09f3e]', state.reviseOnly);
    }

    // 2. Card-type filters
    renderMenuTypeFilters();

    // 3. Cram sheet status
    const cramStatus = document.getElementById('menu-cram-status');
    if (cramStatus) cramStatus.textContent = state.cramMode ? 'On' : 'Off';

    // 4. Chapters Dropdown -> Physics / Chemistry / Maths -> Units with progress
    const q = state.menuSearch.trim().toLowerCase();
    const rootBody = document.getElementById('chapters-root-body');
    const rootChevron = document.getElementById('chapters-root-chevron');
    const rootOpen = state.chaptersRootOpen || Boolean(q);
    if (rootBody) rootBody.classList.toggle('hidden', !rootOpen);
    if (rootChevron) rootChevron.classList.toggle('rotate-180', rootOpen);

    const matchingChapters = manifest.chapters.filter((ch) => {
      if (!q) return true;
      return `${ch.name} ${ch.subject} ${ch.section || ''}`.toLowerCase().includes(q);
    });

    const badge = document.getElementById('menu-chapters-badge');
    if (badge) badge.textContent = String(matchingChapters.length);

    const tree = document.getElementById('menu-subjects-tree');
    if (!tree) return;

    const subjects = ['Physics', 'Chemistry', 'Mathematics'];
    const htmlParts = subjects.map((subj) => {
      const units = matchingChapters.filter((c) => c.subject === subj);
      if (q && units.length === 0) return '';

      const st = SUBJECT_THEME[subj];
      const isOpen = Boolean(q) || state.openSubjects.has(subj);
      const totalCards = units.reduce((acc, c) => acc + getChapterCardCount(c), 0);
      const knownCards = units.reduce((acc, c) => acc + getChapterProgressCounts(c.id).know, 0);
      const subjPct = totalCards > 0 ? Math.min(100, Math.round((knownCards / totalCards) * 100)) : 0;

      const unitsHtml = isOpen ? `
        <div class="border-t vault-border px-2 py-2 space-y-1.5">
          ${units.map((ch) => {
            const total = getChapterCardCount(ch);
            const counts = getChapterProgressCounts(ch.id);
            const pct = total > 0 ? Math.min(100, Math.round((counts.know / total) * 100)) : 0;
            const isActive = ch.id === state.activeChapterId;
            return `
              <button type="button" data-open-chapter="${escapeHtml(ch.id)}" class="unit-row ${isActive ? 'is-active' : ''} w-full text-left rounded-xl px-3 py-2.5 space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <span class="text-[13px] font-semibold vault-text-primary leading-snug">${escapeHtml(ch.name)}</span>
                  <span class="shrink-0 text-[11px] font-mono font-semibold vault-text-muted">${counts.know}/${total}</span>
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
        <div class="subject-branch ${isOpen ? 'is-open' : ''}">
          <button type="button" data-toggle-subject="${subj}" class="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left" aria-expanded="${isOpen ? 'true' : 'false'}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full ${st.dot} shrink-0"></span>
              <span class="text-sm font-semibold vault-text-primary">${st.label}</span>
              <span class="text-xs font-mono vault-text-muted">${units.length}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-xs font-mono vault-text-muted">${subjPct}%</span>
              <i data-lucide="chevron-down" class="subject-branch-chevron w-4 h-4 vault-text-muted"></i>
            </div>
          </button>
          ${unitsHtml}
        </div>
      `;
    }).filter(Boolean);

    tree.innerHTML = htmlParts.length
      ? htmlParts.join('')
      : '<p class="text-xs vault-text-muted text-center py-4">No chapters match your search.</p>';

    refreshIcons();
  }

  // ==================== STUDY SCREEN (HOME) ====================
  async function openChapter(chapterId, options = {}) {
    if (!chapterId) return;
    state.activeChapterId = chapterId;
    state.reviseOnly = Boolean(options.reviseOnly);
    state.cramMode = false;
    state.typeFilter = 'all';
    state.isFlipped = Boolean(options.startFlipped);

    if (state.menuOpen) closeMenu();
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

      applySubjectCssVars(ch.subject);
      filterStudyDeck(false);

      // Resume exact last card if reopening the same chapter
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
      showToast('Could not load chapter.');
      openMenu();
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

  function renderStudyScreen() {
    const ch = state.activeChapter;
    if (!ch) return;

    const st = SUBJECT_THEME[ch.subject] || SUBJECT_THEME.Physics;
    applySubjectCssVars(ch.subject);

    const titleEl = document.getElementById('study-chapter-title');
    if (titleEl) titleEl.textContent = ch.name;

    const dotEl = document.getElementById('header-subject-dot');
    if (dotEl) dotEl.className = 'w-2 h-2 rounded-full shrink-0 ' + st.dot;

    const filterInd = document.getElementById('header-filter-indicator');
    const hasFilter = state.reviseOnly || state.typeFilter !== 'all' || state.cramMode;
    if (filterInd) {
      filterInd.classList.toggle('opacity-0', !hasFilter);
      filterInd.classList.toggle('pointer-events-none', !hasFilter);
    }

    const stageEl = document.getElementById('study-card-stage');
    const cramEl = document.getElementById('study-cram-list');
    const emptyEl = document.getElementById('study-empty-state');
    const progBar = document.getElementById('study-progress-bar');
    const counterEl = document.getElementById('study-chapter-counter');
    progBar.className = 'h-full transition-all duration-300 ' + st.bar;

    const total = state.filteredCards.length;
    if (total === 0) {
      if (counterEl) counterEl.textContent = state.reviseOnly ? 'Revise deck clear' : '0 cards';
      progBar.style.width = '100%';
      stageEl.classList.add('hidden');
      cramEl.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      document.getElementById('study-empty-title').textContent = state.reviseOnly
        ? 'All revise-again cards cleared'
        : 'No cards match this filter';
      refreshIcons();
      return;
    }

    emptyEl.classList.add('hidden');

    if (state.cramMode) {
      stageEl.classList.add('hidden');
      cramEl.classList.remove('hidden');
      if (counterEl) counterEl.textContent = `Cram sheet · ${total} cards`;
      progBar.style.width = '100%';
      renderCramList();
      refreshIcons();
      return;
    }

    cramEl.classList.add('hidden');
    stageEl.classList.remove('hidden');

    const card = state.filteredCards[state.currentIndex];
    const modeSuffix = state.reviseOnly ? ' · Revise' : (state.typeFilter !== 'all' ? ` · ${state.typeFilter}` : '');
    if (counterEl) counterEl.textContent = `Card ${state.currentIndex + 1} of ${total}${modeSuffix}`;
    progBar.style.width = `${Math.max(2, Math.round(((state.currentIndex + 1) / total) * 100))}%`;

    const typeObj = CARD_TYPES.find((t) => t.key === (card.type || 'concept')) || CARD_TYPES[2];
    const typePill = document.getElementById('card-type-pill');
    if (typePill) {
      typePill.textContent = typeObj.label;
      typePill.className = 'text-xs font-semibold px-3 py-1 rounded-full ' + st.pill;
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
        statusPill.textContent = 'Known';
        statusPill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3d9970]/15 text-[#2e7d5b] dark:text-[#63c798] border border-[#3d9970]/30';
      } else if (cardStatus === 'revise') {
        statusPill.textContent = 'Revise';
        statusPill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-[#e09f3e]/15 text-[#9c6314] dark:text-[#f0b65a] border border-[#e09f3e]/30';
      } else {
        statusPill.textContent = 'New';
        statusPill.className = 'text-xs font-medium px-2.5 py-1 rounded-full vault-subtle-pill';
      }
    }

    const isBm = state.bookmarks.has(card.id);
    document.querySelectorAll('.bookmark-toggle').forEach((bmBtn) => {
      bmBtn.className = 'bookmark-toggle p-2 rounded-xl transition-colors shrink-0 ' + (
        isBm ? 'text-[#d8a448] bg-[#d8a448]/12' : 'vault-text-muted hover:text-[#d8a448]'
      );
      bmBtn.innerHTML = `<i data-lucide="bookmark" class="w-5 h-5 ${isBm ? 'fill-current' : ''}"></i>`;
    });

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

    // Reset scroll positions on card change
    document.querySelectorAll('.card-scroll-area').forEach((el) => { el.scrollTop = 0; });

    const card3d = document.getElementById('flashcard-3d');
    if (card3d) card3d.classList.toggle('is-flipped', state.isFlipped);

    refreshIcons();
  }

  function renderCramList() {
    const listEl = document.getElementById('study-cram-list');
    listEl.innerHTML = state.filteredCards.map((card, i) => `
      <article class="rounded-2xl vault-surface p-5 sm:p-6 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-mono font-semibold vault-text-muted">#${i + 1} · ${escapeHtml((card.type || 'concept').toUpperCase())}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-cram-mark="revise" data-id="${escapeHtml(card.id)}" class="vault-btn-revise px-3 py-1 rounded-lg text-xs font-semibold">Revise again</button>
            <button type="button" data-cram-mark="know" data-id="${escapeHtml(card.id)}" class="vault-btn-know px-3 py-1 rounded-lg text-xs font-semibold">Know it</button>
          </div>
        </div>
        <div class="cram-q card-rich-body card-question-text font-semibold vault-text-primary" data-idx="${i}"></div>
        <div class="cram-a card-rich-body card-answer-text vault-text-secondary rounded-xl vault-inset p-4" data-idx="${i}"></div>
        ${card.trap ? `<div class="cram-t card-rich-body card-trap-text vault-text-primary vault-trap-box rounded-xl px-4 py-3" data-idx="${i}"></div>` : ''}
      </article>
    `).join('');

    listEl.querySelectorAll('.cram-q').forEach((el) => renderRichContent(el, state.filteredCards[Number(el.dataset.idx)].q));
    listEl.querySelectorAll('.cram-a').forEach((el) => renderRichContent(el, state.filteredCards[Number(el.dataset.idx)].a));
    listEl.querySelectorAll('.cram-t').forEach((el) => renderRichContent(el, '**Key Trap:** ' + state.filteredCards[Number(el.dataset.idx)].trap));
  }

  function checkUnitCompletion(wasLastCard) {
    if (!state.activeChapter || !state.activeCards.length) return;
    const chId = state.activeChapterId;
    const allKnown = state.activeCards.every((c) => state.progress[c.id] === 'know');
    if (allKnown && !state.celebratedUnits.has(chId)) {
      state.celebratedUnits.add(chId);
      fireUnitConfetti();
      showToast(`Unit complete: ${state.activeChapter.name}`);
      return;
    }
    if (wasLastCard) {
      fireUnitConfetti();
      showToast(`Finished deck: ${state.activeChapter.name}`);
    }
  }

  function markCurrentCard(status, animateDir) {
    if (state.filteredCards.length === 0) return;
    const card = state.filteredCards[state.currentIndex];
    const wasLastCard = state.currentIndex === state.filteredCards.length - 1;
    state.progress[card.id] = status;
    safeSet(STORAGE.PROGRESS, state.progress);

    const shell = document.getElementById('study-card-shell');
    const advance = () => {
      if (shell) {
        shell.classList.remove('swipe-out-right', 'swipe-out-left', 'drag-know', 'drag-revise');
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
      checkUnitCompletion(wasLastCard);
    };

    if (animateDir && shell) {
      shell.classList.add(animateDir === 'right' ? 'swipe-out-right' : 'swipe-out-left');
      setTimeout(advance, 190);
    } else {
      advance();
    }
  }

  // ==================== SWIPE WITH TILT & COLOUR FEEDBACK ====================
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
        const rot = Math.max(-11, Math.min(11, dx / 22));
        shell.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
        const ratio = Math.min(1, Math.abs(dx) / 85);
        if (dx > 0) {
          stampKnow.style.opacity = String(ratio);
          stampRevise.style.opacity = '0';
          shell.classList.toggle('drag-know', dx > 25);
          shell.classList.remove('drag-revise');
        } else {
          stampRevise.style.opacity = String(ratio);
          stampKnow.style.opacity = '0';
          shell.classList.toggle('drag-revise', dx < -25);
          shell.classList.remove('drag-know');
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
          shell.classList.remove('drag-know', 'drag-revise');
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
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${st.pill}">${escapeHtml(b.subject)}</span>
            <span class="text-xs font-medium vault-text-muted">${escapeHtml(b.level)}</span>
          </div>
          <div>
            <h3 class="text-base font-bold vault-text-primary">${escapeHtml(b.title)}</h3>
            <p class="text-xs vault-text-muted">${escapeHtml(b.author)}</p>
          </div>
          <p class="text-sm vault-text-secondary leading-relaxed"><strong class="vault-text-primary">Best for:</strong> ${escapeHtml(b.bestFor)}</p>
          <p class="text-sm vault-text-primary vault-trap-box rounded-xl p-3"><strong class="text-[#d86375]">Trap:</strong> ${escapeHtml(b.trap)}</p>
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
            <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${st.pill}">${st.label}</span>
            <span class="text-lg font-mono font-bold vault-text-primary">${pct}%</span>
          </div>
          <div class="w-full h-1.5 rounded-full vault-track overflow-hidden">
            <div class="h-full rounded-full ${st.bar}" style="width: ${pct}%;"></div>
          </div>
          <div class="flex justify-between text-xs vault-text-muted">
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
          labels: ['Physics', 'Chemistry', 'Maths'],
          datasets: [
            { label: 'Know it', data: subjects.map((s) => data[s].know), backgroundColor: '#3d9970', borderRadius: 6 },
            { label: 'Revise again', data: subjects.map((s) => data[s].revise), backgroundColor: '#e09f3e', borderRadius: 6 },
            { label: 'New', data: subjects.map((s) => data[s].unseen), backgroundColor: isDark ? '#242838' : '#e5e7eb', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            x: { stacked: true, ticks: { color: textColor }, grid: { display: false } },
            y: { stacked: true, ticks: { color: textColor }, grid: { color: isDark ? 'rgba(248,250,252,0.07)' : 'rgba(15,23,42,0.08)' } }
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
      const defId = getInitialChapterId();
      if (defId) openChapter(defId);
    }
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Menu open/close
    document.getElementById('open-menu-btn')?.addEventListener('click', openMenu);
    document.getElementById('header-filter-indicator')?.addEventListener('click', openMenu);
    document.getElementById('close-menu-btn')?.addEventListener('click', closeMenu);
    document.getElementById('menu-backdrop')?.addEventListener('click', closeMenu);

    // Chapters root dropdown
    document.getElementById('chapters-root-toggle')?.addEventListener('click', () => {
      state.chaptersRootOpen = !state.chaptersRootOpen;
      renderMenu();
    });

    // Subject dropdowns & unit selection
    document.getElementById('menu-subjects-tree')?.addEventListener('click', (e) => {
      const subjBtn = e.target.closest('[data-toggle-subject]');
      if (subjBtn) {
        const s = subjBtn.dataset.toggleSubject;
        if (state.openSubjects.has(s)) state.openSubjects.delete(s);
        else state.openSubjects.add(s);
        renderMenu();
        return;
      }
      const chBtn = e.target.closest('[data-open-chapter]');
      if (!chBtn) return;
      openChapter(chBtn.dataset.openChapter);
    });

    // Menu search
    const searchInput = document.getElementById('menu-search-input');
    const searchClear = document.getElementById('menu-search-clear');
    searchInput?.addEventListener('input', (e) => {
      state.menuSearch = e.target.value;
      searchClear?.classList.toggle('hidden', !state.menuSearch);
      renderMenu();
    });
    searchClear?.addEventListener('click', () => {
      state.menuSearch = '';
      if (searchInput) searchInput.value = '';
      searchClear.classList.add('hidden');
      renderMenu();
    });

    // Menu Revise-again deck
    document.getElementById('menu-revise-btn')?.addEventListener('click', () => {
      if (state.reviseOnly) {
        state.reviseOnly = false;
        filterStudyDeck(true);
        renderStudyScreen();
        closeMenu();
        return;
      }
      const activeRevise = state.activeCards.filter((c) => state.progress[c.id] === 'revise').length;
      if (activeRevise > 0) {
        state.reviseOnly = true;
        filterStudyDeck(true);
        showView('study');
        renderStudyScreen();
        closeMenu();
        return;
      }
      const firstReviseId = Object.keys(state.progress).find((id) => state.progress[id] === 'revise');
      if (firstReviseId) {
        const ch = manifest.chapters.find((c) => firstReviseId.startsWith(c.id + '-'));
        if (ch) {
          openChapter(ch.id, { reviseOnly: true });
          return;
        }
      }
      showToast('No cards marked for revision yet');
    });

    // Menu card-type filters
    document.getElementById('menu-type-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-type-filter]');
      if (!btn) return;
      state.typeFilter = btn.dataset.typeFilter;
      filterStudyDeck(true);
      showView('study');
      renderStudyScreen();
      renderMenu();
    });

    document.getElementById('menu-reset-type-btn')?.addEventListener('click', () => {
      state.typeFilter = 'all';
      state.reviseOnly = false;
      filterStudyDeck(true);
      renderStudyScreen();
      renderMenu();
    });

    // Dark mode switch inside menu
    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      safeSet(STORAGE.THEME, next);
      applyTheme(next);
    });

    // Menu tools
    document.getElementById('menu-cram-btn')?.addEventListener('click', () => {
      state.cramMode = !state.cramMode;
      showView('study');
      renderStudyScreen();
      closeMenu();
    });

    document.getElementById('menu-shuffle-btn')?.addEventListener('click', () => {
      for (let i = state.filteredCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.filteredCards[i], state.filteredCards[j]] = [state.filteredCards[j], state.filteredCards[i]];
      }
      state.currentIndex = 0;
      state.isFlipped = false;
      showView('study');
      renderStudyScreen();
      closeMenu();
      showToast('Deck shuffled');
    });

    document.getElementById('nav-books-btn')?.addEventListener('click', () => {
      closeMenu();
      showView('books');
    });

    document.getElementById('nav-analytics-btn')?.addEventListener('click', () => {
      closeMenu();
      showView('analytics');
    });

    document.querySelectorAll('[data-go-study]').forEach((b) => b.addEventListener('click', returnToStudy));

    // Study controls
    document.getElementById('study-reset-filter-btn')?.addEventListener('click', () => {
      state.reviseOnly = false;
      state.typeFilter = 'all';
      filterStudyDeck(true);
      renderStudyScreen();
    });

    document.getElementById('btn-know-it')?.addEventListener('click', () => markCurrentCard('know', 'right'));
    document.getElementById('btn-revise-again')?.addEventListener('click', () => markCurrentCard('revise', 'left'));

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
        showToast('Bookmark removed');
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

    document.getElementById('books-subject-filter')?.addEventListener('change', renderBooks);

    // Add Custom Card Modal
    const addModal = document.getElementById('add-card-modal');
    document.getElementById('open-add-card-btn')?.addEventListener('click', () => {
      closeMenu();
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
      if (state.activeChapterId === chId) openChapter(chId);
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
      state.celebratedUnits.clear();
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
        if (state.menuOpen) closeMenu();
        closeAdd();
        closeReset();
        return;
      }
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        if (state.menuOpen) closeMenu();
        else openMenu();
        return;
      }

      if (state.menuOpen || state.view !== 'study' || state.cramMode) return;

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

  // ==================== BOOTSTRAP: AUTO-OPEN LAST CARD OR TOP-PRIORITY UNIT ====================
  function handleInitialRoute() {
    const hash = window.location.hash || '';
    const m = hash.match(/^#study\/([a-z0-9-]+)(\/back)?$/i);
    if (m) {
      openChapter(m[1], { startFlipped: Boolean(m[2]) });
      return;
    }
    const initId = getInitialChapterId();
    if (initId) {
      openChapter(initId);
    } else {
      showView('study');
      openMenu();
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
