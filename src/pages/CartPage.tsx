import { Header } from "../components/organism/Header";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <main>
        <div className="container">
          <h1>Your Cart</h1>

          {cart.length === 0 ? (
            <div>
              <p>Your cart is empty</p>
              <button onClick={() => navigate("/")}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <div>
              <div>
                {cart.map((item) => (
                  <div key={item.id}>
                    <img src={item.imgUrl} alt={item.name} />
                    <div>
                      <h3>{item.name}</h3>
                      <p>€{item.price.toFixed(2)}</p>
                      <div>
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          +
                        </button>
                        <button onClick={() => removeFromCart(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                    <div>
                      <p>€{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div>
                <h2>Order Summary</h2>
                <div>
                  <div>
                    <span>Subtotal</span>
                    <span>€{getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div>
                    <span>Shipping</span>
                    <span>€0.00</span>
                  </div>
                  <div>
                    <span>Total</span>
                    <span>€{getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => navigate("/confirmation")}>Checkout</button>
                <button onClick={() => navigate("/")}>Continue Shopping</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
