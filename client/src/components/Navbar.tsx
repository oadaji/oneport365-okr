import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Target, Map, MessageCircle, Settings } from "lucide-react";

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/objectives", icon: Target, label: "Objectives" },
  { path: "/roadmap", icon: Map, label: "Roadmap" },
  { path: "/check-ins", icon: MessageCircle, label: "Check-ins" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav style={{
      width: 220, minWidth: 220, height: "100vh", background: "#1a2d1c",
      display: "flex", flexDirection: "column", padding: "20px 0",
    }}>
      <div style={{
        padding: "0 20px", marginBottom: 32,
        fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: -0.5,
      }}>
        <span style={{ color: "#7AB648" }}>OnePort</span> OKR
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(({ path, icon: Icon, label }) => {
          const active = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 20px", border: "none", cursor: "pointer",
                background: active ? "rgba(122,182,72,0.15)" : "transparent",
                color: active ? "#7AB648" : "rgba(255,255,255,0.6)",
                fontSize: 14, fontWeight: active ? 600 : 400,
                borderLeft: active ? "3px solid #7AB648" : "3px solid transparent",
                fontFamily: "inherit", textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              <Icon size={18} />
              {label}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "0 20px", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
        v1.0
      </div>
    </nav>
  );
}
