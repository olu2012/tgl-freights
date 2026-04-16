"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Package } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0a0e1a]/95 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00c853] flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#f0f4ff]">
              TGL <span className="text-[#00c853]">Freights</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-[#6b7fa3] hover:text-[#f0f4ff] text-sm transition-colors">
              Home
            </Link>
            <Link href="/book" className="text-[#6b7fa3] hover:text-[#f0f4ff] text-sm transition-colors">
              Book Shipment
            </Link>
            <Link href="/track" className="text-[#6b7fa3] hover:text-[#f0f4ff] text-sm transition-colors">
              Track Parcel
            </Link>
            <Link
              href="/book"
              className="bg-[#00c853] hover:bg-[#00a846] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Get Quote
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#6b7fa3] hover:text-[#f0f4ff]"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0e1a]">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" className="block text-[#6b7fa3] hover:text-[#f0f4ff] text-sm py-2" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="/book" className="block text-[#6b7fa3] hover:text-[#f0f4ff] text-sm py-2" onClick={() => setOpen(false)}>
              Book Shipment
            </Link>
            <Link href="/track" className="block text-[#6b7fa3] hover:text-[#f0f4ff] text-sm py-2" onClick={() => setOpen(false)}>
              Track Parcel
            </Link>
            <Link
              href="/book"
              className="block bg-[#00c853] text-white text-sm font-semibold px-4 py-2 rounded-lg text-center"
              onClick={() => setOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
