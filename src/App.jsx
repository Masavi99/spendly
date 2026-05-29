import { useState } from "react";
import "./index.css";

import { useTransactions } from "./hooks/useTransactions";
import Navbar             from "./components/ui/Navbar";
import AddTransactionForm from "./components/ui/AddTransactionForm";
import OverviewPage       from "./pages/OverviewPage";
import TransactionsPage   from "./pages/TransactionsPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showForm,  setShowForm]  = useState(false);

  const {
    transactions,
    budget, setBudget,
    addTransaction, deleteTransaction,
    totalSpent, totalIncome, balance, budgetPct, catBreakdown,
  } = useTransactions();

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showForm={showForm}
        setShowForm={setShowForm}
      />

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "22px 18px" }}>
        {showForm && (
          <AddTransactionForm
            onAdd={addTransaction}
            onClose={() => setShowForm(false)}
          />
        )}

        {activeTab === "overview" && (
          <OverviewPage
            transactions={transactions}
            totalSpent={totalSpent}
            totalIncome={totalIncome}
            balance={balance}
            budgetPct={budgetPct}
            budget={budget}
            setBudget={setBudget}
            catBreakdown={catBreakdown}
            deleteTransaction={deleteTransaction}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === "transactions" && (
          <TransactionsPage
            transactions={transactions}
            deleteTransaction={deleteTransaction}
          />
        )}
      </div>
    </div>
  );
}
