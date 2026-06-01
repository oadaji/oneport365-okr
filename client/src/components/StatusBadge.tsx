import React from "react";

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  on_track: { label: "On Track", bg: "#dcfce7", color: "#16a34a" },
  at_risk: { label: "At Risk", bg: "#fef9c3", color: "#ca8a04" },
  off_track: { label: "Off Track", bg: "#fee2e2", color: "#dc2626" },
  completed: { label: "Completed", bg: "#e8f5e0", color: "#7AB648" },
  draft: { label: "Draft", bg: "#f1f5f9", color: "#64748b" },
  not_started: { label: "Not Started", bg: "#f1f5f9", color: "#64748b" },
};

export default function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] || statusConfig.draft;
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 12,
      fontSize: 11, fontWeight: 600,
      background: cfg.bg, color: cfg.color,
    }}>
      {cfg.label}
    </span>
  );
}
