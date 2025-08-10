import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import propertyService from "./propertyService";
import { toast } from "react-toastify";

const initialState = {
  property: null,
  properties: [],
  userFavorites: [],
  userCompares: [],
  relatedProperties: [],
  relatedProjects: [],
  rating: 0,
  relatedTags: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
  itemType: [],
  propertyOption: [],
};

// Create New Property
export const createProperty = createAsyncThunk(
  "properties/create",
  async (formData, thunkAPI) => {
    try {
      return await propertyService.createProperty(formData);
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

// Send Property Verification Email
export const sendPropertyVerificationEmail = createAsyncThunk(
  "auth/sendPropertyVerificationEmail",
  async (formData, thunkAPI) => {
    try {
      return await propertyService.sendPropertyVerificationEmail(formData);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// verify Property
export const verifyProperty = createAsyncThunk(
  "auth/verifyProperty",
  async (verificationToken, thunkAPI) => {
    try {
      return await propertyService.verifyProperty(verificationToken);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get All Properties
export const getProperties = createAsyncThunk(
  "properties/getProperties",
  async (_, thunkAPI) => {
    try {
      return await propertyService.getProperties();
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

// Get All Properties for every seller or agent
export const getMyProperties = createAsyncThunk(
  "properties/getMyProperties",
  async (_, thunkAPI) => {
    try {
      return await propertyService.getMyProperties();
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


// Get all related Properties
export const getRelatedProperties = createAsyncThunk(
  "properties/getRelatedProperties",
  async ({itemType, propertyId}, thunkAPI) => {
    try {
      return await propertyService.getRelatedProperties({itemType, propertyId});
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

// Get all related Projects
export const getRelatedProProjects = createAsyncThunk(
  "properties/getRelatedProProjects",
  async ({projectName, propertyId}, thunkAPI) => {
    try {
      return await propertyService.getRelatedProProjects({projectName, propertyId});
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


// Get all related properties by tag
export const getPropertyByTag = createAsyncThunk(
  "properties/getPropertyByTag",
  async ({tag, propertyId}, thunkAPI) => {
    try {
      return await propertyService.getPropertyByTag({tag, propertyId});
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

// Delete a property
export const deleteProperty = createAsyncThunk(
  "properties/delete",
  async (id, thunkAPI) => {
    try {
      return await propertyService.deleteProperty(id);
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

// Get a property
export const getProperty = createAsyncThunk(
  "properties/getProperty",
  async (id, thunkAPI) => {
    try {
      return await propertyService.getProperty(id);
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


// Update property
export const updateProperty = createAsyncThunk(
  "properties/updateProperty",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await propertyService.updateProperty(id, formData);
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
  "properties/likeItem",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await propertyService.likeItem({ itemId, userId });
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
  "properties/unlikeItem",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await propertyService.unlikeItem({ itemId, userId });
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
  "properties/commentItem",
  async ({ itemId, comment, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await propertyService.commentItem({ itemId, comment, userName, userPhoto });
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
  "properties/replyItem",
  async ({ commentId, itemId, reply, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await propertyService.replyItem(commentId, itemId, { reply, userName, userPhoto });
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
  "properties/editComment",
  async ({ commentId, comment }, thunkAPI) => {
    try {
      const response = await propertyService.editComment(commentId, { comment });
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
  "properties/deleteComment",
  async (commentId, thunkAPI) => {
    try {
      await propertyService.deleteComment(commentId); // Call the service to delete the comment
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

// rateProperty 
export const rateProperty  = createAsyncThunk(
  "properties/rateProperty",
  async ({ itemId, userId, rating }, thunkAPI) => {
    try {
      return await propertyService.rateProperty({ itemId, userId, rating });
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



// addToFavorite 
export const addToFavorite  = createAsyncThunk(
  "properties/addToFavorite",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await propertyService.addToFavorite({ itemId, userId });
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

// addToCompare 
export const addToCompare  = createAsyncThunk(
  "properties/addToCompare",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await propertyService.addToCompare({ itemId, userId });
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

// removeFromFavorite
export const removeFromFavorite  = createAsyncThunk(
  "properties/removeFromFavorite",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await propertyService.removeFromFavorite({ itemId, userId });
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

// removeFromCompare
export const removeFromCompare  = createAsyncThunk(
  "properties/removeFromCompare",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await propertyService.removeFromCompare({ itemId, userId });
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

// getUserFavorites
export const getUserFavorites  = createAsyncThunk(
  "properties/getUserFavorites",
  async ( userId, thunkAPI) => {
    try {
      return await propertyService.getUserFavorites( userId );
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


// getUserCompares
export const getUserCompares  = createAsyncThunk(
  "properties/getUserCompares",
  async ( userId, thunkAPI) => {
    try {
      return await propertyService.getUserCompares( userId );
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

// clearPropertyFavorites action
export const clearPropertyFavorites = createAsyncThunk(
    "properties/clearPropertyFavorites",
    async ({ userId }, thunkAPI) => {
        try {
            return await propertyService.clearPropertyFavorites(userId);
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

// clearPropertyCompares action
export const clearPropertyCompares = createAsyncThunk(
    "properties/clearPropertyCompares",
    async ({ userId }, thunkAPI) => {
        try {
            return await propertyService.clearPropertyCompares(userId);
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


const propertySlice = createSlice( {
  name: "property",
  initialState,
  reducers: {
    CALC_PROPERTYTYPE(state, action) {
      const properties = action.payload;
      const array = [];
      properties.map((item) => {
        const { itemType } = item;

        return array.push(itemType);
      });
      const uniquePropertyType = [...new Set(array)];
      state.itemType = uniquePropertyType;
    },
    CALC_PROPERTYOPTION(state, action) {
      const properties = action.payload;
      const array = [];
      properties.map((item) => {
        const { propertyOption } = item;

        return array.push(propertyOption);
      });
      const uniquePropertyOption = [...new Set(array)];
      state.propertyOption = uniquePropertyOption;
    },
    CALC_PROJECTNAME(state, action) {
      const properties = action.payload;
      const array = [];
      properties.map((item) => {
        const { projectName } = item;

        return array.push(projectName);
      });
      const uniqueProjectName = [...new Set(array)];
      state.projectName = uniqueProjectName;
    },
    RESET_USER_LISTS(state) {
      state.userFavorites = [];
      state.userCompares = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProperty.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        console.log(action.payload);
        state.properties.push(action.payload);
        toast.success("Property added successfully");
      })
      .addCase(createProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      // Send Proprty Verification Email
      .addCase(sendPropertyVerificationEmail.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(sendPropertyVerificationEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = action.payload;
        toast.success(action.payload);
      })
      .addCase(sendPropertyVerificationEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      // verify Property
      .addCase(verifyProperty.pending, (state) => {
        state.isLoading = true;
      })
      // In extraReducers:
      .addCase(verifyProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        // Set property and token in Redux state if present
        if (action.payload && action.payload.property && action.payload.token) {
          state.property = action.payload.property;
          state.isLoggedIn = true;
          state.message = action.payload.message;
        } else {
          state.message = action.payload.message || action.payload;
        }
        toast.success(state.message);
      })
      .addCase(verifyProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })

      .addCase(getProperties.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProperties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.properties = action.payload;
      })
      .addCase(getProperties.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getMyProperties.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMyProperties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.properties = action.payload;
      })
      .addCase(getMyProperties.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getRelatedProperties.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRelatedProperties.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedProperties = action.payload;
      })
      .addCase(getRelatedProperties.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getRelatedProProjects.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRelatedProProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedProjects = action.payload;
      })
      .addCase(getRelatedProProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getPropertyByTag.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getPropertyByTag.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedTags = action.payload;
      })
      .addCase(getPropertyByTag.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteProperty.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.message = action.payload;
        state.properties = state.properties.filter(
          (property) => property._id !== action.meta.arg // or action.payload._id
        );
        toast.success("Property deleted successfully");
      })
      .addCase(deleteProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getProperty.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProperty.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.property = action.payload;
      })
      .addCase(getProperty.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateProperty.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProperty.fulfilled, (state, action) => {
        const updated = action.payload; // The updated property object
        state.properties = state.properties.map((prop) =>
          prop._id === updated._id ? updated : prop
        );
        // Optionally update selectProperty if you use it
        state.selectedProperty = updated;
      })
      .addCase(updateProperty.rejected, (state, action) => {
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
        const index = state.properties.findIndex(item => item._id === updatedItem._id);
        
        if (index !== -1) {
            // Update the item with new like count and likedBy
            state.properties[index] = {
                ...state.properties[index],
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
        const index = state.properties.findIndex(item => item._id === updatedItem._id);
        
        if (index !== -1) {
            // Update the item with new like count and likedBy
            state.properties[index] = {
                ...state.properties[index],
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
          const item = state.properties.find((item) => item._id === itemId);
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
          const item = state.properties.find((item) => item._id === itemId);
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
          const item = state.properties.find((item) => item.comments.some(comment => comment._id === _id));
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
          state.properties.forEach(item => {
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
      })
      .addCase(rateProperty.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(rateProperty.fulfilled, (state, action) => {
          state.isLoading = false;
          state.rating = action.payload.rating; // Update the rating with the response
          state.isError = false;
          state.message = 'Rating submitted successfully!';
      })
      .addCase(rateProperty.rejected, (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload || 'Failed to submit rating.';
      })
      .addCase(addToFavorite.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(addToFavorite.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = 'Property added to favorites successfully!';
        // Handle all possible backend response shapes
        if (action.payload && Array.isArray(action.payload.favorites)) {
          state.userFavorites = action.payload.favorites;
        } else if (action.payload && Array.isArray(action.payload.favoriteProperties)) {
          state.userFavorites = action.payload.favoriteProperties;
        } else if (Array.isArray(action.payload)) {
          state.userFavorites = action.payload;
        }
      })
      .addCase(addToFavorite.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to add property to favorites.';
      })
      .addCase(getUserFavorites.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserFavorites.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        if (action.payload && Array.isArray(action.payload.favoriteProperties)) {
          state.userFavorites = action.payload.favoriteProperties;
        } else if (Array.isArray(action.payload)) {
          state.userFavorites = action.payload;
        } else {
          state.userFavorites = [];
        }
      })
    .addCase(getUserFavorites.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
      toast.error(action.payload);
    })
    .addCase(removeFromFavorite.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.message = '';
    })
    .addCase(removeFromFavorite.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.message = 'Property removed from favorites successfully!';
      // Remove the item from userFavorites as well
      if (action.meta && action.meta.arg && action.meta.arg.itemId) {
        const itemId = action.meta.arg.itemId;
        state.userFavorites = Array.isArray(state.userFavorites)
          ? state.userFavorites.filter(item => (item._id || item.id) !== itemId)
          : [];
      }
    })
    .addCase(removeFromFavorite.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload || 'Failed to remove property from favorites.';
    })
    .addCase(addToCompare.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.message = '';
    })
    .addCase(addToCompare.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.message = 'Property added to compares successfully!';
      // Handle all possible backend response shapes
      if (action.payload && Array.isArray(action.payload.compares)) {
        state.userCompares = action.payload.compares;
      } else if (action.payload && Array.isArray(action.payload.compareProperties)) {
        state.userCompares = action.payload.compareProperties;
      } else if (Array.isArray(action.payload)) {
        state.userCompares = action.payload;
      }
    })
    .addCase(addToCompare.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
        state.message = action.payload || 'Failed to add property to compare.';
    })
    .addCase(getUserCompares.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(getUserCompares.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      if (action.payload && Array.isArray(action.payload.compareProperties)) {
        state.userCompares = action.payload.compareProperties;
      } else if (Array.isArray(action.payload)) {
        state.userCompares = action.payload;
      } else {
        state.userCompares = [];
      }
    })
    .addCase(getUserCompares.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
      toast.error(action.payload);
    })
    .addCase(removeFromCompare.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.message = '';
    })
    .addCase(removeFromCompare.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.message = 'Property removed from compare successfully!';
      // Only remove the item from userCompares
      if (action.meta && action.meta.arg && action.meta.arg.itemId) {
        const itemId = action.meta.arg.itemId;
          state.userCompares = Array.isArray(state.userCompares)
            ? state.userCompares.filter(item => (item._id || item.id) !== itemId)
            : [];
          }
        })
        .addCase(removeFromCompare.rejected, (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload || 'Failed to remove property from compare.';
        })
        .addCase(clearPropertyFavorites.pending, (state) => {
          state.isLoading = true;
          state.isError = false;
          state.message = '';
        })
        .addCase(clearPropertyFavorites.fulfilled, (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.message = 'Favorites cleared successfully!';
          state.userFavorites = [];
        })
        .addCase(clearPropertyFavorites.rejected, (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload || 'Failed to clear favorites.';
        })
        .addCase(clearPropertyCompares.pending, (state) => {
          state.isLoading = true;
          state.isError = false;
          state.message = '';
        })
        .addCase(clearPropertyCompares.fulfilled, (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.message = 'Favorites cleared successfully!';
          state.userCompares = [];
        })
        .addCase(clearPropertyCompares.rejected, (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload || 'Failed to clear favorites.';
        })
      },
    });


export const { CALC_PROPERTYTYPE, CALC_PROJECTNAME, CALC_PROPERTYOPTION, RESET_USER_LISTS } =
  propertySlice.actions;

  export const selectIsLoading = (state) => state.property.isLoading;
  export const selectProperty = (state) => state.property.property;
  export const selectPropertyType = (state) => state.property.itemType;
  export const selectProjectOption = (state) => state.property.projectOption;
  export const selectRelatedTags = (state) => state.property.relatedTags;
  export const selectUserFavorites = (state) => state.property.userFavorites;
  export const selectUserCompares = (state) => state.property.userCompares;

export default propertySlice.reducer;