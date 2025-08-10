import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filteredUsers: [],
  filteredPendingUsers: [],
};

const filterSlice = createSlice({
  name: "filterReducerAuth",
  initialState,
  reducers: {
    FILTER_USERS(state, action) {
      const { users, search } = action.payload;
      // users may include both users and pendingUsers
      const tempUsers = (users || []).filter(
        (user) =>
          (user.name && user.name.toLowerCase().includes(search.toLowerCase())) ||
          (user.email && user.email.toLowerCase().includes(search.toLowerCase())) ||
          (user.role && user.role.toLowerCase().includes(search.toLowerCase()))
      );
      state.filteredUsers = tempUsers;
    },
    FILTER_PENDING_USERS(state, action) {
      const { pendingUsers, search } = action.payload;
      const tempPending = (pendingUsers || []).filter(
        (user) =>
          (user.name && user.name.toLowerCase().includes(search.toLowerCase())) ||
          (user.email && user.email.toLowerCase().includes(search.toLowerCase())) ||
          (user.role && user.role.toLowerCase().includes(search.toLowerCase()))
      );
      state.filteredPendingUsers = tempPending;
    },
  },
});

export const { FILTER_USERS, FILTER_PENDING_USERS } = filterSlice.actions;

export const selectUsers = (state) => state.filterReducerAuth.filteredUsers;
export const selectPendingUsers = (state) => state.filterReducerAuth.filteredPendingUsers;

export default filterSlice.reducer;
