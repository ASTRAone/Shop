import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";

type Props = {
  search: string;
  onSearch: (val: string) => void;
};

export const Header = ({ search, onSearch }: Props) => {
  return (
    <div className="p-7.5 rounded-[10px] bg-white flex items-center gap-112.5">
      <h3 className="font-bold text-[22px]">Товары</h3>
      <InputGroup className="max-w-260.75 bg-[#F3F3F3] h-12">
        <InputGroupInput
          placeholder="Найти"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <InputGroupAddon className="bg-[#F3F3F3]">
          <Search />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};
