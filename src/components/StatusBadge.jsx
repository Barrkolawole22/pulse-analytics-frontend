import React from "react";

const CONFIG = {
  live:         { label: "Live",         dot: "#6ee7b7", pulse: true  },
  connecting:   { label: "Connecting",   dot: "#fbbf24", pulse: false },
  reconnecting: { label: "Reconnecting", dot: "#f97316", pulse: true  },
  error:        { label: "Error",        dot: "#f87171", pulse: false },
};

export default function StatusBadge({ status }) {
  const cfg = CONFIG[status] || CONFIG.connecting;
  return (
    <div className="status-badge">
      <span className={`status-dot ${cfg.pulse ? "pulse" : ""}`} style={{ background: cfg.dot }} />
      <span className="status-label">{cfg.label}</span>
    </div>
  );
}
