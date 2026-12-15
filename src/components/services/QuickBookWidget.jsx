import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, CalendarClock } from "lucide-react";
import { services } from "../../data/services";
import { timeSlots } from "../../utils/appointmentSlots";
import { DiagonalAccent } from "../common/Decorative";

const miniSteps = ["Service", "Vehicle Info", "Your Details", "Confirm"];

export default function QuickBookWidget({ defaultService }) {
  const navigate = useNavigate();
  const [service, setService] = useState(defaultService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleContinue = () => {
    navigate("/appointments", { state: { service, date, time } });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-navy to-brand-blue p-6 sm:p-8">
      <DiagonalAccent className="right-[-100px] top-[-100px] opacity-30" />

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-5 lg:items-center">
        <div className="lg:col-span-3">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">Book Your Appointment</h2>
          <p className="mt-1 text-sm text-white/70">
            Quick and easy booking for your convenience.
          </p>

          <div className="mt-6 flex items-center">
            {miniSteps.map((label, i) => (
              <div key={label} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      i === 0 ? "bg-brand-red text-white" : "bg-white/15 text-white/70"
                    }`}
                  >
                    {i === 0 ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className="hidden text-[11px] font-medium text-white/70 sm:block">{label}</span>
                </div>
                {i !== miniSteps.length - 1 && <span className="mx-2 h-0.5 flex-1 bg-white/20" />}
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="rounded-xl border-0 bg-white px-4 py-3 text-sm font-medium text-brand-navy outline-none"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border-0 bg-white px-4 py-3 text-sm font-medium text-brand-navy outline-none"
            />
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="rounded-xl border-0 bg-white px-4 py-3 text-sm font-medium text-brand-navy outline-none"
            >
              <option value="">Select Time</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleContinue}
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-brand-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-light"
          >
            Continue <CalendarClock className="h-4 w-4" />
          </button>
        </div>

        <div className="hidden justify-center lg:col-span-2 lg:flex">
          <CalendarClock className="h-32 w-32 text-white/15" strokeWidth={1} />
        </div>
      </div>
    </div>
  );
}
