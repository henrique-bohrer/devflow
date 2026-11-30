import { t } from './i18n.js';

// ============================================================================
// Constants & Defaults
// ============================================================================

const STORAGE_KEYS = {
  settings: 'devflow_settings_v2',
  tasks: 'devflow_tasks_v2',
  activeTaskId: 'devflow_active_task_v2',
  stats: 'devflow_stats_v2',
  lang: 'devflow_lang_v2',
  radioStation: 'devflow_radio_station_v2',
  radioVolume: 'devflow_radio_volume_v2',
};

const PRESETS = {
  default: { focus: 25, shortBreak: 5, longBreak: 15, cyclesBeforeLongBreak: 4 },
  intense: { focus: 30, shortBreak: 5, longBreak: 15, cyclesBeforeLongBreak: 4 },
  long: { focus: 50, shortBreak: 10, longBreak: 20, cyclesBeforeLongBreak: 2 },
};

const DEFAULT_SETTINGS = {
  ...PRESETS.default,
  autoStart: false,
  sounds: true,
  duckVolume: true,
};

const RADIO_STATIONS = [
  { id: 'lofi', name: 'Lo-Fi Beats', url: 'https://lofi.stream.laut.fm/lofi' },
  { id: 'chill', name: 'Chill & Groove', url: 'https://ice2.somafm.com/groovesalad-128-mp3' },
  { id: 'jazz', name: 'Jazz Instrumental', url: 'https://jazz.stream.laut.fm/jazz' },
  { id: 'synth', name: 'Synthwave', url: 'https://ice2.somafm.com/vaporwaves-128-mp3' },
  { id: 'ambient', name: 'Deep Ambient', url: 'https://ice2.somafm.com/dronezone-128-mp3' },
];

const RING_RADIUS = 118;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const ICONS = {
  play: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>`,
  pause: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>`,
  radioPlay: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>`,
  radioPause: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>`,
  radioSpinner: `<svg class="icon icon-sm spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>`,
  volHigh: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" />`,
  volLow: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" />`,
  volMute: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />`,
  check: `<svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>`,
  target: `<svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" fill="currentColor" /></svg>`,
  trash: `<svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>`,
};

// ============================================================================
// DOM References
// ============================================================================

const dom = {
  body: document.body,
  dailyCyclesValue: document.getElementById('daily-cycles-value'),
  dailyMinutesValue: document.getElementById('daily-minutes-value'),
  langToggleBtn: document.getElementById('lang-toggle-btn'),
  langOptions: document.querySelectorAll('.lang-option'),
  openSettingsBtn: document.getElementById('open-settings-btn'),

  // Timer
  modeTabs: document.querySelectorAll('.mode-tab'),
  modeStatusLabel: document.getElementById('mode-status-label'),
  timerDisplay: document.getElementById('timer-display'),
  progressCircle: document.getElementById('timer-progress-circle'),
  cycleDots: document.getElementById('cycle-dots'),
  toggleTimerBtn: document.getElementById('toggle-timer-btn'),
  toggleTimerIcon: document.getElementById('toggle-timer-icon'),
  toggleTimerLabel: document.getElementById('toggle-timer-label'),
  resetTimerBtn: document.getElementById('reset-timer-btn'),
  skipTimerBtn: document.getElementById('skip-timer-btn'),

  // Active Focus Task Banner
  activeTaskBanner: document.getElementById('active-task-banner'),
  activeTaskTitle: document.getElementById('active-task-title'),
  completeActiveTaskBtn: document.getElementById('complete-active-task-btn'),

  // Tasks
  taskForm: document.getElementById('task-form'),
  taskInput: document.getElementById('task-input'),
  taskList: document.getElementById('task-list'),
  tasksCounter: document.getElementById('tasks-counter'),
  tasksEmpty: document.getElementById('tasks-empty'),
  clearCompletedBtn: document.getElementById('clear-completed-btn'),

  // Radio
  radioAudio: document.getElementById('radio-audio'),
  radioPlayBtn: document.getElementById('radio-play-btn'),
  radioPlayIcon: document.getElementById('radio-play-icon'),
  radioPrevBtn: document.getElementById('radio-prev-btn'),
  radioNextBtn: document.getElementById('radio-next-btn'),
  radioStationBtn: document.getElementById('radio-station-btn'),
  radioStationName: document.getElementById('radio-station-name'),
  radioStationMenu: document.getElementById('radio-station-menu'),
  radioStatusDot: document.getElementById('radio-status-dot'),
  radioStatusText: document.getElementById('radio-status-text'),
  radioMuteBtn: document.getElementById('radio-mute-btn'),
  radioVolumeIcon: document.getElementById('radio-volume-icon'),
  radioVolumeSlider: document.getElementById('radio-volume-slider'),

  // Settings Modal
  settingsModal: document.getElementById('settings-modal'),
  closeSettingsBtn: document.getElementById('close-settings-btn'),
  settingsForm: document.getElementById('settings-form'),
  presetChips: document.querySelectorAll('.preset-chip'),
  settingFocus: document.getElementById('setting-focus'),
  settingShortBreak: document.getElementById('setting-short-break'),
  settingLongBreak: document.getElementById('setting-long-break'),
  settingCycles: document.getElementById('setting-cycles'),
  settingAutoStart: document.getElementById('setting-auto-start'),
  settingSounds: document.getElementById('setting-sounds'),
  settingDuckVolume: document.getElementById('setting-duck-volume'),
  resetSettingsBtn: document.getElementById('reset-settings-btn'),

  // Feedback & Sounds
  toast: document.getElementById('toast'),
  alarmSound: document.getElementById('alarm-sound'),
  tickSound: document.getElementById('tick-sound'),
};

