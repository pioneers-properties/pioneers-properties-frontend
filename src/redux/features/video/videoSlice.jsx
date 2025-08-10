import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import videoService from "./videoService";
import { toast } from "react-toastify";

const initialState = {
  video: null,
  videos: [],
  relatedVideos: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
  category: [],
};

// Create New video
export const createVideo = createAsyncThunk(
  "videos/create",
  async (formData, thunkAPI) => {
    try {
      return await videoService.createVideo(formData);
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

// Get all videos
export const getVideos = createAsyncThunk(
  "videos/getVideos",
  async (_, thunkAPI) => {
    try {
      return await videoService.getVideos();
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

// Get all related videos
export const getRelatedVideos = createAsyncThunk(
  "videos/getRelatedVideos",
  async ({category, videoId}, thunkAPI) => {
    try {
      return await videoService.getRelatedVideos({category, videoId});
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

// Delete a video
export const deleteVideo = createAsyncThunk(
  "videos/delete",
  async (id, thunkAPI) => {
    try {
      return await videoService.deleteVideo(id);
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

// Get a video
export const getVideo = createAsyncThunk(
  "videos/getVideo",
  async (id, thunkAPI) => {
    try {
      return await videoService.getVideo(id);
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
// Update video
export const updateVideo = createAsyncThunk(
  "videos/updateVideo",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await videoService.updateVideo(id, formData);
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
  "videos/likeItem",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await videoService.likeItem({ itemId, userId });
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
  "videos/unlikeItem",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await videoService.unlikeItem({ itemId, userId });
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
  "videos/commentItem",
  async ({ itemId, comment, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await videoService.commentItem({ itemId, comment, userName, userPhoto });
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
  "videos/replyItem",
  async ({ commentId, itemId, reply, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await videoService.replyItem(commentId, itemId, { reply, userName, userPhoto });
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
  "videos/editComment",
  async ({ commentId, comment }, thunkAPI) => {
    try {
      const response = await videoService.editComment(commentId, { comment });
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
  "videos/deleteComment",
  async (commentId, thunkAPI) => {
    try {
      await videoService.deleteComment(commentId); // Call the service to delete the comment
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


const videoSlice = createSlice( {
  name: "video",
  initialState,
  reducers: {
    CALC_CATEGORY(state, action) {
      const videos = action.payload;
      const array = [];
      videos.map((item) => {
        const { category } = item;

        return array.push(category);
      });
      const uniqueCategory = [...new Set(array)];
      state.category = uniqueCategory;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createVideo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createVideo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        console.log(action.payload);
        state.videos.push(action.payload);
        toast.success("Service added successfully");
      })
      .addCase(createVideo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getVideos.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.videos = action.payload;
      })
      .addCase(getVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getRelatedVideos.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRelatedVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedVideos = action.payload;
      })
      .addCase(getRelatedVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteVideo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteVideo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.message = action.payload;
        toast.success("Service deleted successfully");
      })
      .addCase(deleteVideo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getVideo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getVideo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.video = action.payload;
      })
      .addCase(getVideo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateVideo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateVideo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.video = action.payload;
        toast.success("Service updated successfully");
      })
      .addCase(updateVideo.rejected, (state, action) => {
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
        const index = state.videos.findIndex(item => item._id === updatedItem._id);
        
        if (index !== -1) {
            // Update the item with new like count and likedBy
            state.videos[index] = {
                ...state.videos[index],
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
        const index = state.videos.findIndex(item => item._id === updatedItem._id);
        
        if (index !== -1) {
            // Update the item with new like count and likedBy
            state.videos[index] = {
                ...state.videos[index],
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
          const item = state.videos.find((item) => item._id === itemId);
          if (item) {
            item.comments.push({ user: userName, photo: userPhoto, comment }); // Add the comment to the item's comments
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
          const item = state.videos.find((item) => item._id === itemId);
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
          const item = state.videos.find((item) => item.comments.some(comment => comment._id === _id));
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
          state.videos.forEach(item => {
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


export const { CALC_CATEGORY } =
  videoSlice.actions;

export const selectIsLoading = (state) => state.video.isLoading;
export const selectVideo = (state) => state.video.video;
export const selectCategory = (state) => state.video.category;

export default videoSlice.reducer;