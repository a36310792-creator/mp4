'use server';
/**
 * @fileOverview A Genkit flow for semantic movie search.
 *
 * - semanticMovieSearch - A function that processes natural language movie search queries.
 * - SemanticMovieSearchInput - The input type for the semanticMovieSearch function.
 * - SemanticMovieSearchOutput - The return type for the semanticMovieSearch function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SemanticMovieSearchInputSchema = z
  .string()
  .describe('A natural language query for searching movies (e.g., "gritty detective stories from the 90s", "uplifting animated movies for the family").');
export type SemanticMovieSearchInput = z.infer<typeof SemanticMovieSearchInputSchema>;

const SemanticMovieSearchOutputSchema = z.object({
  genres: z
    .array(z.string())
    .describe('A list of identified genres from the query (e.g., "action", "sci-fi", "drama"). Can be empty.'),
  keywords: z
    .array(z.string())
    .describe('A list of descriptive keywords or themes extracted from the query (e.g., "gritty", "mind-bending", "uplifting"). Can be empty.'),
  mood: z
    .array(z.string())
    .describe('A list of mood-related descriptors from the query (e.g., "dark", "epic", "lighthearted"). Can be empty.'),
  timePeriod: z
    .string()
    .optional()
    .describe('The time period or decade mentioned in the query (e.g., "90s", "80s", "modern"). Can be undefined.'),
  audience: z
    .array(z.string())
    .optional()
    .describe('The intended audience specified in the query (e.g., "family", "adults", "kids"). Can be undefined.'),
});
export type SemanticMovieSearchOutput = z.infer<typeof SemanticMovieSearchOutputSchema>;

export async function semanticMovieSearch(input: SemanticMovieSearchInput): Promise<SemanticMovieSearchOutput> {
  return semanticMovieSearchFlow(input);
}

const semanticMovieSearchPrompt = ai.definePrompt({
  name: 'semanticMovieSearchPrompt',
  input: { schema: SemanticMovieSearchInputSchema },
  output: { schema: SemanticMovieSearchOutputSchema },
  prompt: `You are an AI assistant that parses natural language movie search queries into structured data.

Extract the following information from the user's query:
- 'genres': A list of movie genres (e.g., action, drama, sci-fi, horror, anime, thriller).
- 'keywords': A list of descriptive keywords or themes.
- 'mood': A list of mood-related descriptors.
- 'timePeriod': The specific time period or decade (e.g., 90s, 80s, modern).
- 'audience': The intended audience (e.g., family, adults, kids).

If a category is not explicitly mentioned or clearly implied, return an empty array for lists or omit the field for optional strings.

Query: {{{input}}}`,
});

const semanticMovieSearchFlow = ai.defineFlow(
  {
    name: 'semanticMovieSearchFlow',
    inputSchema: SemanticMovieSearchInputSchema,
    outputSchema: SemanticMovieSearchOutputSchema,
  },
  async (input) => {
    const { output } = await semanticMovieSearchPrompt(input);
    return output!;
  },
);
