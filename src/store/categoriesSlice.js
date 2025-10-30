import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { categoriesAPI } from '../services/api';

export const fetchCategories = createAsyncThunk(
  'categories/fetchAll',
  async () => {
    const response = await categoriesAPI.getAllCategories();
    return response.data.categories;
  }
);

export const fetchCategoryWithSub = createAsyncThunk(
  'categories/fetchWithSub',
  async (id) => {
    const response = await categoriesAPI.getCategoryWithSub(id);
    return response.data.data;
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    items: [],
    selectedCategory: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedCategory: (state) => {
      state.selectedCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchCategoryWithSub.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryWithSub.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCategory = action.payload;
      })
      .addCase(fetchCategoryWithSub.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearSelectedCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
