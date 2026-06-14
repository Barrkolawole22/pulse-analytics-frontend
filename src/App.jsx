import React from "react";
import { useMetrics } from "./hooks/useMetrics";
import { useSelfTrack } from "./hooks/useSelfTrack";
import MetricCard from "./components/MetricCard";
import TopPages from "./components/TopPages";
import StatusBadge from "./components/StatusBadge";
import DemoWidget from "./components/DemoWidget";
import CurlPanel from "./components/CurlPanel";
import Instructions from "./components/Instructions";
import EventLog from "./components/EventLog";
import "./App.css";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080";

function fmt(n, decimals = 0) {
  if (n === null || n === undefined) return null;
  return n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export default function App() {
  const { metrics, history, status } = useMetrics();
  useSelfTrack(API_BASE);

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <span className="header-wordmark">Pulse</span>
          <span className="header-sub">Analytics</span>
        </div>
        <div className="header-right">
          <span className="header-hint">All metrics reflect real events only</span>
          <StatusBadge status={status} />
        </div>
      </header>

      <main className="main">
        {/* ── Metric Cards ── */}
        <div className="grid-metrics">
          <MetricCard
            label="Active Users"
            value={fmt(metrics?.activeUsers)}
            history={history.activeUsers}
            color="#818cf8"
          />
          <MetricCard
            label="Events / sec"
            value={fmt(metrics?.eventsPerSecond)}
            history={history.eventsPerSecond}
            color="#34d399"
          />
          <MetricCard
            label="Revenue"
            value={metrics?.revenue != null ? `$${fmt(metrics.revenue, 2)}` : null}
            history={history.revenue}
            color="#facc15"
          />
          <MetricCard
            label="Conversions"
            value={fmt(metrics?.conversions)}
            history={[]}
            color="#f472b6"
          />
          <MetricCard
            label="Error Rate"
            value={metrics?.errorRate != null ? `${fmt(metrics.errorRate, 2)}%` : null}
            history={history.errorRate}
            color="#f87171"
            alert
          />
        </div>

        {/* ── Top Pages + Event Log ── */}
        <div className="grid-bottom">
          <TopPages pages={metrics?.topPages || []} />
          <EventLog events={metrics?.recentEvents || []} />
        </div>

        {/* ── Instructions ── */}
        <Instructions />

        {/* ── Demo Widget ── */}
        <DemoWidget apiBase={API_BASE} />

        {/* ── Curl Panel ── */}
        <CurlPanel apiBase={API_BASE} />
      </main>

      <footer className="footer">
        <span>Zero polling · WebSocket stream · Real events only</span>
        <span>{new Date().getFullYear()} Pulse Analytics</span>
      </footer>
    </div>
  );
}
