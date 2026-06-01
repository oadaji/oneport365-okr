import React from "react";
import ProgressBar from "./ProgressBar";
import StatusBadge from "./StatusBadge";

interface ObjectiveCardProps {
  objective: any;
  onClick: () => void;
  selected?: boolean;
}

export default function ObjectiveCard({ objective, onClick, selected }: ObjectiveCardProps) {
  const team = objective.teamId;
  const cover = objective.coverMediaId;

  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff", borderRadius: 12, overflow: "hidden", cursor: "pointer",
        boxShadow: selected ? "0 0 0 2px #7AB648" : "0 1px 3px rgba(0,0,0,0.06)",
        transition: "all 0.2s",
        border: "1px solid #e4e8e4",
      }}
    >
      {/* Cover image */}
      {cover && (
        <div style={{
          height: 140, background: "#e8ece8",
          backgroundImage: `url(/api/media/${cover._id})`,
          backgroundSize: "cover", backgroundPosition: "center",
        }} />
      )}
      {!cover && (
        <div style={{
          height: 6,
          background: team?.color || "#7AB648",
        }} />
      )}

      <div style={{ padding: "16px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          {team && (
            <span style={{
              fontSize: 10, fontWeight: 600, color: team.color || "#7AB648",
              background: `${team.color || "#7AB648"}15`, padding: "2px 8px",
              borderRadius: 8, textTransform: "uppercase", letterSpacing: 0.5,
            }}>
              {team.name}
            </span>
          )}
          <StatusBadge status={objective.status} />
        </div>

        <div style={{ fontSize: 15, fontWeight: 600, color: "#1a2d1c", marginBottom: 4, lineHeight: 1.3 }}>
          {objective.title}
        </div>

        {objective.description && (
          <div style={{ fontSize: 12, color: "#6b7c6b", marginBottom: 12, lineHeight: 1.4,
            overflow: "hidden", textOverflow: "ellipsis",
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any,
          }}>
            {objective.description}
          </div>
        )}

        <ProgressBar value={objective.progress} showLabel />

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11, color: "#8a9e8a" }}>
          <span>{objective.owner || "Unassigned"}</span>
          <span>{objective.period}</span>
        </div>
      </div>
    </div>
  );
}
