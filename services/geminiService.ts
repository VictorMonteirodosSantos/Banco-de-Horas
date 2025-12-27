
import { GoogleGenAI } from "@google/genai";
import { TimeEntry, Goals } from "../types";

export const analyzeProductivity = async (entries: TimeEntry[], goals: Goals) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const weeklyTotal = entries.reduce((acc, curr) => acc + curr.hours, 0);
  
  const prompt = `
    Aja como um coach de produtividade minimalista. Analise os seguintes dados:
    - Meta Semanal: ${goals.weekly}h
    - Meta Mensal: ${goals.monthly}h
    - Horas registradas: ${weeklyTotal}h

    REGRAS CRÍTICAS:
    1. Responda em no MÁXIMO 2 linhas curtas.
    2. Seja motivador e direto.
    3. Use português.
    4. Não use saudações longas.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao analisar com Gemini:", error);
    return "Continue focado nas suas metas. Cada hora conta!";
  }
};
