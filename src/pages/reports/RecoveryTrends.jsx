import "./recoveryTrends.css";
import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function RecoveryTrends() {
  const [filter, setFilter] = useState("days");

  const recoveryData = {
    days: [
      { label: "01/04/2026", recovered: 12000 },
      { label: "02/04/2026", recovered: 18000 },
      { label: "03/04/2026", recovered: 15000 },
      { label: "04/04/2026", recovered: 22000 },
      { label: "05/04/2026", recovered: 19500 },
      { label: "06/04/2026", recovered: 25000 },
      { label: "07/04/2026", recovered: 21000 },
    ],
    weeks: [
      { label: "Week 1", recovered: 85000 },
      { label: "Week 2", recovered: 112000 },
      { label: "Week 3", recovered: 97000 },
      { label: "Week 4", recovered: 128000 },
      { label: "Week 1", recovered: 85000 },
      { label: "Week 2", recovered: 112000 },
      { label: "Week 3", recovered: 97000 },
      { label: "Week 4", recovered: 128000 },
      { label: "Week 1", recovered: 85000 },
      { label: "Week 2", recovered: 112000 },
      { label: "Week 3", recovered: 97000 },
      { label: "Week 4", recovered: 128000 },
    ],
    months: [
      { label: "Jan/2026", recovered: 320000 },
      { label: "Feb/2026", recovered: 410000 },
      { label: "Mar/2026", recovered: 385000 },
      { label: "Apr/2026", recovered: 460000 },
      { label: "May/2026", recovered: 490000 },
      { label: "Jun/2026", recovered: 530000 },
    ],
  };

  const chartData = useMemo(() => recoveryData[filter], [filter]);

  const formatCurrency = (value) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  return (
    <div className="recovery-trends-card">
      <div className="recovery-trends-header">
        <div>
          <h2 className="recovery-trends-title">Recovery Trends</h2>
          <p className="recovery-trends-subtitle">
            Recovered amount across selected time periods
          </p>
        </div>

        <div className="filter-buttons">
          <button
            className={filter === "days" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("days")}
          >
            Days
          </button>

          <button
            className={filter === "weeks" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("weeks")}
          >
            Weeks
          </button>

          <button
            className={filter === "months" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("months")}
          >
            Months
          </button>
        </div>
      </div>

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12 }}
              angle={filter === "days" ? -20 : 0}
              textAnchor={filter === "days" ? "end" : "middle"}
              interval={0}
            />
            <YAxis
              tickFormatter={formatCurrency}
              tick={{ fontSize: 12 }}
              width={90}
            />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Line
              type="monotone"
              dataKey="recovered"
              stroke="#2f6f4f"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}