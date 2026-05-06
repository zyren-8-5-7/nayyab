// =====================================================
//  LifeOS – Persistent Data Store (localStorage)
// =====================================================

const DB_KEY = 'lifeos_v1';

const DEFAULT_STATE = {
  tasks: [],
  transactions: [],
  goals: { weeklyLimit: 2000, weeklySaving: 500 },
  wishlist: [],
  assignments: [],
  exams: [],
  health: {},      // keyed by YYYY-MM-DD
  profile: { name: 'Tipu Sultan', avatar: '👤' }
};

let STATE = {};

function loadState() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    STATE = raw ? JSON.parse(raw) : deepClone(DEFAULT_STATE);
  } catch (e) {
    STATE = deepClone(DEFAULT_STATE);
  }
}

function saveState() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(STATE)); }
  catch (e) { console.error('Save failed', e); }
}

function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

// ---- TASKS ----
function getTasks() { return STATE.tasks || []; }
function addTask(task) {
  task.id = uid();
  task.createdAt = now();
  task.done = false;
  STATE.tasks.unshift(task);
  saveState();
}
function updateTask(id, patch) {
  const t = STATE.tasks.find(x => x.id === id);
  if (t) { Object.assign(t, patch); saveState(); }
}
function deleteTask(id) {
  STATE.tasks = STATE.tasks.filter(x => x.id !== id);
  saveState();
}

// ---- TRANSACTIONS ----
function getTransactions() { return STATE.transactions || []; }
function addTransaction(tx) {
  tx.id = uid();
  tx.date = tx.date || today();
  STATE.transactions.unshift(tx);
  saveState();
}
function deleteTransaction(id) {
  STATE.transactions = STATE.transactions.filter(x => x.id !== id);
  saveState();
}
function getBalance() {
  return STATE.transactions.reduce((sum, tx) => {
    if (tx.type === 'income' || tx.type === 'loan_taken' || tx.type === 'refund') return sum + Number(tx.amount);
    if (tx.type === 'expense' || tx.type === 'loan_given') return sum - Number(tx.amount);
    return sum;
  }, 0);
}
function getWeeklyExpense() {
  const start = weekStart();
  return STATE.transactions
    .filter(tx => tx.type === 'expense' && tx.date >= start)
    .reduce((s, tx) => s + Number(tx.amount), 0);
}

// ---- GOALS ----
function getGoals() { return STATE.goals; }
function saveGoals(g) { STATE.goals = g; saveState(); }

// ---- WISHLIST ----
function getWishlist() { return STATE.wishlist || []; }
function addWishlistItem(item) {
  item.id = uid();
  item.addedAt = today();
  STATE.wishlist.push(item);
  saveState();
}
function deleteWishlistItem(id) {
  STATE.wishlist = STATE.wishlist.filter(x => x.id !== id);
  saveState();
}

// ---- ASSIGNMENTS ----
function getAssignments() { return STATE.assignments || []; }
function addAssignment(a) {
  a.id = uid(); a.done = false;
  STATE.assignments.unshift(a);
  saveState();
}
function updateAssignment(id, patch) {
  const a = STATE.assignments.find(x => x.id === id);
  if (a) { Object.assign(a, patch); saveState(); }
}
function deleteAssignment(id) {
  STATE.assignments = STATE.assignments.filter(x => x.id !== id);
  saveState();
}

// ---- EXAMS ----
function getExams() { return STATE.exams || []; }
function addExam(e) {
  e.id = uid();
  STATE.exams.push(e);
  saveState();
}
function deleteExam(id) {
  STATE.exams = STATE.exams.filter(x => x.id !== id);
  saveState();
}

// ---- HEALTH ----
function getHealthDay(dateStr) {
  return STATE.health[dateStr] || { food: false, exercise: false, mins: 0, score: 0 };
}
function saveHealthDay(dateStr, data) {
  data.score = calcHealthScore(data);
  STATE.health[dateStr] = data;
  saveState();
}
function calcHealthScore(h) {
  let s = 0;
  if (h.food) s += 50;
  if (h.exercise) s += 30;
  s += Math.min(20, Math.floor(h.mins / 3));
  return s;
}
function getHealthStreak() {
  let streak = 0;
  let d = new Date();
  while (true) {
    const key = fmtDate(d);
    const h = STATE.health[key];
    if (h && (h.food || h.exercise)) { streak++; d.setDate(d.getDate() - 1); }
    else break;
    if (streak > 365) break;
  }
  return streak;
}
function getWeeklyHealth() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = fmtDate(d);
    const h = STATE.health[key] || { mins: 0 };
    days.push({ label: ['Su','Mo','Tu','We','Th','Fr','Sa'][d.getDay()], mins: h.mins || 0 });
  }
  return days;
}

// ---- PROFILE ----
function getProfile() { return STATE.profile || DEFAULT_STATE.profile; }

loadState();
