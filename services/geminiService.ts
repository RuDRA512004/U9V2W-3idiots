import { GoogleGenAI, Type } from "@google/genai";
import { Analysis, Sentiment, JournalEntry } from '../types';

// Fix: Correctly initialize GoogleGenAI according to guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    sentiment: {
      type: Type.STRING,
      description: 'The overall sentiment of the journal entry. Must be one of: "Positive", "Neutral", "Negative".'
    },
    summary: {
      type: Type.STRING,
      description: 'A poetic and concise one-line summary of the journal entry.'
    },
    emotion: {
        type: Type.STRING,
        description: 'The primary emotion detected in the text (e.g., Joy, Sadness, Anger, Hope, Anxiety).'
    },
    keywords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'An array of 3-5 main keywords or topics from the entry.'
    }
  },
  // Fix: Used 'propertyOrdering' instead of 'required' to conform to documentation examples.
  propertyOrdering: ["sentiment", "summary", "emotion", "keywords"]
};

export const analyzeJournalEntry = async (text: string): Promise<Analysis> => {
  try {
    const prompt = `Analyze the following journal entry. Provide a detailed analysis based on the schema.

Journal Entry:
---
${text}
---

Your response must be a valid JSON object matching the provided schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
      },
    });

    const jsonString = response.text;
    const parsedJson = JSON.parse(jsonString);

    // Validate sentiment value
    const sentimentStr = parsedJson.sentiment;
    const sentiment: Sentiment = Object.values(Sentiment).includes(sentimentStr as Sentiment)
      ? sentimentStr as Sentiment
      : Sentiment.NEUTRAL;

    return {
      sentiment: sentiment,
      summary: parsedJson.summary || "No summary available.",
      emotion: parsedJson.emotion || "Unknown",
      keywords: parsedJson.keywords || [],
    };
  } catch (error) {
    console.error("Error analyzing entry with Gemini:", error);
    throw new Error("Failed to get analysis from AI.");
  }
};

export const generateInsightsSummary = async (entries: JournalEntry[], period: 'week' | 'month'): Promise<string> => {
  if (entries.length === 0) {
    return "No entries to analyze.";
  }

  const entriesText = entries
    .map(e => `On ${e.date.toLocaleDateString()}: "${e.text}"`)
    .join('\n\n');
  
  const prompt = `You are an insightful and empathetic AI journaling assistant. Analyze the following collection of a user's journal entries from the past ${period}. Your task is to provide a warm, reflective summary.

In your summary, please:
1. Identify the dominant emotions and overall mood trend.
2. Highlight any recurring themes, topics, or activities.
3. Point out any significant moments or emotional shifts.
4. Offer a gentle, encouraging reflection or a thought-provoking question based on your analysis.

Please write the summary directly to the user in the second person ('You seem to...', 'Your week was...'). Keep it concise and thoughtful, around 3-5 sentences.

Journal Entries:
---
${entriesText}
---
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating summary with Gemini:", error);
    throw new Error("Failed to get summary from AI.");
  }
};