import FormField, { inputClass } from "./FormField";

export default function StepCustomer({ values, errors, onChange }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-brand-navy">Your Details</h2>
      <p className="mt-1 text-sm text-brand-muted">So we know who we're booking this for.</p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Full Name" error={errors.name}>
          <input
            type="text"
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="John Smith"
            className={inputClass(errors.name)}
          />
        </FormField>
        <FormField label="Email" error={errors.email}>
          <input
            type="email"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="you@example.com"
            className={inputClass(errors.email)}
          />
        </FormField>
        <FormField label="Phone" error={errors.phone}>
          <input
            type="tel"
            value={values.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="(609) 000-0000"
            className={inputClass(errors.phone)}
          />
        </FormField>
      </div>
    </div>
  );
}
