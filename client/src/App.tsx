import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ObjectiveDetail from "./pages/ObjectiveDetail";
import Settings from "./pages/Settings";
import api from "./lib/api";

function LoginScreen() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { password }) as any;
      localStorage.setItem("okr-token", data.token);
      window.location.reload();
    } catch (err: any) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #1a2d1c 0%, #2d5225 100%)",
    }}>
      <form onSubmit={handleSubmit} style={{
        background: "#fff", borderRadius: 16, padding: "40px 36px", width: 360,
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#1a2d1c", marginBottom: 4 }}>
            <span style={{ color: "#7AB648" }}>OnePort</span> OKR
          </div>
          <div style={{ fontSize: 13, color: "#8a9e8a" }}>Objectives & Key Results</div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password" autoFocus
            style={{
              width: "100%", padding: "12px 16px", fontSize: 14,
              border: `1px solid ${error ? "#dc2626" : "#e4e8e4"}`,
              borderRadius: 8, outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box",
            }} />
          {error && <div style={{ fontSize: 12, color: "#dc2626", marginTop: 6 }}>{error}</div>}
        </div>

        <button type="submit" disabled={loading || !password} style={{
          width: "100%", padding: "12px 0", fontSize: 14, fontWeight: 600,
          background: "#7AB648", color: "#fff", border: "none", borderRadius: 8,
          cursor: loading ? "wait" : "pointer", opacity: loading ? 0.7 : 1,
        }}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const isDev = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  const [authed, setAuthed] = useState<boolean | null>(isDev ? true : null);

  React.useEffect(() => {
    if (isDev) return;
    const token = localStorage.getItem("okr-token");
    if (!token) { setAuthed(false); return; }
    api.get("/health")
      .then(() => setAuthed(true))
      .catch((err: any) => {
        if (err.response?.status === 401) {
          localStorage.removeItem("okr-token");
          setAuthed(false);
        } else {
          setAuthed(true);
        }
      });
  }, [isDev]);

  if (authed === null) return null;
  if (!authed) return <LoginScreen />;

  return (
    <div style={{ display: "flex", flexDirection: "row", height: "100vh", overflow: "hidden" }}>
      <Navbar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/objectives/new" element={<ObjectiveDetail />} />
          <Route path="/objectives/:id" element={<ObjectiveDetail />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}
