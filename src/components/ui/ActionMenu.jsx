import { Eye, Pencil, Trash2 } from "lucide-react";

function ActionMenu({
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onView}
        className="rounded-lg bg-blue-100 p-2 text-blue-600 transition hover:bg-blue-200"
        title="View"
      >
        <Eye size={18} />
      </button>

      <button
        onClick={onEdit}
        className="rounded-lg bg-yellow-100 p-2 text-yellow-600 transition hover:bg-yellow-200"
        title="Edit"
      >
        <Pencil size={18} />
      </button>

      <button
        onClick={onDelete}
        className="rounded-lg bg-red-100 p-2 text-red-600 transition hover:bg-red-200"
        title="Delete"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default ActionMenu;