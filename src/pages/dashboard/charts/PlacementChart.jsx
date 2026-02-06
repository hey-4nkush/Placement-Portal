import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", placed: 5 },
  { month: "Feb", placed: 12 },
  { month: "Mar", placed: 8 },
  { month: "Apr", placed: 20 },
  { month: "May", placed: 15 },
  { month: "Jun", placed: 25 },
];

export default function PlacementChart() {
  return (
    <div>
      <h3 style={{ marginBottom: 10 }}>Placements Trend</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="placed" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
