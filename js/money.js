// =====================================================
//  LifeOS – Soft Aesthetic Money & Wishlist (v3.2)
// =====================================================

function renderMoney() {
  const screen = document.getElementById('screen-money');
  const balance = getBalance();
  const goals = getGoals();
  const wishlist = getWishlist();
  
  // Calculate savings progress
  const weeklySaving = goals.weeklySaving || 500;
  const saved = Math.max(0, balance - 1000); 
  const savePct = Math.min(100, Math.round((saved / weeklySaving) * 100));

  screen.innerHTML = `
    <!-- HEADER -->
    <div class="header-top animate-slide">
      <div class="btn-round" onclick="navigate('home')"> < </div>
      <h1 style="font-size:16px; color:var(--text-muted); font-weight:600;">Statistic & Money</h1>
      <div style="width:44px;"></div>
    </div>

    <!-- BALANCE -->
    <div style="margin-bottom:32px;" class="animate-slide">
      <p style="font-size:13px; color:var(--text-muted); font-weight:500;">Total Balance</p>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h1 style="font-size:40px; margin-top:4px;" id="money-balance-val">${fmtCurrency(balance)}</h1>
        <button class="btn-round" style="background:var(--accent-black); color:white; border:none;" onclick="openAddTransaction()">+</button>
      </div>
    </div>

    <!-- SAVING GOAL CARD -->
    <div class="card animate-slide" style="background:white; padding:24px; animation-delay: 0.1s;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <h2 style="font-size:17px;">Weekly Saving Goal</h2>
        <button onclick="openSetGoal()" style="background:none; border:none; font-size:12px; color:var(--primary); font-weight:700;">Set Goal</button>
      </div>
      <div class="progress-wrap"><div class="progress-bar" style="width:${savePct}%;"></div></div>
      <div style="display:flex; justify-content:space-between; margin-top:12px;">
         <p style="font-size:12px; font-weight:600; color:var(--text-primary);">${fmtCurrency(saved)} <span style="color:var(--text-muted); font-weight:400;">saved</span></p>
         <p style="font-size:12px; font-weight:600; color:var(--text-muted);">${savePct}%</p>
      </div>
    </div>

    <!-- WISHLIST / NEEDS SYSTEM -->
    <div class="section-header animate-slide" style="margin-top:40px; animation-delay: 0.2s;">
      <h1>Wishlist / Needs</h1>
      <button onclick="openAddWishlist()" style="font-size:12px; color:var(--primary); font-weight:700; border:none; background:none;">+ Add Item</button>
    </div>
    
    <div style="display:flex; gap:16px; overflow-x:auto; padding-bottom:12px; margin-bottom:32px;" class="animate-slide" style="animation-delay: 0.2s;">
      ${wishlist.length ? wishlist.map(item => renderWishlistCard(item, balance)).join('') : `
        <div style="font-size:12px; color:var(--text-muted); padding:20px;">No items in wishlist yet.</div>
      `}
    </div>

    <!-- RECENT TRANSACTIONS -->
    <div class="section-header animate-slide" style="animation-delay: 0.3s;">
      <h1>Recent Activity</h1>
    </div>
    <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:40px;" class="animate-slide" style="animation-delay: 0.3s;">
      ${getTransactions().slice(0, 4).map(renderTxCard).join('') || `
        <div class="empty-state" style="padding:20px;"><p style="font-size:12px;">No transactions recorded.</p></div>
      `}
    </div>
  `;

  // Animate balance
  const balEl = document.getElementById('money-balance-val');
  if (balEl) animateValue(balEl, 0, balance, 800, '₨ ');
}

function renderWishlistCard(item, currentBalance) {
  const canAfford = currentBalance >= item.price;
  const pct = Math.min(100, Math.round((currentBalance / item.price) * 100));
  
  return `
    <div class="card" style="min-width:180px; flex-shrink:0; padding:20px; margin:0; position:relative; border: ${canAfford ? '1px solid var(--success)' : '1px solid #eee'};">
      <button onclick="deleteWishlistAction('${item.id}')" style="position:absolute; top:12px; right:12px; font-size:12px; opacity:0.3; background:none; border:none;">✕</button>
      <div style="margin-bottom:12px;">
         <span class="pill" style="font-size:8px; background:${canAfford ? 'rgba(34,197,94,0.1)' : 'rgba(0,0,0,0.05)'}; color:${canAfford ? 'var(--success)' : 'var(--text-muted)'};">
            ${canAfford ? 'AVAILABLE' : 'SAVING UP'}
         </span>
      </div>
      <p style="font-size:15px; font-weight:700;">${item.name}</p>
      <p style="font-size:14px; font-weight:800; color:var(--primary); margin-top:4px;">${fmtCurrency(item.price)}</p>
      
      ${!canAfford ? `
        <div style="margin-top:12px;">
           <div class="progress-wrap" style="height:4px;"><div class="progress-bar" style="width:${pct}%;"></div></div>
           <p style="font-size:9px; color:var(--text-muted); margin-top:4px;">${pct}% Affordable</p>
        </div>
      ` : ''}
    </div>
  `;
}

