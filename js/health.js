// =====================================================
//  LifeOS – Soft Aesthetic Health Tracker (v3.2)
// =====================================================

function renderHealth() {
  const screen = document.getElementById('screen-health');
  const todayKey = today();
  const dayData = getHealthDay(todayKey);
  const streak = getHealthStreak();

  screen.innerHTML = `
    <!-- HEADER -->
    <div class="header-top animate-slide">
      <div class="btn-round" onclick="navigate('home')"> < </div>
      <h1 style="font-size:16px; color:var(--text-muted); font-weight:600;">Vitality Track</h1>
      <div style="width:44px;"></div>
    </div>

    <div style="margin-bottom:32px;" class="animate-slide">
      <h1 style="font-size:28px;">Daily Wellness</h1>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
         <span style="font-size:13px; color:var(--text-muted); font-weight:500;">Active Streak</span>
         <span style="font-size:14px; font-weight:700; color:var(--primary);">🔥 ${streak} Days</span>
      </div>
    </div>

    <!-- DAILY GOALS CARD -->
    <div class="card animate-slide" style="padding:24px; animation-delay: 0.1s;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
        <h2 style="font-size:18px;">Today's Goals</h2>
        <span class="pill" style="background:var(--primary-soft); color:var(--primary); font-size:11px; font-weight:800;">${dayData.score}% Score</span>
      </div>

      <div style="display:flex; flex-direction:column; gap:20px;">
        <!-- Food -->
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; gap:16px; align-items:center;">
            <div class="btn-round" style="background:#f0fff4; border:none; color:#22c55e;">🥗</div>
            <div>
              <p style="font-size:14px; font-weight:600;">Healthy Food</p>
              <p style="font-size:11px; color:var(--text-muted);">Eat clean today</p>
            </div>
          </div>
          <div class="checkbox-wrap ${dayData.food ? 'checked' : ''}" onclick="toggleHealth('food')"></div>
        </div>

        <!-- Exercise -->
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; gap:16px; align-items:center;">
            <div class="btn-round" style="background:#eff6ff; border:none; color:#3b82f6;">🏃</div>
            <div>
              <p style="font-size:14px; font-weight:600;">Exercise</p>
              <p style="font-size:11px; color:var(--text-muted);">Stay active</p>
            </div>
          </div>
          <div class="checkbox-wrap ${dayData.exercise ? 'checked' : ''}" onclick="toggleHealth('exercise')"></div>
        </div>

        <hr style="border:none; border-top:1px solid #eee;">

        <!-- Active Mins Slider -->
        <div>
          <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
            <span style="font-size:14px; font-weight:600;">Active Minutes</span>
            <span style="font-size:14px; font-weight:700; color:var(--primary);">${dayData.mins || 0}m</span>
          </div>
          <input type="range" min="0" max="120" step="5" value="${dayData.mins || 0}" 
                 style="width:100%; accent-color:var(--primary);"
                 oninput="updateHealthMins(this.value)">
        </div>
      </div>
    </div>

    <!-- WEEKLY ACTIVITY (From Ref) -->
    <div class="section-header animate-slide" style="margin-top:32px; animation-delay: 0.2s;">
      <h1>Activity History</h1>
    </div>
    <div class="chart-container animate-slide" style="animation-delay: 0.2s;">
      ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `
        <div class="chart-bar-wrap">
          <div class="chart-bar ${i === new Date().getDay()-1 ? 'active' : ''}" style="height: ${[30, 80, 50, 90, 40, 60, 20][i]}px;">
             <span style="font-size:9px;">${d}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function toggleHealth(field) {
  const date = today();
  const data = getHealthDay(date);
  data[field] = !data[field];
  saveHealthDay(date, data);
  renderHealth();
  renderHome();
}

function updateHealthMins(val) {
  const date = today();
  const data = getHealthDay(date);
  data.mins = parseInt(val);
  saveHealthDay(date, data);
  // Re-render to update the number display
  renderHealth();
  renderHome();
}
