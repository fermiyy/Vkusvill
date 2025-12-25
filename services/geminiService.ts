import { GoogleGenAI } from "@google/genai";

// NOTE: In a real app, this key should be secured via a backend proxy.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiSuggestion = async (query: string, products: string[]) => {
  try {
    const productList = products.join(', ');
    const prompt = `Ты - умный помощник в приложении магазина ВкусВилл. 
    У нас есть следующие продукты: ${productList}.
    
    Пользователь спрашивает: "${query}".
    
    Ответь коротко, дружелюбно и предложи рецепт или совет, используя продукты из нашего ассортимента, если это уместно.
    Используй форматирование Markdown. Смайлики приветствуются.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ой, что-то пошло не так с моим электронным мозгом. Попробуйте еще раз позже!";
  }
};