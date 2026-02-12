export const formatPrice = (price: number) => {
  const fixed = price.toFixed(2);
  const [integer, decimal] = fixed.split(".");
  const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return {
    formattedInteger,
    decimal,
  };
};

export const getPageNumbers = (
  maxVisiblePages: number,
  currentPage: number,
  totalPages: number
) => {
  const half = Math.floor(maxVisiblePages / 2);

  const startPage = Math.max(
    1,
    Math.min(currentPage - half, totalPages - maxVisiblePages + 1)
  );

  return Array.from(
    { length: Math.min(maxVisiblePages, totalPages) },
    (_, i) => startPage + i
  ).filter((page) => page <= totalPages);
};
