export type Role = 'EMPLOYEE' | 'AGENT' | 'ADMIN';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type Status = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export const STATUSES: Status[] = [
  'OPEN',
  'ASSIGNED',
  'IN_PROGRESS',
  'RESOLVED',
  'CLOSED',
];

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  department: string;
  active: boolean;
}

export interface TicketComment {
  id: number;
  user: string;
  message: string;
  at: string;
}

export interface TicketHistory {
  status: Status;
  at: string;
  by: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: Status;
  department: string;
  requester: string;
  agent: string | null;
  createdAt: string;
  slaDue: string | null;
  comments: TicketComment[];
  history: TicketHistory[];
}
