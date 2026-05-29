import { useState } from "react";
import { CATEGORIES } from "../constants/data";
import TransactionRow from "../components/ui/TransactionRow";

/**
 * TransactionsPage
 * Props:
 *   transactions    – full array
 *   deleteTransaction – (id) => void
 */
export default function TransactionsPage({ transactions, deleteTransaction }) {
  const [filterCat, setFilterCat] = useState("all");

  const filtered = [...transactions]
    .filter((t) => filterCat === "all" || t.category === filterCat)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 30);

  return (
    <div>
      {/* Category filter pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
        <button
          onClick={() => setFilterCat("all")}
          style={{
            padding: "5px 13px", borderRadius: 18, border: "1px solid", cursor: "pointer", fontSize: 11, whiteSpace: "nowrap",
            background: filterCat === "all" ? "rgba(255,107,107,0.15)" : "rgba(255,255,255,0.04)",
            color: filterCat === "all" ? "#FF6B6B" : "#555",
            borderColor: filterCat === "all" ? "rgba(255,107,107,0.3)" : "transparent",
          }}
        >
          All
        </button>

        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilterCat(c.id)}
            style={{
              padding: "5px 12px", borderRadius: 18, border: "1px solid", cursor: "pointer", fontSize: 11, whiteSpace: "nowrap",
              background: filterCat === c.id ? `${c.color}18` : "rgba(255,255,255,0.04)",
              color: filterCat === c.id ? c.color : "#555",
              borderColor: filterCat === c.id ? `${c.color}40` : "transparent",
            }}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {/* Transaction list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: "#333", fontSize: 13 }}>
            No transactions
          </div>
        )}
        {filtered.map((tx) => (
          <TransactionRow key={tx.id} tx={tx} onDelete={deleteTransaction} />
        ))}
      </div>
    </div>
  );
}
