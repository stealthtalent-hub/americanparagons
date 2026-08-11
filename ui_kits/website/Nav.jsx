import React from "react";

export function Nav({ route, onRoute }) {
  const items = [
    { value: "home", label: "The standard" },
    { value: "class", label: "Class of 2026" },
    { value: "nominate", label: "Nominate" },
  ];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 40, height: "var(--nav-h)",
      background: "rgba(4,2,26,0.92)", backdropFilter: "blur(8px)",
      borderBottom: "1px solid var(--line-on-dark)",
    }}>
      <div style={{
        maxWidth: "var(--container)", margin: "0 auto", height: "100%",
        padding: "0 var(--gutter)", display: "flex", alignItems: "center", gap: "32px",
      }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onRoute("home"); }}
           style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
          <img src="../../assets/mark-laurel-circle.png" alt="" style={{ width: "36px", height: "36px", borderRadius: "var(--r-circle)" }} />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16px",
            letterSpacing: "0.14em", color: "var(--cream-500)", textTransform: "uppercase" }}>American Paragons</span>
        </a>
        <nav style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "30px" }}>
          {items.map((it) => (
            <a key={it.value} href="#" onClick={(e) => { e.preventDefault(); onRoute(it.value); }}
              style={{
                fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 600,
                letterSpacing: "0.16em", textTransform: "uppercase", textDecoration: "none",
                paddingBottom: "3px",
                color: route === it.value ? "var(--gold-400)" : "var(--text-inverse-muted)",
                borderBottom: `2px solid ${route === it.value ? "var(--gold-500)" : "transparent"}`,
              }}>{it.label}</a>
          ))}
          <Button variant="inverse" size="sm" onClick={() => onRoute("nominate")}>Submit a nomination</Button>
        </nav>
      </div>
    </header>
  );
}
