"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/utils";

/** The ringing cartoon deskphone: the site's mascot, drawn in the landing palette. */
export default function CartoonDeskphone({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-auto w-full select-none", className)}
      aria-hidden="true"
    >
      {/* Animated Ringing Soundwaves */}
      <m.path
        animate={{ opacity: [0.35, 1, 0.35], scale: [0.96, 1.04, 0.96] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        d="M52 84C34 108 34 148 52 172"
        stroke="#FF9C4B"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <m.path
        animate={{ opacity: [0.2, 0.85, 0.2], scale: [0.95, 1.06, 0.95] }}
        transition={{ repeat: Infinity, duration: 2, delay: 0.3, ease: "easeInOut" }}
        d="M30 66C6 102 6 154 30 190"
        stroke="#34D399"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Coiled Handset Cord */}
      <path
        d="M84 226C60 232 48 250 62 262C76 274 96 254 82 246C68 238 56 268 74 282C92 296 122 284 134 268"
        stroke="#161719"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M84 226C60 232 48 250 62 262C76 274 96 254 82 246C68 238 56 268 74 282C92 296 122 284 134 268"
        stroke="#FF9C4B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Deskphone Base 2.5D Shadow */}
      <rect
        x="104"
        y="62"
        width="216"
        height="208"
        rx="30"
        fill="#161719"
      />

      {/* Deskphone Main Body */}
      <rect
        x="94"
        y="52"
        width="216"
        height="208"
        rx="30"
        fill="#FF9C4B"
        stroke="#161719"
        strokeWidth="6"
      />

      {/* Smart LCD Screen */}
      <rect
        x="148"
        y="72"
        width="140"
        height="72"
        rx="14"
        fill="#26172E"
        stroke="#161719"
        strokeWidth="5"
      />
      {/* Screen Live Call Indicator & Waveform */}
      <circle cx="166" cy="90" r="5" fill="#34D399" />
      <rect x="178" y="86" width="58" height="8" rx="4" fill="#FAF6F3" />
      <rect x="166" y="114" width="8" height="16" rx="4" fill="#FF9C4B" />
      <rect x="180" y="106" width="8" height="24" rx="4" fill="#FF9C4B" />
      <rect x="194" y="110" width="8" height="20" rx="4" fill="#34D399" />
      <rect x="208" y="102" width="8" height="28" rx="4" fill="#FF9C4B" />
      <rect x="222" y="112" width="8" height="18" rx="4" fill="#34D399" />
      <rect x="236" y="108" width="8" height="22" rx="4" fill="#FF9C4B" />
      <rect x="250" y="116" width="8" height="14" rx="4" fill="#FAF6F3" opacity="0.6" />

      {/* Physical Keypad Grid */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={152 + col * 34}
            y={160 + row * 26}
            width="26"
            height="18"
            rx="6"
            fill="#FAF6F3"
            stroke="#161719"
            strokeWidth="4"
          />
        ))
      )}

      {/* Green Call & Plum Action Keys */}
      <rect
        x="258"
        y="160"
        width="30"
        height="44"
        rx="10"
        fill="#0C513F"
        stroke="#161719"
        strokeWidth="4"
      />
      <rect
        x="258"
        y="212"
        width="30"
        height="18"
        rx="6"
        fill="#26172E"
        stroke="#161719"
        strokeWidth="4"
      />

      {/* Sculpted Cartoon Handset on Left Cradle */}
      <g transform="translate(56 42) rotate(-7)">
        <rect
          x="6"
          y="8"
          width="56"
          height="184"
          rx="26"
          fill="#161719"
        />
        <rect
          x="0"
          y="0"
          width="56"
          height="184"
          rx="26"
          fill="#FAF6F3"
          stroke="#161719"
          strokeWidth="6"
        />
        {/* Earpiece & Mic Caps */}
        <rect
          x="14"
          y="18"
          width="28"
          height="8"
          rx="4"
          fill="#26172E"
        />
        <rect
          x="18"
          y="32"
          width="20"
          height="6"
          rx="3"
          fill="#26172E"
          opacity="0.45"
        />
        <circle cx="28" cy="156" r="6" fill="#FF9C4B" stroke="#161719" strokeWidth="3" />
      </g>

      {/* Playful Sparkle Stars */}
      <path
        d="M324 38L330 54L346 60L330 66L324 82L318 66L302 60L318 54L324 38Z"
        fill="#FF9C4B"
        stroke="#161719"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M206 20L210 31L221 35L210 39L206 50L202 39L191 35L202 31L206 20Z"
        fill="#FAF6F3"
        stroke="#161719"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
