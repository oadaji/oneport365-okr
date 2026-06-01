import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Target, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import api from "../lib/api";
import StatCard from "../components/StatCard";
import ObjectiveCard from "../components/ObjectiveCard";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [objectives, setObjectives] = useState<any[]>([]);
  const [period, setPeriod] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  async function loadData() {
    setLoading(true);
    try {
      const params = period ? `?period=${period}` : "";
      const [dashRes, objRes] = await Promise.all([
        api.get(`/dashboard${params}`),
        api.get("/objectives"),
      ]);
      setStats(dashRes.data);
      const filtered = period ? objRes.data.filter((o: any) => o.period === period) : objRes.data;
      setObjectives(filtered);
    } catch (err) {
      console.error("Failed to load dashboard", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading && !stats) {
    return (
      <div style={{ padding: 40, color: "#6b7c6b" }}>Loading dashboard...</div>
    );
  }

  const periods = ["Q1 2026", "Q2 2026", "Q3 2026", "Q4 2026"];

  return (
    <div style={{ padding: "28px 32px", overflowY: "auto", height: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a2d1c", marginBottom: 4 }}>
            Dashboard
          </h1>
          <p style={{ fontSize: 13, color: "#6b7c6b" }}>
            Track objectives and key results across the team
          </p>
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          <button
            onClick={() => setPeriod("")}
            style={{
              padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500,
              border: "1px solid #e4e8e4", cursor: "pointer", fontFamily: "inherit",
              background: !period ? "#7AB648" : "#fff",
              color: !period ? "#fff" : "#6b7c6b",
            }}
          >
            All
          </button>
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500,
                border: "1px solid #e4e8e4", cursor: "pointer", fontFamily: "inherit",
                background: period === p ? "#7AB648" : "#fff",
                color: period === p ? "#fff" : "#6b7c6b",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "flex", gap: 16, marginBottom: 28 }}>
        <StatCard
          label="Total Objectives"
          value={stats?.total || 0}
          color="#7AB648"
          icon={<Target size={24} />}
        />
        <StatCard
          label="Avg Progress"
          value={`${stats?.avgProgress || 0}%`}
          color="#3b82f6"
          icon={<TrendingUp size={24} />}
        />
        <StatCard
          label="On Track"
          value={stats?.statusCounts?.on_track || 0}
          color="#22c55e"
          icon={<CheckCircle size={24} />}
        />
        <StatCard
          label="At Risk"
          value={stats?.statusCounts?.at_risk || 0}
          color="#f59e0b"
          icon={<AlertTriangle size={24} />}
        />
      </div>

      {/* Objectives Grid */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600 }}>Objectives</h2>
          <button
            onClick={() => navigate("/objectives?new=1")}
            style={{
              padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600,
              background: "#7AB648", color: "#fff", border: "none", cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            + New Objective
          </button>
        </div>

        {objectives.length === 0 ? (
          <div style={{
            padding: 60, textAlign: "center", background: "#fff",
            borderRadius: 12, border: "1px solid #e4e8e4",
          }}>
            <Target size={40} style={{ color: "#c4cec4", marginBottom: 12 }} />
            <div style={{ fontSize: 15, fontWeight: 500, color: "#6b7c6b", marginBottom: 4 }}>
              No objectives yet
            </div>
            <div style={{ fontSize: 13, color: "#8a9e8a" }}>
              Create your first objective to get started
            </div>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 16,
          }}>
            {objectives.map((obj) => (
              <ObjectiveCard
                key={obj._id}
                objective={obj}
                onClick={() => navigate(`/objectives/${obj._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
