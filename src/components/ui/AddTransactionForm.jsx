import { useState } from "react";
import { CATEGORIES, CURRENT_DATE } from "../../constants/data";

const DEFAULT_FORM = {
  description: "",
  amount: "",
  category: "food",
  date: CURRENT_DATE,
  type: "expense",
};

/**
 * AddTransactionForm
 * Props:
 *   onAdd  – (formData) => void
 *   onClose – () => void
 */
export default function AddTransactionForm({ onAdd, onClose }) {
  const [form, setForm] = useState(DEFAULT_FORM);

  function set(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit() {
    if (!form.description.trim() || !form.amount || isNaN(form.amount)) return;
    onAdd(form);
    setForm(DEFAULT_FORM);
    onClose();
  }

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,107,107,0.18)",
        borderRadius: 14,
        padding: 18,
        marginBottom: 20,
      }}
    >
      {/* Input grid */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, marginBottom: 9 }}
      >
        <input
          className="fi"
          placeholder="Description"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
        <input
          className="fi"
          placeholder="Amount"
          type="number"
          min="0"
          value={form.amount}
          onChange={(e) => set("amount", e.target.value)}
        />
        <select
          className="fi"
          value={form.category}
          onChange={(e) => set("category", e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.icon} {c.label}
            </option>
          ))}
        </select>
        <input
          className="fi"
          type="date"
          value={form.date}
          onChange={(e) => set("date", e.target.value)}
        />
      </div>

      {/* Type toggle + submit */}
      <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
        {["expense", "income"].map((t) => (
          <button
            key={t}
            onClick={() => set("type", t)}
            style={{
              padding: "6px 13px",
              borderRadius: 7,
              border: "1px solid",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
              background:
                form.type === t
                  ? t === "expense"
                    ? "rgba(255,107,107,0.15)"
                    : "rgba(52,211,153,0.15)"
                  : "rgba(255,255,255,0.04)",
              color:
                form.type === t
                  ? t === "expense"
                    ? "#FF6B6B"
                    : "#34D399"
                  : "#555",
              borderColor:
                form.type === t
                  ? t === "expense"
                    ? "rgba(255,107,107,0.4)"
                    : "rgba(52,211,153,0.4)"
                  : "transparent",
            }}
          >
            {t === "expense" ? "− Expense" : "+ Income"}
          </button>
        ))}

        <button className="ab" onClick={handleSubmit} style={{ marginLeft: "auto" }}>
          Save
        </button>
      </div>
    </div>
  );
}
