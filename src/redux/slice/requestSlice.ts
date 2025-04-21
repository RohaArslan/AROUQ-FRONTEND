import {createSlice} from '@reduxjs/toolkit';
import {BloodRequest} from '../../types/request';

export type BloodRequestType = {
  bloodRequest: BloodRequest[];
};

export const bloodRequestInitialState: BloodRequestType = {
  bloodRequest: [],
};

export const bloodRequestSlice = createSlice({
  name: 'bloodRequests',
  initialState: bloodRequestInitialState,
  reducers: {
    setBloodRequests: (state, action) => {
      state.bloodRequest = action.payload;
    },
    appendRequests: (state, action) => {
      state.bloodRequest = [action.payload, ...state.bloodRequest];
    },
  },
});

// Action creators are generated for each case reducer function
export const {setBloodRequests, appendRequests} = bloodRequestSlice.actions;

export default bloodRequestSlice.reducer;
