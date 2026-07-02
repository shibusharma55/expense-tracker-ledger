// ============================================
// THE LEDGER - Vanilla JavaScript Logic
// Handles: data storage, form submit, list render, search & filter
// ============================================

const CATEGORY_COLORS = {
  Food: "#b5482a",
  Travel: "#2a6b5e",
  Shopping: "#8a5a2a",
  Bills: "#3a4a6b",
  Entertainment: "#7a3a6b",
  Other: "#5a5248",
};

const seedData = [
  { id: 1, title: "Grocery run", amount: 1240, category: "Food", date: "2026-06-28" },
  { id: 2, title: "Metro card top-up", amount: 500, category: "Travel", date: "2026-06-27" },
  { id: 3, title: "Electricity bill", amount: 2100, category: "Bills", date: "2026-06-25" },
  { id: 4, title: "Movie night", amount: 600, category: "Entertainment", date: "2026-06-24" },
  { id: 5, title: "New notebook set", amount: 350, category: "Shopping", date: "2026-06-22" },
];

// Load from localStorage, or use seed data on first run
function loadExpenses() {
  const saved = localStorage.getItem("ledger-expenses");
  return saved ? JSON.parse(saved) : seedData;
}

function saveExpenses(expenses) {
  localStorage.setItem("ledger-expenses", JSON.stringify(expenses));
  // Notify the React insights panel that data changed
  window.dispatchEvent(new Event("expensesUpdated"));
}

let expenses = loadExpenses();
let activeFilter = "All";
let searchTerm = "";

function currency(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

// ---------- RENDER CATEGORY FILTER BUTTONS ----------
function renderFilterButtons() {
  const container = document.getElementById("categoryFilters");
  const categories = ["All", ...Object.keys(CATEGORY_COLORS)];
  container.innerHTML = categories
    .map(
      (c) =>
        `<button data-cat="${c}" class="${c === activeFilter ? "active" : ""}">${c.toUpperCase()}</button>`
    )
    .join("");

  container.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.cat;
      renderFilterButtons();
      renderList();
    });
  });
}

// ---------- RENDER EXPENSE LIST ----------
function renderList() {
  const listEl = document.getElementById("expenseList");

  let filtered = expenses
    .filter((e) => (activeFilter === "All" ? true : e.category === activeFilter))
    .filter((e) => e.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">No entries found.</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((e) => {
      const color = CATEGORY_COLORS[e.category] || "#5a5248";
      const dateStr = new Date(e.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      });
      return `
        <div class="list-row">
          <span>${e.title}</span>
          <span>
            <span class="cat-tag" style="background:${color}22; color:${color}; border-color:${color}55;">
              ${e.category}
            </span>
          </span>
          <span style="font-family:'Courier Prime',monospace; font-size:12px; color:#8a7a5f;">${dateStr}</span>
          <span class="amount">${currency(e.amount)}</span>
          <button class="delete-btn" data-id="${e.id}">✕</button>
        </div>
      `;
    })
    .join("");

  // Attach delete handlers
  listEl.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      expenses = expenses.filter((e) => e.id !== id);
      saveExpenses(expenses);
      renderList();
    });
  });
}

// ---------- FORM: ADD NEW EXPENSE ----------
const form = document.getElementById("expenseForm");
const toggleFormBtn = document.getElementById("toggleFormBtn");

toggleFormBtn.addEventListener("click", () => {
  form.classList.toggle("hidden");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("titleInput").value.trim();
  const amount = Number(document.getElementById("amountInput").value);
  const category = document.getElementById("categoryInput").value;
  const date = document.getElementById("dateInput").value;

  if (!title || !amount || !date) return;

  expenses.push({
    id: Date.now(),
    title,
    amount,
    category,
    date,
  });

  saveExpenses(expenses);
  renderList();

  form.reset();
  form.classList.add("hidden");
});

// ---------- SEARCH ----------
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderList();
});

// ---------- INIT ----------
renderFilterButtons();
renderList();
