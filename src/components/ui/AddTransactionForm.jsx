import { useState } from "react";
import { CATEGORIES, CURRENT_DATE } from "../../constants/data";
import "../../style/AddTransactionForm.css";

const DEFAULT_FORM = {
  description: "",
  amount: "",
  category: "food",
  date: CURRENT_DATE,
  type: "expense",
};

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
    <div className="add-form">

      {/* Input grid */}
      <div className="add-form__grid">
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
      <div className="add-form__footer">
        {["expense", "income"].map((t) => (
          <button
            key={t}
            onClick={() => set("type", t)}
            className={`add-form__type-btn ${
              form.type === t ? `add-form__type-btn--${t}` : ""
            }`}
          >
            {t === "expense" ? "− Expense" : "+ Income"}
          </button>
        ))}

        <button
          className="btn-primary add-form__save-btn"
          onClick={handleSubmit}
        >
          Save
        </button>
      </div>

    </div>
  );
}