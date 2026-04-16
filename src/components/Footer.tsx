import Link from "next/link";
import { Package, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111827] border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00c853] flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-[#f0f4ff]">
                TGL <span className="text-[#00c853]">Freights</span>
              </span>
            </Link>
            <p className="text-[#6b7fa3] text-sm leading-relaxed">
              Reliable UK to Nigeria cargo shipping. We handle your precious
              shipments with care, ensuring they arrive safely.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#f0f4ff] font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "Book a Shipment", href: "/book" },
                { label: "Track Parcel", href: "/track" },
                { label: "Get a Quote", href: "/book" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#6b7fa3] hover:text-[#00c853] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#f0f4ff] font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#6b7fa3] text-sm">
                <Mail className="w-4 h-4 text-[#00c853] flex-shrink-0" />
                <span>info@tglfreights.co.uk</span>
              </li>
              <li className="flex items-center gap-2 text-[#6b7fa3] text-sm">
                <Phone className="w-4 h-4 text-[#00c853] flex-shrink-0" />
                <span>+44 20 1234 5678</span>
              </li>
              <li className="flex items-start gap-2 text-[#6b7fa3] text-sm">
                <MapPin className="w-4 h-4 text-[#00c853] flex-shrink-0 mt-0.5" />
                <span>London Depot, United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#6b7fa3] text-xs">
            &copy; {new Date().getFullYear()} TGL Freights Ltd. All rights reserved.
          </p>
          <p className="text-[#6b7fa3] text-xs">
            UK to Nigeria Cargo Specialists
          </p>
        </div>
      </div>
    </footer>
  );
}
