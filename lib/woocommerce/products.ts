import { api } from "./api";
import { Product, Category, ProductFiltersParam } from "./types";

export const products = {
  list: (filters?: ProductFiltersParam) => {
    const params: Record<string, string | number | boolean> = {};

    // Direct mapping - API accepts these as-is
    if (filters?.page) params.page = filters.page;
    if (filters?.per_page) params.per_page = filters.per_page;
    if (filters?.category) params.category = filters.category;
    if (filters?.category_operator)
      params.category_operator = filters.category_operator;
    if (filters?.tag) params.tag = filters.tag;
    if (filters?.tag_operator) params.tag_operator = filters.tag_operator;
    if (filters?.search) params.search = filters.search;
    if (filters?.min_price) params.min_price = filters.min_price;
    if (filters?.max_price) params.max_price = filters.max_price;
    if (filters?.orderby) params.orderby = filters.orderby;
    if (filters?.order) params.order = filters.order;
    if (filters?.on_sale !== undefined) params.on_sale = filters.on_sale;
    if (filters?.featured !== undefined) params.featured = filters.featured;
    if (filters?.stock_status)
      params.stock_status = filters.stock_status.join(",");
    if (filters?.attributes)
      params.attributes = JSON.stringify(filters.attributes);

    const query = new URLSearchParams(params as any).toString();
    return api.get<Product[]>(`/products${query ? `?${query}` : ""}`);
  },

  getById: (id: number) => api.get<Product>(`/products/${id}`),
  getBySlug: (slug: string) => api.get<Product[]>(`/products?slug=${slug}`),

  categories: (params?: { per_page?: number; parent?: number }) => {
    const query = new URLSearchParams(params as any).toString();
    return api.get<Category[]>(
      `/products/categories${query ? `?${query}` : ""}`,
    );
  },

  attributes: () => {
    return api.get<any[]>("/products/attributes");
  },

  attributeTerms: (attributeId: number) => {
    return api.get<any[]>(
      `/products/attributes/${attributeId}/terms?per_page=100`,
    );
  },

  search: (term: string) =>
    api.get<Product[]>(`/products?search=${encodeURIComponent(term)}`),
};
