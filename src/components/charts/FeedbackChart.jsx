import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Jan", feedback: 120 },
  { month: "Feb", feedback: 180 },
  { month: "Mar", feedback: 250 },
  { month: "Apr", feedback: 320 },
  { month: "May", feedback: 410 },
  { month: "Jun", feedback: 520 },
];

function FeedbackChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          Feedback Overview
        </h2>

        <p className="text-sm text-slate-500">
          Monthly feedback submissions
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="feedback" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="feedback"
              stroke="#2563EB"
              strokeWidth={3}
              fill="url(#feedback)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default FeedbackChart;