export interface Case {
  id: string;
  title: string;
  description: string;
  status: 'Open' | 'Closed' | 'Under Investigation';
  priority: 'High' | 'Medium' | 'Low';
  officerId: string;
  dateReported: string;
  category: string;
}

export interface Officer {
  id: string;
  name: string;
  rank: string;
  badgeNumber: string;
  status: 'On Duty' | 'Off Duty' | 'On Leave';
  department: string;
  avatar: string;
}

export interface Stats {
  totalCases: number;
  activeInvestigations: number;
  officersOnDuty: number;
  pendingReports: number;
}
