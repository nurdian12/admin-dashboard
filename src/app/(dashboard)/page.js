"use client";

import { useEffect, useState } from "react";
import { Users, Package, ShoppingCart, DollarSign, Activity } from "lucide-react";

function formatIDR(num) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num || 0);
}

const monthlyRevenue = [
  { month: "Jul", value: 4200000 },
  { month: "Agu", value: 5800000 },
  { month: "Sep", value: 5100000 },
  { month: "Okt", value: 7400000 },
  { month: "Nov", value: 6900000 },
  { month: "Des", value: 8650000 },
];

export default function DashboardOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analytics/summary")
      .then((r) => r.json())
      .then((res) => {
        if (res.success) setData(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  const kpis = [
    {
      label: "Total Revenue",
      value: formatIDR(data?.kpis?.totalRevenue),
      icon: DollarSign,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-900/30",
    },
    {
      label: "Total Users",
      value: data?.kpis?.totalUsers ?? 0,
      icon: Users,
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30",
    },
    {
      label: "Total Products",
      value: data?.kpis?.totalProducts ?? 0,
      icon: Package,
      color: "text-amber-600 bg-amber-50 dark:bg-amber-900/30",
    },
    {
      label: "Total Orders",
      value: data?.kpis?.totalOrders ?? 0,
      icon: ShoppingCart,
      color: "text-purple-600 bg-purple-50 dark:bg-purple-900/30",
    },
  ];

  const maxRev = Math.max(...monthlyRevenue.map((m) => m.value));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </p>
                <p className="text-xl font-bold mt-1">{kpi.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-sm mb-4">Tren Pendapatan (6 Bulan Terakhir)</h3>
          <div className="h-52 flex items-end gap-4 pt-4">
            {monthlyRevenue.map((item) => {
              const heightPct = Math.round((item.value / maxRev) * 100);
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {(item.value / 1000000).toFixed(1)}jt
                  </span>
                  <div
                    className="w-full max-w-12 rounded-t-lg bg-blue-600 hover:bg-blue-500 transition-all"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-xs font-medium">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-blue-600" />
            <h3 className="font-semibold text-sm">Aktivitas Terbaru</h3>
          </div>
          <div className="space-y-3">
            {(data?.activities || []).map((act) => (
              <div
                key={act.id}
                className="text-xs pb-3 border-b last:border-b-0 border-slate-100 dark:border-slate-700"
              >
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  {act.action}
                </p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  {act.user?.name} • {act.target || "-"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-sm mb-4">Transaksi Terbaru</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-2.5 pr-4">Order #</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Total</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {(data?.recentOrders || []).map((order) => (
                <tr key={order.id}>
                  <td className="py-3 pr-4 font-medium">{order.orderNumber}</td>
                  <td className="py-3 pr-4">{order.customerName}</td>
                  <td className="py-3 pr-4">{formatIDR(order.totalAmount)}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
