import { useState, useEffect } from "react";
import { SAMPLE_DATA, CURRENT_MONTH, CURRENT_YEAR, CATEGORIES } from "../constants/data";
import { generateId } from "../constants/utils";

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("spendly_txs");
      return saved ? JSON.parse(saved) : SAMPLE_DATA;
    } catch { return SAMPLE_DATA; }
  });

  const [budget, setBudget] = useState(() => {
    try { return Number(localStorage.getItem("spendly_budget")) || 1500; } catch { return 1500; }
  });

  useEffect(() => {
    try { localStorage.setItem("spendly_txs", JSON.stringify(transactions)); } catch {}
  }, [transactions]);

  useEffect(() => {
    try { localStorage.setItem("spendly_budget", budget); } catch {}
  }, [budget]);

  function addTransaction(formData) {
    const tx = { ...formData, id: generateId(), amount: parseFloat(formData.amount) };
    setTransactions((prev) => [tx, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  const currentMonth = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === CURRENT_MONTH && d.getFullYear() === CURRENT_YEAR;
  });

  const totalSpent  = currentMonth.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalIncome = currentMonth.filter((t) => t.type === "income" ).reduce((s, t) => s + t.amount, 0);
  const balance     = totalIncome - totalSpent;
  const budgetPct   = Math.min((totalSpent / budget) * 100, 100);

  const catBreakdown = CATEGORIES
    .map((c) => ({
      ...c,
      amount: currentMonth
        .filter((t) => t.type === "expense" && t.category === c.id)
        .reduce((s, t) => s + t.amount, 0),
    }))
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  return {
    transactions, budget, setBudget,
    addTransaction, deleteTransaction,
    totalSpent, totalIncome, balance, budgetPct, catBreakdown,
  };
}
