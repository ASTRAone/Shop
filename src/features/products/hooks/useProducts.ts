import { useQuery } from "@tanstack/react-query";
import { productsApi } from "../api/products.api";
import type { TProductsParams } from "../types/types";

export const useProducts = (params?: TProductsParams) => {
  const { limit = 10, skip = 0 } = params || {};

  const allProducts = useQuery({
    queryKey: ["products", { skip, limit }],
    queryFn: async () => {
      const response = await productsApi.products({
        limit,
        skip,
      });

      return {
        products: response.products,
        pagination: {
          skip,
          limit,
          total: response.total,
          totalPages: Math.ceil(response.total / limit),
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
