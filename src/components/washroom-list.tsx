'use client';

import { useState } from 'react';
import { initialWashrooms } from '@/lib/data';
import type { Report, Washroom, WashroomStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Wrench, Sparkles, Clock, AlertTriangle, CheckCircle, Info, Droplet, Zap } from 'lucide-react';
import { ReportIssueForm } from './report-issue-form';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const statusConfig: {
  [key in WashroomStatus]: {
    icon: React.ElementType;
    badgeClassName: string;
  };
} = {
  'Clean': { icon: CheckCircle, badgeClassName: 'bg-accent/20 text-accent-foreground border-accent/30' },
  'Needs Attention': { icon: AlertTriangle, badgeClassName: 'bg-destructive/10 text-destructive border-destructive/20' },
  'Under Maintenance': { icon: Wrench, badgeClassName: 'bg-primary/20 text-primary-foreground border-primary/30' },
};

const categoryIcons: { [key: string]: React.ElementType } = {
  plumbing: Droplet,
  cleanliness: Sparkles,
  electrical: Zap,
  other: Info,
};

function WashroomCard({ washroom, onReportIssue }: { washroom: Washroom; onReportIssue: (washroom: Washroom) => void; }) {
  const config = statusConfig[washroom.status];
  const Icon = config.icon;

  return (
    <Card className="flex flex-col transition-all hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="font-headline">{washroom.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1">
                <MapPin className="h-4 w-4" />
                {washroom.building}, {washroom.floor}
              </CardDescription>
            </div>
            <Badge variant="outline" className={cn("flex items-center gap-2 whitespace-nowrap", config.badgeClassName)}>
              <Icon className="h-3 w-3" />
              <span>{washroom.status}</span>
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
         <div className="text-sm text-muted-foreground space-y-2">
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Cleaning: {washroom.cleaningSchedule}</span>
            </div>
            {washroom.reports.length > 0 && (
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1" className="border-b-0">
                        <AccordionTrigger className="text-sm py-2 hover:no-underline [&[data-state=open]>svg]:text-primary">
                            {washroom.reports.length} pending report(s)
                        </AccordionTrigger>
                        <AccordionContent>
                           <ul className="space-y-3 pt-2">
                             {washroom.reports.map(report => {
                               const CategoryIcon = categoryIcons[report.category] || Info;
                               return (
                                <li key={report.id} className="text-xs p-3 bg-muted/50 rounded-lg border">
                                    <p className="font-semibold flex items-center gap-2">
                                        <CategoryIcon className="h-4 w-4 text-primary"/>
                                        <span className="capitalize">{report.category}:</span> {report.details}
                                    </p>
                                    <p className="text-muted-foreground pt-1 italic">"{report.comment}"</p>
                                    <p className="text-right text-muted-foreground/80 mt-2 text-[10px]">
                                        Reported on {format(report.createdAt, "MMM d, h:mm a")}
                                    </p>
                                </li>
                               );
                             })}
                           </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={() => onReportIssue(washroom)} className="w-full">
          <Wrench className="mr-2 h-4 w-4" /> Report an Issue
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function WashroomList() {
  const [washrooms, setWashrooms] = useState<Washroom[]>(initialWashrooms);
  const [selectedWashroom, setSelectedWashroom] = useState<Washroom | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleReportIssue = (washroom: Washroom) => {
    setSelectedWashroom(washroom);
    setIsFormOpen(true);
  };

  const handleReportSubmitted = (washroomId: string, newReport: Report) => {
    setWashrooms(prevWashrooms =>
      prevWashrooms.map(w =>
        w.id === washroomId
          ? { ...w, status: 'Needs Attention' as WashroomStatus, reports: [newReport, ...w.reports] }
          : w
      )
    );
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {washrooms.map(washroom => (
          <WashroomCard key={washroom.id} washroom={washroom} onReportIssue={handleReportIssue} />
        ))}
      </div>
      <ReportIssueForm
        washroom={selectedWashroom}
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onReportSubmitted={handleReportSubmitted}
      />
    </>
  );
}
