import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { apiClient } from "../../services/api/apiClient";

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    apiClient
      .get("/admin/messages?limit=1", { auth: true })
      .then((res) => setUnread(res.meta?.unread || 0))
      .catch(() => {});
  }, []);

  return (
    <div className="flex min-h-screen bg-brand-light">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-h-screen flex-1 flex-col">
        <Topbar onMenuClick={() => setMobileOpen(true)} unreadMessages={unread} />
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
