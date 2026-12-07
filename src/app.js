const TODAY_STR = '2026-12-07';
const STORAGE_KEY = 'daygrid_calendar_items_v1';
const API_URL = '/api.php';

const SEED_ITEMS = [
  { id: '1', type: 'event', date: '2026-12-01', time: '09:30', endTime: '10:15', title: 'Design Systems Standup', category: 'work', notes: 'Studio B / Meet' },
  { id: '2', type: 'task', date: '2026-12-01', title: 'Review CS 302 lecture notes', category: 'study', done: true },
  { id: '3', type: 'event', date: '2026-12-02', time: '14:00', endTime: '15:30', title: 'Linear Algebra Seminar', category: 'study', notes: 'Hall 402' },
  { id: '4', type: 'task', date: '2026-12-02', title: 'Book dentist checkup', category: 'personal', done: true },
  { id: '5', type: 'event', date: '2026-12-03', time: '11:00', endTime: '12:00', title: 'Q4 Roadmap Review', category: 'work', notes: 'Product Team' },
  { id: '6', type: 'task', date: '2026-12-03', title: 'Submit Problem Set 7', category: 'study', done: true },
  { id: '7', type: 'event', date: '2026-12-04', time: '18:00', endTime: '19:00', title: 'Evening Run & Mobility', category: 'personal', notes: 'River Trail' },
  { id: '8', type: 'event', date: '2026-12-07', time: '09:00', endTime: '09:45', title: 'Weekly Product Sync', category: 'work', notes: 'Room 3A · Video' },
  { id: '9', type: 'event', date: '2026-12-07', time: '13:30', endTime: '15:00', title: 'HCI Studio Critique', category: 'study', notes: 'Design Lab 2' },
  { id: '10', type: 'task', date: '2026-12-07', title: 'Finalize Q4 sprint deck', category: 'work', done: false },
  { id: '11', type: 'task', date: '2026-12-07', title: 'Read Ch. 6 Interaction Design', category: 'study', done: false },
  { id: '12', type: 'task', date: '2026-12-07', title: 'Pick up groceries', category: 'personal', done: true },
  { id: '13', type: 'event', date: '2026-12-08', time: '10:30', endTime: '11:30', title: 'Prototype Sync', category: 'work', notes: 'Zoom Link' },
  { id: '14', type: 'task', date: '2026-12-08', title: 'Upload lab dataset', category: 'study', done: false },
  { id: '15', type: 'event', date: '2026-12-09', time: '15:00', endTime: '16:00', title: 'Study Group: Algorithms', category: 'study', notes: 'Library 3F' },
  { id: '16', type: 'event', date: '2026-12-09', time: '19:00', endTime: '20:30', title: 'Dinner with Maya', category: 'personal', notes: 'Osteria' },
  { id: '17', type: 'task', date: '2026-12-10', title: 'Send invoice to finance', category: 'work', done: false },
  { id: '18', type: 'event', date: '2026-12-10', time: '11:00', endTime: '12:00', title: '1:1 with Engineering Lead', category: 'work', notes: 'Desk 4' },
  { id: '19', type: 'event', date: '2026-12-11', time: '13:00', endTime: '14:30', title: 'Final Project Demo', category: 'study', notes: 'Auditorium B' },
  { id: '20', type: 'task', date: '2026-12-11', title: 'Prepare demo slides', category: 'study', done: false },
  { id: '21', type: 'event', date: '2026-12-14', time: '09:30', endTime: '10:30', title: 'Sprint Planning', category: 'work', notes: 'Main Conf' },
  { id: '22', type: 'task', date: '2026-12-14', title: 'Renew transit pass', category: 'personal', done: false },
  { id: '23', type: 'event', date: '2026-12-16', time: '16:00', endTime: '17:00', title: 'Office Hours', category: 'study', notes: 'Prof. Lin' },
  { id: '24', type: 'event', date: '2026-12-18', time: '12:00', endTime: '13:30', title: 'Team Holiday Lunch', category: 'work', notes: 'Downtown' },
  { id: '25', type: 'task', date: '2026-12-18', title: 'Wrap gifts for family', category: 'personal', done: false },
  { id: '26', type: 'event', date: '2026-12-21', time: '10:00', endTime: '11:00', title: 'Year-End Retro', category: 'work', notes: 'Remote' },
  { id: '27', type: 'event', date: '2026-12-24', time: '17:30', endTime: '20:00', title: 'Family Dinner', category: 'personal', notes: 'Home' },
];

const CATEGORY_META = {
  work: {
    label: 'Work & Team',
    pillBg: 'bg-primary-soft',
    pillText: 'text-on-primary-soft',
    dotBg: 'bg-light-primary-container',
    weekBlockBorder: 'border-light-primary/30',
  },
  study: {
    label: 'Study & Classes',
    pillBg: 'bg-secondary-soft',
    pillText: 'text-on-secondary-soft',
    dotBg: 'bg-light-secondary',
    weekBlockBorder: 'border-light-secondary/30',
  },
  personal: {
    label: 'Personal',
    pillBg: 'bg-tertiary-soft',
    pillText: 'text-on-tertiary-soft',
    dotBg: 'bg-light-tertiary',
    weekBlockBorder: 'border-light-tertiary/30',
  },
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

let currentYear = 2026;
let currentMonth = 11; // 0-indexed: December
let selectedDate = TODAY_STR;
let viewMode = 'month'; // 'month' | 'week' | 'day'
let searchQuery = '';
let quickType = 'task';
let modalType = 'event';
let editingItemId = null;
let showTasks = true;
let desktopSidebarVisible = true;
let usePhpBackend = false;

const activeCalendars = new Set(['work', 'study', 'personal']);
let items = loadLocalItems();

function loadLocalItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return SEED_ITEMS.map((item) => ({ ...item }));
}

function saveLocalItems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
}

