"use client";

import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

interface Point {
  name: string;
  decisionScore: number;
  riskScore: number;
  npvUsdM: number;
}

const COLORS = ["#2563eb", "#16a34a", "#d97706", "#9333ea", "#dc2626"];

export function PortfolioChart({ data }: { data: Point[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis
          type="number"
          dataKey="riskScore"
          name="Risk"
          domain={[0, 100]}
          label={{ value: "Composite Risk →", position: "insideBottom", offset: -10, fontSize: 12 }}
          tick={{ fontSize: 12 }}
        />
        <YAxis
          type="number"
          dataKey="decisionScore"
          name="Decision Score"
          domain={[0, 100]}
          label={{ value: "Decision Score →", angle: -90, position: "insideLeft", fontSize: 12 }}
          tick={{ fontSize: 12 }}
        />
        <ZAxis type="number" dataKey="npvUsdM" range={[80, 600]} name="NPV ($M)" />
        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value: number, name: string) => [value, name]}
          labelFormatter={() => ""}
        />
        <Scatter data={data} name="Assets">
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
}
