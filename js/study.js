// =====================================================
//  LifeOS – Soft Aesthetic Study Module (v3.2)
// =====================================================

function renderStudy() {
  const screen = document.getElementById('screen-study');
  const assignments = getAssignments();
  const exams = getExams();
  const pendingAssignments = assignments.filter(a => !a.done);
  const completedAssignments = assignments.filter(a => a.done);

  screen.innerHTML = `
    <!-- HEADER -->
    <div class="header-top animate-slide">
      <div class="btn-round" onclick="navigate('home')"> < </div>
      <h1 style="font-size:16px; color:var(--text-muted); font-weight:600;">Academic Hub</h1>
      <div style="width:44px;"></div>
    </div>

    <div style="margin-bottom:32px;" class="animate-slide">
      <h1 style="font-size:28px;">Study Planner</h1>
      <div style="display:flex; gap:12px; margin-top:20px;">
         <button class="pill-btn active" style="flex:1;" onclick="openAddAssignment()">+ Assignment</button>
         <button class="pill-btn" style="flex:1; background:var(--secondary-soft); color:var(--secondary);" onclick="openAddExam()">+ Exam</button>
      </div>
    </div>

    <!-- EXAMS SECTION -->
    <div class="section-header animate-slide" style="animation-delay: 0.1s;">
      <h1>Upcoming Exams</h1>
    </div>
    <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:32px;" class="animate-slide" style="animation-delay: 0.1s;">
      ${exams.length ? exams.sort((a,b) => a.date.localeCompare(b.date)).map(renderExamCard).join('') : `
        <div class="empty-state"><span class="emoji">🎓</span><p>No exams scheduled.</p></div>
      `}
    </div>

    <!-- ASSIGNMENTS SECTION -->
    <div class="section-header animate-slide" style="animation-delay: 0.2s;">
      <h1>Assignments (${pendingAssignments.length})</h1>
    </div>
    <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:40px;" class="animate-slide" style="animation-delay: 0.2s;">
      ${pendingAssignments.length ? pendingAssignments.map(renderAssignmentCard).join('') : `
        <div class="empty-state"><span class="emoji">📝</span><p>All assignments done!</p></div>
      `}
    </div>

    ${completedAssignments.length ? `
    <div class="section-header animate-slide" style="opacity:0.6; animation-delay: 0.3s;">
      <h1>Completed</h1>
    </div>
    <div style="display:flex; flex-direction:column; gap:12px; opacity:0.6;" class="animate-slide" style="animation-delay: 0.3s;">
      ${completedAssignments.map(renderAssignmentCard).join('')}
    </div>` : ''}
  `;
}

function renderExamCard(e) {
  const isSoon = daysUntil(e.date) <= 3 && daysUntil(e.date) >= 0;
  return `
    <div class="card" style="display:flex; justify-content:space-between; align-items:center; padding:16px 20px; margin:0; border-left: 4px solid ${isSoon ? 'var(--danger)' : 'var(--secondary)'};">
      <div style="flex:1;">
        <p style="font-size:15px; font-weight:700;">${e.subject}</p>
        <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">📍 ${e.location || 'Online'} • 🕒 ${e.time || 'TBA'}</p>
      </div>
      <div style="text-align:right;">
        <p style="font-size:13px; font-weight:700; color:${isSoon ? 'var(--danger)' : 'var(--text-primary)'};">${fmtDateDisplay(e.date)}</p>
        <p style="font-size:10px; color:var(--text-muted);">${daysUntil(e.date)}d left</p>
      </div>
      <button onclick="deleteExamAction('${e.id}')" style="margin-left:12px; font-size:16px; opacity:0.3; background:none; border:none;">🗑️</button>
    </div>
  `;
}

function renderAssignmentCard(a) {
  return `
    <div class="card" style="display:flex; justify-content:space-between; align-items:center; padding:16px 20px; margin:0;">
      <div style="display:flex; gap:16px; align-items:center;">
        <div class="checkbox-wrap ${a.done ? 'checked' : ''}" onclick="toggleAssignment('${a.id}')"></div>
        <div>
          <p style="font-size:14px; font-weight:700; ${a.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${a.title}</p>
          <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">${a.subject} • Due ${fmtDateDisplay(a.dueDate)}</p>
        </div>
      </div>
      <button onclick="deleteAssignmentAction('${a.id}')" style="font-size:16px; opacity:0.3; background:none; border:none;">🗑️</button>
    </div>
  `;
}

// --- MODALS ---

function openAddAssignment() {
  openModal(`
    <h2 class="modal-title">New Assignment</h2>
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div class="form-group">
        <label class="input-label">Subject</label>
        <div class="input-wrap"><input id="m-assign-subject" placeholder="e.g. Physics" /></div>
      </div>
      <div class="form-group">
        <label class="input-label">Task/Title</label>
        <div class="input-wrap"><input id="m-assign-title" placeholder="e.g. Lab Report" /></div>
      </div>
      <div class="form-group">
        <label class="input-label">Due Date</label>
        <div class="input-wrap"><input type="date" id="m-assign-date" /></div>
      </div>
      <button class="btn btn-primary btn-full" style="background:var(--accent-black); color:white; border-radius:30px; padding:16px;" onclick="submitAssignment()">Save Assignment</button>
    </div>
  `);
}

function openAddExam() {
  openModal(`
    <h2 class="modal-title">New Exam</h2>
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div class="form-group">
        <label class="input-label">Subject</label>
        <div class="input-wrap"><input id="m-exam-subject" placeholder="e.g. Calculus" /></div>
      </div>
      <div class="form-row" style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div class="form-group">
          <label class="input-label">Date</label>
          <div class="input-wrap"><input type="date" id="m-exam-date" /></div>
        </div>
        <div class="form-group">
          <label class="input-label">Time</label>
          <div class="input-wrap"><input type="time" id="m-exam-time" /></div>
        </div>
      </div>
      <button class="btn btn-primary btn-full" style="background:var(--secondary); color:white; border-radius:30px; padding:16px;" onclick="submitExam()">Add Exam</button>
    </div>
  `);
}

function submitAssignment() {
  const subject = document.getElementById('m-assign-subject').value.trim();
  const title = document.getElementById('m-assign-title').value.trim();
  const dueDate = document.getElementById('m-assign-date').value || today();
  if (!subject || !title) return showToast('Enter subject and title', 'error');
  addAssignment({ subject, title, dueDate });
  closeModal();
  renderStudy();
  renderHome();
  showToast('Assignment added 📝');
}

function submitExam() {
  const subject = document.getElementById('m-exam-subject').value.trim();
  const date = document.getElementById('m-exam-date').value;
  const time = document.getElementById('m-exam-time').value;
  if (!subject || !date) return showToast('Enter subject and date', 'error');
  addExam({ subject, date, time });
  closeModal();
  renderStudy();
  renderHome();
  showToast('Exam scheduled 🎓');
}

function toggleAssignment(id) {
  const a = getAssignments().find(x => x.id === id);
  if (a) { updateAssignment(id, { done: !a.done }); renderStudy(); renderHome(); }
}

function deleteAssignmentAction(id) {
  deleteAssignment(id);
  renderStudy();
  renderHome();
}

function deleteExamAction(id) {
  deleteExam(id);
  renderStudy();
  renderHome();
}
