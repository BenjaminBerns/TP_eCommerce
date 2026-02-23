export const Header = () => {
  return (
    <header
      style={{
        backgroundColor: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--color-border)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        padding: "var(--spacing-md) 0",
      }}
    >
      <div className="container flex items-center justify-between">
        <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-sm)" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--color-primary)" }}>
            ShopVerse
          </h1>
        </div>
        <nav>
          <ul style={{ display: "flex", gap: "var(--spacing-xl)", listStyle: "none" }}>
            <li><a href="#" style={{ fontWeight: 500 }}>Home</a></li>
            <li><a href="#" style={{ fontWeight: 500, color: "var(--color-text-muted)" }}>Products</a></li>
            <li><a href="#" style={{ fontWeight: 500, color: "var(--color-text-muted)" }}>About</a></li>
          </ul>
        </nav>
        <div>
           {/* Placeholder for cart/user actions */}
           <button style={{ backgroundColor: 'transparent', color: 'var(--color-primary)' }}>Cart (0)</button>
        </div>
      </div>
    </header>
  );
};
