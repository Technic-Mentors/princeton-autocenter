import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const initialState = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[0-9+()\-.\s]{7,}$/.test(values.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

const fieldClass =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-brand-blue/30";

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues(initialState);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 rounded-2xl bg-brand-light p-10 text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="text-xl font-bold text-brand-navy">Message Sent!</h3>
        <p className="max-w-sm text-sm text-brand-muted">
          Thanks for reaching out — a member of our team will get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm font-bold text-brand-blue hover:text-brand-red"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy">Name</label>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${fieldClass} ${errors.name ? "border-brand-red" : "border-black/10"}`}
          />
          {errors.name && <p className="mt-1 text-xs text-brand-red">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy">Email</label>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={`${fieldClass} ${errors.email ? "border-brand-red" : "border-black/10"}`}
          />
          {errors.email && <p className="mt-1 text-xs text-brand-red">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy">Phone</label>
          <input
            type="tel"
            name="phone"
            value={values.phone}
            onChange={handleChange}
            placeholder="(609) 000-0000"
            className={`${fieldClass} ${errors.phone ? "border-brand-red" : "border-black/10"}`}
          />
          {errors.phone && <p className="mt-1 text-xs text-brand-red">{errors.phone}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy">Subject</label>
          <input
            type="text"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            placeholder="How can we help?"
            className={`${fieldClass} ${errors.subject ? "border-brand-red" : "border-black/10"}`}
          />
          {errors.subject && <p className="mt-1 text-xs text-brand-red">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy">Message</label>
        <textarea
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about your vehicle or question..."
          className={`${fieldClass} resize-none ${errors.message ? "border-brand-red" : "border-black/10"}`}
        />
        {errors.message && <p className="mt-1 text-xs text-brand-red">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-3.5 font-bold text-white shadow-lg shadow-brand-red/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark"
      >
        Send Message
        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
