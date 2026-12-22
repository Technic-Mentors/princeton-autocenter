import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu } from "lucide-react";
import ServicesMenu from "./ServicesMenu";
import MobileMenu from "./MobileMenu";
import { logo } from "../../data/images";

const navLinkClass = ({ isActive }) =>
  `relative py-2 lg:py-0 lg:text-[clamp(0.625rem,1vw,0.875rem)] text-sm font-semibold transition-colors hover:text-brand-blue ${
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
        className={`bg-white transition-shadow duration-300 ${scrolled ? "shadow-md" : ""}`}
      >
        <div className="container-px relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 py-2.5 lg:max-w-none lg:flex-nowrap lg:gap-x-0 lg:gap-y-0 lg:px-8 lg:py-2 xl:px-10 2xl:px-14">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Princeton Auto Center"
              className="h-14 w-auto sm:h-16 lg:h-[clamp(3.75rem,6vw,5rem)]"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 lg:gap-5 xl:gap-7 2xl:gap-9">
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

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-navy lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
