import {combineReducers, configureStore} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer} from 'redux-persist';
import persistStore from 'redux-persist/es/persistStore';
import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import themeSlice from './slice/themeSlice';
import authSlice from './slice/authSlice';
import userSlice from './slice/userSlice';
import chatSlice from './slice/chatSlice';
import bloodRequestSlice from './slice/requestSlice';
import selectedBloodRequestSlice from './slice/selectedRequestSlice';
import donorsSlice from './slice/donorSlice';
import badgeCelebrationSlice from './slice/badgeSlice';
import notificationSlice from './slice/notificationSlice';

// Combine reducers
const reducers = combineReducers({
  theme: themeSlice,
  auth: authSlice,
  user: userSlice,
  chat: chatSlice,
  bloodRequests: bloodRequestSlice,
  selectedBloodRequest: selectedBloodRequestSlice,
  donors: donorsSlice,
  badgeCelebration: badgeCelebrationSlice,
  notifications: notificationSlice,
});

// Configuration for redux-persist
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: [
    'theme',
    'auth',
    'user',
    'chat',
    'bloodRequests',
    'selectedBloodRequest',
    'donors',
    'badgeCelebration',
    'notifications',
  ],
};

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, reducers);

// Create the Redux store
const store = configureStore({
  reducer: persistedReducer, // Use the persisted reducer here
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({serializableCheck: false}),
});

// Create the persistor
const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export {persistor, store};
