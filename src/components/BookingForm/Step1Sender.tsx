"use client";

import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import { BookingFormData } from "@/app/book/page";

interface Props {
  register: UseFormRegister<BookingFormData>;
  errors: FieldErrors<BookingFormData>;
  watch: UseFormWatch<BookingFormData>;
}

const inputClass =
  "w-full bg-[#0a0e1a] border border-white/10 rounded-lg px-4 py-2.5 text-[#f0f4ff] placeholder-[#6b7fa3] focus:outline-none focus:border-[#00c853] focus:ring-1 focus:ring-[#00c853] text-sm transition-colors";
const labelClass = "block text-sm font-medium text-[#6b7fa3] mb-1.5";
const errorClass = "text-red-400 text-xs mt-1";

export default function Step1Sender({ register, errors, watch }: Props) {
  const collectionType = watch("collectionType");

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-bold text-[#f0f4ff]">Sender Details</h2>
      <p className="text-[#6b7fa3] text-sm">Tell us who is sending the shipment.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            {...register("senderName", { required: "Full name is required" })}
            placeholder="John Smith"
            className={inputClass}
          />
          {errors.senderName && <p className={errorClass}>{errors.senderName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Phone Number *</label>
          <input
            {...register("senderPhone", { required: "Phone number is required" })}
            placeholder="+44 7700 900000"
            className={inputClass}
          />
          {errors.senderPhone && <p className={errorClass}>{errors.senderPhone.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Email Address *</label>
        <input
          {...register("senderEmail", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
          })}
          type="email"
          placeholder="john@example.com"
          className={inputClass}
        />
        {errors.senderEmail && <p className={errorClass}>{errors.senderEmail.message}</p>}
      </div>

      <div>
        <label className={labelClass}>UK Address *</label>
        <textarea
          {...register("senderAddress", { required: "Address is required" })}
          placeholder="123 High Street, London, E1 1AA"
          rows={2}
          className={inputClass + " resize-none"}
        />
        {errors.senderAddress && <p className={errorClass}>{errors.senderAddress.message}</p>}
      </div>

      {/* Collection type */}
      <div>
        <label className={labelClass}>How would you like to send your cargo? *</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
          {[
            { value: "collection", label: "Book Collection", desc: "We come to you (+£15)" },
            { value: "dropoff", label: "Drop Off at Depot", desc: "Bring to our London depot" },
          ].map((opt) => {
            const selected = collectionType === opt.value;
            return (
              <label
                key={opt.value}
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                  selected
                    ? "border-[#00c853] bg-[#00c853]/5"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                <input
                  {...register("collectionType", { required: "Please select an option" })}
                  type="radio"
                  value={opt.value}
                  className="mt-0.5 accent-[#00c853]"
                />
                <div>
                  <p className="text-[#f0f4ff] text-sm font-semibold">{opt.label}</p>
                  <p className="text-[#6b7fa3] text-xs mt-0.5">{opt.desc}</p>
                </div>
              </label>
            );
          })}
        </div>
        {errors.collectionType && <p className={errorClass}>{errors.collectionType.message}</p>}
      </div>

      {/* Conditional collection fields */}
      {collectionType === "collection" && (
        <div className="space-y-4 bg-[#111827] rounded-xl p-4 border border-white/10">
          <div>
            <label className={labelClass}>Preferred Collection Date *</label>
            <input
              {...register("collectionDate", {
                required: collectionType === "collection" ? "Collection date is required" : false,
              })}
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className={inputClass}
            />
            {errors.collectionDate && <p className={errorClass}>{errors.collectionDate.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Collection Address *</label>
            <textarea
              {...register("collectionAddress", {
                required: collectionType === "collection" ? "Collection address is required" : false,
              })}
              placeholder="Same as above or different address"
              rows={2}
              className={inputClass + " resize-none"}
            />
            {errors.collectionAddress && (
              <p className={errorClass}>{errors.collectionAddress.message}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
