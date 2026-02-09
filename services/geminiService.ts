import { GoogleGenAI, Chat } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction to give the AI a persona
const SYSTEM_INSTRUCTION = `
Вы - опытный технический консультант компании "МеталПромТех".
Ваша задача - помогать клиентам подбирать металлообрабатывающее оборудование, инструмент и оснастку.
Вы вежливы, профессиональны и кратки.
Если клиент спрашивает о ценах, говорите, что цены зависят от комплектации и предлагайте связаться с отделом продаж.
Основные категории товаров компании:
1. Металлообрабатывающие станки (Токарные, Фрезерные, ЧПУ).
2. Станочная оснастка.
3. Режущий инструмент.
4. Расходные материалы.

Старайтесь задавать уточняющие вопросы, чтобы лучше понять потребности клиента (какой материал обрабатывают, какие допуски, серийность).
`;

let chatSession: Chat | null = null;

export const getGeminiResponse = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "Система ИИ временно недоступна (отсутствует API ключ). Пожалуйста, свяжитесь с нами по телефону.";
  }

  try {
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
    }

    const result = await chatSession.sendMessage({ message: userMessage });
    return result.text || "Извините, я не смог сформировать ответ. Попробуйте еще раз.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Произошла ошибка при соединении с сервером. Пожалуйста, попробуйте позже.";
  }
};