async function initBackendData() {
  try {
    const res = await fetch(`${API_URL}?action=list`, {
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      if (Array.isArray(data.items)) {
        usePhpBackend = true;
        items = data.items;
        renderAll();
      }
    }
  } catch {
    // Running in Node/Vite static mode without PHP runtime — keep localStorage state
  }
}

async function persistCreate(item) {
  if (!usePhpBackend) {
    saveLocalItems();
    return;
  }
  try {
    const res = await fetch(`${API_URL}?action=create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.item) {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx !== -1) items[idx] = data.item;
        renderAll();
      }
    }
  } catch {
    saveLocalItems();
  }
}

async function persistUpdate(item) {
  if (!usePhpBackend) {
    saveLocalItems();
    return;
  }
  try {
    await fetch(`${API_URL}?action=update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
  } catch {
    saveLocalItems();
  }
}

async function persistToggle(id, done) {
  if (!usePhpBackend) {
    saveLocalItems();
    return;
  }
  try {
    await fetch(`${API_URL}?action=toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, done }),
    });
  } catch {
    saveLocalItems();
  }
}

async function persistDelete(id) {
  if (!usePhpBackend) {
    saveLocalItems();
    return;
  }
  try {
    await fetch(`${API_URL}?action=delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
  } catch {
    saveLocalItems();
  }
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function toDateStr(year, month, day) {
  return `${year}-${pad2(month + 1)}-${pad2(day)}`;
}

function parseDateStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
}

function dateStrToObj(dateStr) {
  const { year, month, day } = parseDateStr(dateStr);
  return new Date(year, month, day);
}

function objToDateStr(date) {
  return toDateStr(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(dateStr, delta) {
  const d = dateStrToObj(dateStr);
  d.setDate(d.getDate() + delta);
  return objToDateStr(d);
}

function getWeekDates(anchorDateStr) {
  const d = dateStrToObj(anchorDateStr);
  const start = new Date(d);
  start.setDate(d.getDate() - d.getDay());
  return Array.from({ length: 7 }, (_, i) => {
    const cur = new Date(start);
    cur.setDate(start.getDate() + i);
    return objToDateStr(cur);
  });
}

function formatShortTime(timeStr) {
  if (!timeStr) return '';
  const [hStr, mStr] = timeStr.split(':');
  let h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'p' : 'a';
  h = h % 12 || 12;
  return mStr === '00' ? `${h}${suffix}` : `${h}:${mStr}${suffix}`;
}

function formatLongTime(timeStr) {
  if (!timeStr) return '';
  const [hStr, mStr] = timeStr.split(':');
  let h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${suffix}`;
}

function timeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function addMinutesToTime(timeStr, minutesToAdd) {
  const total = Math.min(23 * 60 + 59, timeToMinutes(timeStr) + minutesToAdd);
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
}

function getFilteredItemsForDate(dateStr) {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    if (item.date !== dateStr) return false;
    if (!activeCalendars.has(item.category)) return false;
    if (item.type === 'task' && !showTasks) return false;
    if (q) {
      const hay = `${item.title} ${item.notes || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function createMaterialIcon(name, className) {
  const span = document.createElement('span');
  span.className = `material-symbols-outlined ${className}`;
  span.setAttribute('aria-hidden', 'true');
  span.textContent = name;
  return span;
}

function updateHeaderPeriodLabel() {
  const labelEl = document.getElementById('current-month-label');
  if (viewMode === 'month') {
    labelEl.textContent = `${MONTH_NAMES[currentMonth]} ${currentYear}`;
  } else if (viewMode === 'week') {
    const week = getWeekDates(selectedDate);
    const first = parseDateStr(week[0]);
    const last = parseDateStr(week[6]);
    if (first.year === last.year && first.month === last.month) {
      labelEl.textContent = `${MONTH_NAMES[first.month]} ${first.year}`;
    } else if (first.year === last.year) {
      labelEl.textContent = `${SHORT_MONTHS[first.month]} – ${SHORT_MONTHS[last.month]} ${first.year}`;
    } else {
      labelEl.textContent = `${SHORT_MONTHS[first.month]} ${first.year} – ${SHORT_MONTHS[last.month]} ${last.year}`;
    }
  } else {
    const d = dateStrToObj(selectedDate);
    const { year, month, day } = parseDateStr(selectedDate);
    labelEl.textContent = `${WEEKDAY_NAMES[d.getDay()]}, ${SHORT_MONTHS[month]} ${day}, ${year}`;
  }
}

function renderMiniCalendar() {
  const labelEl = document.getElementById('mini-month-label');
  const gridEl = document.getElementById('mini-calendar-grid');
  labelEl.textContent = `${MONTH_NAMES[currentMonth]} ${currentYear}`;
  gridEl.replaceChildren();

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

  for (let i = 0; i < 35; i++) {
    let cellYear = currentYear;
    let cellMonth = currentMonth;
    let dayNum;
    let isCurrentMonth = true;

    if (i < firstDay) {
      dayNum = prevMonthDays - firstDay + 1 + i;
      cellMonth = currentMonth - 1;
      if (cellMonth < 0) { cellMonth = 11; cellYear--; }
      isCurrentMonth = false;
    } else if (i >= firstDay + daysInMonth) {
      dayNum = i - (firstDay + daysInMonth) + 1;
      cellMonth = currentMonth + 1;
      if (cellMonth > 11) { cellMonth = 0; cellYear++; }
      isCurrentMonth = false;
    } else {
      dayNum = i - firstDay + 1;
    }

    const dateStr = toDateStr(cellYear, cellMonth, dayNum);
    const isToday = dateStr === TODAY_STR;
    const isSelected = dateStr === selectedDate;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = String(dayNum);
    btn.setAttribute('aria-label', `Select ${dateStr}`);
    btn.className = 'w-6 h-6 mx-auto rounded-full font-body text-body-sm flex items-center justify-center transition-colors duration-state-change ';
    if (isToday) {
      btn.className += 'bg-light-primary text-light-on-primary font-semibold';
    } else if (isSelected) {
      btn.className += 'bg-primary-soft text-on-primary-soft font-semibold';
    } else if (isCurrentMonth) {
      btn.className += 'text-light-on-surface hover:bg-light-surface-container';
    } else {
      btn.className += 'text-light-on-surface-variant hover:bg-light-surface-container';
    }

    btn.addEventListener('click', () => {
      selectedDate = dateStr;
      currentYear = cellYear;
      currentMonth = cellMonth;
      closeMobileOverlays();
      renderAll();
    });

    gridEl.appendChild(btn);
  }
}

function renderMonthView(container) {
  container.replaceChildren();

  const headerRow = document.createElement('div');
  headerRow.className = 'grid grid-cols-7 border-b border-light-outline-variant bg-light-surface';
  SHORT_WEEKDAYS.forEach((day, idx) => {
    const col = document.createElement('div');
    col.className = `py-gutter-sm px-gutter-md text-left ${idx < 6 ? 'border-r border-light-outline-variant' : ''}`;
    const span = document.createElement('span');
    span.className = 'font-label text-label-sm text-light-on-surface-variant uppercase';
    span.textContent = day;
    col.appendChild(span);
    headerRow.appendChild(col);
  });

  const gridEl = document.createElement('div');
  gridEl.id = 'month-grid';
  gridEl.className = 'flex-1 grid grid-cols-7 auto-rows-fr';

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
  const totalCells = firstDay + daysInMonth > 35 ? 42 : 35;

  for (let i = 0; i < totalCells; i++) {
    let cellYear = currentYear;
    let cellMonth = currentMonth;
    let dayNum;
    let isCurrentMonth = true;

    if (i < firstDay) {
      dayNum = prevMonthDays - firstDay + 1 + i;
      cellMonth = currentMonth - 1;
      if (cellMonth < 0) { cellMonth = 11; cellYear--; }
      isCurrentMonth = false;
    } else if (i >= firstDay + daysInMonth) {
      dayNum = i - (firstDay + daysInMonth) + 1;
      cellMonth = currentMonth + 1;
      if (cellMonth > 11) { cellMonth = 0; cellYear++; }
      isCurrentMonth = false;
    } else {
      dayNum = i - firstDay + 1;
    }

    const dateStr = toDateStr(cellYear, cellMonth, dayNum);
    const isToday = dateStr === TODAY_STR;
    const isSelected = dateStr === selectedDate;
    const isRightEdge = (i % 7) === 6;

    const cell = document.createElement('div');
    cell.className = 'group min-h-28 p-gutter-sm border-b border-light-outline-variant flex flex-col gap-gutter-xs cursor-pointer transition-colors duration-state-change ';
    if (!isRightEdge) cell.className += 'border-r ';
    if (isSelected) {
      cell.className += 'bg-primary-soft/30 ';
    } else if (!isCurrentMonth) {
      cell.className += 'bg-light-surface-dim/50 hover:bg-light-surface-container-low ';
    } else {
      cell.className += 'bg-light-surface hover:bg-light-surface-container-low ';
    }

    const topRow = document.createElement('div');
    topRow.className = 'flex items-center justify-between gap-gutter-xs';

    const dayBadge = document.createElement('span');
    dayBadge.className = `inline-flex items-center justify-center h-6 rounded-full font-headline text-label-md tabular-nums ${dayNum === 1 ? 'px-gutter-xs' : 'w-6'} `;
    if (isToday) {
      dayBadge.className += 'bg-light-primary text-light-on-primary';
    } else if (isSelected) {
      dayBadge.className += 'bg-primary-soft text-on-primary-soft';
    } else if (isCurrentMonth) {
      dayBadge.className += 'text-light-on-surface';
    } else {
      dayBadge.className += 'text-light-on-surface-variant';
    }
    dayBadge.textContent = dayNum === 1 ? `${SHORT_MONTHS[cellMonth]} 1` : String(dayNum);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.setAttribute('aria-label', `Add event or task on ${dateStr}`);
    addBtn.className = 'opacity-0 group-hover:opacity-100 focus:opacity-100 w-5 h-5 rounded-sm inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-opacity duration-state-change';
    addBtn.appendChild(createMaterialIcon('add', 'text-body-md'));
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedDate = dateStr;
      openModal({ dateStr, type: 'event' });
    });

    topRow.appendChild(dayBadge);
    topRow.appendChild(addBtn);
    cell.appendChild(topRow);

    const dayItems = getFilteredItemsForDate(dateStr).sort((a, b) => {
      if (a.type !== b.type) return a.type === 'event' ? -1 : 1;
      return (a.time || '').localeCompare(b.time || '');
    });

    const listWrap = document.createElement('div');
    listWrap.className = 'flex flex-col gap-gutter-xs min-w-0';
    const maxVisible = 3;

    dayItems.slice(0, maxVisible).forEach((item) => {
      const meta = CATEGORY_META[item.category];
      if (item.type === 'event') {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `px-gutter-xs py-gutter-2xs rounded-sm ${meta.pillBg} ${meta.pillText} flex items-center gap-gutter-xs min-w-0 text-left hover:opacity-90 transition-opacity duration-state-change`;
        if (item.time) {
          const timeSpan = document.createElement('span');
          timeSpan.className = 'font-mono text-mono-sm shrink-0 tabular-nums';
          timeSpan.textContent = formatShortTime(item.time);
          pill.appendChild(timeSpan);
        }
        const titleSpan = document.createElement('span');
        titleSpan.className = 'font-body text-body-sm truncate';
        titleSpan.textContent = item.title;
        pill.appendChild(titleSpan);
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedDate = dateStr;
          openEditModal(item);
        });
        listWrap.appendChild(pill);
      } else {
        const taskRow = document.createElement('label');
        taskRow.className = 'px-gutter-xs py-gutter-2xs rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-xs min-w-0 cursor-pointer hover:bg-light-surface-container';
        taskRow.addEventListener('click', (e) => e.stopPropagation());

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!item.done;
        cb.className = 'w-3.5 h-3.5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary shrink-0';
        cb.addEventListener('change', () => {
          item.done = cb.checked;
          persistToggle(item.id, item.done);
          renderAll();
        });

        const titleSpan = document.createElement('span');
        titleSpan.className = `font-body text-body-sm truncate ${item.done ? 'line-through text-light-on-surface-variant' : 'text-light-on-surface'}`;
        titleSpan.textContent = item.title;

        taskRow.appendChild(cb);
        taskRow.appendChild(titleSpan);
        listWrap.appendChild(taskRow);
      }
    });

    if (dayItems.length > maxVisible) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'text-left px-gutter-xs font-label text-label-sm text-light-primary hover:underline';
      moreBtn.textContent = `+${dayItems.length - maxVisible} more`;
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedDate = dateStr;
        openMobileDrawer();
        renderAll();
      });
      listWrap.appendChild(moreBtn);
    }

    cell.appendChild(listWrap);
    cell.addEventListener('click', () => {
      selectedDate = dateStr;
      renderAll();
    });

    gridEl.appendChild(cell);
  }

  container.appendChild(headerRow);
  container.appendChild(gridEl);
}

