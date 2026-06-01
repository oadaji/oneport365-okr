import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Edit3, Save } from "lucide-react";
import api from "../lib/api";
import StatusBadge from "../components/StatusBadge";
import ProgressBar from "../components/ProgressBar";
import KeyResultRow from "../components/KeyResultRow";

const statusOptions = ["draft", "on_track", "at_risk", "off_track", "completed"];

export default function ObjectiveDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isNew = id === "new" || searchParams.get("new") === "1";

  const [objective, setObjective] = useState<any>(null);
  const [keyResults, setKeyResults] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [editing, setEditing] = useState(isNew);
  const [form, setForm] = useState({ title: "", description: "", owner: "", period: "Q2 2026", status: "draft", teamId: "" });
  const [krForm, setKrForm] = useState({ title: "", targetValue: 100, unit: "", metricType: "percentage", owner: "" });
  const [showKrForm, setShowKrForm] = useState(false);
  const [loading, setLoading] = useState(!isNew);

  useEffect(() => {
    if (!isNew && id) loadObjective();
    loadTeams();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function loadTeams() {
    try {
      const { data } = await api.get("/teams");
      setTeams(data);
    } catch {}
  }

  async function loadObjective() {
    try {
      const [objRes, krsRes] = await Promise.all([
        api.get(`/objectives/${id}`),
        api.get(`/objectives/${id}/key-results`),
      ]);
      setObjective(objRes.data);
      setKeyResults(krsRes.data);
      setForm({
        title: objRes.data.title,
        description: objRes.data.description || "",
        owner: objRes.data.owner || "",
        period: objRes.data.period || "",
        status: objRes.data.status,
        teamId: objRes.data.teamId?._id || "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    try {
      if (isNew) {
        const { data } = await api.post("/objectives", form);
        navigate(`/objectives/${data._id}`, { replace: true });
      } else {
        await api.put(`/objectives/${id}`, form);
        await loadObjective();
        setEditing(false);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this objective and all its key results?")) return;
    await api.delete(`/objectives/${id}`);
    navigate("/");
  }

  async function handleAddKR() {
    try {
      await api.post("/key-results", { ...krForm, objectiveId: id });
      setKrForm({ title: "", targetValue: 100, unit: "", metricType: "percentage", owner: "" });
      setShowKrForm(false);
      await loadObjective();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleUpdateKRValue(krId: string, currentValue: number) {
    try {
      await api.put(`/key-results/${krId}/progress`, { currentValue });
      await loadObjective();
    } catch (err) {
      console.error(err);
    }
  }

  if (loading) return <div style={{ padding: 40, color: "#6b7c6b" }}>Loading...</div>;

  if (isNew || editing) {
    return (
      <div style={{ padding: "28px 32px", overflowY: "auto", height: "100%", maxWidth: 640 }}>
        <button onClick={() => isNew ? navigate("/") : setEditing(false)} style={{
          display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
          color: "#6b7c6b", cursor: "pointer", fontSize: 13, marginBottom: 20, fontFamily: "inherit",
        }}>
          <ArrowLeft size={16} /> Back
        </button>

        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24 }}>
          {isNew ? "New Objective" : "Edit Objective"}
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 6 }}>Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e4e8e4", fontSize: 14, fontFamily: "inherit" }}
              placeholder="e.g. Launch automated quoting" />
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 6 }}>Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e4e8e4", fontSize: 14, fontFamily: "inherit", resize: "vertical" }}
              placeholder="What are we trying to achieve?" />
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 6 }}>Owner</label>
              <input value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e4e8e4", fontSize: 14, fontFamily: "inherit" }}
                placeholder="Name" />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 6 }}>Period</label>
              <select value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e4e8e4", fontSize: 14, fontFamily: "inherit" }}>
                <option value="Q1 2026">Q1 2026</option>
                <option value="Q2 2026">Q2 2026</option>
                <option value="Q3 2026">Q3 2026</option>
                <option value="Q4 2026">Q4 2026</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 6 }}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e4e8e4", fontSize: 14, fontFamily: "inherit" }}>
                {statusOptions.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#6b7c6b", display: "block", marginBottom: 6 }}>Team</label>
              <select value={form.teamId} onChange={(e) => setForm({ ...form, teamId: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e4e8e4", fontSize: 14, fontFamily: "inherit" }}>
                <option value="">No team</option>
                {teams.map((t: any) => <option key={t._id} value={t._id}>{t.name}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button onClick={handleSave} disabled={!form.title} style={{
              padding: "10px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600,
              background: "#7AB648", color: "#fff", border: "none", cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <Save size={16} /> Save
            </button>
            {!isNew && (
              <button onClick={() => setEditing(false)} style={{
                padding: "10px 20px", borderRadius: 8, fontSize: 14, fontWeight: 500,
                background: "#f1f5f1", color: "#6b7c6b", border: "none", cursor: "pointer", fontFamily: "inherit",
              }}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // View mode
  return (
    <div style={{ padding: "28px 32px", overflowY: "auto", height: "100%" }}>
      <button onClick={() => navigate("/")} style={{
        display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
        color: "#6b7c6b", cursor: "pointer", fontSize: 13, marginBottom: 20, fontFamily: "inherit",
      }}>
        <ArrowLeft size={16} /> Dashboard
      </button>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700 }}>{objective?.title}</h1>
            <StatusBadge status={objective?.status} />
          </div>
          {objective?.description && (
            <p style={{ fontSize: 14, color: "#6b7c6b", lineHeight: 1.5, marginBottom: 8 }}>
              {objective.description}
            </p>
          )}
          <div style={{ fontSize: 12, color: "#8a9e8a" }}>
            {objective?.owner && <span>{objective.owner} &middot; </span>}
            {objective?.period}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setEditing(true)} style={{
            padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500,
            background: "#f1f5f1", color: "#1a2d1c", border: "1px solid #e4e8e4", cursor: "pointer",
            fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6,
          }}>
            <Edit3 size={14} /> Edit
          </button>
          <button onClick={handleDelete} style={{
            padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500,
            background: "#fff", color: "#dc2626", border: "1px solid #fee2e2", cursor: "pointer",
            fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6,
          }}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>

      {/* Progress */}
      <div style={{ background: "#fff", borderRadius: 12, padding: "18px 22px", marginBottom: 24, border: "1px solid #e4e8e4" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#6b7c6b", marginBottom: 10 }}>Overall Progress</div>
        <ProgressBar value={objective?.progress || 0} height={12} showLabel />
      </div>

      {/* Key Results */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600 }}>Key Results ({keyResults.length})</h2>
          <button onClick={() => setShowKrForm(true)} style={{
            padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
            background: "#7AB648", color: "#fff", border: "none", cursor: "pointer",
            fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4,
          }}>
            <Plus size={14} /> Add KR
          </button>
        </div>

        {showKrForm && (
          <div style={{
            background: "#fff", borderRadius: 10, padding: 18, border: "1px solid #7AB648",
            marginBottom: 12, display: "flex", flexDirection: "column", gap: 10,
          }}>
            <input value={krForm.title} onChange={(e) => setKrForm({ ...krForm, title: e.target.value })}
              placeholder="Key result title" style={{
                padding: "8px 12px", borderRadius: 6, border: "1px solid #e4e8e4", fontSize: 13, fontFamily: "inherit",
              }} />
            <div style={{ display: "flex", gap: 8 }}>
              <input type="number" value={krForm.targetValue} onChange={(e) => setKrForm({ ...krForm, targetValue: Number(e.target.value) })}
                placeholder="Target" style={{ flex: 1, padding: "8px 12px", borderRadius: 6, border: "1px solid #e4e8e4", fontSize: 13, fontFamily: "inherit" }} />
              <input value={krForm.unit} onChange={(e) => setKrForm({ ...krForm, unit: e.target.value })}
                placeholder="Unit (%, hrs, etc)" style={{ flex: 1, padding: "8px 12px", borderRadius: 6, border: "1px solid #e4e8e4", fontSize: 13, fontFamily: "inherit" }} />
              <input value={krForm.owner} onChange={(e) => setKrForm({ ...krForm, owner: e.target.value })}
                placeholder="Owner" style={{ flex: 1, padding: "8px 12px", borderRadius: 6, border: "1px solid #e4e8e4", fontSize: 13, fontFamily: "inherit" }} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={handleAddKR} disabled={!krForm.title} style={{
                padding: "8px 16px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                background: "#7AB648", color: "#fff", border: "none", cursor: "pointer", fontFamily: "inherit",
              }}>
                Add
              </button>
              <button onClick={() => setShowKrForm(false)} style={{
                padding: "8px 16px", borderRadius: 6, fontSize: 12, fontWeight: 500,
                background: "#f1f5f1", color: "#6b7c6b", border: "none", cursor: "pointer", fontFamily: "inherit",
              }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {keyResults.length === 0 && !showKrForm && (
            <div style={{ padding: 30, textAlign: "center", color: "#8a9e8a", fontSize: 13, background: "#fff", borderRadius: 10, border: "1px solid #e4e8e4" }}>
              No key results yet. Add one to track progress.
            </div>
          )}
          {keyResults.map((kr) => (
            <KeyResultRow key={kr._id} kr={kr} onUpdate={handleUpdateKRValue} />
          ))}
        </div>
      </div>
    </div>
  );
}
