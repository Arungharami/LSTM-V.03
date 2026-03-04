'use server';
/**
 * @fileOverview A Genkit flow for generating natural language explanations of credit card fraud predictions.
 *
 * - explainFraudPrediction - A function that provides a natural language explanation for a fraud prediction.
 * - ExplainFraudPredictionInput - The input type for the explainFraudPrediction function.
 * - ExplainFraudPredictionOutput - The return type for the explainFraudPrediction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainFraudPredictionInputSchema = z.object({
  transactionId: z.string().describe('The unique identifier for the transaction.'),
  amount: z.number().describe('The transaction amount.'),
  currency: z.string().describe('The currency of the transaction.'),
  merchantCategory: z.string().describe('The category of the merchant.'),
  fraudProbability: z.number().describe('The model-predicted probability of fraud (0-1).'),
  isFraud: z.boolean().describe('Whether the transaction was flagged as fraudulent by the model.'),
  explanations: z
    .record(z.string(), z.number())
    .describe('An object containing feature names and their contribution scores to the fraud prediction.'),
});
export type ExplainFraudPredictionInput = z.infer<typeof ExplainFraudPredictionInputSchema>;

const ExplainFraudPredictionOutputSchema = z.string().describe('A natural language explanation of the fraud prediction.');
export type ExplainFraudPredictionOutput = z.infer<typeof ExplainFraudPredictionOutputSchema>;

export async function explainFraudPrediction(input: ExplainFraudPredictionInput): Promise<ExplainFraudPredictionOutput> {
  return explainFraudPredictionFlow(input);
}

const explainFraudPredictionPrompt = ai.definePrompt({
  name: 'explainFraudPredictionPrompt',
  input: { schema: ExplainFraudPredictionInputSchema },
  output: { schema: ExplainFraudPredictionOutputSchema },
  prompt: `You are an AI assistant specialized in explaining credit card fraud predictions.
Your goal is to provide a concise, natural language explanation for why a transaction was flagged as potentially fraudulent, based on the provided data.

Transaction Details:
- Transaction ID: {{{transactionId}}}
- Amount: {{{amount}}} {{{currency}}}
- Merchant Category: {{{merchantCategory}}}
- Fraud Probability: {{{fraudProbability}}}
- Flagged as Fraud: {{{isFraud}}}

Feature Contributions to Fraud Prediction (positive values increase fraud likelihood, negative values decrease it):
{{#each explanations}}
- {{ @key }}: {{this}}
{{/each}}

Based on the above information, provide a natural language explanation for the fraud prediction. Focus on the most significant features that influenced the model's decision and clearly articulate why the transaction was or was not flagged as fraudulent. The explanation should be suitable for a fraud analyst to understand quickly.`,
});

const explainFraudPredictionFlow = ai.defineFlow(
  {
    name: 'explainFraudPredictionFlow',
    inputSchema: ExplainFraudPredictionInputSchema,
    outputSchema: ExplainFraudPredictionOutputSchema,
  },
  async (input) => {
    const { output } = await explainFraudPredictionPrompt(input);
    return output!;
  }
);
