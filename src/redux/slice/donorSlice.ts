import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface Donor {
  _id: string;
  name: string;
  bloodGroup: string;
  donations: number;
  requestId: string;
  createdBy: string;
  userId: string;
}

interface DonorsState {
  pendingDonors: Donor[];
  acceptedRequestIds: string[];
}

const initialState: DonorsState = {
  pendingDonors: [],
  acceptedRequestIds: [],
};

const donorsSlice = createSlice({
  name: 'donors',
  initialState,
  reducers: {
    addDonor(state, action: PayloadAction<Donor>) {
      const exists = state.pendingDonors.some(
        v =>
          v.userId === action.payload._id &&
          v.requestId === action.payload.requestId, // check by both _id and requestId
      );
      if (!exists) {
        state.pendingDonors.push(action.payload);
      }
    },
    setDonor(state, action: PayloadAction<Donor[]>) {
      state.pendingDonors = action.payload;
    },
    clearDonors(state) {
      state.pendingDonors = [];
    },
    removeDonors(
      state,
      action: PayloadAction<{userId: string; requestId: string}>,
    ) {
      const {userId, requestId} = action.payload;
      state.pendingDonors = state.pendingDonors.filter(
        v => !(v.userId === userId && v.requestId === requestId),
      );
    },
    acceptRequest(state, action: PayloadAction<string>) {
      const userId = action.payload;
      if (!state.acceptedRequestIds.includes(userId)) {
        state.acceptedRequestIds.push(userId);
      }
    },
    removeRequest(state, action: PayloadAction<string>) {
      const userId = action.payload;
      state.acceptedRequestIds = state.acceptedRequestIds.filter(
        id => id !== userId,
      );
    },
    clearAcceptedRequests(state) {
      state.acceptedRequestIds = [];
    },
  },
});

export const {
  addDonor,
  clearDonors,
  removeDonors,
  acceptRequest,
  clearAcceptedRequests,
  removeRequest,
  setDonor,
} = donorsSlice.actions;

export default donorsSlice.reducer;
