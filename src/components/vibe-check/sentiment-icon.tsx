import { Frown, Meh, Smile } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import { cn } from "@/lib/utils";

type SentimentIconProps = {
    sentiment: AnalysisResult['sentiment'];
    className?: string;
}

const sentimentMap = {
    positive: {
        icon: Smile,
        color: "text-positive",
    },
    negative: {
        icon: Frown,
        color: "text-negative",
    },
    neutral: {
        icon: Meh,
        color: "text-muted-foreground",
    },
};


export default function SentimentIcon({ sentiment, className }: SentimentIconProps) {
    const { icon: Icon, color } = sentimentMap[sentiment] || sentimentMap.neutral;
    
    return <Icon className={cn(color, className)} />;
}
