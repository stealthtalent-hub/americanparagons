import React from "react";

export function App() {
  const [route, setRoute] = React.useState("home");
  const [toast, setToast] = React.useState(false);
  React.useEffect(() => { window.scrollTo(0, 0); }, [route]);
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div>
      <Nav route={route} onRoute={setRoute} />
      {route === "home" && <HomeScreen onRoute={setRoute} />}
      {route === "class" && <ClassScreen />}
      {route === "nominate" && <NominateScreen onToast={() => setToast(true)} />}
      <Footer />
      {toast && (
        <div style={{ position: "fixed", right: "24px", bottom: "24px", zIndex: 90 }}>
          <Toast tone="gold" title="Nomination received"
            description="Entry 0412 opens for review Monday." onDismiss={() => setToast(false)} />
        </div>
      )}
    </div>
  );
}
