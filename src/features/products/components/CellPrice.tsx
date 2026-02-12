import { formatPrice } from "@/utils/helpers";

export const CellPrice = ({ price }: { price: number }) => {
  const { formattedInteger, decimal } = formatPrice(price);
  return (
    <p className="text-[16px]">
      {formattedInteger} <span className="text-[#999999]">, {decimal}</span>
    </p>
  );
};
