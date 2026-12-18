"use client";

import { useState } from "react";
import { ShareIcon, CopyIcon, CheckIcon } from "@/components/shared/Icons";

export default function ShareBar({ title, url }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    url || (typeof window !== "undefined" ? window.location.href : "");

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (navigator?.share) {
      try {
        await navigator.share({ title, url: shareUrl });
      } catch {
        // User cancelled native share sheet
      }
    } else {
      handleCopy();
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title || "");

  return (
    <div
      aria-label="Share this article"
      className="flex flex-wrap items-center gap-2.5 border-y border-[#E5E0D8] py-3.5"
    >
      <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
        Share Dispatch
      </span>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 border border-[#CFC8BC] bg-white px-3 py-1.5 text-xs font-medium text-[#242424] hover:border-[#242424] transition-colors"
      >
        <ShareIcon className="h-3.5 w-3.5" />
        <span>Share</span>
      </button>

      <a
        href={`https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center border border-[#CFC8BC] bg-white px-3 py-1.5 text-xs font-medium text-[#242424] hover:border-[#242424] transition-colors"
      >
        Post on X
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center border border-[#CFC8BC] bg-white px-3 py-1.5 text-xs font-medium text-[#242424] hover:border-[#242424] transition-colors"
      >
        LinkedIn
      </a>

      <a
        href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center border border-[#CFC8BC] bg-white px-3 py-1.5 text-xs font-medium text-[#242424] hover:border-[#242424] transition-colors"
      >
        WhatsApp
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 border border-[#CFC8BC] bg-[#F7F5F1] px-3 py-1.5 text-xs font-medium text-[#242424] hover:border-[#851F2B] hover:text-[#851F2B] transition-colors"
      >
        {copied ? (
          <>
            <CheckIcon className="h-3.5 w-3.5 text-[#851F2B]" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <CopyIcon className="h-3.5 w-3.5" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
