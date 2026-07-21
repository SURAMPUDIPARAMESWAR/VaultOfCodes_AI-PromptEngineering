import axios from "axios";

// Base URL for the Spring Boot backend. Adjust if you deploy the backend elsewhere.
const BASE_URL = "http://localhost:8080/api";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000, // AI responses can take a few seconds
});

/**
 * Extracts a friendly error message from an Axios error object,
 * falling back to a generic message if nothing useful is present.
 */
function extractErrorMessage(error) {
  if (error.response?.data?.error) return error.response.data.error;
  if (error.code === "ECONNABORTED") return "The request timed out. Please try again.";
  if (error.message === "Network Error") {
    return "Cannot reach the server. Make sure the backend is running on port 8080.";
  }
  return error.message || "Something went wrong. Please try again.";
}

const AIService = {
  /**
   * Sends a chat message and returns the AI's text response.
   * @param {string} message
   * @returns {Promise<string>}
   */
  async sendChatMessage(message) {
    try {
      const { data } = await apiClient.post("/chat", { message });
      return data.response;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  /**
   * Requests a summary of the given text.
   * @param {string} text
   * @param {"short"|"medium"|"detailed"} type
   * @returns {Promise<string>}
   */
  async summarizeText(text, type) {
    try {
      const { data } = await apiClient.post("/summarize", { text, type });
      return data.summary;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  /**
   * Requests a generated story based on the given parameters.
   * @param {{genre: string, theme: string, characters: string, length: string}} params
   * @returns {Promise<string>}
   */
  async generateStory({ genre, theme, characters, length }) {
    try {
      const { data } = await apiClient.post("/story", {
        genre,
        theme,
        characters,
        length,
      });
      return data.story;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },
};

export default AIService;
