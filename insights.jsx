// ============================================
// THE LEDGER - React Component (loaded via CDN)
// This is the ONLY React part of the project.
// It reads expenses from localStorage and shows:
//   1. Summary cards (Total, Top Category, Entry count)
//   2. A donut chart of spend-by-category
// It re-renders automatically whenever app.js updates the data
// (via the "expensesUpdated" custom event).
// ============================================

const { useState, useEffect } = React;

const CATEGORY_COLORS = {
  Food: "#b5482a",
  Travel: "#2a6b5e",
  Shopping: "#8a5a2a",
  Bills: "#3a4a6b",
  Entertainment: "#7a3a6b",
  Other: "#5a5248",
};

function currency(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

function getExpenses() {
  const saved = localStorage.getItem("ledger-expenses");
  return saved ? JSON.parse(saved) : [];
}

// Builds a CSS conic-gradient string to draw a donut chart with pure CSS
function buildConicGradient(categoryTotals, total) {
  let cumulative = 0;
  const stops = Object.entries(categoryTotals).map(([cat, amount]) => {
    const start = (cumulative / total) * 360;
    cumulative += amount;
    const end = (cumulative / total) * 360;
    return `${CATEGORY_COLORS[cat]} ${start}deg ${end}deg`;
  });
  return `conic-gradient(${stops.join(", ")})`;
}

function SummaryCard({ label, value, sub, accent }) {
  return (
    <div className="summary-card">
      <div className="summary-label">{label}</div>
      <div className="summary-value">{value}</div>
      {sub && <div style={{ fontFamily: "'Courier Prime', monospace", fontSize: 12, color: accent, marginTop: 2 }}>{sub}</div>}
      <div style={{
        position: "absolute", right: -20, bottom: -20, width: 80, height: 80,
        borderRadius: "50%", background: accent + "12"
      }} />
    </div>
  );
}

function Insights() {
  const [expenses, setExpenses] = useState(getExpenses());

  useEffect(() => {
    // Re-read data whenever app.js signals a change
    const handleUpdate = () => setExpenses(getExpenses());
    window.addEventListener("expensesUpdated", handleUpdate);
    return () => window.removeEventListener("expensesUpdated", handleUpdate);
  }, []);

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const categoryTotals = {};
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount);
  });

  const topCategoryEntry = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div>
      <div className="insights-grid">
        <SummaryCard label="TOTAL SPENT" value={currency(total)} accent="#b5482a" />
        <SummaryCard
          label="TOP CATEGORY"
          value={topCategoryEntry ? topCategoryEntry[0] : "—"}
          sub={topCategoryEntry ? currency(topCategoryEntry[1]) : ""}
          accent="#2a6b5e"
        />
        <SummaryCard label="ENTRIES LOGGED" value={expenses.length} accent="#8a5a2a" />
      </div>

      {total > 0 && (
        <div className="donut-wrap">
          <div
            className="donut"
            style={{ background: buildConicGradient(categoryTotals, total) }}
          />
          <div className="legend">
            {Object.entries(categoryTotals).map(([cat, amount]) => (
              <div className="legend-item" key={cat}>
                <span className="legend-dot" style={{ background: CATEGORY_COLORS[cat] }} />
                {cat} — {currency(amount)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Mount the React component into the div from index.html
const root = ReactDOM.createRoot(document.getElementById("insights-root"));
root.render(<Insights />);
