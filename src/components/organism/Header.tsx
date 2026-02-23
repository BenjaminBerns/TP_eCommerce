import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate("/cart");
  };

  return (
    <header>
      <div className="container flex items-center justify-between">
        <div>
          <h1>
            Site e-commerce
          </h1>
        </div>
        <div>
           {/* Placeholder for cart/user actions */}
           <button onClick={handleCartClick}>
             Cart ({getTotalItems()})
           </button>
        </div>
      </div>
    </header>
  );
};
