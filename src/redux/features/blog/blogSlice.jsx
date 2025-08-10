import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import blogService from "./blogService";
import { toast } from "react-toastify";

const initialState = {
  blog: null,
  blogs: [],
  relatedBlogs: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
  category: [],
};

// Create New blog
export const createBlog = createAsyncThunk(
  "blogs/create",
  async (formData, thunkAPI) => {
    try {
      return await blogService.createBlog(formData);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all blogs
export const getBlogs = createAsyncThunk(
  "blogs/getBlogs",
  async (_, thunkAPI) => {
    try {
      return await blogService.getBlogs();
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get all related blogs
export const getRelatedBlogs = createAsyncThunk(
  "blogs/getRelatedBlogs",
  async ({category, blogId}, thunkAPI) => {
    try {
      return await blogService.getRelatedBlogs({category, blogId});
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Delete a blog
export const deleteBlog = createAsyncThunk(
  "blogs/delete",
  async (id, thunkAPI) => {
    try {
      return await blogService.deleteBlog(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get a blog
export const getBlog = createAsyncThunk(
  "blogs/getBlog",
  async (id, thunkAPI) => {
    try {
      return await blogService.getBlog(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);
// Update blog
export const updateBlog = createAsyncThunk(
  "blogs/updateBlog",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await blogService.updateBlog(id, formData);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// likeItem 
export const likeItem  = createAsyncThunk(
  "blogs/likeItem",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await blogService.likeItem({ itemId, userId });
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// unlikeItem 
export const unlikeItem = createAsyncThunk(
  "blogs/unlikeItem",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await blogService.unlikeItem({ itemId, userId });
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      console.log(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// commentItem
export const commentItem = createAsyncThunk(
  "blogs/commentItem",
  async ({ itemId, comment, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await blogService.commentItem({ itemId, comment, userName, userPhoto });
      // Ensure that the response contains the expected data
      if (response && response.data) {
        return response.data; // Return the data to be used as payload
      } else {
        return thunkAPI.rejectWithValue("No data returned from the server.");
      }
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      console.error("Error in commentItem thunk:", message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);



// Async thunk for replying to a comment
export const replyItem = createAsyncThunk(
  "blogs/replyItem",
  async ({ commentId, itemId, reply, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await blogService.replyItem(commentId, itemId, { reply, userName, userPhoto });
      // Ensure that the response contains the expected data
      if (response && response.data) {
        return response.data; // Return the data to be used as payload
      } else {
        return thunkAPI.rejectWithValue("No data returned from the server.");
      }
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      console.error("Error in replyItem thunk:", message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// Async thunk for editing a comment
export const editComment = createAsyncThunk(
  "blogs/editComment",
  async ({ commentId, comment }, thunkAPI) => {
    try {
      const response = await blogService.editComment(commentId, { comment });
      // Ensure that the response contains the expected data
      if (response && response.data) {
        return response.data; // Return the updated comment data to be used as payload
      } else {
        return thunkAPI.rejectWithValue("No data returned from the server.");
      }
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      console.error("Error in editComment thunk:", message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Async thunk for deleting a comment
export const deleteComment = createAsyncThunk(
  "blogs/deleteComment",
  async (commentId, thunkAPI) => {
    try {
      await blogService.deleteComment(commentId); // Call the service to delete the comment
      return commentId; // Return the commentId to remove it from the state
    } catch (error) {
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      console.error("Error in deleteComment thunk:", message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

const blogSlice = createSlice( {
  name: "blog",
  initialState,
  reducers: {
    CALC_CATEGORY(state, action) {
      const blogs = action.payload;
      const array = [];
      blogs.map((item) => {
        const { category } = item;

        return array.push(category);
      });
      const uniqueCategory = [...new Set(array)];
      state.category = uniqueCategory;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        console.log(action.payload);
        state.blogs.push(action.payload);
        toast.success("Blog added successfully");
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getBlogs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.blogs = action.payload;
      })
      .addCase(getBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getRelatedBlogs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRelatedBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedBlogs = action.payload;
      })
      .addCase(getRelatedBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.message = action.payload;
        toast.success("Blog deleted successfully");
      })
      .addCase(deleteBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.blog = action.payload;
      })
      .addCase(getBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.blog = action.payload;
        toast.success("Blog updated successfully");
      })
      .addCase(updateBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      // Handle likeItem actions
      .addCase(likeItem.pending, (state) => {
        state.isLoading = true; // Set loading state
        state.isError = false; // Clear previous errors
        state.message = ""; // Clear previous messages
      })
      .addCase(likeItem.fulfilled, (state, action) => {
        state.isLoading = false; // Reset loading state
        state.isSuccess = true; // Set success state
        
        const updatedItem = action.payload; // Get the updated item data
        const index = state.blogs.findIndex(item => item._id === updatedItem._id);
        
        if (index !== -1) {
            // Update the item with new like count and likedBy
            state.blogs[index] = {
                ...state.blogs[index],
                likeCount: updatedItem.likeCount, // Update like count
                likedBy: updatedItem.likedBy, // Update likedBy array
            };
        }
        
        state.message = "Item liked successfully"; // Set success message
    })
      .addCase(likeItem.rejected, (state, action) => {
          state.isLoading = false; // Reset loading state
          state.isError = true; // Set error state
          state.message = action.payload; // Set error message
      })
      // Handle unlikeItem actions
      .addCase(unlikeItem.pending, (state) => {
          state.isLoading = true; // Set loading state
          state.isError = false; // Clear previous errors
          state.message = ""; // Clear previous messages
      })
      .addCase(unlikeItem.fulfilled, (state, action) => {
        state.isLoading = false; // Reset loading state
        state.isSuccess = true; // Set success state
        
        const updatedItem = action.payload; // Get the updated item data
        const index = state.blogs.findIndex(item => item._id === updatedItem._id);
        
        if (index !== -1) {
            // Update the item with new like count and likedBy
            state.blogs[index] = {
                ...state.blogs[index],
                likeCount: updatedItem.likeCount, // Update like count
                likedBy: updatedItem.likedBy, // Update likedBy array
            };
        }
        
        state.message = "Item unliked successfully"; // Set success message
    })
      .addCase(unlikeItem.rejected, (state, action) => {
          state.isLoading = false; // Reset loading state
          state.isError = true; // Set error state
          state.message = action.payload; // Set error message
      })
      // comment item
      .addCase(commentItem.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(commentItem.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          const { itemId, comment, userName, userPhoto } = action.payload; // Ensure payload is defined
          const item = state.blogs.find((item) => item._id === itemId);
          if (item) {
            item.comments.push({ user: userName, photo: userPhoto, comment }); // Add the comment to the blog's comments
          }
        } else {
          console.error("Payload is undefined:", action);
        }
      })
      .addCase(commentItem.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        console.error("Error in commentItem:", action.payload);
      })
      .addCase(replyItem.pending, (state) => {
        state.isLoading = true; // Set loading state
      })
      .addCase(replyItem.fulfilled, (state, action) => {
        state.isLoading = false; // Reset loading state
        if (action.payload) {
          const { itemId, commentId, reply, userName, userPhoto } = action.payload; // Ensure payload is defined
          const item = state.blogs.find((item) => item._id === itemId);
          if (item) {
            // Find the comment to which the reply is being added
            const comment = item.comments.find(comment => comment._id === commentId);
            if (comment) {
              // Add the reply to the comment's replies array
              comment.replies.push({ user: userName, photo: userPhoto, reply });
            }
          }
        } else {
          console.error("Payload is undefined:", action);
        }
      })
      .addCase(replyItem.rejected, (state, action) => {
        state.isLoading = false; // Reset loading state
        state.isError = action.payload; // Set error message
      })
      .addCase(editComment.pending, (state) => {
        state.isLoading = true; // Set loading state to true when the edit action is pending
      })
      .addCase(editComment.fulfilled, (state, action) => {
        state.isLoading = false; // Set loading state to false when the edit action is fulfilled
        if (action.payload) {
          const { _id, comment } = action.payload; // Ensure payload is defined
          const item = state.blogs.find((item) => item.comments.some(comment => comment._id === _id));
          if (item) {
            const commentToEdit = item.comments.find(comment => comment._id === _id);
            if (commentToEdit) {
              commentToEdit.comment = comment; // Update the comment text
            }
          }
        } else {
          console.error("Payload is undefined:", action);
        }
      })
      .addCase(editComment.rejected, (state, action) => {
        state.isLoading = false; // Set loading state to false when the edit action is rejected
        state.isError = true; // Set error state to true
        state.message = action.payload; // Store the error message
        console.error("Error in editComment:", action.payload);
      })
      .addCase(deleteComment.pending, (state) => {
        state.isLoading = true; // Set loading state to true when the delete action is pending
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.isLoading = false; // Set loading state to false when the delete action is fulfilled
        if (action.payload) {
          const commentId = action.payload; // The ID of the deleted comment
          state.blogs.forEach(item => {
            const commentIndex = item.comments.findIndex(comment => comment._id === commentId);
            if (commentIndex !== -1) {
              item.comments.splice(commentIndex, 1); // Remove the comment from the item's comments
            }
          });
        } else {
          console.error("Payload is undefined:", action);
        }
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.isLoading = false; // Set loading state to false when the delete action is rejected
        state.isError = true; // Set error state to true
        state.message = action.payload; // Store the error message
        console.error("Error in deleteComment:", action.payload);
      });
  },
});


export const { CALC_CATEGORY, addComment } =
blogSlice.actions;

export const selectIsLoading = (state) => state.blog.isLoading;
export const selectBlog = (state) => state.blog.blog;
export const selectCategory = (state) => state.blog.category;

export default blogSlice.reducer;