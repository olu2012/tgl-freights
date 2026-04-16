"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { BookingFormData } from "@/app/book/page";
import { NIGERIAN_STATES } from "@/lib/constants";

interface Props {
  register: UseFormRegister<BookingFormData>;
  errors: FieldErrors<BookingFormData>;
}

const inputClass =
  "w-full bg-[#0a0e1a] border border-white/10 rounded-lg px-4 py-2.5 text-[#f0f4ff] placeholder-[#6b7fa3] focus:outline-none focus:border-[#00c853] focus:ring-1 focus:ring-[#00c853] text-sm transition-colors";
const labelClass = "block text-sm font-medium text-[#6b7fa3] mb-1.5";
const errorClass = "text-red-400 text-xs mt-1";

export default function Step2Receiver({ register, errors }: Props) {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-bold text-[#f0f4ff]">Receiver Details</h2>
      <p className="text-[#6b7fa3] text-sm">Who will receive the shipment in Nigeria?</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            {...register("receiverName", { required: "Receiver's full name is required" })}
            placeholder="Adaeze Okafor"
            className={inputClass}
          />
          {errors.receiverName && <p className={errorClass}>{errors.receiverName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Nigerian Phone Number *</label>
          <input
            {...register("receiverPhone", { required: "Nigerian phone number is required" })}
            placeholder="+234 801 234 5678"
            className={inputClass}
          />
          {errors.receiverPhone && <p className={errorClass}>{errors.receiverPhone.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Delivery Address *</label>
        <textarea
          {...register("receiverAddress", { required: "Delivery address is required" })}
          placeholder="12 Broad Street, Lagos Island"
          rows={2}
          className={inputClass + " resize-none"}
        />
        {errors.receiverAddress && <p className={errorClass}>{errors.receiverAddress.message}</p>}
      </div>

      <div>
        <label className={labelClass}>State *</label>
        <select
          {...register("receiverState", { required: "Please select a state" })}
          className={inputClass}
        >
          <option value="">Select Nigerian State</option>
          {NIGERIAN_STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
        {errors.receiverState && <p className={errorClass}>{errors.receiverState.message}</p>}
      </div>
    </div>
  );
}
