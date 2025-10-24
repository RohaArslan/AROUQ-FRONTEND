import {createSlice} from '@reduxjs/toolkit';
import {BloodRequest} from '../../types/request';

export type BloodRequestType = {
  selectedBloodRequest: BloodRequest;
};

export const bloodRequestInitialState: BloodRequestType = {
  selectedBloodRequest: {
    amount: 0,
    bloodGroup: 'A+',
    hospitalName: 'City hospital',
    dateTime: '',
    createdAt: '',
    reason: '',
    forSomeoneElse: false,
    _id: '',
    coordinates: {
      lat: 0,
      lng: 0,
    },
    name: '',
    status: '',
    createdBy: {
      name: '',
      phoneNumber: '',
      _id: '',
    },
    acceptedBy: {
      name: '',
      phoneNumber: '',
      _id: '',
      bloodGroup: '',
    },
    requestStatus: '',
  },
};

export const selectedBloodRequestSlice = createSlice({
  name: 'bloodRequests',
  initialState: bloodRequestInitialState,
  reducers: {
    setSelectedBloodRequest: (state, action) => {
      state.selectedBloodRequest = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setSelectedBloodRequest} = selectedBloodRequestSlice.actions;

export default selectedBloodRequestSlice.reducer;
