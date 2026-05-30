'use server';
/**
 * @fileOverview A Genkit flow for providing personalized movie recommendations.
 *
 * - personalizedMovieRecommendations - A function that generates movie recommendations based on watch history.
 * - PersonalizedMovieRecommendationsInput - The input type for the personalizedMovieRecommendations function.
 * - PersonalizedMovieRecommendationsOutput - The return type for the personalizedMovieRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMovieRecommendationsInputSchema = z.object({
  watchHistory: z
    .array(z.string())
    .describe('A list of movie titles the user has watched.'),
  moodOrTheme: z
    .string()
    .optional()
    .describe(
      'An optional theme or mood the user is looking for (e.g., "mind-bending sci-fi", "uplifting comedy").'
    ),
});
export type PersonalizedMovieRecommendationsInput = z.infer<
  typeof PersonalizedMovieRecommendationsInputSchema
>;

const PersonalizedMovieRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        title: z.string().describe('The title of the recommended movie.'),
        reason: z
          .string()
          .describe('A short reason why the movie is recommended.'),
      })
    )
    .describe('A list of recommended movies with a short explanation for each recommendation.'),
});
export type PersonalizedMovieRecommendationsOutput = z.infer<
  typeof PersonalizedMovieRecommendationsOutputSchema
>;

export async function personalizedMovieRecommendations(
  input: PersonalizedMovieRecommendationsInput
): Promise<PersonalizedMovieRecommendationsOutput> {
  return personalizedMovieRecommendationsFlow(input);
}

const recommendationsPrompt = ai.definePrompt({
  name: 'personalizedMovieRecommendationsPrompt',
  input: {schema: PersonalizedMovieRecommendationsInputSchema},
  output: {schema: PersonalizedMovieRecommendationsOutputSchema},
  prompt: `You are a movie recommendation AI. Based on the user's watch history, suggest new movies that they might enjoy.
If a mood or theme is provided, prioritize recommendations that fit that criteria. Provide a short reason for each recommendation.

User's Watch History:
{{#each watchHistory}}- {{{this}}}
{{/each}}

{{#if moodOrTheme}}
Desired Mood/Theme: {{{moodOrTheme}}}
{{/if}}

Please recommend 3-5 movies. Format your response as a JSON array of objects, each with a 'title' and 'reason' field.`,
});

const personalizedMovieRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedMovieRecommendationsFlow',
    inputSchema: PersonalizedMovieRecommendationsInputSchema,
    outputSchema: PersonalizedMovieRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await recommendationsPrompt(input);
    return output!;
  }
);
