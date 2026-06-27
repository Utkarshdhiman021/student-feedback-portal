import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const Input = ({
  label,
  type = "text",
  placeholder,
  error,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          className={`
            w-full rounded-xl border border-slate-300
            bg-white px-4 py-3
            text-slate-700
            outline-none
            transition-all
            duration-200

            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100

            ${error ? "border-red-500" : ""}
          `}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;