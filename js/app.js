// =====================================================
//  LifeOS – Core App Router & Initialization
// =====================================================

// Simple navigation helper – shows the requested screen and hides others
function navigate(screen) {
  // hide all screens
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  // deactivate all nav buttons
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  // show target screen
  const target = document.getElementById('screen-' + screen);
  if (target) target.classList.add('active');
  // highlight nav button
  const btn = document.querySelector(`.nav-btn[data-screen="${screen}"]`);
  if (btn) btn.classList.add('active');

  // invoke the corresponding render function if it exists
  switch (screen) {
    case 'home':   typeof renderHome   === 'function' && renderHome();   break;
    case 'tasks':  typeof renderTasks  === 'function' && renderTasks();  break;
    case 'money':  typeof renderMoney  === 'function' && renderMoney();  break;
    case 'study':  typeof renderStudy  === 'function' && renderStudy();  break;
    case 'health': typeof renderHealth === 'function' && renderHealth(); break;
    default: break;
  }
}

// Attach click listeners to the bottom nav (delegated) and initialise the app
document.addEventListener('DOMContentLoaded', () => {
  console.log('LifeOS: DOMContentLoaded. Initializing app...');
  // initial render – Home screen
  navigate('home');

  // delegate navigation clicks
  const nav = document.getElementById('bottom-nav');
  if (nav) {
    nav.addEventListener('click', e => {
      const btn = e.target.closest('.nav-btn');
      if (btn && btn.dataset && btn.dataset.screen) {
        console.log('LifeOS: Navigating to', btn.dataset.screen);
        navigate(btn.dataset.screen);
      }
    });
  } else {
    console.error('LifeOS: bottom-nav element not found!');
  }
});
