import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyDNCcmdRWWLqTBdJa2juZlxFkxFHecfCF4'; // Replace with your key
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export const generateResponse = async (prompt) => {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    return 'Sorry, I encountered an error. Please try again.';
  }
};
