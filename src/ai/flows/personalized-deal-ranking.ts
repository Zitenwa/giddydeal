'use server';

/**
 * @fileOverview Personalized deal ranking flow.
 *
 * - personalizedDealRanking - A function that ranks deals based on user preferences.
 * - PersonalizedDealRankingInput - The input type for the personalizedDealRanking function.
 * - PersonalizedDealRankingOutput - The return type for the personalizedDealRanking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedDealRankingInputSchema = z.object({
  userPreferences: z.object({
    preferredCategories: z.array(z.string()).describe('List of preferred deal categories for the user.'),
    discountVsPremium: z
      .string()
      .describe('Preference for discount vs premium deals (e.g., discount, premium, balanced).'),
    pastInteractions: z.array(z.string()).describe('History of user interactions with previous deals (e.g., deal IDs).'),
  }).describe('The user preferences object.'),
  deals: z.array(z.object({
    dealId: z.string().describe('Unique identifier for the deal.'),
    merchantName: z.string().describe('Name of the merchant offering the deal.'),
    category: z.string().describe('Category of the deal.'),
    price: z.number().describe('Price of the deal.'),
    discount: z.number().describe('Discount percentage of the deal.'),
    rating: z.number().describe('Rating of the deal.'),
    availability: z.string().describe('Availability details of the deal.'),
  })).describe('Array of deal objects to be ranked.'),
});
export type PersonalizedDealRankingInput = z.infer<typeof PersonalizedDealRankingInputSchema>;

const RankedDealSchema = z.object({
  dealId: z.string().describe('Unique identifier for the deal.'),
  rank: z.number().describe('The personalized rank of the deal for the user.'),
  reason: z.string().describe('The reason for the deal being ranked this way.')
});

const PersonalizedDealRankingOutputSchema = z.array(RankedDealSchema).describe('A list of deals ranked based on user preferences.');
export type PersonalizedDealRankingOutput = z.infer<typeof PersonalizedDealRankingOutputSchema>;

export async function personalizedDealRanking(input: PersonalizedDealRankingInput): Promise<PersonalizedDealRankingOutput> {
  return personalizedDealRankingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedDealRankingPrompt',
  input: {schema: PersonalizedDealRankingInputSchema},
  output: {schema: PersonalizedDealRankingOutputSchema},
  prompt: `You are an expert deal ranker, ranking deals according to user preferences.

  User Preferences:
  Preferred Categories: {{userPreferences.preferredCategories}}
  Discount vs Premium Preference: {{userPreferences.discountVsPremium}}
  Past Interactions: {{userPreferences.pastInteractions}}

  Deals:
  {{#each deals}}
  Deal ID: {{this.dealId}}
  Merchant Name: {{this.merchantName}}
  Category: {{this.category}}
  Price: {{this.price}}
  Discount: {{this.discount}}
  Rating: {{this.rating}}
  Availability: {{this.availability}}
  ---
  {{/each}}

  Rank the deals based on the user's preferences, providing a rank (lower is better) and a brief reason for the ranking for each deal.
  Ensure the returned result is a JSON array of RankedDeal objects.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const personalizedDealRankingFlow = ai.defineFlow(
  {
    name: 'personalizedDealRankingFlow',
    inputSchema: PersonalizedDealRankingInputSchema,
    outputSchema: PersonalizedDealRankingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
