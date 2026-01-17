
import { GoogleGenAI, Type } from "@google/genai";
import { Subject, Difficulty, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateQuizQuestions(subject: Subject, difficulty: Difficulty, topic: string): Promise<Question[]> {
  const levelText = difficulty === Difficulty.BASIC ? '基础（适合巩固课本知识）' : '拔高（具有挑战性，包含逻辑推理或深度理解）';
  
  const prompt = `
    请为中国小学三年级上学期的学生生成5道练习题。
    科目：${subject}
    主题：${topic}
    难度：${levelText}
    
    如果是数学，请确保符合三年级上册大纲（如测量、万以内加减、倍数、多位数乘一位数、周长、分数初步）。
    如果是语文，请包含拼音、部首、近反义词、成语或古诗填空。
    如果是英语，请符合PEP人教版或类似主流教材三年级上册。
    
    请以JSON格式返回。
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: 'Exactly 4 choices'
            },
            correctAnswer: { type: Type.INTEGER, description: 'Index 0-3' },
            explanation: { type: Type.STRING }
          },
          required: ["id", "question", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse AI response", error);
    return [];
  }
}

export async function getLearningTip(subject: Subject, topic: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `请给一个三年级的学生讲解关于"${subject}"中"${topic}"的一个学习小窍门或核心知识点。要求语言童趣、生动、通俗易懂。150字以内。`,
  });
  return response.text || "加油学习哦！";
}
