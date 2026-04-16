"use client";

import { PRICING } from "@/lib/constants";

interface Props {
  weightKg: number;
  collectionType: string;
}

export default function QuoteCalculator({ weightKg, collectionType }: Props) {
  const weight = isNaN(weightKg) ? 0 : Math.max(0, weightKg);
  const shipping = weight * PRICING.shippingPerKg;
  const insurance = weight * PRICING.insurancePerKg;
  const collection = collectionType === "collection" ? PRICING.collectionFee : 0;
  const total = shipping + insurance + collection;

  return (
    <div className="bg-[#0a0e1a] rounded-xl p-5 border border-[#00c853]/20 mt-4">
      <h3 className="text-[#00c853] font-semibold text-sm mb-3 uppercase tracking-wide">
        Live Quote
      </h3>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[#6b7fa3]">
            Shipping ({weight}kg × £{PRICING.shippingPerKg})
          </span>
          <span className="text-[#f0f4ff] font-medium">£{shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#6b7fa3]">
            Insurance ({weight}kg × £{PRICING.insurancePerKg})
          </span>
          <span className="text-[#f0f4ff] font-medium">£{insurance.toFixed(2)}</span>
        </div>
        {collectionType === "collection" && (
          <div className="flex justify-between text-sm">
            <span className="text-[#6b7fa3]">Collection Fee</span>
            <span className="text-[#f0f4ff] font-medium">£{collection.toFixed(2)}</span>
          </div>
        )}
        <div className="border-t border-white/10 pt-2 mt-2 flex justify-between">
          <span className="text-[#f0f4ff] font-bold">Total</span>
          <span className="text-[#00c853] font-bold text-lg">£{total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
