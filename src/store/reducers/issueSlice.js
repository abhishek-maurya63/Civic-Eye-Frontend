import { createSlice } from "@reduxjs/toolkit";

const issueSlice = createSlice({
  name: "issues",
  initialState: {
    issues: [],
    loading: false,
    error: null,
  },
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setIssues: (state, action) => {
      state.issues = action.payload;
      state.loading = false;
    },

    addIssue: (state, action) => {
      state.issues.unshift(action.payload);
    },

    updateIssue: (state, action) => {
      const updated = action.payload;
      state.issues = state.issues.map(issue =>
        issue._id === updated._id ? updated : issue
      );
    },

    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    clearIssues: (state) => {
      state.issues = [];
    },
  },
});

export const {
  setLoading,
  setIssues,
  addIssue,
  updateIssue,
  setError,
  clearIssues,
} = issueSlice.actions;

export default issueSlice.reducer;