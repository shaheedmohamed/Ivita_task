import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsAPI } from '../services/api';

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchByCategory',
  async ({ categoryId, params }) => {
    const response = await productsAPI.getProductsByCategory(categoryId, params);
    return response.data.products;
  }
);

export const fetchProductDetails = createAsyncThunk(
  'products/fetchDetails',
  async (id) => {
    const response = await productsAPI.getProductDetails(id);
    return response.data.data;
  }
);

export const searchProducts = createAsyncThunk(
  'products/search',
  async ({ name, params }) => {
    const response = await productsAPI.searchProducts(name, params);
    return response.data.products;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selectedProduct: null,
    searchResults: [],
    loading: false,
    error: null,
    filters: {
      brandId: null,
      priceFrom: 0,
      priceTo: null,
      inStock: null,
      inSale: null,
    },
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        brandId: null,
        priceFrom: 0,
        priceTo: null,
        inStock: null,
        inSale: null,
      };
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(searchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setFilters, clearFilters, clearSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;
