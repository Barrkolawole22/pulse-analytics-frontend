import { useEffect } from "react";

export function useSelfTrack(apiBase) {
  useEffect(() => {
    if (!apiBase) return;

    const API_KEY = process.env.REACT_APP_API_KEY || "";
    const headers = {
      "Content-Type": "application/json",
      ...(API_KEY ? { "x-api-key": API_KEY } : {}),
    };

    const post = (body) =>
      fetch(`${apiBase}/ingest`, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...body, source: "visitor" }),
      }).catch(() => {});

    post({ type: "user_join" });
    post({ type: "pageview", page: "/dashboard" });

    const onLeave = () => post({ type: "user_leave" });
    window.addEventListener("beforeunload", onLeave);
    return () => {
      window.removeEventListener("beforeunload", onLeave);
      onLeave();
    };
  }, [apiBase]);
}
