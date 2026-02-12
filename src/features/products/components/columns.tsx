import { Button } from "@/components/ui/button";
import { CustomCheckbox } from "@/components/ui/customTableCheckbox";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { TProduct } from "../types/types";
import { CellActions } from "./CellActions";
import { CellName } from "./CellName";
import { CellPrice } from "./CellPrice";
import { CellRating } from "./CellRating";

export const columns: ColumnDef<TProduct>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <CustomCheckbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <CustomCheckbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: () => <p>Наименование</p>,
    cell: ({ row }) => (
      <CellName
        title={row.original.title}
        category={row.original.category}
        src={row.original.thumbnail}
      />
    ),
  },
  {
    accessorKey: "vendor",
    header: () => <p>Вендор</p>,
    cell: ({ row }) => (
      <p className="text-[16px] font-bold">{row.original.brand}</p>
    ),
  },
  {
    accessorKey: "sku",
    header: () => <p>Артикул</p>,
    cell: ({ row }) => <p className="uppercase">{row.original.sku}</p>,
  },
  {
    accessorKey: "rating",
    header: ({ column }) => {
      const isSorted = column.getIsSorted();

      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="font-medium"
        >
          Оценка
          {isSorted === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : isSorted === "desc" ? (
            <ArrowDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => <CellRating rating={row.original.rating} />,
  },
  {
    accessorKey: "price",
    header: () => <p>Цена</p>,
    cell: ({ row }) => <CellPrice price={row.original.price} />,
  },
  {
    id: "actions",
    enableHiding: false,
    cell: () => {
      return <CellActions />;
    },
  },
];
