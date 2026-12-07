import getGeminiClient from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const askGemini = async (req, res, next) => {
    const { question } = req.body || {};
    if (typeof question !== "string" || !question.trim()) {
        return res.status(400).json({ message: "Enter the question", success: false });
    }

    try {
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question.trim()
        });
        const ans = sanitizeOutput(response.text || "");
        if (!ans.trim()) {
            const error = new Error("The AI provider returned an empty response.");
            error.statusCode = 502;
            error.expose = true;
            throw error;
        }

        return res.status(200).json({ success: true, ans });
    } catch (error) {
        if (error.statusCode) {
            return next(error);
        }

        console.error("Gemini provider request failed:", error.code || error.name || "ProviderError");
        const providerError = new Error(
            "The AI provider could not complete the request. Check Gemini credentials, model availability, and provider status."
        );
        providerError.statusCode = 502;
        providerError.expose = true;
        return next(providerError);
    }
};

export default askGemini;