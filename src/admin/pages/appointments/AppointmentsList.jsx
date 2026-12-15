import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Eye, Trash2, CalendarCheck } from "lucide-react";
import { adminListAppointments, adminDeleteAppointment } from "../../../services/api/appointmentApi";
import { PageHeader, Card, TableSkeleton, EmptyState, Pagination } from "../../components/common";
import StatusBadge from "../../components/StatusBadge";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../context/ToastContext";

const STATUSES = ["", "pending", "confirmed", "in_progress", "completed", "cancelled"];

export default function AppointmentsList() {
  const toast = useToast();
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);

  const load = () => {
    setLoading(true);
    adminListAppointments({ search, status, page, limit: 15 })
      .then((res) => {
        setRows(res.data);
        setMeta(res.meta);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [status, page]);
  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      load();
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const handleDelete = async () => {
    try {
      await adminDeleteAppointment(toDelete.id);
      toast.success("Appointment deleted.");
      setToDelete(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <PageHeader title="Appointments" description={`${meta.total} total booking request(s)`} />

      <Card>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or booking reference..."
              className="w-full rounded-xl border border-black/10 py-2.5 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-brand-blue/30"
            />
          </div>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="rounded-xl border border-black/10 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue/30"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s ? s.replace("_", " ") : "All Statuses"}</option>
            ))}
          </select>
        </div>

        <div className="mt-5 overflow-x-auto">
          {loading ? (
            <TableSkeleton rows={6} cols={6} />
          ) : rows.length === 0 ? (
            <EmptyState icon={CalendarCheck} title="No appointments found" description="Try adjusting your filters." />
          ) : (
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="text-left text-xs font-bold uppercase tracking-wide text-brand-muted">
                  <th className="pb-3">Reference</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Service</th>
                  <th className="pb-3">Date / Time</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {rows.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 font-mono text-xs font-bold text-brand-navy">{a.bookingReference}</td>
                    <td className="py-3">
                      <p className="font-semibold text-brand-navy">{a.customerName}</p>
                      <p className="text-xs text-brand-muted">{a.customerEmail}</p>
                    </td>
                    <td className="py-3 text-brand-muted">{a.serviceTitle}</td>
                    <td className="py-3 text-brand-muted">{a.date} &middot; {a.time}</td>
                    <td className="py-3"><StatusBadge status={a.status} /></td>
                    <td className="py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/admin/appointments/${a.id}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-brand-blue hover:bg-brand-blue/10"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => setToDelete(a)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-brand-red hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-4">
          <Pagination page={page} totalPages={meta.totalPages} onChange={setPage} />
        </div>
      </Card>

      <ConfirmDialog
        open={!!toDelete}
        title="Delete this appointment?"
        message={toDelete ? `Booking ${toDelete.bookingReference} for ${toDelete.customerName} will be permanently removed.` : ""}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
