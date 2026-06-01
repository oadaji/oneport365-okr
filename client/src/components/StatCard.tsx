import React from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  color?: string;
  icon?: React.ReactNode;
}

export default function StatCard({ label, value, color = "#7AB648", icon }: StatCardProps) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "20px 24px",
      flex: 1, minWidth: 160,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      borderTop: `3px solid ${color}`,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 12, color: "#6b7c6b", fontWeight: 500, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
            {label}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1a2d1c" }}>
            {value}
          </div>
        </div>
        {icon && <div style={{ color, opacity: 0.5 }}>{icon}</div>}
      </div>
    </div>
  );
}
