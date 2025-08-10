import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import developerService from "./developerService";
import { toast } from "react-toastify";

const initialState = {
  developer: null,
  developerName: [],
  developers: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

// Create New developer
export const createDeveloper = createAsyncThunk(
  "developers/create",
  async (formData, thunkAPI) => {
    try {
      return await developerService.createDeveloper(formData);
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

// Get all developers
export const getDevelopers = createAsyncThunk(
  "developers/getDevelopers",
  async (_, thunkAPI) => {
    try {
      return await developerService.getDevelopers();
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

// Delete a developer
export const deleteDeveloper = createAsyncThunk(
  "developers/delete",
  async (id, thunkAPI) => {
    try {
      return await developerService.deleteDeveloper(id);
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

// Get a developer
export const getDeveloper = createAsyncThunk(
  "developers/getDeveloper",
  async (id, thunkAPI) => {
    try {
      return await developerService.getDeveloper(id);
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
// Update developer
export const updateDeveloper = createAsyncThunk(
  "developers/updateDeveloper",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await developerService.updateDeveloper(id, formData);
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


const developerSlice = createSlice( {
  name: "developer",
  initialState,
  reducers: {
    CALC_DEVELOPERNAME(state, action) {
      const developers = action.payload;
      const array = [];
      developers.map((item) => {
        const { developerName } = item;

        return array.push(developerName);
      });
      const uniqueDeveloperName = [...new Set(array)];
      state.developerName = uniqueDeveloperName;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createDeveloper.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createDeveloper.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        console.log(action.payload);
        state.developers.push(action.payload);
        toast.success("Service added successfully");
      })
      .addCase(createDeveloper.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getDevelopers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDevelopers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.developers = action.payload;
      })
      .addCase(getDevelopers.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteDeveloper.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteDeveloper.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.message = action.payload;
        toast.success("Service deleted successfully");
      })
      .addCase(deleteDeveloper.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getDeveloper.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDeveloper.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.developer = action.payload;
      })
      .addCase(getDeveloper.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateDeveloper.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateDeveloper.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.developer = action.payload;
        toast.success("Service updated successfully");
      })
      .addCase(updateDeveloper.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
  },
});

export const { CALC_DEVELOPERNAME } = developerSlice.actions;

export const selectIsLoading = (state) => state.developer.isLoading;
export const selectDeveloper = (state) => state.developer.developer;

export default developerSlice.reducer;