function renderWeekView(container) {
  container.replaceChildren();
  const START_HOUR = 7;
  const END_HOUR = 21;
  const HOUR_HEIGHT = 56;
  const weekDates = getWeekDates(selectedDate);

  // Header row
  const headerRow = document.createElement('div');
  headerRow.className = 'grid grid-cols-[56px_repeat(7,minmax(0,1fr))] border-b border-light-outline-variant bg-light-surface shrink-0';

  const tzCell = document.createElement('div');
  tzCell.className = 'py-gutter-sm px-gutter-xs border-r border-light-outline-variant flex items-end justify-center';
  const tzSpan = document.createElement('span');
  tzSpan.className = 'font-mono text-mono-sm text-light-outline';
  tzSpan.textContent = 'UTC-8';
  tzCell.appendChild(tzSpan);
  headerRow.appendChild(tzCell);

  weekDates.forEach((dateStr, idx) => {
    const { day } = parseDateStr(dateStr);
    const isToday = dateStr === TODAY_STR;
    const isSelected = dateStr === selectedDate;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `py-gutter-sm px-gutter-sm text-left flex items-center justify-between gap-gutter-xs transition-colors duration-state-change ${idx < 6 ? 'border-r border-light-outline-variant' : ''} ${isSelected ? 'bg-primary-soft/30' : 'hover:bg-light-surface-container-low'}`;

    const wd = document.createElement('span');
    wd.className = 'font-label text-label-sm text-light-on-surface-variant uppercase';
    wd.textContent = SHORT_WEEKDAYS[idx];

    const num = document.createElement('span');
    num.className = `inline-flex items-center justify-center w-6 h-6 rounded-full font-headline text-label-md tabular-nums ${isToday ? 'bg-light-primary text-light-on-primary' : isSelected ? 'bg-primary-soft text-on-primary-soft' : 'text-light-on-surface'}`;
    num.textContent = String(day);

    btn.appendChild(wd);
    btn.appendChild(num);
    btn.addEventListener('click', () => {
      selectedDate = dateStr;
      renderAll();
    });
    headerRow.appendChild(btn);
  });

  // Tasks strip
  const tasksRow = document.createElement('div');
  tasksRow.className = 'grid grid-cols-[56px_repeat(7,minmax(0,1fr))] border-b border-light-outline-variant bg-light-surface-container-low/60 shrink-0';

  const tasksLabelCell = document.createElement('div');
  tasksLabelCell.className = 'py-gutter-xs px-gutter-xs border-r border-light-outline-variant flex items-center justify-center';
  const tasksLabel = document.createElement('span');
  tasksLabel.className = 'font-label text-label-sm text-light-on-surface-variant';
  tasksLabel.textContent = 'Tasks';
  tasksLabelCell.appendChild(tasksLabel);
  tasksRow.appendChild(tasksLabelCell);

  weekDates.forEach((dateStr, idx) => {
    const col = document.createElement('div');
    col.className = `p-gutter-xs min-h-9 flex flex-col gap-gutter-2xs cursor-pointer ${idx < 6 ? 'border-r border-light-outline-variant' : ''}`;
    col.addEventListener('click', () => {
      selectedDate = dateStr;
      renderAll();
    });

    const dayTasks = getFilteredItemsForDate(dateStr).filter((i) => i.type === 'task');
    dayTasks.forEach((task) => {
      const lbl = document.createElement('label');
      lbl.className = 'px-gutter-xs py-gutter-2xs rounded-sm bg-light-surface border border-light-outline-variant flex items-center gap-gutter-xs min-w-0 cursor-pointer hover:bg-light-surface-container';
      lbl.addEventListener('click', (e) => e.stopPropagation());

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!task.done;
      cb.className = 'w-3 h-3 rounded-sm border-light-outline text-light-primary focus:ring-light-primary shrink-0';
      cb.addEventListener('change', () => {
        task.done = cb.checked;
        persistToggle(task.id, task.done);
        renderAll();
      });

      const title = document.createElement('span');
      title.className = `font-body text-body-sm truncate ${task.done ? 'line-through text-light-outline' : 'text-light-on-surface'}`;
      title.textContent = task.title;

      lbl.appendChild(cb);
      lbl.appendChild(title);
      col.appendChild(lbl);
    });

    tasksRow.appendChild(col);
  });

  // Hourly Grid
  const scrollWrap = document.createElement('div');
  scrollWrap.className = 'flex-1 overflow-y-auto';
  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-[56px_repeat(7,minmax(0,1fr))] relative';

  const hoursCol = document.createElement('div');
  hoursCol.className = 'border-r border-light-outline-variant bg-light-surface';
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    const cell = document.createElement('div');
    cell.style.height = `${HOUR_HEIGHT}px`;
    cell.className = 'pr-gutter-xs pt-gutter-2xs text-right border-b border-light-outline-variant/60';
    const sp = document.createElement('span');
    sp.className = 'font-mono text-mono-sm text-light-outline tabular-nums';
    sp.textContent = `${pad2(h)}:00`;
    cell.appendChild(sp);
    hoursCol.appendChild(cell);
  }
  grid.appendChild(hoursCol);

  weekDates.forEach((dateStr, colIdx) => {
    const isSelected = dateStr === selectedDate;
    const col = document.createElement('div');
    col.className = `relative ${colIdx < 6 ? 'border-r border-light-outline-variant' : ''} ${isSelected ? 'bg-primary-soft/15' : 'bg-light-surface'}`;

    for (let h = START_HOUR; h <= END_HOUR; h++) {
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.style.height = `${HOUR_HEIGHT}px`;
      slot.setAttribute('aria-label', `Create event on ${dateStr} at ${pad2(h)}:00`);
      slot.className = 'w-full block border-b border-light-outline-variant/60 hover:bg-light-surface-container-low/70 transition-colors duration-state-change text-left';
      slot.addEventListener('click', () => {
        selectedDate = dateStr;
        openModal({ dateStr, type: 'event', time: `${pad2(h)}:00` });
      });
      col.appendChild(slot);
    }

    const dayEvents = getFilteredItemsForDate(dateStr)
      .filter((i) => i.type === 'event')
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

    dayEvents.forEach((ev) => {
      const meta = CATEGORY_META[ev.category];
      const startMin = timeToMinutes(ev.time || '09:00');
      const endMin = ev.endTime ? timeToMinutes(ev.endTime) : startMin + 60;
      const clampedStart = Math.max(START_HOUR * 60, startMin);
      const clampedEnd = Math.min((END_HOUR + 1) * 60, Math.max(clampedStart + 30, endMin));
      const topPx = ((clampedStart - START_HOUR * 60) / 60) * HOUR_HEIGHT;
      const heightPx = Math.max(28, ((clampedEnd - clampedStart) / 60) * HOUR_HEIGHT - 2);

      const block = document.createElement('button');
      block.type = 'button';
      block.style.top = `${topPx + 1}px`;
      block.style.height = `${heightPx}px`;
      block.className = `absolute left-1 right-1 px-gutter-xs py-gutter-2xs rounded-sm border ${meta.pillBg} ${meta.weekBlockBorder} ${meta.pillText} text-left flex flex-col overflow-hidden hover:shadow-sm transition-shadow duration-state-change`;

      const timeEl = document.createElement('span');
      timeEl.className = 'font-mono text-mono-sm tabular-nums truncate';
      timeEl.textContent = formatLongTime(ev.time);

      const titleEl = document.createElement('span');
      titleEl.className = 'font-body text-body-sm font-medium truncate';
      titleEl.textContent = ev.title;

      block.appendChild(timeEl);
      block.appendChild(titleEl);
      block.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedDate = dateStr;
        openEditModal(ev);
      });
      col.appendChild(block);
    });

    grid.appendChild(col);
  });

  scrollWrap.appendChild(grid);
  container.appendChild(headerRow);
  container.appendChild(tasksRow);
  container.appendChild(scrollWrap);
}

