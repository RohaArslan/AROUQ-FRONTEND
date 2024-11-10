import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

export interface ThemeState {
  isDarkMode: boolean;
}
const initialState: ThemeState = {
  isDarkMode: false,
};
export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },
  },
});
// Action creators are generated for each case reducer function
export const {toggleTheme} = themeSlice.actions;
export default themeSlice.reducer;
