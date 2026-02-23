type RateProps = {
  value: number;
  max?: number;
};

export const Rate = ({ value, max = 5 }: RateProps) => {
  return (
    <div>
      {[...Array(max)].map((_, i) => (
        <span key={i}>
          {i < Math.round(value) ? "★" : "☆"}
        </span>
      ))}
      <span>
        ({value})
      </span>
    </div>
  );
};
