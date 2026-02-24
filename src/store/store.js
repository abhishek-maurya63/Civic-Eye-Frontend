import { configureStore } from "@reduxjs/toolkit";
import issueReducer from "./reducers/issueSlice";
import authReducer from "./reducers/authSlice";

export const store = configureStore({
  reducer: {
    issues: issueReducer,
    auth: authReducer,
  },
});
