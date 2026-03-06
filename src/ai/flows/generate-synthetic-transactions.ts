'use server';
/**
 * @fileOverview A Genkit flow for generating diverse and realistic synthetic transaction data,
 * including specific types of fraudulent scenarios, based on a natural language prompt.
 *
 * - generateSyntheticTransactions - A function that generates synthetic transactions.
 * - GenerateSyntheticTransactionsInput - The input type for the generateSyntheticTransactions function.
 * - GenerateSyntheticTransactionsOutput - The return type for the generateSyntheticTransactions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SyntheticTransactionSchema = z.object({
  cardId: z.string().describe('A masked credit card ID, e.g., "**** **** **** 1234"'),
  userId: z.string().nullable().describe('The ID of the user associated with the transaction, or null for anonymous.'),
  amount: z.number().describe('The transaction amount.'),
  currency: z.string().describe('The currency of the transaction (e.g., "USD", "EUR").'),
  time: z.string().datetime().describe('The transaction timestamp in ISO 8601 format.'),
  location: z.string().describe('The location where the transaction occurred (e.g., "London, UK", "Online").'),
  merchantCategory: z.string().describe('The category of the merchant (e.g., "Groceries", "Online Retail", "Travel", "Electronics").'),
  rawFeatures: z.record(z.union([z.string(), z.number(), z.boolean()])).describe('Placeholder for raw features used by the model, as a key-value object.'),
});

export type SyntheticTransaction = z.infer<typeof SyntheticTransactionSchema>;

const GenerateSyntheticTransactionsInputSchema = z.object({
  prompt: z.string().describe('A natural language description of the synthetic transaction scenarios to generate.'),
  count: z.number().min(1).max(50).describe('The number of transactions to generate.'),
});
export type GenerateSyntheticTransactionsInput = z.infer<typeof GenerateSyntheticTransactionsInputSchema>;

const GenerateSyntheticTransactionsOutputSchema = z.array(SyntheticTransactionSchema).describe('An array of generated synthetic credit card transactions.');
export type GenerateSyntheticTransactionsOutput = z.infer<typeof GenerateSyntheticTransactionsOutputSchema>;

export async function generateSyntheticTransactions(input: GenerateSyntheticTransactionsInput): Promise<GenerateSyntheticTransactionsOutput> {
  return generateSyntheticTransactionsFlow(input);
}

const transactionGenerationPrompt = ai.definePrompt({
  name: 'transactionGenerationPrompt',
  input: {schema: GenerateSyntheticTransactionsInputSchema},
  output: {schema: GenerateSyntheticTransactionsOutputSchema},
  prompt: `You are a data generation assistant specializing in financial transactions.\nYour task is to generate an array of synthetic credit card transactions based on the user's request.\n\nEach transaction in the array must include the following fields:\n- \`cardId\`: A masked credit card ID (e.g., "**** **** **** 1234").\n- \`userId\`: The ID of the user associated with the transaction, or null for anonymous. Use distinct user IDs where appropriate.\n- \`amount\`: The transaction amount, a numeric value.\n- \`currency\`: The currency of the transaction (e.g., "USD", "EUR", "GBP").\n- \`time\`: The transaction timestamp in ISO 8601 format (e.g., "2023-10-26T10:30:00Z"). Ensure times are recent.\n- \`location\`: The location where the transaction occurred (e.g., "London, UK", "New York, USA", "Online Store").\n- \`merchantCategory\`: The category of the merchant (e.g., "Groceries", "Online Retail", "Travel", "Electronics", "Gambling", "International Wire Transfer").\n- \`rawFeatures\`: A JSON object representing placeholder raw features used by the fraud detection model. This can be simple, for example, \`{ "feature_a": 0.1, "feature_b": 150, "is_international": true }\`.\n\nBe creative and generate a diverse set of transactions. Crucially, interpret the user's prompt to include a mix of legitimate and specific types of fraudulent scenarios (e.g., high-value international transactions, multiple small transactions in quick succession from different locations, transactions during unusual hours, unusual merchant categories).\n\nRespond ONLY with a JSON array conforming to the specified structure. Do not include any additional text or formatting outside the JSON.\n\nUser request: Generate {{{count}}} transactions based on the following scenarios: {{{prompt}}}\n`,
});

const generateSyntheticTransactionsFlow = ai.defineFlow(
  {
    name: 'generateSyntheticTransactionsFlow',
    inputSchema: GenerateSyntheticTransactionsInputSchema,
    outputSchema: GenerateSyntheticTransactionsOutputSchema,
  },
  async (input) => {
    const {output} = await transactionGenerationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate synthetic transactions.');
    }
    return output;
  }
);
