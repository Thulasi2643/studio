'use client';

import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitReportAction, type ActionState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { Report, Washroom } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

const initialState: ActionState = {
  status: 'idle',
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Submit Report
    </Button>
  );
}

type ReportIssueFormProps = {
  washroom: Washroom | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onReportSubmitted: (washroomId: string, report: Report) => void;
};

export function ReportIssueForm({ washroom, isOpen, onOpenChange, onReportSubmitted }: ReportIssueFormProps) {
  const [state, formAction] = useFormState(submitReportAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'success') {
      toast({
        title: 'Success',
        description: state.message,
      });
      if (washroom?.id && state.report) {
        onReportSubmitted(washroom.id, state.report);
      }
      onOpenChange(false);
      formRef.current?.reset();
    } else if (state.status === 'error') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, washroom, onOpenChange, onReportSubmitted]);

  if (!washroom) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent>
        <form action={formAction} ref={formRef} className="flex h-full flex-col">
          <SheetHeader>
            <SheetTitle>Report an Issue</SheetTitle>
            <SheetDescription>
              Report a maintenance or cleanliness issue for{' '}
              <span className="font-semibold text-foreground">{washroom.name}</span> at{' '}
              <span className="font-semibold text-foreground">{washroom.building}</span>.
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 py-4">
            <input type="hidden" name="washroomId" value={washroom.id} />
            <div className="grid gap-2">
              <Label htmlFor="comment">Describe the issue</Label>
              <Textarea
                id="comment"
                name="comment"
                placeholder="e.g., 'The second stall from the left has a broken lock and the paper towel dispenser is empty.'"
                required
                rows={5}
                className="h-32"
              />
              {state.status === 'error' && state.message && !state.message.includes('AI') && (
                <p className="text-sm font-medium text-destructive">{state.message}</p>
              )}
            </div>
          </div>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Cancel</Button>
            </SheetClose>
            <SubmitButton />
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
