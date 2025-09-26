export type Report = {
  id: string;
  comment: string;
  category: string;
  details: string;
  createdAt: Date;
  status: 'pending' | 'resolved';
};

export type WashroomStatus = 'Clean' | 'Needs Attention' | 'Under Maintenance';

export type Washroom = {
  id: string;
  name: string;
  building: string;
  floor: string;
  status: WashroomStatus;
  reports: Report[];
  cleaningSchedule: string;
};
