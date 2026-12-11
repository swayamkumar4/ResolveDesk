import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const PRIORITIES = [
  { name: "Low", color: "#16a34a" },
  { name: "Medium", color: "#2563eb" },
  { name: "High", color: "#d97706" },
  { name: "Critical", color: "#dc2626" },
];

function PriorityLegend({ data }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 px-2 text-sm">
      {data.map(({ name, value, color }) => (
        <li key={name} className="flex items-center gap-2 text-slate-600">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          <span>
            {name}: <span className="font-medium text-slate-800">{value}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function PriorityChart({ incidentsByPriority = {} }) {
  const data = PRIORITIES.map(({ name, color }) => ({
    name,
    value: Number(incidentsByPriority[name]) || 0,
    color,
  }));
  const hasIncidents = data.some(({ value }) => value > 0);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h3 className="font-semibold text-slate-900">Incidents by Priority</h3>
        <p className="mt-1 text-sm text-slate-500">
          Distribution across priority levels
        </p>
      </div>
      {hasIncidents ? (
        <>
          <div className="mt-4 h-64 min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="58%"
                  outerRadius="82%"
                  paddingAngle={2}
                  stroke="none"
                >
                  {data.map(({ name, color }) => (
                    <Cell key={name} fill={color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [value, name]}
                  contentStyle={{
                    borderRadius: "0.75rem",
                    borderColor: "#e2e8f0",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  content={<PriorityLegend data={data} />}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div className="flex h-64 items-center justify-center px-4 text-center text-sm text-slate-500">
          No incidents to display yet.
        </div>
      )}
    </section>
  );
}

export default PriorityChart;
