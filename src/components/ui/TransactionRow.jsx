import { CATEGORIES } from "../../constants/data";
import { formatDate } from "../../constants/utils";

/**
 * TransactionRow
 * Props:
 *   tx       – transaction object
 *   onDelete – (id: string) => void
 */
export default function TransactionRow({ tx, onDelete }) {
  const cat = CATEGORIES.find((c) => c.id === tx.category) || CATEGORIES[6];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 14px",
        borderRadius: 11,
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.06)",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.025)")}
    >
      {/* Category icon */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 9,
          flexShrink: 0,
          background: `${cat.color}18`,
          border: `1px solid ${cat.color}35`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
        }}
      >
        {cat.icon}
      </div>

      {/* Description + meta */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "#dde4ee",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {tx.description}
        </div>
        <div style={{ fontSize: 11, color: "#444", fontFamily: "monospace", marginTop: 2 }}>
          {cat.label} · {formatDate(tx.date)}
        </div>
      </div>

      {/* Amount */}
      <div
        style={{
          fontSize: 14,
          fontWeight: 700,
          color: tx.type === "income" ? "#34D399" : "#FF6B6B",
          fontFamily: "monospace",
          flexShrink: 0,
        }}
      >
        {tx.type === "income" ? "+" : "−"}${tx.amount.toFixed(2)}
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(tx.id)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#2a2a3a",
          fontSize: 18,
          padding: "0 4px",
          lineHeight: 1,
          transition: "color 0.15s",
          flexShrink: 0,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#FF6B6B")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#2a2a3a")}
      >
        ×
      </button>
    </div>
  );
}
