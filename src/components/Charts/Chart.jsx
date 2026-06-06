import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * Chart Component
 * @param {Array} data - Array of objects with { name, value }
 * Example: [{ name: "Jan", value: 10 }, { name: "Feb", value: 20 }]
 */
export default function Chart({ data }) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h3 className="text-lg font-bold mb-4">Analytics</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="5 5" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
