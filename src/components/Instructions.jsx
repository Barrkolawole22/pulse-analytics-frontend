import React, { useState } from "react";

const STEPS = [
  {
    number: "01",
    title: "You're already being tracked",
    color: "#818cf8",
    body: "The moment you opened this page, your visit was registered as an active user via WebSocket. Open this dashboard in another tab — watch the Active Users metric increment in real time. Close that tab — it drops back.",
  },
  {
    number: "02",
    title: "Fire live events with one click",
    color: "#34d399",
    body: 'Scroll to the "Live Demo" section below. Click any button to send a real event to the backend — a purchase, a pageview, an error. Every click instantly updates the metrics above through a WebSocket broadcast. No page refresh. No polling.',
  },
  {
    number: "03",
    title: "Send events from your terminal",
    color: "#facc15",
    body: 'Scroll to the "API" section and copy any curl command. Paste it into your terminal and run it. Watch the dashboard react in under a second. This is how a real app would stream analytics into the dashboard.',
  },
  {
    number: "04",
    title: "How it works under the hood",
    color: "#f472b6",
    body: "The backend is a Node.js/Express server with a WebSocket layer (ws). Events arrive via POST /ingest, update shared state, and are immediately broadcast to every connected client. The frontend maintains a persistent WebSocket connection with auto-reconnect — zero polling.",
  },
];

export default function Instructions() {
  const [open, setOpen] = useState(null);

  return (
    <div className="instructions">
      <div className="instructions-header">
        <div className="section-label">How to interact</div>
        <p className="demo-desc" style={{ marginBottom: 0 }}>
          This is a live analytics dashboard — not a mockup. Here is what you can do right now.
        </p>
      </div>
      <div className="instruction-steps">
        {STEPS.map((step, idx) => {
          const isOpen = open === idx;
          return (
            <div
              key={idx}
              className={`instruction-step ${isOpen ? "open" : ""}`}
              style={{ borderLeft: `3px solid ${step.color}` }}
              onClick={() => setOpen(isOpen ? null : idx)}
            >
              <div className="instruction-step-header">
                <span className="step-number" style={{ color: step.color }}>{step.number}</span>
                <span className="step-title">{step.title}</span>
                <span className="step-chevron">{isOpen ? "▲" : "▼"}</span>
              </div>
              {isOpen && <p className="step-body">{step.body}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
