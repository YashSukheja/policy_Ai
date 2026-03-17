import { Lightbulb } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const sectorData = [
  { name: "Agriculture", value: 320 },
  { name: "Education", value: 280 },
  { name: "Healthcare", value: 210 },
  { name: "Technology", value: 190 },
  { name: "Finance", value: 150 },
];

const trendData = [
  { month: "Jan", schemes: 45 },
  { month: "Feb", schemes: 52 },
  { month: "Mar", schemes: 68 },
  { month: "Apr", schemes: 73 },
  { month: "May", schemes: 89 },
  { month: "Jun", schemes: 95 },
];

const pieData = [
  { name: "Startup Schemes", value: 35 },
  { name: "Agriculture", value: 25 },
  { name: "Education", value: 20 },
  { name: "Healthcare", value: 15 },
  { name: "Other", value: 5 },
];

const COLORS = ["hsl(224,58%,33%)", "hsl(174,58%,40%)", "hsl(200,50%,35%)", "hsl(224,58%,50%)", "hsl(174,58%,55%)"];

export default function Insights() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-secondary" />
        <h1 className="text-xl font-bold text-foreground">AI Insights</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl shadow-card p-6">
          <h2 className="font-semibold text-foreground mb-4">Most Searched Policy Sectors</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sectorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(224,58%,33%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl shadow-card p-6">
          <h2 className="font-semibold text-foreground mb-4">Policy Engagement Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={3}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {pieData.map((d, i) => (
              <span key={d.name} className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} /> {d.name}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-card p-6 lg:col-span-2">
          <h2 className="font-semibold text-foreground mb-4">Trending Government Schemes</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="schemes" stroke="hsl(174,58%,40%)" strokeWidth={3} dot={{ fill: "hsl(174,58%,40%)", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
