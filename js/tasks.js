// =====================================================
//  LifeOS – Soft Aesthetic Tasks (v3.1)
// =====================================================

function renderTasks() {
  const screen = document.getElementById('screen-tasks');
  const tasks = getTasks();
  const pending = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);

  screen.innerHTML = `
    <!-- HEADER -->
    <div class="header-top animate-slide">
      <div class="btn-round" onclick="navigate('home')"> < </div>
      <h1 style="font-size:16px; color:var(--text-muted); font-weight:600;">Daily Plans</h1>
      <button class="btn-round" onclick="openAddTask()">+</button>
    </div>

    <h1 style="margin-bottom:32px; font-size:28px;" class="animate-slide">My Schedule</h1>

    <!-- PENDING TASKS -->
    <div class="section-header animate-slide">
      <h1>To-do (${pending.length})</h1>
    </div>
    
    <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:40px;" class="animate-slide">
      ${pending.length ? pending.map(taskCard).join('') : `
        <div class="empty-state"><span class="emoji">🍃</span><p>All clear for today!</p></div>
      `}
    </div>

    <!-- COMPLETED -->
    ${done.length ? `
    <div class="section-header animate-slide" style="opacity:0.6;">
      <h1>Completed</h1>
      <button onclick="clearDoneTasks()" style="font-size:12px; color:var(--danger); border:none; background:none; font-weight:600;">Clear</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:12px; opacity:0.6;" class="animate-slide">
      ${done.map(taskCard).join('')}
    </div>` : ''}
  `;
}

function taskCard(t) {
  return `
    <div class="card" style="display:flex; justify-content:space-between; align-items:center; padding:16px 20px; margin:0;">
      <div style="display:flex; gap:16px; align-items:center;">
        <div class="checkbox-wrap ${t.done ? 'checked' : ''}" onclick="toggleTask('${t.id}')"></div>
        <div>
          <p style="font-weight:600; font-size:15px; ${t.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${t.title}</p>
          <div style="display:flex; gap:8px; align-items:center; margin-top:2px;">
            ${priorityPill(t.priority)}
            ${t.cost ? `<span style="font-size:11px; color:var(--primary); font-weight:700;">₨ ${t.cost}</span>` : ''}
          </div>
        </div>
      </div>
      <button onclick="deleteTaskAction('${t.id}')" style="background:none; border:none; font-size:16px; opacity:0.3;">🗑️</button>
    </div>
  `;
}

function openAddTask() {
  openModal(`
    <h2 class="modal-title">New Plan</h2>
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div class="form-group">
        <label class="input-label">Title</label>
        <div class="input-wrap"><input id="m-task-title" placeholder="e.g. Morning Meditation" /></div>
      </div>
      <div class="form-row" style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div class="form-group">
          <label class="input-label">Priority</label>
          <div class="input-wrap">
            <select id="m-task-priority">
              <option value="high">High</option>
              <option value="medium" selected>Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="input-label">Cost (Optional)</label>
          <div class="input-wrap"><input type="number" id="m-task-cost" placeholder="0" /></div>
        </div>
      </div>
      <button class="btn btn-primary btn-full" style="background:var(--accent-black); color:white; border-radius:30px; padding:16px;" onclick="submitTask()">Add to Schedule</button>
    </div>
  `);
}

function submitTask() {
  const title = document.getElementById('m-task-title').value.trim();
  if (!title) return showToast('Enter a task title', 'error');
  
  const cost = Number(document.getElementById('m-task-cost').value);

  addTask({
    title,
    priority: document.getElementById('m-task-priority').value,
    cost: cost || 0,
    dueDate: today()
  });
  closeModal();
  renderTasks();
  renderHome();
  showToast('Plan added ✅');
}

function toggleTask(id) {
  const t = getTasks().find(x => x.id === id);
  if (t) { updateTask(id, { done: !t.done }); renderTasks(); renderHome(); }
}

function deleteTaskAction(id) {
  deleteTask(id);
  renderTasks();
  renderHome();
  showToast('Plan deleted');
}

function clearDoneTasks() {
  STATE.tasks = STATE.tasks.filter(t => !t.done);
  saveState();
  renderTasks();
  renderHome();
  showToast('Cleared completed plans');
}
