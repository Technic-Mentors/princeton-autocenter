import { motion } from "framer-motion";
import { Car, Mail, MapPin, Phone } from "lucide-react";
import { businessInfo } from "../../data/businessInfo";

export default function ContactCard({ className = "", delay = 0.25 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay }}
      className={`relative w-full shrink-0 lg:w-[360px] xl:w-[400px] ${className}`}
    >
      <div className="absolute -left-1.5 -top-1.5 h-10 w-10 rounded-tl-3xl bg-brand-red" />
      <div className="relative space-y-5 rounded-3xl border border-white/25 bg-white/20 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl xl:p-7">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-red shadow-lg shadow-brand-red/40">
            <Phone className="h-6 w-6 text-white" />
          </span>
          <div className="min-w-0">
            <a
              href={businessInfo.phoneHref}
              className="block text-2xl font-black text-white transition-colors hover:text-brand-red sm:text-3xl"
            >
              {businessInfo.phone}
            </a>
            <a
              href={businessInfo.phone2Href}
              className="block text-2xl font-black text-white transition-colors hover:text-brand-red sm:text-3xl"
            >
              {businessInfo.phone2}
            </a>
          </div>
        </div>

        <div className="border-t border-white/15" />

        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red shadow-lg shadow-brand-red/40">
            <Mail className="h-5 w-5 text-white" />
          </span>
          <div className="min-w-0">
            <a
              href={`mailto:${businessInfo.email}`}
              className="block break-words text-lg font-black text-white transition-colors hover:text-brand-red sm:text-xl"
            >
              {businessInfo.email.split("@")[0]}
              <wbr />@{businessInfo.email.split("@")[1]}
            </a>
          </div>
        </div>

        <div className="border-t border-white/15" />

        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red shadow-lg shadow-brand-red/40">
            <MapPin className="h-5 w-5 text-white" />
          </span>
          <div className="min-w-0">
            <p className="text-xl font-black leading-snug text-white sm:text-2xl">
              {businessInfo.address.full}
            </p>
          </div>
        </div>

        <div className="border-t border-white/15" />

        <div className="flex items-center gap-3 pt-1">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brand-red/70" />
          <Car className="h-5 w-5 shrink-0 text-white/60" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brand-red/70" />
        </div>
      </div>
    </motion.div>
  );
}
