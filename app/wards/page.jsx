"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AppShell from "../components/AppShell";

const defaultWards = [
  { id: "icu-north", name: "ICU North", type: "Critical Care Unit", capacity: 20, occupied: 18, status: "FULL" },
  { id: "general-b", name: "General Ward B", type: "Medical/Surgical", capacity: 40, occupied: 26, status: "AVAILABLE" },
  { id: "maternity", name: "Maternity Wing", type: "Postpartum Care", capacity: 20, occupied: 17, status: "NEAR CAPACITY" },
  { id: "emergency", name: "Emergency Dept", type: "Acute Care", capacity: 25, occupied: 24, status: "CRITICAL" },
  { id: "cardiac", name: "Cardiac Center", type: "Specialized Care", capacity: 30, occupied: 12, status: "AVAILABLE" },
  { id: "pediatric", name: "Pediatric Wing", type: "Child Healthcare", capacity: 32, occupied: 25, status: "NEAR CAPACITY" },
];

function getWardStyle(status) {
  const s = String(status || "").toUpperCase();

  if (s === "FULL" || s === "CRITICAL") {
    return { border: "#cf171d", badgeBg: "#ffd9d9", badgeColor: "#b91c1c", bar: "#cf171d" };
  }

  if (s === "NEAR CAPACITY") {
    return { border: "#cbd5e1", badgeBg: "#dbe7ff", badgeColor: "#475569", bar: "#475569" };
  }

  return { border: "#047857", badgeBg: "#5ff0bd", badgeColor: "#047857", bar: "#047857" };
}

