import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  Mail,
  Wrench,
  Hourglass,
  Plus,
  Newspaper,
  Images,
} from "lucide-react";
import { getDashboard } from "../../services/api/dashboardApi";
import { Card, TableSkeleton, EmptyState } from "../components/common";
import StatusBadge from "../components/StatusBadge";

const STAT_CARDS = [
  { key: "totalAppointments", label: "Total Appointments", icon: CalendarCheck, color: "bg-brand-blue" },
  { key: "pendingAppointments", label: "Pending", icon: Hourglass, color: "bg-amber-500" },
  { key: "confirmedAppointments", label: "Confirmed", icon: Clock, color: "bg-indigo-500" },
  { key: "completedAppointments", label: "Completed", icon: CheckCircle2, color: "bg-green-600" },
  { key: "newMessages", label: "New Messages", icon: Mail, color: "bg-brand-red" },
  { key: "activeServices", label: "Active Services", icon: Wrench, color: "bg-brand-navy" },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-brand-navy sm:text-2xl">Dashboard</h1>
          <p className="mt-1 text-sm text-brand-muted">An overview of your business, live from the database.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/services" className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-4 py-2 text-xs font-bold text-white">
            <Plus className="h-3.5 w-3.5" /> Add Service
          </Link>
          <Link to="/admin/blog" className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-4 py-2 text-xs font-bold text-white">
            <Newspaper className="h-3.5 w-3.5" /> Add Blog Post
          </Link>
          <Link to="/admin/gallery" className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-4 py-2 text-xs font-bold text-white">
            <Images className="h-3.5 w-3.5" /> Manage Gallery
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {STAT_CARDS.map(({ key, label, icon: Icon, color }) => (
          <Card key={key} className="flex flex-col gap-3">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${color}`}>
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-brand-navy">
                {loading ? "—" : data?.stats?.[key] ?? 0}
              </p>
              <p className="text-xs text-brand-muted">{label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-brand-navy">Recent Appointments</h2>
            <Link to="/admin/appointments" className="text-xs font-bold text-brand-blue">View all</Link>
          </div>
          {loading ? (
            <div className="mt-4"><TableSkeleton rows={5} cols={4} /></div>
          ) : data?.recentAppointments?.length ? (
            <div className="mt-4 divide-y divide-black/5">
              {data.recentAppointments.map((a) => (
                <div key={a.bookingReference} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-semibold text-brand-navy">{a.customerName}</p>
                    <p className="text-xs text-brand-muted">{a.serviceTitle} &middot; {a.date} {a.time}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No appointments yet" icon={CalendarCheck} />
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-brand-navy">Recent Messages</h2>
            <Link to="/admin/messages" className="text-xs font-bold text-brand-blue">View all</Link>
          </div>
          {loading ? (
            <div className="mt-4"><TableSkeleton rows={4} cols={2} /></div>
          ) : data?.recentMessages?.length ? (
            <div className="mt-4 divide-y divide-black/5">
              {data.recentMessages.map((m) => (
                <Link key={m.id} to="/admin/messages" className="block py-3 text-sm hover:text-brand-blue">
                  <p className="font-semibold text-brand-navy">{m.name}</p>
                  <p className="truncate text-xs text-brand-muted">{m.subject || "No subject"}</p>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState title="No messages yet" icon={Mail} />
          )}
        </Card>
      </div>

      <Card className="mt-5">
        <h2 className="font-bold text-brand-navy">Recent Activity</h2>
        {loading ? (
          <div className="mt-4"><TableSkeleton rows={4} cols={3} /></div>
        ) : data?.recentActivity?.length ? (
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {data.recentActivity.map((a, i) => (
              <li key={i} className="flex items-center justify-between text-brand-muted">
                <span>
                  <strong className="text-brand-navy">{a.admin_name || "System"}</strong> {a.description}
                </span>
                <span className="text-xs">{new Date(a.created_at).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No activity yet" />
        )}
      </Card>
    </div>
  );
}
