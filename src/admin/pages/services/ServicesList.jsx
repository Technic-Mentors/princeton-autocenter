import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Edit, Trash2, Wrench } from "lucide-react";
import { adminListServices, adminUpdateServiceStatus, adminDeleteService } from "../../../services/api/serviceApi";
import { resolveImageUrl } from "../../../services/api/apiClient";
import { PageHeader, Card, TableSkeleton, EmptyState } from "../../components/common";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../context/ToastContext";

export default function ServicesList() {
  const toast = useToast();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toDelete, setToDelete] = useState(null);

  const load = () => {
    setLoading(true);
    adminListServices({ limit: 100 })
      .then((res) => setRows(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const toggleStatus = async (s) => {
    const next = s.status === "active" ? "inactive" : "active";
    try {
      await adminUpdateServiceStatus(s.id, next);
      setRows((r) => r.map((x) => (x.id === s.id ? { ...x, status: next } : x)));
      toast.success(`Service ${next === "active" ? "activated" : "deactivated"}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await adminDeleteService(toDelete.id);
      toast.success("Service deleted.");
      setToDelete(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <PageHeader
        title="Services"
        description={`${rows.length} service(s)`}
        action={
          <Link to="/admin/services/create" className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-4 py-2.5 text-sm font-bold text-white">
            <Plus className="h-4 w-4" /> Add New Service
          </Link>
        }
      />

      <Card>
        {loading ? (
          <TableSkeleton rows={6} cols={4} />
        ) : rows.length === 0 ? (
          <EmptyState icon={Wrench} title="No services yet" description="Add your first service to get started." />
        ) : (
          <div className="flex flex-col divide-y divide-black/5">
            {rows.map((s) => (
              <div key={s.id} className="flex items-center gap-4 py-3">
                <img src={resolveImageUrl(s.image)} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-brand-navy">{s.title}</p>
                  <p className="truncate text-xs text-brand-muted">/{s.slug}</p>
                </div>
                <button
                  onClick={() => toggleStatus(s)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                    s.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {s.status === "active" ? "Active" : "Inactive"}
                </button>
                <div className="flex shrink-0 items-center gap-1">
                  <Link
                    to={`/admin/services/${s.id}/edit`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-brand-blue hover:bg-brand-blue/10"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => setToDelete(s)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-brand-red hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <ConfirmDialog
        open={!!toDelete}
        title="Delete this service?"
        message={toDelete ? `"${toDelete.title}" will be permanently removed from the website.` : ""}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
