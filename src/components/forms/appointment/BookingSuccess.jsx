import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Button from "../../common/Button";
import { services } from "../../../data/services";

export default function BookingSuccess({ values, onReset }) {
  const selectedServices = services
    .filter((service) => values.services.includes(service.slug))
    .map((service) => service.title);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-5 py-6 text-center"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue"
      >
        <CheckCircle2 className="h-10 w-10" />
      </motion.span>
      <h2 className="text-2xl font-extrabold text-brand-navy">Appointment Request Received!</h2>
      <p className="max-w-md text-sm text-brand-muted">
        Thank you, {values.name.split(" ")[0] || "there"}. We've received your request for{" "}
        <strong className="text-brand-navy">{selectedServices.join(", ")}</strong> on{" "}
        <strong className="text-brand-navy">{values.date}</strong> at{" "}
        <strong className="text-brand-navy">{values.time}</strong>. Our team will call or email you shortly to confirm.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button to="/" variant="secondary" icon={false}>
          Back to Home
        </Button>
        <Button onClick={onReset} variant="outlineDark" icon={false}>
          Book Another Appointment
        </Button>
      </div>
    </motion.div>
  );
}
