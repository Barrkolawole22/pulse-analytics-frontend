import React, { useState } from "react";

const ACTIONS = [
  { label: "👤  User Joined",      body: { type: "user_join" },                        color: "#818cf8", desc: "Increments active users" },
  { label: "📄  Track Pageview",   body: { type: "pageview", page: "/demo" },          color: "#34d399", desc: "Adds a hit to /demo" },
  { label: "💰  Purchase $49.99",  body: { type: "conversion", revenue: 49.99 },       color: "#facc15", desc: "Adds revenue + conversion" },
  { label: "💸  Purchase $149.99", body: { type: "conversion", revenue: 149.99 },      color: "#facc15", desc: "Adds revenue + conversion" },
  { label: "🚨  Trigger Error",    body: { type: "error" },                            color: "#f87171", desc: "Spikes the error rate" },
  { label: "👋  User Left",        body: { type: "user_leave" },                       color: "#f472b6", desc: "Decrements active users" },
];

export default function DemoWidget({ apiBase }) {
  const [loading, setLoading] = useState(null);
  const [log, setLog]         = useState([]);

  const fire = async (action, idx) => {
    if (!apiBase) return;
    setLoading(idx);
    const API_KEY = process.env.REACT_APP_API_KEY || "";
    try {
      const res = await fetch(`${apiBase}/ingest`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(API_KEY ? { "x-api-key": API_KEY } : {}),
        },
        body: JSON.stringify({ ...action.body, source: "demo" }),
      });
      setLog((prev) => [
        { id: Date.now(), label: action.label, ok: res.ok, ts: new Date().toLocaleTimeString() },
        ...prev,
      ].slice(0, 6));
    } catch {
      setLog((prev) => [
        { id: Date.now(), label: action.label, ok: false, ts: new Date().toLocaleTimeString() },
        ...prev,
      ].slice(0, 6));
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="demo-widget">
      <div className="section-label">Live Demo — Fire Real Events</div>
      <p className="demo-desc">
        Each button sends a real HTTP request to the backend. The metric cards above update instantly — no refresh, no polling. Watch the Live Event Log on the right to confirm.
      </p>
      <div className="demo-buttons">
        {ACTIONS.map((action, idx) => (
          <button
            key={idx}
            className="demo-btn"
            style={{ borderColor: action.color, color: action.color }}
            onClick={() => fire(action, idx)}
            disabled={loading === idx}
            title={action.desc}
          >
            {loading === idx ? "···" : action.label}
          </button>
        ))}
      </div>
      {log.length > 0 && (
        <div className="demo-log">
          {log.map((entry) => (
            <div key={entry.id} className="demo-log-row">
              <span style={{ color: entry.ok ? "#6ee7b7" : "#f87171" }}>{entry.ok ? "✓" : "✗"}</span>
              <span className="demo-log-label">{entry.label}</span>
              <span className="demo-log-ts">{entry.ts}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
