import {createSlice} from '@reduxjs/toolkit';
import {User} from '../../types/user';

export type UserState = {
  user: User;
};

export const userInitialState: UserState = {
  user: {
    id: '',
    name: '',
    email: '',
    password: '',
    dateOfBirth: '',
    phoneNumber: '',
    bloodDisease: [],
    bloodGroup: '',
  },
};

export const userSlice = createSlice({
  name: 'user',
  initialState: userInitialState,
  reducers: {
    setUserData: (state, action) => {
      state.user = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setUserData} = userSlice.actions;

export default userSlice.reducer;