function renderTxCard(tx) {
  const m = txMeta(tx.type);
  return `
    <div class="card" style="display:flex; justify-content:space-between; align-items:center; padding:16px; margin:0;">
      <div style="display:flex; gap:12px; align-items:center;">
        <div class="btn-round" style="background:var(--bg-app); border:none; font-size:16px;">${m.icon}</div>
        <div>
          <p style="font-weight:600; font-size:13px;">${tx.note || m.label}</p>
          <p style="font-size:10px; color:var(--text-muted);">${fmtDateDisplay(tx.date)}</p>
        </div>
      </div>
      <p style="font-weight:700; font-size:14px; color:var(--${m.color});">${m.sign}${fmtCurrency(tx.amount)}</p>
    </div>
  `;
}

// --- MODALS ---

function openAddTransaction() {
  openModal(`
    <h2 class="modal-title">New Transaction</h2>
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="form-group">
        <label class="input-label">Type</label>
        <div class="input-wrap">
          <select id="m-tx-type">
            <option value="expense" selected>Expense</option>
            <option value="income">Income</option>
            <option value="loan_given">Loan Given</option>
            <option value="loan_taken">Loan Taken</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="input-label">Amount</label>
        <div class="input-wrap"><input type="number" id="m-tx-amount" placeholder="0" /></div>
      </div>
      <div class="form-group">
        <label class="input-label">Note</label>
        <div class="input-wrap"><input id="m-tx-note" placeholder="Coffee, Rent, etc." /></div>
      </div>
      <button class="btn btn-primary btn-full" style="background:var(--accent-black); color:white; border-radius:30px; padding:16px;" onclick="submitTransaction()">Add Transaction</button>
    </div>
  `);
}

function openAddWishlist() {
  openModal(`
    <h2 class="modal-title">Add to Wishlist</h2>
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div class="form-group">
        <label class="input-label">Item Name</label>
        <div class="input-wrap"><input id="m-wish-name" placeholder="e.g. New Watch" /></div>
      </div>
      <div class="form-group">
        <label class="input-label">Price</label>
        <div class="input-wrap"><input type="number" id="m-wish-price" placeholder="0" /></div>
      </div>
      <button class="btn btn-primary btn-full" style="background:var(--accent-black); color:white; border-radius:30px; padding:16px;" onclick="submitWishlist()">Add to Wishlist</button>
    </div>
  `);
}

function submitTransaction() {
  const type = document.getElementById('m-tx-type').value;
  const amount = Number(document.getElementById('m-tx-amount').value);
  const note = document.getElementById('m-tx-note').value.trim();
  if (!amount || isNaN(amount)) return showToast('Enter a valid amount','error');
  
  addTransaction({ type, amount, note, date: today() });
  closeModal();
  renderMoney();
  renderHome();
  showToast('Transaction saved ✅');
}

function submitWishlist() {
  const name = document.getElementById('m-wish-name').value.trim();
  const price = Number(document.getElementById('m-wish-price').value);
  if (!name || !price) return showToast('Enter name and price', 'error');

  addWishlistItem({ name, price, priority: 'medium' });
  closeModal();
  renderMoney();
  showToast('Added to Wishlist ✨');
}

function openSetGoal() {
  const goals = getGoals();
  openModal(`
    <h2 class="modal-title">Set Savings Goal</h2>
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div class="form-group">
        <label class="input-label">Weekly Saving Target</label>
        <div class="input-wrap"><input type="number" id="m-goal-saving" value="${goals.weeklySaving || 500}" /></div>
      </div>
      <button class="btn btn-primary btn-full" style="background:var(--accent-black); color:white; border-radius:30px; padding:16px;" onclick="submitGoal()">Update Goal</button>
    </div>
  `);
}

function submitGoal() {
  const weeklySaving = Number(document.getElementById('m-goal-saving').value);
  if (isNaN(weeklySaving)) return showToast('Enter a valid amount','error');
  STATE.goals.weeklySaving = weeklySaving;
  saveState();
  closeModal();
  renderMoney();
  showToast('Savings goal updated 🎯');
}

function deleteWishlistAction(id) {
  deleteWishlistItem(id);
  renderMoney();
}
