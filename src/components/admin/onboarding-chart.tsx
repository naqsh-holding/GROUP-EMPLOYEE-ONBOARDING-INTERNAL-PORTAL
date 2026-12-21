"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { name: "Welcome", value: 42 },
  { name: "Group", value: 39 },
  { name: "Company", value: 36 },
  { name: "Role", value: 31 },
  { name: "Setup", value: 27 },
  { name: "Policies", value: 22 },
  { name: "Done", value: 18 },
];

export function OnboardingChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            tick={{ fill: "#8a8f98", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#8a8f98", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgb(255 255 255 / 4%)" }}
            contentStyle={{
              background: "#161718",
              border: "1px solid rgb(255 255 255 / 8%)",
              borderRadius: 12,
            }}
          />
          <Bar dataKey="value" fill="#f7f8f8" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