export default function WardsPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [wards, setWards] = useState(defaultWards);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newWard, setNewWard] = useState({
    name: "",
    type: "",
    capacity: "",
    occupied: "",
    status: "AVAILABLE",
  });

  const filteredWards = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return wards;

    return wards.filter(
      (ward) =>
        ward.name.toLowerCase().includes(q) ||
        ward.type.toLowerCase().includes(q) ||
        ward.status.toLowerCase().includes(q)
    );
  }, [search, wards]);

  const totalCapacity = wards.reduce((sum, w) => sum + Number(w.capacity || 0), 0);
  const occupiedBeds = wards.reduce((sum, w) => sum + Number(w.occupied || 0), 0);
  const availableBeds = totalCapacity - occupiedBeds;
  const globalOccupancy = totalCapacity ? Math.round((occupiedBeds / totalCapacity) * 100) : 0;
  const urgentActions = wards.filter((w) => ["FULL", "CRITICAL"].includes(w.status)).length;

  const handleAddWard = () => {
    if (!newWard.name || !newWard.type || !newWard.capacity) {
      toast.error("Please fill ward name, type and capacity");
      return;
    }

    const capacity = Number(newWard.capacity);
    const occupied = Number(newWard.occupied || 0);

    if (capacity <= 0) {
      toast.error("Capacity must be greater than 0");
      return;
    }

    if (occupied > capacity) {
      toast.error("Occupied beds cannot be more than capacity");
      return;
    }

    const ward = {
      id: newWard.name.toLowerCase().trim().replaceAll(" ", "-"),
      name: newWard.name.trim(),
      type: newWard.type.trim(),
      capacity,
      occupied,
      status: newWard.status,
    };

    setWards((prev) => [ward, ...prev]);
    setShowAddModal(false);
    setNewWard({
      name: "",
      type: "",
      capacity: "",
      occupied: "",
      status: "AVAILABLE",
    });

    toast.success("Ward added successfully");

    setTimeout(() => {
      router.push(`/wards/${ward.id}`);
    }, 700);
  };

  const handleDeleteWard = (id) => {
    setWards((prev) => prev.filter((ward) => ward.id !== id));
    toast.success("Ward removed");
  };

  return (
    <AppShell>
      <main style={page}>
        <section style={container}>
          <div style={topBar}>
            <div style={searchBox}>
              <span style={{ color: "#64748b" }}>🔍</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for patients, wards, or staff..."
                style={searchInput}
              />
            </div>

            <div style={profileBox}>
              <button onClick={() => toast.success("Notifications opened")} style={iconBtn}>
                🔔
              </button>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900 }}>Chief Clinician</div>
                <div style={{ color: "#64748b", fontSize: 11, fontWeight: 700 }}>
                  WARD OVERSEER
                </div>
              </div>

              <div style={doctorAvatar}>👨‍⚕️</div>
            </div>
          </div>

          <div style={titleRow}>
            <div>
              <h1 style={title}>Ward Management</h1>
              <p style={subtitle}>Manage hospital wards and bed occupancy across departments.</p>
            </div>

            <button onClick={() => setShowAddModal(true)} style={primaryBtn}>
              ＋ Add Ward
            </button>
          </div>

          <div style={statsGrid}>
            <StatCard label="TOTAL WARDS" value={wards.length} />
            <StatCard label="GLOBAL OCCUPANCY" value={`${globalOccupancy}%`} green />
            <StatCard label="BEDS AVAILABLE" value={availableBeds} blue />
            <StatCard label="URGENT ACTIONS" value={urgentActions} red />
          </div>

          <div style={wardGrid}>
            {filteredWards.map((ward) => (
              <WardCard
                key={ward.id}
                ward={ward}
                onView={() => router.push(`/wards/${ward.id}`)}
                onEdit={() => toast.success(`${ward.name} edit opened`)}
                onDelete={() => handleDeleteWard(ward.id)}
              />
            ))}
          </div>

          {filteredWards.length === 0 && <div style={emptyBox}>No ward found.</div>}

          <div style={thresholdBox}>
            <div>
              <h3 style={{ margin: "0 0 8px" }}>Capacity Thresholds</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                System indicators help manage patient triage and transfers effectively.
              </p>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Legend color="#047857" text="AVAILABLE (<70%)" />
              <Legend color="#475569" text="BUSY (70-90%)" />
              <Legend color="#cf171d" text="FULL (>90%)" />
            </div>
          </div>
        </section>

        {showAddModal && (
          <div onClick={() => setShowAddModal(false)} style={modalOverlay}>
            <div onClick={(e) => e.stopPropagation()} style={modalBox}>
              <h2 style={{ margin: "0 0 8px", fontSize: 28 }}>Add New Ward</h2>
              <p style={{ margin: "0 0 20px", color: "#64748b" }}>
                Create a new ward and add it to the management list.
              </p>

              <Input
                label="Ward Name"
                placeholder="e.g. Surgical Ward C"
                value={newWard.name}
                onChange={(v) => setNewWard({ ...newWard, name: v })}
              />

              <Input
                label="Ward Type"
                placeholder="e.g. Surgical Care"
                value={newWard.type}
                onChange={(v) => setNewWard({ ...newWard, type: v })}
              />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Input
                  label="Capacity"
                  placeholder="40"
                  type="number"
                  value={newWard.capacity}
                  onChange={(v) => setNewWard({ ...newWard, capacity: v })}
                />

                <Input
                  label="Occupied Beds"
                  placeholder="0"
                  type="number"
                  value={newWard.occupied}
                  onChange={(v) => setNewWard({ ...newWard, occupied: v })}
                />
              </div>

              <label style={label}>
                Status
                <select
                  value={newWard.status}
                  onChange={(e) => setNewWard({ ...newWard, status: e.target.value })}
                  style={input}
                >
                  <option>AVAILABLE</option>
                  <option>NEAR CAPACITY</option>
                  <option>FULL</option>
                  <option>CRITICAL</option>
                </select>
              </label>

              <div style={modalActions}>
                <button onClick={() => setShowAddModal(false)} style={cancelBtn}>
                  Cancel
                </button>
                <button onClick={handleAddWard} style={primaryBtn}>
                  Add New Ward
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </AppShell>
  );
}

