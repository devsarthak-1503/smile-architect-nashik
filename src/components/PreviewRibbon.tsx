"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export function PreviewRibbon() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Preview notice"
      className="relative z-50 border-b border-[#DED6C6] bg-[#EFEAE0] text-[#4E4638]"
    >
      <div className="mx-auto flex min-h-[36px] max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
        <p className="font-mono-meta text-[11px] leading-[1.4] tracking-[0.01em]">
          <span className="hidden sm:inline">
            Private website concept prepared for Dr. Digvijay Patil &amp; Dr. Shweta
            Patil — clinic photography to be added prior to launch.
          </span>
          <span className="sm:hidden">
            Private concept for Dr. Digvijay &amp; Dr. Shweta Patil — photography to
            follow.
          </span>
        </p>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss preview banner"
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#4E4638]/75 transition-colors hover:bg-[#102828]/[0.06] hover:text-[#102828]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
