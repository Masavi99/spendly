import { MONTHS, CURRENT_DATE } from "../../constants/data";

/**
 * BarChart – 6-month spending bar chart.
 * Props:
 *   transactions – full transaction array
 */
export default function BarChart({ transactions = [] }) {
  const now = new Date(CURRENT_DATE);

  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    return { year: d.getFullYear(), month: d.getMonth(), label: MONTHS[d.getMonth()] };
  });

  const bars = months.map((m) => ({
    ...m,
    spent: transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          new Date(t.date).getMonth() === m.month &&
          new Date(t.date).getFullYear() === m.year
      )
      .reduce((s, t) => s + t.amount, 0),
  }));

  const max = Math.max(...bars.map((b) => b.spent), 1);

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 100 }}>
      {bars.map((b, i) => {
        const isCurrent =
          b.month === now.getMonth() && b.year === now.getFullYear();

        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 5,
              height: "100%",
            }}
          >
            <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
              <div
                title={`$${b.spent.toFixed(0)}`}
                style={{
                  width: "100%",
                  height: `${Math.max((b.spent / max) * 100, 5)}%`,
                  background: isCurrent
                    ? "linear-gradient(180deg,#FF6B6B,#FF8E53)"
                    : "rgba(255,255,255,0.08)",
                  borderRadius: "5px 5px 2px 2px",
                  transition: "height 0.5s ease",
                  border: isCurrent ? "1px solid rgba(255,107,107,0.4)" : "none",
                  cursor: "pointer",
                }}
              />
            </div>
            <div
              style={{
                fontSize: 10,
                color: isCurrent ? "#FF6B6B" : "#444",
                fontFamily: "monospace",
              }}
            >
              {b.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
