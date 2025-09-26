'use server';

/**
 * @fileOverview This file defines a Genkit flow to categorize cleanliness reports using GenAI.
 *
 * - `categorizeCleanlinessReport` - A function that takes a free-form text comment and categorizes the issue, extracting key details.
 * - `CategorizeCleanlinessReportInput` - The input type for the `categorizeCleanlinessReport` function.
 * - `CategorizeCleanlinessReportOutput` - The return type for the `categorizeCleanlinessReport` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeCleanlinessReportInputSchema = z.object({
  comment: z.string().describe('The user-provided comment describing the cleanliness issue.'),
});
export type CategorizeCleanlinessReportInput = z.infer<typeof CategorizeCleanlinessReportInputSchema>;

const CategorizeCleanlinessReportOutputSchema = z.object({
  category: z
    .string()
    .describe(
      'The category of the cleanliness issue (e.g., plumbing, cleanliness, electrical, other).'
    ),
  details: z.string().describe('Key details extracted from the comment for maintenance.'),
});
export type CategorizeCleanlinessReportOutput = z.infer<typeof CategorizeCleanlinessReportOutputSchema>;

export async function categorizeCleanlinessReport(
  input: CategorizeCleanlinessReportInput
): Promise<CategorizeCleanlinessReportOutput> {
  return categorizeCleanlinessReportFlow(input);
}

const categorizeCleanlinessReportPrompt = ai.definePrompt({
  name: 'categorizeCleanlinessReportPrompt',
  input: {schema: CategorizeCleanlinessReportInputSchema},
  output: {schema: CategorizeCleanlinessReportOutputSchema},
  prompt: `You are an AI assistant tasked with categorizing cleanliness reports and extracting key details for maintenance.

  Analyze the following user comment and determine the most appropriate category and extract specific details related to the issue.

  Comment: {{{comment}}}

  Category: (plumbing, cleanliness, electrical, other)
  Details:`, //Instructs the LLM to output the category and specific details.
});

const categorizeCleanlinessReportFlow = ai.defineFlow(
  {
    name: 'categorizeCleanlinessReportFlow',
    inputSchema: CategorizeCleanlinessReportInputSchema,
    outputSchema: CategorizeCleanlinessReportOutputSchema,
  },
  async input => {
    const {output} = await categorizeCleanlinessReportPrompt(input);
    return output!;
  }
);
