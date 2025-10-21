/**
 * Redux Store Configuration
 * Central state management with Redux Toolkit
 */

import { configureStore } from '@reduxjs/toolkit';

import { api } from '@/lib/api';
import authReducer from '@/features/auth/slice';

/**
 * Configure Redux store
 */
export const store = configureStore({
  reducer: {
    // Add RTK Query reducer
    [api.reducerPath]: api.reducer,
    // Add feature reducers
    auth: authReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serialization checks
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(api.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

// Infer types from store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
