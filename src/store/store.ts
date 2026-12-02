import { configureStore } from "@reduxjs/toolkit";
import coursesReducer from "./slices/coursesSlice";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
  },
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