// ============================================================================
// Application State
// ============================================================================

const state = {
  lang: loadLang(),
  settings: loadSettings(),
  mode: 'focus', // 'focus' | 'shortBreak' | 'longBreak'
  isRunning: false,
  hasStarted: false,
  totalSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  endTimestamp: null,
  intervalId: null,
  warningPlayed: false,
  soundsUnlocked: false,
  cycleProgress: 0, // completed focus blocks within current set
  stats: loadTodayStats(),
  tasks: loadTasks(),
  activeTaskId: localStorage.getItem(STORAGE_KEYS.activeTaskId) || null,

  // Radio state
  stationId: loadStationId(),
  userVolume: loadVolume(),
  isMuted: false,
  radioStatus: 'ready', // 'ready' | 'loading' | 'playing' | 'paused' | 'error'
  volumeFadeFrame: null,

  // Toast
  toastTimeout: null,
};

// ============================================================================
// Storage Helpers
// ============================================================================

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadLang() {
  const saved = localStorage.getItem(STORAGE_KEYS.lang);
  if (saved === 'pt' || saved === 'en') return saved;
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      focus: clampNumber(parsed.focus, 1, 120, DEFAULT_SETTINGS.focus),
      shortBreak: clampNumber(parsed.shortBreak, 1, 60, DEFAULT_SETTINGS.shortBreak),
      longBreak: clampNumber(parsed.longBreak, 1, 90, DEFAULT_SETTINGS.longBreak),
      cyclesBeforeLongBreak: clampNumber(parsed.cyclesBeforeLongBreak, 1, 8, DEFAULT_SETTINGS.cyclesBeforeLongBreak),
      autoStart: Boolean(parsed.autoStart),
      sounds: parsed.sounds !== false,
      duckVolume: parsed.duckVolume !== false,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
}

function loadTodayStats() {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.stats);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.date === today) {
        return { date: today, cycles: parsed.cycles || 0, focusMinutes: parsed.focusMinutes || 0 };
      }
    }
  } catch {
    // ignore corrupted storage
  }
  return { date: today, cycles: 0, focusMinutes: 0 };
}

function saveTodayStats() {
  const today = getTodayKey();
  if (state.stats.date !== today) {
    state.stats = { date: today, cycles: 0, focusMinutes: 0 };
  }
  localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(state.stats));
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tasks);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(state.tasks));
  if (state.activeTaskId) {
    localStorage.setItem(STORAGE_KEYS.activeTaskId, state.activeTaskId);
  } else {
    localStorage.removeItem(STORAGE_KEYS.activeTaskId);
  }
}

function loadStationId() {
  const saved = localStorage.getItem(STORAGE_KEYS.radioStation);
  return RADIO_STATIONS.some((s) => s.id === saved) ? saved : RADIO_STATIONS[0].id;
}

function loadVolume() {
  const stored = localStorage.getItem(STORAGE_KEYS.radioVolume);
  if (stored === null) return 0.5;
  const raw = Number(stored);
  if (Number.isFinite(raw) && raw >= 0 && raw <= 1) return raw;
  return 0.5;
}

function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

// ============================================================================
// Toast & Notifications
// ============================================================================

function showToast(message) {
  if (state.toastTimeout) clearTimeout(state.toastTimeout);
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  state.toastTimeout = setTimeout(() => {
    dom.toast.hidden = true;
  }, 2400);
}

