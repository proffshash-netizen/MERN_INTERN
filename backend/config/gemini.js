import { GoogleGenAI } from "@google/genai";

const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY || process.env.gemini_api_key;
    if (!apiKey?.trim()) {
        const error = new Error("AI chat is not configured. Set GEMINI_API_KEY.");
        error.statusCode = 503;
        error.expose = true;
        throw error;
    }

    return new GoogleGenAI({
        apiKey,
        httpOptions: { timeout: 30000 }
    });
};

export default getGeminiClient;