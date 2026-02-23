type PriceProps = {
  value: number;
  currency?: string;
};

export const Price = ({ value, currency = "€" }: PriceProps) => {
  return (
    <span>
      {value.toFixed(2)} {currency}
    </span>
  );
};
