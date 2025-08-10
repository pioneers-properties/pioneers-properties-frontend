import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import messageService from "./messageService";
import { toast } from "react-toastify";

const initialState = {
  chatMessage: null,
  chatMessages: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

// Create New chatMessage
export const createChatMessage = createAsyncThunk(
  "chatMessages/create",
  async (formData, thunkAPI) => {
    try {
      return await messageService.createChatMessage(formData);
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

// Get All chatMessages
export const getChatMessages = createAsyncThunk(
  "chatMessages/getChatMessages",
  async (_, thunkAPI) => {
    try {
      return await messageService.getChatMessages();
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

// Delete a chatMessage
export const deleteChatMessage = createAsyncThunk(
  "chatMessages/delete",
  async (id, thunkAPI) => {
    try {
      return await messageService.deleteChatMessage(id);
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

// Get a chatMessage
export const getChatMessage = createAsyncThunk(
  "chatMessages/getChatMessage",
  async (id, thunkAPI) => {
    try {
      return await messageService.getChatMessage(id);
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


// Update chatMessage
export const updateChatMessage = createAsyncThunk(
  "chatMessages/updateChatMessage",
  async ({ id, formData }, thunkAPI) => {
    try {
      return await messageService.updateChatMessage(id, formData);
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

// clearAllUserChats action
export const clearAllUserChats = createAsyncThunk(
    "chatMessages/clearAllUserChats",
    async (thunkAPI) => {
        try {
            return await messageService.clearAllUserChats();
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



const chatMessageSlice = createSlice( {
  name: "chatMessage",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(createChatMessage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createChatMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        console.log(action.payload);
        state.chatMessages.push(action.payload);
        toast.success("Project added successfully");
      })
      .addCase(createChatMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getChatMessages.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getChatMessages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.chatMessages = action.payload;
      })
      .addCase(getChatMessages.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteChatMessage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteChatMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.message = action.payload;
        state.chatMessages = state.chatMessages.filter(
          (chatMessage) => chatMessage._id !== action.meta.arg // or action.payload._id
        );
        toast.success("Project deleted successfully");
      })
      .addCase(deleteChatMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(getChatMessage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getChatMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
        state.chatMessage = action.payload;
      })
      .addCase(getChatMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateChatMessage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateChatMessage.fulfilled, (state, action) => {
        const updated = action.payload; // The updated chatMessage object
        state.chatMessages = state.chatMessages.map((prop) =>
          prop._id === updated._id ? updated : prop
        );
        // Optionally update selectChatMessage if you use it
        state.selectedChatMessage = updated;
      })
      .addCase(updateChatMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        toast.error(action.payload);
      })
      .addCase(clearAllUserChats.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.message = '';
      })
      .addCase(clearAllUserChats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = 'Chat messages cleared successfully!';
        state.chatMessages = [];
      })
      .addCase(clearAllUserChats.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || 'Failed to clear messages.';
      })
    }
    });

  export const selectIsLoading = (state) => state.chatMessage.isLoading;
export const selectChatMessage = (state) => state.chatMessage.chatMessage;

export default chatMessageSlice.reducer;