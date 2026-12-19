import { services } from "../../../data/services";

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 py-3 last:border-0">
      <span className="text-sm text-brand-muted">{label}</span>
      <span className="text-sm font-semibold text-brand-navy">{value || "—"}</span>
    </div>
  );
}

export default function StepConfirm({ values }) {
  const selectedServices = services
    .filter((service) => values.services.includes(service.slug))
    .map((service) => service.title);

  return (
    <div>
      <h2 className="text-xl font-bold text-brand-navy">Booking Summary</h2>
      <p className="mt-1 text-sm text-brand-muted">Please review your details before confirming.</p>

      <div className="mt-6 rounded-2xl bg-brand-light p-6">
        <Row label="Services" value={selectedServices.join(", ")} />
        <Row label="Vehicle" value={`${values.year} ${values.make} ${values.model}`.trim()} />
        <Row label="Name" value={values.name} />
        <Row label="Email" value={values.email} />
        <Row label="Phone" value={values.phone} />
        <Row label="Date" value={values.date} />
        <Row label="Time" value={values.time} />
        {values.notes && <Row label="Notes" value={values.notes} />}
      </div>

      <p className="mt-4 text-xs text-brand-muted">
        This is a request, not a confirmed booking — our team will contact you shortly to confirm your appointment time.
      </p>
    </div>
  );
}
