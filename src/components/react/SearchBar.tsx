import { useState } from "react";

interface SearchBarProps {
  locations: string[];
  propertyTypes: string[];
  priceRanges: { label: string; min: number; max: number }[];
}

export default function SearchBar({ locations, propertyTypes, priceRanges }: SearchBarProps) {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (type) params.set("type", type);
    if (price) params.set("price", price);
    window.location.href = `/listings?${params.toString()}`;
  };

  return (
    <div className="glass rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-4xl mx-auto">
      <h2 className="text-[#F8F6F0] font-serif text-xl md:text-2xl font-semibold mb-6 text-center">
        Find Your Perfect Property
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-[#F8F6F0]/10 text-[#F8F6F0] border border-[#F8F6F0]/20 focus:outline-none focus:ring-2 focus:ring-[#C9A84C] text-sm appearance-none cursor-pointer"
          aria-label="Location"
        >
          <option value="" className="text-[#1A1A2E]">Location</option>
          {locations.map((loc) => (
            <option key={loc} value={loc} className="text-[#1A1A2E]">{loc}</option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-[#F8F6F0]/10 text-[#F8F6F0] border border-[#F8F6F0]/20 focus:outline-none focus:ring-2 focus:ring-[#C9A84C] text-sm appearance-none cursor-pointer"
          aria-label="Property Type"
        >
          <option value="" className="text-[#1A1A2E]">Property Type</option>
          {propertyTypes.map((pt) => (
            <option key={pt} value={pt} className="text-[#1A1A2E]">{pt}</option>
          ))}
        </select>

        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-[#F8F6F0]/10 text-[#F8F6F0] border border-[#F8F6F0]/20 focus:outline-none focus:ring-2 focus:ring-[#C9A84C] text-sm appearance-none cursor-pointer"
          aria-label="Price Range"
        >
          <option value="" className="text-[#1A1A2E]">Price Range</option>
          {priceRanges.map((pr) => (
            <option key={pr.label} value={pr.label} className="text-[#1A1A2E]">{pr.label}</option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          className="w-full px-6 py-3 bg-[#C9A84C] text-[#0F1B2B] font-semibold rounded-lg hover:bg-[#E0C872] transition-colors text-sm"
        >
          Find Properties
        </button>
      </div>
    </div>
  );
}