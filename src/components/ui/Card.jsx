const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
        rounded-3xl
        bg-white
        p-8
        shadow-lg
        border
        border-slate-200
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;