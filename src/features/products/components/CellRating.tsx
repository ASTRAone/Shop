const MIN_RATING = 3;

export const CellRating = ({ rating }: { rating: number }) => {
  const ceilRating = Math.ceil(rating);
  return (
    <p>
      <span
        className={`${
          ceilRating <= MIN_RATING ? "text-[#F11010]" : "text-[#000000]"
        }`}
      >
        {rating}
      </span>
      /5
    </p>
  );
};
