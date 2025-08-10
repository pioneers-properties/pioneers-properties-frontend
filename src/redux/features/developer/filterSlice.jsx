import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filteredDevelopers: [],
};

const filterSlice = createSlice({
  name: "filterReducerDeveloper",
  initialState,
  reducers: {
    FILTER_DEVELOPERS(state, action) {
      const { developers = [], search = "" } = action.payload; // Ensure developers is always an array and search is a string
      // Handle empty search by returning all developers
      if (!search.trim()) {
        state.filteredDevelopers = developers;
        return;
      }

      const tempDevelopers = developers.filter(
        (developer) =>
          (developer.developerName?.toLowerCase().includes(search.toLowerCase()) || "") ||
          (developer.description?.toLowerCase().includes(search.toLowerCase()) || "")
      );

      state.filteredDevelopers = tempDevelopers;
    },
  },
});

export const { FILTER_DEVELOPERS } = filterSlice.actions;

export const selectFilteredDevelopers = (state) => state.filterReducerDeveloper.filteredDevelopers;

export default filterSlice.reducer;
