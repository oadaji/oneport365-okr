import React, { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import api from "../lib/api";

export default function Settings() {
  const [teams, setTeams] = useState<any[]>([]);
  const [teamForm, setTeamForm] = useState({ name: "", color: "#7AB648" });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { loadTeams(); }, []);

  async function loadTeams() {
    try {
      const { data } = await api.get("/teams");
      setTeams(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAddTeam() {
    if (!teamForm.name) return;
    await api.post("/teams", teamForm);
    setTeamForm({ name: "", color: "#7AB648" });
    setShowForm(false);
    loadTeams();
  }

  async function handleDeleteTeam(id: string) {
    if (!window.confirm("Delete this team?")) return;
    await api.delete(`/teams/${id}`);
    loadTeams();
  }

  return (
    <div style={{ padding: "28px 32px", overflowY: "auto", height: "100%", maxWidth: 600 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Settings</h1>

      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600 }}>Teams</h2>
          <button onClick={() => setShowForm(true)} style={{
            padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
            background: "#7AB648", color: "#fff", border: "none", cursor: "pointer",
            fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4,
          }}>
            <Plus size={14} /> Add Team
          </button>
        </div>

        {showForm && (
          <div style={{
            background: "#fff", borderRadius: 10, padding: 16, border: "1px solid #7AB648",
            marginBottom: 12, display: "flex", gap: 10, alignItems: "flex-end",
          }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 4 }}>Name</label>
              <input value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                placeholder="e.g. Engineering" style={{
                  width: "100%", padding: "8px 12px", borderRadius: 6, border: "1px solid #e4e8e4", fontSize: 13, fontFamily: "inherit",
                }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 4 }}>Color</label>
              <input type="color" value={teamForm.color} onChange={(e) => setTeamForm({ ...teamForm, color: e.target.value })}
                style={{ width: 40, height: 36, border: "1px solid #e4e8e4", borderRadius: 6, cursor: "pointer" }} />
            </div>
            <button onClick={handleAddTeam} style={{
              padding: "8px 16px", borderRadius: 6, fontSize: 12, fontWeight: 600, height: 36,
              background: "#7AB648", color: "#fff", border: "none", cursor: "pointer", fontFamily: "inherit",
            }}>
              Save
            </button>
            <button onClick={() => setShowForm(false)} style={{
              padding: "8px 12px", borderRadius: 6, fontSize: 12, height: 36,
              background: "#f1f5f1", color: "#6b7c6b", border: "none", cursor: "pointer", fontFamily: "inherit",
            }}>
              Cancel
            </button>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {teams.map((t) => (
            <div key={t._id} style={{
              background: "#fff", borderRadius: 8, padding: "12px 16px",
              border: "1px solid #e4e8e4", display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 14, height: 14, borderRadius: 4, background: t.color }} />
                <span style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</span>
                <span style={{ fontSize: 12, color: "#8a9e8a" }}>{t.members?.length || 0} members</span>
              </div>
              <button onClick={() => handleDeleteTeam(t._id)} style={{
                background: "none", border: "none", color: "#dc2626", cursor: "pointer", padding: 4,
              }}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {teams.length === 0 && !showForm && (
            <div style={{ padding: 24, textAlign: "center", color: "#8a9e8a", fontSize: 13 }}>
              No teams yet. Add one to group your objectives.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
