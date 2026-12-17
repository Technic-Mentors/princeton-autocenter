import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import ServicesMenu from "./ServicesMenu";
import MobileMenu from "./MobileMenu";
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
      <div className="hidden bg-brand-navy py-2 lg:block">
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-white">
          <MapPin className="h-4 w-4 shrink-0 text-brand-red" />
          <span>
            {businessInfo.address.full}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-5">
            <a
              href={businessInfo.phoneHref}
              className="inline-flex items-center gap-2 text-base font-extrabold tracking-wide text-white transition-colors hover:text-brand-red"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              {businessInfo.phone}
            </a>
            <a
              href={businessInfo.phone2Href}
              className="inline-flex items-center gap-2 text-base font-extrabold tracking-wide text-white transition-colors hover:text-brand-red"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              {businessInfo.phone2}
            </a>
          </div>
          <a
            href={`mailto:${businessInfo.email}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-brand-red"
          >
            <Mail className="h-4 w-4 text-brand-red" />
            {businessInfo.email}
          </a>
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
              alt="Princeton Auto Center"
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
