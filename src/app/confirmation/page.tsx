"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Package, Search } from "lucide-react";
import { Suspense } from "react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");

  return (
    <div className="min-h-screen bg-[#0a0e1a] flex items-center justify-center py-10 px-4">
      <div className="max-w-lg w-full">
        <div className="bg-[#111827] rounded-2xl p-8 border border-white/10 text-center shadow-2xl">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-[#00c853]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#00c853]/30">
            <CheckCircle className="w-10 h-10 text-[#00c853]" />
          </div>

          <h1 className="text-3xl font-bold text-[#f0f4ff] mb-2">Booking Confirmed!</h1>
          <p className="text-[#6b7fa3] mb-8">
            Your shipment has been successfully booked and payment received.
          </p>

          {/* Reference */}
          {ref && (
            <div className="bg-[#0a0e1a] rounded-xl p-6 border border-[#00c853]/20 mb-8">
              <p className="text-[#6b7fa3] text-xs uppercase tracking-widest mb-2">
                Your Booking Reference
              </p>
              <p className="text-[#00c853] text-3xl font-bold tracking-widest">{ref}</p>
              <p className="text-[#6b7fa3] text-xs mt-2">
                Save this reference to track your shipment
              </p>
            </div>
          )}

          {/* Email notice */}
          <div className="bg-[#1e2537] rounded-xl p-4 mb-8 flex items-start gap-3 text-left">
            <Package className="w-5 h-5 text-[#00c853] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[#f0f4ff] text-sm font-semibold">Confirmation Email Sent</p>
              <p className="text-[#6b7fa3] text-xs mt-0.5">
                A booking confirmation with shipment details has been sent to your email address.
              </p>
            </div>
          </div>

          {/* What happens next */}
          <div className="text-left mb-8 space-y-3">
            <h3 className="text-[#f0f4ff] font-semibold text-sm">What happens next?</h3>
            {[
              "Our team will contact you to confirm collection or confirm your drop-off window.",
              "You can track your shipment in real-time using your booking reference.",
              "Estimated delivery to Nigeria is 7–14 business days.",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-[#00c853]/20 text-[#00c853] text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                  {i + 1}
                </div>
                <p className="text-[#6b7fa3] text-sm">{step}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/track"
              className="flex-1 bg-[#00c853] hover:bg-[#00a846] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
            >
              <Search className="w-4 h-4" />
              Track My Shipment
            </Link>
            <Link
              href="/"
              className="flex-1 bg-[#1e2537] hover:bg-[#2a3347] text-[#f0f4ff] font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors border border-white/10"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0e1a] flex items-center justify-center">
        <div className="text-[#6b7fa3]">Loading...</div>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  );
}