function WardCard({ ward, onView, onEdit, onDelete }) {
  const usedPercent = Math.round((ward.occupied / ward.capacity) * 100);
  const available = ward.capacity - ward.occupied;
  const style = getWardStyle(ward.status);

  return (
    <div style={{ ...wardCard, borderLeft: `5px solid ${style.border}` }}>
      <div style={wardHead}>
        <div style={{ minWidth: 0 }}>
          <h2 style={wardTitle}>{ward.name}</h2>
          <div style={wardType}>{ward.type}</div>
        </div>

        <span style={{ ...wardBadge, background: style.badgeBg, color: style.badgeColor }}>
          {ward.status} ({usedPercent}%)
        </span>
      </div>

      <div style={capacityRow}>
        <div>
          <div style={miniLabel}>CAPACITY</div>
          <div style={{ fontSize: 24, fontWeight: 900 }}>
            {ward.occupied}
            <span style={{ color: "#cbd5e1", fontWeight: 500 }}> / {ward.capacity}</span>
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={miniLabel}>AVAILABLE</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: available <= 2 ? "#cf171d" : "#047857" }}>
            {available}
          </div>
        </div>
      </div>

      <div style={progressBg}>
        <div style={{ ...progressFill, width: `${usedPercent}%`, background: style.bar }} />
      </div>

      <div style={cardActions}>
        <button onClick={onView} style={linkBtn}>View Details</button>
        <button onClick={onEdit} style={smallBtn}>Edit</button>
        <button onClick={onDelete} style={deleteBtn}>🗑</button>
      </div>
    </div>
  );
}

function StatCard({ label, value, green, blue, red }) {
  return (
    <div style={statCard}>
      <div style={statLabel}>{label}</div>
      <div
        style={{
          fontSize: 30,
          fontWeight: 900,
          color: red ? "#cf171d" : green ? "#047857" : blue ? "#60a5fa" : "#003c8f",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function Legend({ color, text }) {
  return (
    <div style={legend}>
      <span style={{ width: 9, height: 9, borderRadius: "50%", background: color }} />
      {text}
    </div>
  );
}

function Input({ label: title, value, onChange, placeholder, type = "text" }) {
  return (
    <label style={label}>
      {title}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={input}
      />
    </label>
  );
}

const page = {
  minHeight: "100vh",
  background: "#f4f7fb",
  fontFamily: "Inter, Arial, sans-serif",
  color: "#111827",
  overflowX: "hidden",
};

const container = {
  maxWidth: "1180px",
  margin: "0 auto",
  padding: "24px",
};

const topBar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 18,
  marginBottom: 30,
};

const searchBox = {
  width: 430,
  maxWidth: "100%",
  height: 46,
  borderRadius: "999px",
  background: "#eef2f7",
  display: "flex",
  alignItems: "center",
  padding: "0 18px",
  gap: 10,
};

const searchInput = {
  border: "none",
  outline: "none",
  background: "transparent",
  width: "100%",
  fontSize: 14,
  color: "#334155",
};

const profileBox = { display: "flex", alignItems: "center", gap: 18 };
const iconBtn = { border: "none", background: "transparent", cursor: "pointer", fontSize: 20 };

const doctorAvatar = {
  width: 42,
  height: 42,
  borderRadius: "50%",
  background: "#dbeafe",
  display: "grid",
  placeItems: "center",
  fontSize: 22,
};

const titleRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "end",
  gap: 20,
  marginBottom: 26,
};

const title = { margin: 0, fontSize: 34, fontWeight: 900, letterSpacing: "-1px" };
const subtitle = { margin: "8px 0 0", color: "#334155", fontSize: 16 };

const primaryBtn = {
  border: "none",
  background: "#064aa2",
  color: "#fff",
  borderRadius: "999px",
  minHeight: 52,
  padding: "0 28px",
  fontWeight: 900,
  fontSize: 16,
  cursor: "pointer",
  boxShadow: "0 12px 24px rgba(6,74,162,.22)",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: 18,
  marginBottom: 28,
};

const statCard = {
  background: "#fff",
  borderRadius: 14,
  padding: 22,
  border: "1px solid #edf2f7",
  boxShadow: "0 8px 24px rgba(15,23,42,.04)",
};

const statLabel = {
  color: "#94a3b8",
  fontSize: 13,
  fontWeight: 900,
  letterSpacing: 2,
  marginBottom: 8,
};

const wardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(300px, 1fr))",
  gap: 24,
  marginBottom: 34,
};

