import { cn } from "@/lib/utils";
import { getPageNumbers } from "@/utils/helpers";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "./ui/pagination";

type Props = {
  currentPage: number;
  totalPages: number;
  maxVisiblePages?: number;
  className?: string;
  onPageChange: (page: number) => void;
};

export const PaginationTable = ({
  currentPage,
  totalPages,
  maxVisiblePages = 5,
  className,
  onPageChange,
}: Props) => {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(maxVisiblePages, currentPage, totalPages);

  return (
    <div className={cn(className)}>
      <Pagination>
        <PaginationContent className="flex items-center gap-2">
          <PaginationItem>
            <Button
              variant="ghost"
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              className={cn(
                "size-9 p-0 cursor-pointer text-[#b2b3b9]",
                currentPage === 1 && "pointer-events-none opacity-50"
              )}
            >
              <ChevronLeftIcon className="size-5" />
            </Button>
          </PaginationItem>

          {pageNumbers.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                isActive={currentPage === page}
                onClick={() => onPageChange(page)}
                className={cn(
                  "size-9 p-0 cursor-pointer",
                  currentPage === page &&
                    "bg-blue-500 text-white border-blue-500 hover:bg-blue-600 hover:text-white"
                )}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem>
            <Button
              variant="ghost"
              onClick={() =>
                onPageChange(Math.min(totalPages, currentPage + 1))
              }
              className={cn(
                "size-9 p-0 cursor-pointer text-[#b2b3b9]",
                currentPage === totalPages && "pointer-events-none opacity-50"
              )}
            >
              <ChevronRightIcon className="size-5" />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
