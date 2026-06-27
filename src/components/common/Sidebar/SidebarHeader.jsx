import { GraduationCap } from "lucide-react";

const SidebarHeader = () => {
  return (
    <div className="flex items-center gap-3 border-b border-slate-200 pb-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
        <GraduationCap size={26} />
      </div>

      <div>
        <h1 className="text-lg font-bold text-slate-800">
          Feedback Portal
        </h1>

        <p className="text-sm text-slate-500">
          Admin Panel
        </p>
      </div>
    </div>
  );
};

export default SidebarHeader;