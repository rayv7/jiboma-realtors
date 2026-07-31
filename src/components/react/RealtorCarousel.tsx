import { useState, useRef } from "react";

interface Realtor {
  id: number;
  name: string;
  role: string;
  photo: string;
  bio: string;
}

interface RealtorCarouselProps {
  realtors: Realtor[];
}

export default function RealtorCarousel({ realtors }: RealtorCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-[#EDE9DF] flex items-center justify-center text-[#1A2332] hover:bg-[#EDE9DF] transition-colors"
          aria-label="Previous"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-[#EDE9DF] flex items-center justify-center text-[#1A2332] hover:bg-[#EDE9DF] transition-colors"
          aria-label="Next"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        className="flex gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 justify-center"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {realtors.map((realtor) => (
          <div
            key={realtor.id}
            className="snap-start shrink-0 flex flex-col items-center"
            style={{ width: "200px" }}
          >
            <div className="w-36 h-36 rounded-full mb-4 shadow-md overflow-hidden">
              {realtor.photo ? (
                <img src={realtor.photo} alt={realtor.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#1A2332] to-[#243044] flex items-center justify-center">
                  <span className="text-white font-serif text-3xl font-bold">
                    {realtor.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
              )}
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#1A2332] text-center">{realtor.name}</h3>
            <p className="text-[#4A4A5A] text-sm text-center">{realtor.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}