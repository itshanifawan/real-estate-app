"use client";

import { Heart } from "lucide-react";

export function SaveButton() {
  return (
    <button
      type="button"
      aria-label="Save property"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        // Wishlist/save functionality can be wired up here later.
      }}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/25 text-white/60 backdrop-blur-xl transition-all duration-300 hover:border-[#C9A227]/30 hover:bg-[#C9A227]/10 hover:text-[#E7C65B]"
    >
      <Heart size={15} />
    </button>
  );
}
