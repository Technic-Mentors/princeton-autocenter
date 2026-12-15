import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Bell, ChevronDown, User, LogOut } from "lucide-react";
import { useAdminAuth } from "../context/AdminAuthContext";

export default function Topbar({ onMenuClick, unreadMessages = 0 }) {
  const { admin, logout } = useAdminAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="flex items-center justify-between border-b border-black/5 bg-white px-5 py-3.5">
      <button onClick={onMenuClick} className="text-brand-navy lg:hidden">
        <Menu className="h-6 w-6" />
      </button>
      <div className="hidden lg:block" />

      <div className="flex items-center gap-4">
        <Link to="/admin/messages" className="relative text-brand-navy/70 hover:text-brand-navy">
          <Bell className="h-5 w-5" />
          {unreadMessages > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-red text-[10px] font-bold text-white">
              {unreadMessages > 9 ? "9+" : unreadMessages}
            </span>
          )}
        </Link>

        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-brand-light"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue">
              {admin?.name?.[0]?.toUpperCase() || "A"}
            </span>
            <span className="hidden text-sm font-semibold text-brand-navy sm:block">{admin?.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-brand-muted" />
          </button>

          {open && (
            <div
              onMouseLeave={() => setOpen(false)}
              className="absolute right-0 top-full z-20 mt-2 w-48 rounded-xl border border-black/5 bg-white py-1.5 shadow-xl"
            >
              <Link
                to="/admin/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-brand-navy hover:bg-brand-light"
              >
                <User className="h-4 w-4" /> Profile
              </Link>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-medium text-brand-red hover:bg-brand-light"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
