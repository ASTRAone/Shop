import { DataTable } from "@/components/data-table";
import { PaginationTable } from "@/components/pagination-table";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useProducts } from "../hooks/useProducts";
import { useSearchProducts } from "../hooks/useSearchProduct";
import { AddDashboardModal } from "./AddDashboardModal";
import { DashboardHeader } from "./DashboardHeader";
import { Header } from "./Header";
import { PaginationInfo } from "./PaginationInfo";
import { TableSkeleton } from "./TableSkeleton";
import { columns } from "./columns";

const INITIAL_PAGE = 1;
const DEFAULT_IMIT = 5;
const DEBOUNCE_TIMER = 600;

export const Dashboard = () => {
  const [page, setPage] = useState(INITIAL_PAGE);
  const [search, setSearch] = useState("");
  const [debounseSearch] = useDebounce(search, DEBOUNCE_TIMER);
  const [openAddModal, setOpenAddModal] = useState(false);

  const skip = (page - 1) * DEFAULT_IMIT;

  const { data, isPending } = useProducts({
    limit: DEFAULT_IMIT,
    skip,
  });

  const { data: searchData, isPending: isPendingSearchData } =
    useSearchProducts({ search: debounseSearch, limit: DEFAULT_IMIT, skip });

  const onSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(INITIAL_PAGE);
  }, []);

  const onOpenAddModal = () => {
    setOpenAddModal(true);
  };

  useEffect(() => {
    if (!search.length) {
      setPage(INITIAL_PAGE);
    }
  }, [search]);

  const productData = search ? searchData : data;

  return (
    <>
      <div className="pt-5 flex flex-col gap-7.5">
        <Header search={search} onSearch={onSearch} />
        <div className="bg-white p-7.5 rounded-t-[10px] flex flex-col gap-10">
          <DashboardHeader onOpenAddModal={onOpenAddModal} />
          {isPending ?? isPendingSearchData ? (
            <TableSkeleton />
          ) : (
            <DataTable columns={columns} data={productData?.products ?? []} />
          )}
          <div className="flex items-center justify-between w-full">
            <PaginationInfo
              totalItems={
                search
                  ? searchData?.pagination.totalPages ?? 0
                  : data?.pagination.totalPages ?? 0
              }
              currentPage={page}
              itemsPerPage={DEFAULT_IMIT}
            />
            <PaginationTable
              currentPage={page}
              totalPages={
                search
                  ? searchData?.pagination.totalPages ?? 0
                  : data?.pagination.totalPages ?? 0
              }
              onPageChange={setPage}
            />
          </div>
        </div>
      </div>

      <AddDashboardModal
        open={openAddModal}
        setOpenAddModal={setOpenAddModal}
      />
    </>
  );
};
