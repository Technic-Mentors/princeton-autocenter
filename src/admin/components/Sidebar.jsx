import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  Wrench,
  Newspaper,
  Mic,
  Images,
  Quote,
  Mail,
  Settings,
  X,
} from "lucide-react";
import { logo } from "../../data/images";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
  { to: "/admin/services", label: "Services", icon: Wrench },
  { to: "/admin/blog", label: "Car Tips / Blog", icon: Newspaper },
  { to: "/admin/podcasts", label: "Podcast", icon: Mic },
  { to: "/admin/gallery", label: "Gallery", icon: Images },
  { to: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const content = (
    <div className="flex h-full flex-col bg-brand-navy">
      <div className="flex items-center justify-between px-5 py-5">
        <img src={logo} alt="Princeton Auto Center" className="h-12 w-auto" />
        <button onClick={onClose} className="text-white/70 hover:text-white lg:hidden">
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `mb-1 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                isActive ? "bg-brand-blue text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon className="h-[18px] w-[18px] shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-5 py-4 text-xs text-white/40">Princeton Auto Center Admin</div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <div className="absolute left-0 top-0 h-full w-64">{content}</div>
        </div>
      )}
    </>
  );
}
