import React from "react";

interface ProgressBarProps {
  value: number;
  height?: number;
  showLabel?: boolean;
}

export default function ProgressBar({ value, height = 8, showLabel = false }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const color = clamped >= 70 ? "#22c55e" : clamped >= 40 ? "#f59e0b" : "#ef4444";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
      <div style={{
        flex: 1, height, background: "#e8ece8", borderRadius: height / 2, overflow: "hidden",
      }}>
        <div style={{
          width: `${clamped}%`, height: "100%",
          background: `linear-gradient(90deg, #7AB648, ${color})`,
          borderRadius: height / 2, transition: "width 0.4s ease",
        }} />
      </div>
      {showLabel && (
        <span style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", minWidth: 36, textAlign: "right" }}>
          {Math.round(clamped)}%
        </span>
      )}
    </div>
  );
}
