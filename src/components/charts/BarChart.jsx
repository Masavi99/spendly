import { MONTHS, CURRENT_DATE } from "../../constants/data";
import "../../style/BarChart.css";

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
    <div className="bar-chart">
      {bars.map((b, i) => {
        const isCurrent = b.month === now.getMonth() && b.year === now.getFullYear();

        return (
          <div key={i} className="bar-chart__column">

            <div className="bar-chart__bar-wrap">
              {/* height is dynamic (% of max) so kept as inline */}
              <div
                className={`bar-chart__bar ${isCurrent ? "bar-chart__bar--current" : ""}`}
                style={{ height: `${Math.max((b.spent / max) * 100, 5)}%` }}
                title={`$${b.spent.toFixed(0)}`}
              />
            </div>

            <div className={`bar-chart__label ${isCurrent ? "bar-chart__label--current" : ""}`}>
              {b.label}
            </div>

          </div>
        );
      })}
    </div>
  );
}