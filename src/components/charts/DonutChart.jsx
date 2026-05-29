import { useState } from "react";

/**
 * DonutChart
 * Props:
 *   data  – array of { label, color, amount }
 *   total – number (sum of all amounts)
 */
export default function DonutChart({ data, total }) {
  const size = 190;
  const cx = size / 2;
  const cy = size / 2;
  const r = 70;
  const inner = 44;
  const [hovered, setHovered] = useState(null);

  let cumAngle = -Math.PI / 2;

  const slices = data.map((d) => {
    const pct = total > 0 ? d.amount / total : 0;
    const start = cumAngle;
    cumAngle += pct * 2 * Math.PI;
    return { ...d, pct, start, end: cumAngle };
  });

  function arcPath(start, end, radius) {
    const x1 = cx + radius * Math.cos(start);
    const y1 = cy + radius * Math.sin(start);
    const x2 = cx + radius * Math.cos(end);
    const y2 = cy + radius * Math.sin(end);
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
    <svg
      width={size}
      height={size}
      style={{ filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.4))", overflow: "visible" }}
    >
      {slices.map((s, i) => (
        <path
          key={i}
          d={arcPath(s.start, s.end, hovered === i ? r + 5 : r)}
          fill={s.color}
          opacity={hovered !== null && hovered !== i ? 0.35 : 1}
          style={{ cursor: "pointer", transition: "all 0.2s ease" }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          <title>{s.label}: ${s.amount.toFixed(2)}</title>
        </path>
      ))}

      {/* Centre label */}
      <text x={cx} y={cy - 9}  textAnchor="middle" fill="#555"    fontSize="10" fontFamily="monospace">SPENT</text>
      <text x={cx} y={cy + 13} textAnchor="middle" fill="#e2e8f0" fontSize="19" fontWeight="700" fontFamily="monospace">
        ${total.toFixed(0)}
      </text>
    </svg>
  );
}
