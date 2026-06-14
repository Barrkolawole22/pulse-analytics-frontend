import { useState, useEffect, useRef, useCallback } from "react";

const WS_BASE   = process.env.REACT_APP_WS_URL || "ws://localhost:8080";
const API_KEY   = process.env.REACT_APP_API_KEY || "";
const WS_URL    = API_KEY ? `${WS_BASE}?apiKey=${API_KEY}` : WS_BASE;

const RECONNECT_DELAY = 2000;
const HISTORY_MAX     = 60;

export function useMetrics() {
  const [metrics, setMetrics]   = useState(null);
  const [history, setHistory]   = useState({
    activeUsers: [], eventsPerSecond: [], errorRate: [], revenue: [],
  });
  const [status, setStatus] = useState("connecting");
  const wsRef          = useRef(null);
  const reconnectTimer = useRef(null);
  const mountedRef     = useRef(true);

  const pushHistory = useCallback((payload) => {
    const ts = Date.now();
    setHistory((prev) => {
      const append = (key) => {
        const next = [...prev[key], { ts, value: payload[key] }];
        return next.length > HISTORY_MAX ? next.slice(-HISTORY_MAX) : next;
      };
      return {
        activeUsers:     append("activeUsers"),
        eventsPerSecond: append("eventsPerSecond"),
        errorRate:       append("errorRate"),
        revenue:         append("revenue"),
      };
    });
  }, []);

  const connect = useCallback(() => {
    if (!mountedRef.current) return;
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      if (!mountedRef.current) return;
      setStatus("live");
    };

    ws.onmessage = (e) => {
      if (!mountedRef.current) return;
      try {
        const { type, payload } = JSON.parse(e.data);
        if (type === "METRICS_UPDATE") { setMetrics(payload); pushHistory(payload); }
      } catch (_) {}
    };

    ws.onclose = (e) => {
      if (!mountedRef.current) return;
      if (e.code === 4401) { setStatus("error"); return; } // auth failure — don't retry
      setStatus("reconnecting");
      reconnectTimer.current = setTimeout(connect, RECONNECT_DELAY);
    };

    ws.onerror = () => {
      if (!mountedRef.current) return;
      setStatus("error");
      ws.close();
    };
  }, [pushHistory]);

  useEffect(() => {
    mountedRef.current = true;
    connect();
    return () => {
      mountedRef.current = false;
      clearTimeout(reconnectTimer.current);
      wsRef.current?.close();
    };
  }, [connect]);

  return { metrics, history, status };
}
