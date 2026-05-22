import { configureStore } from '@reduxjs/toolkit';

// Placeholder for auth reducer
const authReducer = (state = { user: null }, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
