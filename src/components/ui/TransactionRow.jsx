import { CATEGORIES } from "../../constants/data";
import { formatDate } from "../../constants/utils";
import "../../style/TransactionRow.css";

export default function TransactionRow({ tx, onDelete }) {
  const cat = CATEGORIES.find((c) => c.id === tx.category) || CATEGORIES[6];

  return (
    <div className="tx-row">

      {/* Category icon — background/border use per-category color so kept as inline */}
      <div
        className="tx-row__icon"
        style={{
          background: `${cat.color}18`,
          border: `1px solid ${cat.color}35`,
        }}
      >
        {cat.icon}
      </div>

      {/* Description + meta */}
      <div className="tx-row__info">
        <div className="tx-row__description">{tx.description}</div>
        <div className="tx-row__meta">{cat.label} · {formatDate(tx.date)}</div>
      </div>

      {/* Amount */}
      <div className={`tx-row__amount tx-row__amount--${tx.type}`}>
        {tx.type === "income" ? "+" : "−"}${tx.amount.toFixed(2)}
      </div>

      {/* Delete button */}
      <button className="tx-row__delete" onClick={() => onDelete(tx.id)}>
        ×
      </button>

    </div>
  );
}