import FormField, { inputClass } from "./FormField";
import { vehicleYears } from "../../../utils/appointmentSlots";

export default function StepVehicle({ values, errors, onChange }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-brand-navy">Vehicle Information</h2>
      <p className="mt-1 text-sm text-brand-muted">Tell us about the vehicle you're bringing in.</p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <FormField label="Make" error={errors.make}>
          <input
            type="text"
            value={values.make}
            onChange={(e) => onChange("make", e.target.value)}
            placeholder="e.g. Toyota"
            className={inputClass(errors.make)}
          />
        </FormField>
        <FormField label="Model" error={errors.model}>
          <input
            type="text"
            value={values.model}
            onChange={(e) => onChange("model", e.target.value)}
            placeholder="e.g. Camry"
            className={inputClass(errors.model)}
          />
        </FormField>
        <FormField label="Year" error={errors.year}>
          <select
            value={values.year}
            onChange={(e) => onChange("year", e.target.value)}
            className={inputClass(errors.year)}
          >
            <option value="">Select Year</option>
            {vehicleYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </FormField>
      </div>
    </div>
  );
}
