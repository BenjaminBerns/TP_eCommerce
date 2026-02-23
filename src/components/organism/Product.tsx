import { Button } from "../atoms/button";
import { Price } from "../atoms/price";
import { Rate } from "../atoms/rate";
import type { CartItem } from "../../context/CartContext";

type ProductProps = {
  id: number;
  imgUrl: string;
  name: string;
  price: number;
  rating: number;
  onAddToCart: (item: Omit<CartItem, "quantity">) => void;
};

export const Product = ({ id, imgUrl, name, price, rating, onAddToCart }: ProductProps) => {
  const handleAddToCart = () => {
    onAddToCart({
      id,
      name,
      price,
      imgUrl,
      rating,
    });
  };

  return (
    <div>
      <div>
        <img src={imgUrl} alt={name} />
      </div>
      <div>
        <h3>{name}</h3>
        <div>
          <Price value={price} currency="€" />
          <Rate value={rating} />
        </div>
        <div>
          <Button label="Add to Cart" onClick={handleAddToCart}/>
        </div>
      </div>
    </div>
  );
};
