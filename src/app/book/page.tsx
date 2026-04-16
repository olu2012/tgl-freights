"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import StepIndicator from "@/components/BookingForm/StepIndicator";
import Step1Sender from "@/components/BookingForm/Step1Sender";
import Step2Receiver from "@/components/BookingForm/Step2Receiver";
import Step3Shipment from "@/components/BookingForm/Step3Shipment";
import Step4Review from "@/components/BookingForm/Step4Review";
import { ChevronLeft } from "lucide-react";

export interface BookingFormData {
  // Sender
  senderName: string;
  senderPhone: string;
  senderEmail: string;
  senderAddress: string;
  collectionType: string;
  collectionDate?: string;
  collectionAddress?: string;
  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverState: string;
  // Shipment
  itemType: string;
  weightKg: number;
  description: string;
  declaredValue: number;
}

const STEP_FIELDS: (keyof BookingFormData)[][] = [
  ["senderName", "senderPhone", "senderEmail", "senderAddress", "collectionType"],
  ["receiverName", "receiverPhone", "receiverAddress", "receiverState"],
  ["itemType", "weightKg", "description", "declaredValue"],
  [],
];

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<BookingFormData>({
    defaultValues: { collectionType: "" },
  });

  const handleNext = async () => {
    const fields = STEP_FIELDS[step - 1];
    const valid = await trigger(fields);
    if (valid) setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  const handlePay = async () => {
    setLoading(true);
    try {
      const formData = getValues();
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch {
      alert("Network error. Please check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a] py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#f0f4ff]">Book a Shipment</h1>
          <p className="text-[#6b7fa3] mt-2 text-sm">UK to Nigeria · Secure · Fast · Tracked</p>
        </div>

        <div className="bg-[#111827] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl">
          <StepIndicator currentStep={step} totalSteps={4} />

          {step === 1 && <Step1Sender register={register} errors={errors} watch={watch} />}
          {step === 2 && <Step2Receiver register={register} errors={errors} />}
          {step === 3 && <Step3Shipment register={register} errors={errors} watch={watch} />}
          {step === 4 && (
            <Step4Review data={getValues()} onPay={handlePay} loading={loading} />
          )}

          {step < 4 && (
            <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1.5 text-[#6b7fa3] hover:text-[#f0f4ff] text-sm font-medium transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                onClick={handleNext}
                className="bg-[#00c853] hover:bg-[#00a846] text-white font-bold px-8 py-2.5 rounded-lg text-sm transition-colors"
              >
                {step === 3 ? "Review Booking" : "Continue"}
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="mt-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 text-[#6b7fa3] hover:text-[#f0f4ff] text-sm font-medium transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Shipment Details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
