"use client";

import { useEffect, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { TRACKING_STATUSES } from "@/lib/constants";

interface Booking {
  id: string;
  reference: string;
  senderName: string;
  receiverState: string;
  weightKg: number;
  totalAmount: number;
  paymentStatus: string;
  status: string;
  createdAt: string;
  senderEmail: string;
}

const PAYMENT_BADGE: Record<string, string> = {
  paid: "bg-[#00c853]/20 text-[#00c853] border-[#00c853]/30",
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  failed: "bg-red-500/20 text-red-400 border-red-500/30",
};

const STATUS_BADGE: Record<string, string> = {
  Booked: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Collected: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "In Transit": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Customs: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "Out for Delivery": "bg-[#00c853]/20 text-[#00c853] border-[#00c853]/30",
  Delivered: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/bookings");
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch {
      console.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (bookingId: string, newStatus: string) => {
    setUpdating(bookingId);
    try {
      const res = await fetch("/api/admin/update-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, newStatus }),
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
        );
      }
    } catch {
      console.error("Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a] py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#f0f4ff]">Admin Panel</h1>
            <p className="text-[#6b7fa3] text-sm mt-1">Manage all bookings and update shipment statuses</p>
          </div>
          <button
            onClick={fetchBookings}
            className="flex items-center gap-2 bg-[#111827] border border-white/10 text-[#6b7fa3] hover:text-[#f0f4ff] px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#00c853] animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#6b7fa3]">No bookings found.</p>
          </div>
        ) : (
          <>
            {/* Stats bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Total Bookings", value: bookings.length },
                { label: "Paid", value: bookings.filter((b) => b.paymentStatus === "paid").length },
                { label: "In Transit", value: bookings.filter((b) => b.status === "In Transit").length },
                { label: "Delivered", value: bookings.filter((b) => b.status === "Delivered").length },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#111827] rounded-xl p-4 border border-white/10">
                  <p className="text-[#6b7fa3] text-xs">{stat.label}</p>
                  <p className="text-[#f0f4ff] text-2xl font-bold mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Table (desktop) */}
            <div className="hidden lg:block bg-[#111827] rounded-2xl border border-white/10 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    {["Reference", "Sender", "Receiver State", "Weight", "Total", "Payment", "Status", "Update Status"].map((h) => (
                      <th key={h} className="text-left text-[#6b7fa3] text-xs font-medium uppercase tracking-wide px-4 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="px-4 py-3">
                        <span className="text-[#00c853] font-mono text-sm font-bold">{b.reference}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[#f0f4ff] text-sm">{b.senderName}</p>
                        <p className="text-[#6b7fa3] text-xs">{b.senderEmail}</p>
                      </td>
                      <td className="px-4 py-3 text-[#f0f4ff] text-sm">{b.receiverState}</td>
                      <td className="px-4 py-3 text-[#f0f4ff] text-sm">{b.weightKg}kg</td>
                      <td className="px-4 py-3 text-[#f0f4ff] text-sm font-semibold">£{b.totalAmount.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${PAYMENT_BADGE[b.paymentStatus] || ""}`}>
                          {b.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${STATUS_BADGE[b.status] || ""}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <select
                            defaultValue={b.status}
                            onChange={(e) => handleStatusUpdate(b.id, e.target.value)}
                            disabled={updating === b.id}
                            className="bg-[#0a0e1a] border border-white/10 rounded-lg px-2 py-1.5 text-[#f0f4ff] text-xs focus:outline-none focus:border-[#00c853] disabled:opacity-60"
                          >
                            {TRACKING_STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {updating === b.id && (
                            <Loader2 className="w-3.5 h-3.5 text-[#00c853] animate-spin" />
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="lg:hidden space-y-4">
              {bookings.map((b) => (
                <div key={b.id} className="bg-[#111827] rounded-2xl p-5 border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[#00c853] font-mono font-bold">{b.reference}</span>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${PAYMENT_BADGE[b.paymentStatus] || ""}`}>
                        {b.paymentStatus}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                    <div>
                      <p className="text-[#6b7fa3] text-xs">Sender</p>
                      <p className="text-[#f0f4ff]">{b.senderName}</p>
                    </div>
                    <div>
                      <p className="text-[#6b7fa3] text-xs">Dest.</p>
                      <p className="text-[#f0f4ff]">{b.receiverState}</p>
                    </div>
                    <div>
                      <p className="text-[#6b7fa3] text-xs">Weight</p>
                      <p className="text-[#f0f4ff]">{b.weightKg}kg</p>
                    </div>
                    <div>
                      <p className="text-[#6b7fa3] text-xs">Total</p>
                      <p className="text-[#f0f4ff] font-semibold">£{b.totalAmount.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      defaultValue={b.status}
                      onChange={(e) => handleStatusUpdate(b.id, e.target.value)}
                      disabled={updating === b.id}
                      className="flex-1 bg-[#0a0e1a] border border-white/10 rounded-lg px-3 py-2 text-[#f0f4ff] text-sm focus:outline-none focus:border-[#00c853] disabled:opacity-60"
                    >
                      {TRACKING_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {updating === b.id && (
                      <Loader2 className="w-4 h-4 text-[#00c853] animate-spin" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
