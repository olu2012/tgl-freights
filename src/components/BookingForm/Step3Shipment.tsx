"use client";

import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import { BookingFormData } from "@/app/book/page";
import { ITEM_TYPES } from "@/lib/constants";
import QuoteCalculator from "@/components/QuoteCalculator";

interface Props {
  register: UseFormRegister<BookingFormData>;
  errors: FieldErrors<BookingFormData>;
  watch: UseFormWatch<BookingFormData>;
}

const inputClass =
  "w-full bg-[#0a0e1a] border border-white/10 rounded-lg px-4 py-2.5 text-[#f0f4ff] placeholder-[#6b7fa3] focus:outline-none focus:border-[#00c853] focus:ring-1 focus:ring-[#00c853] text-sm transition-colors";
const labelClass = "block text-sm font-medium text-[#6b7fa3] mb-1.5";
const errorClass = "text-red-400 text-xs mt-1";

export default function Step3Shipment({ register, errors, watch }: Props) {
  const weightKg = parseFloat(watch("weightKg") as unknown as string) || 0;
  const collectionType = watch("collectionType");

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-bold text-[#f0f4ff]">Shipment Details</h2>
      <p className="text-[#6b7fa3] text-sm">Tell us what you&apos;re shipping.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Item Type *</label>
          <select
            {...register("itemType", { required: "Please select an item type" })}
            className={inputClass}
          >
            <option value="">Select item type</option>
            {ITEM_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.itemType && <p className={errorClass}>{errors.itemType.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Weight (kg) *</label>
          <input
            {...register("weightKg", {
              required: "Weight is required",
              min: { value: 0.1, message: "Minimum weight is 0.1kg" },
              max: { value: 5000, message: "Maximum weight is 5000kg" },
            })}
            type="number"
            step="0.1"
            min="0.1"
            placeholder="e.g. 10"
            className={inputClass}
          />
          {errors.weightKg && <p className={errorClass}>{errors.weightKg.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Description *</label>
        <textarea
          {...register("description", {
            required: "Description is required",
            minLength: { value: 10, message: "Please provide at least 10 characters" },
          })}
          placeholder="Brief description of the contents (e.g. 2 pairs of trainers, 3 shirts, 1 phone)"
          rows={3}
          className={inputClass + " resize-none"}
        />
        {errors.description && <p className={errorClass}>{errors.description.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Declared Value (£) *</label>
        <input
          {...register("declaredValue", {
            required: "Declared value is required",
            min: { value: 1, message: "Value must be at least £1" },
          })}
          type="number"
          step="0.01"
          min="1"
          placeholder="e.g. 250"
          className={inputClass}
        />
        <p className="text-[#6b7fa3] text-xs mt-1">
          Used for customs declaration and insurance purposes.
        </p>
        {errors.declaredValue && <p className={errorClass}>{errors.declaredValue.message}</p>}
      </div>

      <QuoteCalculator weightKg={weightKg} collectionType={collectionType} />
    </div>
  );
}
