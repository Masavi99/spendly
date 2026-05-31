import { useState } from "react";
import "../../style/DonutChart.css";

export default function DonutChart({ data = [], total = 0 }) {
  const size  = 190;
  const cx    = size / 2;
  const cy    = size / 2;
  const r     = 70;
  const inner = 44;
  const [hovered, setHovered] = useState(null);

  // Build slices without mutating a variable across renders
  const slices = data.reduce((acc, d) => {
    const prevAngle = acc.length > 0 ? acc[acc.length - 1].end : -Math.PI / 2;
    const pct       = total > 0 ? d.amount / total : 0;
    const start     = prevAngle;
    const end       = prevAngle + pct * 2 * Math.PI;
    return [...acc, { ...d, pct, start, end }];
  }, []);

  function arcPath(start, end, radius) {
    const x1    = cx + radius * Math.cos(start);
    const y1    = cy + radius * Math.sin(start);
    const x2    = cx + radius * Math.cos(end);
    const y2    = cy + radius * Math.sin(end);
    const large = end - start > Math.PI ? 1 : 0;
    return [
      `M ${cx + inner * Math.cos(start)} ${cy + inner * Math.sin(start)}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2}`,
      `L ${cx + inner * Math.cos(end)} ${cy + inner * Math.sin(end)}`,
      `A ${inner} ${inner} 0 ${large} 0 ${cx + inner * Math.cos(start)} ${cy + inner * Math.sin(start)} Z`,
    ].join(" ");
  }

  return (
    <svg width={size} height={size} className="donut-chart">

      {slices.map((s, i) => (
        <path
          key={i}
          className="donut-chart__slice"
          d={arcPath(s.start, s.end, hovered === i ? r + 5 : r)}
          fill={s.color}
          opacity={hovered !== null && hovered !== i ? 0.35 : 1}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          <title>{s.label}: ${s.amount.toFixed(2)}</title>
        </path>
      ))}

      <text x={cx} y={cy - 9}  textAnchor="middle" className="donut-chart__label-title">SPENT</text>
      <text x={cx} y={cy + 13} textAnchor="middle" className="donut-chart__label-amount">
        ${total.toFixed(0)}
      </text>

    </svg>
  );
}