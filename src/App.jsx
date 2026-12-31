import React, { useState, useEffect, useRef } from 'react';
import LoginGate, { SESSION_TOKEN_KEY } from './LoginGate.jsx';
import AdminUsersPanel from './AdminUsersPanel.jsx';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'space_dashboard' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar_today' },
  { id: 'tasks', label: 'Tasks & Work', icon: 'check_circle' },
  { id: 'projects', label: 'Projects', icon: 'folder_open' },
  { id: 'habits', label: 'Habits & Fitness', icon: 'local_fire_department' },
  { id: 'reading', label: 'Reading', icon: 'menu_book' },
  { id: 'opensource', label: 'Open Source', icon: 'code' },
  { id: 'credits', label: 'AI Credits', icon: 'bolt' },
  { id: 'journal', label: 'Journal', icon: 'edit_note' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

const INITIAL_TASKS = [];

const INITIAL_HABITS = [];

const INITIAL_TIMELINE = [];

const WEEKLY_DATA = [
  { day: 'Mon', pct: 0 },
  { day: 'Tue', pct: 0 },
  { day: 'Wed', pct: 0 },
  { day: 'Thu', pct: 0 },
  { day: 'Fri', pct: 0 },
  { day: 'Sat', pct: 0 },
  { day: 'Sun', pct: 0 },
];

const INITIAL_PROJECTS = [];

const MOOD_OPTIONS = [
  'Focused',
  'Calm',
  'Happy',
  'Energized',
  'Motivated',
  'Grateful',
  'Reflective',
  'Peaceful',
  'Cozy',
  'Tired',
  'Stressed',
  'Anxious',
  'Frustrated',
  'Low',
  'Overwhelmed',
  'Numb',
];

function renderModelIcon(modelName, size = 20) {
  const key = String(modelName || '').trim().toLowerCase();
  const style = { width: size, height: size };

  if (key.includes('antigravity') || key.includes('agy')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="agy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <path d="M12 2L4.5 20.2a.8.8 0 0 0 1.1.9L12 17.6l6.4 3.5a.8.8 0 0 0 1.1-.9L12 2z" fill="url(#agy-grad)" />
        <circle cx="12" cy="11.2" r="2" fill="#FFFFFF" opacity="0.9" />
      </svg>
    );
  }
  if (key.includes('chatgpt') || key.includes('openai') || key.includes('gpt')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0 text-[#10A37F] dark:text-[#6EE7B7]" fill="currentColor" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.06 6.06 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.2 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.08zm-9.02 12.6a4.47 4.47 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9A4.48 4.48 0 0 1 4.68 5.93V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.66zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68zm1.1-2.36l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
      </svg>
    );
  }
  if (key.includes('gemini') || key.includes('google')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="gem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <path d="M12 2c.5 5.4 4.6 9.5 10 10-5.4.5-9.5 4.6-10 10-.5-5.4-4.6-9.5-10-10 5.4-.5 9.5-4.6 10-10z" fill="url(#gem-grad)" />
      </svg>
    );
  }
  if (key.includes('codex')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0 text-[#0F766E] dark:text-[#5EEAD4]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="8 7 3 12 8 17" />
        <polyline points="16 7 21 12 16 17" />
        <line x1="14" y1="5" x2="10" y2="19" />
      </svg>
    );
  }
  if (key.includes('claude') || key.includes('anthropic')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0 text-[#D97757] dark:text-[#FDBA74]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
        <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
      </svg>
    );
  }
  if (key.includes('cursor')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0 text-[#334155] dark:text-[#E2E8F0]" fill="currentColor" aria-hidden="true">
        <path d="M5 3l14 9-6.2 1.6L9.8 20 5 3z" />
      </svg>
    );
  }
  if (key.includes('copilot') || key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" style={style} className="shrink-0 text-[#4F46E5] dark:text-[#A5B4FC]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="7" width="16" height="11" rx="4" />
        <circle cx="9.5" cy="12.5" r="1.2" fill="currentColor" />
        <circle cx="14.5" cy="12.5" r="1.2" fill="currentColor" />
        <path d="M12 4v3" />
      </svg>
    );
  }
  return (
    <span className="material-symbols-outlined shrink-0 text-light-primary dark:text-dark-primary" style={{ fontSize: size }} aria-hidden="true">
      bolt
    </span>
  );
}

function ProjectWhiteboardCanvas({ boardId, sketchDataUrl, onSaveSketch, darkMode }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const [brushColor, setBrushColor] = useState('plum');
  const [brushSize, setBrushSize] = useState(3);
  const [isEraser, setIsEraser] = useState(false);

  const COLOR_MAP = {
    plum: darkMode ? '#D3BBFF' : '#5300B7',
    coral: darkMode ? '#FFB3B6' : '#BA0035',
    emerald: darkMode ? '#95F8A7' : '#006E2C',
    ink: darkMode ? '#EAE1DA' : '#1F1B17',
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (sketchDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = sketchDataUrl;
    }
  }, [boardId, sketchDataUrl]);

  function getCoords(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }

  function startDraw(e) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function draw(e) {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = isEraser ? brushSize * 4 : brushSize;
    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = COLOR_MAP[brushColor] || COLOR_MAP.ink;
    }
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function endDraw() {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';
    onSaveSketch(canvas.toDataURL('image/png'));
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onSaveSketch(null);
  }

  return (
    <div className="flex flex-col gap-gutter-sm">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex flex-wrap items-center gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mr-1" data-design-text-token="label-sm">Pen:</span>
          {[
            { id: 'plum', label: 'Plum', cls: 'bg-light-primary dark:bg-dark-primary' },
            { id: 'coral', label: 'Coral', cls: 'bg-light-secondary dark:bg-dark-secondary' },
            { id: 'emerald', label: 'Emerald', cls: 'bg-light-success-container dark:bg-dark-success-container border border-light-outline dark:border-dark-outline' },
            { id: 'ink', label: 'Ink', cls: 'bg-light-on-surface dark:bg-dark-on-surface' },
          ].map(c => (
            <button
              key={c.id}
              type="button"
              onClick={() => { setBrushColor(c.id); setIsEraser(false); }}
              aria-label={`${c.label} pen`}
              className={`w-6 h-6 rounded-full ${c.cls} transition-transform ${!isEraser && brushColor === c.id ? 'ring-2 ring-offset-2 ring-light-primary dark:ring-dark-primary scale-110' : ''}`}
            />
          ))}
          <div className="h-4 w-px bg-light-outline-variant dark:bg-dark-outline-variant mx-1"></div>
          {[2, 4, 8].map(sz => (
            <button
              key={sz}
              type="button"
              onClick={() => { setBrushSize(sz); setIsEraser(false); }}
              className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm transition-colors ${!isEraser && brushSize === sz ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary' : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'}`}
            >
              <span data-design-text-token="label-sm">{sz}px</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={() => setIsEraser(prev => !prev)}
            className={`inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full font-label text-label-sm transition-colors ${isEraser ? 'bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary' : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-[14px]">ink_eraser</span>
            <span data-design-text-token="label-sm">Eraser</span>
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-secondary hover:text-light-on-secondary dark:hover:bg-dark-secondary dark:hover:text-dark-on-secondary font-label text-label-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[14px]">delete_sweep</span>
            <span data-design-text-token="label-sm">Clear</span>
          </button>
        </div>
      </div>

      <div className="relative rounded-lg border border-dashed border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest overflow-hidden">
        <canvas
          ref={canvasRef}
          width={860}
          height={280}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
          className="w-full h-[220px] sm:h-[260px] cursor-crosshair touch-none block"
        />
        {!sketchDataUrl && (
          <span className="pointer-events-none absolute bottom-2 right-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-70" data-design-text-token="label-sm">
            Draw freely on this board
          </span>
        )}
      </div>
    </div>
  );
}

const COLOR_THEMES = [
  { id: 'vellum-light', name: 'Vellum Parchment', mode: 'light', description: 'Warm parchment & espresso plum', swatches: ['#FFF8F5', '#5300B7', '#BA0035'] },
  { id: 'sage-light', name: 'Sage & Linen', mode: 'light', description: 'Botanical sage & warm terracotta', swatches: ['#F4F7F4', '#166534', '#B45309'] },
  { id: 'espresso-dark', name: 'Espresso Plum', mode: 'dark', description: 'Deep espresso & soft lavender', swatches: ['#17130F', '#D3BBFF', '#FFB3B6'] },
  { id: 'midnight-dark', name: 'Midnight Indigo', mode: 'dark', description: 'Oceanic navy & crisp sky cyan', swatches: ['#0B111E', '#7DD3FC', '#F9A8D4'] },
];

function PersonalPlannerApp({ authUser, authToken, initialState, onLogout }) {
  const s = initialState || {};
  const [themeId, setThemeId] = useState(s.themeId || 'vellum-light');
  const [lastLightTheme, setLastLightTheme] = useState('vellum-light');
  const [lastDarkTheme, setLastDarkTheme] = useState('espresso-dark');
  const darkMode = themeId === 'espresso-dark' || themeId === 'midnight-dark';
  const [deviceMode, setDeviceMode] = useState(() => {
    try { return localStorage.getItem('daybook_device_mode') || 'auto'; } catch { return 'auto'; }
  });
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));
  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const selectDeviceMode = (nextMode) => {
    setDeviceMode(nextMode);
    try { localStorage.setItem('daybook_device_mode', nextMode); } catch {}
  };
  const resolvedDevice = deviceMode !== 'auto'
    ? deviceMode
    : (viewport.w < 640
      ? 'phone'
      : (viewport.w < 1180
        ? (viewport.h >= viewport.w ? 'tablet-portrait' : 'tablet-landscape')
        : 'pc'));
  const isPhone = resolvedDevice === 'phone';
  const isTabletPortrait = resolvedDevice === 'tablet-portrait';
  const isTabletLandscape = resolvedDevice === 'tablet-landscape';
  const isPC = resolvedDevice === 'pc';
  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tasks, setTasks] = useState(() => (Array.isArray(s.tasks) ? s.tasks : INITIAL_TASKS));
  const [habits, setHabits] = useState(() => (Array.isArray(s.habits) ? s.habits : INITIAL_HABITS));
  const [timeline, setTimeline] = useState(() => (Array.isArray(s.timeline) ? s.timeline : INITIAL_TIMELINE));
  const [timelineDay, setTimelineDay] = useState('Today');
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [draggedBlockId, setDraggedBlockId] = useState(null);
  const [dragOverBlockId, setDragOverBlockId] = useState(null);
  const [quickInput, setQuickInput] = useState('');
  const [waterGlasses, setWaterGlasses] = useState(() => (typeof s.waterGlasses === 'number' ? s.waterGlasses : 0));
  const [pagesRead, setPagesRead] = useState(() => (typeof s.pagesRead === 'number' ? s.pagesRead : 0));
  const [shiftMinutes, setShiftMinutes] = useState(0);
  const [dayClosed, setDayClosed] = useState(false);
  const [toast, setToast] = useState(null);
  const [now, setNow] = useState(() => new Date());

  // Multi-page states
  const [calendarView, setCalendarView] = useState('month');
  const [selectedDay, setSelectedDay] = useState(() => new Date().getDate());
  const [calendarEvents, setCalendarEvents] = useState(() => (Array.isArray(s.calendarEvents) ? s.calendarEvents : []));
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTone, setNewEventTone] = useState('primary');
  const [dayMoods, setDayMoods] = useState(() => (s.dayMoods && typeof s.dayMoods === 'object' ? s.dayMoods : {}));
  const [boardNotes, setBoardNotes] = useState(() => (Array.isArray(s.boardNotes) ? s.boardNotes : []));
  const [newNoteText, setNewNoteText] = useState('');
  const [selectedMood, setSelectedMood] = useState('Focused');
  const [selectedStickers, setSelectedStickers] = useState([]);
  const [journalTitleInput, setJournalTitleInput] = useState('');
  const [journalInput, setJournalInput] = useState('');
  const [journalImageInput, setJournalImageInput] = useState('');
  const [editingJournalId, setEditingJournalId] = useState(null);
  const [editJournalDraft, setEditJournalDraft] = useState({ title: '', text: '', mood: 'Focused', stickers: [], image: '' });
  const [journalEntries, setJournalEntries] = useState(() => (Array.isArray(s.journalEntries) ? s.journalEntries : []));
  const [quotes, setQuotes] = useState(() => (Array.isArray(s.quotes) ? s.quotes : []));
  const [offlineSyncEnabled, setOfflineSyncEnabled] = useState(true);
  const [priorityEnergy, setPriorityEnergy] = useState('Low');
  const [showDeferredTasks, setShowDeferredTasks] = useState(false);
  const [priorityTimeInput, setPriorityTimeInput] = useState('');
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedWeekDay, setSelectedWeekDay] = useState(() => (new Date().getDay() + 6) % 7);
  const [selectedDateKey, setSelectedDateKey] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });
  const [journalFilterDateKey, setJournalFilterDateKey] = useState('');
  const [dashboardHabits, setDashboardHabits] = useState(() => (Array.isArray(s.dashboardHabits) ? s.dashboardHabits : []));
  const [selectedMomentumDay, setSelectedMomentumDay] = useState(() => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()]);
  const [energyLevel, setEnergyLevel] = useState('Focused');
  const [priorityInput, setPriorityInput] = useState('');
  const [taskViewMode, setTaskViewMode] = useState('list');
  const [taskFilterTag, setTaskFilterTag] = useState('All');
  const [hideCompletedTasks, setHideCompletedTasks] = useState(false);
  const [hideCompletedPriorities, setHideCompletedPriorities] = useState(false);
  const [newTaskTag, setNewTaskTag] = useState('Work');
  const [newTaskPriority, setNewTaskPriority] = useState('High');
  const [workTaskInput, setWorkTaskInput] = useState('');
  const [newBlockTitle, setNewBlockTitle] = useState('');
  const [newBlockTime, setNewBlockTime] = useState('');
  const [studyTopics, setStudyTopics] = useState(() => (Array.isArray(s.studyTopics) ? s.studyTopics : []));
  const [newStudyTopicName, setNewStudyTopicName] = useState('');
  const [openStudyPickerId, setOpenStudyPickerId] = useState(null);
  const [openPriorityStudyId, setOpenPriorityStudyId] = useState(null);
  const [projects, setProjects] = useState(() => (Array.isArray(s.projects) ? s.projects : INITIAL_PROJECTS));
  const [activeProjectId, setActiveProjectId] = useState(() => s.activeProjectId ?? null);
  const [pinnedProjectId, setPinnedProjectId] = useState(() => s.pinnedProjectId ?? null);
  const [quickJournalInput, setQuickJournalInput] = useState('');
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectSummary, setNewProjectSummary] = useState('');
  const [newBoardName, setNewBoardName] = useState('');
  const [newBoardNoteTone, setNewBoardNoteTone] = useState('primary');
  const [newProjectTaskTitle, setNewProjectTaskTitle] = useState('');
  const [newProjectTaskDuration, setNewProjectTaskDuration] = useState('45m');
  const [newWorkLogText, setNewWorkLogText] = useState('');
  const [newWorkLogDuration, setNewWorkLogDuration] = useState('1h');
  const [newProjectNoteText, setNewProjectNoteText] = useState('');
  const [newProjectLinkLabel, setNewProjectLinkLabel] = useState('');
  const [newProjectLinkUrl, setNewProjectLinkUrl] = useState('');
  const [streakDays, setStreakDays] = useState(() => (typeof s.streakDays === 'number' ? s.streakDays : 0));
  const [streakCheckedInToday, setStreakCheckedInToday] = useState(() => Boolean(s.streakCheckedInToday));
  const [lastStreakDate, setLastStreakDate] = useState(() => (typeof s.lastStreakDate === 'string' ? s.lastStreakDate : ''));
  const [dailySteps, setDailySteps] = useState(() => (typeof s.dailySteps === 'number' ? s.dailySteps : 0));
  const [dailyHistory, setDailyHistory] = useState(() => (s.dailyHistory && typeof s.dailyHistory === 'object' ? s.dailyHistory : {}));
  const [lastDailyResetDate, setLastDailyResetDate] = useState(() => (typeof s.lastDailyResetDate === 'string' ? s.lastDailyResetDate : ''));
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitMeta, setNewHabitMeta] = useState('15 min');
  const [claimedBadges, setClaimedBadges] = useState(() => (Array.isArray(s.claimedBadges) ? s.claimedBadges : []));
  const [books, setBooks] = useState(() => (Array.isArray(s.books) ? s.books : []));
  const [selectedBookId, setSelectedBookId] = useState(() => s.selectedBookId ?? null);
  const [showAddBookForm, setShowAddBookForm] = useState(false);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');
  const [newBookPages, setNewBookPages] = useState('280');
  const [editingBookId, setEditingBookId] = useState(null);
  const [editBookDraft, setEditBookDraft] = useState({ title: '', author: '', totalPages: '' });
  const [newQuoteText, setNewQuoteText] = useState('');
  const [customPagesInput, setCustomPagesInput] = useState('10');
  const [openSourceApps, setOpenSourceApps] = useState(() => (Array.isArray(s.openSourceApps) ? s.openSourceApps : []));
  const [ossNameInput, setOssNameInput] = useState('');
  const [ossPurposeInput, setOssPurposeInput] = useState('');
  const [ossLinkInput, setOssLinkInput] = useState('');
  const [ossStatusInput, setOssStatusInput] = useState('pending');
  const [ossDescInput, setOssDescInput] = useState('');
  const [ossFilterStatus, setOssFilterStatus] = useState('all');
  const [ossSearch, setOssSearch] = useState('');
  const [editingOssId, setEditingOssId] = useState(null);
  const [notUsefulPromptId, setNotUsefulPromptId] = useState(null);
  const [notUsefulDraftDesc, setNotUsefulDraftDesc] = useState('');
  const [aiCredits, setAiCredits] = useState(() => (Array.isArray(s.aiCredits) ? s.aiCredits : []));
  const [creditTab, setCreditTab] = useState('available');
  const [creditModelFilter, setCreditModelFilter] = useState('All');
  const [creditSortBy, setCreditSortBy] = useState('order');
  const [creditEmailInput, setCreditEmailInput] = useState('');
  const [creditModelInput, setCreditModelInput] = useState('');
  const [creditPctInput, setCreditPctInput] = useState(100);
  const [creditResetInput, setCreditResetInput] = useState('');
  const [creditNotesInput, setCreditNotesInput] = useState('');
  const [editingCreditId, setEditingCreditId] = useState(null);
  const [editCreditDraft, setEditCreditDraft] = useState({ email: '', model: '', remainingPct: 100, resetAt: '', notes: '' });

  const totalPages = 312;
  const waterGoal = 8;

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper to format a timestamp as local YYYY-MM-DDTHH:mm
  function toLocalDateTimeInput(ms) {
    const d = new Date(ms);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // Parse relative duration strings like "6d 5h", "1w 2d", "5h 30m", "45m" into a future local timestamp
  function parseResetDurationInput(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    // Keep backwards compatibility if a full ISO/local datetime string is passed
    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(trimmed)) return trimmed;
    const regex = /(\d+(?:\.\d+)?)\s*(w|wk|wks|week|weeks|d|day|days|h|hr|hrs|hour|hours|m|min|mins|minute|minutes|s|sec|secs|second|seconds)/gi;
    let totalMs = 0;
    let matched = false;
    let match;
    while ((match = regex.exec(trimmed)) !== null) {
      matched = true;
      const val = parseFloat(match[1]);
      const unit = match[2].toLowerCase();
      if (unit.startsWith('w')) totalMs += val * 7 * 24 * 60 * 60 * 1000;
      else if (unit.startsWith('d')) totalMs += val * 24 * 60 * 60 * 1000;
      else if (unit.startsWith('h')) totalMs += val * 60 * 60 * 1000;
      else if (unit.startsWith('m')) totalMs += val * 60 * 1000;
      else if (unit.startsWith('s')) totalMs += val * 1000;
    }
    if (!matched || totalMs <= 0) return null;
    return toLocalDateTimeInput(Date.now() + totalMs);
  }

  // Format a future resetAt timestamp as compact editable duration like "6d 5h"
  function formatResetAsDurationInput(isoStr) {
    if (!isoStr) return '';
    const diff = new Date(isoStr).getTime() - Date.now();
    if (!Number.isFinite(diff) || diff <= 0) return '';
    const totalMins = Math.ceil(diff / 60000);
    const days = Math.floor(totalMins / (60 * 24));
    const hrs = Math.floor((totalMins % (60 * 24)) / 60);
    const mins = totalMins % 60;
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hrs > 0) parts.push(`${hrs}h`);
    if (mins > 0 && days === 0) parts.push(`${mins}m`);
    return parts.join(' ') || '1m';
  }

  // Automatically reset AI credit accounts when their resetAt timestamp is reached
  useEffect(() => {
    const nowMs = now.getTime();
    const due = aiCredits.filter(c => {
      if (!c.resetAt) return false;
      const t = new Date(c.resetAt).getTime();
      return Number.isFinite(t) && t <= nowMs;
    });
    if (due.length === 0) return;
    setAiCredits(prev =>
      prev.map(c => {
        if (!c.resetAt) return c;
        const t = new Date(c.resetAt).getTime();
        if (!Number.isFinite(t) || t > nowMs) return c;
        // Reset back to 100% and clear resetAt so rolling 7-day window waits until first use
        return {
          ...c,
          remainingPct: 100,
          resetAt: '',
          lastResetAt: new Date(nowMs).toISOString(),
          justReset: true,
        };
      })
    );
    if (due.length === 1) {
      showToast(`Credits reset to 100%: ${due[0].email} (${due[0].model})`);
    } else {
      showToast(`Auto-reset ${due.length} AI credit accounts to 100%`);
    }
  }, [now, aiCredits]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    root.setAttribute('data-theme', themeId);
    try { localStorage.setItem('daybook_theme', themeId); } catch {}
  }, [themeId, darkMode]);

  // Auto-save profile state to backend
  const skipFirstSaveRef = useRef(true);
  useEffect(() => {
    if (!authToken) return;
    if (skipFirstSaveRef.current) {
      skipFirstSaveRef.current = false;
      return;
    }
    const timer = setTimeout(() => {
      const payload = {
        tasks,
        habits,
        timeline,
        waterGlasses,
        pagesRead,
        calendarEvents,
        dayMoods,
        boardNotes,
        journalEntries,
        quotes,
        dashboardHabits,
        studyTopics,
        projects,
        activeProjectId,
        pinnedProjectId,
        streakDays,
        streakCheckedInToday,
        lastStreakDate,
        dailySteps,
        dailyHistory,
        lastDailyResetDate,
        claimedBadges,
        books,
        selectedBookId,
        openSourceApps,
        aiCredits,
        themeId,
      };
      fetch('/api/profile/state', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ state: payload }),
      }).catch(() => {});
    }, 300);
    return () => clearTimeout(timer);
  }, [
    authToken,
    tasks,
    habits,
    timeline,
    waterGlasses,
    pagesRead,
    calendarEvents,
    dayMoods,
    boardNotes,
    journalEntries,
    quotes,
    dashboardHabits,
    studyTopics,
    projects,
    activeProjectId,
    pinnedProjectId,
    streakDays,
    streakCheckedInToday,
    lastStreakDate,
    dailySteps,
    dailyHistory,
    lastDailyResetDate,
    claimedBadges,
    books,
    selectedBookId,
    openSourceApps,
    aiCredits,
    themeId,
  ]);

  function selectTheme(nextThemeId) {
    setThemeId(nextThemeId);
    if (nextThemeId === 'espresso-dark' || nextThemeId === 'midnight-dark') {
      setLastDarkTheme(nextThemeId);
    } else {
      setLastLightTheme(nextThemeId);
    }
  }

  function toggleLightDark() {
    if (darkMode) {
      setThemeId(lastLightTheme);
    } else {
      setThemeId(lastDarkTheme);
    }
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev));
    }, 2600);
  }

  function getDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getTodayDateKey() {
    return getDateKey(new Date());
  }

  function parseDateKeyLocal(dateKey) {
    if (!dateKey || typeof dateKey !== 'string') return null;
    const parts = dateKey.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function getDateDiffDays(fromKey, toKey) {
    const fromDate = parseDateKeyLocal(fromKey);
    const toDate = parseDateKeyLocal(toKey);
    if (!fromDate || !toDate) return Infinity;
    return Math.round((toDate.getTime() - fromDate.getTime()) / (24 * 60 * 60 * 1000));
  }

  function getEntryDateKey(entry) {
    if (entry && typeof entry.dateKey === 'string' && entry.dateKey) return entry.dateKey;
    if (entry && typeof entry.id === 'string' && entry.id.startsWith('j-')) {
      const ts = Number(entry.id.slice(2));
      if (!Number.isNaN(ts) && ts > 1000000000000) {
        return getDateKey(new Date(ts));
      }
    }
    return '';
  }

  function formatJournalDateLabel(entry, currentTodayKey) {
    const entryKey = getEntryDateKey(entry);
    if (!entryKey || entryKey === currentTodayKey) return entry.date;
    const parsed = parseDateKeyLocal(entryKey);
    if (!parsed) return entry.date;
    const timePart = typeof entry.date === 'string' && entry.date.includes('•')
      ? entry.date.split('•').slice(1).join('•').trim()
      : '';
    const diff = getDateDiffDays(entryKey, currentTodayKey);
    const shortDate = diff === 1
      ? 'Yesterday'
      : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return timePart ? `${shortDate} • ${timePart}` : shortDate;
  }

  const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
  const todayDateKey = getDateKey(now);
  const tomorrowDateKey = getDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
  const todayYear = now.getFullYear();
  const todayMonth = now.getMonth();
  const todayDayNum = now.getDate();
  const todayWeekdayLong = now.toLocaleDateString('en-US', { weekday: 'long' });
  const todayMonthLong = now.toLocaleDateString('en-US', { month: 'long' });
  const todayMonthShort = now.toLocaleDateString('en-US', { month: 'short' });
  const todayShortLabel = `${todayMonthShort} ${todayDayNum}`;
  const todayHeroBadge = `${todayWeekdayLong.toUpperCase()} • ${todayMonthLong.toUpperCase()} ${todayDayNum}`;
  const daysInCurrentMonth = new Date(todayYear, todayMonth + 1, 0).getDate();
  const currentMonthStartOffset = (new Date(todayYear, todayMonth, 1).getDay() + 6) % 7;
  const currentWeekDates = (() => {
    const todayStart = new Date(todayYear, todayMonth, todayDayNum);
    const diffToMon = (todayStart.getDay() + 6) % 7;
    const monday = new Date(todayYear, todayMonth, todayDayNum - diffToMon);
    return Array.from({ length: 7 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
  })();
  const isViewingToday = selectedDateKey === todayDateKey;
  const viewedDayRecord = isViewingToday ? null : (dailyHistory[selectedDateKey] || null);
  const viewedDateObj = parseDateKeyLocal(selectedDateKey) || now;
  const viewedDateLabel = viewedDateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const displayWaterGlasses = isViewingToday ? waterGlasses : (viewedDayRecord ? (viewedDayRecord.waterGlasses || 0) : 0);
  const displayWaterPercent = Math.min(100, Math.round((displayWaterGlasses / waterGoal) * 100));
  const dailyTasks = tasks.filter(t => t.tag !== 'Open Source');
  const completedTasks = dailyTasks.filter(t => t.done).length;
  const completedHabits = habits.filter(h => h.done).length;
  const completedStudyCount = studyTopics.filter(st => (st.logs || []).some(l => l.date === todayDateKey)).length;
  const totalItems = dailyTasks.length + habits.length + studyTopics.length;
  const completedTotal = completedTasks + completedHabits + completedStudyCount;
  const dailyPercent = Math.round((completedTotal / Math.max(totalItems, 1)) * 100);
  const activeBook = books.find(b => b.id === selectedBookId) || books.find(b => b.status === 'reading') || books[0] || null;
  const displayPagesRead = activeBook ? activeBook.currentPage : 0;
  const displayTotalPages = activeBook ? Math.max(activeBook.totalPages, 1) : 0;
  const readingPercent = activeBook ? Math.min(100, Math.round((displayPagesRead / displayTotalPages) * 100)) : 0;
  const waterPercent = Math.min(100, Math.round((waterGlasses / waterGoal) * 100));

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (dailyPercent / 100) * ringCircumference;

  function toggleTask(id) {
    const target = tasks.find(t => t.id === id);
    if (!target) return;
    const next = !target.done;
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, done: next, status: next ? 'done' : 'todo' } : t))
    );
    const linkedBlockId = `b-${id}`;
    setTimeline(prev =>
      prev.map(b => {
        const isLinked =
          b.taskId === id ||
          b.id === linkedBlockId ||
          (target.studyTopicId && b.studyTopicId === target.studyTopicId && (b.dateKey ? b.dateKey === todayDateKey : b.day === 'Today'));
        return isLinked ? { ...b, done: next } : b;
      })
    );
    showToast(next ? `Completed "${target.title}"` : `Reopened "${target.title}"`);
  }

  function moveTaskStatus(id, nextStatus) {
    const nextDone = nextStatus === 'done';
    const linkedBlockId = `b-${id}`;
    setTasks(prev =>
      prev.map(t => {
        if (t.id === id) {
          showToast(`Moved "${t.title}" to ${nextStatus === 'in_progress' ? 'In Progress' : nextStatus === 'done' ? 'Done' : 'To Do'}`);
          return { ...t, status: nextStatus, done: nextDone };
        }
        return t;
      })
    );
    setTimeline(prev =>
      prev.map(b => (b.taskId === id || b.id === linkedBlockId ? { ...b, done: nextDone } : b))
    );
  }

  function deleteTask(id) {
    const target = tasks.find(t => t.id === id);
    const linkedBlockId = `b-${id}`;
    setTasks(prev => prev.filter(t => t.id !== id));
    setTimeline(prev =>
      prev.filter(b => {
        if (b.id === linkedBlockId || b.taskId === id) return false;
        if (target && b.title === target.title && target.scheduledLane) return false;
        return true;
      })
    );
    setSelectedBlockId(prev => (prev === linkedBlockId ? null : prev));
    showToast('Task removed');
  }

  function syncStudyLinkedItems(topicId, isDone) {
    setTasks(prev =>
      prev.map(t => (t.studyTopicId === topicId ? { ...t, done: isDone, status: isDone ? 'done' : 'todo' } : t))
    );
    setTimeline(prev =>
      prev.map(b => (b.studyTopicId === topicId ? { ...b, done: isDone } : b))
    );
  }

  function handleAddStudyTopic(e) {
    if (e) e.preventDefault();
    const name = newStudyTopicName.trim();
    if (!name) return;
    if (studyTopics.some(t => t.name.toLowerCase() === name.toLowerCase())) {
      showToast(`"${name}" is already in Study Progress`);
      return;
    }
    const newId = `st-${Date.now()}`;
    setStudyTopics(prev => [{ id: newId, name, logs: [] }, ...prev]);
    setNewStudyTopicName('');
    showToast(`Added "${name}" to Study Progress`);
  }

  function logStudyPoints(topicId, points, targetDateKey = selectedDateKey) {
    const key = targetDateKey || todayDateKey;
    const isToday = key === todayDateKey;
    const score = Math.max(1, Math.min(10, Number(points)));
    const target = studyTopics.find(t => t.id === topicId);
    if (!target) return;
    const logs = Array.isArray(target.logs) ? target.logs : [];
    const existing = logs.find(l => l.date === key);

    // Clicking the same feedback score again removes that day's feedback
    if (existing && Number(existing.points) === score) {
      setStudyTopics(prev =>
        prev.map(t =>
          t.id === topicId ? { ...t, logs: (t.logs || []).filter(l => l.date !== key) } : t
        )
      );
      if (isToday) syncStudyLinkedItems(topicId, false);
      showToast(`Removed ${score}/10 feedback for ${target.name}`);
      return;
    }

    const nextLogs = existing
      ? logs.map(l => (l.date === key ? { ...l, points: score } : l))
      : [...logs, { date: key, points: score }];

    setStudyTopics(prev =>
      prev.map(t => (t.id === topicId ? { ...t, logs: nextLogs } : t))
    );
    if (isToday) syncStudyLinkedItems(topicId, true);
    showToast(
      existing
        ? `Updated ${target.name}: ${score}/10`
        : `Logged ${target.name}: ${score}/10`
    );
  }

  function removeStudyToday(topicId, targetDateKey = selectedDateKey) {
    const key = targetDateKey || todayDateKey;
    const isToday = key === todayDateKey;
    const target = studyTopics.find(t => t.id === topicId);
    setStudyTopics(prev =>
      prev.map(topic => {
        if (topic.id !== topicId) return topic;
        const nextLogs = (topic.logs || []).filter(l => l.date !== key);
        return { ...topic, logs: nextLogs };
      })
    );
    if (isToday) syncStudyLinkedItems(topicId, false);
    if (target) showToast(`Cleared log for ${target.name}`);
  }

  function isStudyScheduledForToday(topic, weekday = now.getDay()) {
    const mode = topic.repeatMode || (topic.repeatDaily ? 'daily' : 'none');
    if (mode === 'daily') return true;
    if (mode === 'custom') return Array.isArray(topic.repeatDays) && topic.repeatDays.includes(weekday);
    return false;
  }

  // Ensure topics set to repeat daily or custom (matching today's weekday) appear fresh in Today's priorities
  useEffect(() => {
    const todayWeekday = now.getDay();
    const scheduledTopics = studyTopics.filter(st => isStudyScheduledForToday(st, todayWeekday));
    if (!scheduledTopics.length) return;
    setTasks(prev => {
      let changed = false;
      const next = prev.map(t => {
        if (!t.studyTopicId) return t;
        const topic = scheduledTopics.find(st => st.id === t.studyTopicId);
        if (!topic) return t;
        const mode = topic.repeatMode || (topic.repeatDaily ? 'daily' : 'none');
        if (t.lastResetDate !== todayDateKey) {
          const doneToday = (topic.logs || []).some(l => l.date === todayDateKey);
          changed = true;
          return {
            ...t,
            repeatDaily: mode === 'daily',
            repeatMode: mode,
            lastResetDate: todayDateKey,
            done: doneToday,
            status: doneToday ? 'done' : 'todo',
          };
        }
        return t;
      });
      const toAdd = [];
      for (const topic of scheduledTopics) {
        const exists = next.some(t => t.studyTopicId === topic.id);
        if (!exists) {
          const mode = topic.repeatMode || (topic.repeatDaily ? 'daily' : 'none');
          const doneToday = (topic.logs || []).some(l => l.date === todayDateKey);
          changed = true;
          toAdd.push({
            id: `st-task-${topic.id}`,
            studyTopicId: topic.id,
            title: `Study: ${topic.name}`,
            tag: 'Study',
            time: '',
            duration: '45m',
            priority: 'High',
            repeatDaily: mode === 'daily',
            repeatMode: mode,
            lastResetDate: todayDateKey,
            status: doneToday ? 'done' : 'todo',
            done: doneToday,
          });
        }
      }
      return changed ? [...toAdd, ...next] : prev;
    });
  }, [todayDateKey, studyTopics]);

  // Daily rollover: archive previous day's records and reset water, steps, habits, active streak check-in, and journal drafts
  useEffect(() => {
    if (lastDailyResetDate === todayDateKey) return;

    const latestJournalKey = journalEntries.reduce((latest, entry) => {
      const k = getEntryDateKey(entry);
      return k && k > latest ? k : latest;
    }, '');

    // If upgrading from legacy state without lastDailyResetDate, only auto-rollover when
    // saved records clearly belong to an earlier calendar day.
    const inferredPrevDate = lastDailyResetDate || (
      (lastStreakDate && lastStreakDate < todayDateKey ? lastStreakDate : '') ||
      (latestJournalKey && latestJournalKey < todayDateKey ? latestJournalKey : '')
    );

    if (inferredPrevDate && inferredPrevDate < todayDateKey) {
      const completedHabitIds = habits.filter(h => h.done).map(h => h.id);
      const prevRecord = {
        date: inferredPrevDate,
        waterGlasses,
        dailySteps,
        habitsCompleted: completedHabitIds.length,
        habitsTotal: habits.length,
        completedHabitIds,
        streakCheckedIn: Boolean(streakCheckedInToday),
        streakDays,
      };
      setDailyHistory(prev => ({
        ...prev,
        [inferredPrevDate]: prevRecord,
      }));

      // Reset daily trackers for the new day
      setWaterGlasses(0);
      setDailySteps(0);
      setHabits(prev => prev.map(h => ({ ...h, done: false })));
      setStreakCheckedInToday(false);

      // Pin any legacy timeline blocks to the day they belonged to so they never carry over automatically
      setTimeline(prev =>
        prev.map(b => {
          if (b.dateKey) return b;
          const pinnedKey = b.day === 'Tomorrow' ? todayDateKey : inferredPrevDate;
          return { ...b, dateKey: pinnedKey, day: pinnedKey === todayDateKey ? 'Today' : b.day };
        })
      );

      // Keep active streak only if the last check-in was yesterday (or today); otherwise reset to 0
      const effectiveLastStreak = lastStreakDate || (streakCheckedInToday ? inferredPrevDate : '');
      const streakGapDays = effectiveLastStreak ? getDateDiffDays(effectiveLastStreak, todayDateKey) : Infinity;
      if (streakGapDays > 1) {
        setStreakDays(0);
      } else if (!lastStreakDate && streakCheckedInToday) {
        setLastStreakDate(inferredPrevDate);
      }

      // Reset journal drafts and normalize old "Today" labels on saved entries
      setQuickJournalInput('');
      setJournalTitleInput('');
      setJournalInput('');
      setJournalImageInput('');
      setSelectedStickers([]);
      setOpenStudyPickerId(null);
      setOpenPriorityStudyId(null);

      // Reset study-linked task completion for the new day while keeping all past topic.logs history
      setTasks(prev =>
        prev.map(t => {
          if (!t.studyTopicId) return t;
          const topic = studyTopics.find(st => st.id === t.studyTopicId);
          const doneToday = topic ? (topic.logs || []).some(l => l.date === todayDateKey) : false;
          return {
            ...t,
            lastResetDate: todayDateKey,
            done: doneToday,
            status: doneToday ? 'done' : 'todo',
          };
        })
      );
      setJournalEntries(prev =>
        prev.map(entry => {
          const entryKey = getEntryDateKey(entry) || inferredPrevDate;
          if (entryKey < todayDateKey && typeof entry.date === 'string' && entry.date.startsWith('Today')) {
            const parsed = parseDateKeyLocal(entryKey);
            const timePart = entry.date.includes('•') ? entry.date.split('•').slice(1).join('•').trim() : '';
            const shortDate = parsed
              ? parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              : entryKey;
            return {
              ...entry,
              dateKey: entryKey,
              date: timePart ? `${shortDate} • ${timePart}` : shortDate,
              dayLabel: parsed ? parsed.toLocaleDateString('en-US', { weekday: 'long' }) : (entry.dayLabel || shortDate),
            };
          }
          if (!entry.dateKey && entryKey) {
            return { ...entry, dateKey: entryKey };
          }
          return entry;
        })
      );

      setLastDailyResetDate(todayDateKey);
      setSelectedDay(todayDayNum);
      setSelectedDateKey(todayDateKey);
      setSelectedWeekDay((now.getDay() + 6) % 7);
      setSelectedMomentumDay(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getDay()]);
      showToast('New day started — daily records saved & trackers reset');
      return;
    }

    setLastDailyResetDate(todayDateKey);
  }, [todayDateKey, lastDailyResetDate]);

  // Ensure every timeline block has a real calendar dateKey so it stays pinned to its day
  useEffect(() => {
    const hasMissingDateKey = timeline.some(b => !b.dateKey);
    if (!hasMissingDateKey) return;
    setTimeline(prev =>
      prev.map(b => {
        if (b.dateKey) return b;
        return {
          ...b,
          dateKey: b.day === 'Tomorrow' ? tomorrowDateKey : todayDateKey,
        };
      })
    );
  }, [timeline, todayDateKey, tomorrowDateKey]);

  // Keep today's live snapshot saved in dailyHistory so history & heatmaps stay accurate
  useEffect(() => {
    if (lastDailyResetDate !== todayDateKey) return;
    const completedHabitIds = habits.filter(h => h.done).map(h => h.id);
    setDailyHistory(prev => {
      const existing = prev[todayDateKey];
      if (
        existing &&
        existing.waterGlasses === waterGlasses &&
        existing.dailySteps === dailySteps &&
        existing.habitsCompleted === completedHabitIds.length &&
        existing.habitsTotal === habits.length &&
        existing.streakCheckedIn === Boolean(streakCheckedInToday) &&
        existing.streakDays === streakDays
      ) {
        return prev;
      }
      return {
        ...prev,
        [todayDateKey]: {
          date: todayDateKey,
          waterGlasses,
          dailySteps,
          habitsCompleted: completedHabitIds.length,
          habitsTotal: habits.length,
          completedHabitIds,
          streakCheckedIn: Boolean(streakCheckedInToday),
          streakDays,
        },
      };
    });
  }, [todayDateKey, lastDailyResetDate, waterGlasses, dailySteps, habits, streakCheckedInToday, streakDays]);

  function setStudyRepeatMode(topic, nextMode) {
    const currentMode = topic.repeatMode || (topic.repeatDaily ? 'daily' : 'none');
    const finalMode = currentMode === nextMode ? 'none' : nextMode;
    const defaultDays = Array.isArray(topic.repeatDays) && topic.repeatDays.length
      ? topic.repeatDays
      : [now.getDay()];

    setStudyTopics(prev =>
      prev.map(st =>
        st.id === topic.id
          ? {
              ...st,
              repeatMode: finalMode,
              repeatDaily: finalMode === 'daily',
              repeatDays: finalMode === 'custom' ? defaultDays : st.repeatDays || [],
            }
          : st
      )
    );

    if (finalMode === 'daily') {
      const doneToday = (topic.logs || []).some(l => l.date === todayDateKey);
      setTasks(prev => {
        const existing = prev.find(t => t.studyTopicId === topic.id);
        if (existing) {
          return prev.map(t =>
            t.studyTopicId === topic.id
              ? { ...t, repeatDaily: true, repeatMode: 'daily', lastResetDate: todayDateKey }
              : t
          );
        }
        return [
          {
            id: `st-task-${topic.id}`,
            studyTopicId: topic.id,
            title: `Study: ${topic.name}`,
            tag: 'Study',
            time: '',
            duration: '45m',
            priority: 'High',
            repeatDaily: true,
            repeatMode: 'daily',
            lastResetDate: todayDateKey,
            status: doneToday ? 'done' : 'todo',
            done: doneToday,
          },
          ...prev,
        ];
      });
      showToast(`"${topic.name}" will repeat daily in Today's priorities`);
    } else if (finalMode === 'custom') {
      showToast(`Choose which days "${topic.name}" should repeat`);
    } else {
      setTasks(prev =>
        prev.map(t =>
          t.studyTopicId === topic.id ? { ...t, repeatDaily: false, repeatMode: 'none' } : t
        )
      );
      showToast(`Turned off repeat for "${topic.name}"`);
    }
  }

  function toggleStudyRepeatDay(topic, dayNum) {
    const currentDays = Array.isArray(topic.repeatDays) ? topic.repeatDays : [];
    const exists = currentDays.includes(dayNum);
    const nextDays = exists
      ? currentDays.filter(d => d !== dayNum)
      : [...currentDays, dayNum].sort((a, b) => a - b);
    setStudyTopics(prev =>
      prev.map(st =>
        st.id === topic.id
          ? { ...st, repeatMode: 'custom', repeatDaily: false, repeatDays: nextDays }
          : st
      )
    );
  }

  function toggleStudyRepeatDaily(topic) {
    setStudyRepeatMode(topic, 'daily');
  }

  function toggleStudyInPriorities(topic) {
    const existing = tasks.find(t => t.studyTopicId === topic.id);
    if (existing) {
      if (topic.repeatDaily) {
        setStudyTopics(prev =>
          prev.map(st => (st.id === topic.id ? { ...st, repeatDaily: false } : st))
        );
      }
      deleteTask(existing.id);
      return;
    }
    const todayKey = getTodayDateKey();
    const doneToday = (topic.logs || []).some(l => l.date === todayKey);
    const newId = Date.now();
    setTasks(prev => [
      {
        id: newId,
        studyTopicId: topic.id,
        title: `Study: ${topic.name}`,
        tag: 'Study',
        time: '',
        duration: '45m',
        priority: 'High',
        repeatDaily: false,
        lastResetDate: todayKey,
        status: doneToday ? 'done' : 'todo',
        done: doneToday,
      },
      ...prev,
    ]);
    setTimeline(prev => {
      const alreadyInDay = prev.some(b => b.studyTopicId === topic.id && (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay));
      if (alreadyInDay) return prev;
      return [
        ...prev,
        {
          id: `b-st-${topic.id}-${selectedDateKey}`,
          taskId: newId,
          studyTopicId: topic.id,
          day: timelineDay,
          dateKey: selectedDateKey,
          title: `Study: ${topic.name}`,
          start: '',
          duration: '45m',
          tone: 'primary',
          done: doneToday,
        },
      ];
    });
    showToast(`Added "Study: ${topic.name}" to Today's priorities & Your day`);
  }

  function addStudyToYourDay(topic) {
    const existing = timeline.find(b => b.studyTopicId === topic.id && (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay));
    if (existing) {
      setTimeline(prev => prev.filter(b => b.id !== existing.id));
      if (selectedBlockId === existing.id) setSelectedBlockId(null);
      showToast(`Removed "Study: ${topic.name}" from Your day`);
      return;
    }
    const todayKey = getTodayDateKey();
    const doneToday = (topic.logs || []).some(l => l.date === todayKey);
    setTimeline(prev => [
      ...prev,
      {
        id: `b-st-${topic.id}-${selectedDateKey}`,
        studyTopicId: topic.id,
        day: timelineDay,
        dateKey: selectedDateKey,
        title: `Study: ${topic.name}`,
        start: '',
        duration: '45m',
        tone: 'primary',
        done: doneToday,
      },
    ]);
    showToast(`Added "Study: ${topic.name}" to Your day`);
  }

  function deleteStudyTopic(topicId) {
    setStudyTopics(prev => prev.filter(topic => topic.id !== topicId));
    setTasks(prev => prev.filter(t => t.studyTopicId !== topicId));
    setTimeline(prev => prev.filter(b => b.studyTopicId !== topicId));
    if (openStudyPickerId === topicId) setOpenStudyPickerId(null);
    showToast('Study topic removed');
  }

  function renderStudySummaryWidget() {
    const activeKey = selectedDateKey || todayDateKey;
    const isTodaySelected = activeKey === todayDateKey;
    const activeLogs = studyTopics
      .map(st => (st.logs || []).find(l => l.date === activeKey))
      .filter(Boolean);
    const doneCount = activeLogs.length;
    const studyPct = studyTopics.length > 0 ? Math.round((doneCount / studyTopics.length) * 100) : 0;
    const avgScore = activeLogs.length > 0
      ? (activeLogs.reduce((sum, l) => sum + (Number(l.points) || 0), 0) / activeLogs.length).toFixed(1)
      : '—';

    let studyStreak = 0;
    if (studyTopics.length > 0) {
      const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      for (let i = 0; i < 365; i++) {
        const key = getDateKey(cursor);
        const anyLogged = studyTopics.some(st => (st.logs || []).some(l => l.date === key));
        if (!anyLogged) {
          if (i === 0) {
            cursor.setDate(cursor.getDate() - 1);
            continue;
          }
          break;
        }
        studyStreak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
    }

    const weekDots = currentWeekDates.map(dt => {
      const key = getDateKey(dt);
      const count = studyTopics.filter(st => (st.logs || []).some(l => l.date === key)).length;
      return {
        key,
        dt,
        label: dt.toLocaleDateString('en-US', { weekday: 'narrow' }),
        count,
        isToday: key === todayDateKey,
        isSelected: key === activeKey,
      };
    });

    return (
      <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm anim-enter">
        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex flex-col">
            <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Study summary</h2>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">
              {isTodaySelected ? 'Tap a day below to view or record logs' : `Viewing ${viewedDateLabel}`}
            </span>
          </div>
          <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary tabular-nums shrink-0" data-design-text-token="label-sm">
            {doneCount}/{studyTopics.length}
          </span>
        </header>

        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <div className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">{studyPct}%</div>
            <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">{isTodaySelected ? 'Today' : 'Day'}</div>
          </div>
          <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <div className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{avgScore === '—' ? '—' : `${avgScore}/10`}</div>
            <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Avg score</div>
          </div>
          <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <div className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{studyStreak}d</div>
            <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Streak</div>
          </div>
        </div>

        <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
          <div
            className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-progress-fill"
            style={{ width: `${studyPct}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          {weekDots.map(dot => {
            const allDone = studyTopics.length > 0 && dot.count >= studyTopics.length;
            const someDone = dot.count > 0 && !allDone;
            return (
              <button
                key={dot.key}
                type="button"
                onClick={() => {
                  setSelectedDateKey(dot.key);
                  setSelectedDay(dot.dt.getDate());
                  setSelectedWeekDay((dot.dt.getDay() + 6) % 7);
                  setSelectedMomentumDay(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dot.dt.getDay()]);
                  if (dot.key === todayDateKey) setTimelineDay('Today');
                  else if (dot.key === tomorrowDateKey) setTimelineDay('Tomorrow');
                  else setTimelineDay(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dot.dt.getDay()]);
                }}
                title={`${dot.key}: ${dot.count}/${studyTopics.length} logged`}
                className="flex flex-col items-center gap-1 flex-1 cursor-pointer"
              >
                <span className={`font-label text-label-sm leading-none ${dot.isSelected ? 'text-light-primary dark:text-dark-primary font-semibold' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}`}>
                  {dot.label}
                </span>
                <span
                  className={`w-7 h-7 rounded-md flex items-center justify-center font-label text-label-sm tabular-nums transition-all ${
                    allDone
                      ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                      : someDone
                        ? 'bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary'
                        : 'bg-light-surface-container-high dark:bg-dark-surface-container-highest text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  } ${dot.isSelected ? 'ring-2 ring-light-primary dark:ring-dark-primary' : dot.isToday ? 'ring-1 ring-light-outline dark:ring-dark-outline' : ''}`}
                >
                  {dot.count > 0 ? dot.count : ''}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  function renderStudyProgressCard() {
    const todayKey = selectedDateKey || todayDateKey;
    const isTodaySelected = todayKey === todayDateKey;
    const doneCount = studyTopics.filter(st => (st.logs || []).some(l => l.date === todayKey)).length;

    return (
      <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md anim-enter">
        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary shrink-0">
              <span className="material-symbols-outlined text-[18px]">school</span>
            </span>
            <div className="flex flex-col min-w-0">
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-lg">Study Progress</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate" data-design-text-token="body-sm">
                {isTodaySelected ? 'Resets daily • past logs saved' : `Recording for ${viewedDateLabel}`}
              </span>
            </div>
          </div>
          <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container tabular-nums shrink-0" data-design-text-token="label-sm">
            {doneCount}/{studyTopics.length} {isTodaySelected ? 'today' : 'logged'}
          </span>
        </header>

        <form onSubmit={handleAddStudyTopic} className="flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant focus-within:border-light-primary dark:focus-within:border-dark-primary transition-colors">
          <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">add</span>
          <input
            type="text"
            value={newStudyTopicName}
            onChange={e => setNewStudyTopicName(e.target.value)}
            placeholder="Add study topic (e.g. React, SQL)..."
            className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant py-1"
          />
          <button
            type="submit"
            className="px-gutter-md py-1 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity shrink-0"
          >
            Add
          </button>
        </form>

        <div className="flex flex-col gap-gutter-sm">
          {studyTopics.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-1 py-gutter-lg px-gutter-md border border-dashed border-light-outline-variant dark:border-dark-outline-variant rounded-md text-center">
              <span className="material-symbols-outlined text-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-60">auto_stories</span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No topics yet. Add one above to start tracking.
              </span>
            </div>
          ) : (
            studyTopics.map(topic => {
              const logs = Array.isArray(topic.logs) ? topic.logs : [];
              const todayLog = logs.find(l => l.date === todayKey);
              const totalDays = logs.length;
              const totalPoints = logs.reduce((sum, l) => sum + (Number(l.points) || 0), 0);
              const todayScore = todayLog ? Number(todayLog.points) : 0;
              const avgScore = totalDays > 0 ? (totalPoints / totalDays).toFixed(1) : '0';
              const isPickerOpen = openStudyPickerId === topic.id;
              const inPriorities = tasks.some(t => t.studyTopicId === topic.id);
              const inYourDay = timeline.some(b => b.studyTopicId === topic.id && (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay));

              return (
                <article
                  key={topic.id}
                  className={`p-gutter-md rounded-lg border transition-all flex flex-col gap-gutter-sm ${
                    todayLog
                      ? 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-primary/40 dark:border-dark-primary/40'
                      : 'bg-light-surface-container-low/70 dark:bg-dark-surface-container border-light-outline-variant/70 dark:border-dark-outline-variant/70'
                  }`}
                >
                  {/* Top row: Topic info + +1 / score pill + delete */}
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-sm">
                        {topic.name}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                        {totalDays} {totalDays === 1 ? 'day' : 'days'} • {totalPoints} pts • avg {avgScore}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setOpenStudyPickerId(prev => (prev === topic.id ? null : topic.id))}
                        className={`inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full font-label text-label-sm tabular-nums transition-all active:scale-95 ${
                          todayLog
                            ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                            : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:shadow-sm'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {todayLog ? 'check_circle' : 'add'}
                        </span>
                        <span>{todayLog ? `${todayScore}/10` : 'Log day'}</span>
                      </button>

                      <button
                        type="button"
                        aria-label={`Delete ${topic.name}`}
                        title="Remove topic"
                        onClick={() => deleteStudyTopic(topic.id)}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/40 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[15px]">delete</span>
                      </button>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-progress-fill ${
                        todayLog ? 'bg-light-success dark:bg-dark-success' : 'bg-light-primary dark:bg-dark-primary'
                      }`}
                      style={{ width: `${todayScore * 10}%` }}
                    ></div>
                  </div>

                  {/* Expanded 1–10 points prompt when +1 (or score pill) is clicked */}
                  {isPickerOpen && (
                    <div className="p-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs anim-enter">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                          How much did you study today?
                        </span>
                        <button
                          type="button"
                          onClick={() => setOpenStudyPickerId(null)}
                          className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
                        >
                          Done
                        </button>
                      </div>
                      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1" role="group" aria-label={`Rate study session for ${topic.name}`}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(pt => {
                          const active = todayScore === pt;
                          return (
                            <button
                              key={pt}
                              type="button"
                              onClick={() => logStudyPoints(topic.id, pt, todayKey)}
                              title={active ? 'Tap again to remove feedback' : `Log ${pt}/10`}
                              className={`h-8 rounded-md text-[12px] font-label tabular-nums transition-all ${
                                active
                                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm ring-1 ring-light-primary/40'
                                  : 'bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                              }`}
                            >
                              {pt}
                            </button>
                          );
                        })}
                      </div>
                      <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {todayLog ? 'Tap the selected number again to remove today’s feedback.' : 'Pick 1 (a little) to 10 (deep session).'}
                      </span>
                    </div>
                  )}

                  {/* Quick link actions: Today's Priority & Your Day */}
                  <div className="flex flex-wrap items-center gap-gutter-xs pt-0.5">
                    <button
                      type="button"
                      onClick={() => toggleStudyInPriorities(topic)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors ${
                        inPriorities
                          ? 'bg-light-surface-variant text-light-primary border-light-primary/40 dark:bg-dark-surface-variant dark:text-dark-primary dark:border-dark-primary/40'
                          : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant/70 dark:border-dark-outline-variant/70 hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[13px]">
                        {inPriorities ? 'check' : 'flag'}
                      </span>
                      <span>{inPriorities ? 'In Priorities' : 'Add to Priority'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStudyRepeatMode(topic, 'daily')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors ${
                        (topic.repeatMode === 'daily' || (!topic.repeatMode && topic.repeatDaily))
                          ? 'bg-light-success-container text-light-on-success-container border-light-success/40 dark:bg-dark-success-container dark:text-dark-on-success-container dark:border-dark-success/40'
                          : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant/70 dark:border-dark-outline-variant/70 hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[13px]">repeat</span>
                      <span>{(topic.repeatMode === 'daily' || (!topic.repeatMode && topic.repeatDaily)) ? 'Daily on' : 'Repeat daily'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStudyRepeatMode(topic, 'custom')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors ${
                        topic.repeatMode === 'custom'
                          ? 'bg-light-surface-variant text-light-primary border-light-primary/40 dark:bg-dark-surface-variant dark:text-dark-primary dark:border-dark-primary/40'
                          : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant/70 dark:border-dark-outline-variant/70 hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[13px]">date_range</span>
                      <span>Custom</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => addStudyToYourDay(topic)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors ${
                        inYourDay
                          ? 'bg-light-surface-variant text-light-primary border-light-primary/40 dark:bg-dark-surface-variant dark:text-dark-primary dark:border-dark-primary/40'
                          : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant/70 dark:border-dark-outline-variant/70 hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[13px]">
                        {inYourDay ? 'event_available' : 'calendar_add_on'}
                      </span>
                      <span>{inYourDay ? 'In Your day' : 'Add to Your day'}</span>
                    </button>
                  </div>

                  {/* Custom repeat day selector */}
                  {topic.repeatMode === 'custom' && (
                    <div className="flex flex-wrap items-center gap-1 pt-1 anim-enter">
                      <span className="font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mr-1">
                        Days:
                      </span>
                      {[
                        { num: 1, label: 'M' },
                        { num: 2, label: 'T' },
                        { num: 3, label: 'W' },
                        { num: 4, label: 'T' },
                        { num: 5, label: 'F' },
                        { num: 6, label: 'S' },
                        { num: 0, label: 'S' },
                      ].map(d => {
                        const active = Array.isArray(topic.repeatDays) && topic.repeatDays.includes(d.num);
                        return (
                          <button
                            key={d.num}
                            type="button"
                            onClick={() => toggleStudyRepeatDay(topic, d.num)}
                            className={`w-7 h-7 rounded-full font-label text-[11px] transition-all ${
                              active
                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                                : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/70 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                            }`}
                          >
                            {d.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    );
  }

  function toggleHabit(id) {
    setHabits(prev =>
      prev.map(h => {
        if (h.id === id) {
          const next = !h.done;
          showToast(next ? `Logged ${h.name}` : `Unchecked ${h.name}`);
          return { ...h, done: next };
        }
        return h;
      })
    );
  }

  function parseTimeFromText(raw) {
    const match = raw.match(/\s+(?:at\s+)?(\d{1,2}(?::\d{2})?\s*(?:am|pm))$/i) || raw.match(/\s+at\s+(\d{1,2}(?::\d{2})?)$/i);
    if (!match) return { title: raw, time: '' };
    return {
      title: raw.slice(0, match.index).trim(),
      time: match[1].trim(),
    };
  }

  function handleQuickCapture() {
    const trimmed = quickInput.trim();
    if (!trimmed) return;
    const parsed = parseTimeFromText(trimmed);
    const newId = Date.now();
    setTasks(prev => [
      {
        id: newId,
        title: parsed.title,
        tag: 'Inbox',
        time: parsed.time,
        duration: '45m',
        priority: 'Medium',
        status: 'todo',
        done: false,
      },
      ...prev,
    ]);
    if (parsed.time) {
      setTimeline(prev => [
        ...prev,
        {
          id: `b-${newId}`,
          taskId: newId,
          day: timelineDay,
          dateKey: selectedDateKey,
          title: parsed.title,
          start: parsed.time,
          duration: '45m',
          tone: 'primary',
          done: false,
        },
      ]);
      showToast(`Added "${parsed.title}" to Inbox & Your day`);
    } else {
      showToast(`Added "${parsed.title}" to Inbox`);
    }
    setQuickInput('');
  }

  function handleAddWorkTask() {
    const trimmed = workTaskInput.trim();
    if (!trimmed) return;
    const parsed = parseTimeFromText(trimmed);
    const newId = Date.now();
    setTasks(prev => [
      {
        id: newId,
        title: parsed.title,
        tag: newTaskTag,
        time: parsed.time || '',
        duration: '45m',
        priority: newTaskPriority,
        status: 'todo',
        done: false,
      },
      ...prev,
    ]);
    if (parsed.time) {
      setTimeline(prev => [
        ...prev,
        {
          id: `b-${newId}`,
          taskId: newId,
          day: timelineDay,
          dateKey: selectedDateKey,
          title: parsed.title,
          start: parsed.time,
          duration: '45m',
          tone: newTaskPriority === 'High' ? 'secondary' : 'primary',
          done: false,
        },
      ]);
      showToast(`Added "${parsed.title}" to ${newTaskTag} & Your day`);
    } else {
      showToast(`Added "${parsed.title}" to ${newTaskTag}`);
    }
    setWorkTaskInput('');
  }

  function handleAddTimelineBlock() {
    const title = newBlockTitle.trim();
    if (!title) return;
    setTimeline(prev => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        day: timelineDay,
        dateKey: selectedDateKey,
        title,
        start: newBlockTime.trim() || '',
        duration: '45m',
        tone: 'primary',
        done: false,
      },
    ]);
    setNewBlockTitle('');
    setNewBlockTime('');
    showToast(`Added "${title}" to Your day`);
  }

  function handleSendGeneralTaskToSchedule(task) {
    const exists = timeline.some(
      b => (b.taskId === task.id || b.id === `b-${task.id}`) && (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay)
    );
    if (exists) {
      showToast(`"${task.title}" is already in Your day`);
      return;
    }
    setTimeline(prev => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        taskId: task.id,
        day: timelineDay,
        dateKey: selectedDateKey,
        title: task.title,
        start: task.time || '',
        duration: task.duration || '45m',
        tone: task.priority === 'High' ? 'secondary' : 'primary',
        done: Boolean(task.done),
      },
    ]);
    setTasks(prev => prev.map(t => (t.id === task.id ? { ...t, inYourDay: true } : t)));
    showToast(`Added "${task.title}" to Your day`);
  }

  function handleAddWater() {
    setWaterGlasses(prev => {
      const next = Math.min(waterGoal, prev + 1);
      showToast(`Hydration logged (${next}/${waterGoal})`);
      return next;
    });
  }

  function handleLogPages() {
    if (!activeBook) {
      setActiveNav('reading');
      showToast('Add a book in Reading to start tracking pages');
      return;
    }
    if (activeBook.currentPage >= activeBook.totalPages) {
      showToast(`"${activeBook.title}" is already finished (p. ${activeBook.totalPages} / ${activeBook.totalPages})`);
      return;
    }
    const nextPage = Math.min(activeBook.totalPages, activeBook.currentPage + 10);
    const isDone = nextPage >= activeBook.totalPages;
    setBooks(prev =>
      prev.map(b =>
        b.id === activeBook.id
          ? {
              ...b,
              currentPage: nextPage,
              status: isDone ? 'finished' : 'reading',
              note: isDone
                ? `Finished! All ${b.totalPages} pages complete.`
                : `You're on page ${nextPage} of ${b.totalPages}. Great pace.`,
            }
          : b
      )
    );
    setSelectedBookId(activeBook.id);
    setPagesRead(nextPage);
    showToast(isDone ? `Finished "${activeBook.title}"!` : `Logged +10 pages on "${activeBook.title}" → p. ${nextPage}`);
  }

  function handleShiftLate() {
    setShiftMinutes(prev => prev + 30);
    showToast('Shifted schedule +30 min');
  }

  function reorderTimelineBlock(sourceId, targetId) {
    if (!sourceId || !targetId || sourceId === targetId) return;
    setTimeline(prev => {
      const fromIdx = prev.findIndex(b => b.id === sourceId);
      const toIdx = prev.findIndex(b => b.id === targetId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  }

  function toggleTimelineBlockDone(blockId) {
    const block = timeline.find(b => b.id === blockId);
    if (!block) return;
    const nextDone = !block.done;
    setTimeline(prev => prev.map(b => (b.id === blockId ? { ...b, done: nextDone } : b)));
    if (block.studyTopicId) {
      syncStudyLinkedItems(block.studyTopicId, nextDone);
    } else {
      setTasks(prev =>
        prev.map(t => {
          const isLinked = block.taskId === t.id || block.id === `b-${t.id}`;
          return isLinked ? { ...t, done: nextDone, status: nextDone ? 'done' : 'todo' } : t;
        })
      );
    }
    showToast(nextDone ? `Completed "${block.title}"` : `Reopened "${block.title}"`);
  }

  function getToneClasses(tone) {
    if (tone === 'secondary') return 'bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary';
    if (tone === 'success') return 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container';
    if (tone === 'tertiary') return 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container';
    if (tone === 'sky') return 'bg-[#0284C7] text-white dark:bg-[#7DD3FC] dark:text-[#082F49]';
    if (tone === 'emerald') return 'bg-[#059669] text-white dark:bg-[#6EE7B7] dark:text-[#022C22]';
    if (tone === 'amber') return 'bg-[#D97706] text-white dark:bg-[#FCD34D] dark:text-[#451A03]';
    if (tone === 'rose') return 'bg-[#E11D48] text-white dark:bg-[#FDA4AF] dark:text-[#4C0519]';
    if (tone === 'indigo') return 'bg-[#4F46E5] text-white dark:bg-[#A5B4FC] dark:text-[#1E1B4B]';
    return 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary';
  }

  function getToneDotClasses(tone) {
    if (tone === 'secondary') return 'bg-light-secondary dark:bg-dark-secondary';
    if (tone === 'success') return 'bg-light-success dark:bg-dark-success';
    if (tone === 'tertiary') return 'bg-light-warning dark:bg-dark-warning';
    if (tone === 'sky') return 'bg-[#0284C7] dark:bg-[#7DD3FC]';
    if (tone === 'emerald') return 'bg-[#059669] dark:bg-[#6EE7B7]';
    if (tone === 'amber') return 'bg-[#D97706] dark:bg-[#FCD34D]';
    if (tone === 'rose') return 'bg-[#E11D48] dark:bg-[#FDA4AF]';
    if (tone === 'indigo') return 'bg-[#4F46E5] dark:bg-[#A5B4FC]';
    return 'bg-light-primary dark:bg-dark-primary';
  }

  return (
    <div className={`min-h-screen flex ${isPhone ? 'flex-col' : 'flex-row'} bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface transition-colors duration-surface-enter ${
      deviceMode === 'phone' ? 'max-w-[430px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant shadow-xl' :
      deviceMode === 'tablet-portrait' ? 'max-w-[800px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant shadow-lg' :
      deviceMode === 'tablet-landscape' ? 'max-w-[1120px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant shadow-lg' : ''
    }`}>

      {/* Live Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 anim-toast pointer-events-none">
          <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface shadow-lg">
            <span className="w-2 h-2 rounded-full bg-light-success dark:bg-dark-success"></span>
            <span className="font-label text-label-md" data-design-text-token="label-md">{toast}</span>
          </div>
        </div>
      )}

      {/* Tablet & Desktop Sidebar Navigation */}
      {!isPhone && (
        <aside className={`flex flex-col shrink-0 min-h-screen bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant justify-between ${
          isTabletPortrait ? 'w-[76px] px-2 py-gutter-md items-center' :
          isTabletLandscape ? 'w-52 p-gutter-md' :
          'w-60 p-gutter-md'
        }`}>
          <div className={`flex flex-col gap-gutter-lg ${isTabletPortrait ? 'items-center w-full' : ''}`}>
            <div className={`flex items-center pt-gutter-xs ${isTabletPortrait ? 'justify-center' : 'px-gutter-sm'}`}>
              <div className="flex items-center gap-gutter-sm">
                <div className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary flex items-center justify-center text-light-on-primary dark:text-dark-on-primary transition-transform duration-state-change hover:scale-105 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">book_2</span>
                </div>
                {!isTabletPortrait && (
                  <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Daybook</span>
                )}
              </div>
            </div>

            <nav aria-label="Primary navigation" className={`flex flex-col gap-gutter-xs ${isTabletPortrait ? 'w-full items-center' : ''}`}>
              {NAV_ITEMS.map(item => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    aria-label={item.label}
                    onClick={() => {
                      setActiveNav(item.id);
                      showToast(`Switched to ${item.label}`);
                    }}
                    className={`flex items-center transition-all duration-state-change ${
                      isTabletPortrait
                        ? 'w-12 h-12 rounded-xl justify-center'
                        : 'w-full gap-gutter-sm px-gutter-sm py-gutter-sm rounded text-left hover:translate-x-0.5'
                    } ${
                      isActive
                        ? 'bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant font-medium'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'text-light-primary dark:text-dark-primary' : ''
                      }`}
                      style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      {item.icon}
                    </span>
                    {!isTabletPortrait && (
                      <span className="font-label text-label-lg" data-design-text-token="label-lg">{item.label}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className={`pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center ${
            isTabletPortrait ? 'flex-col gap-gutter-sm w-full' : 'justify-between px-gutter-sm'
          }`}>
            <div className="flex items-center gap-gutter-sm">
              <span className="w-2 h-2 rounded-full bg-light-success dark:bg-dark-success anim-pulse-dot"></span>
              {!isTabletPortrait && (
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Live sync</span>
              )}
            </div>
            <div className={`flex items-center gap-gutter-xs ${isTabletPortrait ? 'flex-col' : ''}`}>
              <button
                type="button"
                aria-label="Lock app"
                title="Lock Daybook"
                onClick={onLogout}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-transform duration-state-change hover:scale-105 hover:border-light-primary dark:hover:border-dark-primary active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px]">lock</span>
              </button>
              <button
                type="button"
                data-component-id="button-icon"
                data-component-type="button"
                data-component-variant="icon"
                aria-label="Toggle light or dark theme"
                onClick={toggleLightDark}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-transform duration-state-change hover:scale-105 active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {darkMode ? 'light_mode' : 'dark_mode'}
                </span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Phone Top Bar */}
      {isPhone && (
        <header className="flex items-center justify-between px-gutter-md py-gutter-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant sticky top-0 z-20">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(o => !o)}
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
            <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Daybook</span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{timeString}</span>
            <button
              type="button"
              aria-label="Lock app"
              title="Lock Daybook"
              onClick={onLogout}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary"
            >
              <span className="material-symbols-outlined text-[18px]">lock</span>
            </button>
            <button
              type="button"
              aria-label="Toggle light or dark theme"
              onClick={toggleLightDark}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <span className="material-symbols-outlined text-[18px]">
                {darkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
          </div>
        </header>
      )}

      {/* Phone Slide-Down Drawer */}
      {isPhone && mobileMenuOpen && (
        <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm anim-enter">
          <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-gutter-xs">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-gutter-sm px-gutter-sm py-gutter-sm rounded text-left ${
                  activeNav === item.id
                    ? 'bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                <span className="font-label text-label-md" data-design-text-token="label-md">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Main Workspace */}
      <main className={`flex-1 min-w-0 ${
        isPhone ? 'px-gutter-md py-gutter-md pb-24' :
        isTabletPortrait ? 'px-gutter-md py-gutter-lg' :
        'px-gutter-xl py-gutter-lg'
      }`}>
        <div className="max-w-6xl mx-auto flex flex-col gap-gutter-lg">
          {activeNav === 'dashboard' && (
            <>
          {/* LIVING ANIMATED HERO BANNER + 7-DAY WEEK STRIP */}
          {(() => {
            const hr = now.getHours();
            const timePhase = hr >= 5 && hr < 12 ? 'morning' : hr >= 12 && hr < 17 ? 'afternoon' : hr >= 17 && hr < 21 ? 'evening' : 'night';
            const heroGreeting =
              timePhase === 'morning'
                ? 'Good morning.'
                : timePhase === 'afternoon'
                  ? 'Good afternoon.'
                  : timePhase === 'evening'
                    ? 'Good evening.'
                    : 'Good night.';
            const dialPhrase =
              timePhase === 'morning'
                ? 'Fresh start ahead'
                : timePhase === 'afternoon'
                  ? 'Midday momentum'
                  : timePhase === 'evening'
                    ? 'The evening is yours'
                    : 'Wind down gently';
            const energySubtitle =
              priorityEnergy === 'Low'
                ? timePhase === 'morning'
                  ? 'Gentle pace this morning. Your list is trimmed to essentials.'
                  : timePhase === 'night'
                    ? 'Low energy tonight. Wrap up lightly and rest well.'
                    : "Low energy today. Your list got shorter, and that's fine."
                : priorityEnergy === 'Medium'
                  ? timePhase === 'morning'
                    ? 'Balanced morning ahead. Focus on your core priorities.'
                    : timePhase === 'afternoon'
                      ? 'Steady afternoon rhythm. Keep moving through your core tasks.'
                      : 'Balanced energy today. Focused on your core priorities.'
                  : timePhase === 'morning'
                    ? 'Bright morning energy. Your priority queue is ready.'
                    : 'Full energy today. All priorities are queued up and ready.';

            return (
          <section className="overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant anim-enter">
            <div className="relative bg-light-primary text-light-on-primary dark:bg-dark-surface-container-high dark:text-dark-on-surface p-gutter-lg md:p-gutter-xl">
              {/* Top-Right Lock Button (hidden on phone since phone top bar already has a Lock icon) */}
              <button
                type="button"
                aria-label="Lock Daybook"
                title="Lock Daybook"
                onClick={onLogout}
                className="hidden sm:inline-flex absolute top-gutter-md right-gutter-md z-20 items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest/20 hover:bg-light-surface-container-lowest/35 dark:bg-dark-surface-container-lowest/50 dark:hover:bg-dark-surface-container-lowest/80 text-light-on-primary dark:text-dark-on-surface border border-light-on-primary/25 dark:border-dark-outline-variant/60 backdrop-blur-sm transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">lock</span>
                <span className="font-label text-label-sm">Lock</span>
              </button>
              {/* Animated SVG Time-of-Day Landscape Backdrop */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-35 dark:opacity-30" viewBox="0 0 900 320" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,235 Q220,175 450,225 T900,205 L900,320 L0,320 Z" className="fill-light-primary-container dark:fill-dark-primary-container" />
                <path d="M0,270 Q260,230 540,270 T900,250 L900,320 L0,320 Z" className="fill-light-surface-variant dark:fill-dark-surface-variant opacity-40" />

                {/* Morning: Rising sun + soft horizon glow + birds */}
                {timePhase === 'morning' && (
                  <g>
                    <circle cx="710" cy="185" r="54" className="fill-light-warning-container dark:fill-dark-warning-container opacity-50 anim-pulse-dot" />
                    <circle cx="710" cy="185" r="34" className="fill-light-on-primary dark:fill-dark-on-surface opacity-65" />
                    <path d="M210,76 Q220,66 230,76 Q240,66 250,76" fill="none" strokeWidth="2.2" strokeLinecap="round" className="stroke-light-on-primary dark:stroke-dark-on-surface opacity-55 anim-drift" />
                    <path d="M265,96 Q273,88 281,96 Q289,88 297,96" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-light-on-primary dark:stroke-dark-on-surface opacity-45 anim-drift-reverse" />
                  </g>
                )}

                {/* Afternoon: High radiant sun + drifting clouds */}
                {timePhase === 'afternoon' && (
                  <g>
                    <circle cx="735" cy="64" r="36" className="fill-light-warning-container dark:fill-dark-warning-container opacity-55 anim-pulse-dot" />
                    <circle cx="735" cy="64" r="22" className="fill-light-on-primary dark:fill-dark-on-surface opacity-70" />
                  </g>
                )}

                {/* Evening: Low dusk sun + warm cottage */}
                {timePhase === 'evening' && (
                  <g>
                    <circle cx="660" cy="212" r="40" className="fill-light-warning-container dark:fill-dark-warning-container opacity-45" />
                  </g>
                )}

                {/* Night: Crescent moon + twinkling stars */}
                {timePhase === 'night' && (
                  <g>
                    <circle cx="725" cy="68" r="24" className="fill-light-on-primary dark:fill-dark-on-surface opacity-75" />
                    <circle cx="736" cy="61" r="21" className="fill-light-primary dark:fill-dark-surface-container-high" />
                    <circle cx="145" cy="48" r="2.6" className="fill-light-on-primary dark:fill-dark-on-surface opacity-80 anim-pulse-dot" />
                    <circle cx="285" cy="36" r="2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-65" />
                    <circle cx="430" cy="58" r="2.8" className="fill-light-on-primary dark:fill-dark-on-surface opacity-80 anim-pulse-dot" />
                    <circle cx="560" cy="38" r="2.2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-70" />
                    <circle cx="620" cy="95" r="2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-60 anim-pulse-dot" />
                  </g>
                )}

                {/* Drifting clouds */}
                <g className="anim-drift">
                  <rect x="105" y="34" width="84" height="22" rx="11" className="fill-light-on-primary dark:fill-dark-on-surface opacity-35" />
                  <circle cx="135" cy="34" r="14" className="fill-light-on-primary dark:fill-dark-on-surface opacity-35" />
                </g>
                <g className="anim-drift-reverse">
                  <rect x="490" y="28" width="70" height="18" rx="9" className="fill-light-on-primary dark:fill-dark-on-surface opacity-30" />
                </g>
                <g className="anim-drift">
                  <rect x="720" y="54" width="88" height="20" rx="10" className="fill-light-on-primary dark:fill-dark-on-surface opacity-25" />
                </g>
                {/* Pine trees & cozy cottage */}
                <polygon points="520,235 530,202 540,235" className="fill-light-on-primary dark:fill-dark-on-surface opacity-40" />
                <polygon points="540,238 548,210 556,238" className="fill-light-on-primary dark:fill-dark-on-surface opacity-35" />
                <g transform="translate(615, 200)">
                  <rect x="0" y="10" width="24" height="18" rx="2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-45" />
                  <polygon points="-3,12 12,-2 27,12" className="fill-light-on-primary dark:fill-dark-on-surface opacity-55" />
                  <rect x="9" y="15" width="6" height="6" rx="1" className="fill-light-warning-container dark:fill-dark-warning-container anim-pulse-dot" />
                </g>
                {/* Firefly / star dots */}
                <circle cx="190" cy="255" r="2.2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-60 anim-pulse-dot" />
                <circle cx="340" cy="268" r="2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-50" />
                <circle cx="470" cy="245" r="2.2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-60 anim-pulse-dot" />
                <circle cx="710" cy="260" r="2" className="fill-light-on-primary dark:fill-dark-on-surface opacity-50" />
              </svg>

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md flex-1">
                  <div className="flex flex-wrap items-center gap-gutter-sm sm:pr-24">
                    <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface tabular-nums" data-design-text-token="label-sm">
                      {todayHeroBadge}
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface tabular-nums" data-design-text-token="label-sm">
                      <span className="w-2 h-2 rounded-full bg-light-success dark:bg-dark-success anim-pulse-dot"></span>
                      {timeString} • 14°C
                    </span>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-balance" data-design-text-token="display-lg">
                      {heroGreeting}
                    </h1>
                    <p className="font-body text-body-lg opacity-90" data-design-text-token="body-lg">
                      {energySubtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    <span className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest/20 dark:bg-dark-surface-container-lowest/50 font-label text-label-md tabular-nums" data-design-text-token="label-md">
                      <span className="material-symbols-outlined text-[16px]">check</span>
                      {completedTotal} done
                    </span>
                    <div className="flex-1 min-w-[220px] max-w-md flex items-center gap-gutter-xs bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface rounded-full pl-gutter-md pr-1.5 py-1 shadow-sm">
                      <input
                        type="text"
                        value={quickInput}
                        onChange={e => setQuickInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleQuickCapture();
                          }
                        }}
                        placeholder="Gym at 5, or capture a quick task..."
                        className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant py-1"
                      />
                      <button
                        type="button"
                        onClick={handleQuickCapture}
                        aria-label="Add quick task"
                        className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center transition-transform duration-state-change hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDayClosed(c => !c);
                        showToast(dayClosed ? 'Reopened daily planning' : 'Day summary locked in');
                      }}
                      className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest/20 hover:bg-light-surface-container-lowest/30 dark:bg-dark-surface-container-lowest/50 font-label text-label-md transition-all duration-state-change active:scale-95 shrink-0"
                    >
                      <span className="material-symbols-outlined text-[16px]">{dayClosed ? 'check_circle' : 'bedtime'}</span>
                      <span data-design-text-token="label-md">{dayClosed ? 'Day closed' : 'Close the day'}</span>
                    </button>
                  </div>
                </div>

                {/* Glassy 24-Hour Day Dial */}
                <div className="flex items-center justify-center shrink-0">
                  <div className="relative w-48 h-48 rounded-full bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest/90 dark:text-dark-on-surface shadow-lg flex items-center justify-center p-gutter-lg border border-light-outline-variant/40 dark:border-dark-outline-variant">
                    <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 128 128" aria-hidden="true">
                      <circle
                        cx="64"
                        cy="64"
                        r={ringRadius}
                        fill="none"
                        strokeWidth="6"
                        className="stroke-light-surface-container-high dark:stroke-dark-surface-container-highest"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r={ringRadius}
                        fill="none"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="stroke-light-primary dark:stroke-dark-primary transition-all duration-progress-fill ease-progress-fill"
                      />
                    </svg>
                    <div className="relative z-10 flex flex-col items-center text-center gap-1 max-w-[124px]">
                      <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums leading-none" data-design-text-token="headline-lg">
                        {dayClosed ? '100%' : `${dailyPercent}%`}
                      </span>
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">
                        {dayClosed ? 'Day closed' : 'done today'}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-snug" data-design-text-token="body-sm">
                        {priorityEnergy === 'Low' || dayClosed ? dialPhrase : `${totalItems - completedTotal} left today`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Attached Week Strip (splits cleanly at month boundaries) */}
            {(() => {
              const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());

              function getChunkContaining(dt) {
                const dow = dt.getDay(); // 0=Sun..6=Sat
                const diffToMon = dow === 0 ? -6 : 1 - dow;
                const mon = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + diffToMon);
                const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
                const monthStart = new Date(dt.getFullYear(), dt.getMonth(), 1);
                const monthEnd = new Date(dt.getFullYear(), dt.getMonth() + 1, 0);
                return {
                  start: mon < monthStart ? monthStart : mon,
                  end: sun > monthEnd ? monthEnd : sun,
                };
              }

              let chunk = getChunkContaining(todayDate);
              if (weekOffset > 0) {
                for (let i = 0; i < weekOffset; i++) {
                  const nextStart = new Date(chunk.end.getFullYear(), chunk.end.getMonth(), chunk.end.getDate() + 1);
                  chunk = getChunkContaining(nextStart);
                }
              } else if (weekOffset < 0) {
                for (let i = 0; i < -weekOffset; i++) {
                  const prevEnd = new Date(chunk.start.getFullYear(), chunk.start.getMonth(), chunk.start.getDate() - 1);
                  chunk = getChunkContaining(prevEnd);
                }
              }

              const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
              const shortNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
              const weekDays = [];
              for (
                let d = new Date(chunk.start);
                d <= chunk.end;
                d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)
              ) {
                const isToday =
                  d.getFullYear() === todayDate.getFullYear() &&
                  d.getMonth() === todayDate.getMonth() &&
                  d.getDate() === todayDate.getDate();
                const isTomorrow =
                  d.getFullYear() === todayDate.getFullYear() &&
                  d.getMonth() === todayDate.getMonth() &&
                  d.getDate() === todayDate.getDate() + 1;
                const short = shortNames[d.getDay()];
                const dKey = getDateKey(d);
                const hist = dailyHistory[dKey];
                const histPct = hist
                  ? (hist.streakCheckedIn
                      ? 100
                      : hist.habitsTotal > 0
                        ? Math.round((hist.habitsCompleted / hist.habitsTotal) * 100)
                        : (hist.waterGlasses >= waterGoal ? 100 : Math.round(((hist.waterGlasses || 0) / waterGoal) * 50)))
                  : 0;
                weekDays.push({
                  key: isToday ? 'Today' : isTomorrow ? 'Tomorrow' : short,
                  dateKey: dKey,
                  label: dayNames[d.getDay()],
                  short,
                  date: d,
                  day: d.getDate(),
                  monthShort: d.toLocaleString('en-US', { month: 'short' }),
                  pct: isToday ? dailyPercent : histPct,
                });
              }

              const firstDay = weekDays[0];
              const lastDay = weekDays[weekDays.length - 1];
              const rangeLabel =
                firstDay.day === lastDay.day
                  ? `${firstDay.monthShort} ${firstDay.day}`
                  : `${firstDay.monthShort} ${firstDay.day} — ${lastDay.day}`;

              const matchedIdx = weekDays.findIndex(w => w.dateKey === selectedDateKey);
              const activeIdx = matchedIdx >= 0 ? matchedIdx : Math.min(selectedWeekDay, weekDays.length - 1);

              return (
            <div className="bg-light-surface-container-low dark:bg-dark-surface-container-lowest border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  aria-label="Previous week"
                  onClick={() => setWeekOffset(w => w - 1)}
                  className="w-7 h-7 rounded-full border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                  {rangeLabel}
                </span>
                <button
                  type="button"
                  aria-label="Next week"
                  onClick={() => setWeekOffset(w => w + 1)}
                  className="w-7 h-7 rounded-full border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>

              <div className="flex flex-wrap lg:flex-nowrap gap-gutter-xs flex-1 min-w-[320px]">
                {weekDays.map((d, idx) => {
                  const isSel = activeIdx === idx;
                  const miniR = 9;
                  const miniC = 2 * Math.PI * miniR;
                  const miniOffset = miniC - (d.pct / 100) * miniC;
                  return (
                    <button
                      key={`${d.monthShort}-${d.day}`}
                      type="button"
                      onClick={() => {
                        setSelectedDateKey(d.dateKey);
                        setSelectedDay(d.day);
                        setSelectedWeekDay(idx);
                        setSelectedMomentumDay(d.short);
                        setTimelineDay(d.key);
                        setSelectedBlockId(null);
                        showToast(`Showing ${d.label}, ${d.monthShort} ${d.day} records`);
                      }}
                      className={`flex-1 min-w-[96px] flex items-center justify-between gap-1 px-gutter-sm py-gutter-xs rounded-md transition-all duration-state-change ${
                        isSel
                          ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                          : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      <div className="flex flex-col items-start leading-tight min-w-0">
                        <span className={`font-label text-label-sm ${isSel ? 'opacity-90' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}`} data-design-text-token="label-sm">{d.label}</span>
                        <span className="font-headline text-title-sm tabular-nums" data-design-text-token="title-sm">{d.day}</span>
                      </div>
                      <svg width="20" height="20" viewBox="0 0 24 24" className="-rotate-90 shrink-0 hidden xl:block" aria-hidden="true">
                        <circle
                          cx="12"
                          cy="12"
                          r={miniR}
                          fill="none"
                          strokeWidth="2.5"
                          className={isSel ? 'stroke-light-on-primary/30 dark:stroke-dark-on-primary/30' : 'stroke-light-surface-container-high dark:stroke-dark-surface-container-highest'}
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r={miniR}
                          fill="none"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray={miniC}
                          strokeDashoffset={miniOffset}
                          className={isSel ? 'stroke-light-on-primary dark:stroke-dark-on-primary' : 'stroke-light-primary dark:stroke-dark-primary'}
                        />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>
              );
            })()}
          </section>
            );
          })()}

          {/* VIBRANT DYNAMIC METRIC CARDS */}
          <section aria-label="Daily metric cards" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {/* 1. Water / Hydration — Interactive Glass */}
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              role="button"
              tabIndex={0}
              aria-label={isViewingToday ? `Water ${displayWaterGlasses} of ${waterGoal} glasses. Click to add one glass.` : `Water on ${viewedDateLabel}: ${displayWaterGlasses} of ${waterGoal} glasses.`}
              onClick={() => {
                if (!isViewingToday) {
                  setSelectedDateKey(todayDateKey);
                  setSelectedDay(todayDayNum);
                  setSelectedWeekDay((now.getDay() + 6) % 7);
                  setSelectedMomentumDay(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getDay()]);
                  setTimelineDay('Today');
                  showToast(`Viewing Today (${todayShortLabel})`);
                  return;
                }
                handleAddWater();
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isViewingToday) handleAddWater();
                }
              }}
              className="relative overflow-hidden h-full p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary cursor-pointer select-none anim-enter"
            >
              <div className="flex flex-col justify-between h-full gap-gutter-sm min-w-0">
                <div className="flex items-center gap-gutter-xs">
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary" data-design-text-token="label-md">
                    <span className="material-symbols-outlined text-[16px]">water_drop</span>
                    Water
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums leading-none" data-design-text-token="headline-lg">
                    {displayWaterGlasses}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="body-md">
                    of {waterGoal}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">
                    {!isViewingToday ? viewedDateLabel : (displayWaterGlasses >= waterGoal ? 'Goal reached' : 'Tap to add')}
                  </span>
                  {isViewingToday && waterGlasses > 0 && (
                    <button
                      type="button"
                      aria-label="Reset water glasses"
                      onClick={e => {
                        e.stopPropagation();
                        setWaterGlasses(0);
                        showToast('Reset water counter');
                      }}
                      className="w-5 h-5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant inline-flex items-center justify-center hover:text-light-primary dark:hover:text-dark-primary"
                    >
                      <span className="material-symbols-outlined text-[12px]">restart_alt</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Water Glass SVG with tick marks & ice cubes */}
              <div className="shrink-0 flex items-center justify-center">
                <svg width="64" height="84" viewBox="0 0 68 88" aria-hidden="true">
                  <defs>
                    <clipPath id="waterGlassClip">
                      <polygon points="10,12 58,12 50,80 18,80" />
                    </clipPath>
                  </defs>
                  {/* Glass interior */}
                  <polygon points="10,12 58,12 50,80 18,80" className="fill-light-surface-container-low dark:fill-dark-surface-container" />

                  {/* Dynamic water fill + ice cubes clipped to glass */}
                  <g clipPath="url(#waterGlassClip)">
                    {(() => {
                      const fillH = Math.max(0, Math.min(64, Math.round((displayWaterPercent / 100) * 64)));
                      const waterY = 80 - fillH;
                      return (
                        <>
                          <rect
                            x="8"
                            y={waterY}
                            width="52"
                            height={fillH + 4}
                            className="fill-light-primary/75 dark:fill-dark-primary/75 transition-all duration-progress-fill"
                          />
                          <ellipse
                            cx="34"
                            cy={waterY}
                            rx="22"
                            ry="3"
                            className="fill-light-primary-container/60 dark:fill-dark-primary/90 transition-all duration-progress-fill"
                          />
                          {waterGlasses > 0 && (
                            <g className="transition-all duration-progress-fill" style={{ transform: `translateY(${Math.max(0, waterY - 6)}px)` }}>
                              <rect x="19" y="0" width="8" height="7" rx="1.8" transform="rotate(-10 23 3)" className="fill-light-surface-container-lowest/75 dark:fill-dark-on-surface/40 stroke-light-surface-container-lowest dark:stroke-dark-on-surface/60" strokeWidth="0.8" />
                              <rect x="30" y="-1" width="8" height="7" rx="1.8" transform="rotate(8 34 2)" className="fill-light-surface-container-lowest/75 dark:fill-dark-on-surface/40 stroke-light-surface-container-lowest dark:stroke-dark-on-surface/60" strokeWidth="0.8" />
                              <rect x="40" y="1" width="7" height="6.5" rx="1.8" transform="rotate(-6 43 4)" className="fill-light-surface-container-lowest/70 dark:fill-dark-on-surface/35 stroke-light-surface-container-lowest dark:stroke-dark-on-surface/55" strokeWidth="0.8" />
                            </g>
                          )}
                        </>
                      );
                    })()}
                  </g>

                  {/* Glass outline & rim */}
                  <polygon points="10,12 58,12 50,80 18,80" fill="none" strokeWidth="1.8" strokeLinejoin="round" className="stroke-light-outline dark:stroke-dark-outline" />
                  <ellipse cx="34" cy="12" rx="24" ry="3.2" fill="none" strokeWidth="1.4" className="stroke-light-outline-variant dark:stroke-dark-outline-variant" />

                  {/* Graduation tick marks on right wall */}
                  {[22, 30, 38, 46, 54, 62, 70].map((ty, idx) => (
                    <line key={idx} x1="45" y1={ty} x2="51" y2={ty - 1} strokeWidth="1.2" strokeLinecap="round" className="stroke-light-on-surface-variant/50 dark:stroke-dark-on-surface-variant/60" />
                  ))}
                </svg>
              </div>
            </article>

            {/* 2. Habits & Fitness */}
            <article
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              role="button"
              tabIndex={0}
              onClick={() => setActiveNav('habits')}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveNav('habits');
                }
              }}
              className="h-full p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-sm transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary cursor-pointer anim-enter"
            >
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-success dark:text-dark-success" data-design-text-token="label-md">
                  <span className="material-symbols-outlined text-[18px]">directions_run</span>
                  Habits
                </span>
                <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container tabular-nums" data-design-text-token="label-sm">{streakDays}d</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="headline-md">{completedHabits} / {habits.length}</span>
                <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-light-success dark:bg-dark-success transition-all duration-progress-fill" style={{ width: `${Math.round((completedHabits / Math.max(habits.length, 1)) * 100)}%` }}></div>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">{habits.length ? `${completedHabits} completed today` : 'No habits yet'}</span>
              </div>
            </article>

            {/* 3. Reading Progress */}
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              role="button"
              tabIndex={0}
              onClick={() => setActiveNav('reading')}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveNav('reading');
                }
              }}
              className="h-full p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-sm transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary cursor-pointer anim-enter"
            >
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary dark:text-dark-secondary" data-design-text-token="label-md">
                  <span className="material-symbols-outlined text-[18px]">menu_book</span>
                  Reading
                </span>
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    handleLogPages();
                  }}
                  className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm transition-transform duration-state-change hover:scale-105 active:scale-95"
                >
                  <span data-design-text-token="label-sm">+10p</span>
                </button>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="headline-md">{readingPercent}%</span>
                <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                  <div className="h-full rounded-full bg-light-secondary dark:bg-dark-secondary transition-all duration-progress-fill" style={{ width: `${readingPercent}%` }}></div>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate" data-design-text-token="body-sm">
                  {activeBook ? `${activeBook.title} • p. ${displayPagesRead}/${displayTotalPages}` : 'No book yet'}
                </span>
              </div>
            </article>

            {/* 4. Pinned Project */}
            {(() => {
              const dashProj = projects.find(p => p.id === pinnedProjectId) || projects[0];
              const dashProjDone = dashProj ? dashProj.tasks.filter(t => t.done).length : 0;
              const dashProjTotal = dashProj ? dashProj.tasks.length : 0;
              const dashProjLogs = dashProj ? dashProj.workLog.length : 0;
              return (
                <article
                  data-component-id="card-elevated"
                  data-component-type="card"
                  data-component-variant="elevated"
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (dashProj) setActiveProjectId(dashProj.id);
                    setActiveNav('projects');
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (dashProj) setActiveProjectId(dashProj.id);
                      setActiveNav('projects');
                    }
                  }}
                  className="h-full p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-gutter-sm transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary cursor-pointer anim-enter"
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-tertiary dark:text-dark-tertiary" data-design-text-token="label-md">
                      <span className="material-symbols-outlined text-[18px]">folder_open</span>
                      Project
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary" data-design-text-token="label-sm">
                      <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>push_pin</span>
                      Pinned
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-lg">{dashProj ? dashProj.name : 'No project yet'}</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="body-sm">{dashProjDone}/{dashProjTotal} tasks • {dashProjLogs} logs</span>
                  </div>
                </article>
              );
            })()}
          </section>

          {/* 2-COLUMN WORKSPACE: YOUR DAY + TODAY'S PRIORITIES | STUDY PROGRESS + REFLECTION + HABITS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left Column: Your Day + Adaptive Today's Priorities */}
            <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:gap-gutter-lg">
          <section className="order-1 lg:order-none p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md anim-enter">
            {(() => {
              const dayBlocks = timeline.filter(b => (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay));
              const doneBlocksCount = dayBlocks.filter(b => b.done).length;
              const activeBlock = selectedBlockId ? dayBlocks.find(b => b.id === selectedBlockId) : null;
              const activeStudyTopic = activeBlock && activeBlock.studyTopicId
                ? studyTopics.find(st => st.id === activeBlock.studyTopicId)
                : null;
              const activeStudyKey = selectedDateKey || todayDateKey;
              const activeStudyLog = activeStudyTopic
                ? (activeStudyTopic.logs || []).find(l => l.date === activeStudyKey)
                : null;
              const activeStudyScore = activeStudyLog ? Number(activeStudyLog.points) : 0;

              return (
                <>
                  <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">
                        Your day
                      </h2>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="body-sm">
                        {dayBlocks.length === 0
                          ? "No items yet • add from Today's priorities, Study Progress, or Tasks"
                          : `${doneBlocksCount}/${dayBlocks.length} completed • drag to arrange • click an item to confirm`}
                      </span>
                    </div>
                  </header>

                  <div
                    onDragOver={e => e.preventDefault()}
                    className="flex flex-wrap gap-gutter-sm min-h-[72px] p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 items-center content-start"
                  >
                    {dayBlocks.length === 0 ? (
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant px-gutter-xs" data-design-text-token="body-sm">
                        Your day box is empty. Items you add will appear here as draggable tags.
                      </span>
                    ) : (
                      dayBlocks.map(block => {
                        const isSelected = selectedBlockId === block.id;
                        const isDragOver = dragOverBlockId === block.id && draggedBlockId && draggedBlockId !== block.id;
                        const isStudy = Boolean(block.studyTopicId);
                        const linkedTopic = isStudy ? studyTopics.find(st => st.id === block.studyTopicId) : null;
                        const topicLog = linkedTopic ? (linkedTopic.logs || []).find(l => l.date === activeStudyKey) : null;

                        return (
                          <button
                            key={block.id}
                            type="button"
                            draggable
                            onDragStart={e => {
                              setDraggedBlockId(block.id);
                              try {
                                e.dataTransfer.effectAllowed = 'move';
                                e.dataTransfer.setData('text/plain', block.id);
                              } catch (_) {}
                            }}
                            onDragOver={e => {
                              e.preventDefault();
                              if (draggedBlockId && draggedBlockId !== block.id) {
                                setDragOverBlockId(block.id);
                              }
                            }}
                            onDragLeave={() => {
                              setDragOverBlockId(prev => (prev === block.id ? null : prev));
                            }}
                            onDrop={e => {
                              e.preventDefault();
                              if (draggedBlockId && draggedBlockId !== block.id) {
                                reorderTimelineBlock(draggedBlockId, block.id);
                              }
                              setDraggedBlockId(null);
                              setDragOverBlockId(null);
                            }}
                            onDragEnd={() => {
                              setDraggedBlockId(null);
                              setDragOverBlockId(null);
                            }}
                            onClick={() => setSelectedBlockId(prev => (prev === block.id ? null : block.id))}
                            className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full transition-all duration-state-change hover:-translate-y-0.5 text-left cursor-grab active:cursor-grabbing ${
                              block.done
                                ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container opacity-90'
                                : getToneClasses(block.tone)
                            } ${
                              isSelected ? 'ring-2 ring-light-on-surface dark:ring-dark-on-surface shadow-md' : ''
                            } ${
                              isDragOver ? 'ring-2 ring-dashed ring-light-primary dark:ring-dark-primary scale-105' : ''
                            }`}
                          >
                            <span className="material-symbols-outlined text-[15px] shrink-0">
                              {block.done ? 'check_circle' : isStudy ? 'school' : 'drag_indicator'}
                            </span>
                            <span
                              className={`font-label text-label-md ${block.done ? 'line-through' : ''}`}
                              data-design-text-token="label-md"
                            >
                              {block.title}
                            </span>
                            {topicLog && (
                              <span className="px-1.5 py-0.5 rounded-full bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-lowest/50 text-[11px] font-label tabular-nums leading-none">
                                {topicLog.points}/10
                              </span>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Inline Confirmation & Study Rating Controls for Selected Tag */}
                  {activeBlock && (
                    <div className="flex flex-col gap-gutter-sm p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant anim-enter">
                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-xs min-w-0">
                          <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0">
                            {activeStudyTopic ? 'school' : activeBlock.done ? 'check_circle' : 'task_alt'}
                          </span>
                          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="label-md">
                            {activeBlock.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedBlockId(null)}
                          aria-label="Close"
                          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">close</span>
                        </button>
                      </div>

                      {activeStudyTopic && (
                        <div className="flex flex-col gap-gutter-xs p-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/70">
                          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                            How much did you study? Give points (1–10):
                          </span>
                          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1" role="group" aria-label={`Rate study session for ${activeStudyTopic.name}`}>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(pt => {
                              const active = activeStudyScore === pt;
                              return (
                                <button
                                  key={pt}
                                  type="button"
                                  onClick={() => logStudyPoints(activeStudyTopic.id, pt, activeStudyKey)}
                                  className={`h-8 rounded-md text-[12px] font-label tabular-nums transition-all cursor-pointer ${
                                    active
                                      ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm ring-1 ring-light-primary/40'
                                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                                  }`}
                                >
                                  {pt}
                                </button>
                              );
                            })}
                          </div>
                          <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {activeStudyLog ? `Logged ${activeStudyScore}/10 • tap the same number again to clear.` : 'Pick 1 (a little) to 10 (deep session).'}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => toggleTimelineBlockDone(activeBlock.id)}
                          className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full font-label text-label-sm transition-all cursor-pointer ${
                            activeBlock.done
                              ? 'bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-low dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-variant'
                              : 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container hover:opacity-90'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            {activeBlock.done ? 'undo' : 'check_circle'}
                          </span>
                          <span data-design-text-token="label-sm">
                            {activeBlock.done ? 'Mark incomplete' : 'Confirm complete'}
                          </span>
                        </button>

                        <button
                          type="button"
                          aria-label={`Delete ${activeBlock.title}`}
                          onClick={() => {
                            setTimeline(prev => prev.filter(b => b.id !== activeBlock.id));
                            setSelectedBlockId(null);
                            showToast(`Removed "${activeBlock.title}" from Your day`);
                          }}
                          className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-full bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container font-label text-label-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[15px]">delete</span>
                          <span data-design-text-token="label-sm">Remove</span>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </section>

            {/* Adaptive Today's Priorities */}
            <div className="order-3 lg:order-none flex flex-col gap-gutter-lg">
              {(() => {
                const todayTasks = tasks.filter(t => !t.carryoverFrom && t.tag !== 'Open Source');
                const stillOpenTasks = tasks.filter(t => Boolean(t.carryoverFrom) && t.tag !== 'Open Source');
                const doneTasks = todayTasks.filter(t => t.done);
                const pendingTasks = todayTasks.filter(t => !t.done);
                const totalToday = todayTasks.length;

                const activeCap =
                  priorityEnergy === 'Low'
                    ? Math.max(2, Math.ceil(totalToday * 0.35))
                    : priorityEnergy === 'Medium'
                      ? Math.max(3, Math.ceil(totalToday * 0.65))
                      : pendingTasks.length;

                const visiblePending = pendingTasks.slice(0, activeCap);
                const deferredPending = pendingTasks.slice(activeCap);
                const visibleToday = hideCompletedPriorities ? [...visiblePending] : [...doneTasks, ...visiblePending];
                const plannedCount = doneTasks.length + visiblePending.length;
                const todayPct = Math.round((doneTasks.length / Math.max(plannedCount, 1)) * 100);

                function handleAddPriorityTask() {
                  const rawTitle = priorityInput.trim();
                  if (!rawTitle) return;

                  let cleanTitle = rawTitle;
                  let finalTime = priorityTimeInput.trim();
                  if (!finalTime) {
                    const parsed = parseTimeFromText(rawTitle);
                    cleanTitle = parsed.title;
                    finalTime = parsed.time;
                  }

                  const newId = Date.now();
                  setTasks(prev => [
                    {
                      id: newId,
                      title: cleanTitle,
                      tag: 'Priority',
                      time: finalTime,
                      duration: '',
                      priority: priorityEnergy,
                      status: 'todo',
                      done: false,
                    },
                    ...prev,
                  ]);
                  setTimeline(prev => [
                    ...prev,
                    {
                      id: `b-${newId}`,
                      taskId: newId,
                      day: timelineDay,
                      dateKey: selectedDateKey,
                      title: cleanTitle,
                      start: finalTime,
                      duration: '45m',
                      tone: 'primary',
                      done: false,
                    },
                  ]);
                  setPriorityInput('');
                  setPriorityTimeInput('');
                  showToast(finalTime ? `Added "${cleanTitle}" (${finalTime}) to Priorities & Your day` : `Added "${cleanTitle}" to Priorities & Your day`);
                }

                return (
                  <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md anim-enter">
                    <header className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">Today's priorities</h2>
                        <div className="flex flex-wrap items-center gap-gutter-xs">
                          <button
                            type="button"
                            onClick={() => setHideCompletedPriorities(prev => !prev)}
                            className={`inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full font-label text-label-sm border transition-all cursor-pointer ${
                              hideCompletedPriorities
                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                                : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              {hideCompletedPriorities ? 'visibility' : 'visibility_off'}
                            </span>
                            <span data-design-text-token="label-sm">
                              {hideCompletedPriorities
                                ? `Completed (${doneTasks.length})`
                                : 'Completed'}
                            </span>
                          </button>
                          <div className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                            <span className="font-label text-label-sm tabular-nums" data-design-text-token="label-sm">{plannedCount} planned</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Energy today</span>
                        <div
                          role="group"
                          aria-label="Energy today"
                          className="inline-flex items-center p-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
                        >
                          {['Low', 'Medium', 'High'].map(level => {
                            const isActive = priorityEnergy === level;
                            return (
                              <button
                                key={level}
                                type="button"
                                onClick={() => {
                                  setPriorityEnergy(level);
                                  showToast(`${level} energy mode — showing ${level === 'Low' ? 'essentials' : level === 'Medium' ? 'balanced load' : 'all tasks'}`);
                                }}
                                className={`px-gutter-md py-1 rounded-full font-label text-label-sm transition-all duration-state-change ${
                                  isActive
                                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                                }`}
                              >
                                <span data-design-text-token="label-sm">{level}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                        <div
                          className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-progress-fill"
                          style={{ width: `${todayPct}%` }}
                        ></div>
                      </div>
                    </header>

                    {/* Quick-add task bar with optional time */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant focus-within:border-light-primary dark:focus-within:border-dark-primary transition-colors">
                      <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">add</span>
                      <input
                        type="text"
                        value={priorityInput}
                        onChange={e => setPriorityInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddPriorityTask();
                          }
                        }}
                        placeholder='Add a task. Try "Call mom 5pm"'
                        className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant py-1"
                      />
                      <input
                        type="text"
                        value={priorityTimeInput}
                        onChange={e => setPriorityTimeInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddPriorityTask();
                          }
                        }}
                        aria-label="Optional time"
                        placeholder="Time (opt)"
                        className="w-24 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant/70 rounded-md px-2 py-1 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={handleAddPriorityTask}
                        aria-label="Add priority task"
                        className="w-8 h-8 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">keyboard_return</span>
                      </button>
                    </div>

                    {/* Active Today List (Completed + Energy-capped Pending) */}
                    <div className="flex flex-col divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
                      {visibleToday.map(task => {
                        const linkedTopic = task.studyTopicId ? studyTopics.find(st => st.id === task.studyTopicId) : null;
                        const todayTopicLog = linkedTopic ? (linkedTopic.logs || []).find(l => l.date === todayDateKey) : null;
                        const todayTopicScore = todayTopicLog ? Number(todayTopicLog.points) : 0;
                        const isPriorityPickerOpen = linkedTopic && openPriorityStudyId === linkedTopic.id;

                        return (
                        <div
                          key={task.id}
                          className="group flex flex-col gap-gutter-xs py-gutter-sm transition-all duration-state-change"
                        >
                          <div className="flex items-center justify-between gap-gutter-sm">
                          <label
                            data-component-id="checkbox-standard"
                            data-component-type="checkbox"
                            data-component-variant="standard"
                            className="flex items-center gap-gutter-sm min-w-0 flex-1 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={task.done}
                              onChange={() => {
                                toggleTask(task.id);
                                if (!task.done && deferredPending.length > 0) {
                                  showToast(`Completed! Next pending task moved up.`);
                                }
                              }}
                              className="w-5 h-5 rounded-full border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary focus:ring-light-primary bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shrink-0"
                            />
                            <span
                              className={`font-body text-body-md transition-colors duration-state-change truncate ${
                                task.done
                                  ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                                  : 'text-light-on-surface dark:text-dark-on-surface'
                              }`}
                              data-design-text-token="body-md"
                            >
                              {task.title}
                            </span>
                            {(task.repeatDaily || task.repeatMode === 'custom') && (
                              <span
                                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container font-label text-[10px] shrink-0"
                                title={task.repeatMode === 'custom' ? 'Repeats on custom days' : 'Repeats daily'}
                              >
                                <span className="material-symbols-outlined text-[11px]">repeat</span>
                                {task.repeatMode === 'custom' ? 'Custom' : 'Daily'}
                              </span>
                            )}
                          </label>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {linkedTopic && (
                              <button
                                type="button"
                                onClick={() => setOpenPriorityStudyId(prev => (prev === linkedTopic.id ? null : linkedTopic.id))}
                                className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums transition-all ${
                                  todayTopicLog
                                    ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                                    : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90'
                                }`}
                              >
                                <span>{todayTopicLog ? `${todayTopicScore}/10` : '+1'}</span>
                              </button>
                            )}
                            {task.time && (
                              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0" data-design-text-token="label-sm">
                                {task.time}
                              </span>
                            )}
                            <button
                              type="button"
                              aria-label={`Delete ${task.title}`}
                              title="Remove task"
                              onClick={() => deleteTask(task.id)}
                              className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/40 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[15px]">delete</span>
                            </button>
                          </div>
                          </div>

                          {/* Study-only inline 1–10 points picker inside Today's priorities */}
                          {isPriorityPickerOpen && (
                            <div className="ml-7 p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs anim-enter">
                              <div className="flex items-center justify-between gap-gutter-xs">
                                <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                                  How much did you study today?
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setOpenPriorityStudyId(null)}
                                  className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
                                >
                                  Done
                                </button>
                              </div>
                              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1" role="group" aria-label={`Rate study session for ${linkedTopic.name}`}>
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(pt => {
                                  const active = todayTopicScore === pt;
                                  return (
                                    <button
                                      key={pt}
                                      type="button"
                                      onClick={() => logStudyPoints(linkedTopic.id, pt)}
                                      title={active ? 'Tap again to remove feedback' : `Log ${pt}/10`}
                                      className={`h-8 rounded-md text-[12px] font-label tabular-nums transition-all ${
                                        active
                                          ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm ring-1 ring-light-primary/40'
                                          : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                                      }`}
                                    >
                                      {pt}
                                    </button>
                                  );
                                })}
                              </div>
                              <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {todayTopicLog ? 'Tap the selected number again to remove today’s feedback.' : 'Pick 1 (a little) to 10 (deep session).'}
                              </span>
                            </div>
                          )}
                        </div>
                        );
                      })}
                    </div>

                    {/* Deferred Pending Tasks Toggle */}
                    {deferredPending.length > 0 && (
                      <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <button
                            type="button"
                            onClick={() => setShowDeferredTasks(prev => !prev)}
                            className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                          >
                            <span data-design-text-token="body-sm">
                              The rest can wait for a better day • {showDeferredTasks ? 'hide' : `show (${deferredPending.length})`}
                            </span>
                          </button>
                        </div>

                        {showDeferredTasks && (
                          <div className="flex flex-col divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 pl-gutter-sm border-l-2 border-light-outline-variant dark:border-dark-outline-variant mt-gutter-xs anim-enter">
                            {deferredPending.map(task => (
                              <div key={task.id} className="flex items-center justify-between gap-gutter-sm py-1.5">
                                <label className="flex items-center gap-gutter-sm min-w-0 flex-1 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={task.done}
                                    onChange={() => toggleTask(task.id)}
                                    className="w-4 h-4 rounded-full border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary focus:ring-light-primary bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shrink-0"
                                  />
                                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">
                                    {task.title}
                                  </span>
                                </label>
                                {task.time && (
                                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0" data-design-text-token="label-sm">
                                    {task.time}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Still Open Carryover Section */}
                    {stillOpenTasks.length > 0 && (
                      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                        <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-sm">Still open</span>
                        <div className="flex flex-col divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40">
                          {stillOpenTasks.map(task => (
                            <div key={task.id} className="flex items-center justify-between gap-gutter-sm py-gutter-xs">
                              <label className="flex items-center gap-gutter-sm min-w-0 flex-1 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={task.done}
                                  onChange={() => toggleTask(task.id)}
                                  className="w-5 h-5 rounded-full border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary focus:ring-light-primary bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shrink-0"
                                />
                                <span
                                  className={`font-body text-body-md ${
                                    task.done
                                      ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                                      : 'text-light-on-surface dark:text-dark-on-surface'
                                  }`}
                                  data-design-text-token="body-md"
                                >
                                  {task.title}
                                </span>
                              </label>
                              <div className="flex items-center gap-gutter-xs shrink-0">
                                {task.time && (
                                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                                    {task.time}
                                  </span>
                                )}
                                <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">
                                  {task.carryoverFrom}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                );
              })()}
            </div>

            {/* Standalone Study Summary Widget below Today's priorities */}
            <div className="order-4 lg:order-none">
              {renderStudySummaryWidget()}
            </div>

            {/* Daily reflection (fills bottom space in tablet landscape) */}
            <section className="order-5 lg:order-none p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md anim-enter">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col">
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Daily reflection</h2>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Check in &amp; save to Journal</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveNav('journal')}
                    className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary hover:opacity-90 cursor-pointer shrink-0"
                  >
                    <span data-design-text-token="label-sm">Open journal</span>
                  </button>
                </header>

                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {MOOD_OPTIONS.map(mood => {
                    const isMood = selectedMood === mood;
                    return (
                      <button
                        key={mood}
                        type="button"
                        onClick={() => setSelectedMood(mood)}
                        className={`px-gutter-sm py-1 rounded-full font-label text-label-sm transition-all duration-state-change cursor-pointer ${
                          isMood
                            ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                            : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-primary dark:hover:border-dark-primary'
                        }`}
                      >
                        <span data-design-text-token="label-sm">{mood}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant focus-within:border-light-primary dark:focus-within:border-dark-primary">
                  <input
                    type="text"
                    value={quickJournalInput}
                    onChange={e => setQuickJournalInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const trimmed = quickJournalInput.trim();
                        if (!trimmed) return;
                        setJournalEntries(prev => [{ id: `j-${Date.now()}`, dateKey: todayDateKey, date: `Today • ${timeString.slice(0, 5)}`, dayLabel: now.toLocaleDateString('en-US', { weekday: 'long' }), mood: selectedMood, stickers: selectedStickers.length ? [...selectedStickers] : ['✨'], title: '', text: trimmed }, ...prev]);
                        setQuickJournalInput('');
                        showToast('Saved reflection to Journal');
                      }
                    }}
                    placeholder="One thought from today..."
                    className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant py-1"
                  />
                  <button
                    type="button"
                    aria-label="Save reflection"
                    onClick={() => {
                      const trimmed = quickJournalInput.trim();
                      if (!trimmed) return;
                      setJournalEntries(prev => [{ id: `j-${Date.now()}`, dateKey: todayDateKey, date: `Today • ${timeString.slice(0, 5)}`, dayLabel: now.toLocaleDateString('en-US', { weekday: 'long' }), mood: selectedMood, stickers: selectedStickers.length ? [...selectedStickers] : ['✨'], title: '', text: trimmed }, ...prev]);
                      setQuickJournalInput('');
                      showToast('Saved reflection to Journal');
                    }}
                    className="w-7 h-7 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]">arrow_upward</span>
                  </button>
                </div>

                {journalEntries[0] && (
                  <div className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{formatJournalDateLabel(journalEntries[0], todayDateKey)}</span>
                      <div className="flex items-center gap-1.5">
                        {journalEntries[0].stickers && journalEntries[0].stickers.length > 0 && (
                          <span className="text-body-sm leading-none" aria-hidden="true">{journalEntries[0].stickers.slice(0, 2).join(' ')}</span>
                        )}
                        <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">{journalEntries[0].mood}</span>
                      </div>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface line-clamp-2" data-design-text-token="body-sm">{journalEntries[0].text}</p>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Study Progress + Open Source */}
            <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:gap-gutter-lg">
              <div className="order-2 lg:order-none">
                {renderStudyProgressCard()}
              </div>
              <div className="order-6 lg:order-none flex flex-col gap-gutter-lg">

              {/* Open Source Tracker Summary */}
              {(() => {
                const pendingCount = openSourceApps.filter(a => a.status === 'pending').length;
                const checkedCount = openSourceApps.filter(a => a.status === 'checked').length;
                const installedCount = openSourceApps.filter(a => a.status === 'installed').length;
                const notUsefulCount = openSourceApps.filter(a => a.status === 'not_useful').length;
                const statusBadge = {
                  pending: { label: 'To check', cls: 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container' },
                  checked: { label: 'Checked', cls: 'bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary' },
                  installed: { label: 'Installed', cls: 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container' },
                  not_useful: { label: 'Not useful', cls: 'bg-light-surface-container-high text-light-on-surface-variant dark:bg-dark-surface-container-high dark:text-dark-on-surface-variant' },
                };
                return (
                  <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md anim-enter">
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <div className="flex flex-col">
                        <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Open Source</h2>
                        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">{openSourceApps.length} saved tools</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveNav('opensource')}
                        className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary hover:opacity-90 cursor-pointer shrink-0"
                      >
                        <span data-design-text-token="label-sm">Open</span>
                      </button>
                    </header>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                      <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                        <div className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{pendingCount}</div>
                        <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">To check</div>
                      </div>
                      <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                        <div className="font-headline text-title-md text-light-primary dark:text-dark-primary tabular-nums">{checkedCount}</div>
                        <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Checked</div>
                      </div>
                      <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                        <div className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{installedCount}</div>
                        <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Installed</div>
                      </div>
                      <div className="p-gutter-xs rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                        <div className="font-headline text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">{notUsefulCount}</div>
                        <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Not useful</div>
                      </div>
                    </div>

                    {openSourceApps.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => setActiveNav('opensource')}
                        className="w-full py-gutter-sm px-gutter-md rounded-md border border-dashed border-light-outline-variant dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors cursor-pointer"
                      >
                        Add your first open-source tool →
                      </button>
                    ) : (
                      <div className="flex flex-col divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
                        {openSourceApps.slice(0, 3).map(app => {
                          const badge = statusBadge[app.status] || statusBadge.checked;
                          return (
                            <div key={app.id} className="py-gutter-xs flex items-center justify-between gap-gutter-sm">
                              <div className="min-w-0 flex flex-col">
                                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">{app.name}</span>
                                {app.purpose && (
                                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">{app.purpose}</span>
                                )}
                              </div>
                              <span className={`font-label text-label-sm px-2 py-0.5 rounded-full shrink-0 ${badge.cls}`}>{badge.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })()}

              {/* Available AI Credits Summary */}
              {(() => {
                const available = aiCredits
                  .filter(c => Number(c.remainingPct) > 0)
                  .slice()
                  .sort((a, b) => {
                    if (a.isActive && !b.isActive) return -1;
                    if (!a.isActive && b.isActive) return 1;
                    return (Number(b.remainingPct) || 0) - (Number(a.remainingPct) || 0);
                  });
                const resetCount = available.filter(c => Boolean(c.justReset)).length;
                const activeCredit = aiCredits.find(c => Boolean(c.isActive)) || null;
                const modelCounts = available.reduce((acc, c) => {
                  const key = String(c.model || 'Other').trim() || 'Other';
                  acc[key] = (acc[key] || 0) + 1;
                  return acc;
                }, {});
                const modelEntries = Object.entries(modelCounts).sort((a, b) => b[1] - a[1]);

                return (
                  <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md anim-enter">
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary shrink-0">
                          <span className="material-symbols-outlined text-[18px]">bolt</span>
                        </span>
                        <div className="flex flex-col min-w-0">
                          <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-lg">
                            Available AI Models
                          </h2>
                          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate" data-design-text-token="body-sm">
                            {available.length === 0
                              ? 'No credits ready yet'
                              : `${available.length} ready${activeCredit ? ` • Using ${activeCredit.model}` : ''}${resetCount > 0 ? ` • ${resetCount} reset` : ''}`}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCreditTab('available');
                          setCreditModelFilter('All');
                          setActiveNav('credits');
                        }}
                        className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary hover:opacity-90 cursor-pointer shrink-0"
                      >
                        <span data-design-text-token="label-sm">Open</span>
                      </button>
                    </header>

                    {modelEntries.length > 0 && (
                      <div className="flex flex-wrap items-center gap-gutter-xs">
                        {modelEntries.map(([modelName, count]) => (
                          <button
                            key={modelName}
                            type="button"
                            onClick={() => {
                              setCreditTab('available');
                              setCreditModelFilter(modelName);
                              setActiveNav('credits');
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-primary dark:hover:border-dark-primary font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums transition-colors cursor-pointer"
                          >
                            {renderModelIcon(modelName, 20)}
                            <span>{modelName}</span>
                            <span className="text-light-primary dark:text-dark-primary font-semibold">{count}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {available.length === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setCreditTab('all');
                          setActiveNav('credits');
                        }}
                        className="w-full py-gutter-sm px-gutter-md rounded-md border border-dashed border-light-outline-variant dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors cursor-pointer"
                      >
                        Add your first AI credit account →
                      </button>
                    ) : (
                      <div className="flex flex-col divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
                        {available.slice(0, 4).map(item => {
                          const pct = Math.max(0, Math.min(100, Number(item.remainingPct) || 0));
                          const pillCls =
                            pct >= 60
                              ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                              : pct >= 25
                                ? 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container'
                                : 'bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container';
                          const barCls =
                            pct >= 60
                              ? 'bg-light-success dark:bg-dark-success'
                              : pct >= 25
                                ? 'bg-light-warning dark:bg-dark-warning'
                                : 'bg-light-error dark:bg-dark-error';

                          return (
                            <div key={item.id} className="py-gutter-xs flex flex-col gap-1.5">
                              <div className="flex items-center justify-between gap-gutter-sm">
                                <div className="min-w-0 flex items-center gap-1.5">
                                  {item.isActive && (
                                    <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary anim-pulse-dot shrink-0" title="Active right now" />
                                  )}
                                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                                    {item.email}
                                  </span>
                                  <span className="inline-flex items-center gap-1 font-label text-[11px] px-1.5 py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary shrink-0">
                                    {renderModelIcon(item.model, 18)}
                                    <span>{item.model}</span>
                                  </span>
                                  {item.isActive && (
                                    <span className="font-label text-[10px] px-1.5 py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shrink-0">
                                      Active
                                    </span>
                                  )}
                                  {item.justReset && (
                                    <span className="font-label text-[10px] px-1.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container shrink-0">
                                      Reset
                                    </span>
                                  )}
                                </div>
                                <span className={`font-label text-label-sm px-2 py-0.5 rounded-full tabular-nums shrink-0 ${pillCls}`}>
                                  {pct}%
                                </span>
                              </div>
                              <div className="w-full h-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                                <div className={`h-full rounded-full transition-all duration-progress-fill ${barCls}`} style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })()}
              </div>
            </div>
          </div>
            </>
          )}

          {/* CALENDAR VIEW */}
          {activeNav === 'calendar' && (
            <div className="flex flex-col gap-gutter-lg anim-enter">
              {/* Animated Calendar Hero Banner */}
              <header className="relative overflow-hidden rounded-xl bg-light-primary text-light-on-primary dark:bg-dark-surface-container-high dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25" viewBox="0 0 900 180" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0,145 Q240,100 480,140 T900,120 L900,180 L0,180 Z" className="fill-light-primary-container dark:fill-dark-primary-container" />
                  <g className="anim-drift">
                    <rect x="140" y="28" width="76" height="16" rx="8" className="fill-light-on-primary dark:fill-dark-on-surface opacity-40" />
                  </g>
                  <g className="anim-float">
                    <circle cx="720" cy="48" r="10" className="fill-light-secondary-container dark:fill-dark-secondary" />
                  </g>
                </svg>

                <div className="relative z-10 flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface" data-design-text-token="label-sm">{todayMonthLong.toUpperCase()} {todayYear}</span>
                    <span className="inline-flex items-center gap-1 font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest/20 dark:bg-dark-surface-container-lowest/50 tabular-nums" data-design-text-token="label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-light-success dark:bg-dark-success anim-pulse-dot"></span>
                      {calendarEvents.length} events • {Object.keys(dayMoods).length} moods logged
                    </span>
                  </div>
                  <h1 className="font-headline text-display-lg-mobile md:text-display-lg" data-design-text-token="display-lg">Calendar & Moods</h1>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDay(todayDayNum);
                      setSelectedDateKey(todayDateKey);
                      showToast(`Jumped to Today (${todayShortLabel})`);
                    }}
                    className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface font-label text-label-sm transition-transform hover:scale-105 active:scale-95"
                  >
                    <span data-design-text-token="label-sm">Today ({todayShortLabel})</span>
                  </button>
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface shadow-sm">
                    {['month', 'week', 'day'].map(mode => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setCalendarView(mode)}
                        className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md capitalize transition-all duration-state-change ${
                          calendarView === mode
                            ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                        }`}
                      >
                        <span data-design-text-token="label-md">{mode}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <section className="lg:col-span-8 p-3 sm:p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm sm:gap-gutter-md">
                  {calendarView === 'month' && (
                    <>
                      <div className="grid grid-cols-7 gap-1 sm:gap-gutter-xs text-center">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                          <span key={d} className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant py-gutter-xs" data-design-text-token="label-sm">{d}</span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1 sm:gap-gutter-xs">
                        {Array.from({ length: currentMonthStartOffset }, (_, i) => (
                          <div key={`pad-${i}`} className="h-[76px] sm:h-24 rounded-md bg-light-surface-container-low/50 dark:bg-dark-surface-container/30"></div>
                        ))}
                        {Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1).map(day => {
                          const dayEvents = calendarEvents.filter(e => e.day === day);
                          const isSelected = selectedDay === day;
                          const isToday = day === todayDayNum;
                          const cellDateKey = getDateKey(new Date(todayYear, todayMonth, day));
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => {
                                setSelectedDay(day);
                                setSelectedDateKey(cellDateKey);
                              }}
                              className={`h-[76px] sm:h-24 p-1 sm:p-gutter-xs rounded-md border text-left flex flex-col justify-between overflow-hidden transition-all duration-state-change sm:hover:-translate-y-0.5 hover:shadow-sm ${
                                isSelected
                                  ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/60 dark:bg-dark-surface-variant/60 ring-1 ring-light-primary dark:ring-dark-primary'
                                  : 'border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-outline dark:hover:border-dark-outline'
                              }`}
                            >
                              <div className="flex flex-col items-center gap-0.5 sm:flex-row sm:items-center sm:justify-between w-full min-w-0">
                                <span className={`inline-flex items-center justify-center gap-1 font-label text-[12px] sm:text-label-sm tabular-nums leading-none px-1.5 py-0.5 rounded-full shrink-0 ${isToday ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary' : 'text-light-on-surface dark:text-dark-on-surface'}`} data-design-text-token="label-sm">
                                  {isToday && <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-light-on-primary dark:bg-dark-on-primary anim-pulse-dot"></span>}
                                  {day}
                                </span>
                                {dayMoods[day] && (
                                  <span className="text-[13px] sm:text-sm leading-none shrink-0">{dayMoods[day]}</span>
                                )}
                              </div>

                              {/* Mobile: crisp colored dots so events never clip to "S..." */}
                              <div className="flex sm:hidden flex-wrap items-center justify-center gap-1 w-full pb-0.5">
                                {dayEvents.slice(0, 4).map(ev => (
                                  <span
                                    key={ev.id}
                                    className={`w-2 h-2 rounded-full shrink-0 ${getToneDotClasses(ev.tone)}`}
                                    title={ev.title}
                                  />
                                ))}
                                {dayEvents.length > 4 && (
                                  <span className="text-[9px] font-label text-light-on-surface-variant dark:text-dark-on-surface-variant leading-none tabular-nums">
                                    +{dayEvents.length - 4}
                                  </span>
                                )}
                              </div>

                              {/* Tablet & Desktop: full truncated event pills */}
                              <div className="hidden sm:flex flex-col gap-0.5 w-full overflow-hidden">
                                {dayEvents.slice(0, 2).map(ev => (
                                  <span
                                    key={ev.id}
                                    className={`w-full truncate px-1.5 py-0.5 rounded-sm font-label text-label-sm leading-tight ${getToneClasses(ev.tone)}`}
                                    data-design-text-token="label-sm"
                                  >
                                    {ev.title}
                                  </span>
                                ))}
                                {dayEvents.length > 2 && (
                                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums px-1" data-design-text-token="label-sm">
                                    +{dayEvents.length - 2} more
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {calendarView === 'week' && (
                    <div className="flex flex-col gap-gutter-sm">
                      {currentWeekDates.map(dt => {
                        const day = dt.getDate();
                        const dtKey = getDateKey(dt);
                        const dayShort = dt.toLocaleDateString('en-US', { weekday: 'short' });
                        const dayEvents = calendarEvents.filter(e => e.day === day);
                        const rec = dtKey === todayDateKey
                          ? { waterGlasses, dailySteps, habitsCompleted: completedHabits, habitsTotal: habits.length, streakCheckedIn: streakCheckedInToday }
                          : dailyHistory[dtKey];
                        const hasRec = rec && (rec.waterGlasses > 0 || rec.dailySteps > 0 || rec.habitsCompleted > 0 || rec.streakCheckedIn);
                        return (
                          <button
                            key={dtKey}
                            type="button"
                            onClick={() => {
                              setSelectedDay(day);
                              setSelectedDateKey(dtKey);
                            }}
                            className={`flex items-center justify-between p-gutter-md rounded-md border text-left transition-all duration-state-change hover:-translate-y-0.5 ${
                              selectedDay === day
                                ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant/40 dark:bg-dark-surface-variant/40'
                                : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container'
                            }`}
                          >
                            <div className="flex items-center gap-gutter-md">
                              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface w-20 tabular-nums" data-design-text-token="title-md">{dayShort} {day}</span>
                              <span className="text-base">{dayMoods[day] || '·'}</span>
                              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                                {dayEvents.length > 0
                                  ? dayEvents.map(e => e.title).join(' • ')
                                  : hasRec
                                    ? `${rec.waterGlasses || 0} water • ${(rec.dailySteps || 0).toLocaleString()} steps • ${rec.habitsCompleted || 0}/${rec.habitsTotal || 0} habits`
                                    : 'Open focus day'}
                              </span>
                            </div>
                            <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                              {dayEvents.length} events
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {calendarView === 'day' && (
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
                        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">{todayMonthLong} {selectedDay}, {todayYear}</h2>
                        <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">Mood: {dayMoods[selectedDay] || 'Unset'}</span>
                      </div>
                      {timeline.map(block => (
                        <div key={block.id} className={`flex items-center justify-between p-gutter-md rounded-md ${getToneClasses(block.tone)}`}>
                          <span className="font-label text-label-md" data-design-text-token="label-md">{block.title}</span>
                          <span className="font-label text-label-sm tabular-nums" data-design-text-token="label-sm">{block.start} • {block.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="lg:col-span-4 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between">
                    <div className="flex items-center gap-gutter-xs">
                      <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">{todayMonthShort} {selectedDay}</h2>
                      {dayMoods[selectedDay] && <span className="text-lg">{dayMoods[selectedDay]}</span>}
                    </div>
                    <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                      {calendarEvents.filter(e => e.day === selectedDay).length} events
                    </span>
                  </header>

                  {/* Interactive Mood Stamp Picker */}
                  <div className="flex flex-col gap-gutter-xs p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Stamp mood for {todayMonthShort} {selectedDay}</span>
                    <div className="flex items-center justify-between gap-1">
                      {['🎯', '🌿', '🔥', '✨', '☕', '😊'].map(emoji => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => {
                            setDayMoods(prev => ({ ...prev, [selectedDay]: emoji }));
                            showToast(`Stamped ${emoji} on ${todayMonthShort} ${selectedDay}`);
                          }}
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-base transition-transform hover:scale-110 active:scale-95 ${
                            dayMoods[selectedDay] === emoji
                              ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                              : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low'
                          }`}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Saved Daily Record Summary for Selected Day */}
                  {(() => {
                    const selKey = getDateKey(new Date(todayYear, todayMonth, selectedDay));
                    const rec = selKey === todayDateKey
                      ? { waterGlasses, dailySteps, habitsCompleted: completedHabits, habitsTotal: habits.length, streakCheckedIn: streakCheckedInToday }
                      : dailyHistory[selKey];
                    if (!rec) return null;
                    return (
                      <div className="grid grid-cols-3 gap-1.5 p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 text-center">
                        <div className="flex flex-col">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Water</span>
                          <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">{rec.waterGlasses || 0}/{waterGoal}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Steps</span>
                          <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">{(rec.dailySteps || 0).toLocaleString()}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Habits</span>
                          <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">{rec.habitsCompleted || 0}/{rec.habitsTotal || 0}</span>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="flex flex-col gap-gutter-sm">
                    {calendarEvents.filter(e => e.day === selectedDay).length === 0 ? (
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant py-gutter-sm" data-design-text-token="body-md">
                        Open day — add an event below to schedule {todayMonthShort} {selectedDay}.
                      </p>
                    ) : (
                      calendarEvents.filter(e => e.day === selectedDay).map(ev => (
                        <div key={ev.id} className={`p-gutter-sm rounded-md flex items-center justify-between gap-gutter-sm transition-transform hover:-translate-y-0.5 ${getToneClasses(ev.tone)}`}>
                          <div className="flex flex-col min-w-0">
                            <span className="font-label text-label-md truncate" data-design-text-token="label-md">{ev.title}</span>
                            <span className="font-label text-label-sm tabular-nums" data-design-text-token="label-sm">{ev.time}</span>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${ev.title}`}
                            onClick={() => {
                              setCalendarEvents(prev => prev.filter(item => item.id !== ev.id));
                              showToast(`Removed "${ev.title}"`);
                            }}
                            className="w-6 h-6 rounded-full bg-light-surface-container-lowest/20 hover:bg-light-surface-container-lowest/35 flex items-center justify-center shrink-0"
                          >
                            <span className="material-symbols-outlined text-[14px]">close</span>
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <div className="flex flex-wrap items-center gap-2.5 py-1">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mr-1" data-design-text-token="label-sm">Color:</span>
                      {[
                        { id: 'sky', label: 'Blue', cls: 'bg-[#0284C7] dark:bg-[#7DD3FC]' },
                        { id: 'indigo', label: 'Indigo', cls: 'bg-[#4F46E5] dark:bg-[#A5B4FC]' },
                        { id: 'emerald', label: 'Emerald', cls: 'bg-[#059669] dark:bg-[#6EE7B7]' },
                        { id: 'amber', label: 'Amber', cls: 'bg-[#D97706] dark:bg-[#FCD34D]' },
                        { id: 'rose', label: 'Rose', cls: 'bg-[#E11D48] dark:bg-[#FDA4AF]' },
                        { id: 'primary', label: 'Theme', cls: 'bg-light-primary dark:bg-dark-primary' },
                      ].map(t => (
                        <button
                          key={t.id}
                          type="button"
                          title={t.label}
                          aria-label={`Select ${t.label} color`}
                          onClick={() => setNewEventTone(t.id)}
                          className={`w-6 h-6 rounded-full ${t.cls} transition-transform cursor-pointer ${newEventTone === t.id ? 'ring-2 ring-offset-2 ring-light-on-surface dark:ring-dark-on-surface dark:ring-offset-dark-surface-container-low scale-110' : 'hover:scale-105'}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-gutter-xs">
                      <input
                        type="text"
                        value={newEventTitle}
                        onChange={e => setNewEventTitle(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const trimmed = newEventTitle.trim();
                            if (!trimmed) return;
                            setCalendarEvents(prev => [...prev, { id: `ev-${Date.now()}`, day: selectedDay, title: trimmed, time: '15:00', tone: newEventTone }]);
                            setNewEventTitle('');
                            showToast(`Added "${trimmed}" on ${todayMonthShort} ${selectedDay}`);
                          }
                        }}
                        placeholder={`Add event for ${todayMonthShort} ${selectedDay}...`}
                        className="flex-1 min-w-0 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const trimmed = newEventTitle.trim();
                          if (!trimmed) return;
                          setCalendarEvents(prev => [...prev, { id: `ev-${Date.now()}`, day: selectedDay, title: trimmed, time: '15:00', tone: newEventTone }]);
                          setNewEventTitle('');
                          showToast(`Added "${trimmed}" on ${todayMonthShort} ${selectedDay}`);
                        }}
                        className="px-gutter-md py-gutter-xs rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                      >
                        <span data-design-text-token="label-sm">Add</span>
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* TASKS & WORK VIEW */}
          {activeNav === 'tasks' && (() => {
            const taskTags = ['All', 'Deep work', 'Work', 'Planning', 'Inbox'];
            const filteredTasks = tasks.filter(t => {
              const tagOk = taskFilterTag === 'All' ? t.tag !== 'Open Source' : t.tag === taskFilterTag;
              const doneOk = !hideCompletedTasks || !t.done;
              return tagOk && doneOk;
            });
            const taskCompletionPct = Math.round((completedTasks / Math.max(dailyTasks.length, 1)) * 100);
            const inProgressCount = tasks.filter(t => (t.status || (t.done ? 'done' : 'todo')) === 'in_progress').length;
            const todoCount = tasks.filter(t => (t.status || (t.done ? 'done' : 'todo')) === 'todo').length;

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                {/* Animated Execution Hero Banner */}
                <header className="relative overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg shadow-sm">
                  <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full opacity-40 dark:opacity-25" viewBox="0 0 900 220" preserveAspectRatio="none">
                    <circle cx="800" cy="40" r="110" className="fill-light-surface-variant dark:fill-dark-surface-variant anim-drift" />
                    <circle cx="670" cy="185" r="75" className="fill-light-warning-container dark:fill-dark-warning-container anim-drift-reverse" />
                    <circle cx="140" cy="190" r="55" className="fill-light-success-container dark:fill-dark-success-container anim-float" />
                  </svg>

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-xs max-w-xl">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm" data-design-text-token="label-sm">
                          <span className="w-2 h-2 rounded-full bg-light-on-primary dark:bg-dark-on-primary anim-pulse-dot"></span>
                          EXECUTION &amp; STUDY PROGRESS
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                          {inProgressCount} in progress • {todoCount} queued
                        </span>
                      </div>
                      <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">Tasks &amp; Work</h1>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                        Prioritize deep work, move tasks across stages, and log your daily study progress (1–10 points).
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant min-w-[180px]">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Sprint progress</span>
                          <span className="font-label text-label-md font-semibold text-light-primary dark:text-dark-primary tabular-nums" data-design-text-token="label-md">{taskCompletionPct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                          <div className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-progress-fill" style={{ width: `${taskCompletionPct}%` }}></div>
                        </div>
                      </div>

                      <div className="inline-flex items-center p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                        <button
                          type="button"
                          onClick={() => setTaskViewMode('list')}
                          className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-all ${
                            taskViewMode === 'list'
                              ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[16px]">view_list</span>
                          <span data-design-text-token="label-md">List</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setTaskViewMode('board')}
                          className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-all ${
                            taskViewMode === 'board'
                              ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[16px]">view_kanban</span>
                          <span data-design-text-token="label-md">Board</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </header>

                {/* Enhanced Quick Capture + Filter Bar */}
                <section className="flex flex-col gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-col md:flex-row items-stretch md:items-center gap-gutter-sm">
                    <div className="flex-1 flex items-center gap-gutter-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-gutter-md py-gutter-xs">
                      <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary">add_task</span>
                      <input
                        type="text"
                        value={workTaskInput}
                        onChange={e => setWorkTaskInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddWorkTask();
                          }
                        }}
                        placeholder="Capture a new task, bug fix, or milestone (e.g. Ship API 3pm)..."
                        className="flex-1 bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-gutter-xs">
                      <select
                        aria-label="Task tag"
                        value={newTaskTag}
                        onChange={e => setNewTaskTag(e.target.value)}
                        className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <option value="Work">Work</option>
                        <option value="Deep work">Deep work</option>
                        <option value="Planning">Planning</option>
                        <option value="Inbox">Inbox</option>
                      </select>
                      <select
                        aria-label="Task priority"
                        value={newTaskPriority}
                        onChange={e => setNewTaskPriority(e.target.value)}
                        className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <option value="High">High priority</option>
                        <option value="Medium">Medium priority</option>
                        <option value="Low">Low priority</option>
                      </select>
                      <button
                        type="button"
                        onClick={handleAddWorkTask}
                        className="px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:shadow-md transition-all cursor-pointer"
                      >
                        <span data-design-text-token="label-md">Add task</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <div className="flex flex-wrap items-center gap-gutter-xs">
                      {taskTags.map(tag => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setTaskFilterTag(tag)}
                          className={`px-gutter-md py-1 rounded-full font-label text-label-sm transition-all ${
                            taskFilterTag === tag
                              ? 'bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                          }`}
                        >
                          <span data-design-text-token="label-sm">{tag}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setHideCompletedTasks(prev => !prev)}
                      className={`inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full border font-label text-label-sm transition-all ${
                        hideCompletedTasks
                          ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant dark:bg-dark-surface-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[15px]">{hideCompletedTasks ? 'visibility_off' : 'visibility'}</span>
                      <span data-design-text-token="label-sm">{hideCompletedTasks ? 'Showing active only' : 'Hide completed'}</span>
                    </button>
                  </div>
                </section>

                {/* Main Task Workspace */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                  <section className={`${taskViewMode === 'board' ? 'lg:col-span-12' : 'lg:col-span-7'} p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md`}>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">
                        {taskViewMode === 'board' ? 'Execution Board' : "Today's Priorities & Inbox"}
                      </h2>
                      <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                        {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
                      </span>
                    </div>

                    {taskViewMode === 'list' ? (
                      <div className="flex flex-col gap-gutter-sm">
                        {filteredTasks.length === 0 ? (
                          <div className="p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-center">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">No tasks match this filter. Capture one above or switch filters.</p>
                          </div>
                        ) : (
                          filteredTasks.map(task => {
                            const status = task.status || (task.done ? 'done' : 'todo');
                            const priority = task.priority || 'Medium';
                            const linkedTopic = task.studyTopicId ? studyTopics.find(st => st.id === task.studyTopicId) : null;
                            const todayTopicLog = linkedTopic ? (linkedTopic.logs || []).find(l => l.date === todayDateKey) : null;
                            const todayTopicScore = todayTopicLog ? Number(todayTopicLog.points) : 0;
                            const isTaskPickerOpen = linkedTopic && openPriorityStudyId === linkedTopic.id;
                            const priorityClass =
                              priority === 'High'
                                ? 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container'
                                : priority === 'Low'
                                ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                                : 'bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant';
                            return (
                              <div key={task.id} className="group flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-primary dark:hover:border-dark-primary transition-all">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                                <label className="flex items-start sm:items-center gap-gutter-sm min-w-0 cursor-pointer flex-1">
                                  <input
                                    type="checkbox"
                                    checked={task.done}
                                    onChange={() => toggleTask(task.id)}
                                    className="mt-0.5 sm:mt-0 w-5 h-5 rounded-sm border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shrink-0"
                                  />
                                  <div className="flex flex-col gap-0.5 min-w-0">
                                    <span className={`font-body text-body-md ${task.done ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : 'text-light-on-surface dark:text-dark-on-surface'}`} data-design-text-token="body-md">
                                      {task.title}
                                    </span>
                                    <div className="flex flex-wrap items-center gap-gutter-xs">
                                      <span className={`font-label text-label-sm px-gutter-sm py-0.5 rounded-full ${priorityClass}`} data-design-text-token="label-sm">{priority}</span>
                                      <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{task.tag}</span>
                                      {(task.repeatDaily || task.repeatMode === 'custom') && (
                                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container font-label text-[10px]">
                                          <span className="material-symbols-outlined text-[11px]">repeat</span>
                                          {task.repeatMode === 'custom' ? 'Custom' : 'Daily'}
                                        </span>
                                      )}
                                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                                        {task.time ? `${task.time} • ` : ''}{task.duration || '45m'}
                                      </span>
                                    </div>
                                  </div>
                                </label>

                                <div className="flex items-center gap-gutter-xs shrink-0 self-end sm:self-center">
                                  {linkedTopic && (
                                    <button
                                      type="button"
                                      onClick={() => setOpenPriorityStudyId(prev => (prev === linkedTopic.id ? null : linkedTopic.id))}
                                      className={`inline-flex items-center gap-0.5 px-gutter-sm py-1 rounded-full font-label text-label-sm tabular-nums transition-all ${
                                        todayTopicLog
                                          ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                                          : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90'
                                      }`}
                                    >
                                      <span>{todayTopicLog ? `${todayTopicScore}/10` : '+1'}</span>
                                    </button>
                                  )}
                                  {timeline.some(b => (b.taskId === task.id || b.id === `b-${task.id}`) && (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay)) ? (
                                    <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container" data-design-text-token="label-sm">
                                      In Your day
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => handleSendGeneralTaskToSchedule(task)}
                                      className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary font-label text-label-sm transition-colors cursor-pointer"
                                      title="Add to Your day"
                                    >
                                      <span className="material-symbols-outlined text-[14px]">calendar_add_on</span>
                                      <span data-design-text-token="label-sm">Add to day</span>
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => moveTaskStatus(task.id, status === 'todo' ? 'in_progress' : status === 'in_progress' ? 'done' : 'todo')}
                                    className="px-gutter-sm py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary font-label text-label-sm transition-colors"
                                    title="Cycle task stage"
                                  >
                                    <span data-design-text-token="label-sm">{status === 'in_progress' ? 'In Progress' : status === 'done' ? 'Done' : 'To Do'}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => deleteTask(task.id)}
                                    className="p-1.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-secondary hover:text-light-on-secondary dark:hover:bg-dark-secondary dark:hover:text-dark-on-secondary transition-colors"
                                    title="Remove task"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">delete</span>
                                  </button>
                                </div>
                                </div>

                                {isTaskPickerOpen && (
                                  <div className="sm:ml-7 p-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs anim-enter">
                                    <div className="flex items-center justify-between gap-gutter-xs">
                                      <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                                        How much did you study today?
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => setOpenPriorityStudyId(null)}
                                        className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
                                      >
                                        Done
                                      </button>
                                    </div>
                                    <div className="grid grid-cols-5 sm:grid-cols-10 gap-1" role="group" aria-label={`Rate study session for ${linkedTopic.name}`}>
                                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(pt => {
                                        const active = todayTopicScore === pt;
                                        return (
                                          <button
                                            key={pt}
                                            type="button"
                                            onClick={() => logStudyPoints(linkedTopic.id, pt)}
                                            title={active ? 'Tap again to remove feedback' : `Log ${pt}/10`}
                                            className={`h-8 rounded-md text-[12px] font-label tabular-nums transition-all ${
                                              active
                                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm ring-1 ring-light-primary/40'
                                                : 'bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                                            }`}
                                          >
                                            {pt}
                                          </button>
                                        );
                                      })}
                                    </div>
                                    <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                      {todayTopicLog ? 'Tap the selected number again to remove today’s feedback.' : 'Pick 1 (a little) to 10 (deep session).'}
                                    </span>
                                  </div>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                        {[
                          { key: 'todo', label: 'To Do', badge: 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant' },
                          { key: 'in_progress', label: 'In Progress', badge: 'bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container' },
                          { key: 'done', label: 'Done', badge: 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container' },
                        ].map(col => {
                          const colTasks = filteredTasks.filter(t => (t.status || (t.done ? 'done' : 'todo')) === col.key);
                          return (
                            <div key={col.key} className="flex flex-col gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                              <div className="flex items-center justify-between">
                                <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">{col.label}</span>
                                <span className={`font-label text-label-sm px-gutter-sm py-0.5 rounded-full tabular-nums ${col.badge}`} data-design-text-token="label-sm">{colTasks.length}</span>
                              </div>
                              <div className="flex flex-col gap-gutter-sm">
                                {colTasks.map(task => (
                                  <article key={task.id} className="p-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-all">
                                    <p className={`font-body text-body-md ${task.done ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : 'text-light-on-surface dark:text-dark-on-surface'}`} data-design-text-token="body-md">{task.title}</p>
                                    <div className="flex items-center justify-between gap-gutter-xs">
                                      <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{task.tag}</span>
                                      <div className="flex items-center gap-1">
                                        {col.key !== 'todo' && (
                                          <button
                                            type="button"
                                            onClick={() => moveTaskStatus(task.id, col.key === 'done' ? 'in_progress' : 'todo')}
                                            className="p-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary transition-colors"
                                            title="Move left"
                                          >
                                            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                                          </button>
                                        )}
                                        {col.key !== 'done' && (
                                          <button
                                            type="button"
                                            onClick={() => moveTaskStatus(task.id, col.key === 'todo' ? 'in_progress' : 'done')}
                                            className="p-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary transition-colors"
                                            title="Move right"
                                          >
                                            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </article>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>

                  {/* Study Progress & Tag Breakdown */}
                  <div className={`${taskViewMode === 'board' ? 'lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg' : 'lg:col-span-5 flex flex-col gap-gutter-lg'}`}>
                    {renderStudyProgressCard()}

                    <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Focus Mix</h2>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">By category</span>
                      </div>
                      <div className="flex flex-col gap-gutter-sm">
                        {['Deep work', 'Work', 'Planning', 'Inbox'].map(cat => {
                          const count = tasks.filter(t => t.tag === cat).length;
                          const pct = Math.round((count / Math.max(tasks.length, 1)) * 100);
                          return (
                            <div key={cat} className="flex flex-col gap-1">
                              <div className="flex items-center justify-between">
                                <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="body-sm">{cat}</span>
                                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{count} ({pct}%)</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                                <div className="h-full rounded-full bg-light-secondary dark:bg-dark-secondary transition-all duration-progress-fill" style={{ width: `${pct}%` }}></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* PROJECTS VIEW */}
          {activeNav === 'projects' && (() => {
            const activeProject = projects.find(p => p.id === activeProjectId) || projects[0] || null;
            const activeBoard = activeProject
              ? (activeProject.boards.find(b => b.id === activeProject.activeBoardId) || activeProject.boards[0] || null)
              : null;
            const projDoneCount = activeProject ? activeProject.tasks.filter(t => t.done).length : 0;
            const projPct = activeProject && activeProject.tasks.length ? Math.round((projDoneCount / activeProject.tasks.length) * 100) : 0;

            function updateActiveProject(updater) {
              if (!activeProject) return;
              setProjects(prev => prev.map(p => (p.id === activeProject.id ? updater(p) : p)));
            }

            function handleCreateProject() {
              const name = newProjectName.trim();
              if (!name) return;
              const newId = `proj-${Date.now()}`;
              const boardId = `b-${Date.now()}`;
              const created = {
                id: newId,
                name,
                summary: newProjectSummary.trim() || 'New project workspace',
                status: 'Active',
                activeBoardId: boardId,
                boards: [{ id: boardId, name: 'Main Board', sketchDataUrl: null, notes: [] }],
                tasks: [],
                workLog: [],
                notes: [],
                links: [],
              };
              setProjects(prev => [created, ...prev]);
              setActiveProjectId(newId);
              setNewProjectName('');
              setNewProjectSummary('');
              setShowNewProjectForm(false);
              showToast(`Created project "${name}"`);
            }

            function handleAddBoard() {
              const bName = newBoardName.trim();
              if (!bName) return;
              const bId = `b-${Date.now()}`;
              updateActiveProject(p => ({
                ...p,
                activeBoardId: bId,
                boards: [...p.boards, { id: bId, name: bName, sketchDataUrl: null, notes: [] }],
              }));
              setNewBoardName('');
              showToast(`Added board "${bName}" to ${activeProject.name}`);
            }

            function handleSendTaskToSchedule(task) {
              const title = `${activeProject.name}: ${task.title}`;
              const newTaskId = Date.now();
              const newBlock = {
                id: `b-${newTaskId}`,
                taskId: newTaskId,
                day: timelineDay,
                dateKey: selectedDateKey,
                title,
                start: '',
                duration: task.duration || '45m',
                tone: 'primary',
                done: Boolean(task.done),
              };
              setTimeline(prev => {
                if (prev.some(b => b.title === title && (b.dateKey ? b.dateKey === selectedDateKey : b.day === timelineDay))) {
                  return prev;
                }
                return [...prev, newBlock];
              });
              setTasks(prev => {
                const exists = prev.some(t => t.title === title);
                if (exists) return prev;
                return [
                  {
                    id: newTaskId,
                    title,
                    tag: 'Work',
                    time: '',
                    duration: task.duration || '45m',
                    priority: 'Medium',
                    status: task.done ? 'done' : 'todo',
                    done: Boolean(task.done),
                    inYourDay: true,
                  },
                  ...prev,
                ];
              });
              updateActiveProject(p => ({
                ...p,
                tasks: p.tasks.map(t => (t.id === task.id ? { ...t, inYourDay: true } : t)),
              }));
              showToast(`Added "${task.title}" to Your day`);
            }

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                {/* Hero Header + New Project Button */}
                <header className="relative overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg shadow-sm">
                  <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full opacity-40 dark:opacity-25" viewBox="0 0 900 200" preserveAspectRatio="none">
                    <circle cx="810" cy="40" r="105" className="fill-light-surface-variant dark:fill-dark-surface-variant anim-drift" />
                    <circle cx="690" cy="175" r="70" className="fill-light-warning-container dark:fill-dark-warning-container anim-drift-reverse" />
                    <circle cx="130" cy="180" r="50" className="fill-light-success-container dark:fill-dark-success-container anim-float" />
                  </svg>
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">PROJECT WORKSPACES • {projects.length} ACTIVE</span>
                      <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">Projects</h1>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                        Create projects, sketch on multiple boards, store work done, keep notes &amp; links, and send tasks straight to Today's schedule.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowNewProjectForm(prev => !prev)}
                      className="inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:shadow-md transition-all shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">{showNewProjectForm ? 'close' : 'create_new_folder'}</span>
                      <span data-design-text-token="label-md">{showNewProjectForm ? 'Cancel' : 'New project'}</span>
                    </button>
                  </div>
                </header>

                {/* New Project Form */}
                {showNewProjectForm && (
                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary flex flex-col md:flex-row items-stretch md:items-end gap-gutter-md anim-enter">
                    <div className="flex-1 flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Project name</label>
                      <input
                        type="text"
                        value={newProjectName}
                        onChange={e => setNewProjectName(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCreateProject();
                          }
                        }}
                        placeholder="e.g. Mobile Companion App"
                        className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Short description</label>
                      <input
                        type="text"
                        value={newProjectSummary}
                        onChange={e => setNewProjectSummary(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCreateProject();
                          }
                        }}
                        placeholder="Goal, stack, or milestone..."
                        className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleCreateProject}
                      className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md shrink-0 cursor-pointer"
                    >
                      <span data-design-text-token="label-md">Create project</span>
                    </button>
                  </div>
                )}

                {/* Project Switcher Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                  {projects.map(proj => {
                    const isSelected = proj.id === activeProject.id;
                    const isPinned = proj.id === pinnedProjectId;
                    const doneCnt = proj.tasks.filter(t => t.done).length;
                    const pct = proj.tasks.length ? Math.round((doneCnt / proj.tasks.length) * 100) : 0;
                    return (
                      <div
                        key={proj.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveProjectId(proj.id)}
                        onKeyDown={e => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveProjectId(proj.id);
                          }
                        }}
                        className={`text-left p-gutter-lg rounded-lg border flex flex-col gap-gutter-sm transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary shadow-md'
                            : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-gutter-sm w-full">
                          <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-lg">{proj.name}</h2>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              aria-label={isPinned ? `${proj.name} is pinned to dashboard` : `Pin ${proj.name} to dashboard`}
                              onClick={e => {
                                e.stopPropagation();
                                if (isPinned) {
                                  showToast('One project is always pinned to Dashboard');
                                } else {
                                  setPinnedProjectId(proj.id);
                                  showToast(`Pinned "${proj.name}" to Dashboard`);
                                }
                              }}
                              className={`inline-flex items-center gap-1 font-label text-label-sm px-gutter-sm py-0.5 rounded-full transition-colors cursor-pointer ${
                                isPinned
                                  ? 'bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary'
                                  : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[13px]" style={isPinned ? { fontVariationSettings: "'FILL' 1" } : undefined}>push_pin</span>
                              <span data-design-text-token="label-sm">{isPinned ? 'Pinned' : 'Pin'}</span>
                            </button>
                            <span className={`font-label text-label-sm px-gutter-sm py-0.5 rounded-full shrink-0 ${
                              isSelected
                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                                : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
                            }`} data-design-text-token="label-sm">
                              {isSelected ? 'Working' : `${proj.boards.length} boards`}
                            </span>
                          </div>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">{proj.summary}</p>
                        <div className="flex items-center justify-between w-full pt-gutter-xs">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                            {doneCnt}/{proj.tasks.length} tasks • {proj.workLog.length} logs
                          </span>
                          <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums" data-design-text-token="label-sm">{pct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                          <div className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-progress-fill" style={{ width: `${pct}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Active Project Workspace: Multi-Board Whiteboard + Drawing */}
                {!activeProject ? (
                  <section className="p-gutter-xl rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-dashed border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-gutter-sm text-center">
                    <span className="material-symbols-outlined text-[40px] text-light-on-surface-variant dark:text-dark-on-surface-variant">folder_open</span>
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">No projects yet</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                      Create your first project to start tracking tasks, notes, links, and whiteboard sketches.
                    </p>
                  </section>
                ) : (
                <>
                <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">{activeProject.name.toUpperCase()} • WHITEBOARD STUDIO</span>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">
                        Boards &amp; Freehand Sketch
                      </h2>
                    </div>
                    <div className="flex items-center gap-gutter-xs">
                      <input
                        type="text"
                        value={newBoardName}
                        onChange={e => setNewBoardName(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddBoard();
                          }
                        }}
                        placeholder="New board name..."
                        className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-1 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface w-40"
                      />
                      <button
                        type="button"
                        onClick={handleAddBoard}
                        className="px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                      >
                        <span data-design-text-token="label-sm">+ Board</span>
                      </button>
                    </div>
                  </div>

                  {/* Board Tabs */}
                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    {activeProject.boards.map(board => (
                      <button
                        key={board.id}
                        type="button"
                        onClick={() => updateActiveProject(p => ({ ...p, activeBoardId: board.id }))}
                        className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full font-label text-label-md transition-all ${
                          board.id === activeBoard.id
                            ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                            : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">dashboard</span>
                        <span data-design-text-token="label-md">{board.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Freehand Drawing Canvas */}
                  <ProjectWhiteboardCanvas
                    boardId={`${activeProject.id}-${activeBoard.id}`}
                    sketchDataUrl={activeBoard.sketchDataUrl}
                    darkMode={darkMode}
                    onSaveSketch={dataUrl => {
                      updateActiveProject(p => ({
                        ...p,
                        boards: p.boards.map(b => (b.id === activeBoard.id ? { ...b, sketchDataUrl: dataUrl } : b)),
                      }));
                    }}
                  />

                  {/* Board Sticky Notes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm">
                    {activeBoard.notes.map(note => (
                      <div key={note.id} className={`p-gutter-md rounded-md flex items-start justify-between gap-gutter-sm ${getToneClasses(note.tone)}`}>
                        <p className="font-body text-body-md" data-design-text-token="body-md">{note.text}</p>
                        <button
                          type="button"
                          onClick={() => {
                            updateActiveProject(p => ({
                              ...p,
                              boards: p.boards.map(b =>
                                b.id === activeBoard.id ? { ...b, notes: b.notes.filter(n => n.id !== note.id) } : b
                              ),
                            }));
                          }}
                          className="opacity-75 hover:opacity-100 shrink-0"
                          title="Remove sticky note"
                        >
                          <span className="material-symbols-outlined text-[16px]">close</span>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    <input
                      type="text"
                      value={newNoteText}
                      onChange={e => setNewNoteText(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const trimmed = newNoteText.trim();
                          if (!trimmed) return;
                          updateActiveProject(p => ({
                            ...p,
                            boards: p.boards.map(b =>
                              b.id === activeBoard.id
                                ? { ...b, notes: [...b.notes, { id: `bn-${Date.now()}`, text: trimmed, tone: newBoardNoteTone }] }
                                : b
                            ),
                          }));
                          setNewNoteText('');
                          showToast(`Pinned note to ${activeBoard.name}`);
                        }
                      }}
                      placeholder={`Pin a sticky note to "${activeBoard.name}"...`}
                      className="flex-1 min-w-[200px] rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                    />
                    <select
                      aria-label="Sticky note color"
                      value={newBoardNoteTone}
                      onChange={e => setNewBoardNoteTone(e.target.value)}
                      className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      <option value="primary">Plum</option>
                      <option value="secondary">Coral</option>
                      <option value="success">Emerald</option>
                      <option value="tertiary">Amber</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const trimmed = newNoteText.trim();
                        if (!trimmed) return;
                        updateActiveProject(p => ({
                          ...p,
                          boards: p.boards.map(b =>
                            b.id === activeBoard.id
                              ? { ...b, notes: [...b.notes, { id: `bn-${Date.now()}`, text: trimmed, tone: newBoardNoteTone }] }
                              : b
                          ),
                        }));
                        setNewNoteText('');
                        showToast(`Pinned note to ${activeBoard.name}`);
                      }}
                      className="px-gutter-md py-gutter-xs rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                    >
                      <span data-design-text-token="label-md">Pin note</span>
                    </button>
                  </div>
                </section>

                {/* Project Tasks (with Move to Today's Schedule Block) + Work Log */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                  <section className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <div>
                        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">Project Tasks &amp; Schedule</h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Complete tasks or send any task directly to Your day.</p>
                      </div>
                      <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary tabular-nums" data-design-text-token="label-sm">
                        {projPct}% done
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-xs">
                      <input
                        type="text"
                        value={newProjectTaskTitle}
                        onChange={e => setNewProjectTaskTitle(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const title = newProjectTaskTitle.trim();
                            if (!title) return;
                            updateActiveProject(p => ({
                              ...p,
                              tasks: [
                                { id: `pt-${Date.now()}`, title, done: false, duration: newProjectTaskDuration, scheduledLane: null },
                                ...p.tasks,
                              ],
                            }));
                            setNewProjectTaskTitle('');
                            showToast(`Added task to ${activeProject.name}`);
                          }
                        }}
                        placeholder={`Add task to ${activeProject.name}...`}
                        className="flex-1 min-w-[180px] rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                      <select
                        aria-label="Task duration"
                        value={newProjectTaskDuration}
                        onChange={e => setNewProjectTaskDuration(e.target.value)}
                        className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                      >
                        <option value="30m">30m</option>
                        <option value="45m">45m</option>
                        <option value="1h">1h</option>
                        <option value="2h">2h</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          const title = newProjectTaskTitle.trim();
                          if (!title) return;
                          updateActiveProject(p => ({
                            ...p,
                            tasks: [
                              { id: `pt-${Date.now()}`, title, done: false, duration: newProjectTaskDuration, scheduledLane: null },
                              ...p.tasks,
                            ],
                          }));
                          setNewProjectTaskTitle('');
                          showToast(`Added task to ${activeProject.name}`);
                        }}
                        className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                      >
                        <span data-design-text-token="label-md">Add</span>
                      </button>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                      {activeProject.tasks.length === 0 ? (
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-center" data-design-text-token="body-sm">
                          No tasks yet for {activeProject.name}. Add one above.
                        </p>
                      ) : (
                        activeProject.tasks.map(task => (
                          <div key={task.id} className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                            <label className="flex items-center gap-gutter-sm min-w-0 cursor-pointer flex-1">
                              <input
                                type="checkbox"
                                checked={task.done}
                                onChange={() => {
                                  updateActiveProject(p => ({
                                    ...p,
                                    tasks: p.tasks.map(t => (t.id === task.id ? { ...t, done: !t.done } : t)),
                                  }));
                                }}
                                className="w-5 h-5 rounded-sm border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shrink-0"
                              />
                              <div className="flex flex-col min-w-0">
                                <span className={`font-body text-body-md ${task.done ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : 'text-light-on-surface dark:text-dark-on-surface'}`} data-design-text-token="body-md">
                                  {task.title}
                                </span>
                                <div className="flex items-center gap-gutter-xs">
                                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{task.duration}</span>
                                  {(task.inYourDay || task.scheduledLane) && (
                                    <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container" data-design-text-token="label-sm">
                                      In Your day
                                    </span>
                                  )}
                                </div>
                              </div>
                            </label>

                            <div className="flex items-center gap-gutter-xs shrink-0 self-end sm:self-center">
                              <button
                                type="button"
                                onClick={() => handleSendTaskToSchedule(task)}
                                className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                                title="Add task to Your day"
                              >
                                <span className="material-symbols-outlined text-[14px]">calendar_add_on</span>
                                <span data-design-text-token="label-sm">To Your day</span>
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </section>

                  {/* Work Done / Progress Log */}
                  <section className="lg:col-span-5 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Work Done Log</h2>
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums" data-design-text-token="label-sm">{activeProject.workLog.length} entries</span>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <textarea
                        rows="2"
                        value={newWorkLogText}
                        onChange={e => setNewWorkLogText(e.target.value)}
                        placeholder="Record what you built, fixed, or shipped..."
                        className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-sm font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                      />
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <select
                          aria-label="Work session duration"
                          value={newWorkLogDuration}
                          onChange={e => setNewWorkLogDuration(e.target.value)}
                          className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                        >
                          <option value="30m">30m</option>
                          <option value="1h">1h</option>
                          <option value="1h 30m">1h 30m</option>
                          <option value="2h">2h</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            const text = newWorkLogText.trim();
                            if (!text) return;
                            updateActiveProject(p => ({
                              ...p,
                              workLog: [
                                { id: `wl-${Date.now()}`, date: 'Today • Just now', duration: newWorkLogDuration, text },
                                ...p.workLog,
                              ],
                            }));
                            setNewWorkLogText('');
                            showToast(`Logged work on ${activeProject.name}`);
                          }}
                          className="px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                        >
                          <span data-design-text-token="label-sm">Save work log</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      {activeProject.workLog.map(entry => (
                        <div key={entry.id} className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border-l-4 border-light-primary dark:border-dark-primary flex flex-col gap-0.5">
                          <div className="flex items-center justify-between gap-gutter-xs">
                            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">{entry.date}</span>
                            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{entry.duration}</span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="body-sm">{entry.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Project Notes & Reference Links */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                  <section className="lg:col-span-6 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Project Notes</h2>
                    <div className="flex items-center gap-gutter-xs">
                      <input
                        type="text"
                        value={newProjectNoteText}
                        onChange={e => setNewProjectNoteText(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const text = newProjectNoteText.trim();
                            if (!text) return;
                            updateActiveProject(p => ({
                              ...p,
                              notes: [{ id: `pn-${Date.now()}`, text }, ...p.notes],
                            }));
                            setNewProjectNoteText('');
                            showToast('Saved project note');
                          }
                        }}
                        placeholder="Record a decision, spec, or reminder..."
                        className="flex-1 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const text = newProjectNoteText.trim();
                          if (!text) return;
                          updateActiveProject(p => ({
                            ...p,
                            notes: [{ id: `pn-${Date.now()}`, text }, ...p.notes],
                          }));
                          setNewProjectNoteText('');
                          showToast('Saved project note');
                        }}
                        className="px-gutter-md py-gutter-xs rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                      >
                        <span data-design-text-token="label-md">Save</span>
                      </button>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      {activeProject.notes.map(note => (
                        <div key={note.id} className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-start justify-between gap-gutter-sm">
                          <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="body-sm">{note.text}</p>
                          <button
                            type="button"
                            onClick={() => updateActiveProject(p => ({ ...p, notes: p.notes.filter(n => n.id !== note.id) }))}
                            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-dark-secondary shrink-0"
                            title="Delete note"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="lg:col-span-6 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Useful Links &amp; Resources</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-xs">
                      <input
                        type="text"
                        value={newProjectLinkLabel}
                        onChange={e => setNewProjectLinkLabel(e.target.value)}
                        placeholder="Link title (e.g. Figma spec)"
                        className="sm:col-span-5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                      />
                      <input
                        type="text"
                        value={newProjectLinkUrl}
                        onChange={e => setNewProjectLinkUrl(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const label = newProjectLinkLabel.trim();
                            const url = newProjectLinkUrl.trim();
                            if (!label || !url) return;
                            const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
                            updateActiveProject(p => ({
                              ...p,
                              links: [{ id: `pl-${Date.now()}`, label, url: normalizedUrl }, ...p.links],
                            }));
                            setNewProjectLinkLabel('');
                            setNewProjectLinkUrl('');
                            showToast('Added project link');
                          }
                        }}
                        placeholder="https://..."
                        className="sm:col-span-5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const label = newProjectLinkLabel.trim();
                          const url = newProjectLinkUrl.trim();
                          if (!label || !url) return;
                          const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;
                          updateActiveProject(p => ({
                            ...p,
                            links: [{ id: `pl-${Date.now()}`, label, url: normalizedUrl }, ...p.links],
                          }));
                          setNewProjectLinkLabel('');
                          setNewProjectLinkUrl('');
                          showToast('Added project link');
                        }}
                        className="sm:col-span-2 px-gutter-sm py-gutter-xs rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                      >
                        <span data-design-text-token="label-md">Add</span>
                      </button>
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      {activeProject.links.map(link => (
                        <div key={link.id} className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between gap-gutter-sm">
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-gutter-xs min-w-0 text-light-primary dark:text-dark-primary hover:underline"
                          >
                            <span className="material-symbols-outlined text-[16px] shrink-0">link</span>
                            <span className="font-body text-body-sm truncate" data-design-text-token="body-sm">{link.label}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => updateActiveProject(p => ({ ...p, links: p.links.filter(l => l.id !== link.id) }))}
                            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-dark-secondary shrink-0"
                            title="Remove link"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
                </>
                )}
              </div>
            );
          })()}

          {/* HABITS & FITNESS VIEW */}
          {activeNav === 'habits' && (() => {
            const habitPct = Math.round((completedHabits / Math.max(habits.length, 1)) * 100);
            const habitRingRadius = 40;
            const habitRingCirc = 2 * Math.PI * habitRingRadius;
            const habitRingOffset = habitRingCirc - (habitPct / 100) * habitRingCirc;
            const stepGoal = 10000;
            const stepPct = Math.min(100, Math.round((dailySteps / stepGoal) * 100));

            const weekChain = (() => {
              const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const mondayOffset = (today.getDay() + 6) % 7;
              const monday = new Date(today);
              monday.setDate(today.getDate() - mondayOffset);
              return dayNames.map((day, idx) => {
                const d = new Date(monday);
                d.setDate(monday.getDate() + idx);
                const key = getDateKey(d);
                const rec = dailyHistory[key];
                const isToday = key === todayDateKey;
                const done = isToday
                  ? streakCheckedInToday
                  : Boolean(rec && rec.streakCheckedIn);
                return { day, done, today: isToday };
              });
            })();

            const todayHeatmapLevel = streakCheckedInToday || habitPct === 100 ? (habits.length ? 3 : 0) : habitPct >= 50 ? 2 : habitPct > 0 ? 1 : 0;
            const heatmapLevels = Array.from({ length: 28 }, (_, idx) => {
              const d = new Date();
              d.setHours(0, 0, 0, 0);
              d.setDate(d.getDate() - (27 - idx));
              const key = getDateKey(d);
              if (key === todayDateKey) return todayHeatmapLevel;
              const rec = dailyHistory[key];
              if (!rec) return 0;
              if (rec.streakCheckedIn) return 3;
              const total = rec.habitsTotal || 0;
              const completed = rec.habitsCompleted || 0;
              if (total > 0) {
                const pct = Math.round((completed / total) * 100);
                if (pct === 100) return 3;
                if (pct >= 50) return 2;
                if (pct > 0) return 1;
              }
              if ((rec.waterGlasses || 0) >= waterGoal || (rec.dailySteps || 0) >= stepGoal) return 2;
              if ((rec.waterGlasses || 0) > 0 || (rec.dailySteps || 0) > 0) return 1;
              return 0;
            });
            const consistencyRate = Math.round((heatmapLevels.filter(lvl => lvl > 0).length / heatmapLevels.length) * 100);

            const studyStreakDays = (() => {
              if (studyTopics.length === 0) return 0;
              let streak = 0;
              const cursor = new Date();
              cursor.setHours(0, 0, 0, 0);
              for (let i = 0; i < 365; i++) {
                const y = cursor.getFullYear();
                const m = String(cursor.getMonth() + 1).padStart(2, '0');
                const day = String(cursor.getDate()).padStart(2, '0');
                const key = `${y}-${m}-${day}`;
                const allStudied = studyTopics.every(st => (st.logs || []).some(l => l.date === key));
                if (!allStudied) break;
                streak += 1;
                cursor.setDate(cursor.getDate() - 1);
              }
              return streak;
            })();
            const badges = [
              { id: 'b-7day', title: '7-Day Igniter', desc: 'Completed a full week without missing', icon: 'local_fire_department', progress: `${Math.min(7, streakDays)}/7 days`, pct: Math.min(100, Math.round((streakDays / 7) * 100)), tone: 'primary' },
              { id: 'b-5km', title: '5km Trailblazer', desc: 'Logged 3+ morning runs this week', icon: 'directions_run', progress: '0/3 runs', pct: 0, tone: 'success' },
              { id: 'b-hydro', title: 'Hydration Pro', desc: 'Hit 8 glasses for 5 straight days', icon: 'water_drop', progress: `${waterGlasses}/8 today`, pct: waterPercent, tone: 'tertiary' },
              { id: 'b-early', title: 'Dawn Ritualist', desc: 'Complete all study topics for 7 days in a row', icon: 'wb_sunny', progress: `${Math.min(7, studyStreakDays)}/7 days`, pct: Math.min(100, Math.round((studyStreakDays / 7) * 100)), tone: 'secondary' },
              { id: 'b-14day', title: '14-Day Iron Will', desc: `${Math.max(0, 14 - streakDays)} more days to unlock Gold tier`, icon: 'military_tech', progress: `${streakDays}/14 days`, pct: Math.min(100, Math.round((streakDays / 14) * 100)), tone: 'primary' },
              { id: 'b-10k', title: '10K Step Surge', desc: 'Reach 10,000 active steps today', icon: 'footprint', progress: `${dailySteps.toLocaleString()}/10k`, pct: stepPct, tone: 'success' },
            ];

            const allHabitsCompleted = habits.length > 0 && completedHabits === habits.length;

            function handleCheckInStreak() {
              if (streakCheckedInToday) {
                showToast(`Streak already locked in at ${streakDays} days!`);
                return;
              }
              if (!allHabitsCompleted) {
                showToast(
                  habits.length === 0
                    ? 'Add a habit first before checking in'
                    : `Complete all habits first (${completedHabits}/${habits.length} done)`
                );
                return;
              }
              setStreakCheckedInToday(true);
              setLastStreakDate(todayDateKey);
              setStreakDays(prev => prev + 1);
              showToast(`🔥 Streak maintained! ${streakDays + 1}-day streak active!`);
            }

            function handleAddHabit() {
              const name = newHabitName.trim();
              if (!name) return;
              setHabits(prev => [
                ...prev,
                { id: `h-${Date.now()}`, name, meta: newHabitMeta.trim() || '15 min', done: false },
              ]);
              setNewHabitName('');
              showToast(`Added daily ritual "${name}"`);
            }

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                {/* Motivational Animated Streak Hero */}
                <header className="relative overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg shadow-sm">
                  <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full opacity-45 dark:opacity-25" viewBox="0 0 900 230" preserveAspectRatio="none">
                    <circle cx="790" cy="45" r="115" className="fill-light-success-container dark:fill-dark-success-container anim-drift" />
                    <circle cx="660" cy="195" r="78" className="fill-light-warning-container dark:fill-dark-warning-container anim-drift-reverse" />
                    <circle cx="150" cy="200" r="60" className="fill-light-surface-variant dark:fill-dark-surface-variant anim-float" />
                    <g className="anim-spin-slow" transform="translate(825, 165)">
                      <circle cx="0" cy="0" r="24" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" className="text-light-primary dark:text-dark-primary" />
                    </g>
                  </svg>

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-xs max-w-xl">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <span className="inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          <span className="w-2 h-2 rounded-full bg-light-on-success-container dark:bg-dark-on-success-container anim-pulse-dot"></span>
                          {streakDays}-DAY ACTIVE STREAK
                        </span>
                        <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">
                          {14 - Math.min(14, streakDays) === 0 ? '14-Day Gold Unlocked!' : `${14 - streakDays} days to 14-Day Gold`}
                        </span>
                      </div>
                      <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">Habits &amp; Fitness</h1>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                        Small daily wins compound into unstoppable momentum. Keep your streak alive and claim today's milestone badges.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-md">
                      {/* Animated Completion Ring */}
                      <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                        <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 96 96">
                            <circle cx="48" cy="48" r={habitRingRadius} fill="none" strokeWidth="8" className="stroke-light-surface-container-high dark:stroke-dark-surface-container-highest" />
                            <circle
                              cx="48"
                              cy="48"
                              r={habitRingRadius}
                              fill="none"
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={habitRingCirc}
                              strokeDashoffset={habitRingOffset}
                              className="stroke-light-primary dark:stroke-dark-primary transition-all duration-progress-fill"
                            />
                          </svg>
                          <span className="absolute font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="title-md">{habitPct}%</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Today's rituals</span>
                          <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="title-lg">{completedHabits}/{habits.length} done</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!streakCheckedInToday && !allHabitsCompleted}
                        title={
                          streakCheckedInToday
                            ? 'Streak secured for today'
                            : allHabitsCompleted
                              ? 'Check in to secure your streak'
                              : `Complete all habits first (${completedHabits}/${habits.length} done)`
                        }
                        onClick={handleCheckInStreak}
                        className={`inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full font-label text-label-md transition-all ${
                          streakCheckedInToday
                            ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                            : allHabitsCompleted
                              ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:shadow-md cursor-pointer'
                              : 'bg-light-surface-container-high text-light-on-surface-variant dark:bg-dark-surface-container-high dark:text-dark-on-surface-variant opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {streakCheckedInToday ? 'verified' : allHabitsCompleted ? 'local_fire_department' : 'lock'}
                        </span>
                        <span data-design-text-token="label-md">
                          {streakCheckedInToday
                            ? 'Streak Secured'
                            : allHabitsCompleted
                              ? 'Check in Today'
                              : `Check in (${completedHabits}/${habits.length})`}
                        </span>
                      </button>
                    </div>
                  </div>
                </header>

                {/* 4-Column Bento Fitness & Streak Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
                  <article className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-all">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">ACTIVE STREAK</span>
                      <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary anim-float">local_fire_department</span>
                    </div>
                    <div className="flex items-baseline gap-gutter-xs">
                      <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="headline-lg">{streakDays} days</span>
                      <span className="font-label text-label-sm text-light-success dark:text-dark-success" data-design-text-token="label-sm">Best: {streakDays}d</span>
                    </div>
                    <div className="flex items-center gap-1 pt-1">
                      {weekChain.map(d => (
                        <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                          <span className={`w-full h-2 rounded-full transition-all ${d.done ? 'bg-light-primary dark:bg-dark-primary' : 'bg-light-surface-container-high dark:bg-dark-surface-container-highest'} ${d.today ? 'ring-2 ring-light-secondary dark:ring-dark-secondary' : ''}`}></span>
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{d.day[0]}</span>
                        </div>
                      ))}
                    </div>
                  </article>

                  <article className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-all">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">ACTIVE STEPS</span>
                      <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary">directions_walk</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="headline-lg">{dailySteps.toLocaleString()}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setDailySteps(prev => prev + 1000);
                          showToast('+1,000 steps logged!');
                        }}
                        className="px-gutter-sm py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container font-label text-label-sm"
                      >
                        <span data-design-text-token="label-sm">+1k</span>
                      </button>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                      <div className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-progress-fill" style={{ width: `${stepPct}%` }}></div>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="body-sm">{stepPct}% of 10,000 goal</span>
                  </article>

                  <article className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-all">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">HYDRATION</span>
                      <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary anim-float">water_drop</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="headline-lg">{waterGlasses}/{waterGoal}</span>
                      <button
                        type="button"
                        onClick={handleAddWater}
                        className="px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm"
                      >
                        <span data-design-text-token="label-sm">+1 glass</span>
                      </button>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                      <div className="h-full rounded-full bg-light-secondary dark:bg-dark-secondary transition-all duration-progress-fill" style={{ width: `${waterPercent}%` }}></div>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="body-sm">{waterPercent}% daily hydration</span>
                  </article>

                  <article className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-all">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">WEEKLY DISTANCE</span>
                      <span className="material-symbols-outlined text-[20px] text-light-success dark:text-dark-success">directions_run</span>
                    </div>
                    <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="headline-lg">0 km</span>
                    <div className="flex items-end gap-1 h-8 pt-1">
                      {[0, 0, 0, 0, 0, 0, 0].map((h, idx) => (
                        <div key={idx} className="flex-1 rounded-t-sm bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden h-full flex items-end">
                          <div className="w-full rounded-t-sm bg-light-primary dark:bg-dark-primary transition-all duration-progress-fill" style={{ height: `${h}%` }}></div>
                        </div>
                      ))}
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">No runs logged yet</span>
                  </article>
                </div>

                {/* Main Grid: Daily Rituals + 28-Day Consistency Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                  <section className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">Daily Rituals</h2>
                      <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary tabular-nums" data-design-text-token="label-sm">
                        {completedHabits}/{habits.length} completed
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-xs">
                      <input
                        type="text"
                        value={newHabitName}
                        onChange={e => setNewHabitName(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddHabit();
                          }
                        }}
                        placeholder="Add a new daily habit (e.g. 10m meditation)..."
                        className="flex-1 min-w-[180px] rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                      <input
                        type="text"
                        value={newHabitMeta}
                        onChange={e => setNewHabitMeta(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddHabit();
                          }
                        }}
                        placeholder="Target"
                        className="w-24 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                      />
                      <button
                        type="button"
                        onClick={handleAddHabit}
                        className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                      >
                        <span data-design-text-token="label-md">Add habit</span>
                      </button>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                      {habits.map((habit, i) => (
                        <label key={habit.id} className="flex items-center justify-between gap-gutter-sm p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-primary dark:hover:border-dark-primary cursor-pointer transition-all">
                          <div className="flex items-center gap-gutter-sm min-w-0">
                            <input
                              type="checkbox"
                              checked={habit.done}
                              onChange={() => toggleHabit(habit.id)}
                              className="w-5 h-5 rounded-sm border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shrink-0"
                            />
                            <div className="flex flex-col min-w-0">
                              <span className={`font-body text-body-md ${habit.done ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : 'text-light-on-surface dark:text-dark-on-surface'}`} data-design-text-token="body-md">{habit.name}</span>
                              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{habit.meta}</span>
                            </div>
                          </div>
                          <span className={`font-label text-label-sm px-gutter-sm py-0.5 rounded-full shrink-0 tabular-nums ${
                            habit.done
                              ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                              : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`} data-design-text-token="label-sm">
                            {streakDays - (i % 3)}d streak
                          </span>
                        </label>
                      ))}
                    </div>
                  </section>

                  {/* 28-Day Consistency Heatmap Grid */}
                  <section className="lg:col-span-5 p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div>
                        <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">28-Day Consistency Grid</h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">4-week habit momentum across all rituals</p>
                      </div>
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums" data-design-text-token="label-sm">{consistencyRate}% rate</span>
                    </div>

                    <div className="grid grid-cols-7 gap-2">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, idx) => (
                        <span key={idx} className="text-center font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{d}</span>
                      ))}
                      {heatmapLevels.map((lvl, idx) => {
                        const cellClass =
                          lvl === 3
                            ? 'bg-light-primary dark:bg-dark-primary'
                            : lvl === 2
                            ? 'bg-light-primary-container dark:bg-dark-primary-container'
                            : lvl === 1
                            ? 'bg-light-surface-variant dark:bg-dark-surface-variant'
                            : 'bg-light-surface-container-high dark:bg-dark-surface-container-highest';
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => showToast(`Day ${idx + 1}: ${lvl === 3 ? 'All rituals completed!' : lvl === 2 ? 'Most rituals completed' : lvl === 1 ? 'Light activity day' : 'No activity yet'}`)}
                            className={`h-8 rounded-md ${cellClass} hover:scale-105 transition-transform ${idx === heatmapLevels.length - 1 ? 'ring-2 ring-light-secondary dark:ring-dark-secondary' : ''}`}
                            title={`Day ${idx + 1}`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Less</span>
                      <div className="flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 rounded-sm bg-light-surface-variant dark:bg-dark-surface-variant"></span>
                        <span className="w-3.5 h-3.5 rounded-sm bg-light-primary-container dark:bg-dark-primary-container"></span>
                        <span className="w-3.5 h-3.5 rounded-sm bg-light-primary dark:bg-dark-primary"></span>
                      </div>
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Peak</span>
                    </div>
                  </section>
                </div>

                {/* Vibrant Reward & Milestone Badges Grid */}
                <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div>
                      <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary" data-design-text-token="label-sm">TROPHY CASE &amp; MILESTONES</span>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">Vibrant Achievement Badges</h2>
                    </div>
                    <span className="font-label text-label-sm px-gutter-md py-1 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container tabular-nums" data-design-text-token="label-sm">
                      {badges.filter(b => b.pct === 100 || claimedBadges.includes(b.id)).length} / {badges.length} unlocked
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
                    {badges.map(b => {
                      const isUnlocked = b.pct === 100 || claimedBadges.includes(b.id);
                      const cardSurface =
                        b.tone === 'success'
                          ? 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container'
                          : b.tone === 'secondary'
                          ? 'bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary'
                          : b.tone === 'tertiary'
                          ? 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container'
                          : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary';

                      return (
                        <article
                          key={b.id}
                          onClick={() => showToast(isUnlocked ? `🏆 ${b.title} — ${b.desc}` : `Keep going! ${b.title}: ${b.progress}`)}
                          className={`p-gutter-md rounded-lg border cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md flex flex-col gap-gutter-sm ${
                            isUnlocked
                              ? `${cardSurface} border-transparent`
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-gutter-sm">
                            <div className="flex items-center gap-gutter-sm">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isUnlocked ? 'bg-light-surface-container-lowest/20 dark:bg-dark-surface-container-lowest/20 anim-float' : 'bg-light-surface-container-high dark:bg-dark-surface-container-high'}`}>
                                <span className="material-symbols-outlined text-[22px]">{b.icon}</span>
                              </div>
                              <div className="flex flex-col">
                                <h3 className="font-headline text-title-md" data-design-text-token="title-md">{b.title}</h3>
                                <span className="font-label text-label-sm opacity-90" data-design-text-token="label-sm">{b.progress}</span>
                              </div>
                            </div>
                            <span className="material-symbols-outlined text-[18px] shrink-0">{isUnlocked ? 'verified' : 'lock_open'}</span>
                          </div>
                          <p className="font-body text-body-sm opacity-90" data-design-text-token="body-sm">{b.desc}</p>
                          <div className="w-full h-1.5 rounded-full bg-light-surface-container-lowest/30 dark:bg-dark-surface-container-lowest/30 overflow-hidden">
                            <div className="h-full rounded-full bg-current transition-all duration-progress-fill" style={{ width: `${b.pct}%` }}></div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              </div>
            );
          })()}

          {/* READING VIEW */}
          {activeNav === 'reading' && (() => {
            const selectedBook = books.find(b => b.id === selectedBookId) || books[0] || null;
            const finishedCount = books.filter(b => b.status === 'finished' || b.currentPage >= b.totalPages).length;
            const yearlyGoal = Math.max(5, books.length);
            const goalRingR = 22;
            const goalRingC = 2 * Math.PI * goalRingR;
            const goalRingOffset = goalRingC - (Math.min(1, finishedCount / yearlyGoal) * goalRingC);
            const selectedPct = selectedBook ? Math.min(100, Math.round((selectedBook.currentPage / Math.max(selectedBook.totalPages, 1)) * 100)) : 0;

            function getSpineClasses(tone) {
              if (tone === 'coral') return 'bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary';
              if (tone === 'emerald') return 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container';
              if (tone === 'amber') return 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container';
              if (tone === 'espresso') return 'bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-surface-container-highest dark:text-dark-on-surface';
              return 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary';
            }

            function logPagesOnBook(bookId, delta) {
              setBooks(prev =>
                prev.map(b => {
                  if (b.id !== bookId) return b;
                  if (b.currentPage >= b.totalPages) {
                    showToast(`"${b.title}" is already finished (p. ${b.totalPages} / ${b.totalPages}).`);
                    return b;
                  }
                  const nextPage = Math.min(b.totalPages, b.currentPage + delta);
                  const isDone = nextPage >= b.totalPages;
                  setPagesRead(nextPage);
                  showToast(isDone ? `Finished "${b.title}"!` : `Logged +${delta} pages on "${b.title}" → p. ${nextPage}`);
                  return {
                    ...b,
                    currentPage: nextPage,
                    status: isDone ? 'finished' : 'reading',
                    note: isDone ? `Finished! All ${b.totalPages} pages complete.` : `You're on page ${nextPage} of ${b.totalPages}. Great pace.`,
                  };
                })
              );
            }

            function resetBookProgress(bookId) {
              setBooks(prev =>
                prev.map(b => {
                  if (b.id !== bookId) return b;
                  setPagesRead(0);
                  showToast(`Reset "${b.title}" to p. 0`);
                  return {
                    ...b,
                    currentPage: 0,
                    status: 'reading',
                    note: `Starting fresh (0 of ${b.totalPages} pages).`,
                  };
                })
              );
            }

            function handleAddBook() {
              const title = newBookTitle.trim();
              if (!title) return;
              const total = Math.max(1, parseInt(newBookPages, 10) || 260);
              const autoTones = ['plum', 'coral', 'amber', 'emerald', 'espresso'];
              const newId = `bk-${Date.now()}`;
              const created = {
                id: newId,
                title,
                author: newBookAuthor.trim() || 'Personal Library',
                currentPage: 0,
                totalPages: total,
                status: 'reading',
                tone: autoTones[books.length % autoTones.length],
                height: 'h-48',
                note: `Just added to your shelf (0 of ${total} pages).`,
              };
              setBooks(prev => [...prev, created]);
              setSelectedBookId(newId);
              setNewBookTitle('');
              setNewBookAuthor('');
              setShowAddBookForm(false);
              showToast(`Added "${title}" to your shelf`);
            }

            function startEditBook(book) {
              setEditingBookId(book.id);
              setEditBookDraft({
                title: book.title,
                author: book.author,
                totalPages: String(book.totalPages),
              });
            }

            function saveEditBook() {
              if (!editingBookId) return;
              const title = editBookDraft.title.trim();
              if (!title) {
                showToast('Book title cannot be empty');
                return;
              }
              const author = editBookDraft.author.trim() || 'Personal Library';
              const total = Math.max(1, parseInt(editBookDraft.totalPages, 10) || 1);
              let updatedCurrent = 0;
              setBooks(prev =>
                prev.map(b => {
                  if (b.id !== editingBookId) return b;
                  const nextCurrent = Math.min(b.currentPage, total);
                  updatedCurrent = nextCurrent;
                  const isDone = nextCurrent >= total;
                  return {
                    ...b,
                    title,
                    author,
                    totalPages: total,
                    currentPage: nextCurrent,
                    status: isDone ? 'finished' : 'reading',
                    note: isDone
                      ? `Finished! All ${total} pages complete.`
                      : `You're on page ${nextCurrent} of ${total}.`,
                  };
                })
              );
              setPagesRead(updatedCurrent);
              setEditingBookId(null);
              showToast(`Updated "${title}"`);
            }

            function deleteBook(bookId) {
              const target = books.find(b => b.id === bookId);
              const remaining = books.filter(b => b.id !== bookId);
              setBooks(remaining);
              if (editingBookId === bookId) setEditingBookId(null);
              if (selectedBookId === bookId) {
                const nextBook = remaining[0] || null;
                setSelectedBookId(nextBook ? nextBook.id : null);
                setPagesRead(nextBook ? nextBook.currentPage : 0);
              }
              if (target) showToast(`Removed "${target.title}"`);
            }

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                {/* Header */}
                <header className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary" data-design-text-token="label-sm">CURATED SHELF • {books.length} BOOKS</span>
                    <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">Reading</h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddBookForm(prev => !prev)}
                    className="inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:shadow-md transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">{showAddBookForm ? 'close' : 'menu_book'}</span>
                    <span data-design-text-token="label-md">{showAddBookForm ? 'Cancel' : 'Add book'}</span>
                  </button>
                </header>

                {/* Add Book Form */}
                {showAddBookForm && (
                  <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-end anim-enter">
                    <div className="sm:col-span-5 flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Book title</label>
                      <input
                        type="text"
                        value={newBookTitle}
                        onChange={e => setNewBookTitle(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddBook();
                          }
                        }}
                        placeholder="e.g. Piranesi"
                        className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                    <div className="sm:col-span-4 flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Author</label>
                      <input
                        type="text"
                        value={newBookAuthor}
                        onChange={e => setNewBookAuthor(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddBook();
                          }
                        }}
                        placeholder="Susanna Clarke"
                        className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                    <div className="sm:col-span-2 flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Pages</label>
                      <input
                        type="number"
                        min="1"
                        value={newBookPages}
                        onChange={e => setNewBookPages(e.target.value)}
                        className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddBook}
                      className="sm:col-span-1 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                    >
                      <span data-design-text-token="label-md">Add</span>
                    </button>
                  </div>
                )}

                {/* Cozy Curated Bookshelf Stage */}
                <section className="rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container overflow-hidden shadow-sm">
                  <div className="p-gutter-lg pb-0 flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg min-h-[260px]">
                    {/* Interactive Book Spines + Selected Cover Pop-out */}
                    <div className="flex flex-wrap items-end gap-gutter-sm pt-gutter-md">
                      {books.map(book => {
                        const isSelected = book.id === selectedBook.id;
                        const spineClasses = getSpineClasses(book.tone);
                        if (isSelected) {
                          return (
                            <button
                              key={book.id}
                              type="button"
                              onClick={() => setSelectedBookId(book.id)}
                              className={`relative w-36 h-52 rounded-t-md rounded-br-sm p-gutter-md flex flex-col justify-between text-left shadow-lg -translate-y-2 transition-all ${spineClasses}`}
                            >
                              <span className="absolute top-0 right-3 w-3 h-7 bg-light-warning-container dark:bg-dark-warning-container rounded-b-sm"></span>
                              <div className="flex flex-col gap-1 pr-3">
                                <span className="font-headline text-title-md leading-tight" data-design-text-token="title-md">{book.title}</span>
                                <span className="font-label text-label-sm opacity-90" data-design-text-token="label-sm">{book.author}</span>
                              </div>
                              <div className="flex flex-col gap-1">
                                <span className="font-label text-label-sm opacity-90 tabular-nums" data-design-text-token="label-sm">
                                  {book.status === 'finished' ? 'Finished' : `p. ${book.currentPage}/${book.totalPages}`}
                                </span>
                                <div className="w-full h-1.5 rounded-full bg-light-surface-container-lowest/30 dark:bg-dark-surface-container-lowest/30 overflow-hidden">
                                  <div className="h-full rounded-full bg-current" style={{ width: `${Math.min(100, Math.round((book.currentPage / Math.max(book.totalPages, 1)) * 100))}%` }}></div>
                                </div>
                              </div>
                            </button>
                          );
                        }
                        return (
                          <button
                            key={book.id}
                            type="button"
                            onClick={() => setSelectedBookId(book.id)}
                            title={`${book.title} by ${book.author}`}
                            className={`relative w-12 ${book.height || 'h-48'} rounded-t-sm px-1 py-gutter-sm flex flex-col items-center justify-between shadow-sm hover:-translate-y-2 transition-all ${spineClasses}`}
                          >
                            <span className="w-full h-0.5 bg-current opacity-40"></span>
                            <span className="font-label text-label-sm tracking-wide [writing-mode:vertical-rl] rotate-180 truncate max-h-36" data-design-text-token="label-sm">
                              {book.title}
                            </span>
                            <span className="w-full h-0.5 bg-current opacity-40"></span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Cozy Shelf Companions: Framed Goal + Plant + Candle + Cat */}
                    <div className="flex items-end gap-gutter-md self-end pt-gutter-md">
                      {/* Framed Yearly Goal */}
                      <div className="w-24 h-28 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-2 border-light-outline-variant dark:border-dark-outline-variant p-gutter-xs flex flex-col items-center justify-center gap-1 shadow-sm">
                        <div className="relative w-14 h-14 flex items-center justify-center">
                          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                            <circle cx="28" cy="28" r={goalRingR} fill="none" strokeWidth="5" className="stroke-light-surface-container-high dark:stroke-dark-surface-container" />
                            <circle
                              cx="28"
                              cy="28"
                              r={goalRingR}
                              fill="none"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeDasharray={goalRingC}
                              strokeDashoffset={goalRingOffset}
                              className="stroke-light-secondary dark:stroke-dark-secondary transition-all duration-progress-fill"
                            />
                          </svg>
                          <span className="absolute font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums" data-design-text-token="title-md">{finishedCount}</span>
                        </div>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-center tabular-nums" data-design-text-token="label-sm">of {yearlyGoal} in 2026</span>
                      </div>

                      {/* Plant + Candle + Cat SVG Vignette */}
                      <svg aria-hidden="true" width="140" height="92" viewBox="0 0 140 92" className="shrink-0">
                        {/* Potted Plant */}
                        <g className="anim-float">
                          <path d="M22 60 Q10 42 18 30 Q26 42 26 60 Z" className="fill-light-success-container dark:fill-dark-success-container" />
                          <path d="M26 60 Q24 36 32 24 Q38 38 30 60 Z" className="fill-light-success dark:fill-dark-success" />
                          <path d="M30 60 Q42 42 46 34 Q40 48 34 60 Z" className="fill-light-success-container dark:fill-dark-success-container" />
                          <polygon points="18,60 38,60 35,88 21,88" className="fill-light-surface-container-highest dark:fill-dark-surface-container-highest" />
                        </g>
                        {/* Candle */}
                        <g>
                          <rect x="64" y="64" width="14" height="24" rx="2" className="fill-light-warning-container dark:fill-dark-warning-container" />
                          <rect x="64" y="72" width="14" height="6" className="fill-light-secondary dark:fill-dark-secondary opacity-70" />
                          <ellipse cx="71" cy="56" rx="3" ry="5" className="fill-light-secondary dark:fill-dark-secondary anim-pulse-dot" />
                        </g>
                        {/* Cozy Cat */}
                        <g>
                          <path d="M100 88 L100 62 L96 46 L106 54 L118 54 L128 46 L124 62 L124 88 Z" className="fill-light-on-surface dark:fill-dark-surface-container-highest" />
                          <circle cx="107" cy="63" r="2.2" className="fill-light-warning-container dark:fill-dark-warning-container" />
                          <circle cx="117" cy="63" r="2.2" className="fill-light-warning-container dark:fill-dark-warning-container" />
                          <path d="M124 84 Q136 84 134 68" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-light-on-surface dark:stroke-dark-surface-container-highest" />
                        </g>
                      </svg>
                    </div>
                  </div>

                  {/* Wooden Shelf Ledge */}
                  <div className="h-3.5 w-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest border-t border-light-outline-variant dark:border-dark-outline-variant"></div>
                </section>

                {/* Selected Book Action & Progress Bar */}
                {!selectedBook ? (
                  <section className="p-gutter-xl rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-dashed border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-gutter-sm text-center">
                    <span className="material-symbols-outlined text-[40px] text-light-on-surface-variant dark:text-dark-on-surface-variant">menu_book</span>
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Your bookshelf is empty</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                      Add a book to track reading progress and save highlights.
                    </p>
                  </section>
                ) : (
                <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                    <div className="flex flex-wrap items-center gap-gutter-md">
                      <button
                        type="button"
                        onClick={() => logPagesOnBook(selectedBook.id, 15)}
                        className="px-gutter-lg py-gutter-sm rounded-full bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container font-label text-label-md hover:shadow-md transition-all"
                      >
                        <span data-design-text-token="label-md">Read +15 pages</span>
                      </button>
                      <div className="flex flex-col">
                        <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">
                          {selectedBook.title} <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">by {selectedBook.author}</span>
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">
                          {selectedBook.note}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-xs">
                      <div className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant pl-gutter-sm pr-1 py-0.5">
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">+</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label="Custom pages read"
                          value={customPagesInput}
                          onChange={e => setCustomPagesInput(e.target.value.replace(/[^0-9]/g, ''))}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const qty = Math.max(1, parseInt(customPagesInput, 10) || 1);
                              logPagesOnBook(selectedBook.id, qty);
                            }
                          }}
                          className="w-12 bg-transparent border-0 p-0 text-center font-label text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums focus:outline-none focus:ring-0"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const qty = Math.max(1, parseInt(customPagesInput, 10) || 1);
                            logPagesOnBook(selectedBook.id, qty);
                          }}
                          className="px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                        >
                          <span data-design-text-token="label-sm">Log pages</span>
                        </button>
                      </div>
                      {selectedBook.currentPage >= selectedBook.totalPages ? (
                        <button
                          type="button"
                          onClick={() => resetBookProgress(selectedBook.id)}
                          className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high text-light-on-surface dark:bg-dark-surface-container-high dark:text-dark-on-surface font-label text-label-sm"
                        >
                          <span data-design-text-token="label-sm">Reset to p. 0</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => logPagesOnBook(selectedBook.id, selectedBook.totalPages)}
                          className="px-gutter-md py-gutter-xs rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container font-label text-label-sm"
                        >
                          <span data-design-text-token="label-sm">Mark finished</span>
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={`Edit ${selectedBook.title}`}
                        title="Edit book details"
                        onClick={() => (editingBookId === selectedBook.id ? setEditingBookId(null) : startEditBook(selectedBook))}
                        className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[15px]">edit</span>
                        <span>{editingBookId === selectedBook.id ? 'Close' : 'Edit'}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${selectedBook.title}`}
                        title="Remove book"
                        onClick={() => deleteBook(selectedBook.id)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/40 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </div>
                  </div>

                  {editingBookId === selectedBook.id && (
                    <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-end anim-enter">
                      <div className="sm:col-span-5 flex flex-col gap-1">
                        <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Book title</label>
                        <input
                          type="text"
                          value={editBookDraft.title}
                          onChange={e => setEditBookDraft(prev => ({ ...prev, title: e.target.value }))}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              saveEditBook();
                            }
                          }}
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                        />
                      </div>
                      <div className="sm:col-span-4 flex flex-col gap-1">
                        <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Author</label>
                        <input
                          type="text"
                          value={editBookDraft.author}
                          onChange={e => setEditBookDraft(prev => ({ ...prev, author: e.target.value }))}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              saveEditBook();
                            }
                          }}
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                        />
                      </div>
                      <div className="sm:col-span-2 flex flex-col gap-1">
                        <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Pages</label>
                        <input
                          type="number"
                          min="1"
                          value={editBookDraft.totalPages}
                          onChange={e => setEditBookDraft(prev => ({ ...prev, totalPages: e.target.value }))}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              saveEditBook();
                            }
                          }}
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={saveEditBook}
                        className="sm:col-span-1 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md"
                      >
                        Save
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-gutter-md">
                    <div className="flex-1 h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                      <div className="h-full rounded-full bg-light-secondary dark:bg-dark-secondary transition-all duration-progress-fill" style={{ width: `${selectedPct}%` }}></div>
                    </div>
                    <span className="font-label text-label-md text-light-secondary dark:text-dark-secondary tabular-nums shrink-0" data-design-text-token="label-md">
                      {selectedPct}% • p. {selectedBook.currentPage} / {selectedBook.totalPages}
                    </span>
                  </div>
                </section>
                )}

                {/* Saved Highlights & Capture */}
                <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Saved Highlights</h2>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{quotes.length} quotes</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    <input
                      type="text"
                      value={newQuoteText}
                      onChange={e => setNewQuoteText(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const text = newQuoteText.trim();
                          if (!text) return;
                          const sourceTitle = selectedBook ? selectedBook.title : 'Reading notes';
                          setQuotes(prev => [{ id: `q-${Date.now()}`, text, book: sourceTitle }, ...prev]);
                          setNewQuoteText('');
                          showToast(`Saved highlight from "${sourceTitle}"`);
                        }
                      }}
                      placeholder={selectedBook ? `Save a quote or takeaway from "${selectedBook.title}"...` : 'Save a quote or takeaway...'}
                      className="flex-1 min-w-[200px] rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const text = newQuoteText.trim();
                        if (!text) return;
                        const sourceTitle = selectedBook ? selectedBook.title : 'Reading notes';
                        setQuotes(prev => [{ id: `q-${Date.now()}`, text, book: sourceTitle }, ...prev]);
                        setNewQuoteText('');
                        showToast(`Saved highlight from "${sourceTitle}"`);
                      }}
                      className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
                    >
                      <span data-design-text-token="label-md">Save quote</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                    {quotes.map(q => (
                      <blockquote key={q.id} className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border-l-4 border-light-secondary dark:border-dark-secondary flex flex-col gap-gutter-xs">
                        <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="body-md">"{q.text}"</p>
                        <footer className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">— {q.book}</footer>
                      </blockquote>
                    ))}
                  </div>
                </section>
              </div>
            );
          })()}

          {/* OPEN SOURCE VIEW */}
          {activeNav === 'opensource' && (() => {
            const STATUS_META = {
              pending: {
                label: 'To check',
                icon: 'schedule',
                badgeCls: 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container',
              },
              checked: {
                label: 'Checked',
                icon: 'visibility',
                badgeCls: 'bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary',
              },
              installed: {
                label: 'Installed',
                icon: 'download_done',
                badgeCls: 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container',
              },
              not_useful: {
                label: 'Not useful',
                icon: 'block',
                badgeCls: 'bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container',
              },
            };

            const totalOss = openSourceApps.length;
            const pendingCount = openSourceApps.filter(a => a.status === 'pending').length;
            const checkedCount = openSourceApps.filter(a => a.status === 'checked').length;
            const installedCount = openSourceApps.filter(a => a.status === 'installed').length;
            const notUsefulCount = openSourceApps.filter(a => a.status === 'not_useful').length;

            const normalizedQuery = ossSearch.trim().toLowerCase();
            const filteredOss = openSourceApps.filter(app => {
              const statusOk = ossFilterStatus === 'all' || app.status === ossFilterStatus;
              if (!statusOk) return false;
              if (!normalizedQuery) return true;
              return (
                (app.name || '').toLowerCase().includes(normalizedQuery) ||
                (app.purpose || '').toLowerCase().includes(normalizedQuery) ||
                (app.description || '').toLowerCase().includes(normalizedQuery)
              );
            });

            function resetOssForm() {
              setEditingOssId(null);
              setOssNameInput('');
              setOssPurposeInput('');
              setOssLinkInput('');
              setOssStatusInput('pending');
              setOssDescInput('');
            }

            function handleSaveOss(e) {
              if (e) e.preventDefault();
              const name = ossNameInput.trim();
              if (!name) {
                showToast('Please enter a name');
                return;
              }
              const rawLink = ossLinkInput.trim();
              const safeLink = rawLink
                ? (/^https?:\/\//i.test(rawLink) ? rawLink : `https://${rawLink}`)
                : '';
              const description = ossStatusInput === 'not_useful' ? ossDescInput.trim() : '';

              if (editingOssId) {
                setOpenSourceApps(prev =>
                  prev.map(app =>
                    app.id === editingOssId
                      ? {
                          ...app,
                          name,
                          purpose: ossPurposeInput.trim(),
                          link: safeLink,
                          status: ossStatusInput,
                          description,
                          updatedAt: todayDateKey,
                        }
                      : app
                  )
                );
                showToast(`Updated "${name}"`);
              } else {
                const newEntry = {
                  id: `oss-${Date.now()}`,
                  name,
                  purpose: ossPurposeInput.trim(),
                  link: safeLink,
                  status: ossStatusInput,
                  description,
                  createdAt: todayDateKey,
                };
                setOpenSourceApps(prev => [newEntry, ...prev]);
                showToast(`Saved "${name}" to Open Source`);
              }
              resetOssForm();
            }

            function handleEditOss(app) {
              setEditingOssId(app.id);
              setOssNameInput(app.name || '');
              setOssPurposeInput(app.purpose || '');
              setOssLinkInput(app.link || '');
              setOssStatusInput(app.status || 'pending');
              setOssDescInput(app.description || '');
            }

            function handleSetOssStatus(app, nextStatus) {
              if (nextStatus === 'not_useful' && app.status !== 'not_useful') {
                setNotUsefulPromptId(app.id);
                setNotUsefulDraftDesc(app.description || '');
                return;
              }
              if (notUsefulPromptId === app.id) {
                setNotUsefulPromptId(null);
                setNotUsefulDraftDesc('');
              }
              setOpenSourceApps(prev =>
                prev.map(item =>
                  item.id === app.id
                    ? {
                        ...item,
                        status: nextStatus,
                        description: nextStatus === 'not_useful' ? item.description : '',
                        updatedAt: todayDateKey,
                      }
                    : item
                )
              );
              showToast(`Marked as ${STATUS_META[nextStatus]?.label || nextStatus}`);
            }

            function handleConfirmNotUseful(app) {
              const desc = notUsefulDraftDesc.trim();
              setOpenSourceApps(prev =>
                prev.map(item =>
                  item.id === app.id
                    ? { ...item, status: 'not_useful', description: desc, updatedAt: todayDateKey }
                    : item
                )
              );
              setNotUsefulPromptId(null);
              setNotUsefulDraftDesc('');
              showToast(`Moved "${app.name}" to Not useful`);
            }

            function handleDeleteOss(app) {
              setOpenSourceApps(prev => prev.filter(item => item.id !== app.id));
              if (editingOssId === app.id) resetOssForm();
              showToast(`Removed "${app.name}"`);
            }

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                {/* Hero Banner */}
                <header className="relative overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg shadow-sm">
                  <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full opacity-35 dark:opacity-20" viewBox="0 0 900 200" preserveAspectRatio="none">
                    <circle cx="800" cy="40" r="105" className="fill-light-surface-variant dark:fill-dark-surface-variant anim-drift" />
                    <circle cx="670" cy="180" r="70" className="fill-light-success-container dark:fill-dark-success-container anim-drift-reverse" />
                  </svg>

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-xs max-w-xl">
                      <span className="inline-flex w-fit items-center gap-1.5 px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm">
                        <span className="material-symbols-outlined text-[14px]">code</span>
                        OPEN SOURCE LIBRARY
                      </span>
                      <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface">
                        Open Source
                      </h1>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Track tools you discover — their purpose, what they do, how useful they are, and whether you checked, installed, or skipped them.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm shrink-0">
                      {[
                        { label: 'To check', value: pendingCount, tone: 'text-light-on-surface dark:text-dark-on-surface' },
                        { label: 'Checked', value: checkedCount, tone: 'text-light-primary dark:text-dark-primary' },
                        { label: 'Installed', value: installedCount, tone: 'text-light-success dark:text-dark-success' },
                        { label: 'Not useful', value: notUsefulCount, tone: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
                      ].map(stat => (
                        <div
                          key={stat.label}
                          className="px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-center min-w-[84px]"
                        >
                          <div className={`font-headline text-headline-md tabular-nums ${stat.tone}`}>{stat.value}</div>
                          <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                  {/* Add / Edit Form */}
                  <form
                    onSubmit={handleSaveOss}
                    className="lg:col-span-5 p-gutter-lg rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {editingOssId ? 'Edit tool' : 'Add tool'}
                      </h2>
                      {editingOssId && (
                        <button
                          type="button"
                          onClick={resetOssForm}
                          className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Name *</label>
                      <input
                        type="text"
                        value={ossNameInput}
                        onChange={e => setOssNameInput(e.target.value)}
                        placeholder="e.g. Excalidraw, Obsidian, Syncthing"
                        className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Purpose</label>
                      <input
                        type="text"
                        value={ossPurposeInput}
                        onChange={e => setOssPurposeInput(e.target.value)}
                        placeholder="e.g. Whiteboard & diagrams"
                        className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Link (optional)</label>
                      <input
                        type="text"
                        value={ossLinkInput}
                        onChange={e => setOssLinkInput(e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Status</label>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(STATUS_META).map(([key, meta]) => {
                          const active = ossStatusInput === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setOssStatusInput(key)}
                              className={`inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full font-label text-label-sm border transition-all cursor-pointer ${
                                active
                                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                                  : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                              }`}
                            >
                              <span className="material-symbols-outlined text-[14px]">{meta.icon}</span>
                              {meta.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {ossStatusInput === 'not_useful' && (
                      <div className="flex flex-col gap-1">
                        <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">What it does</label>
                        <textarea
                          rows={3}
                          value={ossDescInput}
                          onChange={e => setOssDescInput(e.target.value)}
                          placeholder="Describe what this tool does and why it wasn't useful..."
                          className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary resize-y"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">{editingOssId ? 'save' : 'add'}</span>
                      {editingOssId ? 'Save changes' : 'Save tool'}
                    </button>
                  </form>

                  {/* Saved Open Source Tools List */}
                  <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                    {/* Filter & Search Bar */}
                    <div className="p-gutter-sm rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                      <div className="flex flex-wrap items-center gap-1">
                        {[
                          { key: 'all', label: `All (${totalOss})` },
                          { key: 'pending', label: `To check (${pendingCount})` },
                          { key: 'checked', label: `Checked (${checkedCount})` },
                          { key: 'installed', label: `Installed (${installedCount})` },
                          { key: 'not_useful', label: `Not useful (${notUsefulCount})` },
                        ].map(tab => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setOssFilterStatus(tab.key)}
                            className={`px-gutter-sm py-1 rounded-full font-label text-label-sm transition-all cursor-pointer ${
                              ossFilterStatus === tab.key
                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={ossSearch}
                        onChange={e => setOssSearch(e.target.value)}
                        placeholder="Search tools..."
                        className="min-w-[160px] flex-1 sm:flex-none rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-1 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                      />
                    </div>

                    {filteredOss.length === 0 ? (
                      <div className="p-gutter-xl rounded-xl border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-gutter-xs">
                        <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant dark:text-dark-on-surface-variant">code</span>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {openSourceApps.length === 0
                            ? 'No open-source tools saved yet. Add one using the form.'
                            : 'No tools match the current filter.'}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-gutter-md">
                        {filteredOss.map(app => {
                          const meta = STATUS_META[app.status] || STATUS_META.checked;
                          return (
                            <article
                              key={app.id}
                              className="p-gutter-lg rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                                <div className="flex flex-col min-w-0">
                                  <div className="flex flex-wrap items-center gap-gutter-xs">
                                    <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">{app.name}</h3>
                                    <span className={`inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${meta.badgeCls}`}>
                                      <span className="material-symbols-outlined text-[13px]">{meta.icon}</span>
                                      {meta.label}
                                    </span>
                                  </div>
                                  {app.purpose && (
                                    <span className="font-label text-label-sm text-light-primary dark:text-dark-primary mt-0.5">{app.purpose}</span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                  {app.link && (
                                    <a
                                      href={app.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Open ${app.name}`}
                                      className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-primary dark:text-dark-primary hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
                                    >
                                      <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                                      Link
                                    </a>
                                  )}
                                  <button
                                    type="button"
                                    aria-label={`Edit ${app.name}`}
                                    onClick={() => handleEditOss(app)}
                                    className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">edit</span>
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Delete ${app.name}`}
                                    onClick={() => handleDeleteOss(app)}
                                    className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/40 cursor-pointer"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">delete</span>
                                  </button>
                                </div>
                              </div>

                              {app.status === 'not_useful' && app.description && (
                                <div className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                                  <div className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-0.5">What it does</div>
                                  <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap">{app.description}</p>
                                </div>
                              )}

                              {notUsefulPromptId === app.id && (
                                <div className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-error/40 dark:border-dark-error/40 flex flex-col gap-gutter-xs">
                                  <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                    Describe what it does before moving to Not useful
                                  </label>
                                  <textarea
                                    rows={2}
                                    autoFocus
                                    value={notUsefulDraftDesc}
                                    onChange={e => setNotUsefulDraftDesc(e.target.value)}
                                    placeholder="What does this tool do?"
                                    className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary resize-y"
                                  />
                                  <div className="flex items-center justify-end gap-gutter-xs">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setNotUsefulPromptId(null);
                                        setNotUsefulDraftDesc('');
                                      }}
                                      className="px-gutter-sm py-1 rounded-full font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleConfirmNotUseful(app)}
                                      className="px-gutter-sm py-1 rounded-full bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container font-label text-label-sm cursor-pointer"
                                    >
                                      Move to Not useful
                                    </button>
                                  </div>
                                </div>
                              )}

                              {/* One-click Status Switcher */}
                              <div className="pt-gutter-xs border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-wrap items-center justify-between gap-gutter-xs">
                                <div className="flex flex-wrap items-center gap-1">
                                  {Object.entries(STATUS_META).map(([key, sm]) => (
                                    <button
                                      key={key}
                                      type="button"
                                      onClick={() => handleSetOssStatus(app, key)}
                                      className={`px-2 py-0.5 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                                        app.status === key
                                          ? sm.badgeCls
                                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                                      }`}
                                    >
                                      {sm.label}
                                    </button>
                                  ))}
                                </div>
                                {app.createdAt && (
                                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                                    {app.createdAt}
                                  </span>
                                )}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* JOURNAL VIEW */}
          {activeNav === 'journal' && (() => {
            const STICKER_CATALOG = [
              { emoji: '☀️', label: 'Bright', detail: 'Sunny, upbeat energy' },
              { emoji: '🌿', label: 'Grounded', detail: 'Calm & present' },
              { emoji: '☕', label: 'Slow sip', detail: 'Unrushed morning' },
              { emoji: '🎯', label: 'Locked in', detail: 'Deep focus flow' },
              { emoji: '✨', label: 'Small win', detail: 'Light & proud' },
              { emoji: '🔥', label: 'Momentum', detail: 'High output' },
              { emoji: '📚', label: 'Cozy read', detail: 'Quiet pages' },
              { emoji: '⚡', label: 'Charged', detail: 'Fresh burst' },
              { emoji: '⭐', label: 'Highlight', detail: 'Standout moment' },
              { emoji: '💪', label: 'Strong', detail: 'Moved my body' },
              { emoji: '❤️', label: 'Warmth', detail: 'Felt connected' },
              { emoji: '😊', label: 'Content', detail: 'Easy smile' },
              { emoji: '🌙', label: 'Unwind', detail: 'Restful evening' },
              { emoji: '🎉', label: 'Celebrate', detail: 'Milestone reached' },
              { emoji: '😴', label: 'Drained', detail: 'Low battery today' },
              { emoji: '😓', label: 'Tough day', detail: 'Harder than expected' },
              { emoji: '🌧️', label: 'Heavy', detail: 'Cloudy mood' },
              { emoji: '😤', label: 'Frustrated', detail: 'Something felt off' },
              { emoji: '🤯', label: 'Overwhelmed', detail: 'Too much at once' },
              { emoji: '💭', label: 'Overthinking', detail: 'Busy mind' },
              { emoji: '🩹', label: 'Recovering', detail: 'Taking it easy' },
            ];
            const getStickerMeta = (emoji) => STICKER_CATALOG.find(s => s.emoji === emoji) || { emoji, label: 'Moment', detail: 'Stamped today' };
            const WORD_SPARKS = [
              { sticker: '☕', label: 'Slow morning', phrase: 'Started slow with a warm cup and no rush.' },
              { sticker: '🎯', label: 'Deep flow', phrase: 'Got into a steady groove on what mattered today.' },
              { sticker: '🌿', label: 'Fresh air', phrase: 'Stepped outside and felt my head clear up.' },
              { sticker: '✨', label: 'Small win', phrase: 'A tiny win that made the whole day feel lighter.' },
              { sticker: '📚', label: 'Good read', phrase: 'A few quiet pages that stuck with me.' },
              { sticker: '❤️', label: 'Grateful', phrase: 'Grateful for a small moment of kindness today.' },
              { sticker: '😓', label: 'Rough day', phrase: 'Today was heavy and I just need to get it out.' },
              { sticker: '😴', label: 'Low energy', phrase: 'Running on empty today — keeping things minimal.' },
              { sticker: '🤯', label: 'Too much', phrase: 'Felt overwhelmed by everything piling up today.' },
              { sticker: '💭', label: 'On my mind', phrase: 'Something kept looping in my head today.' },
            ];
            const WEEK_STICKERS = currentWeekDates.map(dt => {
              const dtKey = getDateKey(dt);
              const dNum = dt.getDate();
              const isToday = dtKey === todayDateKey;
              return {
                dateKey: dtKey,
                day: dt.toLocaleDateString('en-US', { weekday: 'long' }),
                short: String(dNum),
                sticker: isToday ? (selectedStickers[0] || dayMoods[dNum] || '🎯') : (dayMoods[dNum] || ''),
                isToday,
              };
            });
            const weekRangeLabel = (() => {
              const first = currentWeekDates[0];
              const last = currentWeekDates[currentWeekDates.length - 1];
              const fm = first.toLocaleDateString('en-US', { month: 'short' });
              const lm = last.toLocaleDateString('en-US', { month: 'short' });
              return fm === lm ? `${fm} ${first.getDate()} — ${last.getDate()}` : `${fm} ${first.getDate()} — ${lm} ${last.getDate()}`;
            })();
            const filteredJournalEntries = journalFilterDateKey
              ? journalEntries.filter(entry => getEntryDateKey(entry) === journalFilterDateKey)
              : journalEntries;
            const wordCount = journalInput.trim() ? journalInput.trim().split(/\s+/).length : 0;
            const toggleSticker = (emoji) => {
              setSelectedStickers(prev => {
                if (prev.includes(emoji)) {
                  return prev.filter(s => s !== emoji);
                }
                if (prev.length >= 3) {
                  return [...prev.slice(1), emoji];
                }
                return [...prev, emoji];
              });
            };
            const readImageFile = (file, onDone) => {
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => {
                if (typeof reader.result === 'string') onDone(reader.result);
              };
              reader.readAsDataURL(file);
            };
            const handleSaveJournal = () => {
              const trimmedText = journalInput.trim();
              const trimmedTitle = journalTitleInput.trim();
              if (!trimmedText && !trimmedTitle && !journalImageInput) return;
              const stickersToSave = selectedStickers.length ? [...selectedStickers] : ['✨'];
              setJournalEntries(prev => [
                {
                  id: `j-${Date.now()}`,
                  dateKey: todayDateKey,
                  date: `Today • ${timeString.slice(0, 5)}`,
                  dayLabel: now.toLocaleDateString('en-US', { weekday: 'long' }),
                  mood: selectedMood,
                  stickers: stickersToSave,
                  title: trimmedTitle,
                  text: trimmedText || trimmedTitle || 'Captured a moment from today.',
                  image: journalImageInput || '',
                },
                ...prev,
              ]);
              if (stickersToSave[0]) {
                setDayMoods(prev => ({ ...prev, [now.getDate()]: stickersToSave[0] }));
              }
              setJournalTitleInput('');
              setJournalInput('');
              setJournalImageInput('');
              showToast('Stamped & saved to your journal');
            };
            const startEditingEntry = (entry) => {
              setEditingJournalId(entry.id);
              setEditJournalDraft({
                title: entry.title || '',
                text: entry.text || '',
                mood: entry.mood || 'Focused',
                stickers: entry.stickers && entry.stickers.length ? [...entry.stickers] : ['✨'],
                image: entry.image || '',
              });
            };
            const saveEditedEntry = () => {
              if (!editingJournalId) return;
              setJournalEntries(prev => prev.map(item => {
                if (item.id !== editingJournalId) return item;
                const trimmedText = editJournalDraft.text.trim();
                const trimmedTitle = editJournalDraft.title.trim();
                return {
                  ...item,
                  title: trimmedTitle,
                  text: trimmedText || trimmedTitle || item.text,
                  mood: editJournalDraft.mood,
                  stickers: editJournalDraft.stickers.length ? editJournalDraft.stickers : ['✨'],
                  image: editJournalDraft.image || '',
                };
              }));
              setEditingJournalId(null);
              showToast('Updated journal page');
            };

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                <header className="flex flex-wrap items-end justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tracking-wider" data-design-text-token="label-sm">DAILY PAGES</span>
                    <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">Journal</h1>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">Stamp today with labeled stickers, a few honest words, and an optional photo — no rules, no pressure.</p>
                  </div>
                  <div className="flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                    <span className="text-body-md leading-none" aria-hidden="true">{selectedStickers.join(' ') || '✨'}</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{todayWeekdayLong}, {todayShortLabel}</span>
                  </div>
                </header>

                {/* Top Bento: Energetic Sticker & Little Words Composer + Live Sticker Card Preview */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                  {/* Left: Interactive Sticker & Little Words Composer */}
                  <section className="lg:col-span-7 p-gutter-lg rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                    {/* 1. Detailed Sticker Tray */}
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-sm">1. Pick up to 3 stickers for today</span>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{selectedStickers.length} / 3 stamped</span>
                      </div>
                      <div className="flex flex-wrap gap-2 p-gutter-sm rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                        {STICKER_CATALOG.map((item, idx) => {
                          const isPicked = selectedStickers.includes(item.emoji);
                          const tiltClass = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';
                          return (
                            <button
                              key={item.emoji}
                              type="button"
                              title={`${item.label} — ${item.detail}`}
                              aria-label={`${item.label}: ${item.detail}`}
                              aria-pressed={isPicked}
                              onClick={() => toggleSticker(item.emoji)}
                              className={`inline-flex items-center gap-1.5 px-gutter-sm py-1.5 rounded-xl transition-all duration-state-change cursor-pointer ${
                                isPicked
                                  ? `bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm ${tiltClass} ring-2 ring-light-primary/25 dark:ring-dark-primary/25`
                                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/70 dark:border-dark-outline-variant/70 hover:border-light-primary/60 dark:hover:border-dark-primary/60'
                              }`}
                            >
                              <span className="text-[18px] leading-none" aria-hidden="true">{item.emoji}</span>
                              <span className="font-label text-label-sm" data-design-text-token="label-sm">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      {selectedStickers.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {selectedStickers.map(em => {
                            const meta = getStickerMeta(em);
                            return (
                              <span key={`meta-${em}`} className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full bg-light-surface-variant/60 dark:bg-dark-surface-variant/60 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">
                                <span aria-hidden="true">{meta.emoji}</span>
                                <span>{meta.label}: {meta.detail}</span>
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* 2. Vibe / Mood */}
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-sm">2. How did today feel?</span>
                      <div className="flex flex-wrap items-center gap-gutter-xs">
                        {MOOD_OPTIONS.map(mood => (
                          <button
                            key={mood}
                            type="button"
                            onClick={() => setSelectedMood(mood)}
                            className={`px-gutter-md py-1.5 rounded-full font-label text-label-md transition-all duration-state-change cursor-pointer ${
                              selectedMood === mood
                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                                : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-primary dark:hover:border-dark-primary'
                            }`}
                          >
                            <span data-design-text-token="label-md">{mood}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 3. Little Words Sparks */}
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-sm">3. Add a little spark (tap to drop into your note)</span>
                      <div className="flex flex-wrap gap-1.5">
                        {WORD_SPARKS.map(spark => (
                          <button
                            key={spark.label}
                            type="button"
                            onClick={() => {
                              if (!journalTitleInput.trim()) setJournalTitleInput(spark.label);
                              setJournalInput(prev => prev.trim() ? `${prev.trim()} ${spark.phrase}` : spark.phrase);
                              if (!selectedStickers.includes(spark.sticker)) {
                                toggleSticker(spark.sticker);
                              }
                            }}
                            className="inline-flex items-center gap-1.5 px-gutter-sm py-1 rounded-full bg-light-surface-variant/70 dark:bg-dark-surface-variant/70 text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors cursor-pointer"
                          >
                            <span className="text-body-sm leading-none" aria-hidden="true">{spark.sticker}</span>
                            <span className="font-label text-label-sm" data-design-text-token="label-sm">{spark.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 4. Short Title, Cozy Description & Optional Day Photo */}
                    <div className="flex flex-col gap-gutter-sm">
                      <input
                        type="text"
                        value={journalTitleInput}
                        onChange={e => setJournalTitleInput(e.target.value)}
                        placeholder="Give today a short title (optional)..."
                        className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-gutter-sm font-title text-title-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                      />
                      <textarea
                        rows={3}
                        value={journalInput}
                        onChange={e => setJournalInput(e.target.value)}
                        onKeyDown={e => {
                          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                            e.preventDefault();
                            handleSaveJournal();
                          }
                        }}
                        placeholder="Write a few little words about today — a tiny win, a thought, or how it felt..."
                        className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                      />

                      {/* Optional 1 image for the day */}
                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-dashed border-light-outline-variant dark:border-dark-outline-variant">
                        {journalImageInput ? (
                          <div className="flex items-center justify-between gap-gutter-sm w-full">
                            <div className="flex items-center gap-gutter-sm min-w-0">
                              <img src={journalImageInput} alt="Day journal attachment" className="w-12 h-12 rounded-md object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0" />
                              <div className="flex flex-col min-w-0">
                                <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-sm">Photo attached for today</span>
                                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">1 photo max per day</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setJournalImageInput('')}
                              className="px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                            >
                              <span data-design-text-token="label-sm">Remove</span>
                            </button>
                          </div>
                        ) : (
                          <label className="flex items-center justify-between gap-gutter-sm w-full cursor-pointer">
                            <div className="flex items-center gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              <span className="material-symbols-outlined text-[18px]">add_photo_alternate</span>
                              <span className="font-body text-body-sm" data-design-text-token="body-sm">Add one photo for today (optional)</span>
                            </div>
                            <span className="px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="label-sm">Choose image</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={e => {
                                const file = e.target.files && e.target.files[0];
                                readImageFile(file, (url) => setJournalImageInput(url));
                                e.target.value = '';
                              }}
                            />
                          </label>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                          {wordCount === 0 ? 'Even 5 words is plenty' : `${wordCount} ${wordCount === 1 ? 'word' : 'words'}`}
                        </span>
                        <button
                          type="button"
                          onClick={handleSaveJournal}
                          className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                          <span data-design-text-token="label-md">Stamp &amp; save page</span>
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* Right: Live Sticker Card Preview + Week in Stickers */}
                  <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                    {/* Live Sticker Card Preview */}
                    <section className="relative overflow-hidden p-gutter-lg rounded-xl bg-light-primary text-light-on-primary dark:bg-dark-primary-container dark:text-dark-on-primary-container shadow-md flex flex-col gap-gutter-md">
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-label text-label-sm opacity-80" data-design-text-token="label-sm">TODAY&apos;S STICKER CARD</span>
                          <span className="font-headline text-title-lg" data-design-text-token="title-lg">{todayWeekdayLong}, {todayShortLabel}</span>
                        </div>
                        <span className="px-gutter-sm py-1 rounded-full bg-light-on-primary/15 dark:bg-dark-on-primary-container/15 font-label text-label-sm" data-design-text-token="label-sm">{selectedMood}</span>
                      </div>

                      {/* Stamped Stickers Cluster with Labels */}
                      <div className="flex flex-wrap items-center gap-2 py-gutter-xs">
                        {(selectedStickers.length ? selectedStickers : ['✨']).map((st, idx) => {
                          const meta = getStickerMeta(st);
                          return (
                            <div
                              key={`${st}-${idx}`}
                              className={`px-gutter-sm py-2 rounded-2xl bg-light-on-primary/15 dark:bg-dark-on-primary-container/15 backdrop-blur-sm border border-light-on-primary/25 dark:border-dark-on-primary-container/25 flex items-center gap-1.5 shadow-sm ${
                                idx === 0 ? '-rotate-2' : idx === 1 ? 'rotate-2' : '-rotate-1'
                              }`}
                            >
                              <span className="text-[22px] leading-none" aria-hidden="true">{meta.emoji}</span>
                              <span className="font-label text-label-sm" data-design-text-token="label-sm">{meta.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      {journalImageInput && (
                        <div className="rounded-lg overflow-hidden border border-light-on-primary/20 dark:border-dark-on-primary-container/20">
                          <img src={journalImageInput} alt="Today's journal photo preview" className="w-full h-36 object-cover" />
                        </div>
                      )}

                      <div className="flex flex-col gap-1 pt-gutter-xs border-t border-light-on-primary/20 dark:border-dark-on-primary-container/20">
                        <span className="font-title text-title-md" data-design-text-token="title-md">
                          {journalTitleInput.trim() || 'A fresh page for today'}
                        </span>
                        <p className="font-body text-body-sm opacity-90 line-clamp-3" data-design-text-token="body-sm">
                          {journalInput.trim() || 'Pick a few stickers, add a sentence or two, or attach a photo — your card updates live right here.'}
                        </p>
                      </div>
                    </section>

                    {/* Week in Stickers (Visual Diary — no streaks, no badges) */}
                    <section className="p-gutter-lg rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">This week in stickers</span>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{weekRangeLabel}</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5">
                        {WEEK_STICKERS.map(item => {
                          const isFiltered = journalFilterDateKey === item.dateKey;
                          return (
                            <button
                              key={item.dateKey}
                              type="button"
                              onClick={() => {
                                setJournalFilterDateKey(prev => (prev === item.dateKey ? '' : item.dateKey));
                                setSelectedDateKey(item.dateKey);
                                setSelectedDay(Number(item.short));
                              }}
                              className={`flex flex-col items-center gap-1 py-gutter-xs px-1 rounded-lg border cursor-pointer transition-all ${
                                isFiltered
                                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                                  : item.isToday
                                    ? 'bg-light-surface-variant/60 dark:bg-dark-surface-variant/60 border-light-primary dark:border-dark-primary'
                                    : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant/50 dark:border-dark-outline-variant/50 hover:border-light-primary dark:hover:border-dark-primary'
                              }`}
                            >
                              <span className={`font-label text-label-sm ${isFiltered ? 'opacity-90' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}`} data-design-text-token="label-sm">{item.day.slice(0, 3)}</span>
                              <span className="text-[20px] leading-none h-6 flex items-center justify-center" aria-hidden="true">{item.sticker || '·'}</span>
                              <span className={`font-label text-label-sm tabular-nums ${isFiltered ? 'opacity-90' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}`} data-design-text-token="label-sm">{item.short}</span>
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  </div>
                </div>

                {/* Past Journal Pages Grid */}
                <section className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-lg">Your pages</h2>
                      {journalFilterDateKey && (
                        <button
                          type="button"
                          onClick={() => setJournalFilterDateKey('')}
                          className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary cursor-pointer"
                        >
                          Showing {(parseDateKeyLocal(journalFilterDateKey) || now).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ×
                        </button>
                      )}
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{filteredJournalEntries.length} saved</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                    {filteredJournalEntries.map(entry => {
                      const entryStickers = entry.stickers && entry.stickers.length ? entry.stickers : ['✨'];
                      const isEditing = editingJournalId === entry.id;

                      if (isEditing) {
                        return (
                          <article
                            key={entry.id}
                            className="p-gutter-lg rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary flex flex-col gap-gutter-sm"
                          >
                            <div className="flex items-center justify-between gap-gutter-sm">
                              <span className="font-title text-title-sm text-light-primary dark:text-dark-primary" data-design-text-token="title-sm">Editing page • {formatJournalDateLabel(entry, todayDateKey)}</span>
                              <button
                                type="button"
                                onClick={() => setEditingJournalId(null)}
                                className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                              >
                                <span data-design-text-token="label-sm">Cancel</span>
                              </button>
                            </div>

                            {/* Edit stickers */}
                            <div className="flex flex-wrap gap-1.5">
                              {STICKER_CATALOG.map(item => {
                                const active = editJournalDraft.stickers.includes(item.emoji);
                                return (
                                  <button
                                    key={`edit-${entry.id}-${item.emoji}`}
                                    type="button"
                                    onClick={() => {
                                      setEditJournalDraft(prev => {
                                        const exists = prev.stickers.includes(item.emoji);
                                        if (exists) return { ...prev, stickers: prev.stickers.filter(s => s !== item.emoji) };
                                        if (prev.stickers.length >= 3) return { ...prev, stickers: [...prev.stickers.slice(1), item.emoji] };
                                        return { ...prev, stickers: [...prev.stickers, item.emoji] };
                                      });
                                    }}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-label text-label-sm cursor-pointer ${
                                      active
                                        ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant/60 dark:border-dark-outline-variant/60'
                                    }`}
                                  >
                                    <span aria-hidden="true">{item.emoji}</span>
                                    <span data-design-text-token="label-sm">{item.label}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Edit mood */}
                            <div className="flex flex-wrap gap-1.5">
                              {MOOD_OPTIONS.map(mood => (
                                <button
                                  key={`edit-mood-${mood}`}
                                  type="button"
                                  onClick={() => setEditJournalDraft(prev => ({ ...prev, mood }))}
                                  className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm cursor-pointer ${
                                    editJournalDraft.mood === mood
                                      ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                                      : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                                  }`}
                                >
                                  <span data-design-text-token="label-sm">{mood}</span>
                                </button>
                              ))}
                            </div>

                            <input
                              type="text"
                              value={editJournalDraft.title}
                              onChange={e => setEditJournalDraft(prev => ({ ...prev, title: e.target.value }))}
                              placeholder="Short title (optional)..."
                              className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1.5 font-title text-title-sm text-light-on-surface dark:text-dark-on-surface"
                            />
                            <textarea
                              rows={3}
                              value={editJournalDraft.text}
                              onChange={e => setEditJournalDraft(prev => ({ ...prev, text: e.target.value }))}
                              className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                            />

                            {/* Edit optional photo */}
                            <div className="flex items-center justify-between gap-gutter-sm p-gutter-xs rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-dashed border-light-outline-variant dark:border-dark-outline-variant">
                              {editJournalDraft.image ? (
                                <div className="flex items-center justify-between gap-gutter-sm w-full">
                                  <img src={editJournalDraft.image} alt="Edited day attachment" className="w-10 h-10 rounded object-cover" />
                                  <button
                                    type="button"
                                    onClick={() => setEditJournalDraft(prev => ({ ...prev, image: '' }))}
                                    className="font-label text-label-sm text-light-secondary dark:text-dark-secondary cursor-pointer"
                                  >
                                    <span data-design-text-token="label-sm">Remove photo</span>
                                  </button>
                                </div>
                              ) : (
                                <label className="flex items-center justify-between gap-gutter-sm w-full cursor-pointer px-1">
                                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Add optional photo</span>
                                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">Choose image</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={e => {
                                      const file = e.target.files && e.target.files[0];
                                      readImageFile(file, (url) => setEditJournalDraft(prev => ({ ...prev, image: url })));
                                      e.target.value = '';
                                    }}
                                  />
                                </label>
                              )}
                            </div>

                            <div className="flex justify-end gap-gutter-xs">
                              <button
                                type="button"
                                onClick={saveEditedEntry}
                                className="px-gutter-md py-1.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                              >
                                <span data-design-text-token="label-sm">Save changes</span>
                              </button>
                            </div>
                          </article>
                        );
                      }

                      return (
                        <article
                          key={entry.id}
                          className="p-gutter-lg rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm hover:border-light-primary/60 dark:hover:border-dark-primary/60 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-gutter-sm">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {entryStickers.map((st, idx) => {
                                const meta = getStickerMeta(st);
                                return (
                                  <span
                                    key={`${entry.id}-${st}-${idx}`}
                                    title={meta.detail}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 ${
                                      idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                                    }`}
                                  >
                                    <span className="text-[16px] leading-none" aria-hidden="true">{meta.emoji}</span>
                                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">{meta.label}</span>
                                  </span>
                                );
                              })}
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">{entry.mood}</span>
                              <button
                                type="button"
                                aria-label="Edit entry"
                                onClick={() => startEditingEntry(entry)}
                                className="w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[16px]">edit</span>
                              </button>
                              <button
                                type="button"
                                aria-label="Delete entry"
                                onClick={() => {
                                  setJournalEntries(prev => prev.filter(item => item.id !== entry.id));
                                  showToast('Removed journal page');
                                }}
                                className="w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[16px]">close</span>
                              </button>
                            </div>
                          </div>

                          {entry.image && (
                            <div className="rounded-lg overflow-hidden border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                              <img src={entry.image} alt={entry.title || 'Journal day photo'} className="w-full h-44 object-cover" />
                            </div>
                          )}

                          <div className="flex flex-col gap-1">
                            {entry.title && (
                              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">{entry.title}</h3>
                            )}
                            <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="body-md">{entry.text}</p>
                          </div>

                          <div className="pt-gutter-xs border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-between gap-gutter-sm">
                            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums" data-design-text-token="label-sm">{formatJournalDateLabel(entry, todayDateKey)}</span>
                            <div className="flex items-center gap-1">
                              {['❤️', '✨', '🌿'].map(quickSt => (
                                <button
                                  key={quickSt}
                                  type="button"
                                  aria-label={`Stamp ${quickSt} on entry`}
                                  onClick={() => {
                                    setJournalEntries(prev => prev.map(item => {
                                      if (item.id !== entry.id) return item;
                                      const current = item.stickers || [];
                                      if (current.includes(quickSt)) return item;
                                      return { ...item, stickers: [...current.slice(-2), quickSt] };
                                    }));
                                  }}
                                  className="w-6 h-6 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-[13px] opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                                >
                                  <span aria-hidden="true">{quickSt}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              </div>
            );
          })()}

          {/* AI CREDITS TRACKER VIEW */}
          {activeNav === 'credits' && (() => {
            function formatResetCountdown(isoStr) {
              if (!isoStr) return 'No reset set';
              const target = new Date(isoStr).getTime();
              if (!Number.isFinite(target)) return 'Invalid time';
              const diff = target - now.getTime();
              if (diff <= 0) return 'Resetting now...';
              const totalSec = Math.floor(diff / 1000);
              const days = Math.floor(totalSec / 86400);
              const hrs = Math.floor((totalSec % 86400) / 3600);
              const mins = Math.floor((totalSec % 3600) / 60);
              const secs = totalSec % 60;
              if (days > 0) return `${days}d ${hrs}h ${mins}m left`;
              if (hrs > 0) return `${hrs}h ${mins}m left`;
              return `${mins}m ${String(secs).padStart(2, '0')}s left`;
            }

            function formatResetDateLabel(isoStr) {
              if (!isoStr) return '';
              const d = new Date(isoStr);
              if (Number.isNaN(d.getTime())) return '';
              return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
            }

            function getPctTone(pct) {
              if (pct >= 60) {
                return {
                  bar: 'bg-light-success dark:bg-dark-success',
                  pill: 'bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container',
                };
              }
              if (pct >= 25) {
                return {
                  bar: 'bg-light-warning dark:bg-dark-warning',
                  pill: 'bg-light-warning-container text-light-on-warning-container dark:bg-dark-warning-container dark:text-dark-on-warning-container',
                };
              }
              return {
                bar: 'bg-light-error dark:bg-dark-error',
                pill: 'bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container',
              };
            }

            function handleAddCreditAccount(e) {
              if (e) e.preventDefault();
              const email = creditEmailInput.trim();
              if (!email) {
                showToast('Please enter an email ID');
                return;
              }
              const model = creditModelInput.trim();
              if (!model) {
                showToast('Please enter a model / tool name');
                return;
              }
              const pct = Math.max(0, Math.min(100, Number(creditPctInput) || 0));
              const parsedResetAt = parseResetDurationInput(creditResetInput);
              if (creditResetInput.trim() && parsedResetAt === null) {
                showToast('Use format like "6d 5h", "12h", or "30m"');
                return;
              }
              const record = {
                id: `cred-${Date.now()}`,
                email,
                model,
                remainingPct: pct,
                resetAt: parsedResetAt || '',
                notes: creditNotesInput.trim(),
                lastResetAt: '',
                justReset: false,
                isActive: false,
              };
              setAiCredits(prev => [record, ...prev]);
              setCreditEmailInput('');
              setCreditModelInput('');
              setCreditPctInput(100);
              setCreditResetInput('');
              setCreditNotesInput('');
              showToast(`Added ${email} (${model})${pct === 100 && !parsedResetAt ? ' • 7d timer starts on -10%' : ''}`);
            }

            function handleSetActiveCredit(id) {
              const target = aiCredits.find(c => c.id === id);
              if (!target) return;
              const willActivate = !target.isActive;
              setAiCredits(prev =>
                prev.map(c => ({
                  ...c,
                  isActive: c.id === id ? willActivate : false,
                }))
              );
              showToast(
                willActivate
                  ? `Active now: ${target.email} (${target.model})`
                  : `Cleared active account`
              );
            }

            function handleUpdateCreditPct(id, nextPct) {
              const clamped = Math.max(0, Math.min(100, Math.round(Number(nextPct) || 0)));
              const target = aiCredits.find(c => c.id === id);
              const shouldStartTimer = Boolean(target && !target.resetAt && clamped < 100);
              const newResetAt = shouldStartTimer
                ? toLocalDateTimeInput(Date.now() + 7 * 24 * 60 * 60 * 1000)
                : '';

              setAiCredits(prev =>
                prev.map(c => {
                  if (c.id !== id) return c;
                  const nextResetAt = c.resetAt || (clamped < 100 ? newResetAt : '');
                  return {
                    ...c,
                    remainingPct: clamped,
                    resetAt: nextResetAt,
                    justReset: clamped === 100 ? c.justReset : false,
                  };
                })
              );

              if (shouldStartTimer && target) {
                showToast(`Started 7-day reset timer for ${target.email} (${target.model})`);
              }
            }

            function handleDeleteCredit(id) {
              setAiCredits(prev => prev.filter(c => c.id !== id));
              if (editingCreditId === id) setEditingCreditId(null);
              showToast('Account removed');
            }

            function handleStartEditCredit(item) {
              setEditingCreditId(item.id);
              setEditCreditDraft({
                email: item.email,
                model: item.model,
                remainingPct: item.remainingPct,
                resetAt: formatResetAsDurationInput(item.resetAt),
                notes: item.notes || '',
              });
            }

            function handleSaveEditCredit(id) {
              const email = editCreditDraft.email.trim();
              if (!email) return;
              const rawReset = String(editCreditDraft.resetAt || '').trim();
              const parsedResetAt = parseResetDurationInput(rawReset);
              if (rawReset && parsedResetAt === null) {
                showToast('Use format like "6d 5h", "12h", or "30m"');
                return;
              }
              const nextPct = Math.max(0, Math.min(100, Math.round(Number(editCreditDraft.remainingPct) || 0)));
              setAiCredits(prev =>
                prev.map(c =>
                  c.id === id
                    ? {
                        ...c,
                        email,
                        model: editCreditDraft.model.trim() || c.model,
                        remainingPct: nextPct,
                        resetAt: parsedResetAt || '',
                        notes: editCreditDraft.notes.trim(),
                      }
                    : c
                )
              );
              setEditingCreditId(null);
              showToast('Updated account');
            }

            const allModels = Array.from(
              new Set(aiCredits.map(c => String(c.model || '').trim()).filter(Boolean))
            );
            const activeCredit = aiCredits.find(c => Boolean(c.isActive)) || null;
            const availableCredits = aiCredits.filter(c => Number(c.remainingPct) > 0);
            const recentlyResetCredits = aiCredits.filter(c => Boolean(c.justReset));
            const avgCreditPct = aiCredits.length > 0
              ? Math.round(aiCredits.reduce((sum, c) => sum + (Number(c.remainingPct) || 0), 0) / aiCredits.length)
              : 0;

            const baseList = creditTab === 'available' ? availableCredits : aiCredits;
            const filteredList = baseList
              .filter(c => (creditModelFilter === 'All' ? true : c.model.toLowerCase() === creditModelFilter.toLowerCase()))
              .slice()
              .sort((a, b) => {
                if (creditSortBy === 'order') return 0;
                if (creditSortBy === 'pct-asc') return (Number(a.remainingPct) || 0) - (Number(b.remainingPct) || 0);
                if (creditSortBy === 'model-asc') return String(a.model).localeCompare(String(b.model));
                if (creditSortBy === 'reset-soon') {
                  const ta = a.resetAt ? new Date(a.resetAt).getTime() : Infinity;
                  const tb = b.resetAt ? new Date(b.resetAt).getTime() : Infinity;
                  return ta - tb;
                }
                return (Number(b.remainingPct) || 0) - (Number(a.remainingPct) || 0);
              });

            function renderCreditCard(item, showResetBadge = true) {
              const pct = Math.max(0, Math.min(100, Number(item.remainingPct) || 0));
              const tone = getPctTone(pct);
              const isEditing = editingCreditId === item.id;

              return (
                <article
                  key={item.id}
                  className={`p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border flex flex-col gap-gutter-sm transition-all ${
                    item.isActive
                      ? 'border-light-primary dark:border-dark-primary ring-1 ring-light-primary/40 dark:ring-dark-primary/40 shadow-sm'
                      : item.justReset
                        ? 'border-light-success dark:border-dark-success shadow-sm'
                        : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {isEditing ? (
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                        <input
                          type="email"
                          value={editCreditDraft.email}
                          onChange={e => setEditCreditDraft(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="Email ID"
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                        />
                        <input
                          type="text"
                          value={editCreditDraft.model}
                          onChange={e => setEditCreditDraft(prev => ({ ...prev, model: e.target.value }))}
                          placeholder="Model (e.g. Antigravity)"
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                        />
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={editCreditDraft.remainingPct}
                          onChange={e => setEditCreditDraft(prev => ({ ...prev, remainingPct: e.target.value }))}
                          placeholder="Remaining %"
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums"
                        />
                        <input
                          type="text"
                          value={editCreditDraft.resetAt}
                          onChange={e => setEditCreditDraft(prev => ({ ...prev, resetAt: e.target.value }))}
                          placeholder="Reset in (e.g. 6d 5h)"
                          aria-label="Reset in duration"
                          className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                        />
                      </div>
                      <input
                        type="text"
                        value={editCreditDraft.notes}
                        onChange={e => setEditCreditDraft(prev => ({ ...prev, notes: e.target.value }))}
                        placeholder="Notes (optional)"
                        className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                      />
                      <div className="flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => handleSaveEditCredit(item.id)}
                          className="px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCreditId(null)}
                          className="px-gutter-md py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-gutter-xs">
                            <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-sm">
                              {item.email}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-label text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                              {renderModelIcon(item.model, 20)}
                              <span>{item.model}</span>
                            </span>
                            {item.isActive && (
                              <span className="inline-flex items-center gap-1 font-label text-[11px] px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary">
                                <span className="w-1.5 h-1.5 rounded-full bg-light-on-primary dark:bg-dark-on-primary anim-pulse-dot" />
                                Active now
                              </span>
                            )}
                            {showResetBadge && item.justReset && (
                              <span className="inline-flex items-center gap-1 font-label text-[11px] px-2 py-0.5 rounded-full bg-light-success-container text-light-on-success-container dark:bg-dark-success-container dark:text-dark-on-success-container">
                                <span className="material-symbols-outlined text-[12px]">restart_alt</span>
                                Reset • Ready
                              </span>
                            )}
                          </div>
                          {item.notes && (
                            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                              {item.notes}
                            </span>
                          )}
                        </div>
                        <span className={`font-label text-label-md px-gutter-sm py-0.5 rounded-full tabular-nums shrink-0 ${tone.pill}`}>
                          {pct}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-progress-fill ${tone.bar}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      {/* Reset info + quick controls */}
                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          <span className="material-symbols-outlined text-[15px]">schedule</span>
                          {item.resetAt ? (
                            <span>
                              {formatResetCountdown(item.resetAt)} • {formatResetDateLabel(item.resetAt)}
                            </span>
                          ) : pct === 100 ? (
                            <span>7d timer starts when you press -10%</span>
                          ) : item.lastResetAt ? (
                            <span>Last reset {formatResetDateLabel(item.lastResetAt)}</span>
                          ) : (
                            <span>No reset scheduled</span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSetActiveCredit(item.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm transition-all cursor-pointer ${
                              item.isActive
                                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                                : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary'
                            }`}
                            title={item.isActive ? 'Currently active — click to clear' : 'Set as active right now'}
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              {item.isActive ? 'radio_button_checked' : 'radio_button_unchecked'}
                            </span>
                            <span>{item.isActive ? 'Active' : 'Use'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdateCreditPct(item.id, pct - 10)}
                            className="px-2 py-0.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary cursor-pointer"
                            title="Subtract 10% (starts 1-week reset timer if none set)"
                          >
                            -10%
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdateCreditPct(item.id, pct + 10)}
                            className="px-2 py-0.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary cursor-pointer"
                            title="Add 10%"
                          >
                            +10%
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStartEditCredit(item)}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant cursor-pointer"
                            aria-label={`Edit ${item.email}`}
                          >
                            <span className="material-symbols-outlined text-[15px]">edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCredit(item.id)}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/40 cursor-pointer"
                            aria-label={`Delete ${item.email}`}
                          >
                            <span className="material-symbols-outlined text-[15px]">delete</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            }

            return (
              <div className="flex flex-col gap-gutter-lg anim-enter">
                <header className="flex flex-wrap items-end justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">
                      ACCOUNTS &amp; QUOTAS
                    </span>
                    <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">
                      AI Credits
                    </h1>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Credits sections"
                    className="inline-flex items-center p-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={creditTab === 'available'}
                      onClick={() => setCreditTab('available')}
                      className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full font-label text-label-sm transition-all cursor-pointer ${
                        creditTab === 'available'
                          ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">bolt</span>
                      <span>Available ({availableCredits.length})</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={creditTab === 'all'}
                      onClick={() => setCreditTab('all')}
                      className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full font-label text-label-sm transition-all cursor-pointer ${
                        creditTab === 'all'
                          ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary shadow-sm'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">add_circle</span>
                      <span>Add &amp; All ({aiCredits.length})</span>
                    </button>
                  </div>
                </header>

                {/* Active Right Now Spotlight & Switcher */}
                {aiCredits.length > 0 && (
                  <section className="p-gutter-md sm:p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-primary/40 dark:border-dark-primary/40 flex flex-wrap items-center justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-light-surface-variant dark:bg-dark-surface-variant shrink-0">
                        {activeCredit ? renderModelIcon(activeCredit.model, 24) : (
                          <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary">radio_button_unchecked</span>
                        )}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary dark:text-dark-primary">
                          {activeCredit && <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary anim-pulse-dot" />}
                          <span>Active right now</span>
                        </span>
                        {activeCredit ? (
                          <div className="flex flex-wrap items-center gap-gutter-xs min-w-0">
                            <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
                              {activeCredit.model}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                              • {activeCredit.email} ({Math.max(0, Math.min(100, Number(activeCredit.remainingPct) || 0))}%)
                            </span>
                          </div>
                        ) : (
                          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Pick the account &amp; model you're currently using
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-xs w-full sm:w-auto">
                      {activeCredit && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleUpdateCreditPct(activeCredit.id, (Number(activeCredit.remainingPct) || 0) - 10)}
                            className="px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary cursor-pointer"
                          >
                            -10%
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdateCreditPct(activeCredit.id, (Number(activeCredit.remainingPct) || 0) + 10)}
                            className="px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary cursor-pointer"
                          >
                            +10%
                          </button>
                        </>
                      )}
                      <select
                        aria-label="Choose active account"
                        value={activeCredit ? activeCredit.id : ''}
                        onChange={e => {
                          const nextId = e.target.value;
                          if (!nextId) {
                            setAiCredits(prev => prev.map(c => ({ ...c, isActive: false })));
                            showToast('Cleared active account');
                          } else {
                            const picked = aiCredits.find(c => c.id === nextId);
                            setAiCredits(prev => prev.map(c => ({ ...c, isActive: c.id === nextId })));
                            if (picked) showToast(`Active now: ${picked.email} (${picked.model})`);
                          }
                        }}
                        className="flex-1 sm:flex-initial min-w-[200px] rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-1.5 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                      >
                        <option value="">Select active account...</option>
                        {aiCredits.map(c => (
                          <option key={c.id} value={c.id}>
                            {c.model} — {c.email} ({Math.max(0, Math.min(100, Number(c.remainingPct) || 0))}%)
                          </option>
                        ))}
                      </select>
                    </div>
                  </section>
                )}

                {/* Summary Stats */}
                <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                  <div className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Total accounts</span>
                    <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{aiCredits.length}</span>
                  </div>
                  <div className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-success dark:text-dark-success">Ready / Available</span>
                    <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{availableCredits.length}</span>
                  </div>
                  <div className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">Recently reset</span>
                    <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{recentlyResetCredits.length}</span>
                  </div>
                  <div className="p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Avg remaining</span>
                    <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">{avgCreditPct}%</span>
                  </div>
                </section>

                {/* Model Filter & Sort Bar */}
                <section className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    {['All', ...allModels].map(m => {
                      const active = creditModelFilter === m;
                      const count = m === 'All'
                        ? baseList.length
                        : baseList.filter(c => c.model.toLowerCase() === m.toLowerCase()).length;
                      if (m !== 'All' && count === 0) return null;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setCreditModelFilter(m)}
                          className={`inline-flex items-center gap-1.5 px-gutter-sm py-1 rounded-full font-label text-label-sm transition-all cursor-pointer tabular-nums ${
                            active
                              ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-primary dark:hover:border-dark-primary'
                          }`}
                        >
                          {m !== 'All' && renderModelIcon(m, 18)}
                          <span>{m} ({count})</span>
                        </button>
                      );
                    })}
                  </div>

                  <select
                    aria-label="Sort credits"
                    value={creditSortBy}
                    onChange={e => setCreditSortBy(e.target.value)}
                    className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-md py-1 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                  >
                    <option value="order">Sort: Fixed order</option>
                    <option value="pct-desc">Sort: Highest %</option>
                    <option value="pct-asc">Sort: Lowest %</option>
                    <option value="reset-soon">Sort: Soonest reset</option>
                    <option value="model-asc">Sort: Model (A–Z)</option>
                  </select>
                </section>

                {/* SECTION 1: AVAILABLE / READY CREDITS */}
                {creditTab === 'available' && (
                  <div className="flex flex-col gap-gutter-lg">
                    {recentlyResetCredits.length > 0 && (
                      <section className="p-gutter-lg rounded-lg bg-light-success-container/25 dark:bg-dark-success-container/20 border border-light-success/40 dark:border-dark-success/40 flex flex-col gap-gutter-md">
                        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                          <div className="flex items-center gap-gutter-xs">
                            <span className="material-symbols-outlined text-[20px] text-light-success dark:text-dark-success">restart_alt</span>
                            <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                              Reset &amp; Ready ({recentlyResetCredits.length})
                            </h2>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAiCredits(prev => prev.map(c => ({ ...c, justReset: false })))}
                            className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary cursor-pointer"
                          >
                            Clear badges
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                          {recentlyResetCredits
                            .filter(c => (creditModelFilter === 'All' ? true : c.model.toLowerCase() === creditModelFilter.toLowerCase()))
                            .map(item => renderCreditCard(item, true))}
                        </div>
                      </section>
                    )}

                    <section className="flex flex-col gap-gutter-md">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        Ready to use
                      </h2>
                      {filteredList.length === 0 ? (
                        <div className="p-gutter-xl rounded-lg border border-dashed border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-gutter-sm text-center">
                          <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-60">bolt</span>
                          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            No available credits matching this filter yet.
                          </p>
                          <button
                            type="button"
                            onClick={() => setCreditTab('all')}
                            className="px-gutter-md py-1.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm cursor-pointer"
                          >
                            Add an account
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                          {filteredList.map(item => renderCreditCard(item, true))}
                        </div>
                      )}
                    </section>
                  </div>
                )}

                {/* SECTION 2: ADD & SEE ALL ACCOUNTS */}
                {creditTab === 'all' && (
                  <div className="flex flex-col gap-gutter-lg">
                    <form
                      onSubmit={handleAddCreditAccount}
                      className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md"
                    >
                      <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        Add account credit
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
                        <label className="flex flex-col gap-1">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Email ID</span>
                          <input
                            type="email"
                            required
                            value={creditEmailInput}
                            onChange={e => setCreditEmailInput(e.target.value)}
                            placeholder="name@example.com"
                            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                          />
                        </label>

                        <label className="flex flex-col gap-1">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Model / Tool</span>
                          <input
                            type="text"
                            required
                            list="ai-credit-models-list"
                            value={creditModelInput}
                            onChange={e => setCreditModelInput(e.target.value)}
                            placeholder="e.g. Antigravity, Codex, Claude..."
                            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                          />
                          <datalist id="ai-credit-models-list">
                            {allModels.map(m => (
                              <option key={m} value={m} />
                            ))}
                          </datalist>
                        </label>

                        <label className="flex flex-col gap-1">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            Credit remaining: {creditPctInput}%
                          </span>
                          <div className="flex items-center gap-gutter-xs">
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={creditPctInput}
                              onChange={e => setCreditPctInput(Number(e.target.value))}
                              className="flex-1 accent-light-primary dark:accent-dark-primary"
                            />
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={creditPctInput}
                              onChange={e => setCreditPctInput(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                              className="w-16 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-2 py-1 font-label text-label-sm tabular-nums text-light-on-surface dark:text-dark-on-surface"
                            />
                          </div>
                        </label>

                        <label className="flex flex-col gap-1">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Reset in (optional)</span>
                          <input
                            type="text"
                            value={creditResetInput}
                            onChange={e => setCreditResetInput(e.target.value)}
                            placeholder="e.g. 6d 5h, 12h, 30m"
                            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                          />
                          {creditResetInput.trim() && (() => {
                            const preview = parseResetDurationInput(creditResetInput);
                            return preview ? (
                              <span className="font-label text-[11px] text-light-success dark:text-dark-success tabular-nums">
                                Resets {formatResetDateLabel(preview)}
                              </span>
                            ) : (
                              <span className="font-label text-[11px] text-light-error dark:text-dark-error">
                                Try format like 6d 5h, 2d, 5h, or 30m
                              </span>
                            );
                          })()}
                        </label>

                        <label className="flex flex-col gap-1">
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Notes (optional)</span>
                          <input
                            type="text"
                            value={creditNotesInput}
                            onChange={e => setCreditNotesInput(e.target.value)}
                            placeholder="e.g. Personal Pro plan"
                            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                          />
                        </label>
                      </div>

                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          When reset time arrives, the account auto-resets to 100% and moves into Reset &amp; Ready.
                        </span>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:shadow-md transition-all shrink-0 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                          <span>Add account</span>
                        </button>
                      </div>
                    </form>

                    <section className="flex flex-col gap-gutter-md">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        All accounts ({filteredList.length})
                      </h2>
                      {filteredList.length === 0 ? (
                        <div className="p-gutter-lg rounded-lg border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          No accounts saved yet. Add your first email above.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                          {filteredList.map(item => renderCreditCard(item, true))}
                        </div>
                      )}
                    </section>
                  </div>
                )}
              </div>
            );
          })()}

          {/* SETTINGS VIEW */}
          {activeNav === 'settings' && (
            <div className="flex flex-col gap-gutter-lg anim-enter">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">PREFERENCES & SYNC</span>
                <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="display-lg">Settings</h1>
              </header>
              <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-md py-gutter-xs">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">Color themes</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Choose from 2 light and 2 dark palettes across the entire planner</span>
                    </div>
                    <button
                      type="button"
                      onClick={toggleLightDark}
                      className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant font-label text-label-md inline-flex items-center gap-gutter-xs cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">{darkMode ? 'light_mode' : 'dark_mode'}</span>
                      <span data-design-text-token="label-md">{darkMode ? 'Switch to light' : 'Switch to dark'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    {COLOR_THEMES.map(t => {
                      const isSelected = themeId === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            selectTheme(t.id);
                            showToast(`Switched to ${t.name}`);
                          }}
                          aria-pressed={isSelected}
                          className={`p-gutter-md rounded-md border text-left transition-all duration-state-change flex items-center justify-between gap-gutter-md cursor-pointer ${
                            isSelected
                              ? 'bg-light-surface-variant/60 dark:bg-dark-surface-variant/60 border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline'
                          }`}
                        >
                          <div className="flex items-center gap-gutter-sm min-w-0">
                            <div className="flex items-center -space-x-1.5 shrink-0">
                              {t.swatches.map((hex, i) => (
                                <span
                                  key={i}
                                  className="w-5 h-5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                            <div className="flex flex-col min-w-0">
                              <div className="flex items-center gap-gutter-xs">
                                <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-sm">{t.name}</span>
                                <span className="px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" data-design-text-token="label-sm">
                                  {t.mode === 'dark' ? 'Dark' : 'Light'}
                                </span>
                              </div>
                              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate" data-design-text-token="body-sm">{t.description}</span>
                            </div>
                          </div>
                          {isSelected && (
                            <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Device & Display Layout Selector */}
                <div className="flex flex-col gap-gutter-md py-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">Device &amp; display layout</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Adapts automatically to your screen, or lock a layout for Phone, 12.1&Prime; Tablet (266 &times; 192.8 mm), or PC</span>
                    </div>
                    <span className="px-gutter-sm py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">
                      Active: {resolvedDevice === 'phone' ? 'Phone' : resolvedDevice === 'tablet-portrait' ? '12.1″ Tablet (Portrait)' : resolvedDevice === 'tablet-landscape' ? '12.1″ Tablet (Landscape)' : 'PC / Desktop'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
                    {[
                      { id: 'auto', name: 'Auto (detect screen)', detail: 'Follows current window & orientation', icon: 'devices' },
                      { id: 'phone', name: 'Phone', detail: '390px • Single column & bottom bar', icon: 'smartphone' },
                      { id: 'tablet-portrait', name: '12.1″ Tablet — Portrait', detail: '192.8 × 266 mm • Slim icon rail', icon: 'tablet_mac' },
                      { id: 'tablet-landscape', name: '12.1″ Tablet — Landscape', detail: '266 × 192.8 mm • Compact sidebar', icon: 'tablet' },
                      { id: 'pc', name: 'PC / Desktop', detail: '1280px+ • Full sidebar & wide view', icon: 'desktop_windows' },
                    ].map(opt => {
                      const active = deviceMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            selectDeviceMode(opt.id);
                            showToast(`Layout set to ${opt.name}`);
                          }}
                          className={`p-gutter-md rounded-md border text-left transition-all duration-state-change flex items-center justify-between gap-gutter-sm cursor-pointer ${
                            active
                              ? 'bg-light-surface-variant/60 dark:bg-dark-surface-variant/60 border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline'
                          }`}
                        >
                          <div className="flex items-center gap-gutter-sm min-w-0">
                            <span className={`material-symbols-outlined text-[20px] shrink-0 ${active ? 'text-light-primary dark:text-dark-primary' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'}`}>{opt.icon}</span>
                            <div className="flex flex-col min-w-0">
                              <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-sm">{opt.name}</span>
                              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate" data-design-text-token="body-sm">{opt.detail}</span>
                            </div>
                          </div>
                          {active && (
                            <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between py-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">IndexedDB Offline Sync</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">Local-first storage with zero push notifications</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOfflineSyncEnabled(s => !s);
                      showToast(offlineSyncEnabled ? 'Paused background sync' : 'Offline sync active');
                    }}
                    className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant font-label text-label-md"
                  >
                    <span data-design-text-token="label-md">{offlineSyncEnabled ? 'Enabled' : 'Paused'}</span>
                  </button>
                </div>

                {/* Signed-in Profile & Lock */}
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm py-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">
                      {authUser?.displayName || authUser?.username} (@{authUser?.username})
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">
                      Signed in as {authUser?.role === 'admin' ? 'Admin' : 'User'} • Profile syncs automatically
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">lock</span>
                    <span data-design-text-token="label-md">Lock / Sign out</span>
                  </button>
                </div>
              </section>

              {authUser?.role === 'admin' && (
                <AdminUsersPanel token={authToken} currentUser={authUser} showToast={showToast} />
              )}
            </div>
          )}

        </div>
      </main>

      {/* Phone Fixed Bottom Navigation */}
      {isPhone && (
        <nav aria-label="Mobile bottom navigation" className="fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-gutter-xs grid grid-cols-5">
          {[
            { id: 'dashboard', label: 'Home', icon: 'space_dashboard' },
            { id: 'tasks', label: 'Tasks', icon: 'check_circle' },
            { id: 'journal', label: 'Journal', icon: 'edit_note' },
            { id: 'habits', label: 'Habits', icon: 'local_fire_department' },
            { id: 'settings', label: 'Settings', icon: 'settings' },
          ].map(tab => {
            const isActive = activeNav === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveNav(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-gutter-xs rounded ${
                  isActive ? 'text-light-primary dark:text-dark-primary' : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {tab.icon}
                </span>
                <span className="font-label text-label-sm" data-design-text-token="label-sm">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}


function DaybookLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Daybook"
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface px-gutter-lg select-none"
    >
      {/* Ambient floating shapes — warm sunlit glow in light mode, starry indigo/plum glow in dark mode */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-light-surface-variant/70 dark:bg-dark-primary-container/25 blur-3xl anim-drift" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-light-warning-container/60 dark:bg-dark-secondary-container/20 blur-3xl anim-drift-reverse" />
        <div className="absolute top-1/3 right-1/4 w-44 h-44 rounded-full bg-light-success-container/40 dark:bg-dark-primary/10 blur-2xl anim-float" />
      </div>

      {/* Center Emblem + Orbital Animation */}
      <div className="relative flex flex-col items-center gap-gutter-lg z-10 anim-enter">
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Outer breathing halo */}
          <div className="absolute inset-2 rounded-full bg-light-primary/15 dark:bg-dark-primary/20 blur-xl loader-halo" />

          {/* Outer rotating dotted orbit ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 128 128"
            className="absolute inset-0 w-full h-full loader-orbit"
          >
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              strokeWidth="1.5"
              strokeDasharray="6 10"
              strokeLinecap="round"
              className="stroke-light-primary/35 dark:stroke-dark-primary/45"
            />
            <circle cx="64" cy="8" r="4" className="fill-light-primary dark:fill-dark-primary" />
            <circle cx="112" cy="92" r="2.5" className="fill-light-secondary dark:fill-dark-secondary" />
          </svg>

          {/* Inner counter-rotating orbit ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 128 128"
            className="absolute inset-0 w-full h-full loader-orbit-slow"
          >
            <circle
              cx="64"
              cy="64"
              r="43"
              fill="none"
              strokeWidth="1.5"
              strokeDasharray="18 22"
              strokeLinecap="round"
              className="stroke-light-secondary/30 dark:stroke-dark-secondary/40"
            />
            <circle cx="21" cy="64" r="2.5" className="fill-light-tertiary dark:fill-dark-primary-container" />
          </svg>

          {/* Elevated Daybook Badge */}
          <div className="relative w-16 h-16 rounded-2xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shadow-lg ring-4 ring-light-surface-container-lowest/80 dark:ring-dark-surface-container-low/90 loader-breath">
            <span className="material-symbols-outlined text-[30px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              book_2
            </span>
          </div>
        </div>

        {/* Title & Animated Loading Indicator */}
        <div className="flex flex-col items-center gap-gutter-xs text-center">
          <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tracking-tight">
            Daybook
          </h1>
          <div className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Preparing your workspace</span>
            <span className="inline-flex items-center gap-0.5 ml-0.5" aria-hidden="true">
              <span className="w-1 h-1 rounded-full bg-light-primary dark:bg-dark-primary loader-dot-1" />
              <span className="w-1 h-1 rounded-full bg-light-primary dark:bg-dark-primary loader-dot-2" />
              <span className="w-1 h-1 rounded-full bg-light-primary dark:bg-dark-primary loader-dot-3" />
            </span>
          </div>
        </div>

        {/* Shimmering Progress Track */}
        <div className="w-48 h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest overflow-hidden border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
          <div className="w-2/5 h-full rounded-full bg-gradient-to-r from-light-primary via-light-secondary to-light-primary dark:from-dark-primary dark:via-dark-secondary dark:to-dark-primary loader-shimmer" />
        </div>
      </div>
    </div>
  );
}

function AuthShell() {
  const [auth, setAuth] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let token = '';
    try { token = localStorage.getItem(SESSION_TOKEN_KEY) || ''; } catch {}
    if (!token) {
      setChecking(false);
      return;
    }
    fetch('/api/profile', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async res => {
        if (!res.ok) {
          try { localStorage.removeItem(SESSION_TOKEN_KEY); } catch {}
          return;
        }
        const data = await res.json();
        setAuth({ token, user: data.user, state: data.state });
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  async function handleLogout() {
    const token = auth?.token;
    if (token) {
      fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    try { localStorage.removeItem(SESSION_TOKEN_KEY); } catch {}
    setAuth(null);
  }

  if (checking) {
    return <DaybookLoader />;
  }

  if (!auth) {
    return (
      <LoginGate
        onAuthenticated={data => setAuth({ token: data.token, user: data.user, state: data.state })}
      />
    );
  }

  return (
    <PersonalPlannerApp
      key={auth.user.id}
      authUser={auth.user}
      authToken={auth.token}
      initialState={auth.state}
      onLogout={handleLogout}
    />
  );
}

export default AuthShell;
