// =====================================================
//  LifeOS – Utility Helpers
// =====================================================

function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
function now()  { return new Date().toISOString(); }
function today(){ return fmtDate(new Date()); }
function fmtDate(d) { return d.toISOString().slice(0, 10); }
function weekStart() {
  const d = new Date();
  d.setDate(d.getDate() - d.getDay());
  return fmtDate(d);
}
function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  if (h < 21) return 'Good Evening';
  return 'Good Night';
}
function fmtCurrency(n) {
  return '₨ ' + Number(n).toLocaleString('en-PK', { minimumFractionDigits: 0 });
}
function fmtDateDisplay(str) {
  if (!str) return '';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function daysUntil(dateStr) {
  const diff = new Date(dateStr + 'T00:00:00') - new Date(today() + 'T00:00:00');
  return Math.ceil(diff / 86400000);
}

// ---- TOAST ----
function showToast(msg, type = 'default') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.className = 'toast'; }, 2600);
}

// ---- MODAL ----
let _modalOpen = false;
function openModal(html) {
  const overlay = document.getElementById('modal-overlay');
  const container = document.getElementById('modal-container');
  container.innerHTML = `<div class="modal-drag"></div>${html}`;
  overlay.classList.remove('hidden');
  container.classList.remove('hidden');
  requestAnimationFrame(() => {
    overlay.classList.add('visible');
    container.classList.add('visible');
  });
  overlay.onclick = closeModal;
  _modalOpen = true;
}
function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  const container = document.getElementById('modal-container');
  overlay.classList.remove('visible');
  container.classList.remove('visible');
  setTimeout(() => {
    overlay.classList.add('hidden');
    container.classList.add('hidden');
    container.innerHTML = '';
  }, 300);
  _modalOpen = false;
}

// ---- PRIORITY PILL ----
function priorityPill(p) {
  const map = { high: ['red','🔴'], medium: ['yellow','🟡'], low: ['green','🟢'] };
  const [cls, icon] = map[p] || ['blue','⚪'];
  return `<span class="pill pill-${cls}">${icon} ${p.charAt(0).toUpperCase()+p.slice(1)}</span>`;
}

// ---- TRANSACTION TYPE ----
function txMeta(type) {
  const map = {
    income:     { icon:'💵', label:'Income',     color:'green',  sign:'+' },
    expense:    { icon:'💸', label:'Expense',    color:'red',    sign:'-' },
    loan_given: { icon:'🤝', label:'Loan Given', color:'yellow', sign:'-' },
    loan_taken: { icon:'📥', label:'Loan Taken', color:'blue',   sign:'+' },
    refund:     { icon:'↩️', label:'Refund',     color:'purple', sign:'+' },
  };
  return map[type] || { icon:'💱', label: type, color:'blue', sign:'' };
}

// ---- HEALTH SCORE COLOR ----
function scoreColor(s) {
  if (s >= 80) return 'green';
  if (s >= 50) return 'yellow';
  return 'red';
}

// ---- ANIMATE VALUE ----
function animateValue(el, from, to, duration = 600, prefix = '', suffix = '') {
  const start = performance.now();
  const update = (ts) => {
    const p = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + Math.round(from + (to - from) * ease).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
