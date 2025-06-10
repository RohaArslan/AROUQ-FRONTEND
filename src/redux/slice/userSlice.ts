import {createSlice} from '@reduxjs/toolkit';
import {User} from '../../types/user';

export type UserState = {
  user: User;
};

export const userInitialState: UserState = {
  user: {
    _id: '',
    name: '',
    email: '',
    dateOfBirth: '',
    phoneNumber: '',
    bloodDisease: [],
    bloodGroup: '',
    eligible: false,
    lastDonationDate: null,
    donations: 0,
    verified: false,
    height: 0,
    weight: 0,
    bmi: 0,
    bloodReports: [''],
    health: 'normal',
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
