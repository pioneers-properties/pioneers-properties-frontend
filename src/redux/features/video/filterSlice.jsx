import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filteredVideos: [],
};

const filterSlice = createSlice({
  name: "filterReducerVideo",
  initialState,
  reducers: {
    FILTER_VIDEOS(state, action) {
      const { videos, search } = action.payload;
      const tempVideos = videos.filter(
        (video) =>
          video.name.toLowerCase().includes(search.toLowerCase()) ||
          video.category.toLowerCase().includes(search.toLowerCase())
       );

      state.filteredVideos = tempVideos;
    },
  },
});

export const { FILTER_VIDEOS } = filterSlice.actions;

export const selectFilteredVideos = (state) => state.filterReducerVideo.filteredVideos;

export default filterSlice.reducer;
