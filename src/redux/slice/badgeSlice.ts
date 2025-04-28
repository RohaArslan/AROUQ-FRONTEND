import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface BadgeCelebrationState {
  shownBadges: string[]; // IDs of badges already celebrated
}

const initialState: BadgeCelebrationState = {
  shownBadges: [],
};

const badgeCelebrationSlice = createSlice({
  name: 'badgeCelebration',
  initialState,
  reducers: {
    addShownBadge(state, action: PayloadAction<string>) {
      if (!state.shownBadges.includes(action.payload)) {
        state.shownBadges.push(action.payload);
      }
    },
    resetShownBadges(state) {
      state.shownBadges = [];
    },
  },
});

export const {addShownBadge, resetShownBadges} = badgeCelebrationSlice.actions;
export default badgeCelebrationSlice.reducer;
