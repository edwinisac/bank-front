import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./overdueCollectionPie.css";

const overdueData = [
  { name: "Critical", value: 35 },
  { name: "Pending", value: 30 },
  { name: "Negotiation", value: 20 },
  { name: "Collected", value: 15 },
];

const COLORS = ["#2f5d37", "#4f8154", "#7aa17d", "#cfe0d1"];

export default function OverdueCollectionPie() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 560);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 560);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="overdue-collection">
      <div className="overdue-collection-header">
        <div>
          <h2 className="overdue-collection-title">Overdue Collection</h2>
          <p className="overdue-collection-subtitle">
            Recovery stage distribution across overdue cases
          </p>
        </div>
      </div>

      <div className="overdue-collection-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={overdueData}
              cx="50%"
              cy="50%"
              innerRadius={isMobile ? 28 : 48}
              outerRadius={isMobile ? 62 : 95}
              paddingAngle={3}
              dataKey="value"
            >
              {overdueData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e6ece8",
                boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
              }}
            />
            <Legend
              wrapperStyle={{
                fontSize: isMobile ? "11px" : "13px",
                paddingTop: "8px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}