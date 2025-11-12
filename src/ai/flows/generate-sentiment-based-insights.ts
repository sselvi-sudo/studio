// This file is intended to analyze the sentiment and generate insights accordingly.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SentimentInsightsInputSchema = z.object({
  sentiment: z
    .enum(['positive', 'negative', 'neutral'])
    .describe('The sentiment of the text.'),
  confidenceScore: z.number().describe('The confidence score of the sentiment analysis.'),
  text: z.string().describe('The input text that was analyzed.'),
});
export type SentimentInsightsInput = z.infer<typeof SentimentInsightsInputSchema>;

const SentimentInsightsOutputSchema = z.object({
  insights: z.string().describe('Helpful feedback or advice based on the sentiment.'),
});
export type SentimentInsightsOutput = z.infer<typeof SentimentInsightsOutputSchema>;

export async function generateSentimentBasedInsights(
  input: SentimentInsightsInput
): Promise<SentimentInsightsOutput> {
  return generateSentimentBasedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sentimentInsightsPrompt',
  input: {schema: SentimentInsightsInputSchema},
  output: {schema: SentimentInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide helpful feedback and advice based on sentiment analysis.

  Based on the sentiment, confidence score, and input text, generate insights for the user.

  Sentiment: {{{sentiment}}}
  Confidence Score: {{{confidenceScore}}}
  Input Text: {{{text}}}

  {% if sentiment == 'positive' %}
  Since the sentiment is positive, encourage the user to continue their positive actions and offer suggestions to maintain their momentum.
  {% elif sentiment == 'negative' %}
  Since the sentiment is negative, provide empathetic advice and suggest constructive steps to improve the situation.
  {% else %}
  Since the sentiment is neutral, offer objective insights and suggest exploring different perspectives or gathering more information.
  {% endif %}
  `,
});

const generateSentimentBasedInsightsFlow = ai.defineFlow(
  {
    name: 'generateSentimentBasedInsightsFlow',
    inputSchema: SentimentInsightsInputSchema,
    outputSchema: SentimentInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
