import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import "./agentsPerformanceChart.css";

const agentsData = [
  { name: "John", collection: 760000 },
  { name: "Priya", collection: 540000 },
  { name: "Arun", collection: 880000 },
  { name: "Meera", collection: 690000 },
  { name: "Rahul", collection: 910000 },
];

const barColors = ["#2f5d37", "#4f8154", "#6e9a71", "#88b28b", "#a7c8a8"];

export default function AgentsPerformanceChart() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 560);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 560);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="agents-performance">
      <div className="agents-performance-header">
        <div>
          <h2 className="agents-performance-title">Agents Performance</h2>
          <p className="agents-performance-subtitle">
            Agent-wise total recovered amount
          </p>
        </div>
      </div>

      <div className="agents-performance-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={agentsData}
            margin={{
              top: 10,
              right: isMobile ? 0 : 10,
              left: isMobile ? -25 : -10,
              bottom: 5,
            }}
            barCategoryGap={isMobile ? "18%" : "24%"}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: isMobile ? 10 : 12 }} />
            <YAxis tick={{ fontSize: isMobile ? 10 : 12 }} />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e6ece8",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
              }}
            />
            <Bar
              dataKey="collection"
              radius={[10, 10, 0, 0]}
              maxBarSize={isMobile ? 26 : 42}
            >
              {agentsData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={barColors[index % barColors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}