// =====================================================
//  LifeOS – Soft Aesthetic Home (v3.2)
// =====================================================

function renderHome() {
  const screen = document.getElementById('screen-home');
  const profile = getProfile();
  const tasks = getTasks().filter(t => !t.done).slice(0, 3);
  const balance = getBalance();
  const todayHealth = getHealthDay(today());
  const streak = getHealthStreak();
  const upcomingExam = getExams().filter(e => e.date >= today()).sort((a,b) => a.date.localeCompare(b.date))[0];
  const wishlist = getWishlist().filter(item => balance >= item.price);

  const todayDate = new Date();
  const dayName = todayDate.toLocaleDateString('en-US', { weekday: 'short' });
  const dayNum = todayDate.getDate();

  screen.innerHTML = `
    <!-- HEADER -->
    <div class="header-top animate-slide">
      <div style="display:flex; gap:12px; align-items:center;">
        <div class="profile-img" style="background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=Tipu'); background-size:cover;"></div>
        <div>
          <p style="font-size:13px; color:var(--text-muted); font-weight:500;">Good ${greeting().split(' ')[1]},</p>
          <p style="font-size:12px; color:var(--text-primary); font-weight:700;">${profile.name}</p>
        </div>
      </div>
      <div class="search-btn">🔍</div>
    </div>

    <!-- DAILY PULSE CARD (Ref styled) -->
    <div class="challenge-box animate-slide" style="animation-delay: 0.1s; background: linear-gradient(135deg, #fff, #fff0eb);">
      <div style="max-width: 65%; position:relative; z-index:2;">
        <h2 style="font-size:24px; margin-bottom:4px;">Daily Wellness</h2>
        <p style="font-size:12px; color:var(--text-secondary); line-height:1.4;">Your health score: <b>${todayHealth.score}%</b></p>
        
        <div style="display:flex; gap:8px; margin-top:20px;">
           <div class="pill" style="background:var(--primary); color:white; font-size:10px; padding:6px 12px;">🔥 ${streak} DAY STREAK</div>
           <div class="pill" style="background:white; color:var(--text-primary); font-size:10px; padding:6px 12px; border:1px solid #eee;">₨ ${balance.toLocaleString()}</div>
        </div>
      </div>
      <img src="assets/clock.png" alt="3D Clock">
    </div>

    <!-- WEEKLY CALENDAR -->
    <div class="calendar-strip animate-slide" style="animation-delay: 0.2s;">
      ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => {
        const isActive = d === dayName;
        return `
          <div class="cal-day ${isActive ? 'active' : ''}">
            <span class="cal-lbl">${d}</span>
            <div class="cal-dot">${isActive ? dayNum : ''}</div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- MODULE SUMMARIES -->
    <div class="section-header animate-slide" style="animation-delay: 0.3s;">
      <h1>Academic & Wealth</h1>
    </div>
    
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:32px;" class="animate-slide" style="animation-delay: 0.3s;">
      <!-- Study Pulse -->
      <div class="card" onclick="navigate('study')" style="margin:0; padding:16px; cursor:pointer;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
           <span style="font-size:18px;">🎓</span>
           <span style="font-size:10px; font-weight:800; color:var(--primary);">STUDY</span>
        </div>
        <p style="font-size:13px; font-weight:700;">${upcomingExam ? upcomingExam.subject : 'No Exams'}</p>
        <p style="font-size:10px; color:var(--text-muted); margin-top:4px;">
           ${upcomingExam ? `In ${daysUntil(upcomingExam.date)} days` : 'All clear for now'}
        </p>
      </div>

      <!-- Money Pulse -->
      <div class="card" onclick="navigate('money')" style="margin:0; padding:16px; cursor:pointer;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
           <span style="font-size:18px;">💰</span>
           <span style="font-size:10px; font-weight:800; color:var(--success);">FINANCE</span>
        </div>
        <p style="font-size:13px; font-weight:700;">Wishlist</p>
        <p style="font-size:10px; color:var(--text-muted); margin-top:4px;">
           ${wishlist.length ? `${wishlist.length} items affordable` : 'Keep saving up!'}
        </p>
      </div>
    </div>

    <!-- PENDING PLANS (Tasks) -->
    <div class="section-header animate-slide" style="animation-delay: 0.4s;">
      <h1>Pending Plans (${tasks.length})</h1>
      <a href="#" class="see-all" onclick="navigate('tasks')">See All ></a>
    </div>
    
    <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:32px;" class="animate-slide" style="animation-delay: 0.4s;">
      ${tasks.length ? tasks.map(t => `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; padding:16px 20px; margin:0;">
          <div style="display:flex; gap:12px; align-items:center;">
            <div class="checkbox-wrap" onclick="toggleTask('${t.id}')"></div>
            <div>
              <p style="font-size:14px; font-weight:700;">${t.title}</p>
              <div style="display:flex; gap:8px; align-items:center; margin-top:2px;">
                 <span style="font-size:9px; color:var(--text-muted); font-weight:600;">${t.priority.toUpperCase()}</span>
                 ${t.cost ? `<span style="font-size:10px; color:var(--primary); font-weight:800;">₨ ${t.cost}</span>` : ''}
              </div>
            </div>
          </div>
          <span style="font-size:14px; opacity:0.3;">📅</span>
        </div>
      `).join('') : `
        <div class="empty-state" style="padding:20px;"><p style="font-size:12px;">No plans for this afternoon.</p></div>
      `}
    </div>
  `;
}
