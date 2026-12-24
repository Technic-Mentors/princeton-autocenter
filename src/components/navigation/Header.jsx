import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, Phone } from "lucide-react";
import ServicesMenu from "./ServicesMenu";
import MobileMenu from "./MobileMenu";
import { businessInfo } from "../../data/businessInfo";
import { logo } from "../../data/images";

const navLinkClass = ({ isActive }) =>
  `relative whitespace-nowrap py-2 lg:py-0 lg:text-[clamp(0.8125rem,1.3vw,1.0625rem)] text-base font-semibold transition-colors hover:text-brand-blue ${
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
        <div className="container-px relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 py-2 lg:max-w-none lg:flex-nowrap lg:gap-x-0 lg:gap-y-0 lg:px-6 lg:py-1.5 xl:px-9 2xl:px-12">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Princeton Auto Center"
              className="h-16 w-auto sm:h-20 lg:h-[clamp(4.25rem,7vw,6rem)]"
            />
          </Link>

          <div className="flex min-w-0 flex-1 justify-center lg:hidden">
            <div className="flex flex-col items-start gap-0.5">
              {[businessInfo.phone, businessInfo.phone2].map((phone, index) => {
                const phoneHref = index === 0 ? businessInfo.phoneHref : businessInfo.phone2Href;
                return (
                  <a
                    key={phoneHref}
                    href={phoneHref}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-[clamp(0.875rem,4.5vw,1.25rem)] font-extrabold leading-tight text-brand-navy transition-colors hover:text-brand-blue"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-brand-red" />
                    {phone}
                  </a>
                );
              })}
            </div>
          </div>

          <nav className="hidden items-center gap-7 lg:absolute lg:left-[45%] lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 lg:gap-7 xl:gap-6 2xl:gap-8">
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

          <div className="hidden shrink-0 flex-col items-start gap-0.5 lg:flex">
            {[businessInfo.phone, businessInfo.phone2].map((phone, index) => {
              const phoneHref = index === 0 ? businessInfo.phoneHref : businessInfo.phone2Href;
              return (
                <a
                  key={phoneHref}
                  href={phoneHref}
                  className="inline-flex items-center gap-2 whitespace-nowrap text-[clamp(1.5rem,3.3vw,2.0625rem)] font-extrabold leading-none text-brand-red transition-colors hover:text-brand-blue"
                >
                  <Phone className="h-[0.55em] w-[0.55em] shrink-0 text-brand-red" />
                  {phone}
                </a>
              );
            })}
          </div>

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
