import { createSlice } from '@reduxjs/toolkit';

const languageSlice = createSlice({
  name: 'language',
  initialState: {
    current: 'ar', // default to Arabic
  },
  reducers: {
    setLanguage: (state, action) => {
      state.current = action.payload;
    },
    toggleLanguage: (state) => {
      state.current = state.current === 'ar' ? 'en' : 'ar';
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