function maybeRequestNotifications() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {});
  }
}

function sendDesktopNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body, icon: 'icone.png' });
    } catch {
      // ignore on platforms blocking Notification constructor
    }
  }
}

function unlockAlertSounds() {
  if (state.soundsUnlocked) return;
  state.soundsUnlocked = true;
  [dom.alarmSound, dom.tickSound].forEach((audio) => {
    audio.muted = true;
    audio.play().then(() => {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = false;
    }).catch(() => {
      audio.muted = false;
    });
  });
}

function playAlertSound(audioEl) {
  if (!state.settings.sounds || !audioEl) return;
  audioEl.currentTime = 0;
  audioEl.play().catch(() => {});
}

// ============================================================================
// Internationalization (PT / EN)
// ============================================================================

function applyTranslations() {
  const lang = state.lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(lang, el.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(lang, el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(lang, el.dataset.i18nTitle);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(lang, el.dataset.i18nAria));
  });

  dom.langOptions.forEach((opt) => {
    opt.classList.toggle('is-active', opt.dataset.lang === lang);
  });

  updateModeUI();
  updateTimerButtonUI();
  updateRadioStatusUI();
  updateVolumeIconUI();
  renderTasks();
  updateDocumentTitle();
}

function toggleLanguage() {
  state.lang = state.lang === 'pt' ? 'en' : 'pt';
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  applyTranslations();
}

// ============================================================================
// Timer Engine (Timestamp-accurate, zero tab drift)
// ============================================================================

function getModeDurationSeconds(mode) {
  const minutes = {
    focus: state.settings.focus,
    shortBreak: state.settings.shortBreak,
    longBreak: state.settings.longBreak,
  }[mode];
  return (minutes || 25) * 60;
}

