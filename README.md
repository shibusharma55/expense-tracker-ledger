# The Ledger — Personal Expense Tracker

A visually distinctive expense tracker built with **HTML, CSS, and JavaScript**, with a small **React** component for the live insights panel. Designed with a warm "paper ledger" aesthetic instead of a generic dashboard look.

## Features

- Add, search, filter, and delete expense entries
- Data saved in `localStorage` — persists after refresh
- Live summary cards: total spent, top category, entries logged
- Category-wise spending shown as a donut chart
- Fully responsive design
- Custom UI — no CSS framework used

## Tech Stack

- **HTML5 / CSS3** — structure and custom styling (Grid + Flexbox)
- **JavaScript (ES6+)** — form handling, filtering, search, localStorage, DOM rendering
- **React (via CDN)** — used specifically for the Insights panel, demonstrating component-based UI and state (`useState`, `useEffect`)

## How to Run

Just open `index.html` in a browser, or use the **Live Server** extension in VS Code — no build tools or installation required.

## File Structure

```
expense-tracker/
├── index.html      → Page structure
├── style.css        → All styling (ledger theme)
├── app.js            → Vanilla JS logic (form, list, filters, localStorage)
├── insights.jsx     → React component (summary cards + donut chart)
└── README.md
```

## Deployment

This project can be deployed for free using **GitHub Pages**, **Netlify**, or **Vercel** — just connect the GitHub repo and it goes live in one click.
