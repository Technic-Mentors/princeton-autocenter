import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  ShieldCheck,
  Car,
  Headphones,
  ThumbsUp,
} from "lucide-react";
import ProgressSteps from "./ProgressSteps";
import StepServiceSchedule from "./StepServiceSchedule";
import StepVehicle from "./StepVehicle";
import StepCustomer from "./StepCustomer";
import StepConfirm from "./StepConfirm";
import BookingSuccess from "./BookingSuccess";

const defaultValues = {
  service: "",
  make: "",
  model: "",
  year: "",
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  notes: "",
};

const totalSteps = 4;

const stepperMap = {
  1: { current: [1, 4], done: [] },
  2: { current: [2], done: [1, 4] },
  3: { current: [3], done: [1, 2, 4] },
  4: { current: [5], done: [1, 2, 3, 4] },
};

const stepHeaders = {
  1: {
    titleStart: "Choose Your ",
    titleHighlight: "Service",
    subtitle: "Select the service you need and pick a convenient date and time.",
  },
  2: {
    titleStart: "Vehicle ",
    titleHighlight: "Information",
    subtitle: "Tell us about the vehicle you're bringing in.",
  },
  3: {
    titleStart: "Your ",
    titleHighlight: "Details",
    subtitle: "So we know who we're booking this for.",
  },
  4: {
    titleStart: "Confirm Your ",
    titleHighlight: "Booking",
    subtitle: "Review everything before we lock in your appointment.",
  },
};

const trustItems = [
  { icon: ShieldCheck, label: "Trusted Auto Repair" },
  { icon: Car, label: "Professional Service" },
  { icon: Headphones, label: "Expert Support" },
  { icon: ThumbsUp, label: "Customer Satisfaction" },
];

function validateStep(step, values) {
  const errors = {};

  if (step === 1) {
    if (!values.service) errors.service = "Please select a service.";
    if (!values.date) errors.date = "Please select a date.";
    if (!values.time) errors.time = "Please select a time slot.";
  }

  if (step === 2) {
    if (!values.make.trim()) errors.make = "Make is required.";
    if (!values.model.trim()) errors.model = "Model is required.";
    if (!values.year) errors.year = "Year is required.";
  }

  if (step === 3) {
    if (!values.name.trim()) errors.name = "Name is required.";
    if (!values.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = "Enter a valid email address.";
    }
    if (!values.phone.trim()) {
      errors.phone = "Phone is required.";
    } else if (!/^[0-9+()\-.\s]{7,}$/.test(values.phone)) {
      errors.phone = "Enter a valid phone number.";
    }
  }

  return errors;
}

export default function AppointmentWizard({ initialValues }) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState({ ...defaultValues, ...initialValues });
  const [errors, setErrors] = useState({});
  const [direction, setDirection] = useState(1);
  const [completed, setCompleted] = useState(false);

  const handleChange = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const goNext = () => {
    const stepErrors = validateStep(step, values);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (step === totalSteps) {
      setCompleted(true);
      return;
    }
    setDirection(1);
    setStep((s) => Math.min(s + 1, totalSteps));
  };

  const goBack = () => {
    setDirection(-1);
    setErrors({});
    setStep((s) => Math.max(s - 1, 1));
  };

  const reset = () => {
    setValues(defaultValues);
    setErrors({});
    setStep(1);
    setCompleted(false);
  };

  const header = stepHeaders[step];

  if (completed) {
    return (
      <div className="rounded-3xl bg-white p-6 shadow-xl shadow-brand-navy/10 ring-1 ring-black/5 sm:p-10">
        <BookingSuccess values={values} onReset={reset} />
      </div>
    );
  }

  return (
    <div>
      <motion.div
        key={`header-${step}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 text-center"
      >
        <span className="mb-2 inline-flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-red">
          <span className="h-px w-8 bg-brand-red/50" />
          Book an Appointment
          <span className="h-px w-8 bg-brand-red/50" />
        </span>
        <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
          {header.titleStart}
          <span className="text-brand-red">{header.titleHighlight}</span>
        </h1>
        <p className="mt-2 text-sm text-white/70 sm:text-base">{header.subtitle}</p>
      </motion.div>

      <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-brand-navy/20 ring-1 ring-black/5 sm:p-10">
        <ProgressSteps current={stepperMap[step].current} done={stepperMap[step].done} />

        <div className="relative mt-10 min-h-[320px] overflow-visible">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {step === 1 && (
                <StepServiceSchedule values={values} errors={errors} onChange={handleChange} />
              )}
              {step === 2 && <StepVehicle values={values} errors={errors} onChange={handleChange} />}
              {step === 3 && <StepCustomer values={values} errors={errors} onChange={handleChange} />}
              {step === 4 && <StepConfirm values={values} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step === 1 ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {trustItems.map(({ icon: ItemIcon, label }) => (
                <span key={label} className="flex items-center gap-1.5 text-xs font-semibold text-brand-muted">
                  <ItemIcon className="h-4 w-4 text-brand-blue" />
                  {label}
                </span>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-light"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
          )}
          <button
            type="button"
            onClick={goNext}
            className="inline-flex w-fit items-center gap-2 self-end rounded-full bg-brand-red px-7 py-3 text-sm font-bold text-white shadow-lg shadow-brand-red/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark"
          >
            {step === totalSteps ? "Confirm Booking" : "Next Step"}
            {step === totalSteps ? <CalendarCheck className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