function renderDayView(container) {
  container.replaceChildren();
  const START_HOUR = 7;
  const END_HOUR = 21;
  const HOUR_HEIGHT = 60;

  const { year, month, day } = parseDateStr(selectedDate);
  const weekday = WEEKDAY_NAMES[dateStrToObj(selectedDate).getDay()];
  const isToday = selectedDate === TODAY_STR;

  const dayItems = getFilteredItemsForDate(selectedDate);
  const dayEvents = dayItems.filter((i) => i.type === 'event').sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const dayTasks = dayItems.filter((i) => i.type === 'task');

  // Banner
  const banner = document.createElement('div');
  banner.className = 'px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface flex items-center justify-between gap-gutter-md shrink-0';

  const leftInfo = document.createElement('div');
  leftInfo.className = 'flex items-center gap-gutter-sm';

  const circle = document.createElement('span');
  circle.className = `inline-flex items-center justify-center w-9 h-9 rounded-full font-headline text-title-md tabular-nums ${isToday ? 'bg-light-primary text-light-on-primary' : 'bg-primary-soft text-on-primary-soft'}`;
  circle.textContent = String(day);

  const titleWrap = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.className = 'font-headline text-title-md text-light-on-surface';
  h2.textContent = `${weekday}, ${SHORT_MONTHS[month]} ${day}, ${year}`;
  const sub = document.createElement('p');
  sub.className = 'font-body text-body-sm text-light-on-surface-variant tabular-nums';
  sub.textContent = `${dayEvents.length} event${dayEvents.length === 1 ? '' : 's'} · ${dayTasks.length} task${dayTasks.length === 1 ? '' : 's'}`;
  titleWrap.appendChild(h2);
  titleWrap.appendChild(sub);

  leftInfo.appendChild(circle);
  leftInfo.appendChild(titleWrap);

  const addDayBtn = document.createElement('button');
  addDayBtn.type = 'button';
  addDayBtn.className = 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-md border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container font-label text-label-md text-light-on-surface transition-colors duration-state-change';
  addDayBtn.appendChild(createMaterialIcon('add', 'text-body-md'));
  const addText = document.createElement('span');
  addText.textContent = `Add to ${SHORT_MONTHS[month]} ${day}`;
  addDayBtn.appendChild(addText);
  addDayBtn.addEventListener('click', () => openModal({ dateStr: selectedDate, type: 'event', time: '10:00' }));

  banner.appendChild(leftInfo);
  banner.appendChild(addDayBtn);
  container.appendChild(banner);

  if (dayTasks.length > 0) {
    const tasksBar = document.createElement('div');
    tasksBar.className = 'px-gutter-lg py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-low/60 flex flex-wrap items-center gap-gutter-sm shrink-0';
    const lbl = document.createElement('span');
    lbl.className = 'font-label text-label-sm text-light-on-surface-variant uppercase mr-gutter-xs';
    lbl.textContent = 'Tasks';
    tasksBar.appendChild(lbl);

    dayTasks.forEach((task) => {
      const chip = document.createElement('label');
      chip.className = 'px-gutter-sm py-gutter-xs rounded-sm bg-light-surface border border-light-outline-variant flex items-center gap-gutter-xs cursor-pointer hover:bg-light-surface-container';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!task.done;
      cb.className = 'w-3.5 h-3.5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary';
      cb.addEventListener('change', () => {
        task.done = cb.checked;
        persistToggle(task.id, task.done);
        renderAll();
      });
      const txt = document.createElement('span');
      txt.className = `font-body text-body-sm ${task.done ? 'line-through text-light-outline' : 'text-light-on-surface'}`;
      txt.textContent = task.title;
      chip.appendChild(cb);
      chip.appendChild(txt);
      tasksBar.appendChild(chip);
    });
    container.appendChild(tasksBar);
  }

  const scrollWrap = document.createElement('div');
  scrollWrap.className = 'flex-1 overflow-y-auto';
  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-[72px_minmax(0,1fr)] relative';

  const hoursCol = document.createElement('div');
  hoursCol.className = 'border-r border-light-outline-variant bg-light-surface';
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    const cell = document.createElement('div');
    cell.style.height = `${HOUR_HEIGHT}px`;
    cell.className = 'pr-gutter-sm pt-gutter-xs text-right border-b border-light-outline-variant/60';
    const sp = document.createElement('span');
    sp.className = 'font-mono text-mono-sm text-light-outline tabular-nums';
    sp.textContent = `${pad2(h)}:00`;
    cell.appendChild(sp);
    hoursCol.appendChild(cell);
  }

  const eventsCol = document.createElement('div');
  eventsCol.className = 'relative bg-light-surface';
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.style.height = `${HOUR_HEIGHT}px`;
    slot.setAttribute('aria-label', `Create event at ${pad2(h)}:00`);
    slot.className = 'w-full block border-b border-light-outline-variant/60 hover:bg-light-surface-container-low/70 transition-colors duration-state-change text-left';
    slot.addEventListener('click', () => openModal({ dateStr: selectedDate, type: 'event', time: `${pad2(h)}:00` }));
    eventsCol.appendChild(slot);
  }

  dayEvents.forEach((ev) => {
    const meta = CATEGORY_META[ev.category];
    const startMin = timeToMinutes(ev.time || '09:00');
    const endMin = ev.endTime ? timeToMinutes(ev.endTime) : startMin + 60;
    const clampedStart = Math.max(START_HOUR * 60, startMin);
    const clampedEnd = Math.min((END_HOUR + 1) * 60, Math.max(clampedStart + 30, endMin));
    const topPx = ((clampedStart - START_HOUR * 60) / 60) * HOUR_HEIGHT;
    const heightPx = Math.max(36, ((clampedEnd - clampedStart) / 60) * HOUR_HEIGHT - 4);

    const card = document.createElement('button');
    card.type = 'button';
    card.style.top = `${topPx + 2}px`;
    card.style.height = `${heightPx}px`;
    card.className = `absolute left-3 right-3 px-gutter-md py-gutter-xs rounded-md border ${meta.pillBg} ${meta.weekBlockBorder} ${meta.pillText} text-left flex flex-col justify-center overflow-hidden hover:shadow-sm transition-shadow duration-state-change`;

    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-gutter-sm';
    const title = document.createElement('span');
    title.className = 'font-headline text-title-sm truncate';
    title.textContent = ev.title;
    const time = document.createElement('span');
    time.className = 'font-mono text-mono-sm tabular-nums shrink-0';
    time.textContent = `${formatLongTime(ev.time)}${ev.endTime ? ` – ${formatLongTime(ev.endTime)}` : ''}`;
    row.appendChild(title);
    row.appendChild(time);
    card.appendChild(row);

    if (ev.notes) {
      const notes = document.createElement('span');
      notes.className = 'font-body text-body-sm opacity-85 truncate';
      notes.textContent = ev.notes;
      card.appendChild(notes);
    }

    card.addEventListener('click', () => openEditModal(ev));
    eventsCol.appendChild(card);
  });

  grid.appendChild(hoursCol);
  grid.appendChild(eventsCol);
  scrollWrap.appendChild(grid);
  container.appendChild(scrollWrap);
}

