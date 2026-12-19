import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { WhatsAppIcon } from "./SocialIcons";
import { businessInfo } from "../../data/businessInfo";

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const isAppointmentPage = pathname.startsWith("/appointments");
  const digits = businessInfo.phoneHref.replace(/[^\d]/g, "");
  const message = encodeURIComponent("Hi! I'd like to ask about a service at Princeton Auto Center.");

  return (
    <motion.a
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className={`fixed ${isAppointmentPage ? "bottom-5" : "bottom-24"} right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 lg:bottom-5`}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </motion.a>
  );
}
