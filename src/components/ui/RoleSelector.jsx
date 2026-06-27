const roles = [
  "Student",
  "Faculty",
  "Admin",
];

const RoleSelector = ({ selectedRole, setSelectedRole }) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {roles.map((role) => (
        <button
          key={role}
          type="button"
          onClick={() => setSelectedRole(role)}
          className={`
            rounded-xl
            border
            py-2
            text-sm
            font-medium
            transition-all

            ${
              selectedRole === role
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white hover:bg-slate-100 border-slate-300"
            }
          `}
        >
          {role}
        </button>
      ))}
    </div>
  );
};

export default RoleSelector;