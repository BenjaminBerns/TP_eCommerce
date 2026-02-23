import { Header } from "../components/organism/Header";
import { Product } from "../components/organism/Product";
import { MOCK_PRODUCTS } from "../data/mockProducts";



export function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section
          style={{
            padding: "var(--spacing-xl) 0",
            backgroundColor: "var(--color-surface)",
            marginBottom: "var(--spacing-xl)",
            textAlign: "center",
          }}
        >
          <div className="container">
            <h2
              style={{
                fontSize: "3rem",
                fontWeight: "800",
                backgroundImage: "linear-gradient(to right, #60a5fa, #fce084ff)",
                WebkitBackgroundClip: "text",
                color: "transparent",
                marginBottom: "var(--spacing-md)",
              }}
            >
              Summer Collection 2026
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "1.2rem",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              Discover the latest trends in fashion and technology. Premium quality products for a premium lifestyle.
            </p>
          </div>
        </section>

        {/* Product Grid */}
        <section className="container" style={{ paddingBottom: "var(--spacing-xl)" }}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: "600",
              marginBottom: "var(--spacing-lg)",
              borderBottom: "1px solid var(--color-border)",
              paddingBottom: "var(--spacing-sm)",
            }}
          >
            Featured Products
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "var(--spacing-lg)",
            }}
          >
            {MOCK_PRODUCTS.map((product) => (
              <Product
                key={product.id}
                imgUrl={product.imgUrl}
                name={product.name}
                price={product.price}
                rating={product.rating}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}