function renderPortfolio() {
  const state = loadState();
  const wallet = typeof state.wallet === 'number' ? state.wallet : INITIAL_WALLET;
  const savedPortfolio = state.portfolio || {};
  const raisedDelta = state.raisedDelta || {};
  const investorDelta = state.investorDelta || {};

  const items = Object.entries(savedPortfolio)
    .map(([id, saved]) => {
      const startup = STARTUPS.find(s => s.id === id);
      if (!startup) return null;
      const amount = Number(saved.amount) || 0;
      return {
        startup,
        amount,
        raised: startup.raised + (raisedDelta[id] || 0),
        investors: startup.investors + (investorDelta[id] || 0)
      };
    })
    .filter(Boolean);

  const totalInvested = items.reduce((sum, item) => sum + item.amount, 0);

  document.getElementById('stat-wallet').textContent = fmt(wallet);
  document.getElementById('stat-invested').textContent = fmt(totalInvested);
  document.getElementById('stat-count').textContent = String(items.length);

  const authLink = document.getElementById('auth-link');
  if (state.investorName) {
    authLink.textContent = state.investorName.split(' ')[0];
    authLink.classList.add('bg-indigo-600');
  }

  const container = document.getElementById('holdings');
  if (!items.length) {
    container.innerHTML = `
      <div class="text-center py-16 bg-white rounded-2xl border border-slate-200">
        <p class="text-lg font-semibold text-slate-800">No investments yet</p>
        <p class="text-sm text-slate-500 mt-1">Pick a startup on the Explore Deals page to get started.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(({ startup, amount, raised, investors }) => {
    const equity = ((amount / startup.valuationCap) * 100).toFixed(4);
    const pct = Math.min(100, Math.round((raised / startup.goal) * 100));
    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          ${startup.image ? `<img src="${startup.image}" alt="${startup.name}" class="w-14 h-14 rounded-xl object-contain bg-indigo-50 border border-slate-200 shrink-0" />` : `<div class="w-12 h-12 rounded-xl bg-gradient-to-br ${startup.gradient} text-white font-extrabold text-lg flex items-center justify-center shrink-0">${startup.logo}</div>`}
          <div>
            <div class="flex items-center gap-2">
              <h2 class="font-extrabold text-slate-900">${startup.name}</h2>
              <span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold">${startup.category}</span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">${investors.toLocaleString()} investors • ${pct}% of ${fmt(startup.goal)} goal</p>
          </div>
        </div>
        <div class="flex items-center gap-6 sm:text-right">
          <div>
            <p class="text-[11px] font-semibold text-slate-500 uppercase">Est. Ownership</p>
            <p class="font-bold text-emerald-600">${equity}%</p>
          </div>
          <div>
            <p class="text-[11px] font-semibold text-slate-500 uppercase">Invested</p>
            <p class="text-lg font-extrabold text-slate-900">${fmt(amount)}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

document.getElementById('reset-demo').addEventListener('click', () => {
  localStorage.removeItem(STATE_KEY);
  renderPortfolio();
});

renderPortfolio();
