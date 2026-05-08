export const BASE_URL = 'https://dummyjson.com';

export const ENDPOINTS = {
  products: {
    list: `${BASE_URL}/products`,
    detail: (id) => `${BASE_URL}/products/${id}`,
    search: (query) => `${BASE_URL}/products/search?q=${query}`,
  },
};
