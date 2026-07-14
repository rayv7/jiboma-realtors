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
    <div className="glass-search rounded-2xl p-5 md:p-6 w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-white text-[#1A2332] border border-[#EDE9DF] focus:outline-none focus:ring-2 focus:ring-[#D9C9A8] text-sm appearance-none cursor-pointer"
          aria-label="Location"
        >
          <option value="">Location</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-white text-[#1A2332] border border-[#EDE9DF] focus:outline-none focus:ring-2 focus:ring-[#D9C9A8] text-sm appearance-none cursor-pointer"
          aria-label="Property Type"
        >
          <option value="">Property Type</option>
          {propertyTypes.map((pt) => (
            <option key={pt} value={pt}>{pt}</option>
          ))}
        </select>

        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-white text-[#1A2332] border border-[#EDE9DF] focus:outline-none focus:ring-2 focus:ring-[#D9C9A8] text-sm appearance-none cursor-pointer"
          aria-label="Price Range"
        >
          <option value="">Price Range</option>
          {priceRanges.map((pr) => (
            <option key={pr.label} value={pr.label}>{pr.label}</option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          className="w-full px-6 py-3 bg-[#1A2332] text-white font-semibold rounded-lg hover:bg-[#243044] transition-colors text-sm"
        >
          Find Properties
        </button>
      </div>
    </div>
  );
}