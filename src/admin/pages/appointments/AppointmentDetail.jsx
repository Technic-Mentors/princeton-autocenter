import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import {
  adminGetAppointment,
  adminUpdateAppointment,
  adminUpdateAppointmentStatus,
  adminDeleteAppointment,
} from "../../../services/api/appointmentApi";
import { Card, FormRow, inputClass } from "../../components/common";
import StatusBadge from "../../components/StatusBadge";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../context/ToastContext";

const STATUSES = ["pending", "confirmed", "in_progress", "completed", "cancelled"];

export default function AppointmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    adminGetAppointment(id)
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (field, value) => setData((d) => ({ ...d, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateAppointment(id, {
        vehicleMake: data.vehicleMake,
        vehicleModel: data.vehicleModel,
        vehicleYear: data.vehicleYear,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        date: data.date,
        time: data.time,
        notes: data.notes,
        adminNotes: data.adminNotes,
      });
      toast.success("Appointment updated.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (status) => {
    try {
      await adminUpdateAppointmentStatus(id, status);
      setData((d) => ({ ...d, status }));
      toast.success(`Status set to ${status.replace("_", " ")}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await adminDeleteAppointment(id);
      toast.success("Appointment deleted.");
      navigate("/admin/appointments");
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <p className="text-sm text-brand-muted">Loading...</p>;
  if (!data) return <p className="text-sm text-brand-red">Appointment not found.</p>;

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/admin/appointments" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-blue">
        <ArrowLeft className="h-4 w-4" /> Back to Appointments
      </Link>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-brand-navy">{data.bookingReference}</h1>
          <p className="text-sm text-brand-muted">{data.serviceTitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={data.status} />
          <select
            value={data.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="rounded-full border border-black/10 px-3 py-2 text-xs font-bold outline-none focus:ring-2 focus:ring-brand-blue/30"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s.replace("_", " ")}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 font-bold text-brand-navy">Vehicle Information</h2>
          <div className="flex flex-col gap-4">
            <FormRow label="Make">
              <input className={inputClass} value={data.vehicleMake || ""} onChange={(e) => handleChange("vehicleMake", e.target.value)} />
            </FormRow>
            <FormRow label="Model">
              <input className={inputClass} value={data.vehicleModel || ""} onChange={(e) => handleChange("vehicleModel", e.target.value)} />
            </FormRow>
            <FormRow label="Year">
              <input className={inputClass} value={data.vehicleYear || ""} onChange={(e) => handleChange("vehicleYear", e.target.value)} />
            </FormRow>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 font-bold text-brand-navy">Customer Details</h2>
          <div className="flex flex-col gap-4">
            <FormRow label="Name">
              <input className={inputClass} value={data.customerName || ""} onChange={(e) => handleChange("customerName", e.target.value)} />
            </FormRow>
            <FormRow label="Email">
              <input className={inputClass} value={data.customerEmail || ""} onChange={(e) => handleChange("customerEmail", e.target.value)} />
            </FormRow>
            <FormRow label="Phone">
              <input className={inputClass} value={data.customerPhone || ""} onChange={(e) => handleChange("customerPhone", e.target.value)} />
            </FormRow>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 font-bold text-brand-navy">Schedule</h2>
          <div className="flex flex-col gap-4">
            <FormRow label="Date">
              <input type="date" className={inputClass} value={data.date || ""} onChange={(e) => handleChange("date", e.target.value)} />
            </FormRow>
            <FormRow label="Time">
              <input className={inputClass} value={data.time || ""} onChange={(e) => handleChange("time", e.target.value)} />
            </FormRow>
            <FormRow label="Customer Notes">
              <textarea rows={3} className={`${inputClass} resize-none`} value={data.notes || ""} onChange={(e) => handleChange("notes", e.target.value)} />
            </FormRow>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 font-bold text-brand-navy">Internal Admin Notes</h2>
          <textarea
            rows={8}
            placeholder="Private notes visible to staff only..."
            className={`${inputClass} h-full resize-none`}
            value={data.adminNotes || ""}
            onChange={(e) => handleChange("adminNotes", e.target.value)}
          />
        </Card>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => setConfirmDelete(true)}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold text-brand-red hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" /> Delete Appointment
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-blue/25 disabled:opacity-60"
        >
          <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this appointment?"
        message="This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}
