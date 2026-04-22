import Link from "next/link";
import { Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--bg-default)", color: "var(--text-primary)" }}>
      <Ghost size={64} style={{ color: "var(--teal)", marginBottom: "20px" }} />
      <h2>404 - Page Not Found</h2>
      <p style={{ margin: "10px 0", color: "var(--text-secondary)" }}>Looks like this page took a detour.</p>
      <Link href="/" style={{ padding: "10px 20px", background: "var(--amber)", color: "var(--bg-default)", textDecoration: "none", borderRadius: "10px", fontWeight: "bold", marginTop: "20px" }}>
        Return Home
      </Link>
    </div>
  );
}
