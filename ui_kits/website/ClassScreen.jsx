import React from "react";

const ENTRIES = [
  { rank: 1, tier: "gold", name: "A. Whitfield", field: "Athletics", year: "2026", cite: "Four consecutive national titles." },
  { rank: 2, tier: "silver", name: "M. Okonkwo", field: "Sciences", year: "2026", cite: "Reset the standard for coastal measurement." },
  { rank: 3, tier: "bronze", name: "R. Alvarado", field: "Public service", year: "2026", cite: "Twenty-two years of continuous service." },
  { rank: 4, tier: "gold", name: "J. Sandoval", field: "Sciences", year: "2026", cite: "Named for the survey method now in general use." },
  { rank: 5, tier: "silver", name: "K. Brennan", field: "Athletics", year: "2026", cite: "Held the distance record for eleven seasons." },
  { rank: 6, tier: "bronze", name: "T. Nakamura", field: "Letters", year: "2026", cite: "Three decades of archival translation." },
];

export function ClassScreen() {
  const [tab, setTab] = React.useState("All");
  const [tags, setTags] = React.useState(["Athletics"]);
  const toggle = (t) => setTags((s) => s.includes(t) ? s.filter((x) => x !== t) : [...s, t]);
  const shown = tab === "All" ? ENTRIES : ENTRIES.filter((e) => e.field === tab);

  return (
    <main>
      <section style={{ background: "var(--navy-900)", padding: "72px 0 56px" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)" }}>
          <Rule />
          <div className="ap-eyebrow" style={{ marginTop: "18px", color: "var(--gold-400)" }}>The record</div>
          <h1 style={{ margin: "14px 0 0", fontFamily: "var(--font-display)", fontWeight: 600,
            fontSize: "49px", letterSpacing: "0.02em", color: "var(--cream-500)" }}>Class of 2026</h1>
          <p style={{ margin: "14px 0 0", fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: "19px",
            color: "var(--text-inverse-muted)" }}>112 entries admitted across nine categories.</p>
        </div>
      </section>

      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "40px var(--gutter) 96px" }}>
        <Tabs items={["All", "Athletics", "Sciences", "Public service", "Letters"]} value={tab} onChange={setTab} />

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", margin: "24px 0 8px" }}>
          {["Athletics", "Sciences", "Letters", "Service"].map((t) => (
            <Tag key={t} active={tags.includes(t)} onClick={() => toggle(t)}>{t}</Tag>
          ))}
        </div>

        <div style={{ marginTop: "28px", borderTop: "1px solid var(--line-hairline)" }}>
          {shown.map((e) => (
            <div key={e.rank} style={{ display: "grid", gridTemplateColumns: "72px 1fr 220px 130px",
              alignItems: "center", gap: "20px", padding: "22px 4px",
              borderBottom: "1px solid var(--line-hairline)" }}>
              <Medal tier={e.tier} size="sm" value={e.rank} />
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "21px",
                  letterSpacing: "0.02em" }}>{e.name}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--text-muted)",
                  marginTop: "4px" }}>{e.cite}</div>
              </div>
              <Badge tone="neutral">{e.field}</Badge>
              <span className="ap-numeral" style={{ fontSize: "14px", color: "var(--text-muted)",
                justifySelf: "end" }}>{e.year}</span>
            </div>
          ))}
          {shown.length === 0 && (
            <div style={{ padding: "48px 0", fontFamily: "var(--font-sans)", color: "var(--text-muted)" }}>No entries yet.</div>
          )}
        </div>
      </div>
    </main>
  );
}
