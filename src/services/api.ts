import axios from 'axios';
import { Product, Category } from '../types';

const BASE_URL = 'https://api.escuelajs.co/api/v1';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const fetchProducts = async (
  categoryId?: number | null,
  sortBy?: string | null
): Promise<Product[]> => {
  let url = '/products?limit=100&offset=0';
  if (categoryId) {
    url = `/categories/${categoryId}/products?limit=100&offset=0`;
  }
  const response = await api.get<Product[]>(url);
  let products = response.data.filter(
    (p) => p.images && p.images.length > 0 && p.title && p.price > 0
  );

  if (sortBy === 'price_asc') {
    products = products.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    products = products.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name_asc') {
    products = products.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'name_desc') {
    products = products.sort((a, b) => b.title.localeCompare(a.title));
  }

  return products;
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>('/categories');
  return response.data;
};
