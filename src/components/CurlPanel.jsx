import React, { useState } from "react";

export default function CurlPanel({ apiBase }) {
  const [copied, setCopied] = useState(null);
  const API_KEY = process.env.REACT_APP_API_KEY || "your-api-key";

  const examples = [
    {
      label: "Track pageview",
      cmd: `curl -X POST ${apiBase}/ingest \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: ${API_KEY}" \\\n  -d '{"type":"pageview","page":"/landing"}'`,
    },
    {
      label: "Record conversion",
      cmd: `curl -X POST ${apiBase}/ingest \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: ${API_KEY}" \\\n  -d '{"type":"conversion","revenue":99.00}'`,
    },
    {
      label: "Trigger error",
      cmd: `curl -X POST ${apiBase}/ingest \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: ${API_KEY}" \\\n  -d '{"type":"error"}'`,
    },
  ];

  const copy = (text, idx) => {
    navigator.clipboard.writeText(text.replace(/\\\n\s*/g, " "));
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="curl-panel">
      <div className="section-label">API — Send Events From Anywhere</div>
      <p className="demo-desc">
        Paste any command into your terminal. The dashboard updates in real time via WebSocket.
      </p>
      <div className="curl-examples">
        {examples.map((ex, idx) => (
          <div key={idx} className="curl-block">
            <div className="curl-block-header">
              <span className="curl-label">{ex.label}</span>
              <button className="curl-copy-btn" onClick={() => copy(ex.cmd, idx)}>
                {copied === idx ? "Copied!" : "Copy"}
              </button>
            </div>
            <pre className="curl-code">{ex.cmd}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
