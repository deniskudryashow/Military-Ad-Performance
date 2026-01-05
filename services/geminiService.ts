
import { GoogleGenAI } from "@google/genai";
import { DailyData, CreativeData, SourceData } from "../types";

export const getDashboardInsights = async (
  daily: DailyData[],
  creatives: CreativeData[],
  sources: SourceData[]
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As a performance analyst, analyze these traffic metrics:
    
    1. Daily Aggregated Traffic (Last 7 samples): ${JSON.stringify(daily.slice(-7).map(d => ({ date: d.Date, imps: d.TotalImpressions, clicks: d.TotalClicks })))}
    2. Top Creatives (Impressions & CTR): ${JSON.stringify(creatives.slice(0, 5))}
    3. Traffic Sources (Impressions): ${JSON.stringify(sources.slice(0, 5))}
    
    Provide a professional analysis in markdown:
    1. Identify traffic growth/decay patterns in the aggregated project data.
    2. Highlight the creative with the best engagement efficiency (CTR) vs volume.
    3. Which traffic source provides the most visibility?
    Keep it actionable and data-focused.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.5,
        topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "AI Insights currently unavailable.";
  }
};
