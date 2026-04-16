"use client";

import { BookingFormData } from "@/app/book/page";
import { PRICING } from "@/lib/constants";
import { Loader2 } from "lucide-react";

interface Props {
  data: BookingFormData;
  onPay: () => void;
  loading: boolean;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-[#6b7fa3] text-sm">{label}</span>
      <span className="text-[#f0f4ff] text-sm font-medium text-right max-w-[60%]">{value}</span>
    </div>
  );
}

export default function Step4Review({ data, onPay, loading }: Props) {
  const weight = parseFloat(data.weightKg as unknown as string) || 0;
  const shipping = weight * PRICING.shippingPerKg;
  const insurance = weight * PRICING.insurancePerKg;
  const collection = data.collectionType === "collection" ? PRICING.collectionFee : 0;
  const total = shipping + insurance + collection;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-[#f0f4ff]">Review & Pay</h2>
      <p className="text-[#6b7fa3] text-sm">
        Please review your booking details before proceeding to payment.
      </p>

      {/* Sender */}
      <div className="bg-[#0a0e1a] rounded-xl p-5 border border-white/10">
        <h3 className="text-[#00c853] text-xs font-bold uppercase tracking-wider mb-3">
          Sender
        </h3>
        <Row label="Name" value={data.senderName} />
        <Row label="Phone" value={data.senderPhone} />
        <Row label="Email" value={data.senderEmail} />
        <Row label="Address" value={data.senderAddress} />
        <Row
          label="Collection"
          value={data.collectionType === "collection" ? "Door Collection" : "Drop Off at Depot"}
        />
        {data.collectionType === "collection" && data.collectionDate && (
          <Row label="Collection Date" value={data.collectionDate} />
        )}
      </div>

      {/* Receiver */}
      <div className="bg-[#0a0e1a] rounded-xl p-5 border border-white/10">
        <h3 className="text-[#00c853] text-xs font-bold uppercase tracking-wider mb-3">
          Receiver
        </h3>
        <Row label="Name" value={data.receiverName} />
        <Row label="Phone" value={data.receiverPhone} />
        <Row label="Address" value={data.receiverAddress} />
        <Row label="State" value={data.receiverState} />
      </div>

      {/* Shipment */}
      <div className="bg-[#0a0e1a] rounded-xl p-5 border border-white/10">
        <h3 className="text-[#00c853] text-xs font-bold uppercase tracking-wider mb-3">
          Shipment
        </h3>
        <Row label="Item Type" value={data.itemType} />
        <Row label="Weight" value={`${weight}kg`} />
        <Row label="Description" value={data.description} />
        <Row label="Declared Value" value={`£${parseFloat(data.declaredValue as unknown as string).toFixed(2)}`} />
      </div>

      {/* Cost breakdown */}
      <div className="bg-[#00c853]/5 rounded-xl p-5 border border-[#00c853]/30">
        <h3 className="text-[#00c853] text-xs font-bold uppercase tracking-wider mb-3">
          Cost Breakdown
        </h3>
        <Row label={`Shipping (${weight}kg × £${PRICING.shippingPerKg})`} value={`£${shipping.toFixed(2)}`} />
        <Row label={`Insurance (${weight}kg × £${PRICING.insurancePerKg})`} value={`£${insurance.toFixed(2)}`} />
        {data.collectionType === "collection" && (
          <Row label="Collection Fee" value={`£${collection.toFixed(2)}`} />
        )}
        <div className="flex justify-between pt-3 mt-1 border-t border-[#00c853]/20">
          <span className="text-[#f0f4ff] font-bold">Total Due</span>
          <span className="text-[#00c853] font-bold text-xl">£{total.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={onPay}
        disabled={loading}
        className="w-full bg-[#00c853] hover:bg-[#00a846] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Redirecting to payment...
          </>
        ) : (
          <>
            Pay £{total.toFixed(2)} with Card
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>

      <p className="text-center text-[#6b7fa3] text-xs">
        Secured by Stripe. Your card details are never stored on our servers.
      </p>
    </div>
  );
}
