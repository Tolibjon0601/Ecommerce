import { Category, Product, ProductListResponse } from '../types/product';
import { formatCategoryName } from '../lib/format';

const API_BASE_URL = 'https://dummyjson.com';

interface ProductQuery {
  limit?: number;
  skip?: number;
  category?: string;
  search?: string;
}

type RawCategory = string | { slug?: string; name?: string; url?: string };

const apiFetch = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
};

const normalizeCategory = (value: RawCategory): Category => {
  if (typeof value === 'string') {
    return {
      slug: value,
      name: formatCategoryName(value),
      url: `/products?category=${value}`,
    };
  }

  const slug = value.slug ?? value.url?.split('/').pop() ?? value.name?.toLowerCase().replace(/\s+/g, '-') ?? '';

  return {
    slug,
    name: value.name ?? formatCategoryName(slug),
    url: value.url,
  };
};

export const fetchCategories = async (): Promise<Category[]> => {
  const categories = await apiFetch<RawCategory[]>('/products/categories');
  return categories.map(normalizeCategory);
};

export const fetchProducts = async ({
  limit = 12,
  skip = 0,
  category,
  search,
}: ProductQuery = {}): Promise<ProductListResponse> => {
  const trimmedSearch = search?.trim();

  if (trimmedSearch && category && category !== 'all') {
    const categoryResults = await apiFetch<ProductListResponse>(
      `/products/category/${encodeURIComponent(category)}?limit=100`,
    );

    const filteredProducts = categoryResults.products.filter((product) =>
      product.title.toLowerCase().includes(trimmedSearch.toLowerCase()),
    );

    return {
      products: filteredProducts.slice(skip, skip + limit),
      total: filteredProducts.length,
      skip,
      limit,
    };
  }

  if (trimmedSearch) {
    return apiFetch<ProductListResponse>(
      `/products/search?q=${encodeURIComponent(trimmedSearch)}&limit=${limit}&skip=${skip}`,
    );
  }

  if (category && category !== 'all') {
    return apiFetch<ProductListResponse>(
      `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`,
    );
  }

  return apiFetch<ProductListResponse>(`/products?limit=${limit}&skip=${skip}`);
};

export const fetchProductById = (productId: number) => apiFetch<Product>(`/products/${productId}`);

export const fetchProductsByCategory = async (category: string, limit = 8) => {
  const response = await apiFetch<ProductListResponse>(
    `/products/category/${encodeURIComponent(category)}?limit=${limit}`,
  );

  return response.products;
};
