import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CATEGORIES = [
  "Hardware",
  "Software",
  "Network",
  "Server",
  "Database",
  "Other",
];

function CategoryChart({ incidentsByCategory = {} }) {
  const data = CATEGORIES.map((category) => ({
    category,
    count: Number(incidentsByCategory[category]) || 0,
  }));
  const hasIncidents = data.some(({ count }) => count > 0);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <h3 className="font-semibold text-slate-900">Incidents by Category</h3>
        <p className="mt-1 text-sm text-slate-500">
          Number of incidents in each category
        </p>
      </div>
      {!hasIncidents && (
        <p className="mt-3 text-sm text-slate-500">
          No incidents recorded yet; all category counts are zero.
        </p>
      )}
      <div className="mt-4 h-64 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 12, bottom: 4, left: 0 }}
          >
            <CartesianGrid stroke="#e2e8f0" horizontal={false} />
            <XAxis
              type="number"
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              allowDataOverflow={false}
            />
            <YAxis
              type="category"
              dataKey="category"
              width={82}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#475569", fontSize: 11 }}
            />
            <Tooltip
              formatter={(value) => [value, "Incidents"]}
              contentStyle={{
                borderRadius: "0.75rem",
                borderColor: "#e2e8f0",
              }}
            />
            <Bar
              dataKey="count"
              fill="#2563eb"
              radius={[0, 5, 5, 0]}
              barSize={18}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default CategoryChart;
