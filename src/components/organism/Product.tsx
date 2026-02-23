import { Button } from "../atoms/button";
import { Price } from "../atoms/price";
import { Rate } from "../atoms/rate";

type ProductProps = {
  imgUrl: string;
  name: string;
  price: number;
  rating: number;
};

export const Product = ({ imgUrl, name, price, rating }: ProductProps) => {
  return (
    <div
      style={{
        backgroundColor: "var(--color-surface)",
        padding: "var(--spacing-md)",
        borderRadius: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-sm)",
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
      }}
    >
      <div
        style={{
          width: "100%",
          height: "200px",
          backgroundColor: "#fff",
          borderRadius: "0.5rem",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "var(--spacing-sm)",
        }}
      >
        <img
          src={imgUrl}
          alt={name}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: "600",
            color: "var(--color-text)",
            margin: "0 0 var(--spacing-xs) 0",
          }}
        >
          {name}
        </h3>
        <div style={{ marginBottom: "var(--spacing-md)", display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Price value={price} currency="€" />
          <Rate value={rating} />
        </div>
        <div style={{ marginTop: "auto" }}>
          <Button label="Add to Cart" />
        </div>
      </div>
    </div>
  );
};
