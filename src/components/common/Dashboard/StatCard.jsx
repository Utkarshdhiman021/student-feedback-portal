function StatCard({ title, value, change }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-lg transition-all">
      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h2 className="mt-3 text-3xl font-bold">
        {value}
      </h2>

      <p className="mt-4 text-green-600 font-medium">
        {change} this month
      </p>
    </div>
  );
}

export default StatCard;