import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { brandsAPI } from '../services/api';

export const fetchBrands = createAsyncThunk(
  'brands/fetchAll',
  async (params = {}) => {
    const response = await brandsAPI.getBrands(params);
    return response.data.data;
  }
);

const brandsSlice = createSlice({
  name: 'brands',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrands.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBrands.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default brandsSlice.reducer;
