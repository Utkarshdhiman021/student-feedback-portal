function PageHeader({
  title,
  description,
  children,
}) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          {title}
        </h1>

        <p className="mt-2 text-slate-500">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {children}
      </div>
    </div>
  );
}

export default PageHeader;