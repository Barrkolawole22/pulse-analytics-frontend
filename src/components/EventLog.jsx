import React, { useEffect, useRef } from "react";

const SOURCE_CONFIG = {
  visitor: { label: "Visitor", color: "#818cf8", icon: "👤" },
  demo:    { label: "Demo",    color: "#34d399", icon: "🖱️" },
  api:     { label: "API",     color: "#facc15", icon: "⚡" },
};

function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 5)  return "just now";
  if (s < 60) return `${s}s ago`;
  return `${Math.floor(s / 60)}m ago`;
}

export default function EventLog({ events = [] }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [events]);

  return (
    <div className="event-log">
      <div className="section-label">Live Event Log</div>
      {events.length === 0 ? (
        <div className="event-log-empty">
          Waiting for events… open this page in another tab or click a Demo button below.
        </div>
      ) : (
        <div className="event-log-list">
          {events.map((ev) => {
            const src = SOURCE_CONFIG[ev.source] || SOURCE_CONFIG.api;
            return (
              <div key={ev.id} className="event-log-row">
                <span className="event-icon">{src.icon}</span>
                <div className="event-body">
                  <span className="event-label">{ev.label}</span>
                  <span className="event-source-badge" style={{ color: src.color, borderColor: src.color }}>
                    {src.label}
                  </span>
                </div>
                <span className="event-ts">{timeAgo(ev.ts)}</span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
