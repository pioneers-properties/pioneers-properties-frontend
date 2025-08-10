import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filteredBlogs: [],
};

const filterSlice = createSlice({
  name: "filterReducerBlog",
  initialState,
  reducers: {
    FILTER_BLOGS(state, action) {
      const { blogs, search } = action.payload;

      // Ensure search term is defined and convert it to lower case
      const searchTerm = search ? search.toLowerCase() : '';

      const tempBlogs = blogs.filter((blog) => {
        // Check if blog properties are defined before calling toLowerCase
        const name = blog.name ? blog.name.toLowerCase() : '';
        const category = blog.category ? blog.category.toLowerCase() : '';
        const description = blog.description ? blog.description.toLowerCase() : '';

        return (
          name.includes(searchTerm) ||
          category.includes(searchTerm) ||
          description.includes(searchTerm)
        );
      });

      state.filteredBlogs = tempBlogs;
    },
  },
});

export const { FILTER_BLOGS } = filterSlice.actions;

export const selectFilteredBlogs = (state) => state.filterReducerBlog.filteredBlogs;

export default filterSlice.reducer;
