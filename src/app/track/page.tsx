"use client";

import { useState } from "react";
import TrackingTimeline from "@/components/TrackingTimeline";
import { Search, Package, MapPin, Loader2 } from "lucide-react";

interface TrackingEvent {
  id: string;
  label: string;
  location: string;
  completed: boolean;
  createdAt: string;
}

interface Booking {
  reference: string;
  senderName: string;
  senderAddress: string;
  receiverName: string;
  receiverState: string;
  weightKg: number;
  itemType: string;
  status: string;
  totalAmount: number;
  paymentStatus: string;
  createdAt: string;
  trackingEvents: TrackingEvent[];
}

const STATUS_COLORS: Record<string, string> = {
  Booked: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Collected: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "In Transit": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Customs: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "Out for Delivery": "bg-[#00c853]/20 text-[#00c853] border-[#00c853]/30",
  Delivered: "bg-[#00c853]/20 text-[#00c853] border-[#00c853]/30",
};

export default function TrackPage() {
  const [ref, setRef] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ref.trim()) return;

    setLoading(true);
    setError("");
    setBooking(null);

    try {
      const res = await fetch(`/api/track?ref=${encodeURIComponent(ref.trim().toUpperCase())}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Booking not found. Please check your reference and try again.");
      } else {
        setBooking(data.booking);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a] py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#f0f4ff]">Track Your Parcel</h1>
          <p className="text-[#6b7fa3] mt-2 text-sm">
            Enter your booking reference to see live shipment status
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleTrack} className="flex gap-3 mb-8">
          <input
            type="text"
            value={ref}
            onChange={(e) => setRef(e.target.value.toUpperCase())}
            placeholder="e.g. TGL-2025-AB12"
            className="flex-1 bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-[#f0f4ff] placeholder-[#6b7fa3] focus:outline-none focus:border-[#00c853] focus:ring-1 focus:ring-[#00c853] text-sm"
          />
          <button
            type="submit"
            disabled={loading || !ref.trim()}
            className="bg-[#00c853] hover:bg-[#00a846] disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 text-sm transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {loading ? "Searching..." : "Track"}
          </button>
        </form>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {booking && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Status Card */}
            <div className="bg-[#111827] rounded-2xl p-6 border border-white/10">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-[#6b7fa3] text-xs uppercase tracking-wide mb-1">Booking Reference</p>
                  <p className="text-[#00c853] font-bold text-xl">{booking.reference}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border whitespace-nowrap ${
                    STATUS_COLORS[booking.status] || "bg-gray-500/20 text-gray-400 border-gray-500/30"
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="flex items-start gap-2">
                  <Package className="w-4 h-4 text-[#00c853] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[#6b7fa3] text-xs">Route</p>
                    <p className="text-[#f0f4ff] text-sm font-medium">UK → Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#00c853] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[#6b7fa3] text-xs">Destination</p>
                    <p className="text-[#f0f4ff] text-sm font-medium">{booking.receiverState}, Nigeria</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm bg-[#0a0e1a] rounded-xl p-4">
                <div>
                  <p className="text-[#6b7fa3] text-xs mb-0.5">Sender</p>
                  <p className="text-[#f0f4ff] text-sm">{booking.senderName}</p>
                </div>
                <div>
                  <p className="text-[#6b7fa3] text-xs mb-0.5">Receiver</p>
                  <p className="text-[#f0f4ff] text-sm">{booking.receiverName}</p>
                </div>
                <div>
                  <p className="text-[#6b7fa3] text-xs mb-0.5">Weight</p>
                  <p className="text-[#f0f4ff] text-sm">{booking.weightKg}kg · {booking.itemType}</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-[#111827] rounded-2xl p-6 border border-white/10">
              <h2 className="text-[#f0f4ff] font-bold mb-6">Shipment Journey</h2>
              {booking.trackingEvents.length > 0 ? (
                <TrackingTimeline events={booking.trackingEvents} />
              ) : (
                <p className="text-[#6b7fa3] text-sm">
                  Tracking events will appear after payment confirmation.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