function renderMainView() {
  const container = document.getElementById('main-calendar-view');
  if (viewMode === 'month') {
    renderMonthView(container);
  } else if (viewMode === 'week') {
    renderWeekView(container);
  } else {
    renderDayView(container);
  }
}

function renderDayDrawer() {
  const { month, day } = parseDateStr(selectedDate);
  const dateObj = dateStrToObj(selectedDate);
  const weekday = WEEKDAY_NAMES[dateObj.getDay()];
  const monthShort = SHORT_MONTHS[month];

  document.getElementById('drawer-date-title').textContent = `${weekday}, ${monthShort} ${day}`;
  document.getElementById('quick-title-input').placeholder = `Add ${quickType} for ${monthShort} ${day}...`;

  const todayBadge = document.getElementById('drawer-today-badge');
  if (selectedDate === TODAY_STR) {
    todayBadge.classList.remove('hidden');
  } else {
    todayBadge.classList.add('hidden');
  }

  const dayItems = getFilteredItemsForDate(selectedDate);
  const dayTasks = dayItems.filter((i) => i.type === 'task');
  const dayEvents = dayItems
    .filter((i) => i.type === 'event')
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  document.getElementById('drawer-date-subtitle').textContent =
    `${dayEvents.length} event${dayEvents.length === 1 ? '' : 's'} · ${dayTasks.length} task${dayTasks.length === 1 ? '' : 's'}`;

  const doneCount = dayTasks.filter((t) => t.done).length;
  document.getElementById('drawer-tasks-count').textContent = `${doneCount}/${dayTasks.length}`;
  document.getElementById('drawer-events-count').textContent = String(dayEvents.length);

  const tasksListEl = document.getElementById('drawer-tasks-list');
  tasksListEl.replaceChildren();

  if (dayTasks.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'font-body text-body-sm text-light-outline py-gutter-sm';
    empty.textContent = 'No tasks scheduled for this day.';
    tasksListEl.appendChild(empty);
  } else {
    dayTasks.forEach((task) => {
      const meta = CATEGORY_META[task.category];
      const row = document.createElement('div');
      row.className = 'group flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-md bg-light-surface border border-light-outline-variant hover:border-light-outline transition-colors duration-state-change';

      const label = document.createElement('label');
      label.className = 'flex items-center gap-gutter-sm flex-1 min-w-0 cursor-pointer';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!task.done;
      cb.className = 'w-4 h-4 rounded-sm border-light-outline text-light-primary focus:ring-light-primary shrink-0';
      cb.addEventListener('change', () => {
        task.done = cb.checked;
        persistToggle(task.id, task.done);
        renderAll();
      });

      const text = document.createElement('span');
      text.className = `font-body text-body-sm truncate ${task.done ? 'line-through text-light-outline' : 'text-light-on-surface'}`;
      text.textContent = task.title;

      label.appendChild(cb);
      label.appendChild(text);

      const rightControls = document.createElement('div');
      rightControls.className = 'flex items-center gap-gutter-xs shrink-0';

      const dot = document.createElement('span');
      dot.className = `w-2 h-2 rounded-full ${meta.dotBg}`;
      dot.title = meta.label;

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.setAttribute('aria-label', `Edit task ${task.title}`);
      editBtn.className = 'opacity-0 group-hover:opacity-100 focus:opacity-100 text-light-outline hover:text-light-primary transition-opacity duration-state-change';
      editBtn.appendChild(createMaterialIcon('edit', 'text-body-md'));
      editBtn.addEventListener('click', () => openEditModal(task));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.setAttribute('aria-label', `Delete task ${task.title}`);
      delBtn.className = 'opacity-0 group-hover:opacity-100 focus:opacity-100 text-light-outline hover:text-light-error transition-opacity duration-state-change';
      delBtn.appendChild(createMaterialIcon('delete', 'text-body-md'));
      delBtn.addEventListener('click', () => deleteItemById(task.id));

      rightControls.appendChild(dot);
      rightControls.appendChild(editBtn);
      rightControls.appendChild(delBtn);

      row.appendChild(label);
      row.appendChild(rightControls);
      tasksListEl.appendChild(row);
    });
  }

  const eventsListEl = document.getElementById('drawer-events-list');
  eventsListEl.replaceChildren();

  if (dayEvents.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'font-body text-body-sm text-light-outline py-gutter-sm';
    empty.textContent = 'No events scheduled for this day.';
    eventsListEl.appendChild(empty);
  } else {
    dayEvents.forEach((ev) => {
      const meta = CATEGORY_META[ev.category];
      const card = document.createElement('div');
      card.className = 'group p-gutter-md rounded-md bg-light-surface border border-light-outline-variant hover:border-light-outline flex flex-col gap-gutter-xs cursor-pointer transition-colors duration-state-change';

      const top = document.createElement('div');
      top.className = 'flex items-start justify-between gap-gutter-sm';

      const badge = document.createElement('span');
      badge.className = `px-gutter-sm py-gutter-2xs rounded-sm ${meta.pillBg} ${meta.pillText} font-label text-label-sm`;
      badge.textContent = meta.label;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.setAttribute('aria-label', `Delete event ${ev.title}`);
      delBtn.className = 'opacity-0 group-hover:opacity-100 focus:opacity-100 text-light-outline hover:text-light-error transition-opacity duration-state-change';
      delBtn.appendChild(createMaterialIcon('delete', 'text-body-md'));
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteItemById(ev.id);
      });

      top.appendChild(badge);
      top.appendChild(delBtn);

      const title = document.createElement('h4');
      title.className = 'font-headline text-title-sm text-light-on-surface';
      title.textContent = ev.title;

      const timeLine = document.createElement('div');
      timeLine.className = 'flex items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant tabular-nums';
      timeLine.appendChild(createMaterialIcon('schedule', 'text-body-sm'));
      const timeText = document.createElement('span');
      timeText.textContent = `${formatLongTime(ev.time)}${ev.endTime ? ` – ${formatLongTime(ev.endTime)}` : ''}`;
      timeLine.appendChild(timeText);

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(timeLine);

      if (ev.notes) {
        const notes = document.createElement('p');
        notes.className = 'font-body text-body-sm text-light-outline';
        notes.textContent = ev.notes;
        card.appendChild(notes);
      }

      card.addEventListener('click', () => openEditModal(ev));
      eventsListEl.appendChild(card);
    });
  }
}

