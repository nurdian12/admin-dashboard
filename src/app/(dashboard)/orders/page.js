"use client";

import { useEffect, useState } from "react";

function formatIDR(num) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num || 0);
}

const ORDER_STATUSES = ["PENDING", "PAID", "SHIPPED", "COMPLETED", "CANCELLED"];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  async function loadOrders() {
    const res = await fetch("/api/orders");
    const json = await res.json();
    if (json.success) setOrders(json.data);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function handleStatusChange(id, status) {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadOrders();
  }

  return (
    <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
          <tr>
            <th className="py-3 px-4">Order #</th>
            <th className="py-3 px-4">Customer</th>
            <th className="py-3 px-4">Email</th>
            <th className="py-3 px-4">Total</th>
            <th className="py-3 px-4">Status (Ubah Langsung)</th>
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
                <select
                  value={o.status}
                  onChange={(e) => handleStatusChange(o.id, e.target.value)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
