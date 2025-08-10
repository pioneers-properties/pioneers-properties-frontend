import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import chatAiService from './chatAiService';
import { toast } from "react-toastify";

const initialState = {
    messages: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: "",
};

// Add New Chat
export const addChat = createAsyncThunk(
    "chat/addChat",
    async (userMessage, thunkAPI) => {
        try {
            // userMessage should be a string
            return await chatAiService.addChat({ message: userMessage });
        } catch (error) {
            const message =
                (error.response &&
                    error.response.data &&
                    error.response.data.error) ||
                error.message ||
                "An error occurred while sending the message.";
            return thunkAPI.rejectWithValue(message);
        }
    }
);

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        clearChat: (state) => {
            state.messages = [];
            state.isError = false;
            state.isSuccess = false;
            state.message = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addChat.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(addChat.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.isError = false;
                // Save user message and AI reply
                state.messages.push({
                    user: action.meta.arg.message,
                    ai: action.payload.reply
                });
                toast.success("Message sent successfully");
            })
            .addCase(addChat.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { clearChat } = chatSlice.actions;
export default chatSlice.reducer;