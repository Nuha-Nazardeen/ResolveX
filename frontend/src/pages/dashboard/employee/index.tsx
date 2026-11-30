import { useQuery } from '@tanstack/react-query';
import DashboardView from '../../../components/dashboard/DashboardView';
import { api } from '../../../services/api';

export function useTickets() {
  return useQuery({
    queryKey: ['tickets'],
    queryFn: api.tickets,
  });
}

export function EmployeeDashboard() {
  const { data = [] } = useTickets();
  return (
    <DashboardView
      title="Employee dashboard"
      sub="Your IT support requests"
      tickets={data}
      stats={[
        ['My requests', data.length],
        ['Open', data.filter((t) => t.status === 'OPEN').length],
        ['In progress', data.filter((t) => t.status === 'IN_PROGRESS').length],
        [
          'Resolved',
          data.filter((t) => ['RESOLVED', 'CLOSED'].includes(t.status)).length,
          'text-emerald-700',
        ],
      ]}
    />
  );
}
