import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, Phone, Mail, MapPin, Calendar, ArrowRight } from "lucide-react";
import ServicesMenu from "./ServicesMenu";
import MobileMenu from "./MobileMenu";
import { FacebookIcon, InstagramIcon } from "../common/SocialIcons";
import { logo } from "../../data/images";
import { businessInfo } from "../../data/businessInfo";

const navLinkClass = ({ isActive }) =>
  `relative py-2 text-sm font-semibold transition-colors hover:text-brand-blue ${
    isActive ? "text-brand-blue" : "text-brand-navy"
  } after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-brand-red after:transition-all after:duration-300 ${
    isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
  }`;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 250);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`hidden overflow-hidden bg-brand-navy transition-all duration-300 lg:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-16 py-2 opacity-100"
        }`}
      >
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-5 text-xs text-white/80">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-brand-red" />
              <a href={businessInfo.phoneHref} className="hover:text-white">
                {businessInfo.phone}
              </a>
              <span className="text-white/30">/</span>
              <a href={businessInfo.phone2Href} className="hover:text-white">
                {businessInfo.phone2}
              </a>
            </span>
            <a href={`mailto:${businessInfo.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-brand-red" />
              {businessInfo.email}
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-red" />
              {businessInfo.address.full}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-white/80">
              Follow Us:
              <a
                href={businessInfo.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-red"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={businessInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-red"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
            </div>
            <Link
              to="/appointments"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-red-dark"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book an Appointment
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : ""}`}
      >
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-2.5">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Princeton Auto Care"
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            <div
              className="relative"
              onMouseEnter={openServicesMenu}
              onMouseLeave={scheduleCloseServicesMenu}
            >
              <NavLink to="/services" className={navLinkClass}>
                <span className="flex items-center gap-1">
                  Services
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </span>
              </NavLink>
              <ServicesMenu open={servicesOpen} onClose={() => setServicesOpen(false)} />
            </div>

            <NavLink to="/car-tips" className={navLinkClass}>
              Car Tips
            </NavLink>
            <NavLink to="/podcast" className={navLinkClass}>
              Our Podcast
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/appointments"
              className="hidden items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-blue/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-blue-dark sm:inline-flex"
            >
              Appointments <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand-navy lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
