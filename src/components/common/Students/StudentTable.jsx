import DataTable from "../../ui/DataTable";
import ActionMenu from "../../ui/ActionMenu";
import StatusBadge from "../../ui/StatusBadge";
import { students } from "../../../data/students";

const columns = [
  { key: "name", title: "Name" },
  { key: "roll", title: "Roll No." },
  { key: "department", title: "Department" },
  { key: "semester", title: "Semester" },
  { key: "section", title: "Section" },
  { key: "status", title: "Status" },
];

function StudentTable() {
  const tableData = students.map((student) => ({
    ...student,
    status: <StatusBadge status={student.status} />,
  }));

  return (
    <DataTable
      columns={columns}
      data={tableData}
      actions={(student) => (
        <ActionMenu
          onView={() => console.log("View", student.id)}
          onEdit={() => console.log("Edit", student.id)}
          onDelete={() => console.log("Delete", student.id)}
        />
      )}
    />
  );
}

export default StudentTable;