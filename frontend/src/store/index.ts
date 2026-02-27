import { configureStore } from "@reduxjs/toolkit";
import duckHuntReducer from "./slices/duckHuntSlice";

export const store = configureStore({
  reducer: {
    duckHunt: duckHuntReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
