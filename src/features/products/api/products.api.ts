import { api } from "@/api/clientApi";
import type { TProductResponse, TProductsParams } from "../types/types";

export const productsApi = {
  products: async (params: TProductsParams): Promise<TProductResponse> => {
    return api.get<TProductResponse>(
      `/products?limit=${params.limit}&skip=${params.skip}`
    );
  },
  searchProducts: async (
    params: TProductsParams
  ): Promise<TProductResponse> => {
    return api.get<TProductResponse>(
      `/products/search?q=${params.search}&limit=${params.limit}&skip=${params.skip}`
    );
  },
};
