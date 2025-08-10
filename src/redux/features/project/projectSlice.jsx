import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import projectService from "./projectService";
import { toast } from "react-toastify";

const initialState = {
  project: null,
  projects: [],
  userFavorites: [],
  userCompares: [],
  rating: 0,
  relatedProjects: [],
  relatedTags: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
  itemType: [],
};

// Create New Project
export const createProject = createAsyncThunk(
  "projects/create",
  async (formData, thunkAPI) => {
    try {
      return await projectService.createProject(formData);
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

// Send Project Verification Email
export const sendProjectVerificationEmail = createAsyncThunk(
  "auth/sendProjectVerificationEmail",
  async (formData, thunkAPI) => {
    try {
      return await projectService.sendProjectVerificationEmail(formData);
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

// verify Project
export const verifyProject = createAsyncThunk(
  "auth/verifyProject",
  async (verificationToken, thunkAPI) => {
    try {
      return await projectService.verifyProject(verificationToken);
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

// Get All projects
export const getProjects = createAsyncThunk(
  "projects/getProjects",
  async (_, thunkAPI) => {
    try {
      return await projectService.getProjects();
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

// Get All projects for every seller or agent
export const getMyProjects = createAsyncThunk(
  "projects/getMyProjects",
  async (_, thunkAPI) => {
    try {
      return await projectService.getMyProjects();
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


// Get all related projects
export const getRelatedProjects = createAsyncThunk(
  "projects/getRelatedProjects",
  async ({itemType, projectId}, thunkAPI) => {
    try {
      return await projectService.getRelatedProjects({itemType, projectId});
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


// Get all related projects by tag
export const getProjectByTag = createAsyncThunk(
  "projects/getProjectByTag",
  async ({tag, projectId}, thunkAPI) => {
    try {
      return await projectService.getProjectByTag({tag, projectId});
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

// Delete a Project
export const deleteProject = createAsyncThunk(
  "projects/delete",
  async (id, thunkAPI) => {
    try {
      return await projectService.deleteProject(id);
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

// Get a Project
export const getProject = createAsyncThunk(
  "projects/getProject",
  async (id, thunkAPI) => {
    try {
      return await projectService.getProject(id);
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

// Get a Project
export const getProjectByName = createAsyncThunk(
  "projects/getProjectByName",
  async (name, thunkAPI) => {
    try {
      return await projectService.getProjectByName(name);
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
// Update Project
export const updateProject = createAsyncThunk(
  "projects/updateProject",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await projectService.updateProject(id, formData);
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
  "projects/commentItem",
  async ({ itemId, comment, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await projectService.commentItem({ itemId, comment, userName, userPhoto });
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
  "projects/replyItem",
  async ({ commentId, itemId, reply, userName, userPhoto }, thunkAPI) => {
    try {
      const response = await projectService.replyItem(commentId, itemId, { reply, userName, userPhoto });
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
  "projects/editComment",
  async ({ commentId, comment }, thunkAPI) => {
    try {
      const response = await projectService.editComment(commentId, { comment });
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
  "projects/deleteComment",
  async (commentId, thunkAPI) => {
    try {
      await projectService.deleteComment(commentId); // Call the service to delete the comment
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

// rateProject 
export const rateProject  = createAsyncThunk(
  "projects/rateProject",
  async ({ itemId, userId, rating }, thunkAPI) => {
    try {
      return await projectService.rateProject({ itemId, userId, rating });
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



// addProjectToFavorite 
export const addProjectToFavorite  = createAsyncThunk(
  "projects/addProjectToFavorite",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await projectService.addProjectToFavorite({ itemId, userId });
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

// addProjectToCompare 
export const addProjectToCompare  = createAsyncThunk(
  "projects/addProjectToCompare",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await projectService.addProjectToCompare({ itemId, userId });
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

// removeProjectFromFavorite
export const removeProjectFromFavorite  = createAsyncThunk(
  "projects/removeProjectFromFavorite",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await projectService.removeProjectFromFavorite({ itemId, userId });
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

// removeProjectFromCompare
export const removeProjectFromCompare  = createAsyncThunk(
  "projects/removeProjectFromCompare",
  async ({ itemId, userId }, thunkAPI) => {
    try {
      return await projectService.removeProjectFromCompare({ itemId, userId });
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

// getUserProjectFavorites
export const getUserProjectFavorites  = createAsyncThunk(
  "projects/getUserProjectFavorites",
  async ( userId, thunkAPI) => {
    try {
      return await projectService.getUserProjectFavorites( userId );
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


// getUserProjectCompares
export const getUserProjectCompares  = createAsyncThunk(
  "projects/getUserProjectCompares",
  async ( userId, thunkAPI) => {
    try {
      return await projectService.getUserProjectCompares( userId );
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

// clearProjectFavorites action
export const clearProjectFavorites = createAsyncThunk(
    "projects/clearProjectFavorites",
    async ({ userId }, thunkAPI) => {
        try {
            return await projectService.clearProjectFavorites(userId);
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

// clearProjectCompares action
export const clearProjectCompares = createAsyncThunk(
    "projects/clearProjectCompares",
    async ({ userId }, thunkAPI) => {
        try {
            return await projectService.clearProjectCompares(userId);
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

const projectSlice = createSlice( {
  name: "project",
  initialState,
  reducers: {
    CALC_PROJECTTYPE(state, action) {
      const projects = action.payload;
      const array = [];
      projects.map((item) => {
        const { itemType } = item;

        return array.push(itemType);
      });
      const uniqueProjectType = [...new Set(array)];
      state.itemType = uniqueProjectType;
    },
    CALC_PROJECTOPTION(state, action) {
      const properties = action.payload;
      const array = [];
      properties.map((item) => {
        const { projectOption } = item;

        return array.push(projectOption);
      });
      const uniqueProjectOption = [...new Set(array)];
      state.projectOption = uniqueProjectOption;
    },
    RESET_USER_LISTS(state) {
      state.userFavorites = [];
      state.userCompares = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        console.log(action.payload);
        state.projects.push(action.payload);
        toast.success("Project added successfully");
      })
      .addCase(createProject.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      // Send Project Verification Email
      .addCase(sendProjectVerificationEmail.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(sendProjectVerificationEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = action.payload;
        toast.success(action.payload);
      })
      .addCase(sendProjectVerificationEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      // verify Project
      .addCase(verifyProject.pending, (state) => {
        state.isLoading = true;
      })
      // In extraReducers:
      .addCase(verifyProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        // Set Project and token in Redux state if present
        if (action.payload && action.payload.project && action.payload.token) {
          state.project = action.payload.project;
          state.isLoggedIn = true;
          state.message = action.payload.message;
        } else {
          state.message = action.payload.message || action.payload;
        }
        toast.success(state.message);
      })
      .addCase(verifyProject.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })

      .addCase(getProjects.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.projects = action.payload;
      })
      .addCase(getProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getMyProjects.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMyProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.projects = action.payload;
      })
      .addCase(getMyProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getRelatedProjects.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRelatedProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedProjects = action.payload;
      })
      .addCase(getRelatedProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getProjectByTag.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProjectByTag.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.relatedTags = action.payload;
      })
      .addCase(getProjectByTag.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.message = action.payload;
        state.projects = state.projects.filter(
          (project) => project._id !== action.meta.arg // or action.payload._id
        );
        toast.success("Project deleted successfully");
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.project = action.payload;
      })
      .addCase(getProject.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getProjectByName.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProjectByName.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.project = action.payload;
      })
      .addCase(getProjectByName.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateProject.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const updated = action.payload; // The updated Project object
        state.projects = state.projects.map((prop) =>
          prop._id === updated._id ? updated : prop
        );
        // Optionally update selectProject if you use it
        state.selectedProject = updated;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      // comment item
      .addCase(commentItem.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(commentItem.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          const { itemId, comment, userName, userPhoto } = action.payload; // Ensure payload is defined
          const item = state.projects.find((item) => item._id === itemId);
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
          const item = state.projects.find((item) => item._id === itemId);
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
          const item = state.projects.find((item) => item.comments.some(comment => comment._id === _id));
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
          state.projects.forEach(item => {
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
      .addCase(rateProject.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(rateProject.fulfilled, (state, action) => {
          state.isLoading = false;
          state.rating = action.payload.rating; // Update the rating with the response
          state.isError = false;
          state.message = 'Rating submitted successfully!';
      })
      .addCase(rateProject.rejected, (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload || 'Failed to submit rating.';
      })
      .addCase(addProjectToFavorite.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(addProjectToFavorite.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = 'Project added to favorites successfully!';
        // Handle all possible backend response shapes
        if (action.payload && Array.isArray(action.payload.favorites)) {
          state.userFavorites = action.payload.favorites;
        } else if (action.payload && Array.isArray(action.payload.favoriteProjects)) {
          state.userFavorites = action.payload.favoriteProjects;
        } else if (Array.isArray(action.payload)) {
          state.userFavorites = action.payload;
        }
      })
      .addCase(addProjectToFavorite.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to add Project to favorites.';
      })
      .addCase(getUserProjectFavorites.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserProjectFavorites.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        if (action.payload && Array.isArray(action.payload.favoriteProjects)) {
          state.userFavorites = action.payload.favoriteProjects;
        } else if (Array.isArray(action.payload)) {
          state.userFavorites = action.payload;
        } else {
          state.userFavorites = [];
        }
      })
    .addCase(getUserProjectFavorites.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
      toast.error(action.payload);
    })
    .addCase(removeProjectFromFavorite.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.message = '';
    })
    .addCase(removeProjectFromFavorite.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.message = 'Project removed from favorites successfully!';
      // Remove the item from userFavorites as well
      if (action.meta && action.meta.arg && action.meta.arg.itemId) {
        const itemId = action.meta.arg.itemId;
        state.userFavorites = Array.isArray(state.userFavorites)
          ? state.userFavorites.filter(item => (item._id || item.id) !== itemId)
          : [];
      }
    })
    .addCase(removeProjectFromFavorite.rejected, (state, action) => {
      state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to remove Project from favorites.';
    })
    .addCase(addProjectToCompare.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.message = '';
    })
    .addCase(addProjectToCompare.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.message = 'Project added to compares successfully!';
      // Handle all possible backend response shapes
      if (action.payload && Array.isArray(action.payload.compares)) {
        state.userCompares = action.payload.compares;
      } else if (action.payload && Array.isArray(action.payload.compareProjects)) {
        state.userCompares = action.payload.compareProjects;
      } else if (Array.isArray(action.payload)) {
        state.userCompares = action.payload;
      }
    })
    .addCase(addProjectToCompare.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
        state.message = action.payload || 'Failed to add Project to compare.';
    })
    .addCase(getUserProjectCompares.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(getUserProjectCompares.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      if (action.payload && Array.isArray(action.payload.compareProjects)) {
        state.userCompares = action.payload.compareProjects;
      } else if (Array.isArray(action.payload)) {
        state.userCompares = action.payload;
      } else {
        state.userCompares = [];
      }
    })
    .addCase(getUserProjectCompares.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
      toast.error(action.payload);
    })
    .addCase(removeProjectFromCompare.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.message = '';
    })
    .addCase(removeProjectFromCompare.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.message = 'Project removed from compare successfully!';
      // Only remove the item from userCompares
      if (action.meta && action.meta.arg && action.meta.arg.itemId) {
        const itemId = action.meta.arg.itemId;
          state.userCompares = Array.isArray(state.userCompares)
            ? state.userCompares.filter(item => (item._id || item.id) !== itemId)
            : [];
        }
      })
      .addCase(removeProjectFromCompare.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to remove Project from compare.';
      })
      .addCase(clearProjectFavorites.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(clearProjectFavorites.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = 'Favorites cleared successfully!';
        state.userFavorites = [];
      })
      .addCase(clearProjectFavorites.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to clear favorites.';
      })
      .addCase(clearProjectCompares.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(clearProjectCompares.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = 'Favorites cleared successfully!';
        state.userCompares = [];
      })
      .addCase(clearProjectCompares.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to clear favorites.';
      })
  },
});


export const { CALC_PROJECTTYPE, CALC_PROJECTOPTION, RESET_USER_LISTS } =
  projectSlice.actions;

export const selectIsLoading = (state) => state.project.isLoading;
export const selectProject = (state) => state.project.project;
export const selectProjectType = (state) => state.project.itemType;
export const selectRelatedTags = (state) => state.project.relatedTags;
export const selectUserProjectFavorites = (state) => state.project.userFavorites;
export const selectUserProjectCompares = (state) => state.project.userCompares;

export default projectSlice.reducer;