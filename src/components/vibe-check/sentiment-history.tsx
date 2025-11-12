import { History } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SentimentIcon from "@/components/vibe-check/sentiment-icon";

type SentimentHistoryProps = {
  history: AnalysisResult[];
};

export default function SentimentHistory({ history }: SentimentHistoryProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold font-headline mb-4 flex items-center gap-2">
        <History className="h-6 w-6" />
        Analysis History
      </h2>
      <div className="space-y-4">
        {history.map((item) => (
          <Card key={item.timestamp} className="bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <div className="flex items-center gap-2">
                  <SentimentIcon sentiment={item.sentiment} className="h-6 w-6" />
                  <span className="capitalize">{item.sentiment} Vibe</span>
                </div>
                <time className="text-sm font-normal text-muted-foreground">
                  {new Date(item.timestamp).toLocaleString()}
                </time>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground italic truncate">"{item.text}"</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
