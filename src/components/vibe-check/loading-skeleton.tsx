import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingSkeleton() {
    return (
        <Card className="mb-8">
           <CardHeader>
               <Skeleton className="h-8 w-1/3 rounded-md" />
               <Skeleton className="h-4 w-1/4 rounded-md" />
           </CardHeader>
           <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full rounded-md" />
                <div className="flex items-start gap-4">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="w-full space-y-2">
                        <Skeleton className="h-6 w-1/4 rounded-md" />
                        <Skeleton className="h-4 w-full rounded-md" />
                        <Skeleton className="h-4 w-5/6 rounded-md" />
                    </div>
                </div>
           </CardContent>
        </Card>
    );
}
