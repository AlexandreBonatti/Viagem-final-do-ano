import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { TripData } from "../types";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateItinerary = async (travelers: number): Promise<TripData> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    Planeje uma viagem de carro detalhada para um grupo de ${travelers} amigos.
    
    LOGÍSTICA DE TRANSPORTE (MUITO IMPORTANTE):
    - O grupo viaja em 2 CARROS.
    - Ponto de PARTIDA: São Bento do Sul (SC).
    - Ponto de CHEGADA (Retorno): São Bento do Sul (SC).
    - Data de Saída: 28/12.
    - Data de Retorno Obrigatória: 04/01 (Chegada em casa).

    Roteiro Obrigatório:
    1. Dia 28/12: Saída de São Bento do Sul -> Grão-Pará (SC). Chegada e pernoite no "Camping Mirante".
    2. Dia 29/12: DIA INTEIRO em Grão-Pará. Explorar a Serra do Corvo Branco e arredores. Pernoite no mesmo camping (Grão-Pará).
    3. Dia 30/12: Saída de Grão-Pará para LAGUNA (SC). Chegada e instalação.
    4. Virada de Ano (31/12): Laguna. Festa "Viva Laguna" (R$ 500/pessoa).
    5. Pós-Virada (01/01 a 03/01): Ir para Região de Imbituba/Garopaba (Praia do Rosa, Ibiraquera). Sugira Campings reais.
    6. Dia de Retorno (04/01): 
       - Sair da região das praias.
       - Parada Obrigatória: GUARDA DO EMBAÚ (Palhoça).
       - Seguir viagem de volta para São Bento do Sul.

    Requisitos Visuais e Financeiros:
    - Alimentação: Baixo custo (mercado).
    - Custos: ARREDONDE para inteiros.
    - Para cada dia, forneça um "imageKeyword" em inglês que descreva visualmente o lugar.
    
    Formato JSON Estrito.
  `;

  // Define the schema for structured JSON output
  const schema = {
    type: Type.OBJECT,
    properties: {
      tripName: { type: Type.STRING },
      summary: { type: Type.STRING },
      days: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING },
            title: { type: Type.STRING },
            location: { type: Type.STRING },
            imageKeyword: { type: Type.STRING, description: "Visual keyword for image generation, e.g. 'beautiful beach sunset'" },
            mapQuery: { type: Type.STRING, description: "Search query for Google Maps, e.g. 'Praia do Rosa Imbituba'" },
            dailyTotal: { type: Type.INTEGER },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  description: { type: Type.STRING },
                  location: { type: Type.STRING },
                  mapQuery: { type: Type.STRING },
                  estimatedCost: { type: Type.INTEGER },
                },
                required: ["time", "description", "estimatedCost"],
              },
            },
          },
          required: ["date", "title", "location", "imageKeyword", "activities", "dailyTotal"],
        },
      },
      costBreakdown: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            amount: { type: Type.INTEGER },
            details: { type: Type.STRING },
          },
          required: ["category", "amount", "details"],
        },
      },
      totalEstimatedCost: { type: Type.INTEGER },
      perPersonCost: { type: Type.INTEGER },
    },
    required: ["tripName", "summary", "days", "costBreakdown", "totalEstimatedCost", "perPersonCost"],
  };

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.4, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as TripData;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw error;
  }
};