import { config } from 'dotenv';
config();

import '@/ai/flows/merchant-analytics-summary.ts';
import '@/ai/flows/filter-suggestions-llm.ts';
import '@/ai/flows/personalized-deal-ranking.ts';