import { Ticket } from '../../types';
import { Badge, PageHeader } from '../common/ui';

export default function DashboardView({
  title,
  sub,
  tickets,
  stats,
}: {
  title: string;
  sub?: string;
  tickets: Ticket[];
  stats: [string, string | number, string?][];
}) {
  return (
    <div>
      <PageHeader title={title} sub={sub} />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([label, value, color]) => (
          <div key={label} className="card">
            <p className="text-sm text-slate-500">{label}</p>
            <p className={`mt-2 text-3xl font-bold ${color ?? 'text-slate-900'}`}>
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="th">ID</th>
                <th className="th">Title</th>
                <th className="th">Priority</th>
                <th className="th">Status</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td className="td font-mono">{t.id}</td>
                  <td className="td">{t.title}</td>
                  <td className="td">
                    <Badge v={t.priority} />
                  </td>
                  <td className="td">
                    <Badge v={t.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
