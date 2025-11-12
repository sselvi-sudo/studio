import { Lightbulb } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import SentimentIcon from "@/components/vibe-check/sentiment-icon";

type SentimentResultProps = {
  result: AnalysisResult;
};

export default function SentimentResult({ result }: SentimentResultProps) {
  return (
    <Card className="mb-8 border-accent shadow-lg animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SentimentIcon sentiment={result.sentiment} className="h-8 w-8" />
          Vibe: <span className="capitalize">{result.sentiment}</span>
        </CardTitle>
        <CardDescription>
          Confidence: {(result.confidence * 100).toFixed(0)}%
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={result.confidence * 100} className="w-full h-3 mb-6 [&>div]:bg-accent" />
        <div className="flex items-start gap-4">
          <Lightbulb className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-lg font-headline">AI Insights</h3>
            <p className="text-muted-foreground">{result.insights}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
