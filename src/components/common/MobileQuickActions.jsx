import { CalendarPlus, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { businessInfo } from "../../data/businessInfo";

export default function MobileQuickActions() {
  const { pathname } = useLocation();

  if (pathname.startsWith("/appointments")) return null;

  return (
    <>
      <div className="h-24 lg:hidden" aria-hidden="true" />
      <div
        className="fixed inset-x-0 bottom-0 z-[55] flex gap-2 border-t border-brand-navy/10 bg-white/95 px-3 pt-2 shadow-lg backdrop-blur lg:hidden"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0.5rem)" }}
      >
        <a
          href={businessInfo.phoneHref}
          aria-label={`Call Princeton Auto Center at ${businessInfo.phone}`}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white px-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
        >
          <Phone className="h-4 w-4 shrink-0" />
          Call Now
        </a>
        <Link
          to="/appointments"
          aria-label="Book an appointment"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-red px-3 text-sm font-bold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
        >
          <CalendarPlus className="h-4 w-4 shrink-0" />
          Book Appointment
        </Link>
      </div>
    </>
  );
}
