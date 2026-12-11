function StatCard({ title, value, icon: Icon, color = "blue" }) {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <div
          className={`grid size-11 shrink-0 place-items-center rounded-lg ${colorStyles[color] ?? colorStyles.blue}`}
        >
          <Icon size={21} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

export default StatCard;
