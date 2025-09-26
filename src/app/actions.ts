'use server';

import { z } from 'zod';
import { categorizeCleanlinessReport } from '@/ai/flows/categorize-cleanliness-reports';
import type { Report } from '@/lib/types';

const submitReportSchema = z.object({
  comment: z.string().min(10, { message: 'Comment must be at least 10 characters long.' }),
});

export type ActionState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  report?: Report;
};

export async function submitReportAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const validatedFields = submitReportSchema.safeParse({
    comment: formData.get('comment'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: validatedFields.error.flatten().fieldErrors.comment?.[0] || 'Invalid input.',
    };
  }
  
  const { comment } = validatedFields.data;

  try {
    const { category, details } = await categorizeCleanlinessReport({ comment });

    const newReport: Report = {
      id: `report-${Date.now()}`,
      comment,
      category,
      details,
      createdAt: new Date(),
      status: 'pending',
    };
    
    // In a real app, you'd save this to a database and update the washroom status.
    // For this demo, we return the created report to the client to update the state.
    
    return { 
      status: 'success', 
      message: `Report submitted! Issue categorized as '${category}'.`,
      report: newReport 
    };
  } catch (error) {
    console.error('Error submitting report:', error);
    return { 
      status: 'error', 
      message: 'AI analysis failed. Please try again.' 
    };
  }
}
