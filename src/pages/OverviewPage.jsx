import { useState } from "react";
import DonutChart from "../components/charts/DonutChart";
import BarChart from "../components/charts/BarChart";
import TransactionRow from "../components/ui/TransactionRow";

/**
 * OverviewPage
 * Props: all derived stats + raw data from useTransactions, plus setActiveTab
 */
export default function OverviewPage({
  transactions,
  totalSpent,
  totalIncome,
  balance,
  budgetPct,
  budget,
  setBudget,
  catBreakdown,
  deleteTransaction,
  setActiveTab,
}) {
  const [editingBudget, setEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState(budget);

  const budgetColor =
    budgetPct < 60 ? "#34D399" : budgetPct < 85 ? "#FBBF24" : "#FF6B6B";

  const statCards = [
    { label: "Total Spent",  value: `$${totalSpent.toFixed(2)}`,                              color: "#FF6B6B" },
    { label: "Total Income", value: `$${totalIncome.toFixed(2)}`,                             color: "#34D399" },
    { label: "Net Balance",  value: `${balance >= 0 ? "+" : ""}$${balance.toFixed(2)}`,       color: balance >= 0 ? "#60A5FA" : "#FF6B6B" },
  ];

  return (
    <div>
      {/* ── Stat cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
        {statCards.map((s, i) => (
          <div
            key={i}
            style={{
              background: `${s.color}09`,
              border: `1px solid ${s.color}20`,
              borderRadius: 13,
              padding: "16px 18px",
            }}
          >
            <div style={{ fontSize: 10, color: "#444", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>
              {s.label}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: s.color, fontFamily: "monospace", letterSpacing: -0.5 }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {/* ── Budget bar ── */}
      <div
        style={{
          background: "rgba(255,255,255,0.025)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 13,
          padding: "14px 18px",
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 11, color: "#555", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>
            Monthly Budget
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {editingBudget ? (
              <>
                <input
                  type="number"
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                  style={{ width: 80, padding: "3px 8px", borderRadius: 5, background: "#111", border: "1px solid #333", color: "#fff", fontSize: 12, fontFamily: "monospace" }}
                />
                <button
                  onClick={() => { setBudget(Number(budgetInput)); setEditingBudget(false); }}
                  style={{ padding: "3px 9px", borderRadius: 5, background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.3)", color: "#34D399", fontSize: 11, cursor: "pointer" }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span style={{ fontFamily: "monospace", fontSize: 12, color: budgetColor }}>
                  ${totalSpent.toFixed(0)} / ${budget}
                </span>
                <button
                  onClick={() => { setEditingBudget(true); setBudgetInput(budget); }}
                  style={{ padding: "2px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", border: "1px solid #1e1e1e", color: "#555", fontSize: 10, cursor: "pointer" }}
                >
                  Edit
                </button>
              </>
            )}
          </div>
        </div>
        <div style={{ height: 7, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${budgetPct}%`,
              borderRadius: 99,
              background: `linear-gradient(90deg,${budgetColor},${budgetColor}99)`,
              transition: "width 0.7s ease",
            }}
          />
        </div>
        <div style={{ fontSize: 11, color: "#444", marginTop: 5 }}>
          {budgetPct < 60 ? "✓ On track" : budgetPct < 85 ? "⚠ Getting close" : "✕ Budget exceeded"}
        </div>
      </div>

      {/* ── Charts row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 12, marginBottom: 16 }}>
        {/* Donut */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 13, padding: 18 }}>
          <div style={{ fontSize: 10, color: "#444", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>
            By Category
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <DonutChart data={catBreakdown} total={totalSpent} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
              {catBreakdown.slice(0, 5).map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                  <div style={{ flex: 1, fontSize: 11, color: "#777", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.label}</div>
                  <div style={{ fontSize: 11, color: "#bbb", fontFamily: "monospace" }}>${c.amount.toFixed(0)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 13, padding: 18 }}>
          <div style={{ fontSize: 10, color: "#444", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>
            6-Month Trend <span style={{ color: "#FF6B6B" }}>▪ current</span>
          </div>
          <BarChart transactions={transactions} />
        </div>
      </div>

      {/* ── Recent transactions ── */}
      <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 13, padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: "#444", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>Recent</div>
          <button
            onClick={() => setActiveTab("transactions")}
            style={{ background: "none", border: "none", color: "#FF6B6B", fontSize: 11, cursor: "pointer", fontFamily: "monospace" }}
          >
            See all →
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {transactions.slice(0, 5).map((tx) => (
            <TransactionRow key={tx.id} tx={tx} onDelete={deleteTransaction} />
          ))}
        </div>
      </div>
    </div>
  );
}
