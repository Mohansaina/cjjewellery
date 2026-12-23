import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  compact?: boolean;
  tone?: "light" | "dark";
}

export function BrandLogo({ compact = false, tone = "dark" }: BrandLogoProps) {
  const titleColor = tone === "light" ? "text-[#f4ede2]" : "text-[#3b2114]";
  const subColor = tone === "light" ? "text-[#d6bfa9]" : "text-[#6c5649]";

  return (
    <div className="flex items-center gap-2.5 select-none sm:gap-3">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#b9977b] bg-[#0b0a09] shadow-sm sm:h-11 sm:w-11">
        <Image
          src="/images/cj-logo.jpg"
          alt="CJ Jewellery Logo"
          fill
          sizes="44px"
          className="object-cover object-center"
          priority
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-lg font-semibold tracking-[0.14em] sm:text-2xl ${titleColor}`}
          >
            CJ JEWELLERY
          </span>
          <span
            className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] sm:mt-1 sm:text-[10px] ${subColor}`}
          >
            Middlesbrough &bull; TS1 5ED
          </span>
        </div>
      )}
    </div>
  );
}