const wardCard = {
  background: "#fff",
  borderRadius: 18,
  padding: 24,
  border: "1px solid #edf2f7",
  boxShadow: "0 8px 24px rgba(15,23,42,.04)",
  minHeight: 250,
  overflow: "hidden",
  boxSizing: "border-box",
};

const wardHead = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto",
  gap: 12,
  alignItems: "start",
  marginBottom: 18,
};

const wardTitle = {
  margin: 0,
  fontSize: 25,
  lineHeight: 1.12,
  fontWeight: 900,
  wordBreak: "break-word",
};

const wardType = {
  marginTop: 8,
  color: "#8ca0ba",
  fontSize: 12,
  fontWeight: 900,
  letterSpacing: 2,
  textTransform: "uppercase",
  lineHeight: 1.5,
};

const wardBadge = {
  minWidth: 110,
  maxWidth: 145,
  minHeight: 32,
  padding: "7px 12px",
  borderRadius: "999px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 10,
  fontWeight: 900,
  whiteSpace: "normal",
  textAlign: "center",
  lineHeight: 1.15,
  boxSizing: "border-box",
};

const capacityRow = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  marginTop: 18,
  marginBottom: 16,
};

const miniLabel = {
  color: "#94a3b8",
  fontSize: 11,
  fontWeight: 900,
  letterSpacing: 1,
  marginBottom: 6,
};

const progressBg = {
  height: 8,
  background: "#e5e7eb",
  borderRadius: "999px",
  overflow: "hidden",
  marginBottom: 24,
};

const progressFill = { height: "100%", borderRadius: "999px" };

const cardActions = { display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" };

const linkBtn = {
  border: "none",
  background: "transparent",
  color: "#003c8f",
  fontWeight: 900,
  cursor: "pointer",
  fontSize: 16,
};

const smallBtn = {
  border: "none",
  background: "transparent",
  color: "#475569",
  fontWeight: 800,
  cursor: "pointer",
  fontSize: 15,
};

const deleteBtn = {
  border: "none",
  background: "transparent",
  color: "#94a3b8",
  cursor: "pointer",
  fontSize: 16,
};

const thresholdBox = {
  background: "#eef2f7",
  borderRadius: 20,
  padding: "24px 28px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 20,
  flexWrap: "wrap",
};

const legend = {
  background: "#fff",
  borderRadius: "999px",
  padding: "10px 16px",
  fontSize: 12,
  fontWeight: 900,
  color: "#475569",
  display: "flex",
  alignItems: "center",
  gap: 8,
};

const emptyBox = {
  background: "#fff",
  borderRadius: 18,
  padding: 30,
  textAlign: "center",
  color: "#64748b",
  fontWeight: 800,
  marginBottom: 30,
};

const modalOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(15,23,42,.45)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
  padding: 20,
  overflowY: "auto",
};

const modalBox = {
  width: "100%",
  maxWidth: 520,
  background: "#fff",
  borderRadius: 24,
  padding: 28,
  boxShadow: "0 25px 60px rgba(15,23,42,.25)",
  maxHeight: "90vh",
  overflowY: "auto",
};

const label = {
  display: "block",
  fontSize: 13,
  fontWeight: 900,
  color: "#64748b",
  marginBottom: 14,
};

const input = {
  marginTop: 8,
  width: "100%",
  height: 48,
  borderRadius: 12,
  border: "1px solid #e2e8f0",
  background: "#f8fafc",
  padding: "0 14px",
  outline: "none",
  boxSizing: "border-box",
};

const modalActions = {
  position: "sticky",
  bottom: 0,
  background: "#fff",
  paddingTop: 12,
  display: "flex",
  justifyContent: "flex-end",
  gap: 12,
};

const cancelBtn = {
  border: "none",
  background: "#e2e8f0",
  color: "#334155",
  borderRadius: "999px",
  height: 52,
  padding: "0 22px",
  fontWeight: 900,
  cursor: "pointer",
};