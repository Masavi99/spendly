import { useState } from "react";
import { CATEGORIES } from "../constants/data";
import TransactionRow from "../components/ui/TransactionRow";
import "../style/TransactionsPage.css";

export default function TransactionsPage({ transactions, deleteTransaction }) {
  const [filterCat, setFilterCat] = useState("all");

  const filtered = [...transactions]
    .filter((t) => filterCat === "all" || t.category === filterCat)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 30);

  return (
    <div>

      {/* ── Category filter pills ── */}
      <div className="transactions__filters">

        {/* All button */}
        <button
          onClick={() => setFilterCat("all")}
          className={`filter-btn ${filterCat === "all" ? "filter-btn--active-all" : ""}`}
        >
          All
        </button>

        {/* Per-category buttons — active bg/color/border kept inline (dynamic per-category color) */}
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilterCat(c.id)}
            className="filter-btn"
            style={
              filterCat === c.id
                ? { background: `${c.color}18`, color: c.color, borderColor: `${c.color}40` }
                : {}
            }
          >
            {c.icon} {c.label}
          </button>
        ))}

      </div>

      {/* ── Transaction list ── */}
      <div className="transactions__list">
        {filtered.length === 0 && (
          <div className="transactions__empty">No transactions</div>
        )}
        {filtered.map((tx) => (
          <TransactionRow key={tx.id} tx={tx} onDelete={deleteTransaction} />
        ))}
      </div>

    </div>
  );
}