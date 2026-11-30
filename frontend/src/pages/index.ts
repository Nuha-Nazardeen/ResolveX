export { default as LandingPage } from './landing/LandingPage';
export { default as LoginPage } from './auth/LoginPage';
export {
  AdminDashboard,
  Users,
  Agents,
  Departments,
  Categories,
  Sla,
  Reports,
  Audit,
  Settings,
} from './dashboard/admin';
export { AgentDashboard } from './dashboard/agent';
export { EmployeeDashboard, useTickets } from './dashboard/employee';
export { default as TicketDetails } from './dashboard/employee/TicketDetails';
