import type { SentimentAnalysisOutput } from "@/ai/flows/analyze-text-input-sentiment";
import type { SentimentInsightsOutput } from "@/ai/flows/generate-sentiment-based-insights";

export type AnalysisResult = SentimentAnalysisOutput & SentimentInsightsOutput & { text: string; timestamp: string; };