function updateSidebarSummary() {
  const openTasks = items.filter((i) => i.type === 'task' && !i.done).length;
  const totalEvents = items.filter((i) => i.type === 'event').length;
  document.getElementById('sidebar-summary').textContent = `${totalEvents} events · ${openTasks} open tasks`;
}

function renderAll() {
  updateHeaderPeriodLabel();
  renderMiniCalendar();
  renderMainView();
  renderDayDrawer();
  updateSidebarSummary();
}

function deleteItemById(id) {
  const idx = items.findIndex((x) => x.id === id);
  if (idx !== -1) {
    items.splice(idx, 1);
    persistDelete(id);
    renderAll();
  }
}

// Modal logic
const modal = document.getElementById('create-item-modal');
const modalTabEvent = document.getElementById('modal-tab-event');
const modalTabTask = document.getElementById('modal-tab-task');
const modalTimeWrapper = document.getElementById('modal-time-wrapper');
const modalEndTimeWrapper = document.getElementById('modal-endtime-wrapper');
const modalDatetimeGrid = document.getElementById('modal-datetime-grid');
const deleteModalBtn = document.getElementById('delete-modal-btn');

function setModalType(type) {
  modalType = type;
  if (type === 'event') {
    modalTabEvent.className = 'py-gutter-xs rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-md transition-colors duration-state-change';
    modalTabTask.className = 'py-gutter-xs rounded-sm text-light-on-surface-variant border border-transparent font-label text-label-md transition-colors duration-state-change';
    modalTimeWrapper.classList.remove('hidden');
    modalEndTimeWrapper.classList.remove('hidden');
    modalDatetimeGrid.className = 'grid grid-cols-1 sm:grid-cols-3 gap-gutter-md';
  } else {
    modalTabTask.className = 'py-gutter-xs rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-md transition-colors duration-state-change';
    modalTabEvent.className = 'py-gutter-xs rounded-sm text-light-on-surface-variant border border-transparent font-label text-label-md transition-colors duration-state-change';
    modalTimeWrapper.classList.add('hidden');
    modalEndTimeWrapper.classList.add('hidden');
    modalDatetimeGrid.className = 'grid grid-cols-1 gap-gutter-md';
  }
}

