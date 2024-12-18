import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

export interface AuthState {
  accessToken: string | null;
}
const initialState: AuthState = {
  accessToken: '',
};
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<AuthState>) => {
      state.accessToken = action.payload.accessToken;
    },
    deleteTokens: state => {
      state.accessToken = null;
    },
  },
});
// Action creators are generated for each case reducer function
export const {setTokens, deleteTokens} = authSlice.actions;
export default authSlice.reducer;
