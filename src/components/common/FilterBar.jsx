import { Search, RotateCcw } from "lucide-react";
import Select from "../ui/Select";

function FilterBar({
  searchPlaceholder = "Search...",
  departmentOptions = [],
  semesterOptions = [],
  sectionOptions = [],
  statusOptions = [],
  showDepartment = true,
  showSemester = true,
  showSection = true,
  showStatus = false,
  onSearch,
  onReset,
}) {
  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">

        {/* Search */}

        <div className="relative xl:col-span-2">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder={searchPlaceholder}
            onChange={onSearch}
            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Department */}

        {showDepartment && (
          <Select
            options={departmentOptions}
          />
        )}

        {/* Semester */}

        {showSemester && (
          <Select
            options={semesterOptions}
          />
        )}

        {/* Section */}

        {showSection && (
          <Select
            options={sectionOptions}
          />
        )}

        {/* Status */}

        {showStatus && (
          <Select
            options={statusOptions}
          />
        )}

        {/* Reset */}

        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium transition hover:bg-slate-100"
        >
          <RotateCcw size={18} />
          Reset
        </button>

      </div>
    </div>
  );
}

export default FilterBar;