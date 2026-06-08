import { Outlet } from "react-router";

import Sidebar from "../features/AppShell/components/Sidebar";
import Topbar from "../features/AppShell/components/Topbar";

export default function AppLayout() {
  return (
    <div className="flex bg-slate-50">
      <Sidebar />

      <main className="flex-1 lg:ml-72 overflow-hidden">
        <div className="p-6 lg:p-8 ">
          <Topbar />

          <Outlet />
        </div>
      </main>
    </div>
  );
}