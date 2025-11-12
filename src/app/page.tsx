"use client";

import { useState } from "react";
import type * as z from "zod";

import { useToast } from "@/hooks/use-toast";
import { analyzeSentiment } from "@/ai/flows/analyze-text-input-sentiment";
import { generateSentimentBasedInsights } from "@/ai/flows/generate-sentiment-based-insights";
import type { AnalysisResult } from "@/lib/types";

import SentimentForm from "@/components/vibe-check/sentiment-form";
import SentimentResult from "@/components/vibe-check/sentiment-result";
import SentimentHistory from "@/components/vibe-check/sentiment-history";
import LoadingSkeleton from "@/components/vibe-check/loading-skeleton";

const formSchema = z.object({
  text: z.string().min(10, {
    message: "Please enter at least 10 characters to analyze.",
  }).max(5000, {
      message: "Text cannot be longer than 5000 characters."
  }),
});

export default function VibeCheckPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalysis = async (values: z.infer<typeof formSchema>): Promise<boolean> => {
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const sentimentResult = await analyzeSentiment({ text: values.text });
      const insightsResult = await generateSentimentBasedInsights({
        text: values.text,
        sentiment: sentimentResult.sentiment,
        confidenceScore: sentimentResult.confidence,
      });

      const newResult: AnalysisResult = {
        ...sentimentResult,
        ...insightsResult,
        text: values.text,
        timestamp: new Date().toISOString(),
      };
      
      setAnalysisResult(newResult);
      setHistory(prevHistory => [newResult, ...prevHistory]);
      return true;
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with our AI. Please try again later.",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">VibeCheck</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Instantly analyze the sentiment of your text with AI-powered insights.
            </p>
          </header>

          <SentimentForm onSubmit={handleAnalysis} isLoading={isLoading} />

          {isLoading && <LoadingSkeleton />}

          {analysisResult && !isLoading && <SentimentResult result={analysisResult} />}

          {history.length > 0 && <SentimentHistory history={history} />}
        </div>
      </main>
    </div>
  );
}
