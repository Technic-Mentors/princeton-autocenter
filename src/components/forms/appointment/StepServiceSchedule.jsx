import { Wrench, CalendarDays, Clock } from "lucide-react";
import ServiceImageCard from "./ServiceImageCard";
import Calendar from "./Calendar";
import { services } from "../../../data/services";
import { timeSlots } from "../../../utils/appointmentSlots";

function SectionLabel({ icon: ItemIcon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
        <ItemIcon className="h-4 w-4" />
      </span>
      <div>
        <h2 className="text-sm font-bold text-brand-navy">{title}</h2>
        <p className="text-xs text-brand-muted">{subtitle}</p>
      </div>
    </div>
  );
}

export default function StepServiceSchedule({ values, errors, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <SectionLabel icon={Wrench} title="Select Services" subtitle="Choose one or more services for this appointment." />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <ServiceImageCard
              key={service.slug}
              service={service}
              selected={values.services.includes(service.slug)}
              onSelect={() => {
                const selectedServices = values.services.includes(service.slug)
                  ? values.services.filter((slug) => slug !== service.slug)
                  : [...values.services, service.slug];
                onChange("services", selectedServices);
              }}
            />
          ))}
        </div>
        {errors.services && <p className="mt-2 text-xs text-brand-red">{errors.services}</p>}
      </div>

      <div className="flex flex-col gap-6 lg:col-span-2">
        <div>
          <SectionLabel icon={CalendarDays} title="Select Date" subtitle="Choose your preferred date." />
          <div className="mt-4">
            <Calendar value={values.date} onChange={(d) => onChange("date", d)} />
          </div>
          {errors.date && <p className="mt-2 text-xs text-brand-red">{errors.date}</p>}
        </div>

        <div>
          <SectionLabel icon={Clock} title="Available Time Slots" subtitle="Select a time slot." />
          <div className="mt-4 grid grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => onChange("time", slot)}
                className={`rounded-lg border py-2 text-xs font-semibold transition-colors ${
                  values.time === slot
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-black/10 text-brand-navy hover:border-brand-blue/40"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
          {errors.time && <p className="mt-2 text-xs text-brand-red">{errors.time}</p>}
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-brand-navy">
            Additional Notes <span className="font-normal normal-case text-brand-muted">(optional)</span>
          </label>
          <textarea
            rows={2}
            value={values.notes}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder="Anything else we should know about your vehicle?"
            className="mt-1.5 w-full resize-none rounded-lg border border-black/10 p-2.5 text-xs outline-none focus:ring-2 focus:ring-brand-blue/30"
          />
        </div>
      </div>
    </div>
  );
}
