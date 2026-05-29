/**
 * Navbar
 * Props:
 *   activeTab   – "overview" | "transactions"
 *   setActiveTab – (tab: string) => void
 *   showForm    – boolean
 *   setShowForm – (v: boolean) => void
 */
export default function Navbar({ activeTab, setActiveTab, showForm, setShowForm }) {
  return (
    <div
      style={{
        background: "rgba(8,8,16,0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.055)",
        padding: "0 20px",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 880,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 52,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 7,
              background: "linear-gradient(135deg,#FF6B6B,#FF8E53)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
            }}
          >
            💸
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: -0.4 }}>Spendly</span>
          <span style={{ fontSize: 10, color: "#333", fontFamily: "monospace", marginLeft: 2 }}>
            May 2026
          </span>
        </div>

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: 2 }}>
          {["overview", "transactions"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "5px 14px",
                borderRadius: 7,
                border: "1px solid",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 500,
                textTransform: "capitalize",
                background:
                  activeTab === tab ? "rgba(255,107,107,0.14)" : "transparent",
                color: activeTab === tab ? "#FF6B6B" : "#555",
                borderColor:
                  activeTab === tab ? "rgba(255,107,107,0.22)" : "transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Add / Cancel button */}
        <button
          className="ab"
          onClick={() => setShowForm((v) => !v)}
          style={{ padding: "6px 14px", fontSize: 12 }}
        >
          {showForm ? "✕ Cancel" : "+ Add"}
        </button>
      </div>
    </div>
  );
}
