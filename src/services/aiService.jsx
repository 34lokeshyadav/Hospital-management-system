import api from "./api";

/**
 * Send a message to AI assistant
 * @param {string} query - User input text
 */
export const getAIResponse = async (query) => {
  try {
    const response = await api.post("/ai/chat", { query });
    return response.data.reply; // backend should return { reply: "..." }
  } catch (error) {
    throw error.response?.data || error;
  }
};
