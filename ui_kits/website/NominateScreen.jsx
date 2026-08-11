import React from "react";

export function NominateScreen({ onToast }) {
  const [confirm, setConfirm] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  return (
    <main style={{ background: "var(--surface-page)" }}>
      <div style={{ maxWidth: "980px", margin: "0 auto", padding: "72px var(--gutter) 96px",
        display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: "56px", alignItems: "start" }}>
        <div>
          <Rule />
          <div className="ap-eyebrow" style={{ marginTop: "18px" }}>Nomination · 2027 cycle</div>
          <h1 style={{ margin: "14px 0 0", fontFamily: "var(--font-display)", fontWeight: 600,
            fontSize: "44px", lineHeight: 1.08, letterSpacing: "0.02em", textWrap: "balance" }}>
            Enter a name for the record.</h1>
          <p style={{ margin: "14px 0 36px", fontFamily: "var(--font-sans)", fontWeight: 300,
            fontSize: "18px", lineHeight: 1.65, color: "var(--text-secondary)" }}>
            Every nomination requires a citation and one supporting record. Entries close 31 March.</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <Input label="Nominee" placeholder="Full name" hint="As it should appear in the citation" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <Select label="Category" options={["Athletics", "Sciences", "Public service", "Letters"]} />
              <Input label="Year of achievement" placeholder="2026" />
            </div>
            <Input label="Supporting record" placeholder="Link or reference" prefix={<span className="ap-numeral" style={{ fontSize: "13px" }}>№</span>} />
            <Input label="Your email" placeholder="name@domain" />
            <Checkbox label="I confirm the citation is accurate and the record is public."
              checked={confirm} onChange={(e) => setConfirm(e.target.checked)} />
            <div style={{ display: "flex", gap: "12px", marginTop: "6px" }}>
              <Button onClick={() => setOpen(true)}>Submit a nomination</Button>
              <Button variant="ghost">Save draft</Button>
            </div>
          </div>
        </div>

        <Card variant="quiet" padding="28px" style={{ position: "sticky", top: "110px" }}>
          <div className="ap-eyebrow">Selection criteria</div>
          <ul style={{ margin: "18px 0 0", padding: 0, listStyle: "none", display: "flex",
            flexDirection: "column", gap: "16px" }}>
            {["A verifiable record, publicly available.",
              "Achievement completed within the last ten years.",
              "One citation of no more than forty words.",
              "No self-nominations."].map((t, i) => (
              <li key={i} style={{ display: "flex", gap: "12px", fontFamily: "var(--font-sans)",
                fontSize: "15px", lineHeight: 1.55, color: "var(--text-secondary)" }}>
                <span className="ap-numeral" style={{ fontSize: "12px", color: "var(--gold-700)",
                  paddingTop: "3px" }}>{String(i + 1).padStart(2, "0")}</span>{t}
              </li>
            ))}
          </ul>
          <div style={{ height: "1px", background: "var(--line-hairline)", margin: "24px 0" }} />
          <div className="ap-caption">Questions · board@americanparagons.org</div>
        </Card>
      </div>

      <Dialog open={open} eyebrow="Nomination" title="Submit for review?" onClose={() => setOpen(false)}
        footer={<>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => { setOpen(false); onToast(); }}>Submit</Button>
        </>}>
        Once submitted, the citation is locked for the remainder of the review cycle.
      </Dialog>
    </main>
  );
}