function openModal({ dateStr, type = 'event', time = '10:00' } = {}) {
  editingItemId = null;
  document.getElementById('modal-standard-01-title').textContent = 'New calendar item';
  document.getElementById('modal-standard-01-desc').textContent = 'Create an event or task for any day.';
  document.getElementById('modal-date-input').value = dateStr || selectedDate;
  document.getElementById('modal-time-input').value = time;
  document.getElementById('modal-endtime-input').value = addMinutesToTime(time, 60);
  document.getElementById('modal-title-input').value = '';
  document.getElementById('modal-category-input').value = 'work';
  document.getElementById('modal-notes-input').value = '';
  deleteModalBtn.classList.add('hidden');
  setModalType(type);
  modal.showModal();
}

function openEditModal(item) {
  editingItemId = item.id;
  document.getElementById('modal-standard-01-title').textContent = 'Edit calendar item';
  document.getElementById('modal-standard-01-desc').textContent = 'Update details or move this item to another day.';
  document.getElementById('modal-date-input').value = item.date;
  document.getElementById('modal-time-input').value = item.time || '10:00';
  document.getElementById('modal-endtime-input').value = item.endTime || addMinutesToTime(item.time || '10:00', 60);
  document.getElementById('modal-title-input').value = item.title;
  document.getElementById('modal-category-input').value = item.category;
  document.getElementById('modal-notes-input').value = item.notes || '';
  deleteModalBtn.classList.remove('hidden');
  setModalType(item.type);
  modal.showModal();
}

modalTabEvent.addEventListener('click', () => setModalType('event'));
modalTabTask.addEventListener('click', () => setModalType('task'));
document.getElementById('open-create-modal-btn').addEventListener('click', () => openModal({ dateStr: selectedDate, type: 'event' }));
document.getElementById('drawer-open-modal-btn').addEventListener('click', () => openModal({ dateStr: selectedDate, type: 'event' }));
document.getElementById('close-modal-btn').addEventListener('click', () => modal.close());
document.getElementById('cancel-modal-btn').addEventListener('click', () => modal.close());

