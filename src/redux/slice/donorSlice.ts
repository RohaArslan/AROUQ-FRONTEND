import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface Donor {
  _id: string;
  name: string;
  bloodGroup: string;
  donations: number;
  reqId: string;
  createdBy: string;
  userId: string;
  status: string;
  health: string;
}

interface AcceptedRequest {
  userId: string;
  status: string;
}

interface DonorsState {
  pendingDonors: Donor[];
  acceptedRequestIds: AcceptedRequest[]; // Storing userId and status
}

const initialState: DonorsState = {
  pendingDonors: [],
  acceptedRequestIds: [], // Initialize with empty accepted requests
};

const donorsSlice = createSlice({
  name: 'donors',
  initialState,
  reducers: {
    addDonor(state, action: PayloadAction<Donor>) {
      const exists = state.pendingDonors.some(
        v =>
          v.userId === action.payload.userId &&
          v.reqId === action.payload.reqId,
      );
      if (!exists) {
        state.pendingDonors.push(action.payload);
      }
    },
    setDonor(state, action: PayloadAction<Donor[]>) {
      state.pendingDonors = action.payload;
    },
    setAcceptedRequests(state, action: PayloadAction<AcceptedRequest[]>) {
      state.acceptedRequestIds = action.payload;
    },
    removeDonor(
      state,
      action: PayloadAction<{userId: string; requestId: string}>,
    ) {
      const {userId, requestId} = action.payload;
      state.pendingDonors = state.pendingDonors.filter(
        donor => donor.userId !== userId || donor.reqId !== requestId,
      );
    },
    acceptRequest(
      state,
      action: PayloadAction<{userId: string; status: string}>,
    ) {
      const {userId, status} = action.payload;
      const exists = state.acceptedRequestIds.some(
        request => request.userId === userId,
      );
      if (!exists) {
        state.acceptedRequestIds.push({userId, status});
      } else {
        // If the user already exists, update their status
        const requestIndex = state.acceptedRequestIds.findIndex(
          request => request.userId === userId,
        );
        if (requestIndex !== -1) {
          state.acceptedRequestIds[requestIndex].status = status;
        }
      }
    },
    acceptDonor(
      state,
      action: PayloadAction<{userId: string; status: string}>,
    ) {
      const {userId, status} = action.payload;

      const donorIndex = state.pendingDonors.findIndex(
        request => request.userId === userId,
      );

      if (donorIndex !== -1) {
        // Only accept if the current status is 'pending'
        if (state.pendingDonors[donorIndex].status === 'pending') {
          state.pendingDonors[donorIndex].status = status;
        }
      } else {
        // If the donor isn't in the pendingDonors list, add them to acceptedRequestIds
        state.acceptedRequestIds.push({userId, status});
      }
    },
    setRequest(state, action: PayloadAction<AcceptedRequest[]>) {
      state.acceptedRequestIds = action.payload;
    },
    removeRequest(state, action: PayloadAction<string>) {
      const userId = action.payload;
      state.acceptedRequestIds = state.acceptedRequestIds.filter(
        request => request.userId !== userId,
      );
    },
    clearAcceptedRequests(state) {
      state.acceptedRequestIds = [];
    },
    clearDonor(state) {
      state.pendingDonors = [];
    },
    deleteAllOtherDonors(state, action: PayloadAction<string>) {
      const userId = action.payload;

      state.pendingDonors = state.pendingDonors.filter(donor => {
        return donor.userId === userId || donor.status !== 'rejected';
      });
    },
    deleteAllOtherRequest(state, action: PayloadAction<string>) {
      const userId = action.payload;
      state.acceptedRequestIds = state.acceptedRequestIds.filter(
        donor => donor.userId === userId || donor.status !== 'rejected',
      );
    },
  },
});

export const {
  addDonor,
  setDonor,
  setAcceptedRequests,
  removeDonor,
  acceptRequest,
  setRequest,
  removeRequest,
  clearAcceptedRequests,
  acceptDonor,
  deleteAllOtherDonors,
  deleteAllOtherRequest,
  clearDonor,
} = donorsSlice.actions;

export default donorsSlice.reducer;
