import { Button } from "@/components/ui/button";
import { CircleEllipsis, Plus } from "lucide-react";

export const CellActions = () => {
  return (
    <div className="flex items-center gap-8">
      <Button className="cursor-pointer w-13 h-6.75 rounded-[23px] text-white bg-[#242EDB]">
        <Plus />
      </Button>
      <Button variant="ghost" className="cursor-pointer text-[#b2b3b9]">
        <CircleEllipsis className="w-8 h-8" />
      </Button>
    </div>
  );
};
