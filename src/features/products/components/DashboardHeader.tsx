import { Button } from "@/components/ui/button";
import { CirclePlus, RefreshCcw } from "lucide-react";

type Props = {
  onOpenAddModal: () => void;
};

export const DashboardHeader = ({ onOpenAddModal }: Props) => {
  return (
    <div className="flex items-center justify-between">
      <h4 className="font-bold text-[22px]">Все позиции</h4>
      <div className="flex items-center gap-2">
        <Button className="bg-white text-[#515161] border border-[#ececeb] cursor-pointer h-10.5">
          <RefreshCcw />
        </Button>
        <Button
          className="cursor-pointer bg-[#242EDB] h-10.5 w-36.75"
          onClick={onOpenAddModal}
        >
          <CirclePlus />
          Добавить
        </Button>
      </div>
    </div>
  );
};
