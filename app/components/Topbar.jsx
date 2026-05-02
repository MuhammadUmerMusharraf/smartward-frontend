export default function Topbar({ title = "", subtitle = "" }) {
  return (
    <header
      style={{
        height: "78px",
        background: "#f8fbff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        boxSizing: "border-box",
      }}
    >
      <div>
        {title && (
          <div style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>
            {title}
          </div>
        )}
        {subtitle && (
          <div style={{ fontSize: "14px", color: "#64748b", marginTop: "4px" }}>
            {subtitle}
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >
        <span style={{ fontSize: "22px" }}>🔔</span>
        <div style={{ fontSize: "30px" }}>🧑‍⚕️</div>
      </div>
    </header>
  );
}