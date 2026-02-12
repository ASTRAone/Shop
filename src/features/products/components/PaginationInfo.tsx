type Props = {
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  className?: string;
};

export function PaginationInfo({
  totalItems,
  currentPage,
  itemsPerPage,
  className,
}: Props) {
  const startItem = Math.min((currentPage - 1) * itemsPerPage + 1, totalItems);
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className={className}>
      <span className="text-sm text-gray-600">
        Показано{" "}
        <span className="font-semibold">
          {startItem}-{endItem}
        </span>{" "}
        из <span className="font-semibold">{totalItems.toLocaleString()}</span>
      </span>
    </div>
  );
}
