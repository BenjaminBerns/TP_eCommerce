type RateProps = {
  value: number;
  max?: number;
};

export const Rate = ({ value, max = 5 }: RateProps) => {
  return (
    <div style={{ display: "flex", gap: "2px", color: "var(--color-secondary)" }}>
      {[...Array(max)].map((_, i) => (
        <span key={i} style={{ fontSize: "1rem" }}>
          {i < Math.round(value) ? "★" : "☆"}
        </span>
      ))}
      <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginLeft: "4px", alignSelf: 'center' }}>
        ({value})
      </span>
    </div>
  );
};
