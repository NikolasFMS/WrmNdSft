/* Pure Vanilla JS Modular Application for «Тёплое с мягким»
 * Zero dependencies — step-by-step mobile-first flow, 100dvh single-screen modules,
 * hold-to-reveal hidden info, persistent non-repeating deck memory, Wake Lock,
 * independent sound/haptics controls, victory confetti celebration, and
 * strictly isolated GitHub Pages offline PWA + safe reinstall.
 */
(function () {
  "use strict";

  var DATA = window.TSM_DATA;
  if (!DATA) {
    console.error("TSM_DATA is missing. Ensure data.js is loaded before app.js.");
    return;
  }

  // Strictly isolated storage keys (safe for multi-app GitHub Pages hosting)
  var STORAGE_KEY = "tsm_vanilka_teploe_state_v1";
  var PAGE_KEY = "tsm_vanilka_teploe_page_v2";
  var LAST_PLAY_KEY = "tsm_vanilka_teploe_last_play_v2";
  var SETTINGS_KEY = "tsm_vanilka_teploe_settings_v1";
  var USED_DECK_KEY = "tsm_vanilka_teploe_used_cards_v1";
  var CACHE_PREFIX = "teploe-s-myagkim-vanilka-";

  var VALID_PAGES = [
    "home",
    "setup_mode",
    "setup_players",
    "handoff",
    "task",
    "board",
    "reveal",
    "scoring",
    "victory"
  ];
  var PLAY_PAGES = ["handoff", "task", "board", "reveal", "scoring"];
  var SPLIT_OPTIONS = [6, 5, 4, 3, 2, 1, 0];
  var PLAYER_DELTA_BUTTONS = [-1, 1, 2, 3];
  var COOP_TALK_DELTA_BUTTONS = [-1, 1, 2, 4, 6];
  var COOP_MIND_DELTA_BUTTONS = [-1, 1, 2, 3, 5];
  var MODE_ORDER = ["competitive", "coop_talk", "coop_mind"];

  // Inline crisp SVG icons
  var ICONS = {
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    arrowRight: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    lock: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    repeat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    shuffle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    dice: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/></svg>',
    reset: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    undo: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>',
    close: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    download: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    trophy: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    help: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    fingerprint: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>',
    home: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
  };

  var HERO_EMBLEM_SVG =
    '<svg class="home-emblem" viewBox="0 0 512 512" fill="none" aria-hidden="true">' +
    '  <defs>' +
    '    <linearGradient id="hBg" x1="64" y1="32" x2="448" y2="480" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#1A335C"/><stop offset="100%" stop-color="#0E1D36"/></linearGradient>' +
    '    <linearGradient id="hWarm" x1="120" y1="88" x2="360" y2="210" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFE066"/><stop offset="100%" stop-color="#F2B11C"/></linearGradient>' +
    '    <linearGradient id="hSoft" x1="140" y1="306" x2="380" y2="430" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F566A3"/><stop offset="100%" stop-color="#D42670"/></linearGradient>' +
    '  </defs>' +
    '  <rect width="512" height="512" rx="112" fill="url(#hBg)"/>' +
    '  <rect x="249" y="54" width="14" height="24" rx="7" fill="#FFE066"/>' +
    '  <rect x="148" y="84" width="14" height="24" rx="7" transform="rotate(-38 148 84)" fill="#F9CA48"/>' +
    '  <rect x="350" y="92" width="14" height="24" rx="7" transform="rotate(38 350 92)" fill="#F9CA48"/>' +
    '  <path d="M144 202C144 140.144 194.144 90 256 90C317.856 90 368 140.144 368 202H144Z" fill="url(#hWarm)"/>' +
    '  <circle cx="232" cy="144" r="18" fill="#FFF7D6" fill-opacity="0.48"/>' +
    '  <rect x="76" y="222" width="360" height="68" rx="34" fill="#FFFFFF"/>' +
    '  <rect x="254" y="234" width="4" height="44" rx="2" fill="#CBD5E1"/>' +
    '  <circle cx="118" cy="256" r="20" fill="#F2B11C"/>' +
    '  <circle cx="166" cy="256" r="20" fill="#F2B11C"/>' +
    '  <circle cx="298" cy="256" r="20" fill="#E1357E"/>' +
    '  <circle cx="346" cy="256" r="20" fill="#E1357E"/>' +
    '  <circle cx="394" cy="256" r="20" fill="#E1357E"/>' +
    '  <path d="M138 310H374C374 348 349 376 315 380C305 406 283 422 256 422C229 422 207 406 197 380C163 376 138 348 138 310Z" fill="url(#hSoft)"/>' +
    '</svg>';

  // ---------- Safe HTML Escaping ----------
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ---------- Settings & Persistent Used-Deck Memory ----------
  function loadSettings() {
    var defaults = {
      darkMode: false,
      keepScreenAwake: true,
      soundEnabled: true,
      hapticsEnabled: true
    };
    try {
      var raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return defaults;
      var parsed = JSON.parse(raw);
      return {
        darkMode: typeof parsed.darkMode === "boolean" ? parsed.darkMode : false,
        keepScreenAwake: typeof parsed.keepScreenAwake === "boolean" ? parsed.keepScreenAwake : true,
        soundEnabled: typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true,
        hapticsEnabled: typeof parsed.hapticsEnabled === "boolean" ? parsed.hapticsEnabled : true
      };
    } catch (e) {
      return defaults;
    }
  }

  function applyTheme() {
    var isDark = Boolean(settings.darkMode);
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var meta = document.getElementById("theme-color-meta");
    if (meta) {
      meta.setAttribute("content", isDark ? "#080F1E" : "#122340");
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
  }

  function loadUsedDeck() {
    try {
      var raw = localStorage.getItem(USED_DECK_KEY);
      if (!raw) return { taskIds: [], defIds: [] };
      var parsed = JSON.parse(raw);
      return {
        taskIds: Array.isArray(parsed.taskIds) ? parsed.taskIds : [],
        defIds: Array.isArray(parsed.defIds) ? parsed.defIds : []
      };
    } catch (e) {
      return { taskIds: [], defIds: [] };
    }
  }

  function saveUsedDeck() {
    try {
      localStorage.setItem(USED_DECK_KEY, JSON.stringify(usedDeck));
    } catch (e) {}
  }

  var settings = loadSettings();
  var usedDeck = loadUsedDeck();

  // ---------- Independent Web Audio & Haptics Engine ----------
  var audioCtx = null;

  function getAudioContext() {
    if (!audioCtx && typeof window !== "undefined") {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        try {
          audioCtx = new Ctx();
        } catch (e) {
          audioCtx = null;
        }
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function triggerVibrate(pattern) {
    if (!settings.hapticsEnabled) return;
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(pattern);
      }
    } catch (e) {}
  }

  function playDiscClick() {
    triggerVibrate(10);
    if (!settings.soundEnabled) return;
    var ctx = getAudioContext();
    if (!ctx) return;
    try {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(540, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.042);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.048);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.052);
    } catch (e) {}
  }

  function playLockSnap() {
    triggerVibrate([14, 24, 18]);
    if (!settings.soundEnabled) return;
    var ctx = getAudioContext();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.075);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    } catch (e) {}
  }

  function playCardFlip() {
    triggerVibrate([12, 18, 12]);
    if (!settings.soundEnabled) return;
    var ctx = getAudioContext();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(290, now);
      osc.frequency.exponentialRampToValueAtTime(460, now + 0.08);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {}
  }

  function playRevealChime() {
    triggerVibrate([20, 30, 42]);
    if (!settings.soundEnabled) return;
    var ctx = getAudioContext();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var notes = [523.25, 659.25, 783.99];
      for (var i = 0; i < notes.length; i++) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(notes[i], now + i * 0.065);
        gain.gain.setValueAtTime(0.09, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.22);
      }
    } catch (e) {}
  }

  function playVictoryFanfare() {
    triggerVibrate([30, 45, 30, 45, 90]);
    if (!settings.soundEnabled) return;
    var ctx = getAudioContext();
    if (!ctx) return;
    try {
      var now = ctx.currentTime;
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      var times = [0, 0.09, 0.18, 0.28, 0.42];
      var durs = [0.16, 0.16, 0.18, 0.24, 0.48];
      for (var i = 0; i < notes.length; i++) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = i === notes.length - 1 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(notes[i], now + times[i]);
        gain.gain.setValueAtTime(0.1, now + times[i]);
        gain.gain.exponentialRampToValueAtTime(0.001, now + times[i] + durs[i]);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + times[i]);
        osc.stop(now + times[i] + durs[i] + 0.03);
      }
    } catch (e) {}
  }

  // ---------- Non-Repeating Deck Helpers ----------
  function shuffleArray(items) {
    var arr = items.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildCardMap(list) {
    var map = {};
    for (var i = 0; i < list.length; i++) {
      map[list[i].id] = list[i];
    }
    return map;
  }

  function uniquePush(arr, id) {
    if (id && arr.indexOf(id) === -1) {
      arr.push(id);
    }
  }

  // Draws `count` fresh cards without repeating ANY previously used card until the full deck is exhausted
  function drawFreshCards(kind, count, allIds, excludeIds) {
    var usedList = kind === "task" ? usedDeck.taskIds : usedDeck.defIds;
    var excluded = excludeIds || [];
    var drawn = [];

    // Filter out deleted custom cards from usedList
    var validSet = {};
    for (var v = 0; v < allIds.length; v++) validSet[allIds[v]] = true;
    usedList = usedList.filter(function (id) { return validSet[id]; });

    while (drawn.length < count) {
      var unused = allIds.filter(function (id) {
        return usedList.indexOf(id) === -1 && drawn.indexOf(id) === -1 && excluded.indexOf(id) === -1;
      });

      if (unused.length === 0) {
        // Deck exhausted! Reset persistent memory (keeping currently visible/drawn cards marked used)
        usedList = drawn.slice();
        unused = allIds.filter(function (id) {
          return drawn.indexOf(id) === -1 && excluded.indexOf(id) === -1;
        });
        if (unused.length === 0) {
          unused = allIds.filter(function (id) { return drawn.indexOf(id) === -1; });
        }
      }

      var pool = shuffleArray(unused);
      var need = count - drawn.length;
      for (var i = 0; i < pool.length && drawn.length < count; i++) {
        drawn.push(pool[i]);
        uniquePush(usedList, pool[i]);
        if (drawn.length >= need + (count - need)) break;
      }
      if (pool.length === 0) break;
    }

    if (kind === "task") {
      usedDeck.taskIds = usedList;
    } else {
      usedDeck.defIds = usedList;
    }
    saveUsedDeck();
    return drawn;
  }

  function createDefaultPlayers() {
    var names = ["Аня", "Вова", "Маша", "Олег"];
    return names.map(function (name, idx) {
      return {
        id: "player-" + (idx + 1),
        name: name,
        color: DATA.PLAYER_COLORS[idx % DATA.PLAYER_COLORS.length].hex,
        score: 0
      };
    });
  }

  function buildBoardSlots(defIds, defMap) {
    var slots = [];
    for (var i = 0; i < 5; i++) {
      var leftCard = defMap[defIds[i * 2]] || DATA.BASE_DEFINITION_CARDS[i * 2];
      var rightCard = defMap[defIds[i * 2 + 1]] || DATA.BASE_DEFINITION_CARDS[i * 2 + 1];
      slots.push({
        slotIndex: i,
        leftCard: leftCard,
        rightCard: rightCard,
        leftCount: null,
        locked: false
      });
    }
    return slots;
  }

  function resetSlots(slots) {
    return slots.map(function (s) {
      return {
        slotIndex: s.slotIndex,
        leftCard: s.leftCard,
        rightCard: s.rightCard,
        leftCount: null,
        locked: false
      };
    });
  }

  function createInitialState(language, customTasks, customDefs) {
    var lang = language === "en" ? "en" : "ru";
    var cTasks = customTasks || [];
    var cDefs = customDefs || [];
    var allTasks = cTasks.concat(DATA.BASE_TASK_CARDS);
    var allDefs = cDefs.concat(DATA.BASE_DEFINITION_CARDS);
    var taskMap = buildCardMap(allTasks);
    var defMap = buildCardMap(allDefs);

    var firstTaskId = allTasks[0].id;
    var firstDefIds = allDefs.slice(0, 10).map(function (d) { return d.id; });
    var players = createDefaultPlayers();
    var mode = "competitive";

    return {
      language: lang,
      mode: mode,
      players: players,
      teamScore: 0,
      gameStarted: false,
      gameFinished: false,
      currentRound: 1,
      totalRounds: DATA.getRoundsForGame(mode, players.length),
      currentTurnInGame: 1,
      presenterIndex: 0,
      cardSide: "A",
      cardsUsedCount: 0,
      activeTaskCard: taskMap[firstTaskId] || DATA.BASE_TASK_CARDS[0],
      secretWordNumber: null,
      boardSlots: buildBoardSlots(firstDefIds, defMap),
      customTasks: cTasks,
      customDefinitions: cDefs,
      currentTurnDeltas: {},
      currentTurnTeamDelta: 0,
      scoringMode: "auto",
      autoGuessOrder: [],
      autoNobodyGuessed: false,
      autoCoopTalkSlot: null,
      autoCoopMindSlots: [],
      history: []
    };
  }

  function hydrateCards(parsed) {
    var baseTaskMap = buildCardMap(DATA.BASE_TASK_CARDS);
    var baseDefMap = buildCardMap(DATA.BASE_DEFINITION_CARDS);
    parsed.language = parsed.language === "en" ? "en" : "ru";
    parsed.cardSide = parsed.cardSide === "B" ? "B" : "A";
    parsed.cardsUsedCount =
      parsed.cardsUsedCount === 0 || parsed.cardsUsedCount === 1
        ? parsed.cardsUsedCount
        : parsed.cardSide === "B"
          ? 1
          : 0;
    parsed.activeTaskCard = baseTaskMap[parsed.activeTaskCard.id] || parsed.activeTaskCard;
    parsed.boardSlots = parsed.boardSlots.map(function (slot) {
      return {
        slotIndex: slot.slotIndex,
        leftCard: baseDefMap[slot.leftCard.id] || slot.leftCard,
        rightCard: baseDefMap[slot.rightCard.id] || slot.rightCard,
        leftCount: typeof slot.leftCount === "number" ? slot.leftCount : null,
        locked: Boolean(slot.locked)
      };
    });
    parsed.customTasks = Array.isArray(parsed.customTasks) ? parsed.customTasks : [];
    parsed.customDefinitions = Array.isArray(parsed.customDefinitions) ? parsed.customDefinitions : [];
    parsed.currentTurnDeltas = parsed.currentTurnDeltas || {};
    parsed.currentTurnTeamDelta = typeof parsed.currentTurnTeamDelta === "number" ? parsed.currentTurnTeamDelta : 0;
    parsed.scoringMode = parsed.scoringMode === "manual" ? "manual" : "auto";
    parsed.autoGuessOrder = Array.isArray(parsed.autoGuessOrder) ? parsed.autoGuessOrder : [];
    parsed.autoNobodyGuessed = Boolean(parsed.autoNobodyGuessed);
    parsed.autoCoopTalkSlot = typeof parsed.autoCoopTalkSlot === "number" ? parsed.autoCoopTalkSlot : null;
    parsed.autoCoopMindSlots = Array.isArray(parsed.autoCoopMindSlots) ? parsed.autoCoopMindSlots : [];
    parsed.history = Array.isArray(parsed.history) ? parsed.history : [];
    // Sync legacy soundEnabled into settings if present on first load
    if (typeof parsed.soundEnabled === "boolean" && !localStorage.getItem(SETTINGS_KEY)) {
      settings.soundEnabled = parsed.soundEnabled;
      saveSettings();
    }
    return parsed;
  }

  function loadSavedState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState("ru", [], []);
      var parsed = JSON.parse(raw);
      if (
        !parsed ||
        !Array.isArray(parsed.players) ||
        parsed.players.length < 2 ||
        !Array.isArray(parsed.boardSlots) ||
        parsed.boardSlots.length !== 5 ||
        !parsed.activeTaskCard
      ) {
        return createInitialState("ru", [], []);
      }
      return hydrateCards(parsed);
    } catch (e) {
      return createInitialState("ru", [], []);
    }
  }

  function loadStoredPage(key, allowed, fallback) {
    try {
      var saved = localStorage.getItem(key);
      if (saved && allowed.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return fallback;
  }

  // ---------- Runtime State ----------
  var state = loadSavedState();
  var activePage = loadStoredPage(PAGE_KEY, VALID_PAGES, "home");
  var lastPlayPage = loadStoredPage(LAST_PLAY_KEY, PLAY_PAGES, "handoff");

  // Guard invalid page state on boot
  if (PLAY_PAGES.indexOf(activePage) !== -1 && (!state.gameStarted || state.gameFinished)) {
    activePage = state.gameFinished ? "victory" : "home";
  }
  if (activePage === "victory" && !state.gameFinished) {
    activePage = "home";
  }

  var ui = {
    settingsOpen: false,
    settingsTab: "general",
    confirmType: null, // 'exit' | 'delete_match' | 'start_fresh' | 'manual_pick' | 'scoring_rules' | 'confirm_zero_turn' | 'reset_deck' | 'reinstall'
    iosModalOpen: false,
    taskHolding: false,
    boardHolding: false,
    revealOpened: false,
    justLockedSlot: -1,
    reinstalling: false
  };
  var allowIntentionalReload = false;

  // ---------- Screen Wake Lock Manager (Always Awake Setting) ----------
  var wakeLockSentinel = null;
  var wakeLockSupported =
    typeof navigator !== "undefined" &&
    "wakeLock" in navigator &&
    typeof navigator.wakeLock.request === "function";

  function releaseWakeLock() {
    var s = wakeLockSentinel;
    wakeLockSentinel = null;
    if (s) {
      try {
        s.release().catch(function () {});
      } catch (e) {}
    }
  }

  function syncWakeLock() {
    if (!settings.keepScreenAwake) {
      releaseWakeLock();
      return;
    }
    if (document.visibilityState !== "visible") return;
    if (wakeLockSentinel && !wakeLockSentinel.released) return;
    if (!wakeLockSupported) return;

    navigator.wakeLock
      .request("screen")
      .then(function (sentinel) {
        if (!settings.keepScreenAwake) {
          sentinel.release().catch(function () {});
          return;
        }
        wakeLockSentinel = sentinel;
        sentinel.addEventListener("release", function () {
          if (wakeLockSentinel === sentinel) wakeLockSentinel = null;
        });
      })
      .catch(function () {});
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") {
      syncWakeLock();
    }
  });

  // ---------- PWA Install State ----------
  var pwa = {
    deferredPrompt: null,
    isInstalled:
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      Boolean(window.navigator.standalone),
    isIOS:
      /iPad|iPhone|iPod/.test(window.navigator.userAgent) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1)
  };

  function canShowInstall() {
    if (pwa.isInstalled) return false;
    return Boolean(pwa.deferredPrompt) || pwa.isIOS;
  }

  // ---------- DOM References ----------
  var elLogoBtn = document.getElementById("logo-btn");
  var elBrandTitle = document.getElementById("brand-title");
  var elLangBtn = document.getElementById("lang-btn");
  var elSettingsBtn = document.getElementById("settings-btn");
  var elMain = document.getElementById("main-content");
  var elConfetti = document.getElementById("confetti-canvas");
  var elSettingsModal = document.getElementById("settings-modal");
  var elSettingsCard = document.getElementById("settings-modal-card");
  var elConfirmModal = document.getElementById("confirm-modal");
  var elConfirmCard = document.getElementById("confirm-modal-card");
  var elIosModal = document.getElementById("ios-modal");
  var elIosCard = document.getElementById("ios-modal-card");
  var elToast = document.getElementById("toast-bar");

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function savePage() {
    try {
      localStorage.setItem(PAGE_KEY, activePage);
      localStorage.setItem(LAST_PLAY_KEY, lastPlayPage);
    } catch (e) {}
  }

  function getT() {
    return DATA.getTranslations(state.language);
  }

  // ---------- Toast Notification ----------
  var toastTimer = null;
  var activeToastMsg = null;

  function showToast(msg, duration) {
    activeToastMsg = msg;
    renderToast();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      activeToastMsg = null;
      renderToast();
    }, duration || 2500);
  }

  function renderToast() {
    var t = getT();
    if (activeToastMsg) {
      elToast.textContent = activeToastMsg;
      elToast.classList.remove("hidden");
    } else if (!navigator.onLine) {
      elToast.textContent = t.offlineReadyText;
      elToast.classList.remove("hidden");
    } else {
      elToast.classList.add("hidden");
    }
  }

  // ---------- Victory Confetti Physics Engine ----------
  var confettiRaf = null;
  var confettiParticles = [];

  function stopConfetti() {
    if (confettiRaf) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = null;
    }
    confettiParticles = [];
    elConfetti.classList.add("hidden");
  }

  function spawnConfettiBurst(width, height, count) {
    var colors = ["#F5BF2B", "#E1357E", "#2563EB", "#10B981", "#FFFFFF", "#FF85B3"];
    for (var i = 0; i < count; i++) {
      var angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
      var speed = 6 + Math.random() * 10;
      confettiParticles.push({
        x: width * (0.2 + Math.random() * 0.6),
        y: height * (0.25 + Math.random() * 0.2),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        w: 7 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        color: colors[i % colors.length],
        alpha: 1,
        life: 0,
        maxLife: 110 + Math.random() * 70
      });
    }
  }

  function startConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    stopConfetti();
    var ctx = elConfetti.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = window.innerWidth;
    var height = window.innerHeight;
    elConfetti.width = Math.round(width * dpr);
    elConfetti.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    elConfetti.classList.remove("hidden");

    spawnConfettiBurst(width, height, 75);
    setTimeout(function () {
      if (activePage === "victory") {
        spawnConfettiBurst(window.innerWidth, window.innerHeight, 55);
      }
    }, 450);

    function step() {
      ctx.clearRect(0, 0, width, height);
      var alive = 0;
      for (var i = 0; i < confettiParticles.length; i++) {
        var p = confettiParticles[i];
        p.life++;
        if (p.life > p.maxLife) continue;
        alive++;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.alpha = p.life > p.maxLife * 0.72 ? Math.max(0, 1 - (p.life - p.maxLife * 0.72) / (p.maxLife * 0.28)) : 1;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive > 0 && activePage === "victory") {
        confettiRaf = requestAnimationFrame(step);
      } else {
        stopConfetti();
      }
    }

    confettiRaf = requestAnimationFrame(step);
  }

  // ---------- Navigation ----------
  function setPage(nextPage) {
    cancelHold();
    ui.taskHolding = false;
    ui.boardHolding = false;
    ui.justLockedSlot = -1;

    if (PLAY_PAGES.indexOf(nextPage) !== -1) {
      lastPlayPage = nextPage;
    }
    if (nextPage !== "victory") {
      stopConfetti();
    }

    activePage = nextPage;
    savePage();
    renderAll();

    if (nextPage === "victory") {
      startConfetti();
    }
  }

  function findActiveSlotIndex() {
    for (var i = 0; i < state.boardSlots.length; i++) {
      if (!state.boardSlots[i].locked) return i;
    }
    return -1;
  }

  function formatDelta(val) {
    return val > 0 ? "+" + val : String(val);
  }

  function hasActiveMatch() {
    return Boolean(state.gameStarted && !state.gameFinished);
  }

  // ---------- Core Game Actions ----------
  function toggleLanguage() {
    triggerVibrate(8);
    state.language = state.language === "ru" ? "en" : "ru";
    saveState();
    renderAll();
  }

  function setMode(mode) {
    triggerVibrate(10);
    state.mode = mode;
    if (mode === "competitive" && state.players.length < 3) {
      var prefix = state.language === "en" ? "Player" : "Игрок";
      state.players.push({
        id: "player-" + Date.now(),
        name: prefix + " " + (state.players.length + 1),
        color: DATA.PLAYER_COLORS[state.players.length % DATA.PLAYER_COLORS.length].hex,
        score: 0
      });
    }
    state.totalRounds = DATA.getRoundsForGame(state.mode, state.players.length);
    saveState();
    renderMain();
  }

  function addPlayer() {
    if (state.players.length >= 8) return;
    triggerVibrate(10);
    var used = {};
    for (var i = 0; i < state.players.length; i++) used[state.players[i].color] = true;
    var nextColor = DATA.PLAYER_COLORS[state.players.length % DATA.PLAYER_COLORS.length].hex;
    for (var c = 0; c < DATA.PLAYER_COLORS.length; c++) {
      if (!used[DATA.PLAYER_COLORS[c].hex]) {
        nextColor = DATA.PLAYER_COLORS[c].hex;
        break;
      }
    }
    var prefix = state.language === "en" ? "Player" : "Игрок";
    state.players.push({
      id: "player-" + Date.now() + "-" + state.players.length,
      name: prefix + " " + (state.players.length + 1),
      color: nextColor,
      score: 0
    });
    state.totalRounds = DATA.getRoundsForGame(state.mode, state.players.length);
    saveState();
    renderMain();
    var listEl = document.getElementById("players-list-scroll");
    if (listEl) listEl.scrollTop = listEl.scrollHeight;
  }

  function removePlayer(id) {
    var minPlayers = state.mode === "competitive" ? 3 : 2;
    if (state.players.length <= minPlayers) return;
    triggerVibrate(8);
    state.players = state.players.filter(function (p) { return p.id !== id; });
    state.presenterIndex = state.presenterIndex % state.players.length;
    state.totalRounds = DATA.getRoundsForGame(state.mode, state.players.length);
    saveState();
    renderMain();
  }

  function cyclePlayerColor(id) {
    triggerVibrate(8);
    for (var i = 0; i < state.players.length; i++) {
      if (state.players[i].id === id) {
        var idx = -1;
        for (var c = 0; c < DATA.PLAYER_COLORS.length; c++) {
          if (DATA.PLAYER_COLORS[c].hex === state.players[i].color) {
            idx = c;
            break;
          }
        }
        state.players[i].color = DATA.PLAYER_COLORS[(idx + 1) % DATA.PLAYER_COLORS.length].hex;
        break;
      }
    }
    saveState();
    renderMain();
  }

  function startNewGame() {
    var allTasks = state.customTasks.concat(DATA.BASE_TASK_CARDS);
    var allDefs = state.customDefinitions.concat(DATA.BASE_DEFINITION_CARDS);
    var taskMap = buildCardMap(allTasks);
    var defMap = buildCardMap(allDefs);

    var taskDrawn = drawFreshCards(
      "task",
      1,
      allTasks.map(function (t) { return t.id; }),
      []
    );
    var defDrawn = drawFreshCards(
      "def",
      10,
      allDefs.map(function (d) { return d.id; }),
      []
    );

    var prefix = state.language === "en" ? "Player" : "Игрок";
    state.players = state.players.map(function (p, idx) {
      return {
        id: p.id,
        name: (p.name || "").trim() || prefix + " " + (idx + 1),
        color: p.color,
        score: 0
      };
    });

    state.teamScore = 0;
    state.gameStarted = true;
    state.gameFinished = false;
    state.currentRound = 1;
    state.totalRounds = DATA.getRoundsForGame(state.mode, state.players.length);
    state.currentTurnInGame = 1;
    state.presenterIndex = 0;
    state.cardSide = "A";
    state.cardsUsedCount = 0;
    state.activeTaskCard = taskMap[taskDrawn[0]] || DATA.BASE_TASK_CARDS[0];
    state.secretWordNumber = null;
    state.boardSlots = buildBoardSlots(defDrawn, defMap);
    state.currentTurnDeltas = {};
    state.currentTurnTeamDelta = 0;
    state.autoGuessOrder = [];
    state.autoNobodyGuessed = false;
    state.autoCoopTalkSlot = null;
    state.autoCoopMindSlots = [];
    state.history = [];
    ui.revealOpened = false;

    playCardFlip();
    saveState();
    setPage("handoff");
  }

  function deleteSavedMatch(goHome) {
    state.players = state.players.map(function (p) {
      return { id: p.id, name: p.name, color: p.color, score: 0 };
    });
    state.teamScore = 0;
    state.gameStarted = false;
    state.gameFinished = false;
    state.currentRound = 1;
    state.totalRounds = DATA.getRoundsForGame(state.mode, state.players.length);
    state.currentTurnInGame = 1;
    state.presenterIndex = 0;
    state.cardSide = "A";
    state.cardsUsedCount = 0;
    state.secretWordNumber = null;
    state.boardSlots = resetSlots(state.boardSlots);
    state.currentTurnDeltas = {};
    state.currentTurnTeamDelta = 0;
    state.autoGuessOrder = [];
    state.autoNobodyGuessed = false;
    state.autoCoopTalkSlot = null;
    state.autoCoopMindSlots = [];
    state.history = [];
    ui.revealOpened = false;
    lastPlayPage = "handoff";

    saveState();
    savePage();
    if (goHome) {
      setPage("home");
    }
  }

  function drawNewTaskCard() {
    var allTasks = state.customTasks.concat(DATA.BASE_TASK_CARDS);
    var taskMap = buildCardMap(allTasks);
    var drawn = drawFreshCards(
      "task",
      1,
      allTasks.map(function (t) { return t.id; }),
      [state.activeTaskCard.id]
    );
    state.activeTaskCard = taskMap[drawn[0]] || DATA.BASE_TASK_CARDS[0];
    state.secretWordNumber = null;
    state.boardSlots = resetSlots(state.boardSlots);
    ui.revealOpened = false;
    playCardFlip();
    saveState();
    renderMain();
  }

  function flipCardsSide() {
    state.cardSide = state.cardSide === "A" ? "B" : "A";
    state.secretWordNumber = null;
    state.boardSlots = resetSlots(state.boardSlots);
    ui.revealOpened = false;
    playCardFlip();
    saveState();
    renderMain();
  }

  function drawRandomSecretWord() {
    var prev = state.secretWordNumber;
    var next = Math.floor(Math.random() * 5) + 1;
    if (prev !== null && next === prev) {
      next = (next % 5) + 1;
    }
    state.secretWordNumber = next;
    ui.revealOpened = false;
    playLockSnap();
    saveState();
    renderMain();
  }

  function selectSecretWord(num) {
    state.secretWordNumber = num;
    ui.revealOpened = false;
    playLockSnap();
    saveState();
    renderMain();
  }

  function setSlotDiscSplit(slotIndex, leftCount) {
    var slot = state.boardSlots[slotIndex];
    if (!slot || slot.locked) return;
    if (slot.leftCount === leftCount) return;
    slot.leftCount = leftCount;
    playDiscClick();
    saveState();
    updateBoardActiveSlotDOM(slotIndex);
  }

  function lockActiveSlot() {
    var idx = findActiveSlotIndex();
    if (idx === -1) return;
    var slot = state.boardSlots[idx];
    if (!slot || slot.leftCount === null) return;
    slot.locked = true;
    ui.justLockedSlot = idx;
    playLockSnap();
    saveState();
    renderMain();
  }

  function unlockLastSlot() {
    var lastIdx = -1;
    for (var i = state.boardSlots.length - 1; i >= 0; i--) {
      if (state.boardSlots[i].locked) {
        lastIdx = i;
        break;
      }
    }
    if (lastIdx === -1) return;
    state.boardSlots[lastIdx].locked = false;
    ui.justLockedSlot = -1;
    triggerVibrate(10);
    saveState();
    renderMain();
  }

  function adjustPlayerTurnScore(playerId, delta) {
    for (var i = 0; i < state.players.length; i++) {
      var p = state.players[i];
      if (p.id === playerId) {
        var nextScore = Math.max(0, p.score + delta);
        var actualDelta = nextScore - p.score;
        if (actualDelta === 0) return;
        p.score = nextScore;
        state.currentTurnDeltas[playerId] = (state.currentTurnDeltas[playerId] || 0) + actualDelta;
        playDiscClick();
        saveState();
        renderMain();
        return;
      }
    }
  }

  function adjustTeamTurnScore(delta) {
    var nextScore = Math.max(0, state.teamScore + delta);
    var actualDelta = nextScore - state.teamScore;
    if (actualDelta === 0) return;
    state.teamScore = nextScore;
    state.currentTurnTeamDelta += actualDelta;
    playDiscClick();
    saveState();
    renderMain();
  }

  var COOP_TALK_SLOTS = [6, 4, 2, 1, 0];

  function revertTurnDeltasToBaseline() {
    if (state.mode === "competitive") {
      for (var i = 0; i < state.players.length; i++) {
        var p = state.players[i];
        var d = state.currentTurnDeltas[p.id] || 0;
        p.score = Math.max(0, p.score - d);
      }
      state.currentTurnDeltas = {};
    } else {
      state.teamScore = Math.max(0, state.teamScore - state.currentTurnTeamDelta);
      state.currentTurnTeamDelta = 0;
    }
  }

  function applyAutoScoringToState() {
    revertTurnDeltasToBaseline();

    if (state.mode === "competitive") {
      var bonuses = DATA.getYellowBoardBonuses(state.players.length);
      var presenter = state.players[state.presenterIndex];
      var guesserCount = Math.max(1, state.players.length - 1);
      var newDeltas = {};

      // Clean order against valid non-presenter player IDs
      var validOrder = [];
      for (var o = 0; o < state.autoGuessOrder.length; o++) {
        var gid = state.autoGuessOrder[o];
        if (presenter && gid === presenter.id) continue;
        var exists = state.players.some(function (pl) { return pl.id === gid; });
        if (exists && validOrder.indexOf(gid) === -1) validOrder.push(gid);
      }
      state.autoGuessOrder = validOrder;

      for (var i = 0; i < validOrder.length; i++) {
        var bonus = bonuses[Math.min(i, bonuses.length - 1)];
        newDeltas[validOrder[i]] = bonus;
      }

      if (presenter) {
        if (validOrder.length > 0) {
          newDeltas[presenter.id] = validOrder.length + (validOrder.length >= guesserCount ? 1 : 0);
        } else if (state.autoNobodyGuessed) {
          newDeltas[presenter.id] = -1;
        }
      }

      for (var k = 0; k < state.players.length; k++) {
        var pl = state.players[k];
        var want = newDeltas[pl.id] || 0;
        if (want !== 0) {
          var nextScore = Math.max(0, pl.score + want);
          var actual = nextScore - pl.score;
          pl.score = nextScore;
          if (actual !== 0) {
            state.currentTurnDeltas[pl.id] = actual;
          }
        }
      }
    } else if (state.mode === "coop_talk") {
      var deltaTalk =
        state.autoCoopTalkSlot !== null && COOP_TALK_SLOTS[state.autoCoopTalkSlot] !== undefined
          ? COOP_TALK_SLOTS[state.autoCoopTalkSlot]
          : 0;
      state.teamScore = Math.max(0, state.teamScore + deltaTalk);
      state.currentTurnTeamDelta = deltaTalk;
    } else {
      var mindBonuses = DATA.getYellowBoardBonuses(state.players.length);
      var sumMind = 0;
      for (var m = 0; m < state.autoCoopMindSlots.length; m++) {
        var idx = state.autoCoopMindSlots[m];
        if (idx >= 0 && idx < mindBonuses.length) {
          sumMind += mindBonuses[idx];
        }
      }
      state.teamScore = Math.max(0, state.teamScore + sumMind);
      state.currentTurnTeamDelta = sumMind;
    }
  }

  function setScoringMode(mode) {
    if (mode !== "auto" && mode !== "manual") return;
    if (state.scoringMode === mode) return;
    triggerVibrate(8);
    state.scoringMode = mode;
    if (mode === "auto") {
      applyAutoScoringToState();
    }
    saveState();
    renderMain();
  }

  function toggleAutoGuesser(playerId) {
    var presenter = state.players[state.presenterIndex];
    if (presenter && presenter.id === playerId) return;
    state.autoNobodyGuessed = false;
    var idx = state.autoGuessOrder.indexOf(playerId);
    if (idx === -1) {
      state.autoGuessOrder.push(playerId);
      playLockSnap();
    } else {
      state.autoGuessOrder.splice(idx, 1);
      playDiscClick();
    }
    applyAutoScoringToState();
    saveState();
    renderMain();
  }

  function toggleAutoNobody() {
    if (state.mode === "competitive") {
      state.autoNobodyGuessed = !state.autoNobodyGuessed;
      if (state.autoNobodyGuessed) {
        state.autoGuessOrder = [];
      }
    } else if (state.mode === "coop_mind") {
      state.autoNobodyGuessed = !state.autoNobodyGuessed;
      if (state.autoNobodyGuessed) {
        state.autoCoopMindSlots = [];
      }
    }
    playDiscClick();
    applyAutoScoringToState();
    saveState();
    renderMain();
  }

  function selectAutoTalkSlot(slotIdx) {
    state.autoCoopTalkSlot = state.autoCoopTalkSlot === slotIdx ? null : slotIdx;
    playLockSnap();
    applyAutoScoringToState();
    saveState();
    renderMain();
  }

  function toggleAutoMindSlot(slotIdx) {
    state.autoNobodyGuessed = false;
    var idx = state.autoCoopMindSlots.indexOf(slotIdx);
    if (idx === -1) {
      state.autoCoopMindSlots.push(slotIdx);
      playLockSnap();
    } else {
      state.autoCoopMindSlots.splice(idx, 1);
      playDiscClick();
    }
    applyAutoScoringToState();
    saveState();
    renderMain();
  }

  function resetCurrentTurnDeltas() {
    playCardFlip();
    revertTurnDeltasToBaseline();
    state.autoGuessOrder = [];
    state.autoNobodyGuessed = false;
    state.autoCoopTalkSlot = null;
    state.autoCoopMindSlots = [];
    saveState();
    renderMain();
  }

  function completeTurnAndAdvance() {
    var presenter = state.players[state.presenterIndex];
    var words = DATA.getTaskWords(state.activeTaskCard, state.cardSide, state.language);
    var secretWord =
      state.secretWordNumber !== null
        ? words[state.secretWordNumber - 1] || "#" + state.secretWordNumber
        : "—";

    var pointsSummary = "0";
    if (state.mode === "competitive") {
      var sum = 0;
      var keys = Object.keys(state.currentTurnDeltas);
      for (var k = 0; k < keys.length; k++) sum += state.currentTurnDeltas[keys[k]] || 0;
      pointsSummary = (sum > 0 ? "+" : "") + sum;
    } else {
      pointsSummary = (state.currentTurnTeamDelta > 0 ? "+" : "") + state.currentTurnTeamDelta;
    }

    state.history.unshift({
      turnNumber: state.currentTurnInGame,
      roundNumber: state.currentRound,
      presenterName: presenter ? presenter.name : "—",
      secretWord: secretWord,
      cardSide: state.cardSide,
      pointsSummary: pointsSummary
    });

    ui.revealOpened = false;
    state.autoGuessOrder = [];
    state.autoNobodyGuessed = false;
    state.autoCoopTalkSlot = null;
    state.autoCoopMindSlots = [];
    var totalTurns = state.totalRounds * state.players.length;

    if (state.currentTurnInGame >= totalTurns) {
      state.currentTurnDeltas = {};
      state.currentTurnTeamDelta = 0;
      state.gameFinished = true;
      saveState();
      playVictoryFanfare();
      setPage("victory");
      return;
    }

    var nextTurn = state.currentTurnInGame + 1;
    var nextPresenterIndex = (state.presenterIndex + 1) % state.players.length;
    var nextRound = Math.floor((nextTurn - 1) / state.players.length) + 1;

    if (state.cardsUsedCount === 0) {
      state.currentTurnInGame = nextTurn;
      state.currentRound = nextRound;
      state.presenterIndex = nextPresenterIndex;
      state.cardSide = state.cardSide === "A" ? "B" : "A";
      state.cardsUsedCount = 1;
      state.secretWordNumber = null;
      state.boardSlots = resetSlots(state.boardSlots);
      state.currentTurnDeltas = {};
      state.currentTurnTeamDelta = 0;
    } else {
      var allTasks = state.customTasks.concat(DATA.BASE_TASK_CARDS);
      var allDefs = state.customDefinitions.concat(DATA.BASE_DEFINITION_CARDS);
      var taskMap = buildCardMap(allTasks);
      var defMap = buildCardMap(allDefs);

      var taskDrawn = drawFreshCards(
        "task",
        1,
        allTasks.map(function (t) { return t.id; }),
        [state.activeTaskCard.id]
      );
      var currentDefIds = [];
      for (var i = 0; i < state.boardSlots.length; i++) {
        currentDefIds.push(state.boardSlots[i].leftCard.id);
        currentDefIds.push(state.boardSlots[i].rightCard.id);
      }
      var defDrawn = drawFreshCards(
        "def",
        10,
        allDefs.map(function (d) { return d.id; }),
        currentDefIds
      );

      state.currentTurnInGame = nextTurn;
      state.currentRound = nextRound;
      state.presenterIndex = nextPresenterIndex;
      state.cardSide = "A";
      state.cardsUsedCount = 0;
      state.activeTaskCard = taskMap[taskDrawn[0]] || DATA.BASE_TASK_CARDS[0];
      state.secretWordNumber = null;
      state.boardSlots = buildBoardSlots(defDrawn, defMap);
      state.currentTurnDeltas = {};
      state.currentTurnTeamDelta = 0;
    }

    playCardFlip();
    saveState();
    setPage("handoff");
  }

  function resetDeckMemory() {
    usedDeck = { taskIds: [], defIds: [] };
    saveUsedDeck();
    playCardFlip();
    showToast(getT().deckResetToast);
    renderModals();
  }

  function addCustomDefinitionCard(sideA, sideB) {
    var card = {
      id: "custom-def-" + Date.now(),
      sideA: sideA,
      sideB: sideB,
      isCustom: true
    };
    state.customDefinitions.unshift(card);
    saveState();
    showToast(getT().defSavedToast);
    renderSettingsModal();
  }

  function addCustomTaskCard(sideA, sideB) {
    var card = {
      id: "custom-task-" + Date.now(),
      sideA: sideA,
      sideB: sideB,
      isCustom: true
    };
    state.customTasks.unshift(card);
    saveState();
    showToast(getT().taskSavedToast);
    renderSettingsModal();
  }

  function deleteCustomCard(type, id) {
    if (type === "task") {
      state.customTasks = state.customTasks.filter(function (c) { return c.id !== id; });
      usedDeck.taskIds = usedDeck.taskIds.filter(function (cid) { return cid !== id; });
    } else {
      state.customDefinitions = state.customDefinitions.filter(function (c) { return c.id !== id; });
      usedDeck.defIds = usedDeck.defIds.filter(function (cid) { return cid !== id; });
    }
    saveState();
    saveUsedDeck();
    renderSettingsModal();
  }

  // ---------- Safe App Reinstall (Preserves Saves & Other GitHub Pages Apps) ----------
  function reinstallApp() {
    if (!navigator.onLine) {
      ui.confirmType = null;
      renderModals();
      return;
    }
    triggerVibrate([16, 26, 20]);
    ui.reinstalling = true;
    allowIntentionalReload = true;
    renderModals();

    // Flush latest state before reload so zero data can ever be lost
    saveState();
    savePage();
    saveSettings();
    saveUsedDeck();

    var tasks = [];
    try {
      if ("serviceWorker" in navigator) {
        tasks.push(
          navigator.serviceWorker
            .getRegistration("./")
            .then(function (reg) {
              return reg ? reg.unregister() : false;
            })
            .catch(function () {})
        );
      }
      if ("caches" in window) {
        tasks.push(
          caches
            .keys()
            .then(function (keys) {
              return Promise.all(
                keys
                  .filter(function (k) { return k.indexOf(CACHE_PREFIX) === 0; })
                  .map(function (k) { return caches.delete(k); })
              );
            })
            .catch(function () {})
        );
      }
    } catch (e) {}

    Promise.all(tasks).finally(function () {
      window.location.reload();
    });
  }

  // ---------- PWA Install Trigger ----------
  function triggerInstall() {
    if (pwa.deferredPrompt) {
      var ev = pwa.deferredPrompt;
      pwa.deferredPrompt = null;
      ev.prompt();
      ev.userChoice
        .then(function (choice) {
          if (choice && choice.outcome === "accepted") {
            pwa.isInstalled = true;
          }
          renderAll();
        })
        .catch(function () {
          renderAll();
        });
    } else if (pwa.isIOS) {
      ui.settingsOpen = false;
      ui.confirmType = null;
      ui.iosModalOpen = true;
      renderModals();
    }
  }

  // ---------- Hold-to-Confirm / Hold-to-Reveal Engine ----------
  var holdState = {
    active: false,
    mode: null, // 'handoff_confirm' | 'pick_word' | 'board_peek' | 'board_reveal' | 'reveal_open'
    el: null,
    rafId: null,
    startTime: 0,
    duration: 0,
    triggered: false
  };

  function cancelHold(fromRelease) {
    if (!holdState.active) return;
    if (holdState.rafId) cancelAnimationFrame(holdState.rafId);

    var mode = holdState.mode;
    var el = holdState.el;
    var wasTriggered = holdState.triggered;
    var elapsed = performance.now() - holdState.startTime;

    holdState.active = false;
    holdState.mode = null;
    holdState.el = null;
    holdState.rafId = null;
    holdState.triggered = false;

    if (el) {
      el.classList.remove("is-holding");
      var fill = el.querySelector(".hold-btn-fill");
      if (fill) fill.style.transform = "scaleX(0)";
    }

    if (mode === "board_peek" && ui.boardHolding) {
      ui.boardHolding = false;
      updateBoardPeekVisual(false);
    } else if (fromRelease && !wasTriggered && mode === "pick_word" && elapsed < 380 && el) {
      var tappedNum = Number(el.getAttribute("data-task-word-num"));
      if (tappedNum && tappedNum !== state.secretWordNumber) {
        showToast(getT().holdWordShorterToast, 1800);
      }
    }
  }

  function updateBoardPeekVisual(revealed) {
    var items = elMain.querySelectorAll("[data-board-word-num]");
    for (var i = 0; i < items.length; i++) {
      var num = Number(items[i].getAttribute("data-board-word-num"));
      if (revealed && num === state.secretWordNumber) {
        items[i].classList.add("is-secret-lit");
      } else {
        items[i].classList.remove("is-secret-lit");
      }
    }
  }

  function startHold(el, mode) {
    cancelHold(false);
    holdState.active = true;
    holdState.mode = mode;
    holdState.el = el;
    holdState.startTime = performance.now();
    if (mode === "board_peek") holdState.duration = 200;
    else if (mode === "pick_word") holdState.duration = 420;
    else if (mode === "handoff_confirm") holdState.duration = 550;
    else holdState.duration = 620; // 'board_reveal' | 'reveal_open'
    holdState.triggered = false;

    el.classList.add("is-holding");
    triggerVibrate(8);

    var fill = el.querySelector(".hold-btn-fill");

    function tick(now) {
      if (!holdState.active) return;
      var elapsed = now - holdState.startTime;
      var ratio = Math.min(1, elapsed / holdState.duration);
      if (fill) {
        fill.style.transform = "scaleX(" + ratio.toFixed(3) + ")";
      }

      if (ratio >= 1 && !holdState.triggered) {
        holdState.triggered = true;
        if (mode === "handoff_confirm") {
          cancelHold(false);
          playLockSnap();
          setPage("task");
          return;
        } else if (mode === "pick_word") {
          var wordNum = Number(el.getAttribute("data-task-word-num"));
          cancelHold(false);
          if (wordNum >= 1 && wordNum <= 5) {
            selectSecretWord(wordNum);
          }
          return;
        } else if (mode === "board_peek") {
          ui.boardHolding = true;
          triggerVibrate(14);
          updateBoardPeekVisual(true);
        } else if (mode === "board_reveal") {
          cancelHold(false);
          ui.revealOpened = true;
          playRevealChime();
          setPage("reveal");
          return;
        } else if (mode === "reveal_open") {
          cancelHold(false);
          ui.revealOpened = true;
          playRevealChime();
          renderMain();
          return;
        }
        return;
      }

      if (!holdState.triggered) {
        holdState.rafId = requestAnimationFrame(tick);
      }
    }

    holdState.rafId = requestAnimationFrame(tick);
  }

  // ---------- Render Header ----------
  function renderHeader() {
    var t = getT();
    document.documentElement.lang = state.language;
    document.title =
      state.language === "en"
        ? "Warm & Soft — Digital Board Companion"
        : "Тёплое с мягким — Цифровой планшет";

    elBrandTitle.textContent = t.brand;
    elLogoBtn.setAttribute("aria-label", t.brand);
    elLangBtn.textContent = state.language === "ru" ? "RU" : "EN";
    elLangBtn.setAttribute(
      "aria-label",
      state.language === "ru" ? "Switch to English" : "Переключить на русский"
    );
    elSettingsBtn.setAttribute("aria-label", t.settingsTitle);
  }

  // ---------- Screen 1: Home ----------
  function renderHomeScreen() {
    var t = getT();
    var totalTasks = DATA.BASE_TASK_CARDS.length + state.customTasks.length;
    var totalDefs = DATA.BASE_DEFINITION_CARDS.length + state.customDefinitions.length;
    var active = hasActiveMatch();
    var presenter = state.players[state.presenterIndex];
    var totalTurns = state.totalRounds * state.players.length;

    var activeCardHtml = "";
    if (active) {
      activeCardHtml =
        '<div class="saved-match-card">' +
        '  <div class="saved-match-top">' +
        '    <div style="min-width:0;">' +
        '      <div class="saved-match-kicker">' + escapeHtml(t.activeGameLabel) + "</div>" +
        '      <div class="saved-match-title">' + escapeHtml(t.modes[state.mode].title) + "</div>" +
        '      <div class="muted-text tabular" style="margin-top:3px;">' +
        escapeHtml(t.turn) + " " + state.currentTurnInGame + "/" + totalTurns + " · " +
        escapeHtml(t.presenter) + ": " + escapeHtml(presenter ? presenter.name : "") +
        "      </div>" +
        "    </div>" +
        '    <span class="mono" style="font-size:12px;font-weight:800;color:var(--text-strong);">' + state.players.length + " " + escapeHtml(DATA.pluralize(state.players.length, "player", state.language)) + "</span>" +
        "  </div>" +
        '  <div class="saved-match-actions">' +
        '    <button type="button" class="btn btn-soft btn-lg btn-continue" data-action="continue-game">' +
        ICONS.play +
        "      <span>" + escapeHtml(t.continueGame) + "</span>" +
        "    </button>" +
        '    <button type="button" class="btn btn-danger btn-delete-match" data-action="ask-delete-match" aria-label="' + escapeHtml(t.deleteSavedGame) + '" title="' + escapeHtml(t.deleteSavedGame) + '">' +
        ICONS.trash +
        "    </button>" +
        "  </div>" +
        "</div>";
    }

    var startBtnHtml = active
      ? '<button type="button" class="btn btn-navy btn-full btn-lg" data-action="home-start-new">' +
        ICONS.plus +
        "  <span>" + escapeHtml(t.startNewGame) + "</span>" +
        "</button>"
      : '<button type="button" class="btn btn-soft btn-full btn-lg" data-action="home-start-new">' +
        ICONS.play +
        "  <span>" + escapeHtml(t.startNewGame) + "</span>" +
        "</button>";

    var installBtnHtml = canShowInstall()
      ? '<button type="button" class="btn btn-outline btn-full btn-sm" data-action="pwa-install">' +
        ICONS.download +
        "  <span>" + escapeHtml(pwa.deferredPrompt ? t.installAppBtn : t.installIOSBtn) + "</span>" +
        "</button>"
      : "";

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="home-layout">' +
      '    <section class="home-hero">' +
      HERO_EMBLEM_SVG +
      '      <h1 class="home-title">' + escapeHtml(t.brand) + "</h1>" +
      '      <p class="home-subtitle">' + escapeHtml(t.homeSubtitle) + "</p>" +
      '      <div class="home-deck-meta tabular">' +
      "        <span>" + totalTasks + " " + escapeHtml(DATA.pluralize(totalTasks, "card", state.language)) + "</span>" +
      '        <span aria-hidden="true">·</span>' +
      "        <span>" + totalDefs + " " + escapeHtml(t.defDeckCardTitle.toLowerCase()) + "</span>" +
      "      </div>" +
      "    </section>" +
      '    <section class="home-actions-col">' +
      activeCardHtml +
      startBtnHtml +
      installBtnHtml +
      "    </section>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 2: Setup Mode (Step 1 of 2) ----------
  function renderSetupModeScreen() {
    var t = getT();
    var modesHtml = MODE_ORDER.map(function (modeId) {
      var m = t.modes[modeId];
      var selected = state.mode === modeId;
      return (
        '<button type="button" class="mode-card' + (selected ? " is-selected" : "") + '" data-action="set-mode" data-mode="' + modeId + '">' +
        '  <div class="mode-card-head">' +
        '    <span class="mode-card-title">' + escapeHtml(m.title) + "</span>" +
        '    <span class="mode-card-hint">' + escapeHtml(m.playersHint) + "</span>" +
        "  </div>" +
        '  <p class="mode-card-desc">' + escapeHtml(m.summary) + "</p>" +
        "</button>"
      );
    }).join("");

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="screen-meta-bar">' +
      '    <div class="meta-line"><strong>' + escapeHtml(t.stepPrefix) + " 1 " + escapeHtml(t.ofWord) + " 2</strong><span>·</span><span>" + escapeHtml(t.setupModeTitle) + "</span></div>" +
      '    <div class="step-dots" aria-hidden="true"><span class="step-dot is-active"></span><span class="step-dot"></span></div>' +
      "  </div>" +
      '  <h1 class="page-heading">' + escapeHtml(t.setupModeTitle) + "</h1>" +
      '  <div class="modes-grid">' + modesHtml + "</div>" +
      '  <div class="screen-footer">' +
      '    <div class="footer-row">' +
      '      <button type="button" class="btn btn-neutral btn-back" data-action="goto" data-page="home">' + ICONS.arrowLeft + "<span>" + escapeHtml(t.backBtn) + "</span></button>" +
      '      <button type="button" class="btn btn-navy btn-primary-grow" data-action="goto" data-page="setup_players"><span>' + escapeHtml(t.nextToPlayersBtn) + "</span>" + ICONS.arrowRight + "</button>" +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 3: Setup Players (Step 2 of 2) ----------
  function renderSetupPlayersScreen() {
    var t = getT();
    var minPlayers = state.mode === "competitive" ? 3 : 2;
    var roundsCount = DATA.getRoundsForGame(state.mode, state.players.length);
    var totalTurns = roundsCount * state.players.length;
    var yellowBonuses = DATA.getYellowBoardBonuses(state.players.length);
    var bonusLine =
      state.mode === "coop_talk"
        ? t.blueBoardBonuses
        : t.yellowBoardBonuses + ": " + yellowBonuses.join(" · ");

    var rowsHtml = state.players
      .map(function (player, idx) {
        var disRemove = state.players.length <= minPlayers ? " disabled" : "";
        return (
          '<div class="player-row">' +
          '  <button type="button" class="color-dot-btn" style="background:' + escapeHtml(player.color) + ';" data-action="cycle-color" data-id="' + escapeHtml(player.id) + '" title="' + escapeHtml(t.colorTip) + '">' + (idx + 1) + "</button>" +
          '  <input type="text" class="text-input" maxlength="20" value="' + escapeHtml(player.name) + '" placeholder="' + escapeHtml(t.playerPlaceholder + " " + (idx + 1)) + '" data-player-input="' + escapeHtml(player.id) + '" />' +
          '  <button type="button" class="icon-btn danger" data-action="remove-player" data-id="' + escapeHtml(player.id) + '"' + disRemove + ' aria-label="Remove">' + ICONS.trash + "</button>" +
          "</div>"
        );
      })
      .join("");

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="screen-meta-bar">' +
      '    <div class="meta-line"><strong>' + escapeHtml(t.stepPrefix) + " 2 " + escapeHtml(t.ofWord) + " 2</strong><span>·</span><span>" + escapeHtml(t.modes[state.mode].title) + "</span></div>" +
      '    <div class="step-dots" aria-hidden="true"><span class="step-dot is-done"></span><span class="step-dot is-active"></span></div>' +
      "  </div>" +
      '  <div class="players-card">' +
      '    <div class="players-card-head">' +
      "      <div>" +
      '        <h1 class="page-heading" style="font-size:19px;">' + escapeHtml(t.setupPlayersTitle) + " (" + state.players.length + ")</h1>" +
      '        <div class="muted-text tabular">' + roundsCount + " " + escapeHtml(DATA.pluralize(roundsCount, "round", state.language)) + " · " + totalTurns + " " + escapeHtml(DATA.pluralize(totalTurns, "turn", state.language)) + " · " + escapeHtml(bonusLine) + "</div>" +
      "      </div>" +
      '      <button type="button" class="btn btn-warm btn-sm" data-action="add-player"' + (state.players.length >= 8 ? " disabled" : "") + ">" + ICONS.plus + "<span>" + escapeHtml(t.addPlayer) + "</span></button>" +
      "    </div>" +
      '    <div id="players-list-scroll" class="players-list">' + rowsHtml + "</div>" +
      "  </div>" +
      '  <div class="screen-footer">' +
      '    <div class="footer-row">' +
      '      <button type="button" class="btn btn-neutral btn-back" data-action="goto" data-page="setup_mode">' + ICONS.arrowLeft + "<span>" + escapeHtml(t.backBtn) + "</span></button>" +
      '      <button type="button" class="btn btn-soft btn-primary-grow" data-action="start-match">' + ICONS.play + "<span>" + escapeHtml(t.startGame) + "</span></button>" +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 4: Presenter Handoff ----------
  function renderHandoffScreen() {
    var t = getT();
    var presenter = state.players[state.presenterIndex];
    var totalTurns = state.totalRounds * state.players.length;
    var sideText = state.cardSide === "A" ? t.sideA : t.sideB;

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="screen-meta-bar">' +
      '    <div class="meta-line tabular"><strong>' + escapeHtml(t.turn) + " " + state.currentTurnInGame + "/" + totalTurns + "</strong><span>·</span><span>" + escapeHtml(t.round) + " " + state.currentRound + "/" + state.totalRounds + "</span><span>·</span><span>" + escapeHtml(t.sideLabel) + " " + escapeHtml(sideText) + "</span></div>" +
      "  </div>" +
      '  <div class="handoff-center">' +
      '    <div class="muted-text" style="font-size:13px;font-weight:700;color:var(--soft);">' + escapeHtml(t.handoffTitle) + "</div>" +
      '    <div class="handoff-avatar" style="background:' + escapeHtml(presenter ? presenter.color : "#122340") + ';">' + escapeHtml((presenter ? presenter.name : "?").slice(0, 1).toUpperCase()) + "</div>" +
      "    <div>" +
      '      <div class="muted-text" style="font-size:13px;">' + escapeHtml(t.handoffRole) + "</div>" +
      '      <h1 class="handoff-name">' + escapeHtml(presenter ? presenter.name : "") + "</h1>" +
      "    </div>" +
      '    <p class="handoff-hint">' + escapeHtml(t.handoffHint) + "</p>" +
      "  </div>" +
      '  <div class="screen-footer">' +
      '    <button type="button" class="hold-btn" data-hold-mode="handoff_confirm">' +
      '      <span class="hold-btn-fill"></span>' +
      '      <span class="hold-btn-content">' + ICONS.fingerprint + "<span>" + escapeHtml(t.handoffReadyBtn) + "</span></span>" +
      "    </button>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 5: Task Card & Hold-on-Word Secret Selection ----------
  function renderTaskScreen() {
    var t = getT();
    var presenter = state.players[state.presenterIndex];
    var words = DATA.getTaskWords(state.activeTaskCard, state.cardSide, state.language);
    var curSideLabel = state.cardSide === "A" ? t.sideA : t.sideB;
    var oppSideLabel = state.cardSide === "A" ? t.sideB : t.sideA;
    var totalTurns = state.totalRounds * state.players.length;
    var totalTaskCards = DATA.BASE_TASK_CARDS.length + state.customTasks.length;
    var remainingCards = Math.max(0, totalTaskCards - usedDeck.taskIds.length);
    var hasSecret = state.secretWordNumber !== null;

    var wordsHtml = words
      .map(function (word, idx) {
        var num = idx + 1;
        var isPicked = state.secretWordNumber === num;
        return (
          '<button type="button" class="task-word-row' + (isPicked ? " is-secret-lit" : "") + '" data-hold-mode="pick_word" data-task-word-num="' + num + '">' +
          '  <span class="hold-btn-fill"></span>' +
          '  <span class="task-word-num tabular">' + num + "</span>" +
          '  <span class="task-word-label">' + escapeHtml(word) + "</span>" +
          (isPicked ? '<span class="task-word-check">' + ICONS.check + "</span>" : "") +
          "</button>"
        );
      })
      .join("");

    var dockHtml = "";
    if (!hasSecret) {
      dockHtml =
        '<button type="button" class="btn btn-soft btn-full btn-lg" data-action="draw-secret">' +
        ICONS.dice +
        "  <span>" + escapeHtml(t.drawRandomBtn) + "</span>" +
        "</button>";
    } else {
      dockHtml =
        '<div class="footer-row">' +
        '  <button type="button" class="btn btn-neutral" style="min-height:54px;width:54px;padding:0;flex-shrink:0;" data-action="draw-secret" aria-label="' + escapeHtml(t.redrawBtn) + '" title="' + escapeHtml(t.redrawBtn) + '">' +
        ICONS.dice +
        "  </button>" +
        '  <button type="button" class="btn btn-soft btn-lg btn-primary-grow" data-action="goto" data-page="board"><span>' + escapeHtml(t.goToBoardBtn) + "</span>" + ICONS.arrowRight + "</button>" +
        "</div>";
    }

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="screen-meta-bar">' +
      '    <div class="meta-line tabular"><strong>' + escapeHtml(presenter ? presenter.name : "") + "</strong><span>·</span><span>" + escapeHtml(t.turn) + " " + state.currentTurnInGame + "/" + totalTurns + "</span><span>·</span><span>" + escapeHtml(t.sideLabel) + " " + escapeHtml(curSideLabel) + "</span></div>" +
      '    <span class="muted-text mono">' + remainingCards + "/" + totalTaskCards + "</span>" +
      "  </div>" +
      '  <div class="task-grid">' +
      '    <section class="navy-panel task-board-card">' +
      '      <div class="task-board-head">' +
      '        <span class="font-display" style="font-size:14px;font-weight:800;color:var(--warm);">' + escapeHtml(t.taskCardTitle) + "</span>" +
      '        <div style="display:flex;gap:6px;">' +
      '          <button type="button" class="card-mini-btn" data-action="flip-side">' + ICONS.repeat + "<span>" + escapeHtml(oppSideLabel) + "</span></button>" +
      '          <button type="button" class="card-mini-btn" data-action="new-task-card">' + ICONS.shuffle + "<span>" + escapeHtml(t.otherCardBtn) + "</span></button>" +
      "        </div>" +
      "      </div>" +
      '      <div class="task-words-list">' + wordsHtml + "</div>" +
      '      <div class="task-pick-hint">' + escapeHtml(t.holdWordCardHint) + "</div>" +
      "    </section>" +
      '    <div class="secret-dock">' +
      dockHtml +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 6: Zero-Scroll Explanation Board ----------
  function renderDiscsHtml(leftCount) {
    if (leftCount === null) {
      var six = "";
      for (var i = 0; i < 6; i++) six += '<span class="disc"></span>';
      return '<div class="disc-center-group">' + six + "</div>";
    }
    var lHtml = "";
    var rHtml = "";
    for (var l = 0; l < leftCount; l++) lHtml += '<span class="disc"></span>';
    for (var r = 0; r < 6 - leftCount; r++) rHtml += '<span class="disc"></span>';
    return (
      '<div class="disc-split-group">' +
      '  <div class="disc-cluster">' + lHtml + "</div>" +
      '  <div class="disc-cluster">' + rHtml + "</div>" +
      "</div>"
    );
  }

  function renderSlotRowHtml(slot, idx, activeIdx, t) {
    var isActive = idx === activeIdx;
    var isWaiting = activeIdx !== -1 && idx > activeIdx;
    var canEdit = isActive && !slot.locked;
    var leftLabel = DATA.getDefinitionText(slot.leftCard, state.cardSide, state.language);
    var rightLabel = DATA.getDefinitionText(slot.rightCard, state.cardSide, state.language);
    var cls = "slot-row";
    if (isActive) cls += " is-active";
    if (isWaiting) cls += " is-waiting";
    if (slot.locked) cls += " is-locked";
    if (ui.justLockedSlot === idx) cls += " just-locked";

    var centerText = slot.locked
      ? '<span class="groove-status-done">' + ICONS.lock + "</span>"
      : slot.leftCount === null
        ? "<span>" + escapeHtml(t.rowLabel + " " + (idx + 1)) + "</span>"
        : "<span>" + (idx + 1) + "/5</span>";

    return (
      '<div id="slot-row-' + idx + '" class="' + cls + '">' +
      '  <button type="button" class="def-tile" data-action="nudge-left" data-slot="' + idx + '"' + (!canEdit ? " disabled" : "") + ">" + escapeHtml(leftLabel) + "</button>" +
      '  <div class="groove-wrap">' +
      '    <div class="disc-groove' + (canEdit ? " editable" : "") + '" data-groove-slot="' + idx + '"' + (canEdit ? ' tabindex="0"' : "") + ' role="slider" aria-label="' + escapeHtml(leftLabel + " — " + rightLabel) + '" aria-valuemin="0" aria-valuemax="6" aria-valuenow="' + (slot.leftCount === null ? 3 : slot.leftCount) + '">' +
      renderDiscsHtml(slot.leftCount) +
      "    </div>" +
      '    <div class="groove-nums mono">' +
      '      <span data-slot-left>' + (slot.leftCount === null ? "—" : slot.leftCount) + "</span>" +
      '      <span data-slot-center style="font-family:var(--font-sans);font-size:10px;opacity:0.85;">' + centerText + "</span>" +
      '      <span data-slot-right>' + (slot.leftCount === null ? "—" : 6 - slot.leftCount) + "</span>" +
      "    </div>" +
      "  </div>" +
      '  <button type="button" class="def-tile" data-action="nudge-right" data-slot="' + idx + '"' + (!canEdit ? " disabled" : "") + ">" + escapeHtml(rightLabel) + "</button>" +
      "</div>"
    );
  }

  function updateBoardActiveSlotDOM(slotIndex) {
    var rowEl = document.getElementById("slot-row-" + slotIndex);
    var slot = state.boardSlots[slotIndex];
    if (!rowEl || !slot) {
      renderMain();
      return;
    }
    var groove = rowEl.querySelector("[data-groove-slot]");
    if (groove) {
      groove.innerHTML = renderDiscsHtml(slot.leftCount);
      groove.setAttribute("aria-valuenow", String(slot.leftCount === null ? 3 : slot.leftCount));
    }
    var lSpan = rowEl.querySelector("[data-slot-left]");
    var rSpan = rowEl.querySelector("[data-slot-right]");
    if (lSpan) lSpan.textContent = slot.leftCount === null ? "—" : String(slot.leftCount);
    if (rSpan) rSpan.textContent = slot.leftCount === null ? "—" : String(6 - slot.leftCount);

    var splitBtns = elMain.querySelectorAll('[data-action="slot-split"]');
    for (var i = 0; i < splitBtns.length; i++) {
      var lv = Number(splitBtns[i].getAttribute("data-left"));
      if (slot.leftCount === lv) splitBtns[i].classList.add("is-selected");
      else splitBtns[i].classList.remove("is-selected");
    }

    var lockBtn = document.getElementById("board-lock-btn");
    if (lockBtn) {
      lockBtn.disabled = slot.leftCount === null;
    }
  }

  function renderBoardScreen() {
    var t = getT();
    var words = DATA.getTaskWords(state.activeTaskCard, state.cardSide, state.language);
    var activeIdx = findActiveSlotIndex();
    var lockedCount = state.boardSlots.filter(function (s) { return s.locked; }).length;
    var allDone = lockedCount === 5;
    var activeSlot = activeIdx !== -1 ? state.boardSlots[activeIdx] : null;
    var presenter = state.players[state.presenterIndex];

    var compactWordsHtml = words
      .map(function (w, i) {
        return (
          '<li class="words-compact-item" data-board-word-num="' + (i + 1) + '">' +
          '  <span class="num">' + (i + 1) + ".</span>" +
          "  <span>" + escapeHtml(w) + "</span>" +
          "</li>"
        );
      })
      .join("");

    var holdEyeMobile =
      state.secretWordNumber !== null
        ? '<button type="button" class="hold-eye-btn" data-hold-mode="board_peek" aria-label="' + escapeHtml(t.holdPeekShort) + '" title="' + escapeHtml(t.holdPeekShort) + '">' + ICONS.eye + "</button>"
        : "";

    var slotsHtml = state.boardSlots
      .map(function (slot, idx) {
        return renderSlotRowHtml(slot, idx, activeIdx, t);
      })
      .join("");

    var desktopWordsHtml = words
      .map(function (w, i) {
        return (
          '<li class="words-compact-item" data-board-word-num="' + (i + 1) + '" style="padding:7px 10px;border-radius:10px;background:var(--bg-canvas);font-size:15px;">' +
          '  <span class="num" style="font-size:13px;">' + (i + 1) + ".</span>" +
          "  <span>" + escapeHtml(w) + "</span>" +
          "</li>"
        );
      })
      .join("");

    var deckHtml = "";
    if (!allDone && activeSlot) {
      var splitBtns = SPLIT_OPTIONS.map(function (lv) {
        var sel = activeSlot.leftCount === lv;
        return (
          '<button type="button" class="split-btn' + (sel ? " is-selected" : "") + '" data-action="slot-split" data-slot="' + activeIdx + '" data-left="' + lv + '">' +
          lv + ":" + (6 - lv) +
          "</button>"
        );
      }).join("");

      var lockLabel =
        activeIdx === 4
          ? t.lockLastRowBtn
          : t.lockRowBtn + " " + (activeIdx + 1) + "/5";

      deckHtml =
        '<div class="control-deck">' +
        '  <div class="split-bar">' + splitBtns + "</div>" +
        '  <div class="footer-row">' +
        (lockedCount > 0
          ? '<button type="button" class="btn btn-neutral btn-sm" data-action="unlock-last" aria-label="' + escapeHtml(t.undoRowShort) + '" style="min-height:46px;padding:0 12px;">' + ICONS.undo + "</button>"
          : '<button type="button" class="btn btn-neutral btn-sm" data-action="goto" data-page="task" style="min-height:46px;padding:0 12px;">' + ICONS.arrowLeft + "</button>") +
        '    <button type="button" id="board-lock-btn" class="btn btn-warm btn-primary-grow" style="min-height:46px;" data-action="lock-slot"' + (activeSlot.leftCount === null ? " disabled" : "") + ">" +
        ICONS.check + "<span>" + escapeHtml(lockLabel) + "</span>" +
        "    </button>" +
        "  </div>" +
        "</div>";
    } else {
      deckHtml =
        '<div class="control-deck">' +
        '  <div class="footer-row">' +
        '    <button type="button" class="btn btn-neutral btn-sm" data-action="unlock-last" aria-label="' + escapeHtml(t.undoRowShort) + '" title="' + escapeHtml(t.undoRowShort) + '" style="min-height:50px;width:50px;padding:0;flex-shrink:0;">' + ICONS.undo + "</button>" +
        '    <button type="button" class="hold-btn is-warm btn-primary-grow" style="min-height:50px;" data-hold-mode="board_reveal">' +
        '      <span class="hold-btn-fill"></span>' +
        '      <span class="hold-btn-content">' + ICONS.fingerprint + "<span>" + escapeHtml(t.goToRevealBtn) + "</span></span>" +
        "    </button>" +
        "  </div>" +
        "</div>";
    }

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="screen-meta-bar">' +
      '    <div class="meta-line tabular"><strong>' + escapeHtml(t.boardTitle) + "</strong><span>·</span><span>" + escapeHtml(presenter ? presenter.name : "") + "</span></div>" +
      '    <span class="mono" style="font-size:12px;font-weight:800;color:' + (allDone ? "var(--emerald)" : "var(--soft)") + ';">' + (allDone ? escapeHtml(t.all5Filled) : lockedCount + "/5") + "</span>" +
      "  </div>" +
      '  <div class="board-words-strip mobile-only">' +
      '    <ol class="words-compact-list">' + compactWordsHtml + "</ol>" +
      holdEyeMobile +
      "  </div>" +
      '  <div class="board-layout">' +
      '    <section class="board-frame">' + slotsHtml + "</section>" +
      '    <aside class="board-side-dock">' +
      '      <div class="desktop-words-card">' +
      '        <div class="section-heading">' + escapeHtml(t.taskCardTitle) + "</div>" +
      '        <ol style="display:flex;flex-direction:column;gap:6px;">' + desktopWordsHtml + "</ol>" +
      (state.secretWordNumber !== null
        ? '<button type="button" class="hold-eye-btn" style="width:100%;margin-top:4px;" data-hold-mode="board_peek">' + ICONS.eye + "<span>" + escapeHtml(t.holdPeekShort) + "</span></button>"
        : "") +
      "      </div>" +
      deckHtml +
      "    </aside>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 7: Reveal Secret Word ----------
  function renderRevealScreen() {
    var t = getT();
    var presenter = state.players[state.presenterIndex];
    var words = DATA.getTaskWords(state.activeTaskCard, state.cardSide, state.language);
    var hasSecret = state.secretWordNumber !== null;
    var secretText = hasSecret ? words[state.secretWordNumber - 1] || "" : "";

    var centerHtml = "";
    var primaryCta = "";

    if (!hasSecret) {
      centerHtml =
        '<div class="reveal-hero-card">' +
        '  <div class="reveal-number-badge">?</div>' +
        '  <h1 class="font-display" style="font-size:22px;font-weight:800;">' + escapeHtml(t.revealPageTitle) + "</h1>" +
        '  <p style="font-size:13px;color:#cbd5e1;line-height:1.45;">' + escapeHtml(t.secretNotChosen) + "</p>" +
        "</div>";
      primaryCta =
        '<button type="button" class="btn btn-soft btn-primary-grow" data-action="goto" data-page="scoring"><span>' + escapeHtml(t.skipRevealBtn) + "</span>" + ICONS.arrowRight + "</button>";
    } else if (!ui.revealOpened) {
      centerHtml =
        '<div class="reveal-hero-card">' +
        '  <div class="reveal-number-badge">?</div>' +
        '  <h1 class="font-display" style="font-size:23px;font-weight:800;">' + escapeHtml(t.revealPageTitle) + "</h1>" +
        '  <p style="font-size:13px;color:#cbd5e1;line-height:1.45;max-width:30ch;">' + escapeHtml(t.revealPageSubtitle) + "</p>" +
        '  <div style="width:100%;margin-top:8px;">' +
        '    <button type="button" class="hold-btn is-warm" data-hold-mode="reveal_open">' +
        '      <span class="hold-btn-fill"></span>' +
        '      <span class="hold-btn-content">' + ICONS.fingerprint + "<span>" + escapeHtml(t.holdToOpenAll) + "</span></span>" +
        "    </button>" +
        "  </div>" +
        "</div>";
      primaryCta =
        '<button type="button" class="btn btn-neutral btn-primary-grow" data-action="goto" data-page="scoring"><span>' + escapeHtml(t.goToScoringBtn) + "</span>" + ICONS.arrowRight + "</button>";
    } else {
      centerHtml =
        '<div class="reveal-hero-card is-opened">' +
        '  <div class="reveal-number-badge tabular">#' + state.secretWordNumber + "</div>" +
        '  <div style="font-size:12px;font-weight:700;color:#cbd5e1;">' + escapeHtml(t.revealedWordCaption) + "</div>" +
        '  <div class="reveal-word-big">' + escapeHtml(secretText) + "</div>" +
        "</div>";
      primaryCta =
        '<button type="button" class="btn btn-soft btn-primary-grow btn-lg" data-action="goto" data-page="scoring"><span>' + escapeHtml(t.goToScoringBtn) + "</span>" + ICONS.arrowRight + "</button>";
    }

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="screen-meta-bar">' +
      '    <div class="meta-line"><strong>' + escapeHtml(presenter ? presenter.name : "") + "</strong><span>·</span><span>" + escapeHtml(t.revealPageTitle) + "</span></div>" +
      "  </div>" +
      '  <div class="reveal-stage">' + centerHtml + "</div>" +
      '  <div class="screen-footer">' +
      '    <div class="footer-row">' +
      '      <button type="button" class="btn btn-neutral btn-back" data-action="goto" data-page="board">' + ICONS.arrowLeft + "<span>" + escapeHtml(t.backToBoardBtn) + "</span></button>" +
      primaryCta +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 8: Scoring (Click-to-Score Auto + Manual Fallback) ----------
  function renderScoringScreen() {
    var t = getT();
    var totalTurns = state.totalRounds * state.players.length;
    var words = DATA.getTaskWords(state.activeTaskCard, state.cardSide, state.language);
    var yellowBonuses = DATA.getYellowBoardBonuses(state.players.length);
    var isFinal = state.currentTurnInGame >= totalTurns;
    var isAuto = state.scoringMode !== "manual";

    var hasDeltas =
      state.mode === "competitive"
        ? Object.keys(state.currentTurnDeltas).some(function (k) { return (state.currentTurnDeltas[k] || 0) !== 0; }) || state.autoNobodyGuessed
        : state.currentTurnTeamDelta !== 0 || state.autoCoopTalkSlot !== null || state.autoNobodyGuessed;

    var wordBannerText =
      state.secretWordNumber !== null && ui.revealOpened
        ? "#" + state.secretWordNumber + " — " + (words[state.secretWordNumber - 1] || "")
        : t.scoringTitle;

    var modeSwitchHtml =
      '<div class="score-mode-switch">' +
      '  <button type="button" class="score-mode-btn' + (isAuto ? " is-active" : "") + '" data-action="set-scoring-mode" data-mode="auto">' + escapeHtml(t.scoringAutoTab) + "</button>" +
      '  <button type="button" class="score-mode-btn' + (!isAuto ? " is-active" : "") + '" data-action="set-scoring-mode" data-mode="manual">' + escapeHtml(t.scoringManualTab) + "</button>" +
      "</div>";

    var cardTopBar =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-shrink:0;">' +
      modeSwitchHtml +
      (hasDeltas
        ? '<button type="button" class="btn btn-neutral btn-sm" style="min-height:32px;padding:4px 10px;font-size:12px;" data-action="reset-turn-deltas">' + escapeHtml(t.resetTurnDeltasBtn) + "</button>"
        : '<div class="muted-text tabular" style="font-weight:700;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(state.mode === "coop_talk" ? "6 · 4 · 2 · 1 · 0" : yellowBonuses.join(" · ")) + "</div>") +
      "</div>";

    var bodyHtml = "";
    if (state.mode === "competitive") {
      if (isAuto) {
        var presenter = state.players[state.presenterIndex];
        var guessers = state.players.filter(function (pl, idx) { return idx !== state.presenterIndex; });
        var guessTilesHtml = guessers
          .map(function (player) {
            var orderIdx = state.autoGuessOrder.indexOf(player.id);
            var isPicked = orderIdx !== -1;
            var earned = isPicked ? yellowBonuses[Math.min(orderIdx, yellowBonuses.length - 1)] : 0;
            return (
              '<button type="button" class="auto-player-tile' + (isPicked ? " is-picked" : "") + '" data-action="auto-toggle-guesser" data-id="' + escapeHtml(player.id) + '">' +
              (isPicked ? '<span class="auto-order-badge">#' + (orderIdx + 1) + "</span>" : "") +
              '  <div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
              '    <span class="color-dot-btn" style="background:' + escapeHtml(player.color) + ';width:30px;height:30px;border-radius:9px;font-size:13px;cursor:inherit;">' + escapeHtml((player.name || "?").slice(0, 1).toUpperCase()) + "</span>" +
              '    <div style="min-width:0;">' +
              '      <div style="font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(player.name) + "</div>" +
              '      <div class="muted-text mono" style="font-size:11px;">' + escapeHtml(t.totalCol) + ": " + player.score + "</div>" +
              "    </div>" +
              "  </div>" +
              '  <span class="mono ' + (isPicked ? "pos" : "zero") + '" style="font-size:15px;font-weight:800;flex-shrink:0;">' + (isPicked ? "+" + earned : "0") + "</span>" +
              "</button>"
            );
          })
          .join("");

        var presDelta = presenter ? state.currentTurnDeltas[presenter.id] || 0 : 0;
        var presCls = presDelta > 0 ? "pos" : presDelta < 0 ? "neg" : "zero";
        var presNote =
          state.autoGuessOrder.length >= guessers.length && guessers.length > 0
            ? t.autoPresenterAllBonus
            : state.autoGuessOrder.length > 0
              ? t.autoPresenterSome + ": " + state.autoGuessOrder.length + "/" + guessers.length
              : state.autoNobodyGuessed
                ? t.autoNobodyActive
                : t.autoPresenterWait;

        bodyHtml =
          '<section class="scoring-list-card">' +
          cardTopBar +
          '  <div class="auto-scoring-wrap">' +
          '    <div class="muted-text" style="font-weight:600;">' + escapeHtml(t.autoCompHint) + "</div>" +
          '    <div class="scoring-scroll" style="padding-top:6px;">' +
          '      <div class="auto-players-grid">' + guessTilesHtml + "</div>" +
          "    </div>" +
          '    <button type="button" class="auto-nobody-btn' + (state.autoNobodyGuessed ? " is-active" : "") + '" data-action="auto-toggle-nobody">' +
          escapeHtml(t.autoNobodyBtn) +
          "    </button>" +
          (presenter
            ? '<div class="auto-presenter-bar">' +
              '  <div style="display:flex;align-items:center;gap:9px;min-width:0;">' +
              '    <span class="color-dot-btn" style="background:' + escapeHtml(presenter.color) + ';width:30px;height:30px;border-radius:9px;font-size:12px;cursor:default;">' + escapeHtml((presenter.name || "?").slice(0, 1).toUpperCase()) + "</span>" +
              '    <div style="min-width:0;">' +
              '      <div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(presenter.name) + ' <span style="font-size:11px;color:var(--soft);">· ' + escapeHtml(t.presenter) + "</span></div>" +
              '      <div class="muted-text" style="font-size:11px;">' + escapeHtml(presNote) + "</div>" +
              "    </div>" +
              "  </div>" +
              '  <div style="display:flex;align-items:baseline;gap:10px;flex-shrink:0;">' +
              '    <span class="mono ' + presCls + '" style="font-size:14px;font-weight:800;">' + formatDelta(presDelta) + "</span>" +
              '    <span class="mono" style="font-size:19px;font-weight:800;color:var(--text-strong);">' + presenter.score + "</span>" +
              "  </div>" +
              "</div>"
            : "") +
          "  </div>" +
          "</section>";
      } else {
        var rowsHtml = state.players
          .map(function (player, idx) {
            var isPres = idx === state.presenterIndex;
            var delta = state.currentTurnDeltas[player.id] || 0;
            var dCls = delta > 0 ? "pos" : delta < 0 ? "neg" : "zero";
            var btns = PLAYER_DELTA_BUTTONS.map(function (d) {
              var cls = d < 0 ? "delta-minus" : d === 1 ? "delta-p1" : d === 2 ? "delta-p2" : "delta-p3";
              var dis = d < 0 && player.score <= 0 ? " disabled" : "";
              return (
                '<button type="button" class="delta-btn ' + cls + '" data-action="adj-player" data-id="' + escapeHtml(player.id) + '" data-delta="' + d + '"' + dis + ">" +
                (d > 0 ? "+" + d : String(d)) +
                "</button>"
              );
            }).join("");

            return (
              '<div class="score-row">' +
              '  <div class="score-row-top">' +
              '    <div style="display:flex;align-items:center;gap:9px;min-width:0;">' +
              '      <span class="color-dot-btn" style="background:' + escapeHtml(player.color) + ';width:30px;height:30px;border-radius:9px;font-size:12px;cursor:default;">' + (idx + 1) + "</span>" +
              '      <div style="min-width:0;">' +
              '        <div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(player.name) + (isPres ? ' <span style="font-size:11px;color:var(--soft);">· ' + escapeHtml(t.presenter) + "</span>" : "") + "</div>" +
              "      </div>" +
              "    </div>" +
              '    <div style="display:flex;align-items:baseline;gap:12px;flex-shrink:0;">' +
              '      <span class="mono ' + dCls + '" style="font-size:13px;font-weight:800;">' + formatDelta(delta) + "</span>" +
              '      <span class="mono" style="font-size:20px;font-weight:800;color:var(--text-strong);min-width:26px;text-align:right;">' + player.score + "</span>" +
              "    </div>" +
              "  </div>" +
              '  <div class="delta-grid-4">' + btns + "</div>" +
              "</div>"
            );
          })
          .join("");

        bodyHtml =
          '<section class="scoring-list-card">' +
          cardTopBar +
          '  <div class="scoring-scroll">' + rowsHtml + "</div>" +
          "</section>";
      }
    } else {
      var curRank = DATA.getCoopRank(state.mode, state.players.length, state.teamScore);
      var tdCls = state.currentTurnTeamDelta > 0 ? "pos" : state.currentTurnTeamDelta < 0 ? "neg" : "zero";

      if (isAuto) {
        var compactTeamStrip =
          '<div class="auto-presenter-bar tabular">' +
          '  <div>' +
          '    <div class="muted-text" style="font-size:11px;">' + escapeHtml(t.teamPanelTitle) + "</div>" +
          '    <div class="font-display" style="font-size:13.5px;font-weight:800;color:var(--cobalt);">' + escapeHtml(t.coopRanks[curRank.rank - 1]) + "</div>" +
          "  </div>" +
          '  <div style="display:flex;align-items:baseline;gap:10px;flex-shrink:0;">' +
          '    <span class="mono ' + tdCls + '" style="font-size:15px;font-weight:800;">' + formatDelta(state.currentTurnTeamDelta) + "</span>" +
          '    <span class="mono" style="font-size:22px;font-weight:800;color:var(--text-strong);">' + state.teamScore + "</span>" +
          "  </div>" +
          "</div>";

        if (state.mode === "coop_talk") {
          var talkSlotsHtml = COOP_TALK_SLOTS.map(function (pts, sIdx) {
            var sel = state.autoCoopTalkSlot === sIdx;
            return (
              '<button type="button" class="auto-talk-slot' + (sel ? " is-selected" : "") + '" data-action="auto-talk-slot" data-slot="' + sIdx + '">' +
              '  <span style="font-size:14px;font-weight:800;">' + (sIdx + 1) + " " + escapeHtml(t.autoTalkPlace) + "</span>" +
              '  <span class="mono ' + (pts > 0 ? "pos" : "zero") + '" style="font-size:17px;font-weight:800;">' + (pts > 0 ? "+" + pts : "0") + "</span>" +
              "</button>"
            );
          }).join("");

          bodyHtml =
            '<section class="scoring-list-card">' +
            cardTopBar +
            '  <div class="auto-scoring-wrap">' +
            '    <div class="muted-text" style="font-weight:600;">' + escapeHtml(t.autoTalkHint) + "</div>" +
            '    <div class="scoring-scroll"><div class="auto-talk-list">' + talkSlotsHtml + "</div></div>" +
            compactTeamStrip +
            "  </div>" +
            "</section>";
        } else {
          var mindSlotsHtml = yellowBonuses
            .map(function (pts, sIdx) {
              var sel = state.autoCoopMindSlots.indexOf(sIdx) !== -1;
              return (
                '<button type="button" class="auto-mind-slot' + (sel ? " is-selected" : "") + '" data-action="auto-mind-slot" data-slot="' + sIdx + '">' +
                '  <span class="muted-text mono" style="font-size:11px;">#' + (sIdx + 1) + "</span>" +
                '  <span class="mono" style="font-size:18px;font-weight:800;">+' + pts + "</span>" +
                "</button>"
              );
            })
            .join("");

          bodyHtml =
            '<section class="scoring-list-card">' +
            cardTopBar +
            '  <div class="auto-scoring-wrap">' +
            '    <div class="muted-text" style="font-weight:600;">' + escapeHtml(t.autoMindHint) + "</div>" +
            '    <div class="scoring-scroll"><div class="auto-mind-grid">' + mindSlotsHtml + "</div></div>" +
            '    <button type="button" class="auto-nobody-btn' + (state.autoNobodyGuessed ? " is-active" : "") + '" data-action="auto-toggle-nobody">' +
            escapeHtml(t.autoMindZeroBtn) +
            "    </button>" +
            compactTeamStrip +
            "  </div>" +
            "</section>";
        }
      } else {
        var teamBtns = state.mode === "coop_talk" ? COOP_TALK_DELTA_BUTTONS : COOP_MIND_DELTA_BUTTONS;
        var teamBtnsHtml = teamBtns
          .map(function (d) {
            var cls = d < 0 ? "delta-minus" : d >= 4 ? "delta-cobalt" : "delta-p1";
            var dis = d < 0 && state.teamScore <= 0 ? " disabled" : "";
            return (
              '<button type="button" class="delta-btn ' + cls + '" data-action="adj-team" data-delta="' + d + '"' + dis + ">" +
              (d > 0 ? "+" + d : String(d)) +
              "</button>"
            );
          })
          .join("");

        bodyHtml =
          '<section class="scoring-list-card">' +
          cardTopBar +
          '  <div class="coop-big-panel">' +
          '    <div class="coop-metric-row tabular">' +
          '      <div class="coop-metric-box">' +
          '        <div class="muted-text">' + escapeHtml(t.thisTurnCol) + "</div>" +
          '        <div class="mono ' + tdCls + '" style="font-size:34px;font-weight:800;margin-top:4px;">' + formatDelta(state.currentTurnTeamDelta) + "</div>" +
          "      </div>" +
          '      <div class="coop-metric-box">' +
          '        <div class="muted-text">' + escapeHtml(t.totalCol) + "</div>" +
          '        <div class="mono" style="font-size:34px;font-weight:800;color:var(--text-strong);margin-top:4px;">' + state.teamScore + "</div>" +
          "      </div>" +
          "    </div>" +
          '    <div class="delta-grid-5">' + teamBtnsHtml + "</div>" +
          '    <div style="text-align:center;">' +
          '      <div class="muted-text">' + escapeHtml(t.currentRankLabel) + "</div>" +
          '      <div class="font-display" style="font-size:16px;font-weight:800;color:var(--cobalt);margin-top:3px;">' + escapeHtml(t.coopRanks[curRank.rank - 1]) + "</div>" +
          "    </div>" +
          "  </div>" +
          "</section>";
      }
    }

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="scoring-banner">' +
      '    <div style="min-width:0;">' +
      '      <div class="tabular" style="font-size:11px;color:#cbd5e1;font-weight:600;">' + escapeHtml(t.turn) + " " + state.currentTurnInGame + "/" + totalTurns + " · " + escapeHtml(t.modes[state.mode].title) + "</div>" +
      '      <div class="font-display" style="font-size:17px;font-weight:800;color:var(--warm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(wordBannerText) + "</div>" +
      "    </div>" +
      '    <button type="button" class="card-mini-btn" data-action="open-scoring-rules">' + ICONS.help + "<span>" + escapeHtml(t.scoringRulesBtn) + "</span></button>" +
      "  </div>" +
      bodyHtml +
      '  <div class="screen-footer">' +
      '    <div class="footer-row">' +
      '      <button type="button" class="btn btn-neutral btn-back" data-action="goto" data-page="board">' + ICONS.arrowLeft + "<span>" + escapeHtml(t.backToBoardBtn) + "</span></button>" +
      '      <button type="button" class="btn btn-soft btn-primary-grow" data-action="finish-turn"><span>' + escapeHtml(isFinal ? t.finishGameBtn : t.nextTurnBtn) + "</span>" + ICONS.arrowRight + "</button>" +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Screen 9: Victory Celebration ----------
  function renderVictoryScreen() {
    var t = getT();
    var sorted = state.players.slice().sort(function (a, b) { return b.score - a.score; });
    var topScore = sorted[0] ? sorted[0].score : 0;
    var winners = sorted.filter(function (p) { return p.score === topScore; });
    var coopTier = state.mode !== "competitive" ? DATA.getCoopRank(state.mode, state.players.length, state.teamScore) : null;
    var clampedCount = Math.max(2, Math.min(8, state.players.length));
    var coopTable =
      state.mode === "coop_talk"
        ? DATA.COOP_TALK_TABLE[clampedCount]
        : state.mode === "coop_mind"
          ? DATA.COOP_MIND_TABLE[clampedCount]
          : null;

    var heroTitle = "";
    var heroSub = "";
    if (state.mode === "competitive") {
      heroTitle =
        winners.length > 1
          ? t.tiePrefix + ": " + winners.map(function (w) { return w.name; }).join(" " + t.andWord + " ")
          : winners[0]
            ? winners[0].name
            : "";
      heroSub = t.leaderResultPrefix + " " + topScore + " " + DATA.pluralize(topScore, "point", state.language);
    } else {
      heroTitle = coopTier ? t.coopRanks[coopTier.rank - 1] : "";
      heroSub = t.teamScoredPrefix + " " + state.teamScore + " " + DATA.pluralize(state.teamScore, "point", state.language);
    }

    var listHtml = "";
    if (state.mode === "competitive") {
      listHtml = sorted
        .map(function (p, idx) {
          var isFirst = p.score === topScore;
          return (
            '<div class="standing-row' + (isFirst ? " is-first" : "") + '" style="animation-delay:' + (idx * 65) + 'ms;">' +
            '  <div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
            '    <span class="mono" style="width:22px;font-weight:800;color:var(--ink-muted);">' + (idx + 1) + ".</span>" +
            '    <span class="color-dot-btn" style="background:' + escapeHtml(p.color) + ';width:30px;height:30px;border-radius:9px;font-size:13px;cursor:default;">' + escapeHtml((p.name || "?").slice(0, 1).toUpperCase()) + "</span>" +
            '    <strong style="font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(p.name) + "</strong>" +
            "  </div>" +
            '  <span class="mono" style="font-size:18px;font-weight:800;color:var(--text-strong);">' + p.score + "</span>" +
            "</div>"
          );
        })
        .join("");
    } else if (coopTable) {
      listHtml = coopTable
        .map(function (tier, idx) {
          var active = coopTier && coopTier.rank === tier.rank;
          var range = tier.maxScore === null ? tier.minScore + "+" : tier.minScore + "–" + tier.maxScore;
          return (
            '<div class="standing-row' + (active ? " is-rank-active" : "") + '" style="animation-delay:' + (idx * 60) + 'ms;">' +
            '  <span style="font-size:13px;font-weight:' + (active ? "800;color:var(--warm);" : "600;") + '">' + escapeHtml(t.coopRanks[tier.rank - 1]) + "</span>" +
            '  <span class="mono" style="font-size:13px;font-weight:800;flex-shrink:0;">' + range + "</span>" +
            "</div>"
          );
        })
        .join("");
    }

    elMain.innerHTML =
      '<div class="screen">' +
      '  <div class="victory-layout">' +
      '    <section class="victory-hero">' +
      '      <div class="victory-trophy-wrap">' + ICONS.trophy + "</div>" +
      '      <div style="font-size:12px;font-weight:800;color:var(--warm);">' + escapeHtml(t.gameFinishedBadge) + "</div>" +
      '      <h1 class="victory-title">' + escapeHtml(heroTitle) + "</h1>" +
      '      <p class="victory-score-sub tabular">' + escapeHtml(heroSub) + "</p>" +
      "    </section>" +
      '    <section class="victory-standings">' +
      '      <div class="section-heading">' + escapeHtml(state.mode === "competitive" ? t.finalTableTitle : t.coopResultTitle) + "</div>" +
      '      <div class="scoring-scroll" style="display:flex;flex-direction:column;gap:6px;">' + listHtml + "</div>" +
      "    </section>" +
      "  </div>" +
      '  <div class="screen-footer">' +
      '    <div class="footer-row">' +
      '      <button type="button" class="btn btn-neutral btn-back" data-action="victory-home">' + ICONS.home + "<span>" + escapeHtml(t.toHomeBtn) + "</span></button>" +
      '      <button type="button" class="btn btn-soft btn-primary-grow" data-action="start-match">' + ICONS.play + "<span>" + escapeHtml(t.playAgainBtn) + "</span></button>" +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  // ---------- Settings Overlay (General / Rules / Co-op Tables / Custom Decks) ----------
  function renderCoopTableHtml(title, tableData) {
    var t = getT();
    var counts = [2, 3, 4, 5, 6, 7, 8];
    var headerCols = counts
      .map(function (n) { return '<th class="mono">' + n + " " + escapeHtml(t.tablePlayersShort) + "</th>"; })
      .join("");
    var bodyRows = [0, 1, 2, 3, 4]
      .map(function (rowIdx) {
        var cells = counts
          .map(function (n) {
            var c = tableData[n][rowIdx];
            return '<td class="mono">' + (c.maxScore === null ? c.minScore + "+" : c.minScore + "–" + c.maxScore) + "</td>";
          })
          .join("");
        return '<tr><td style="font-weight:600;color:var(--ink);">' + escapeHtml(t.coopRanks[rowIdx]) + "</td>" + cells + "</tr>";
      })
      .join("");

    return (
      '<section class="card">' +
      '  <h3 class="section-heading" style="margin-bottom:8px;">' + escapeHtml(title) + "</h3>" +
      '  <div class="table-scroll"><table class="coop-table"><thead><tr><th>' + escapeHtml(t.tableResultCol) + "</th>" + headerCols + "</tr></thead><tbody>" + bodyRows + "</tbody></table></div>" +
      "</section>"
    );
  }

  function renderSettingsModal() {
    if (!ui.settingsOpen) {
      elSettingsModal.classList.add("hidden");
      elSettingsCard.innerHTML = "";
      return;
    }

    var t = getT();
    elSettingsModal.classList.remove("hidden");

    var tabs = [
      { id: "general", label: t.tabSettings },
      { id: "rules", label: t.tabRules },
      { id: "tables", label: t.tabTables },
      { id: "decks", label: t.tabDecks }
    ];

    var tabsHtml = tabs
      .map(function (item) {
        return (
          '<button type="button" class="sheet-tab-btn' + (ui.settingsTab === item.id ? " is-active" : "") + '" data-action="set-settings-tab" data-tab="' + item.id + '">' +
          escapeHtml(item.label) +
          "</button>"
        );
      })
      .join("");

    var bodyHtml = "";

    if (ui.settingsTab === "general") {
      var totalTasks = DATA.BASE_TASK_CARDS.length + state.customTasks.length;
      var totalDefs = DATA.BASE_DEFINITION_CARDS.length + state.customDefinitions.length;
      var usedTasksCount = Math.min(usedDeck.taskIds.length, totalTasks);
      var usedDefsCount = Math.min(usedDeck.defIds.length, totalDefs);
      var taskPct = totalTasks > 0 ? Math.round((usedTasksCount / totalTasks) * 100) : 0;
      var defPct = totalDefs > 0 ? Math.round((usedDefsCount / totalDefs) * 100) : 0;
      var isOnline = navigator.onLine;

      var installRow = canShowInstall()
        ? '<button type="button" class="btn btn-navy btn-full btn-sm" data-action="pwa-install" style="margin-top:6px;">' +
          ICONS.download + "<span>" + escapeHtml(pwa.deferredPrompt ? t.installAppBtn : t.installIOSBtn) + "</span></button>"
        : pwa.isInstalled
          ? '<div class="muted-text" style="color:var(--emerald);font-weight:700;margin-top:4px;">' + escapeHtml(t.installedBadge) + "</div>"
          : "";

      bodyHtml =
        '<section class="card">' +
        '  <div class="setting-row">' +
        '    <div>' +
        '      <div class="section-heading">' + escapeHtml(t.darkThemeTitle) + "</div>" +
        '      <div class="muted-text">' + escapeHtml(t.darkThemeDesc) + "</div>" +
        "    </div>" +
        '    <button type="button" class="switch-btn' + (settings.darkMode ? " is-on" : "") + '" role="switch" aria-checked="' + String(settings.darkMode) + '" data-action="toggle-setting" data-key="darkMode"><span class="switch-knob"></span></button>' +
        "  </div>" +
        '  <div class="setting-row">' +
        '    <div>' +
        '      <div class="section-heading">' + escapeHtml(t.wakeLockTitle) + "</div>" +
        '      <div class="muted-text">' + escapeHtml(wakeLockSupported ? t.wakeLockDesc : t.wakeLockUnsupported) + "</div>" +
        "    </div>" +
        '    <button type="button" class="switch-btn' + (settings.keepScreenAwake ? " is-on" : "") + '" role="switch" aria-checked="' + String(settings.keepScreenAwake) + '" data-action="toggle-setting" data-key="keepScreenAwake"' + (!wakeLockSupported ? " disabled" : "") + '><span class="switch-knob"></span></button>' +
        "  </div>" +
        '  <div class="setting-row">' +
        '    <div>' +
        '      <div class="section-heading">' + escapeHtml(t.soundTitle) + "</div>" +
        '      <div class="muted-text">' + escapeHtml(t.soundDesc) + "</div>" +
        "    </div>" +
        '    <button type="button" class="switch-btn' + (settings.soundEnabled ? " is-on" : "") + '" role="switch" aria-checked="' + String(settings.soundEnabled) + '" data-action="toggle-setting" data-key="soundEnabled"><span class="switch-knob"></span></button>' +
        "  </div>" +
        '  <div class="setting-row">' +
        '    <div>' +
        '      <div class="section-heading">' + escapeHtml(t.hapticsTitle) + "</div>" +
        '      <div class="muted-text">' + escapeHtml(t.hapticsDesc) + "</div>" +
        "    </div>" +
        '    <button type="button" class="switch-btn' + (settings.hapticsEnabled ? " is-on" : "") + '" role="switch" aria-checked="' + String(settings.hapticsEnabled) + '" data-action="toggle-setting" data-key="hapticsEnabled"><span class="switch-knob"></span></button>' +
        "  </div>" +
        "</section>" +
        '<section class="card" style="display:flex;flex-direction:column;gap:10px;">' +
        "  <div>" +
        '    <div class="section-heading">' + escapeHtml(t.deckMemoryTitle) + "</div>" +
        '    <div class="muted-text">' + escapeHtml(t.deckMemoryDesc) + "</div>" +
        "  </div>" +
        "  <div>" +
        '    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>' + escapeHtml(t.deckTasksProgress) + '</span><span class="mono">' + usedTasksCount + " " + escapeHtml(t.deckUsedOf) + " " + totalTasks + "</span></div>" +
        '    <div class="deck-meter"><div class="deck-meter-fill is-soft" style="width:' + taskPct + '%;"></div></div>' +
        "  </div>" +
        "  <div>" +
        '    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>' + escapeHtml(t.deckDefsProgress) + '</span><span class="mono">' + usedDefsCount + " " + escapeHtml(t.deckUsedOf) + " " + totalDefs + "</span></div>" +
        '    <div class="deck-meter"><div class="deck-meter-fill" style="width:' + defPct + '%;"></div></div>' +
        "  </div>" +
        '  <button type="button" class="btn btn-neutral btn-full btn-sm" data-action="ask-reset-deck"' + (usedTasksCount === 0 && usedDefsCount === 0 ? " disabled" : "") + ">" + ICONS.shuffle + "<span>" + escapeHtml(t.resetDeckBtn) + "</span></button>" +
        "</section>" +
        '<section class="card" style="display:flex;flex-direction:column;gap:10px;">' +
        "  <div>" +
        '    <div class="section-heading">' + escapeHtml(t.reinstallTitle) + "</div>" +
        '    <div class="muted-text" style="margin-top:2px;">' + escapeHtml(t.reinstallDesc) + "</div>" +
        (!isOnline ? '<div class="muted-text" style="color:var(--rose);font-weight:700;margin-top:4px;">' + escapeHtml(t.reinstallOfflineHint) + "</div>" : "") +
        "  </div>" +
        installRow +
        '  <button type="button" class="btn btn-outline btn-full btn-sm" data-action="ask-reinstall"' + (!isOnline ? " disabled" : "") + ">" + ICONS.reset + "<span>" + escapeHtml(t.reinstallBtn) + "</span></button>" +
        "</section>";
    } else if (ui.settingsTab === "rules") {
      bodyHtml =
        '<article class="card" style="display:flex;flex-direction:column;gap:8px;">' +
        '  <h3 class="section-heading">' + escapeHtml(t.rulesSec1Title) + "</h3>" +
        '  <ol class="rules-list">' +
        t.rulesSec1Items.map(function (it) { return "<li><strong>" + escapeHtml(it.label) + "</strong> " + escapeHtml(it.text) + "</li>"; }).join("") +
        "  </ol>" +
        "</article>" +
        '<article class="card" style="display:flex;flex-direction:column;gap:8px;">' +
        '  <h3 class="section-heading">' + escapeHtml(t.rulesSec2Title) + "</h3>" +
        '  <ul class="rules-list">' +
        t.rulesSec2Items.map(function (it) { return "<li><strong>" + escapeHtml(it.label) + "</strong> " + escapeHtml(it.text) + "</li>"; }).join("") +
        "  </ul>" +
        "</article>" +
        '<article class="card" style="display:flex;flex-direction:column;gap:8px;">' +
        '  <h3 class="section-heading">' + escapeHtml(t.rulesSec3Title) + "</h3>" +
        '  <div class="rules-list">' +
        '    <p><strong style="color:var(--cobalt);">' + escapeHtml(t.rulesCoopTalkTitle) + ":</strong> " + escapeHtml(t.rulesCoopTalkDesc) + "</p>" +
        '    <p><strong style="color:var(--soft);">' + escapeHtml(t.rulesCoopMindTitle) + ":</strong> " + escapeHtml(t.rulesCoopMindDesc) + "</p>" +
        "  </div>" +
        "</article>";
    } else if (ui.settingsTab === "tables") {
      bodyHtml =
        renderCoopTableHtml(t.tableTalkTitle, DATA.COOP_TALK_TABLE) +
        renderCoopTableHtml(t.tableMindTitle, DATA.COOP_MIND_TABLE);
    } else {
      var totalDefsC = DATA.BASE_DEFINITION_CARDS.length + state.customDefinitions.length;
      var totalTasksC = DATA.BASE_TASK_CARDS.length + state.customTasks.length;

      var customDefsList = state.customDefinitions.length
        ? '<div style="padding-top:8px;border-top:1px solid var(--surface-subtle);">' +
          state.customDefinitions
            .map(function (c) {
              return (
                '<div class="player-row" style="justify-content:space-between;font-size:13px;">' +
                '  <span style="font-weight:700;">' + escapeHtml(c.sideA + " / " + c.sideB) + "</span>" +
                '  <button type="button" class="icon-btn danger" data-action="del-custom" data-type="definition" data-id="' + escapeHtml(c.id) + '" aria-label="Delete">' + ICONS.trash + "</button>" +
                "</div>"
              );
            })
            .join("") +
          "</div>"
        : "";

      var customTasksList = state.customTasks.length
        ? '<div style="padding-top:8px;border-top:1px solid var(--surface-subtle);">' +
          state.customTasks
            .map(function (c) {
              return (
                '<div class="player-row" style="justify-content:space-between;font-size:13px;">' +
                '  <span style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(t.sideA + ": " + c.sideA.join(", ")) + "</span>" +
                '  <button type="button" class="icon-btn danger" data-action="del-custom" data-type="task" data-id="' + escapeHtml(c.id) + '" aria-label="Delete">' + ICONS.trash + "</button>" +
                "</div>"
              );
            })
            .join("") +
          "</div>"
        : "";

      var taskInputsA = [1, 2, 3, 4, 5]
        .map(function (n) { return '<input type="text" required name="taskA' + n + '" class="text-input" style="height:38px;font-size:13px;" placeholder="' + escapeHtml(t.wordPlaceholder + " " + n) + '" />'; })
        .join("");
      var taskInputsB = [1, 2, 3, 4, 5]
        .map(function (n) { return '<input type="text" required name="taskB' + n + '" class="text-input" style="height:38px;font-size:13px;" placeholder="' + escapeHtml(t.wordPlaceholder + " " + n) + '" />'; })
        .join("");

      bodyHtml =
        '<div class="grid-2">' +
        '  <div class="card">' +
        '    <div class="muted-text">' + escapeHtml(t.defDeckCardTitle) + "</div>" +
        '    <div class="mono" style="font-size:24px;font-weight:800;color:var(--text-strong);">' + totalDefsC + "</div>" +
        '    <div class="muted-text tabular">' + escapeHtml(t.customWord) + ": " + state.customDefinitions.length + "</div>" +
        "  </div>" +
        '  <div class="card">' +
        '    <div class="muted-text">' + escapeHtml(t.taskDeckCardTitle) + "</div>" +
        '    <div class="mono" style="font-size:24px;font-weight:800;color:var(--text-strong);">' + totalTasksC + "</div>" +
        '    <div class="muted-text tabular">' + escapeHtml(t.customWord) + ": " + state.customTasks.length + "</div>" +
        "  </div>" +
        "</div>" +
        '<form id="custom-def-form" class="card" style="display:flex;flex-direction:column;gap:10px;">' +
        '  <div><div class="section-heading">' + escapeHtml(t.addDefTitle) + '</div><div class="muted-text">' + escapeHtml(t.addDefDesc) + "</div></div>" +
        '  <div class="grid-2">' +
        '    <input type="text" required name="defA" class="text-input" style="height:40px;font-size:13px;" placeholder="' + escapeHtml(t.defPlaceholderA) + '" />' +
        '    <input type="text" required name="defB" class="text-input" style="height:40px;font-size:13px;" placeholder="' + escapeHtml(t.defPlaceholderB) + '" />' +
        "  </div>" +
        '  <button type="submit" class="btn btn-warm btn-full btn-sm">' + ICONS.plus + "<span>" + escapeHtml(t.addDefBtn) + "</span></button>" +
        customDefsList +
        "</form>" +
        '<form id="custom-task-form" class="card" style="display:flex;flex-direction:column;gap:10px;">' +
        '  <div><div class="section-heading">' + escapeHtml(t.addTaskTitle) + '</div><div class="muted-text">' + escapeHtml(t.addTaskDesc) + "</div></div>" +
        '  <div class="grid-2">' +
        '    <div style="display:flex;flex-direction:column;gap:6px;"><div style="font-size:11px;font-weight:800;color:var(--text-strong);">' + escapeHtml(t.sideAInput) + "</div>" + taskInputsA + "</div>" +
        '    <div style="display:flex;flex-direction:column;gap:6px;"><div style="font-size:11px;font-weight:800;color:var(--text-strong);">' + escapeHtml(t.sideBInput) + "</div>" + taskInputsB + "</div>" +
        "  </div>" +
        '  <button type="submit" class="btn btn-navy btn-full btn-sm">' + ICONS.plus + "<span>" + escapeHtml(t.addTaskBtn) + "</span></button>" +
        customTasksList +
        "</form>";
    }

    elSettingsCard.innerHTML =
      '<div class="sheet-header">' +
      '  <div class="sheet-top-row">' +
      '    <h2 id="settings-modal-title" class="page-heading" style="font-size:20px;">' + escapeHtml(t.settingsTitle) + "</h2>" +
      '    <button type="button" class="icon-btn" data-action="close-settings" aria-label="' + escapeHtml(t.closeBtn) + '">' + ICONS.close + "</button>" +
      "  </div>" +
      '  <div class="sheet-tabs">' + tabsHtml + "</div>" +
      "</div>" +
      '<div class="sheet-body">' + bodyHtml + "</div>";
  }

  // ---------- Action Confirmation & Quick Picker Modals ----------
  function renderConfirmModal() {
    if (!ui.confirmType) {
      elConfirmModal.classList.add("hidden");
      elConfirmCard.innerHTML = "";
      return;
    }

    var t = getT();
    elConfirmModal.classList.remove("hidden");
    var html = "";

    if (ui.confirmType === "exit") {
      var isVictoryExit = activePage === "victory" || state.gameFinished;
      var exitBodyText = isVictoryExit
        ? t.exitFinishedBody
        : hasActiveMatch()
          ? t.exitModalBody
          : t.exitSetupBody;
      var delBtn =
        !isVictoryExit && hasActiveMatch()
          ? '<button type="button" class="btn btn-danger btn-full" data-action="confirm-exit-delete">' + ICONS.trash + "<span>" + escapeHtml(t.exitAndReset) + "</span></button>"
          : "";
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.exitModalTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm" aria-label="' + escapeHtml(t.cancelBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<p class="muted-text" style="font-size:14px;">' + escapeHtml(exitBodyText) + "</p>" +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '  <button type="button" class="btn btn-navy btn-full" data-action="confirm-exit-home">' + ICONS.home + "<span>" + escapeHtml(t.exitToMenu) + "</span></button>" +
        delBtn +
        '  <button type="button" class="btn btn-neutral btn-full" data-action="close-confirm">' + escapeHtml(t.stayInGame) + "</button>" +
        "</div>";
    } else if (ui.confirmType === "delete_match") {
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.deleteGameTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm" aria-label="' + escapeHtml(t.cancelBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<p class="muted-text" style="font-size:14px;">' + escapeHtml(t.deleteGameBody) + "</p>" +
        '<div class="grid-2">' +
        '  <button type="button" class="btn btn-neutral" data-action="close-confirm">' + escapeHtml(t.cancelBtn) + "</button>" +
        '  <button type="button" class="btn btn-danger-solid" data-action="confirm-delete-match">' + escapeHtml(t.deleteGameConfirm) + "</button>" +
        "</div>";
    } else if (ui.confirmType === "start_fresh") {
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.startFreshConfirmTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm" aria-label="' + escapeHtml(t.cancelBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<p class="muted-text" style="font-size:14px;">' + escapeHtml(t.startFreshConfirmBody) + "</p>" +
        '<div class="grid-2">' +
        '  <button type="button" class="btn btn-neutral" data-action="close-confirm">' + escapeHtml(t.cancelBtn) + "</button>" +
        '  <button type="button" class="btn btn-soft" data-action="confirm-start-fresh">' + escapeHtml(t.startFreshConfirmBtn) + "</button>" +
        "</div>";
    } else if (ui.confirmType === "scoring_rules") {
      var items =
        state.mode === "competitive"
          ? [t.compRule1, t.compRule2, t.compRule3, t.compRule4]
          : state.mode === "coop_talk"
            ? [t.coopTalkRule1, t.coopTalkRule2, t.coopTalkRule3]
            : [t.coopMindRule1, t.coopMindRule2, t.coopMindRule3];
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.scoringRulesTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm" aria-label="' + escapeHtml(t.closeBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<ul class="rules-list" style="list-style:disc;padding-left:18px;">' +
        items.map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("") +
        "</ul>" +
        '<button type="button" class="btn btn-navy btn-full btn-sm" data-action="close-confirm">' + escapeHtml(t.closeBtn) + "</button>";
    } else if (ui.confirmType === "confirm_zero_turn") {
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.confirmNextTurnTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm" aria-label="' + escapeHtml(t.cancelBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<p class="muted-text" style="font-size:14px;">' + escapeHtml(t.confirmNextTurnNoPoints) + "</p>" +
        '<div class="grid-2">' +
        '  <button type="button" class="btn btn-neutral" data-action="close-confirm">' + escapeHtml(t.cancelBtn) + "</button>" +
        '  <button type="button" class="btn btn-soft" data-action="confirm-zero-turn">' + escapeHtml(t.confirmNextTurnBtn) + "</button>" +
        "</div>";
    } else if (ui.confirmType === "reset_deck") {
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.resetDeckConfirmTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm" aria-label="' + escapeHtml(t.cancelBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<p class="muted-text" style="font-size:14px;">' + escapeHtml(t.resetDeckConfirmBody) + "</p>" +
        '<div class="grid-2">' +
        '  <button type="button" class="btn btn-neutral" data-action="close-confirm">' + escapeHtml(t.cancelBtn) + "</button>" +
        '  <button type="button" class="btn btn-navy" data-action="confirm-reset-deck">' + escapeHtml(t.resetDeckConfirmBtn) + "</button>" +
        "</div>";
    } else if (ui.confirmType === "reinstall") {
      html =
        '<div class="sheet-top-row">' +
        '  <h2 id="confirm-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.reinstallConfirmTitle) + "</h2>" +
        '  <button type="button" class="icon-btn" data-action="close-confirm"' + (ui.reinstalling ? " disabled" : "") + ' aria-label="' + escapeHtml(t.cancelBtn) + '">' + ICONS.close + "</button>" +
        "</div>" +
        '<p class="muted-text" style="font-size:14px;">' + escapeHtml(t.reinstallConfirmBody) + "</p>" +
        '<div class="grid-2">' +
        '  <button type="button" class="btn btn-neutral" data-action="close-confirm"' + (ui.reinstalling ? " disabled" : "") + ">" + escapeHtml(t.cancelBtn) + "</button>" +
        '  <button type="button" class="btn btn-navy" data-action="confirm-reinstall"' + (ui.reinstalling ? " disabled" : "") + ">" + escapeHtml(ui.reinstalling ? t.reinstallProgress : t.reinstallConfirmBtn) + "</button>" +
        "</div>";
    }

    elConfirmCard.innerHTML = html;
  }

  function renderIosModal() {
    if (!ui.iosModalOpen) {
      elIosModal.classList.add("hidden");
      elIosCard.innerHTML = "";
      return;
    }
    var t = getT();
    elIosModal.classList.remove("hidden");
    elIosCard.innerHTML =
      '<div class="sheet-top-row">' +
      '  <h2 id="ios-modal-title" class="page-heading" style="font-size:19px;">' + escapeHtml(t.iosInstallTitle) + "</h2>" +
      '  <button type="button" class="icon-btn" data-action="close-ios" aria-label="' + escapeHtml(t.closeBtn) + '">' + ICONS.close + "</button>" +
      "</div>" +
      '<ol class="rules-list" style="font-size:14px;">' +
      '  <li style="display:flex;gap:10px;"><strong>1.</strong><span>' + escapeHtml(t.iosInstallStep1) + "</span></li>" +
      '  <li style="display:flex;gap:10px;"><strong>2.</strong><span>' + escapeHtml(t.iosInstallStep2) + "</span></li>" +
      '  <li style="display:flex;gap:10px;"><strong>3.</strong><span>' + escapeHtml(t.iosInstallStep3) + "</span></li>" +
      "</ol>" +
      '<button type="button" class="btn btn-navy btn-full" data-action="close-ios">' + escapeHtml(t.closeBtn) + "</button>";
  }

  function renderModals() {
    renderSettingsModal();
    renderConfirmModal();
    renderIosModal();
  }

  function renderMain() {
    if (activePage === "home") renderHomeScreen();
    else if (activePage === "setup_mode") renderSetupModeScreen();
    else if (activePage === "setup_players") renderSetupPlayersScreen();
    else if (activePage === "handoff") renderHandoffScreen();
    else if (activePage === "task") renderTaskScreen();
    else if (activePage === "board") renderBoardScreen();
    else if (activePage === "reveal") renderRevealScreen();
    else if (activePage === "scoring") renderScoringScreen();
    else if (activePage === "victory") renderVictoryScreen();
    else renderHomeScreen();
  }

  function renderAll() {
    renderHeader();
    renderMain();
    renderModals();
    renderToast();
  }

  // ---------- Event Wiring ----------
  elLogoBtn.addEventListener("click", function () {
    triggerVibrate(10);
    if (activePage === "home") return;
    ui.confirmType = "exit";
    renderConfirmModal();
  });

  elLangBtn.addEventListener("click", toggleLanguage);

  elSettingsBtn.addEventListener("click", function () {
    triggerVibrate(10);
    ui.settingsOpen = true;
    renderSettingsModal();
  });

  // Close modals on backdrop click
  elSettingsModal.addEventListener("click", function (e) {
    if (e.target === elSettingsModal) {
      ui.settingsOpen = false;
      renderSettingsModal();
    }
  });
  elConfirmModal.addEventListener("click", function (e) {
    if (e.target === elConfirmModal && !ui.reinstalling) {
      ui.confirmType = null;
      renderConfirmModal();
    }
  });
  elIosModal.addEventListener("click", function (e) {
    if (e.target === elIosModal) {
      ui.iosModalOpen = false;
      renderIosModal();
    }
  });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (ui.confirmType && !ui.reinstalling) {
        ui.confirmType = null;
        renderConfirmModal();
      } else if (ui.iosModalOpen) {
        ui.iosModalOpen = false;
        renderIosModal();
      } else if (ui.settingsOpen) {
        ui.settingsOpen = false;
        renderSettingsModal();
      }
    }
  });

  // Delegated click handler
  document.getElementById("app").addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var btn = target.closest("[data-action]");
    if (!btn || btn.disabled) return;

    var action = btn.getAttribute("data-action");
    switch (action) {
      case "goto":
        triggerVibrate(8);
        setPage(btn.getAttribute("data-page") || "home");
        break;
      case "continue-game":
        triggerVibrate(12);
        setPage(lastPlayPage || "handoff");
        break;
      case "home-start-new":
        triggerVibrate(10);
        if (hasActiveMatch()) {
          ui.confirmType = "start_fresh";
          renderConfirmModal();
        } else {
          setPage("setup_mode");
        }
        break;
      case "ask-delete-match":
        triggerVibrate(10);
        ui.confirmType = "delete_match";
        renderConfirmModal();
        break;
      case "confirm-delete-match":
        triggerVibrate(16);
        ui.confirmType = null;
        deleteSavedMatch(true);
        break;
      case "confirm-start-fresh":
        triggerVibrate(12);
        ui.confirmType = null;
        deleteSavedMatch(false);
        setPage("setup_mode");
        break;
      case "confirm-exit-home":
        triggerVibrate(10);
        ui.confirmType = null;
        if (activePage === "victory" || state.gameFinished) {
          deleteSavedMatch(true);
        } else {
          setPage("home");
        }
        break;
      case "confirm-exit-delete":
        triggerVibrate(16);
        ui.confirmType = null;
        deleteSavedMatch(true);
        break;
      case "close-confirm":
        ui.confirmType = null;
        renderConfirmModal();
        break;
      case "close-settings":
        ui.settingsOpen = false;
        renderSettingsModal();
        break;
      case "close-ios":
        ui.iosModalOpen = false;
        renderIosModal();
        break;
      case "pwa-install":
        triggerInstall();
        break;
      case "set-mode":
        setMode(btn.getAttribute("data-mode"));
        break;
      case "add-player":
        addPlayer();
        break;
      case "remove-player":
        removePlayer(btn.getAttribute("data-id"));
        break;
      case "cycle-color":
        cyclePlayerColor(btn.getAttribute("data-id"));
        break;
      case "start-match":
        startNewGame();
        break;
      case "victory-home":
        deleteSavedMatch(true);
        break;
      case "flip-side":
        flipCardsSide();
        break;
      case "new-task-card":
        drawNewTaskCard();
        break;
      case "draw-secret":
        drawRandomSecretWord();
        break;
      case "slot-split":
        setSlotDiscSplit(Number(btn.getAttribute("data-slot")), Number(btn.getAttribute("data-left")));
        break;
      case "nudge-left": {
        var idxL = Number(btn.getAttribute("data-slot"));
        var slL = state.boardSlots[idxL];
        if (slL && !slL.locked) {
          setSlotDiscSplit(idxL, slL.leftCount === null ? 6 : Math.min(6, slL.leftCount + 1));
        }
        break;
      }
      case "nudge-right": {
        var idxR = Number(btn.getAttribute("data-slot"));
        var slR = state.boardSlots[idxR];
        if (slR && !slR.locked) {
          setSlotDiscSplit(idxR, slR.leftCount === null ? 0 : Math.max(0, slR.leftCount - 1));
        }
        break;
      }
      case "lock-slot":
        lockActiveSlot();
        break;
      case "unlock-last":
        unlockLastSlot();
        break;
      case "open-scoring-rules":
        triggerVibrate(8);
        ui.confirmType = "scoring_rules";
        renderConfirmModal();
        break;
      case "set-scoring-mode":
        setScoringMode(btn.getAttribute("data-mode"));
        break;
      case "auto-toggle-guesser":
        toggleAutoGuesser(btn.getAttribute("data-id"));
        break;
      case "auto-toggle-nobody":
        toggleAutoNobody();
        break;
      case "auto-talk-slot":
        selectAutoTalkSlot(Number(btn.getAttribute("data-slot")));
        break;
      case "auto-mind-slot":
        toggleAutoMindSlot(Number(btn.getAttribute("data-slot")));
        break;
      case "adj-player":
        adjustPlayerTurnScore(btn.getAttribute("data-id"), Number(btn.getAttribute("data-delta")));
        break;
      case "adj-team":
        adjustTeamTurnScore(Number(btn.getAttribute("data-delta")));
        break;
      case "reset-turn-deltas":
        resetCurrentTurnDeltas();
        break;
      case "finish-turn": {
        var explicitZero =
          state.autoNobodyGuessed ||
          (state.mode === "coop_talk" && state.autoCoopTalkSlot !== null);
        var hasPoints =
          state.mode === "competitive"
            ? Object.keys(state.currentTurnDeltas).some(function (k) { return (state.currentTurnDeltas[k] || 0) !== 0; })
            : state.currentTurnTeamDelta !== 0;
        if (!hasPoints && !explicitZero) {
          triggerVibrate(10);
          ui.confirmType = "confirm_zero_turn";
          renderConfirmModal();
        } else {
          completeTurnAndAdvance();
        }
        break;
      }
      case "confirm-zero-turn":
        ui.confirmType = null;
        completeTurnAndAdvance();
        break;
      case "set-settings-tab":
        triggerVibrate(6);
        ui.settingsTab = btn.getAttribute("data-tab") || "general";
        renderSettingsModal();
        break;
      case "toggle-setting": {
        var key = btn.getAttribute("data-key");
        if (key in settings) {
          settings[key] = !settings[key];
          saveSettings();
          if (key === "darkMode") applyTheme();
          if (key === "keepScreenAwake") syncWakeLock();
          if (settings.hapticsEnabled) triggerVibrate(12);
          if (key === "soundEnabled" && settings.soundEnabled) playDiscClick();
          renderSettingsModal();
        }
        break;
      }
      case "ask-reset-deck":
        triggerVibrate(10);
        ui.confirmType = "reset_deck";
        renderConfirmModal();
        break;
      case "confirm-reset-deck":
        ui.confirmType = null;
        resetDeckMemory();
        break;
      case "ask-reinstall":
        if (!navigator.onLine) break;
        triggerVibrate(10);
        ui.confirmType = "reinstall";
        renderConfirmModal();
        break;
      case "confirm-reinstall":
        reinstallApp();
        break;
      case "del-custom":
        deleteCustomCard(btn.getAttribute("data-type"), btn.getAttribute("data-id"));
        break;
    }
  });

  // Player name inline input (keeps keyboard open without re-rendering)
  elMain.addEventListener("input", function (e) {
    var input = e.target;
    if (!input || !input.getAttribute) return;
    var pid = input.getAttribute("data-player-input");
    if (!pid) return;
    for (var i = 0; i < state.players.length; i++) {
      if (state.players[i].id === pid) {
        state.players[i].name = input.value;
        saveState();
        break;
      }
    }
  });

  // Custom deck forms inside Settings modal
  elSettingsCard.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form) return;
    if (form.id === "custom-def-form") {
      e.preventDefault();
      var fd = new FormData(form);
      var a = String(fd.get("defA") || "").trim();
      var b = String(fd.get("defB") || "").trim();
      if (!a || !b) return;
      addCustomDefinitionCard(a, b);
    } else if (form.id === "custom-task-form") {
      e.preventDefault();
      var ft = new FormData(form);
      var sideA = [];
      var sideB = [];
      for (var i = 1; i <= 5; i++) {
        var wa = String(ft.get("taskA" + i) || "").trim();
        var wb = String(ft.get("taskB" + i) || "").trim();
        if (!wa || !wb) return;
        sideA.push(wa);
        sideB.push(wb);
      }
      addCustomTaskCard(sideA, sideB);
    }
  });

  // ---------- Pointer Drag on Board Grooves + Hold-to-Reveal ----------
  var activeDragSlot = null;

  function applyGroovePointer(grooveEl, clientX) {
    var slotIdx = Number(grooveEl.getAttribute("data-groove-slot"));
    if (slotIdx !== findActiveSlotIndex()) return;
    var rect = grooveEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    var leftCount = Math.round((1 - ratio) * 6);
    setSlotDiscSplit(slotIdx, leftCount);
  }

  elMain.addEventListener("pointerdown", function (e) {
    var holdEl = e.target && e.target.closest ? e.target.closest("[data-hold-mode]") : null;
    if (holdEl) {
      e.preventDefault();
      try { holdEl.setPointerCapture(e.pointerId); } catch (err) {}
      startHold(holdEl, holdEl.getAttribute("data-hold-mode"));
      return;
    }

    var groove = e.target && e.target.closest ? e.target.closest("[data-groove-slot]") : null;
    if (groove && groove.classList.contains("editable")) {
      activeDragSlot = Number(groove.getAttribute("data-groove-slot"));
      try { groove.setPointerCapture(e.pointerId); } catch (err) {}
      applyGroovePointer(groove, e.clientX);
    }
  });

  elMain.addEventListener("pointermove", function (e) {
    if (activeDragSlot === null) return;
    var groove = elMain.querySelector('[data-groove-slot="' + activeDragSlot + '"]');
    if (!groove || !groove.classList.contains("editable")) {
      activeDragSlot = null;
      return;
    }
    applyGroovePointer(groove, e.clientX);
  });

  elMain.addEventListener("contextmenu", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-hold-mode]")) {
      e.preventDefault();
    }
  });

  window.addEventListener("pointerup", function () {
    activeDragSlot = null;
    cancelHold(true);
  });
  window.addEventListener("pointercancel", function () {
    activeDragSlot = null;
    cancelHold(false);
  });
  window.addEventListener("blur", function () {
    activeDragSlot = null;
    cancelHold(false);
  });

  // Keyboard support for grooves & hold buttons
  elMain.addEventListener("keydown", function (e) {
    var holdEl = e.target && e.target.closest ? e.target.closest("[data-hold-mode]") : null;
    if (holdEl && (e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      startHold(holdEl, holdEl.getAttribute("data-hold-mode"));
      return;
    }

    var groove = e.target && e.target.closest ? e.target.closest("[data-groove-slot]") : null;
    if (!groove || !groove.classList.contains("editable")) return;
    var slotIdx = Number(groove.getAttribute("data-groove-slot"));
    var slot = state.boardSlots[slotIdx];
    if (!slot || slot.locked) return;
    var cur = slot.leftCount === null ? 3 : slot.leftCount;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSlotDiscSplit(slotIdx, Math.min(6, cur + 1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSlotDiscSplit(slotIdx, Math.max(0, cur - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSlotDiscSplit(slotIdx, 6);
    } else if (e.key === "End") {
      e.preventDefault();
      setSlotDiscSplit(slotIdx, 0);
    }
  });

  window.addEventListener("keyup", function (e) {
    if (e.key === " " || e.key === "Enter") {
      cancelHold(true);
    }
  });

  // ---------- Accidental Reload / Tab-Close Guard ----------
  window.addEventListener("beforeunload", function (e) {
    if (allowIntentionalReload) return;
    if (hasActiveMatch()) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // ---------- Connectivity & PWA Install Events ----------
  function handleConnectivity() {
    renderToast();
    if (ui.settingsOpen) renderSettingsModal();
  }

  window.addEventListener("online", handleConnectivity);
  window.addEventListener("offline", handleConnectivity);

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    pwa.deferredPrompt = e;
    renderAll();
  });

  window.addEventListener("appinstalled", function () {
    pwa.isInstalled = true;
    pwa.deferredPrompt = null;
    renderAll();
  });

  // ---------- Strictly Isolated Service Worker Registration (GitHub Pages Safe) ----------
  if (
    "serviceWorker" in navigator &&
    (window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    window.addEventListener("load", function () {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./" })
        .catch(function (err) {
          console.warn("Service Worker registration skipped:", err);
        });
    });
  }

  // Initial Boot
  applyTheme();
  syncWakeLock();
  renderAll();
  if (activePage === "victory") {
    startConfetti();
  }
})();
