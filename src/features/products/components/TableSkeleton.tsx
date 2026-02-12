import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Props = {
  rows?: number;
  columns?: number;
};

export const TableSkeleton = ({ rows = 5, columns = 7 }: Props) => {
  return (
    <div className="overflow-hidden rounded-md border-b">
      <Table>
        <TableHeader>
          <TableRow>
            {Array.from({ length: columns }).map((_, i) => (
              <TableHead key={i} className="text-[#b2b3b9] font-bold">
                <Skeleton className="h-4 w-24 bg-gray-200" />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <TableRow key={rowIndex}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <TableCell key={colIndex}>
                  {colIndex === 0 ? (
                    <Skeleton className="h-4 w-4 bg-gray-200" />
                  ) : colIndex === 1 ? (
                    <div className="flex items-center space-x-3">
                      <Skeleton className="h-10 w-10 rounded bg-gray-200" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32 bg-gray-200" />
                        <Skeleton className="h-3 w-20 bg-gray-200" />
                      </div>
                    </div>
                  ) : colIndex === columns - 1 ? (
                    <div className="flex space-x-2">
                      <Skeleton className="h-8 w-8 rounded bg-gray-200" />
                      <Skeleton className="h-8 w-8 rounded bg-gray-200" />
                    </div>
                  ) : (
                    <Skeleton className="h-4 w-20 bg-gray-200" />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
