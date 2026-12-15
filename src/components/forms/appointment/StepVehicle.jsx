import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import FormField, { inputClass } from "./FormField";
import { vehicleYears } from "../../../utils/appointmentSlots";

export default function StepVehicle({ values, errors, onChange }) {
  const [yearOpen, setYearOpen] = useState(false);
  const [activeYearIndex, setActiveYearIndex] = useState(0);
  const yearSelectRef = useRef(null);
  const selectedYearIndex = vehicleYears.indexOf(values.year);
  const activeIndex = yearOpen ? activeYearIndex : selectedYearIndex;

  const openYearOptions = (index = selectedYearIndex >= 0 ? selectedYearIndex : 0) => {
    setActiveYearIndex(index);
    setYearOpen(true);
  };

  const selectYear = (year) => {
    onChange("year", year);
    setYearOpen(false);
    yearSelectRef.current?.focus();
  };

  const handleYearKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      if (!yearOpen) {
        openYearOptions();
        return;
      }
      setActiveYearIndex((index) => (index + direction + vehicleYears.length) % vehicleYears.length);
    } else if (event.key === "Enter" && yearOpen) {
      event.preventDefault();
      selectYear(vehicleYears[activeYearIndex]);
    } else if (event.key === "Escape" && yearOpen) {
      event.preventDefault();
      setYearOpen(false);
      yearSelectRef.current?.focus();
    }
  };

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
          <div className="relative">
            <button
              ref={yearSelectRef}
              type="button"
              aria-label="Select vehicle year"
              aria-haspopup="listbox"
              aria-expanded={yearOpen}
              onClick={() => (yearOpen ? setYearOpen(false) : openYearOptions())}
              onKeyDown={handleYearKeyDown}
              onBlur={(event) => {
                if (!event.currentTarget.parentElement.contains(event.relatedTarget)) {
                  setYearOpen(false);
                }
              }}
              className={`${inputClass(errors.year)} flex items-center justify-between text-left`}
            >
              <span className={values.year ? "text-brand-dark-text" : "text-brand-muted"}>
                {values.year || "Select Year"}
              </span>
              <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${yearOpen ? "rotate-180" : ""}`} />
            </button>
            {yearOpen && (
              <div
                role="listbox"
                aria-label="Vehicle year"
                className="absolute left-0 top-full z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-black/10 bg-white p-1 shadow-xl"
                onKeyDown={handleYearKeyDown}
              >
                {vehicleYears.map((year, index) => (
                  <button
                    key={year}
                    type="button"
                    role="option"
                    aria-selected={values.year === year}
                    onMouseEnter={() => setActiveYearIndex(index)}
                    onClick={() => selectYear(year)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                      activeIndex === index
                        ? "bg-brand-blue text-white"
                        : "text-brand-navy hover:bg-brand-light"
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            )}
          </div>
        </FormField>
      </div>
    </div>
  );
}
