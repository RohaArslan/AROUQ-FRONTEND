import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Notification} from '../../types/notification';

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
}

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications(state, action: PayloadAction<Notification[]>) {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter(n => !n.read).length;
    },
    addNotification(state, action: PayloadAction<Notification>) {
      state.notifications.unshift(action.payload);
      state.unreadCount += 1;
    },
    markAllAsRead(state) {
      state.notifications = state.notifications.map(n => ({...n, read: true}));
      state.unreadCount = 0;
    },
  },
});

export const {setNotifications, addNotification, markAllAsRead} =
  notificationSlice.actions;
export default notificationSlice.reducer;
