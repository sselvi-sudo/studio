"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const formSchema = z.object({
  text: z.string().min(10, {
    message: "Please enter at least 10 characters to analyze.",
  }).max(5000, {
    message: "Text cannot be longer than 5000 characters."
  }),
});

type SentimentFormProps = {
  onSubmit: (values: z.infer<typeof formSchema>) => Promise<boolean>;
  isLoading: boolean;
};

export default function SentimentForm({ onSubmit, isLoading }: SentimentFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "",
    },
  });

  const handleFormSubmit = async (values: z.infer<typeof formSchema>) => {
    const success = await onSubmit(values);
    if (success) {
      form.reset();
    }
  };

  return (
    <Card className="mb-8 shadow-lg">
      <CardHeader>
        <CardTitle>Analyze New Text</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your text here... e.g., 'I had a wonderful day!'"
                      className="min-h-[150px] text-base"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Check Vibe"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
