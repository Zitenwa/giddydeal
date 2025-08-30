// This is a Genkit flow that suggests relevant filter combinations for deals based on user preferences and common queries.
'use server';

/**
 * @fileOverview A filter suggestion AI agent.
 *
 * - suggestFilters - A function that suggests relevant filter combinations based on user preferences and common queries.
 * - SuggestFiltersInput - The input type for the suggestFilters function.
 * - SuggestFiltersOutput - The return type for the suggestFilters function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFiltersInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('The user preferences for deals, including categories and promotion types.'),
  commonQueries: z.string().describe('Common filter queries from other users.'),
});
export type SuggestFiltersInput = z.infer<typeof SuggestFiltersInputSchema>;

const SuggestFiltersOutputSchema = z.object({
  suggestedFilters: z
    .array(z.string())
    .describe('An array of suggested filter combinations based on user preferences and common queries.'),
});
export type SuggestFiltersOutput = z.infer<typeof SuggestFiltersOutputSchema>;

export async function suggestFilters(input: SuggestFiltersInput): Promise<SuggestFiltersOutput> {
  return suggestFiltersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFiltersPrompt',
  input: {schema: SuggestFiltersInputSchema},
  output: {schema: SuggestFiltersOutputSchema},
  prompt: `You are an AI assistant that suggests relevant filter combinations for deals.

  Based on the user's preferences and common queries from other users, suggest filter combinations that the user might find useful.
  Return the suggestions as a list of strings.

  User Preferences: {{{userPreferences}}}
  Common Queries: {{{commonQueries}}}
  Suggestions:`, // Fixed typo here
});

const suggestFiltersFlow = ai.defineFlow(
  {
    name: 'suggestFiltersFlow',
    inputSchema: SuggestFiltersInputSchema,
    outputSchema: SuggestFiltersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
