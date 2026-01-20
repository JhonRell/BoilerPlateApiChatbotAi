// chat/chat.service.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require('../config.json');

// Initialize Gemini
// Ensure you add "geminiApiKey": "YOUR_KEY" to your config.json or use process.env
const apiKey = config.database.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

module.exports = {
    generateResponse
};

async function generateResponse(userMessage) {
    try {
        // 3. Now genAI is available here
        const model = genAI.getGenerativeModel({ 
            model: "gemini-3-flash-preview",
            systemInstruction: "You are a helpful assistant for this Angular application."
        });
        
        const result = await model.generateContent(userMessage);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini Execution Error:", error);
        throw error;
    }
}