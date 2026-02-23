import { Header } from "../components/organism/Header";
import { Product } from "../components/organism/Product";
import { useCart } from "../context/CartContext";
import { MOCK_PRODUCTS } from "../data/mockProducts";


export function HomePage() {
  const { addToCart } = useCart();

  return (
    <>
      <Header />
      <main>

        {/* Product Grid */}
        <section className="container">
          <h3>
            Featured Products
          </h3>
          <div>
            {MOCK_PRODUCTS.map((product) => (
              <Product
                key={product.id}
                id={product.id}
                imgUrl={product.imgUrl}
                name={product.name}
                price={product.price}
                rating={product.rating}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}