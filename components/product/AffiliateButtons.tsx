"use client";

import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildAffiliateUrl, MARKETPLACE_INFO } from "@/lib/affiliate";
import type { ProductLink } from "@/lib/types";

interface AffiliateButtonsProps {
  links: ProductLink;
  productName: string;
  category: string;
}

const platformIcons: Record<string, string> = {
  shopee: "🛒",
  tokopedia: "🛍️",
  tiktokShop: "🎵",
  lazada: "📦",
  blibli: "🔵",
};

export function AffiliateButtons({
  links,
  productName,
  category,
}: AffiliateButtonsProps) {
  const platformKeys = Object.keys(links) as Array<keyof ProductLink>;

  if (platformKeys.length === 0) {
    return (
      <p className="text-sm text-earth-500 dark:text-earth-400">
        Link belum tersedia. Cek lagi nanti ya.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {platformKeys.map((key) => {
        const url = links[key];
        if (!url) return null;
        const info = MARKETPLACE_INFO[key as keyof typeof MARKETPLACE_INFO];
        const affiliateUrl = buildAffiliateUrl(url, {
          utm_campaign: `${category}-${productName
            .toLowerCase()
            .replace(/\s+/g, "-")}`,
        });

        return (
          <a
            key={key}
            href={affiliateUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm text-white",
              "transition-all duration-200 active:scale-[0.98]",
              "shadow-sm hover:shadow-md",
              info.bgClass
            )}
          >
            <span>{platformIcons[key] || <ExternalLink className="h-4 w-4" />}</span>
            Beli di {info.label}
          </a>
        );
      })}
    </div>
  );
}
