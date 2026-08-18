import React from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin } from "lucide-react";

const conditionStyles = {
  New: "bg-[#E2ECE9] text-[#2C4A3E]",
  "Like New": "bg-[#ECE6F5] text-[#4F2C7A]",
  Good: "bg-[#F5ECE2] text-[#69421A]",
  Used: "bg-[#FCEAE8] text-[#802D24]",
  "For Parts": "bg-gray-100 text-gray-600",
};

const ListingCard = ({ listing, onToggleSave, saved }) => {
  const img =
    (listing.images && listing.images[0]) ||
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80";
  return (
    <div
      data-testid={`listing-card-${listing.id}`}
      className="bg-white border border-[#E6E4E0] rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
    >
      <Link to={`/listing/${listing.id}`} className="block">
        <div className="aspect-[4/3] bg-gray-50 overflow-hidden">
          <img src={img} alt={listing.title} className="w-full h-full object-cover" />
        </div>
      </Link>
      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${conditionStyles[listing.condition] || "bg-gray-100 text-gray-600"}`}
          >
            {listing.condition}
          </span>
          <span className="text-[10px] font-medium text-gray-400">
            {listing.category}
          </span>
        </div>
        <Link to={`/listing/${listing.id}`}>
          <h3 className="font-semibold text-sm leading-snug line-clamp-2 text-[#2C3531] hover:text-[#4A7C6F] transition-colors">
            {listing.title}
          </h3>
        </Link>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin className="w-3 h-3 text-gray-400" /> {listing.campus_location}
        </div>
        <div className="mt-auto pt-2 flex items-center justify-between">
          <div className="text-base font-bold text-[#2C3531]">₹{listing.price}</div>
          {onToggleSave && (
            <button
              onClick={() => onToggleSave(listing.id)}
              data-testid={`save-toggle-${listing.id}`}
              className="p-1 text-gray-400 hover:text-red-400 transition-colors"
              title={saved ? "Unsave" : "Save"}
            >
              <Heart
                className="w-4 h-4"
                fill={saved ? "#f87171" : "none"}
                stroke={saved ? "#f87171" : "currentColor"}
              />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