deleteModalBtn.addEventListener('click', () => {
  if (editingItemId) {
    deleteItemById(editingItemId);
    editingItemId = null;
  }
  modal.close();
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

document.getElementById('modal-create-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('modal-title-input').value.trim();
  const date = document.getElementById('modal-date-input').value;
  const time = document.getElementById('modal-time-input').value;
  const endTime = document.getElementById('modal-endtime-input').value;
  const category = document.getElementById('modal-category-input').value;
  const notes = document.getElementById('modal-notes-input').value.trim();
  if (!title || !date) return;

  if (editingItemId) {
    const existing = items.find((i) => i.id === editingItemId);
    if (existing) {
      existing.type = modalType;
      existing.date = date;
      existing.time = modalType === 'event' ? time : undefined;
      existing.endTime = modalType === 'event' ? endTime : undefined;
      existing.title = title;
      existing.category = category;
      existing.notes = notes;
      persistUpdate(existing);
    }
  } else {
    const newItem = {
      id: `${Date.now()}`,
      type: modalType,
      date,
      time: modalType === 'event' ? time : undefined,
      endTime: modalType === 'event' ? endTime : undefined,
      title,
      category,
      notes,
      done: false,
    };
    items.push(newItem);
    persistCreate(newItem);
  }

  selectedDate = date;
  const parsed = parseDateStr(date);
  currentYear = parsed.year;
  currentMonth = parsed.month;
  editingItemId = null;
  modal.close();
  renderAll();
});

// Quick add form in Day Drawer
const quickTypeTask = document.getElementById('quick-type-task');
const quickTypeEvent = document.getElementById('quick-type-event');

function setQuickType(type) {
  quickType = type;
  if (type === 'task') {
    quickTypeTask.className = 'px-gutter-sm py-gutter-xs rounded-sm bg-light-surface text-light-primary font-label text-label-sm transition-colors duration-state-change';
    quickTypeEvent.className = 'px-gutter-sm py-gutter-xs rounded-sm text-light-on-surface-variant font-label text-label-sm transition-colors duration-state-change';
  } else {
    quickTypeEvent.className = 'px-gutter-sm py-gutter-xs rounded-sm bg-light-surface text-light-primary font-label text-label-sm transition-colors duration-state-change';
    quickTypeTask.className = 'px-gutter-sm py-gutter-xs rounded-sm text-light-on-surface-variant font-label text-label-sm transition-colors duration-state-change';
  }
  renderDayDrawer();
}

quickTypeTask.addEventListener('click', () => setQuickType('task'));
quickTypeEvent.addEventListener('click', () => setQuickType('event'));

document.getElementById('quick-add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('quick-title-input');
  const title = input.value.trim();
  const category = document.getElementById('quick-category').value;
  if (!title) return;

  const newItem = {
    id: `${Date.now()}`,
    type: quickType,
    date: selectedDate,
    time: quickType === 'event' ? '12:00' : undefined,
    endTime: quickType === 'event' ? '13:00' : undefined,
    title,
    category,
    done: false,
  };
  items.push(newItem);
  persistCreate(newItem);
  input.value = '';
  renderAll();
});

// View Switcher
document.querySelectorAll('#view-switcher button[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    viewMode = btn.dataset.view;
    document.querySelectorAll('#view-switcher button[data-view]').forEach((b) => {
      const active = b.dataset.view === viewMode;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.className = active
        ? 'px-gutter-md py-gutter-xs rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0'
        : 'px-gutter-md py-gutter-xs rounded-sm text-light-on-surface-variant hover:text-light-on-surface border border-transparent font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0';
    });
    renderAll();
  });
});

// Navigation & Filters
document.getElementById('today-btn').addEventListener('click', () => {
  currentYear = 2026;
  currentMonth = 11;
  selectedDate = TODAY_STR;
  renderAll();
});

function shiftMonth(delta) {
  currentMonth += delta;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  renderAll();
}

function shiftMainPeriod(delta) {
  if (viewMode === 'month') {
    shiftMonth(delta);
  } else if (viewMode === 'week') {
    selectedDate = addDays(selectedDate, delta * 7);
    const parsed = parseDateStr(selectedDate);
    currentYear = parsed.year;
    currentMonth = parsed.month;
    renderAll();
  } else {
    selectedDate = addDays(selectedDate, delta);
    const parsed = parseDateStr(selectedDate);
    currentYear = parsed.year;
    currentMonth = parsed.month;
    renderAll();
  }
}

document.getElementById('prev-month-btn').addEventListener('click', () => shiftMainPeriod(-1));
document.getElementById('next-month-btn').addEventListener('click', () => shiftMainPeriod(1));
document.getElementById('mini-prev-btn').addEventListener('click', () => shiftMonth(-1));
document.getElementById('mini-next-btn').addEventListener('click', () => shiftMonth(1));

// Sidebar & Mobile Drawer toggles
const leftSidebar = document.getElementById('left-sidebar');
const mobileSidebarBackdrop = document.getElementById('mobile-sidebar-backdrop');
const dayDrawer = document.getElementById('day-drawer');
const mobileDrawerBackdrop = document.getElementById('mobile-drawer-backdrop');

function closeMobileOverlays() {
  mobileSidebarBackdrop.classList.add('hidden');
  leftSidebar.classList.remove('fixed', 'inset-y-0', 'left-0', 'z-40', 'flex', 'shadow-xl');
  leftSidebar.classList.add('hidden');
  if (desktopSidebarVisible) {
    leftSidebar.classList.add('md:flex');
  }

  mobileDrawerBackdrop.classList.add('hidden');
  dayDrawer.classList.remove('fixed', 'inset-y-0', 'right-0', 'z-40', 'flex', 'shadow-xl');
  dayDrawer.classList.add('hidden', 'lg:flex');
}

function openMobileDrawer() {
  if (window.innerWidth < 1024) {
    mobileDrawerBackdrop.classList.remove('hidden');
    dayDrawer.classList.remove('hidden');
    dayDrawer.classList.add('fixed', 'inset-y-0', 'right-0', 'z-40', 'flex', 'shadow-xl');
  }
}

document.getElementById('toggle-sidebar-btn').addEventListener('click', () => {
  if (window.innerWidth >= 768) {
    desktopSidebarVisible = !desktopSidebarVisible;
    leftSidebar.classList.toggle('md:flex', desktopSidebarVisible);
  } else {
    const isMobileOpen = !mobileSidebarBackdrop.classList.contains('hidden');
    if (isMobileOpen) {
      closeMobileOverlays();
    } else {
      mobileSidebarBackdrop.classList.remove('hidden');
      leftSidebar.classList.remove('hidden');
      leftSidebar.classList.add('fixed', 'inset-y-0', 'left-0', 'z-40', 'flex', 'shadow-xl');
    }
  }
});

document.getElementById('toggle-drawer-btn').addEventListener('click', () => {
  const isMobileOpen = !mobileDrawerBackdrop.classList.contains('hidden');
  if (isMobileOpen) {
    closeMobileOverlays();
  } else {
    openMobileDrawer();
  }
});

mobileSidebarBackdrop.addEventListener('click', closeMobileOverlays);
mobileDrawerBackdrop.addEventListener('click', closeMobileOverlays);
document.getElementById('close-mobile-drawer-btn').addEventListener('click', closeMobileOverlays);

document.getElementById('search-input').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderAll();
});

document.querySelectorAll('.cal-filter').forEach((cb) => {
  cb.addEventListener('change', () => {
    if (cb.checked) activeCalendars.add(cb.value);
    else activeCalendars.delete(cb.value);
    renderAll();
  });
});

document.getElementById('show-tasks-filter').addEventListener('change', (e) => {
  showTasks = e.target.checked;
  renderAll();
});

// Initial render & attempt PHP/MySQL backend sync
renderAll();
initBackendData();
