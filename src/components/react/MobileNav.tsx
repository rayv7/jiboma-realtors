import { useState } from "react";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div class="lg:hidden">
      <button
        onClick={() => setOpen(!open)}
        class="p-2 text-[#F8F6F0] hover:text-[#C9A84C] transition-colors"
        aria-label="Toggle navigation menu"
      >
        <svg
          class="w-6 h-6"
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
          className="fixed inset-0 z-40 bg-[#0F1B2B]/95 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex flex-col items-center justify-center h-full gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href="/"
              className="text-[#F8F6F0] text-xl font-serif hover:text-[#C9A84C] transition-colors"
              onClick={() => setOpen(false)}
            >
              Home
            </a>
            <a
              href="/listings"
              className="text-[#F8F6F0] text-xl font-serif hover:text-[#C9A84C] transition-colors"
              onClick={() => setOpen(false)}
            >
              Listings
            </a>
            <a
              href="/communities"
              className="text-[#F8F6F0] text-xl font-serif hover:text-[#C9A84C] transition-colors"
              onClick={() => setOpen(false)}
            >
              Communities
            </a>
            <a
              href="/services"
              className="text-[#F8F6F0] text-xl font-serif hover:text-[#C9A84C] transition-colors"
              onClick={() => setOpen(false)}
            >
              Services
            </a>
            <a
              href="/about"
              className="text-[#F8F6F0] text-xl font-serif hover:text-[#C9A84C] transition-colors"
              onClick={() => setOpen(false)}
            >
              About
            </a>
            <a
              href="/blog"
              className="text-[#F8F6F0] text-xl font-serif hover:text-[#C9A84C] transition-colors"
              onClick={() => setOpen(false)}
            >
              Blog
            </a>
            <a
              href="/contact"
              className="mt-4 px-8 py-3 bg-[#C9A84C] text-[#0F1B2B] font-semibold rounded-lg text-lg"
              onClick={() => setOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </div>
  );
}