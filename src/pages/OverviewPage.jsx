import { useState } from "react";
import DonutChart from "../components/charts/DonutChart";
import BarChart from "../components/charts/BarChart";
import TransactionRow from "../components/ui/TransactionRow";
import "../style/OverviewPage.css";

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
    {
      label: "Total Spent",
      value: `$${totalSpent.toFixed(2)}`,
      color: "#FF6B6B",
    },
    {
      label: "Total Income",
      value: `$${totalIncome.toFixed(2)}`,
      color: "#34D399",
    },
    {
      label: "Net Balance",
      value: `${balance >= 0 ? "+" : ""}$${balance.toFixed(2)}`,
      color: balance >= 0 ? "#60A5FA" : "#FF6B6B",
    },
  ];

  return (
    <div>
      {/* ── Stat Cards ── */}
      <div className="overview__stats">
        {statCards.map((s, i) => (
          <div
            key={i}
            className="stat-card"
            style={{
              background: `${s.color}09`,
              border: `1px solid ${s.color}20`,
            }}
          >
            <div className="stat-card__label">{s.label}</div>
            <div className="stat-card__value" style={{ color: s.color }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {/* ── Budget Bar ── */}
      <div className="budget-bar">
        <div className="budget-bar__header">
          <span className="budget-bar__title">Monthly Budget</span>
          <div className="budget-bar__controls">
            {editingBudget ? (
              <>
                <input
                  type="number"
                  className="budget-bar__input"
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                />
                <button
                  className="budget-bar__save-btn"
                  onClick={() => {
                    setBudget(Number(budgetInput));
                    setEditingBudget(false);
                  }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span
                  className="budget-bar__amount"
                  style={{ color: budgetColor }}
                >
                  ${totalSpent.toFixed(0)} / ${budget}
                </span>
                <button
                  className="budget-bar__edit-btn"
                  onClick={() => {
                    setEditingBudget(true);
                    setBudgetInput(budget);
                  }}
                >
                  Edit
                </button>
              </>
            )}
          </div>
        </div>
        <div className="budget-bar__track">
          <div
            className="budget-bar__fill"
            style={{
              width: `${budgetPct}%`,
              background: `linear-gradient(90deg, ${budgetColor}, ${budgetColor}99)`,
            }}
          />
        </div>
        <div className="budget-bar__status">
          {budgetPct < 60
            ? "✓ On track"
            : budgetPct < 85
              ? "⚠ Getting close"
              : "✕ Budget exceeded"}
        </div>
      </div>

      {/* ── Charts Row ── */}
      <div className="overview__charts">
        {/* Donut chart */}
        <div className="chart-card">
          <div className="chart-card__title">By Category</div>
          <div className="donut-wrap">
            <DonutChart data={catBreakdown} total={totalSpent} />
            <div className="donut-legend">
              {catBreakdown.slice(0, 5).map((c, i) => (
                <div key={i} className="donut-legend__item">
                  <div
                    className="donut-legend__dot"
                    style={{ background: c.color }}
                  />
                  <div className="donut-legend__label">{c.label}</div>
                  <div className="donut-legend__amount">
                    ${c.amount.toFixed(0)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <div className="chart-card">
          <div className="chart-card__title">
            6-Month Trend <span>▪ current</span>
          </div>
          <BarChart transactions={transactions} />
        </div>
      </div>

      {/* ── Recent Transactions ── */}
      <div className="recent-card">
        <div className="recent-card__header">
          <div className="recent-card__title">Recent</div>
          <button
            className="recent-card__see-all"
            onClick={() => setActiveTab("transactions")}
          >
            See all →
          </button>
        </div>
        <div className="recent-card__list">
          {transactions.slice(0, 5).map((tx) => (
            <TransactionRow key={tx.id} tx={tx} onDelete={deleteTransaction} />
          ))}
        </div>
      </div>
    </div>
  );
}
