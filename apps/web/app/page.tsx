import { APP_NAME } from "@daily-outfits/core";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: 32, fontWeight: 700, margin: 0 }}>{APP_NAME}</h1>
      <p style={{ marginTop: 8, color: "#6B7280" }}>Milestone M0: project setup</p>
    </main>
  );
}
