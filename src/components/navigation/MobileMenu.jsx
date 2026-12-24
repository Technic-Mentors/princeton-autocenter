import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Phone } from "lucide-react";
import { useState } from "react";
import { services } from "../../data/services";
import { businessInfo } from "../../data/businessInfo";
import { logo } from "../../data/images";
import { FacebookIcon, InstagramIcon } from "../common/SocialIcons";

const navLinkClass = ({ isActive }) =>
  `block py-3 text-base font-semibold border-b border-white/10 ${
    isActive ? "text-brand-red" : "text-white"
  }`;

export default function MobileMenu({ open, onClose }) {
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-brand-navy px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <img src={logo} alt="Princeton Auto Center" className="h-14 w-auto" />
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col">
              <NavLink to="/" onClick={onClose} className={navLinkClass} end>
                Home
              </NavLink>
              <NavLink to="/about" onClick={onClose} className={navLinkClass}>
                About Us
              </NavLink>

              <div className="border-b border-white/10">
                <button
                  onClick={() => setServicesOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-base font-semibold text-white"
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <Link
                        to="/services"
                        onClick={onClose}
                        className="block py-2 pl-3 text-sm font-semibold text-brand-red"
                      >
                        View All Services
                      </Link>
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          onClick={onClose}
                          className="block py-2 pl-3 text-sm text-white/80"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink to="/car-tips" onClick={onClose} className={navLinkClass}>
                Car Tips
              </NavLink>
              <NavLink to="/podcast" onClick={onClose} className={navLinkClass}>
                Our Podcast
              </NavLink>
              <NavLink to="/gallery" onClick={onClose} className={navLinkClass}>
                Gallery
              </NavLink>
              <NavLink to="/contact" onClick={onClose} className={navLinkClass}>
                Contact Us
              </NavLink>
            </nav>

            <Link
              to="/appointments"
              onClick={onClose}
              className="mt-6 block rounded-full bg-brand-red px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-brand-red/30"
            >
              Book an Appointment
            </Link>

            <div className="mt-6 flex flex-col items-center gap-3 text-center">
              {[businessInfo.phone, businessInfo.phone2].map((phone, index) => {
                const phoneHref = index === 0 ? businessInfo.phoneHref : businessInfo.phone2Href;
                return (
                  <a
                    key={phoneHref}
                    href={phoneHref}
                    className="inline-flex items-center gap-2 text-lg font-extrabold text-white transition-colors hover:text-brand-red"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                    {phone}
                  </a>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={businessInfo.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={businessInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
