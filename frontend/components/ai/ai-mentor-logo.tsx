"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils/utils";

export interface AiMentorLogoProps {
  className?: string;
  variant?: "mark" | "badge";
  animated?: boolean;
}

/**
 * LearnCS Neural Prism Mark: crisp orbital synapse ring surrounding a 4-point
 * geometric intelligence spark with an indigo-to-cyan gradient core.
 */
export function AiMentorLogo({
  className,
  variant = "mark",
  animated = false
}: AiMentorLogoProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const gradMain = `lcs-ai-grad-${uid}`;
  const gradOrbit = `lcs-ai-orbit-${uid}`;
  const glowFilter = `lcs-ai-glow-${uid}`;

  const svgMark = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(
        variant === "mark" ? cn("w-5 h-5", className) : "w-3/5 h-3/5",
        animated && "animate-[spin_14s_linear_infinite]"
      )}
    >
      <defs>
        <linearGradient id={gradMain} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5B4FC" />
          <stop offset="52%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={gradOrbit} x1="2" y1="19" x2="22" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#818CF8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.9" />
        </linearGradient>
        <filter id={glowFilter} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="0.9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer orbital diamond-hex contour */}
      <path
        d="M12 2.25L20.1 6.95V17.05L12 21.75L3.9 17.05V6.95L12 2.25Z"
        stroke={`url(#${gradOrbit})`}
        strokeWidth="1.35"
        strokeLinejoin="round"
        strokeOpacity="0.7"
      />

      {/* Sweeping diagonal neural arc */}
      <path
        d="M5.6 17.4C8.4 19.3 15.6 19.3 18.4 6.6"
        stroke={`url(#${gradOrbit})`}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
        strokeOpacity="0.55"
      />

      {/* Central 4-point neural core spark */}
      <path
        d="M12 4.4C12.35 10.65 13.35 11.65 19.6 12C13.35 12.35 12.35 13.35 12 19.6C11.65 13.35 10.65 12.35 4.4 12C10.65 11.65 11.65 10.65 12 4.4Z"
        fill={`url(#${gradMain})`}
        filter={`url(#${glowFilter})`}
      />

      {/* Pinpoint luminosity core */}
      <circle cx="12" cy="12" r="1.45" fill="#ECFEFF" />

      {/* Satellite synapse nodes */}
      <circle cx="18.6" cy="5.7" r="1.35" fill="#22D3EE" />
      <circle cx="5.4" cy="18.3" r="1.15" fill="#818CF8" />
    </svg>
  );

  if (variant === "badge") {
    return (
      <div
        className={cn(
          "relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 via-indigo-950/60 to-cyan-500/20 border border-indigo-400/35 shadow-[0_0_20px_-6px_rgba(99,102,241,0.55)] overflow-hidden",
          className
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.22),transparent_60%)]" />
        {svgMark}
      </div>
    );
  }

  return svgMark;
}
