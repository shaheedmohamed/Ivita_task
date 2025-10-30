import { configureStore } from '@reduxjs/toolkit';
import categoriesReducer from './categoriesSlice';
import productsReducer from './productsSlice';
import brandsReducer from './brandsSlice';
import languageReducer from './languageSlice';

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    products: productsReducer,
    brands: brandsReducer,
    language: languageReducer,
  },
});

export default store;
