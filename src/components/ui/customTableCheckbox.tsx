import { cn } from "@/lib/utils";

type Props = {
  checked: boolean | string;
  className?: string;
  onCheckedChange: (checked: boolean) => void;
};

export const CustomCheckbox = ({
  checked,
  onCheckedChange,
  className,
}: Props) => {
  return (
    <div
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "h-5.5 w-5.5 rounded border cursor-pointer transition-colors",
        checked
          ? "bg-[#3C538E] border-[#b2b3b9]"
          : "border-gray-300 hover:border-blue-300",
        className
      )}
    />
  );
};
