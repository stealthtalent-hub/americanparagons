import React from "react";

export function Footer() {
  const cols = [
    { head: "The agency", links: ["The standard", "Selection", "Review board", "Archive"] },
    { head: "Participate", links: ["Submit a nomination", "Criteria", "Deadlines", "Contact"] },
    { head: "Record", links: ["Class of 2026", "Class of 2025", "All laureates", "Citations"] },
  ];
  return (
    <footer style={{ background: "var(--navy-900)", borderTop: "1px solid var(--line-on-dark)", padding: "64px 0 40px" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)",
        display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: "40px" }}>
        <div>
          <img src="../../assets/logo-lockup-light.png" alt="American Paragons" style={{ width: "220px", display: "block" }} />
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", lineHeight: 1.6,
            color: "var(--text-inverse-muted)", maxWidth: "300px", marginTop: "16px" }}>
            A standing account of American achievement — nominated, reviewed, and published.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.head}>
            <div className="ap-eyebrow" style={{ color: "var(--gold-400)" }}>{c.head}</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {c.links.map((l) => (
                <li key={l}><a href="#" onClick={(e) => e.preventDefault()}
                  style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--cream-500)",
                    textDecoration: "none", opacity: 0.82 }}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: "var(--container)", margin: "44px auto 0", padding: "20px var(--gutter) 0",
        borderTop: "1px solid var(--line-on-dark)", display: "flex", justifyContent: "space-between" }}>
        <span className="ap-caption">© 2026 American Paragons</span>
        <span className="ap-caption">Placeholder copy — not organizational fact</span>
      </div>
    </footer>
  );
}
