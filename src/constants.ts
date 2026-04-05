import { Case, Officer } from './types';

export const MOCK_OFFICERS: Officer[] = [
  {
    id: '1',
    name: 'John Miller',
    rank: 'Captain',
    badgeNumber: 'CPT-4421',
    status: 'On Duty',
    department: 'Homicide',
    avatar: 'https://i.pravatar.cc/150?u=john',
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    rank: 'Detective',
    badgeNumber: 'DET-8892',
    status: 'On Duty',
    department: 'Cyber Crime',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '3',
    name: 'Robert Wilson',
    rank: 'Sergeant',
    badgeNumber: 'SGT-1123',
    status: 'Off Duty',
    department: 'Patrol',
    avatar: 'https://i.pravatar.cc/150?u=robert',
  },
];

export const MOCK_CASES: Case[] = [
  {
    id: 'CASE-001',
    title: 'Downtown Bank Robbery',
    description: 'Armed robbery reported at Central Bank. Suspects fled in a black SUV.',
    status: 'Under Investigation',
    priority: 'High',
    officerId: '1',
    dateReported: '2024-03-15',
    category: 'Robbery',
  },
  {
    id: 'CASE-002',
    title: 'Traffic Accident - 5th Ave',
    description: 'Minor collision between two vehicles. No injuries reported.',
    status: 'Closed',
    priority: 'Low',
    officerId: '3',
    dateReported: '2024-03-14',
    category: 'Traffic',
  },
  {
    id: 'CASE-003',
    title: 'Missing Person - Emily Doe',
    description: '15-year-old female missing since yesterday evening.',
    status: 'Open',
    priority: 'High',
    officerId: '2',
    dateReported: '2024-03-16',
    category: 'Missing Person',
  },
];
