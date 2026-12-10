"use client";

import { useEffect, useState } from "react";

function formatIDR(num) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num || 0);
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setOrders(json.data);
      });
  }, []);

  return (
    <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
          <tr>
            <th className="py-3 px-4">Order #</th>
            <th className="py-3 px-4">Customer</th>
            <th className="py-3 px-4">Email</th>
            <th className="py-3 px-4">Total</th>
            <th className="py-3 px-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="py-3 px-4 font-mono text-xs font-medium">{o.orderNumber}</td>
              <td className="py-3 px-4 font-medium">{o.customerName}</td>
              <td className="py-3 px-4 text-slate-500 dark:text-slate-400">{o.customerEmail}</td>
              <td className="py-3 px-4">{formatIDR(o.totalAmount)}</td>
              <td className="py-3 px-4">
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  {o.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
