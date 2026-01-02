export default function Header() {
  return (
    <header>
      <div className="brand">
        <div className="logo">WN</div>
        <div style={{ color: "var(--muted)", fontWeight: 600 }}>
          Weather Now
        </div>
      </div>

      <h1>How's the sky looking today?</h1>

      <div style={{ width: 70, textAlign: "right", color: "var(--muted)" }}>
        Units ▾
      </div>
    </header>
  );
}
