import PageHeader from "../../components/common/PageHeader";
import FilterBar from "../../components/common/FilterBar";
import StudentTable from "../../components/common/Students/StudentTable";

function Students() {
  return (
    <>
      <PageHeader
        title="Students"
        description="Manage all registered students."
      >
        <button className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100">
          Download Template
        </button>

        <button className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100">
          Import Excel
        </button>

        <button className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100">
          Export Excel
        </button>

        <button className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">
          Add Student
        </button>
      </PageHeader>

      <FilterBar
        searchPlaceholder="Search students..."
        departmentOptions={[
          { label: "Department", value: "" },
          { label: "Computer Science", value: "cse" },
          { label: "Information Technology", value: "it" },
        ]}
        semesterOptions={[
          { label: "Semester", value: "" },
          { label: "1", value: "1" },
          { label: "2", value: "2" },
          { label: "3", value: "3" },
          { label: "4", value: "4" },
          { label: "5", value: "5" },
          { label: "6", value: "6" },
          { label: "7", value: "7" },
          { label: "8", value: "8" },
        ]}
        sectionOptions={[
          { label: "Section", value: "" },
          { label: "A", value: "A" },
          { label: "B", value: "B" },
          { label: "C", value: "C" },
        ]}
      />

      <StudentTable />
    </>
  );
}

export default Students;