import { useState } from "react";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div class="lg:hidden">
      <button
        onClick={() => setOpen(!open)}
        class="p-2.5 bg-[#1A2332] text-white rounded-full shadow-md hover:bg-[#243044] transition-colors"
        aria-label="Toggle navigation menu"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {open ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl border border-[#EDE9DF] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="divide-y divide-[#EDE9DF]">
              <a
                href="/"
                className="flex items-center gap-3 px-6 py-4 text-[#1A2332] font-medium hover:bg-[#F7F5F1] transition-colors"
                onClick={() => setOpen(false)}
              >
                <svg class="w-5 h-5 text-[#D9C9A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </a>
              <a
                href="/listings"
                className="flex items-center gap-3 px-6 py-4 text-[#1A2332] font-medium hover:bg-[#F7F5F1] transition-colors"
                onClick={() => setOpen(false)}
              >
                <svg class="w-5 h-5 text-[#D9C9A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Property Listings
              </a>
              <a
                href="/about"
                className="flex items-center gap-3 px-6 py-4 text-[#1A2332] font-medium hover:bg-[#F7F5F1] transition-colors"
                onClick={() => setOpen(false)}
              >
                <svg class="w-5 h-5 text-[#D9C9A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                About Us
              </a>
              <a
                href="/communities"
                className="flex items-center gap-3 px-6 py-4 text-[#1A2332] font-medium hover:bg-[#F7F5F1] transition-colors"
                onClick={() => setOpen(false)}
              >
                <svg class="w-5 h-5 text-[#D9C9A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Communities
              </a>
              <a
                href="/services"
                className="flex items-center gap-3 px-6 py-4 text-[#1A2332] font-medium hover:bg-[#F7F5F1] transition-colors"
                onClick={() => setOpen(false)}
              >
                <svg class="w-5 h-5 text-[#D9C9A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Services
              </a>
              <a
                href="/blog"
                className="flex items-center gap-3 px-6 py-4 text-[#1A2332] font-medium hover:bg-[#F7F5F1] transition-colors"
                onClick={() => setOpen(false)}
              >
                <svg class="w-5 h-5 text-[#D9C9A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                Blog
              </a>
            </div>
            <div class="p-4 bg-[#F7F5F1]">
              <a
                href="/contact"
                className="block w-full text-center px-6 py-3 bg-[#1A2332] text-white font-semibold rounded-xl text-base hover:bg-[#243044] transition-colors"
                onClick={() => setOpen(false)}
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}