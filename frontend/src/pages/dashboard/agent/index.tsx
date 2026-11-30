import DashboardView from '../../../components/dashboard/DashboardView';
import { useTickets } from '../employee';

export function AgentDashboard() {
  const { data = [] } = useTickets();
  return (
    <DashboardView
      title="Support agent dashboard"
      sub="Assigned and active support tickets"
      tickets={data}
      stats={[
        ['Total queue', data.length],
        ['Assigned', data.filter((t) => t.status === 'ASSIGNED').length],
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
