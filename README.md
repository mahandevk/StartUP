# S UP — Startup Investing Platform (Demo)

Open `index.html` in a browser. Everything runs locally; Tailwind and Inter load from CDN.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main page: header, hero, live deals, filters, modals, portfolio drawer, sign-in modal |
| `styles.css` | Custom theme tokens, header styling, animations, form and button styles |
| `data.js` | Startup dataset, categories, currency helper, and localStorage state helpers |
| `header.js` | Hides the header on downward scroll and reveals it when the cursor moves to the top |
| `news.js` | Hero news stories plus left/right arrow switching and story counter |
| `app.js` | Deal filtering, investment calculator, portfolio drawer, wallet state, sign-in modal, toasts |
| `login.html` | Standalone sign-in page |
| `login.js` | Login validation and password show/hide toggle |
| `portfolio.html` | Full portfolio page with holdings and a demo reset button |
| `portfolio.js` | Renders saved holdings from localStorage |

## Demo state

Investments, wallet balance, and sign-in name are stored in `localStorage` under `supState`, so they carry across `index.html`, `login.html`, and `portfolio.html`. Use **Reset demo** on the portfolio page to start fresh.
