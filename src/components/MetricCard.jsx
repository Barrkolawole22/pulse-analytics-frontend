import React, { useEffect, useRef, useState } from "react";
import Sparkline from "./Sparkline";

export default function MetricCard({ label, value, unit = "", history = [], color, alert = false }) {
  const prevRef  = useRef(value);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (value !== null && value !== undefined && value !== prevRef.current) {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 600);
      prevRef.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const delta = history.length >= 2
    ? history[history.length - 1].value - history[history.length - 2].value
    : null;

  const deltaSign  = delta === null ? "" : delta > 0 ? "▲" : delta < 0 ? "▼" : "—";
  const deltaColor = delta === null
    ? "#888"
    : alert
      ? (delta > 0 ? "#f87171" : "#6ee7b7")
      : (delta >= 0 ? "#6ee7b7" : "#f87171");

  return (
    <div
      className={`metric-card ${flash ? "metric-flash" : ""}`}
      style={{ borderTop: `2px solid ${color}`, "--flash-color": color + "22" }}
    >
      <div className="metric-label">{label}</div>
      <div className="metric-value">
        {value !== null && value !== undefined ? (
          <>
            <span className="metric-number">{value}</span>
            {unit && <span className="metric-unit">{unit}</span>}
          </>
        ) : (
          <span className="metric-zero">0</span>
        )}
      </div>
      <div className="metric-footer">
        <Sparkline data={history} color={color} width={100} height={40} />
        {delta !== null && (
          <span className="metric-delta" style={{ color: deltaColor }}>
            {deltaSign} {Math.abs(delta % 1 === 0 ? delta : parseFloat(delta.toFixed(2)))}
          </span>
        )}
      </div>
    </div>
  );
}
