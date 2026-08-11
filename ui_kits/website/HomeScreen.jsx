import React from "react";

const STANDARD = [
  { n: "01", h: "Nominated", b: "Any member of the public may submit an entry. Every nomination requires a citation and one supporting record." },
  { n: "02", h: "Reviewed", b: "A standing board reads each file against published criteria. Deliberations are recorded; conflicts are declared." },
  { n: "03", h: "Published", b: "Accepted entries enter the permanent record with their citation, sources, and date of admission." },
];

const CLASS = [
  { tier: "gold", name: "A. Whitfield", field: "Athletics", cite: "Four consecutive national titles; the first to do so since 1974." },
  { tier: "silver", name: "M. Okonkwo", field: "Sciences", cite: "Led the field survey that reset the standard for coastal measurement." },
  { tier: "bronze", name: "R. Alvarado", field: "Public service", cite: "Twenty-two years of continuous service to a single district." },
];

export function HomeScreen({ onRoute }) {
  return (
    <main>
      {/* Hero — field surface with the wreath as watermark */}
      <section style={{ position: "relative", background: "var(--navy-900)", overflow: "hidden",
        padding: "120px 0 110px", textAlign: "center" }}>
        <img src="../../assets/mark-laurel-circle.png" alt="" aria-hidden
          style={{ position: "absolute", width: "760px", left: "50%", top: "52%",
            transform: "translate(-50%,-50%)", opacity: 0.09, pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: "820px", margin: "0 auto", padding: "0 var(--gutter)" }}>
          <div className="ap-eyebrow" style={{ color: "var(--gold-400)" }}>Est. MMXXIV · The record</div>
          <h1 style={{ margin: "24px 0 0", fontFamily: "var(--font-display)", fontWeight: 600,
            fontSize: "68px", lineHeight: 1.03, letterSpacing: "0.02em", color: "var(--cream-500)",
            textWrap: "balance" }}>Excellence, on the record.</h1>
          <p style={{ margin: "22px auto 0", maxWidth: "560px", fontFamily: "var(--font-sans)",
            fontWeight: 300, fontSize: "20px", lineHeight: 1.6, color: "var(--text-inverse-muted)" }}>
            A standing account of American achievement — nominated, reviewed, and published.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", marginTop: "36px" }}>
            <Button size="lg" onClick={() => onRoute("nominate")}>Submit a nomination</Button>
            <Button size="lg" variant="inverse" onClick={() => onRoute("class")}>View the class</Button>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section style={{ background: "var(--cream-300)", borderBottom: "1px solid var(--line-hairline)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "44px var(--gutter)",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px" }}>
          <Stat value="1,204" label="Nominations" sublabel="2026 cycle" />
          <Stat value="112" label="Admitted" sublabel="Across nine categories" />
          <Stat value="24" label="Review board" sublabel="Standing members" />
          <Stat value="MMXXIV" label="Founded" sublabel="First class seated 2024" />
        </div>
      </section>

      {/* The standard */}
      <Section eyebrow="The standard" title="Three steps, published in full."
        lede="Nothing about the process is private. The criteria, the board, and the record are all public.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {STANDARD.map((s) => (
            <Card key={s.n} variant="laureled" padding="28px">
              <span className="ap-numeral" style={{ fontSize: "13px", color: "var(--gold-700)" }}>{s.n}</span>
              <h3 style={{ margin: "12px 0 10px", fontFamily: "var(--font-display)", fontWeight: 600,
                fontSize: "24px", letterSpacing: "0.02em" }}>{s.h}</h3>
              <p style={{ margin: 0, fontFamily: "var(--font-sans)", fontSize: "15px", lineHeight: 1.65,
                color: "var(--text-secondary)" }}>{s.b}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Class preview — field */}
      <Section tone="field" eyebrow="Class of 2026" title="Admitted this cycle."
        lede="Each entry carries its citation and the records that supported it.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {CLASS.map((c) => (
            <Card key={c.name} variant="field" interactive padding="26px">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Medal tier={c.tier} size="md" />
                <Badge tone="gold">{c.field}</Badge>
              </div>
              <h3 style={{ margin: "20px 0 8px", fontFamily: "var(--font-display)", fontWeight: 600,
                fontSize: "26px", letterSpacing: "0.02em", color: "var(--cream-500)" }}>{c.name}</h3>
              <p style={{ margin: 0, fontFamily: "var(--font-sans)", fontSize: "15px", lineHeight: 1.6,
                color: "var(--text-inverse-muted)" }}>{c.cite}</p>
            </Card>
          ))}
        </div>
        <div style={{ marginTop: "36px" }}>
          <Button variant="inverse" onClick={() => onRoute("class")}>See all 112 entries</Button>
        </div>
      </Section>

      {/* Closing */}
      <Section tone="quiet" center eyebrow="Nominations open" title="Someone you know meets the standard."
        lede="Entries for the 2027 cycle close 31 March.">
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button size="lg" onClick={() => onRoute("nominate")}>Submit a nomination</Button>
        </div>
      </Section>
    </main>
  );
}
