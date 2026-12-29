"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data30 = [
  { name: "1", visits: 400, sales: 240 },
  { name: "5", visits: 300, sales: 139 },
  { name: "10", visits: 500, sales: 380 },
  { name: "15", visits: 280, sales: 190 },
  { name: "20", visits: 590, sales: 420 },
  { name: "25", visits: 430, sales: 310 },
  { name: "30", visits: 620, sales: 480 },
];

const data7 = data30.slice(-3);

export default function Dashboard() {
  const [period, setPeriod] = useState("30d");
  const chartData = period === "30d" ? data30 : data7;

  return (
    <main className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="border rounded px-3 py-1 text-sm"
        >
          <option value="7d">Últimos 7 dias</option>
          <option value="30d">Últimos 30 dias</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card title="Visitas" value="12.4k" change="+12%" />
        <Card title="Vendas" value="2.1k" change="+8%" />
        <Card title="Receita" value="8.420 €" change="+15%" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-medium mb-4">Visitas</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="visits" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="font-medium mb-4">Vendas</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  );
}

function Card({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      <p className="text-sm text-green-600 mt-1">{change}</p>
    </div>
  );
}
