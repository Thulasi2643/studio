import type { Washroom } from '@/lib/types';

export const initialWashrooms: Washroom[] = [
  {
    id: 'washroom-1',
    name: "Men's Washroom",
    building: 'Engineering Building',
    floor: '1st Floor, West Wing',
    status: 'Clean',
    reports: [],
    cleaningSchedule: 'Daily at 8 AM, 2 PM, 8 PM',
  },
  {
    id: 'washroom-2',
    name: "Women's Washroom",
    building: 'Library',
    floor: '2nd Floor',
    status: 'Needs Attention',
    reports: [
        {
            id: 'report-1',
            comment: 'The sink is clogged and water is not draining.',
            category: 'plumbing',
            details: 'Clogged sink, water not draining.',
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            status: 'pending'
        }
    ],
    cleaningSchedule: 'Daily at 9 AM, 3 PM',
  },
  {
    id: 'washroom-3',
    name: 'All Gender Washroom',
    building: 'Student Union',
    floor: 'Ground Floor',
    status: 'Clean',
    reports: [],
    cleaningSchedule: 'Every 4 hours, starting 7 AM',
  },
  {
    id: 'washroom-4',
    name: 'Accessible Washroom',
    building: 'Science Complex',
    floor: '3rd Floor, near elevators',
    status: 'Under Maintenance',
    reports: [],
    cleaningSchedule: 'Daily at 10 AM, 4 PM',
  },
  {
    id: 'washroom-5',
    name: "Women's Washroom",
    building: 'Arts & Humanities Hall',
    floor: '1st Floor',
    status: 'Clean',
    reports: [],
    cleaningSchedule: 'Daily at 8:30 AM, 2:30 PM',
  }
];
