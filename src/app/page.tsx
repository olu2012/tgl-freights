import Link from "next/link";
import {
  Package,
  Shield,
  MapPin,
  CreditCard,
  ArrowRight,
  CheckCircle,
  Truck,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Door Collection",
    desc: "We come to your UK address and collect your cargo. No need to find a drop-off point.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    desc: "Pay safely online with any major card. Powered by Stripe — your details are protected.",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    desc: "Track your shipment every step of the way from UK collection to Nigeria delivery.",
  },
  {
    icon: Shield,
    title: "Cargo Insurance",
    desc: "All shipments are insured from collection to delivery. Peace of mind included.",
  },
];

const steps = [
  { step: "01", title: "Book Online", desc: "Fill in sender & receiver details, choose collection or drop-off, and get an instant quote." },
  { step: "02", title: "Pay Securely", desc: "Complete your booking with a secure card payment via Stripe." },
  { step: "03", title: "We Handle the Rest", desc: "We collect or receive your cargo, handle all customs documentation, and ship to Nigeria." },
  { step: "04", title: "Delivery in Nigeria", desc: "Your receiver gets the shipment delivered to their door anywhere in Nigeria." },
];

const destinations = [
  "Lagos", "Abuja (FCT)", "Port Harcourt", "Kano", "Ibadan",
  "Enugu", "Warri", "Benin City", "Owerri", "Kaduna",
];

export default function HomePage() {
  return (
    <main className="bg-[#0a0e1a] text-[#f0f4ff]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#00c853]/5 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-[#00c853]/10 border border-[#00c853]/20 rounded-full px-4 py-1.5 text-[#00c853] text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00c853] animate-pulse" />
            UK to Nigeria · Trusted Cargo Service
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Ship Anything{" "}
            <span className="text-[#00c853]">Home to Nigeria</span>
          </h1>
          <p className="text-[#6b7fa3] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Reliable, affordable cargo shipping from the UK to all 36 Nigerian states.
            Door-to-door collection, real-time tracking, and cargo insurance included.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 bg-[#00c853] hover:bg-[#00a846] text-white font-bold px-8 py-4 rounded-xl text-base transition-colors shadow-lg shadow-[#00c853]/20"
            >
              Book a Shipment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/track"
              className="inline-flex items-center justify-center gap-2 bg-[#111827] hover:bg-[#1e2537] border border-white/10 text-[#f0f4ff] font-semibold px-8 py-4 rounded-xl text-base transition-colors"
            >
              Track Parcel
              <MapPin className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-[#6b7fa3]">
            {["Stripe Secured Payments", "All States Covered", "7–14 Day Delivery", "Insured Cargo"].map((b) => (
              <div key={b} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#00c853]" />
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Banner */}
      <section className="bg-[#00c853]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-center">
            {[
              { label: "Shipping Rate", value: "£12/kg" },
              { label: "Cargo Insurance", value: "£0.50/kg" },
              { label: "Door Collection", value: "£15 flat" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div>
                  <p className="text-green-100 text-xs font-medium">{item.label}</p>
                  <p className="text-white text-xl font-extrabold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose TGL Freights?</h2>
            <p className="text-[#6b7fa3] text-lg max-w-xl mx-auto">
              We specialise in getting your cargo safely from the UK to Nigeria with zero hassle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-[#111827] rounded-2xl p-6 border border-white/10 hover:border-[#00c853]/30 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#00c853]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#00c853]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#00c853]" />
                  </div>
                  <h3 className="text-[#f0f4ff] font-bold mb-2">{f.title}</h3>
                  <p className="text-[#6b7fa3] text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0d1220]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-[#6b7fa3] text-lg">Simple 4-step process from booking to delivery</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.step} className="relative">
                <div className="bg-[#111827] rounded-2xl p-6 border border-white/10 h-full">
                  <div className="text-[#00c853] text-4xl font-extrabold opacity-30 mb-4">{s.step}</div>
                  <h3 className="text-[#f0f4ff] font-bold mb-2">{s.title}</h3>
                  <p className="text-[#6b7fa3] text-sm leading-relaxed">{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-[#00c853]/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">We Deliver Across All of Nigeria</h2>
            <p className="text-[#6b7fa3]">All 36 states + FCT covered, including:</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {destinations.map((d) => (
              <span
                key={d}
                className="bg-[#111827] border border-white/10 rounded-full px-4 py-2 text-sm text-[#6b7fa3] hover:text-[#f0f4ff] hover:border-[#00c853]/30 transition-colors"
              >
                {d}
              </span>
            ))}
            <span className="bg-[#111827] border border-white/10 rounded-full px-4 py-2 text-sm text-[#6b7fa3]">
              + 27 more states
            </span>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#00c853]/10 to-[#00c853]/5 border border-[#00c853]/20 rounded-3xl p-10 text-center">
            <Clock className="w-10 h-10 text-[#00c853] mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Ready to Ship?</h2>
            <p className="text-[#6b7fa3] text-lg mb-8 max-w-lg mx-auto">
              Get an instant quote and book your shipment in under 5 minutes.
              No hidden fees — just simple, transparent pricing.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#00c853] hover:bg-[#00a846] text-white font-bold px-10 py-4 rounded-xl text-base transition-colors shadow-lg shadow-[#00c853]/20"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
