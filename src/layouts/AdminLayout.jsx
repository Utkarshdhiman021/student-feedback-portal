import { Outlet } from "react-router";

import Sidebar from "../components/common/Sidebar/Sidebar";

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;