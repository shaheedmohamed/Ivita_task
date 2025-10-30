import axios from 'axios';

const API_BASE_URL = 'https://api.ivitasa.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const categoriesAPI = {
  getAllCategories: () => api.get('/categories'),
  getCategoryWithSub: (id) => api.get(`/categories/id/${id}`),
};

export const productsAPI = {
  getProductDetails: (id) => api.get(`/products/id/${id}`),
  getProductsByCategory: (categoryId, params = {}) => 
    api.get(`/products/getbycat/${categoryId}`, { params }),
  searchProducts: (name, params = {}) => 
    api.get('/products/getbyname', { params: { name, ...params } }),
};

export const brandsAPI = {
  getBrands: (params = {}) => api.get('/brands/get', { params }),
};

export default api;
