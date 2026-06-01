import React from "react";
import ProgressBar from "./ProgressBar";
import StatusBadge from "./StatusBadge";

interface KeyResultRowProps {
  kr: any;
  onUpdate?: (id: string, currentValue: number) => void;
}

export default function KeyResultRow({ kr, onUpdate }: KeyResultRowProps) {
  const range = kr.targetValue - kr.startValue;
  const pct = range > 0 ? Math.round(((kr.currentValue - kr.startValue) / range) * 100) : 0;

  return (
    <div style={{
      padding: "14px 18px", background: "#fff", borderRadius: 10,
      border: "1px solid #e4e8e4", display: "flex", flexDirection: "column", gap: 8,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: "#1a2d1c", flex: 1 }}>
          {kr.title}
        </div>
        <StatusBadge status={kr.status} />
      </div>

      <ProgressBar value={pct} showLabel />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "#6b7c6b" }}>
        <span>
          {kr.currentValue}{kr.unit ? ` ${kr.unit}` : ""} / {kr.targetValue}{kr.unit ? ` ${kr.unit}` : ""}
        </span>
        <span>{kr.owner}</span>
      </div>
    </div>
  );
}
