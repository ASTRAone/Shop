import { useQuery } from "@tanstack/react-query";
import { productsApi } from "../api/products.api";
import type { TProductsParams } from "../types/types";

export const useSearchProducts = ({ search, skip, limit }: TProductsParams) => {
  const allProducts = useQuery({
    queryKey: ["products", { search, skip, limit }],
    queryFn: async () => {
      const response = await productsApi.searchProducts({
        search,
        skip,
        limit,
      });

      return {
        products: response.products,
        pagination: {
          skip: response.skip,
          limit: response.limit,
          total: response.total,
          totalPages: Math.ceil(response.total / response.limit),
        },
      };
    },
    placeholderData: (previousData) => previousData,
  });

  return {
    data: allProducts.data,
    isPending: allProducts.isPending,
    isFetching: allProducts.isFetching,
  };
};
