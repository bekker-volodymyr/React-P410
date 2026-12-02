import { configureStore } from "@reduxjs/toolkit";

import { coursesReducer } from "@/entities/course";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
  },
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
