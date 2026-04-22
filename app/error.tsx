"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg-default)", color: "var(--text-primary)" }}>
      <AlertTriangle size={64} style={{ color: "var(--red)", marginBottom: "20px" }} />
      <h2>Something went wrong!</h2>
      <p style={{ margin: "10px 0", color: "var(--text-secondary)" }}>{error.message || "An unexpected error occurred."}</p>
      <button
        onClick={() => reset()}
        style={{ padding: "10px 20px", background: "var(--amber)", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", marginTop: "20px" }}
      >
        Try again
      </button>
    </div>
  );
}
