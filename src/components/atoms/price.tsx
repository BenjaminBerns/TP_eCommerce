type PriceProps = {
  value: number;
  currency?: string;
};

export const Price = ({ value, currency = "€" }: PriceProps) => {
  return (
    <span
      style={{
        fontSize: "1.25rem",
        fontWeight: "700",
        color: "var(--color-primary)",
      }}
    >
      {value.toFixed(2)} {currency}
    </span>
  );
};
