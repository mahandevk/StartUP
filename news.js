const NEWS_ITEMS = [
  {
    badge: 'Daily News',
    title: 'MoneyX Crash Wipes Out Investor’s Life Savings Overnight, Leaving Hundreds With Almost Nothing.',
    body: 'Up to $10 million in investors’ hard-earned money went straight down the drain overnight after the platform suddenly collapsed, leaving thousands stunned and scrambling for answers.'
  },
  {
    badge: 'Daily News',
    title: 'Regulators Freeze Assets After Sudden Platform Shutdown, Sparking Urgent Calls for Answers.',
    body: 'Account holders say withdrawals were halted without warning, while investigators begin reviewing how funds were held and moved in the final hours before the collapse.'
  },
  {
    badge: 'Daily News',
    title: 'Thousands of Small Investors Left Searching for Recovery as Funding Market Faces Scrutiny.',
    body: 'Industry groups are pushing for stricter safeguards and clearer risk disclosures after one of the year’s fastest-rising platforms unraveled in a matter of hours.'
  }
];

let newsIndex = 0;

function renderNews() {
  const item = NEWS_ITEMS[newsIndex];
  document.getElementById('news-badge').textContent = item.badge;
  document.getElementById('news-title').textContent = item.title;
  document.getElementById('news-body').textContent = item.body;
  document.getElementById('news-counter').textContent = `${newsIndex + 1} / ${NEWS_ITEMS.length}`;
}

function changeNews(direction) {
  newsIndex = (newsIndex + direction + NEWS_ITEMS.length) % NEWS_ITEMS.length;
  renderNews();
}

document.addEventListener('DOMContentLoaded', renderNews);