function formatClock(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDurationMinutes(totalMinutes) {
  if (totalMinutes < 60) return `${totalMinutes}m`;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function updateDocumentTitle() {
  const clock = formatClock(state.remainingSeconds);
  const modeKey = {
    focus: 'mode_focus',
    shortBreak: 'mode_short_break',
    longBreak: 'mode_long_break',
  }[state.mode];
  document.title = `${clock} · ${t(state.lang, modeKey)} — DevFlow`;
}

function updateProgressRing() {
  const ratio = state.totalSeconds > 0 ? state.remainingSeconds / state.totalSeconds : 1;
  const clamped = Math.max(0, Math.min(1, ratio));
  const offset = RING_CIRCUMFERENCE * (1 - clamped);
  dom.progressCircle.style.strokeDashoffset = String(offset);
}

function renderCycleDots() {
  const total = state.settings.cyclesBeforeLongBreak;
  const filled = state.cycleProgress % total;
  const isAtFullSet = state.mode === 'longBreak' && state.cycleProgress > 0 && filled === 0;

  dom.cycleDots.innerHTML = '';
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'cycle-dot';
    if (isAtFullSet || i < filled) {
      dot.classList.add('is-filled');
    } else if (state.mode === 'focus' && i === filled) {
      dot.classList.add('is-current');
    }
    dom.cycleDots.appendChild(dot);
  }
}

function renderDailyStats() {
  const today = getTodayKey();
  if (state.stats.date !== today) {
    state.stats = { date: today, cycles: 0, focusMinutes: 0 };
    saveTodayStats();
  }
  dom.dailyCyclesValue.textContent = String(state.stats.cycles);
  dom.dailyMinutesValue.textContent = formatDurationMinutes(state.stats.focusMinutes);
}

function updateModeUI() {
  dom.body.dataset.mode = state.mode;
  dom.modeTabs.forEach((tab) => {
    const active = tab.dataset.mode === state.mode;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const statusKey = {
    focus: 'status_focus',
    shortBreak: 'status_short_break',
    longBreak: 'status_long_break',
  }[state.mode];
  dom.modeStatusLabel.textContent = t(state.lang, statusKey);
  renderCycleDots();
}

function updateTimerButtonUI() {
  dom.body.classList.toggle('is-running', state.isRunning);
  if (state.isRunning) {
    dom.toggleTimerIcon.innerHTML = ICONS.pause;
    dom.toggleTimerLabel.textContent = t(state.lang, 'pause');
  } else {
    dom.toggleTimerIcon.innerHTML = ICONS.play;
    dom.toggleTimerLabel.textContent = t(state.lang, state.hasStarted ? 'resume' : 'start');
  }
}

function updateTimerDisplay() {
  dom.timerDisplay.textContent = formatClock(state.remainingSeconds);
  const isWarning = state.isRunning && state.remainingSeconds <= 10 && state.remainingSeconds > 0;
  dom.timerDisplay.classList.toggle('is-warning', isWarning);
  updateProgressRing();
  updateDocumentTitle();
}

function setMode(mode, { autoStart = false } = {}) {
  stopTimerInterval();
  state.mode = mode;
  state.isRunning = false;
  state.hasStarted = false;
  state.warningPlayed = false;
  state.totalSeconds = getModeDurationSeconds(mode);
  state.remainingSeconds = state.totalSeconds;
  state.endTimestamp = null;

  updateModeUI();
  updateTimerDisplay();
  updateTimerButtonUI();
  applyRadioModeVolume();

  if (autoStart) {
    startTimer();
  }
}

function stopTimerInterval() {
  if (state.intervalId) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }
}

function startTimer() {
  if (state.isRunning) return;
  unlockAlertSounds();
  maybeRequestNotifications();

  state.isRunning = true;
  state.hasStarted = true;
  state.endTimestamp = Date.now() + state.remainingSeconds * 1000;
  updateTimerButtonUI();
  applyRadioModeVolume();

  state.intervalId = setInterval(tickTimer, 250);
  tickTimer();
}

function pauseTimer() {
  if (!state.isRunning) return;
  const remaining = Math.max(0, Math.ceil((state.endTimestamp - Date.now()) / 1000));
  state.remainingSeconds = remaining;
  state.isRunning = false;
  state.endTimestamp = null;
  stopTimerInterval();
  updateTimerDisplay();
  updateTimerButtonUI();
}

function toggleTimer() {
  if (state.isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function resetTimer() {
  stopTimerInterval();
  state.isRunning = false;
  state.hasStarted = false;
  state.warningPlayed = false;
  state.totalSeconds = getModeDurationSeconds(state.mode);
  state.remainingSeconds = state.totalSeconds;
  state.endTimestamp = null;
  updateTimerDisplay();
  updateTimerButtonUI();
}

function tickTimer() {
  if (!state.isRunning || !state.endTimestamp) return;
  const remaining = Math.ceil((state.endTimestamp - Date.now()) / 1000);

  if (remaining !== state.remainingSeconds) {
    state.remainingSeconds = Math.max(0, remaining);
    updateTimerDisplay();

    if (state.remainingSeconds === 10 && !state.warningPlayed) {
      state.warningPlayed = true;
      playAlertSound(dom.tickSound);
    }
  }

  if (remaining <= 0) {
    handleStageComplete();
  }
}

function handleStageComplete() {
  stopTimerInterval();
  state.isRunning = false;
  state.endTimestamp = null;

  if (state.mode === 'focus') {
    state.cycleProgress += 1;
    state.stats.cycles += 1;
    state.stats.focusMinutes += state.settings.focus;
    saveTodayStats();
    renderDailyStats();

    playAlertSound(dom.alarmSound);
    sendDesktopNotification(
      t(state.lang, 'notif_focus_done_title'),
      t(state.lang, 'notif_focus_done_body')
    );

    const nextMode =
      state.cycleProgress % state.settings.cyclesBeforeLongBreak === 0
        ? 'longBreak'
        : 'shortBreak';
    setMode(nextMode, { autoStart: state.settings.autoStart });
  } else {
    if (state.mode === 'longBreak') {
      state.cycleProgress = 0;
    }
    playAlertSound(dom.tickSound);
    sendDesktopNotification(
      t(state.lang, 'notif_break_done_title'),
      t(state.lang, 'notif_break_done_body')
    );
    setMode('focus', { autoStart: state.settings.autoStart });
  }
}

function skipStage() {
  if (state.mode === 'focus') {
    const nextIsLong =
      (state.cycleProgress + 1) % state.settings.cyclesBeforeLongBreak === 0 &&
      state.cycleProgress > 0;
    setMode(nextIsLong ? 'longBreak' : 'shortBreak');
  } else {
    if (state.mode === 'longBreak') {
      state.cycleProgress = 0;
    }
    setMode('focus');
  }
}

// ============================================================================
// Tasks (Local-First + Focus Pinning)
// ============================================================================

function syncActiveTaskBanner() {
  const activeTask = state.tasks.find((task) => task.id === state.activeTaskId && !task.done);
  if (!activeTask) {
    state.activeTaskId = null;
    dom.activeTaskBanner.hidden = true;
    return;
  }
  dom.activeTaskTitle.textContent = activeTask.title;
  dom.activeTaskBanner.hidden = false;
}

function renderTasks() {
  dom.taskList.innerHTML = '';

  const total = state.tasks.length;
  const doneCount = state.tasks.filter((task) => task.done).length;
  dom.tasksCounter.textContent = `${doneCount}/${total}`;
  dom.clearCompletedBtn.hidden = doneCount === 0;
  dom.tasksEmpty.hidden = total > 0;

  syncActiveTaskBanner();

  // Undone tasks first, completed tasks below
  const ordered = [
    ...state.tasks.filter((task) => !task.done),
    ...state.tasks.filter((task) => task.done),
  ];

  ordered.forEach((task) => {
    const isFocused = !task.done && task.id === state.activeTaskId;

    const li = document.createElement('li');
    li.className = 'task-item';
    if (task.done) li.classList.add('is-done');
    if (isFocused) li.classList.add('is-focused');

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'task-check-btn';
    checkBtn.setAttribute('aria-label', t(state.lang, 'complete_task'));
    checkBtn.title = t(state.lang, 'complete_task');
    checkBtn.innerHTML = ICONS.check;
    checkBtn.addEventListener('click', () => toggleTaskDone(task.id));

    const bodyBtn = document.createElement('button');
    bodyBtn.type = 'button';
    bodyBtn.className = 'task-body-btn';
    bodyBtn.title = task.done
      ? ''
      : t(state.lang, isFocused ? 'unset_focus_task' : 'set_focus_task');

    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = task.title;
    bodyBtn.appendChild(textSpan);

    if (isFocused) {
      const badge = document.createElement('span');
      badge.className = 'task-focus-badge';
      badge.textContent = t(state.lang, 'in_focus_badge');
      bodyBtn.appendChild(badge);
    }

    bodyBtn.addEventListener('click', () => {
      if (!task.done) toggleActiveTask(task.id);
    });

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    if (!task.done) {
      const focusBtn = document.createElement('button');
      focusBtn.type = 'button';
      focusBtn.className = `task-action-icon${isFocused ? ' is-active-focus' : ''}`;
      focusBtn.title = t(state.lang, isFocused ? 'unset_focus_task' : 'set_focus_task');
      focusBtn.setAttribute('aria-label', focusBtn.title);
      focusBtn.innerHTML = ICONS.target;
      focusBtn.addEventListener('click', () => toggleActiveTask(task.id));
      actions.appendChild(focusBtn);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'task-action-icon delete-btn';
    deleteBtn.title = t(state.lang, 'delete_task');
    deleteBtn.setAttribute('aria-label', deleteBtn.title);
    deleteBtn.innerHTML = ICONS.trash;
    deleteBtn.addEventListener('click', () => deleteTask(task.id));
    actions.appendChild(deleteBtn);

    li.append(checkBtn, bodyBtn, actions);
    dom.taskList.appendChild(li);
  });
}

function addTask(title) {
  const clean = title.trim();
  if (!clean) return;
  const newTask = {
    id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: clean,
    done: false,
  };
  state.tasks.unshift(newTask);
  if (!state.activeTaskId) {
    state.activeTaskId = newTask.id;
  }
  saveTasks();
  renderTasks();
}

function toggleTaskDone(taskId) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.done = !task.done;

  if (task.done && state.activeTaskId === taskId) {
    state.activeTaskId = null;
    showToast(t(state.lang, 'toast_task_done'));
  }

  saveTasks();
  renderTasks();
}

function toggleActiveTask(taskId) {
  state.activeTaskId = state.activeTaskId === taskId ? null : taskId;
  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  state.tasks = state.tasks.filter((item) => item.id !== taskId);
  if (state.activeTaskId === taskId) {
    state.activeTaskId = null;
  }
  saveTasks();
  renderTasks();
}

function clearCompletedTasks() {
  state.tasks = state.tasks.filter((item) => !item.done);
  saveTasks();
  renderTasks();
}

// ============================================================================
// Curated Ambient Radio Player (No Forced Autoplay + Respectful Ducking)
// ============================================================================

function renderStationMenu() {
  const current = getCurrentStation();
  dom.radioStationName.textContent = current.name;
  dom.radioStationMenu.innerHTML = '';

  RADIO_STATIONS.forEach((station) => {
    const isSelected = station.id === state.stationId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'option';
    btn.className = `radio-station-option${isSelected ? ' is-selected' : ''}`;
    btn.setAttribute('aria-selected', String(isSelected));

    const label = document.createElement('span');
    label.textContent = station.name;
    btn.appendChild(label);

    if (isSelected) {
      const dot = document.createElement('span');
      dot.className = 'check-dot';
      dot.setAttribute('aria-hidden', 'true');
      btn.appendChild(dot);
    }

    btn.addEventListener('click', () => {
      selectStation(station.id);
      closeStationMenu();
    });

    dom.radioStationMenu.appendChild(btn);
  });
}

function openStationMenu() {
  renderStationMenu();
  dom.radioStationMenu.hidden = false;
  dom.radioStationBtn.setAttribute('aria-expanded', 'true');
}

function closeStationMenu() {
  dom.radioStationMenu.hidden = true;
  dom.radioStationBtn.setAttribute('aria-expanded', 'false');
}

function toggleStationMenu() {
  if (dom.radioStationMenu.hidden) {
    openStationMenu();
  } else {
    closeStationMenu();
  }
}

function getCurrentStation() {
  return RADIO_STATIONS.find((s) => s.id === state.stationId) || RADIO_STATIONS[0];
}

function updateRadioStatusUI() {
  const statusMap = {
    ready: { key: 'radio_ready', dot: '' },
    loading: { key: 'radio_loading', dot: 'is-loading' },
    playing: { key: 'radio_playing', dot: 'is-playing' },
    paused: { key: 'radio_paused', dot: '' },
    error: { key: 'radio_error', dot: 'is-error' },
  };
  const info = statusMap[state.radioStatus] || statusMap.ready;
  dom.radioStatusText.textContent = t(state.lang, info.key);
  dom.radioStatusDot.className = `radio-status-dot ${info.dot}`.trim();

  if (state.radioStatus === 'loading') {
    dom.radioPlayIcon.innerHTML = ICONS.radioSpinner;
  } else if (state.radioStatus === 'playing') {
    dom.radioPlayIcon.innerHTML = ICONS.radioPause;
  } else {
    dom.radioPlayIcon.innerHTML = ICONS.radioPlay;
  }
}

function updateVolumeSliderFill() {
  const pct = state.isMuted ? 0 : Math.round(state.userVolume * 100);
  dom.radioVolumeSlider.value = String(pct);
  dom.radioVolumeSlider.style.background =
    `linear-gradient(to right, var(--accent) ${pct}%, var(--bg-input) ${pct}%)`;
}

function updateVolumeIconUI() {
  const effective = state.isMuted ? 0 : state.userVolume;
  if (effective === 0) {
    dom.radioVolumeIcon.innerHTML = ICONS.volMute;
    dom.radioMuteBtn.title = t(state.lang, 'radio_unmute');
  } else if (effective < 0.45) {
    dom.radioVolumeIcon.innerHTML = ICONS.volLow;
    dom.radioMuteBtn.title = t(state.lang, 'radio_mute');
  } else {
    dom.radioVolumeIcon.innerHTML = ICONS.volHigh;
    dom.radioMuteBtn.title = t(state.lang, 'radio_mute');
  }
}

function getTargetAudioVolume() {
  if (state.isMuted) return 0;
  const shouldDuck = state.settings.duckVolume && state.mode !== 'focus';
  return shouldDuck ? state.userVolume * 0.35 : state.userVolume;
}

function fadeAudioVolumeTo(target, durationMs = 900) {
  if (state.volumeFadeFrame) {
    cancelAnimationFrame(state.volumeFadeFrame);
    state.volumeFadeFrame = null;
  }
  const start = dom.radioAudio.volume;
  const delta = target - start;
  if (Math.abs(delta) < 0.005 || dom.radioAudio.paused) {
    dom.radioAudio.volume = Math.max(0, Math.min(1, target));
    return;
  }

  const startTime = performance.now();
  function step(now) {
    const progress = Math.min(1, (now - startTime) / durationMs);
    const eased = 1 - Math.pow(1 - progress, 3);
    dom.radioAudio.volume = Math.max(0, Math.min(1, start + delta * eased));
    if (progress < 1) {
      state.volumeFadeFrame = requestAnimationFrame(step);
    } else {
      state.volumeFadeFrame = null;
    }
  }
  state.volumeFadeFrame = requestAnimationFrame(step);
}

function applyRadioModeVolume() {
  fadeAudioVolumeTo(getTargetAudioVolume());
}

function playCurrentStation() {
  const station = getCurrentStation();
  state.radioStatus = 'loading';
  updateRadioStatusUI();

  dom.radioAudio.src = station.url;
  dom.radioAudio.volume = getTargetAudioVolume();
  dom.radioAudio.load();
  dom.radioAudio.play().catch(() => {
    state.radioStatus = 'error';
    updateRadioStatusUI();
  });
}

function toggleRadio() {
  if (state.radioStatus === 'playing' || state.radioStatus === 'loading') {
    dom.radioAudio.pause();
    dom.radioAudio.removeAttribute('src');
    dom.radioAudio.load();
    state.radioStatus = 'paused';
    updateRadioStatusUI();
  } else {
    playCurrentStation();
  }
}

function selectStation(stationId) {
  state.stationId = stationId;
  localStorage.setItem(STORAGE_KEYS.radioStation, stationId);
  renderStationMenu();

  if (state.radioStatus === 'playing' || state.radioStatus === 'loading') {
    playCurrentStation();
  } else {
    state.radioStatus = 'ready';
    updateRadioStatusUI();
  }
}

function stepStation(direction) {
  const idx = RADIO_STATIONS.findIndex((s) => s.id === state.stationId);
  const nextIdx = (idx + direction + RADIO_STATIONS.length) % RADIO_STATIONS.length;
  selectStation(RADIO_STATIONS[nextIdx].id);
}

// ============================================================================
// Settings Modal
// ============================================================================

function syncPresetChipHighlight() {
  const focus = Number(dom.settingFocus.value);
  const shortBreak = Number(dom.settingShortBreak.value);
  const longBreak = Number(dom.settingLongBreak.value);
  const cycles = Number(dom.settingCycles.value);

  dom.presetChips.forEach((chip) => {
    const preset = PRESETS[chip.dataset.preset];
    const matches =
      preset &&
      preset.focus === focus &&
      preset.shortBreak === shortBreak &&
      preset.longBreak === longBreak &&
      preset.cyclesBeforeLongBreak === cycles;
    chip.classList.toggle('is-active', Boolean(matches));
  });
}

function populateSettingsForm(settingsObj) {
  dom.settingFocus.value = String(settingsObj.focus);
  dom.settingShortBreak.value = String(settingsObj.shortBreak);
  dom.settingLongBreak.value = String(settingsObj.longBreak);
  dom.settingCycles.value = String(settingsObj.cyclesBeforeLongBreak);
  dom.settingAutoStart.checked = settingsObj.autoStart;
  dom.settingSounds.checked = settingsObj.sounds;
  dom.settingDuckVolume.checked = settingsObj.duckVolume;
  syncPresetChipHighlight();
}

function openSettingsModal() {
  populateSettingsForm(state.settings);
  dom.settingsModal.hidden = false;
  dom.settingFocus.focus();
}

function closeSettingsModal() {
  dom.settingsModal.hidden = true;
}

function handleSaveSettings(event) {
  event.preventDefault();
  const prevDurations = `${state.settings.focus}-${state.settings.shortBreak}-${state.settings.longBreak}`;

  state.settings = {
    focus: clampNumber(dom.settingFocus.value, 1, 120, DEFAULT_SETTINGS.focus),
    shortBreak: clampNumber(dom.settingShortBreak.value, 1, 60, DEFAULT_SETTINGS.shortBreak),
    longBreak: clampNumber(dom.settingLongBreak.value, 1, 90, DEFAULT_SETTINGS.longBreak),
    cyclesBeforeLongBreak: clampNumber(dom.settingCycles.value, 1, 8, DEFAULT_SETTINGS.cyclesBeforeLongBreak),
    autoStart: dom.settingAutoStart.checked,
    sounds: dom.settingSounds.checked,
    duckVolume: dom.settingDuckVolume.checked,
  };

  saveSettings();
  renderCycleDots();
  applyRadioModeVolume();

  const nextDurations = `${state.settings.focus}-${state.settings.shortBreak}-${state.settings.longBreak}`;
  if (prevDurations !== nextDurations && !state.isRunning) {
    resetTimer();
  }

  closeSettingsModal();
  showToast(t(state.lang, 'toast_settings_saved'));
}

function handleResetDefaults() {
  populateSettingsForm(DEFAULT_SETTINGS);
  showToast(t(state.lang, 'toast_settings_reset'));
}

// ============================================================================
// Event Bindings & Initialization
// ============================================================================

function bindEvents() {
  // Header
  dom.langToggleBtn.addEventListener('click', toggleLanguage);
  dom.openSettingsBtn.addEventListener('click', openSettingsModal);

  // Timer
  dom.modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setMode(tab.dataset.mode));
  });
  dom.toggleTimerBtn.addEventListener('click', toggleTimer);
  dom.resetTimerBtn.addEventListener('click', resetTimer);
  dom.skipTimerBtn.addEventListener('click', skipStage);

  // Active task banner check
  dom.completeActiveTaskBtn.addEventListener('click', () => {
    if (state.activeTaskId) toggleTaskDone(state.activeTaskId);
  });

  // Tasks
  dom.taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask(dom.taskInput.value);
    dom.taskInput.value = '';
  });
  dom.clearCompletedBtn.addEventListener('click', clearCompletedTasks);

  // Radio
  dom.radioPlayBtn.addEventListener('click', toggleRadio);
  dom.radioPrevBtn.addEventListener('click', () => stepStation(-1));
  dom.radioNextBtn.addEventListener('click', () => stepStation(1));
  dom.radioStationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleStationMenu();
  });

  document.addEventListener('click', (e) => {
    if (!dom.radioStationMenu.hidden && !dom.radioStationMenu.contains(e.target) && !dom.radioStationBtn.contains(e.target)) {
      closeStationMenu();
    }
  });

  dom.radioVolumeSlider.addEventListener('input', (e) => {
    const vol = Number(e.target.value) / 100;
    state.userVolume = vol;
    state.isMuted = vol === 0;
    localStorage.setItem(STORAGE_KEYS.radioVolume, String(vol));
    if (state.volumeFadeFrame) {
      cancelAnimationFrame(state.volumeFadeFrame);
      state.volumeFadeFrame = null;
    }
    dom.radioAudio.volume = getTargetAudioVolume();
    updateVolumeSliderFill();
    updateVolumeIconUI();
  });

  dom.radioMuteBtn.addEventListener('click', () => {
    if (state.isMuted && state.userVolume === 0) {
      state.userVolume = 0.5;
      localStorage.setItem(STORAGE_KEYS.radioVolume, '0.5');
    }
    state.isMuted = !state.isMuted;
    dom.radioAudio.volume = getTargetAudioVolume();
    updateVolumeSliderFill();
    updateVolumeIconUI();
  });

  dom.radioAudio.addEventListener('playing', () => {
    state.radioStatus = 'playing';
    updateRadioStatusUI();
  });

  dom.radioAudio.addEventListener('waiting', () => {
    if (!dom.radioAudio.paused) {
      state.radioStatus = 'loading';
      updateRadioStatusUI();
    }
  });

  dom.radioAudio.addEventListener('error', () => {
    if (dom.radioAudio.getAttribute('src')) {
      state.radioStatus = 'error';
      updateRadioStatusUI();
    }
  });

  // Settings Modal
  dom.closeSettingsBtn.addEventListener('click', closeSettingsModal);
  dom.settingsModal.addEventListener('click', (e) => {
    if (e.target === dom.settingsModal) closeSettingsModal();
  });
  dom.settingsForm.addEventListener('submit', handleSaveSettings);
  dom.resetSettingsBtn.addEventListener('click', handleResetDefaults);

  dom.presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const preset = PRESETS[chip.dataset.preset];
      if (!preset) return;
      dom.settingFocus.value = String(preset.focus);
      dom.settingShortBreak.value = String(preset.shortBreak);
      dom.settingLongBreak.value = String(preset.longBreak);
      dom.settingCycles.value = String(preset.cyclesBeforeLongBreak);
      syncPresetChipHighlight();
    });
  });

  [dom.settingFocus, dom.settingShortBreak, dom.settingLongBreak, dom.settingCycles].forEach((input) => {
    input.addEventListener('input', syncPresetChipHighlight);
  });

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!dom.settingsModal.hidden) {
        closeSettingsModal();
        return;
      }
      if (!dom.radioStationMenu.hidden) {
        closeStationMenu();
        return;
      }
    }

    if (!dom.settingsModal.hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const target = e.target;
    const isEditable =
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable);
    if (isEditable) return;

    if (e.code === 'Space') {
      e.preventDefault();
      toggleTimer();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      resetTimer();
    }
  });
}

function init() {
  // Initialize SVG progress ring dasharray
  dom.progressCircle.style.strokeDasharray = String(RING_CIRCUMFERENCE);
  dom.progressCircle.style.strokeDashoffset = '0';

  state.totalSeconds = getModeDurationSeconds('focus');
  state.remainingSeconds = state.totalSeconds;

  renderStationMenu();
  updateVolumeSliderFill();
  renderDailyStats();
  applyTranslations();
  updateTimerDisplay();
  bindEvents();
}

init();
