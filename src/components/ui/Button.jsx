import clsx from "clsx";

function Button({
  children,
  variant = "primary",
  className,
  ...props
}) {
  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "bg-slate-200 hover:bg-slate-300 text-slate-800",

    danger:
      "bg-red-500 hover:bg-red-600 text-white",

    success:
      "bg-green-500 hover:bg-green-600 text-white",

    outline:
      "border border-slate-300 hover:bg-slate-100 text-slate-700",
  };

  return (
    <button
      className={clsx(
        "px-5 py-2.5 rounded-xl font-medium transition-all duration-200 cursor-pointer",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;