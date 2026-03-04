import { createApiHandler } from '@genkit-ai/next';
import '@/ai/flows/explain-fraud-prediction';
import '@/ai/flows/generate-synthetic-transactions';

export const { GET, POST } = createApiHandler();
