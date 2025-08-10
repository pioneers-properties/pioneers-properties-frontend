import axios from "axios";
import { BACKEND_URL } from "../../helper.js"; // Ensure this path is correct

const API_URL = `${BACKEND_URL}/api/chat-ai/`;

// Always send { message: ... } as the payload
const addChat = async (userMessage) => {
    try {
        // Wrap the message string in an object as { message: userMessage }
        const response = await axios.post(API_URL, { message: userMessage });
        return response.data; // { reply: "..." }
    } catch (error) {
        const message =
            (error.response && error.response.data && error.response.data.error) ||
            error.message ||
            "An error occurred while sending the message.";
        throw new Error(message);
    }
};

const chatAiService = {
    addChat,
};

export default chatAiService;