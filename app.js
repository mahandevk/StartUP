let wallet = INITIAL_WALLET;
let portfolio = {};
let raisedDelta = {};
let investorDelta = {};
let investorName = '';
let activeCategory = 'All';
let searchQuery = '';
let selectedStartup = null;

function renderCategories() {
  const container = document.getElementById('category-filters');
  container.innerHTML = CATEGORIES.map(cat => {
    const active = cat === activeCategory;
    return `<button onclick="setCategory('${cat}')" class="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
      active
        ? 'bg-slate-900 text-white shadow-sm'
        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
    }">${cat}</button>`;
  }).join('');
}

function setCategory(cat) {
  activeCategory = cat;
  renderCategories();
  renderStartups();
}

function resetFilters() {
  activeCategory = 'All';
  searchQuery = '';
  document.getElementById('search-input').value = '';
  renderCategories();
  renderStartups();
}

function renderStartups() {
  const grid = document.getElementById('startup-grid');
  const empty = document.getElementById('empty-state');
  const filtered = STARTUPS.filter(s => {
    const isFeatured = s.id === 'nebulai';
    const matchesCat = isFeatured
      ? activeCategory === 'All' || activeCategory === 'SmartTech'
      : activeCategory === 'All' || s.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesQ = !q || s.name.toLowerCase().includes(q) || s.tagline.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  if (!filtered.length) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = filtered.map(s => {
const goalValue = s.cardGoal || s.goal;
    const pct = Math.min(100, Math.round((s.raised / goalValue) * 1000) / 10);
    return `
      <article onclick="openDealModal('${s.id}')" class="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col">
        <div class="${s.image ? 'h-64' : 'h-32'} bg-gradient-to-br ${s.gradient} p-5 flex flex-col justify-between relative" ${s.image ? `style="background: linear-gradient(rgba(15,23,42,.30), rgba(15,23,42,.65)), url('${s.image}') center/cover no-repeat;"` : ''}>
          <div class="flex justify-between items-start">
            <span class="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-semibold">${s.category}</span>
            <span class="px-2.5 py-1 rounded-full bg-black/20 backdrop-blur-md text-white text-[11px] font-medium">${s.daysLeft}d left</span>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-white text-slate-900 font-extrabold text-lg flex items-center justify-center shadow-md">${s.logo}</div>
            <div class="text-white">
              <h3 class="font-extrabold text-lg leading-tight">${s.name}</h3>
              <p class="text-[11px] text-white/85 font-medium">✓ Verified • ${s.instrument}</p>
            </div>
          </div>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between">
          <p class="text-sm text-slate-600 leading-relaxed mb-5">${s.tagline}</p>

          <div>
            <div class="flex justify-between text-xs mb-1.5">
              <span class="font-bold text-slate-900">${fmt(s.raised)} <span class="font-normal text-slate-500">Profit</span></span>
            </div>
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-3.5">
              <div class="h-full bg-indigo-600 rounded-full transition-all duration-500" style="width:${pct}%"></div>
            </div>
            <div class="flex justify-between items-center text-xs text-slate-500 pt-3 border-t border-slate-100">
              <span><strong class="text-slate-800">${Math.min(s.investors, 10).toLocaleString('en-US')}</strong>${s.investors >= 10 ? '/10' : ''} Investors</span>
              <span>Goal: ${s.cardGoalText || '$' + fmt(s.goal)}</span>
              ${s.investors >= 10
                ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold whitespace-nowrap">✓ Fully Funded</span>`
                : `<span class="text-indigo-600 font-bold group-hover:translate-x-0.5 transition-transform">Invest →</span>`}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openDealModal(id) {
  selectedStartup = STARTUPS.find(s => s.id === id);
  if (!selectedStartup) return;

  const s = selectedStartup;
  const banner = document.getElementById('modal-banner');
  banner.className = `relative ${s.image ? 'h-56 sm:h-64' : 'h-32 sm:h-40'} p-6 flex items-end justify-between text-white shrink-0 bg-gradient-to-br ${s.gradient}`;
  banner.style.background = s.image
    ? `linear-gradient(rgba(15,23,42,.30), rgba(15,23,42,.65)), url('${s.image}') center/cover no-repeat`
    : '';
  document.getElementById('modal-logo').textContent = s.logo;
  document.getElementById('modal-name').textContent = s.name;
  document.getElementById('modal-tagline').textContent = s.tagline;
  document.getElementById('modal-instrument').textContent = s.instrument;
  document.getElementById('invest-amount').value = Math.max(500, s.minInvest);
  document.getElementById('invest-error').classList.add('hidden');

  updateModalProgress();
  updateCalculator();
  switchTab('overview');

  const modal = document.getElementById('deal-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDealModal() {
  const modal = document.getElementById('deal-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function updateModalProgress() {
  const s = selectedStartup;
  const pct = Math.min(100, Math.round((s.raised / s.goal) * 100));
  document.getElementById('modal-raised').textContent = fmt(s.raised) + ' raised';
  document.getElementById('modal-pct').textContent = pct + '%';
  document.getElementById('modal-progress').style.width = pct + '%';
  document.getElementById('modal-goal').textContent = 'Goal: ' + fmt(s.goal);
  document.getElementById('modal-investors').textContent = Math.min(s.investors, 10).toLocaleString('en-US') + ' investors';
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.dataset.tab === tab) {
      btn.className = 'tab-btn px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700';
    } else {
      btn.className = 'tab-btn px-3 py-1.5 rounded-lg text-slate-500 hover:text-slate-800';
    }
  });

  const s = selectedStartup;
  const content = document.getElementById('tab-content');
  if (tab === 'overview') {
    content.innerHTML = `
      <p class="text-slate-700">${s.overview}</p>
      <div>
        <h4 class="font-bold text-slate-900 mb-2">Key Highlights</h4>
        <ul class="space-y-2">
          ${s.highlights.map(h => `<li class="flex items-start gap-2"><span class="text-emerald-500 font-bold">✓</span><span>${h}</span></li>`).join('')}
        </ul>
      </div>
    `;
  } else if (tab === 'financials') {
    content.innerHTML = `
      <div class="grid grid-cols-2 gap-3">
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><p class="text-xs text-slate-500">Annualized Revenue (ARR)</p><p class="text-lg font-extrabold text-slate-900 mt-1">${s.financials.arr}</p></div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><p class="text-xs text-slate-500">Gross Margin</p><p class="text-lg font-extrabold text-slate-900 mt-1">${s.financials.margin}</p></div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><p class="text-xs text-slate-500">Cash Runway</p><p class="text-lg font-extrabold text-slate-900 mt-1">${s.financials.runway}</p></div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><p class="text-xs text-slate-500">Monthly Burn</p><p class="text-lg font-extrabold text-slate-900 mt-1">${s.financials.burn}</p></div>
      </div>
    `;
  } else if (tab === 'team') {
    content.innerHTML = s.team.map(m => `
      <div class="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
        <div class="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center shrink-0">${m.name[0]}</div>
        <div>
          <p class="font-bold text-slate-900">${m.name}</p>
          <p class="text-xs font-semibold text-indigo-600">${m.role}</p>
          <p class="text-xs text-slate-500 mt-0.5">${m.bio}</p>
        </div>
      </div>
    `).join('');
  } else if (tab === 'updates') {
    content.innerHTML = s.updates.map(u => `
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
        <span class="text-[11px] font-semibold text-indigo-600">${u.date}</span>
        <p class="font-bold text-slate-900 mt-0.5">${u.title}</p>
        <p class="text-xs text-slate-600 mt-1">${u.text}</p>
      </div>
    `).join('');
  }
}

function setAmount(val) {
  document.getElementById('invest-amount').value = val;
  updateCalculator();
}

function updateCalculator() {
  if (!selectedStartup) return;
  const amt = Number(document.getElementById('invest-amount').value) || 0;
  const equity = (amt / selectedStartup.valuationCap) * 100;
  document.getElementById('calc-cap').textContent = fmt(selectedStartup.valuationCap);
  document.getElementById('calc-equity').textContent = equity > 0 ? equity.toFixed(4) + '%' : '0.0000%';
  document.getElementById('calc-wallet').textContent = fmt(wallet);
}

function confirmInvestment() {
  const err = document.getElementById('invest-error');
  const amt = Number(document.getElementById('invest-amount').value) || 0;

  if (amt < selectedStartup.minInvest) {
    err.textContent = `Minimum investment for ${selectedStartup.name} is ${fmt(selectedStartup.minInvest)}.`;
    err.classList.remove('hidden');
    return;
  }
  if (amt > wallet) {
    err.textContent = `Insufficient demo wallet balance (${fmt(wallet)} available).`;
    err.classList.remove('hidden');
    return;
  }

  err.classList.add('hidden');
  wallet -= amt;
  selectedStartup.raised += amt;
  selectedStartup.investors += 1;
  raisedDelta[selectedStartup.id] = (raisedDelta[selectedStartup.id] || 0) + amt;
  investorDelta[selectedStartup.id] = (investorDelta[selectedStartup.id] || 0) + 1;

  if (!portfolio[selectedStartup.id]) {
    portfolio[selectedStartup.id] = { startup: selectedStartup, amount: 0 };
  }
  portfolio[selectedStartup.id].amount += amt;

  saveState();
  updateWalletUI();
  updateModalProgress();
  updateCalculator();
  renderStartups();
  showToast(`Invested ${fmt(amt)} in ${selectedStartup.name}!`);
  closeDealModal();
}

function updateWalletUI() {
  document.getElementById('drawer-wallet').textContent = fmt(wallet);
  const count = Object.keys(portfolio).length;
  document.getElementById('portfolio-count').textContent = count;

  const totalInvested = Object.values(portfolio).reduce((sum, item) => sum + item.amount, 0);
  document.getElementById('invested-total').textContent = fmt(totalInvested);
  document.getElementById('drawer-invested').textContent = fmt(totalInvested);
}

function openPortfolio() {
  updateWalletUI();
  const list = document.getElementById('portfolio-list');
  const items = Object.values(portfolio);

  if (!items.length) {
    list.innerHTML = `
      <div class="text-center py-12 text-slate-500">
        <p class="font-semibold text-slate-700">No investments yet</p>
        <p class="text-xs mt-1">Select a startup and invest using your demo wallet to see it here.</p>
      </div>
    `;
  } else {
    list.innerHTML = items.map(({ startup, amount }) => {
      const equity = ((amount / startup.valuationCap) * 100).toFixed(4);
      return `
        <div class="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br ${startup.gradient} text-white font-extrabold flex items-center justify-center">${startup.logo}</div>
            <div>
              <p class="font-bold text-slate-900 text-sm">${startup.name}</p>
              <p class="text-xs text-slate-500">${startup.category} • Est. ${equity}%</p>
            </div>
          </div>
          <p class="font-extrabold text-slate-900">${fmt(amount)}</p>
        </div>
      `;
    }).join('');
  }

  document.getElementById('portfolio-drawer').classList.remove('hidden');
  setActiveNav('portfolio');
}

function closePortfolio() {
  document.getElementById('portfolio-drawer').classList.add('hidden');
  setActiveNav(location.hash === '#how-it-works' ? 'how-it-works' : location.hash === '#deals' ? 'deals' : null);
}

function openAuthModal() {
  const m = document.getElementById('auth-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeAuthModal() {
  const m = document.getElementById('auth-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function handleAuth(e) {
  e.preventDefault();
  const name = document.getElementById('auth-name').value.trim();
  if (!name) return;
  investorName = name;
  const btn = document.getElementById('auth-btn');
  btn.textContent = name.split(' ')[0];
  btn.classList.add('bg-indigo-600');
  saveState();
  closeAuthModal();
  showToast(`Welcome, ${name}!`);
}

function setActiveNav(key) {
  document.querySelectorAll('.site-header [data-nav]').forEach(el => {
    el.classList.toggle('active', el.dataset.nav === key);
  });
}

document.querySelectorAll('.site-header [data-nav]').forEach(el => {
  el.addEventListener('click', () => {
    if (el.dataset.nav !== 'portfolio') setActiveNav(el.dataset.nav);
  });
});

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.add('hidden');
    t.classList.remove('flex');
  }, 3200);
}

document.getElementById('search-input').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderStartups();
});

restoreState();
if (investorName) {
  const btn = document.getElementById('auth-btn');
  btn.textContent = investorName.split(' ')[0];
  btn.classList.add('bg-indigo-600');
}
setActiveNav(location.hash === '#how-it-works' ? 'how-it-works' : location.hash === '#deals' ? 'deals' : null);
renderCategories();
renderStartups();
updateWalletUI();
