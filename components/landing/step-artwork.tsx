"use client";

/**
 * Cartoonated Chowdeck-style vector editorial illustrations for Steps 2 & 4
 * (matching the bold #161719 outlines, #FF9C4B orange, #0C513F forest green,
 * and #26172E espresso plum aesthetic).
 */
export function StepPaymentArt({ isDark }: { isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full object-cover ${isDark ? "opacity-35" : "opacity-85"}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Espresso plum organic backdrop */}
      <path
        d="M780 90C900 30 1070 85 1110 215C1150 345 1030 490 890 480C750 470 675 340 700 220C718 145 730 115 780 90Z"
        fill="#26172E"
        opacity={isDark ? 0.65 : 0.9}
      />
      {/* Forest green accent blob */}
      <circle cx="1055" cy="545" r="115" fill="#0C513F" opacity="0.9" />
      {/* Warm apricot circle */}
      <circle cx="715" cy="540" r="68" fill="#FF9C4B" opacity="0.3" />

      {/* Contactless Tap Ripples */}
      <path
        d="M995 160C1035 180 1060 225 1055 275"
        stroke="#0C513F"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M1025 135C1080 165 1115 225 1105 295"
        stroke="#FF9C4B"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Tilted Cartoon Payment Card */}
      <g transform="translate(740 205) rotate(-8)">
        <rect
          x="10"
          y="12"
          width="330"
          height="205"
          rx="26"
          fill="#161719"
        />
        <rect
          x="0"
          y="0"
          width="330"
          height="205"
          rx="26"
          fill="#FF9C4B"
          stroke="#161719"
          strokeWidth="6"
        />
        <rect x="0" y="42" width="330" height="36" fill="#26172E" />
        {/* EMV Chip */}
        <rect
          x="32"
          y="102"
          width="54"
          height="40"
          rx="8"
          fill="#FAF6F3"
          stroke="#161719"
          strokeWidth="5"
        />
        <line x1="59" y1="102" x2="59" y2="142" stroke="#161719" strokeWidth="4" />
        <line x1="32" y1="122" x2="86" y2="122" stroke="#161719" strokeWidth="4" />
        {/* Card lines */}
        <rect x="32" y="164" width="120" height="12" rx="6" fill="#161719" />
        <rect x="166" y="164" width="60" height="12" rx="6" fill="#161719" opacity="0.45" />
      </g>

      {/* Instant SIP Activation Badge */}
      <g transform="translate(925 365) rotate(6)">
        <circle cx="56" cy="58" r="52" fill="#161719" />
        <circle
          cx="52"
          cy="52"
          r="52"
          fill="#0C513F"
          stroke="#161719"
          strokeWidth="6"
        />
        <path
          d="M58 22L32 56H52L46 82L74 46H54L58 22Z"
          fill="#FF9C4B"
          stroke="#161719"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>

      {/* Sparkle Stars */}
      <path
        d="M685 170L694 196L720 205L694 214L685 240L676 214L650 205L676 196L685 170Z"
        fill="#FF9C4B"
        stroke="#161719"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M1115 415L1122 435L1142 442L1122 449L1115 469L1108 449L1088 442L1108 435L1115 415Z"
        fill="#FAF6F3"
        stroke="#161719"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StepCallsArt({ isDark }: { isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full object-cover ${isDark ? "opacity-35" : "opacity-85"}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Forest green organic backdrop */}
      <path
        d="M735 120C845 45 1035 70 1105 195C1175 320 1075 510 925 535C775 560 660 445 665 305C668 215 680 155 735 120Z"
        fill="#0C513F"
        opacity="0.9"
      />
      {/* Espresso plum accent blob */}
      <circle cx="1070" cy="520" r="105" fill="#26172E" opacity="0.9" />

      {/* Concentric HD Soundwave Arcs */}
      <path
        d="M710 215C675 265 675 335 710 385"
        stroke="#FF9C4B"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M665 180C615 255 615 345 665 420"
        stroke="#26172E"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M1030 190C1068 245 1068 320 1030 375"
        stroke="#FF9C4B"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* Cartoon Lifted Orange Deskphone Handset */}
      <g transform="translate(765 215) rotate(-14)">
        <path
          d="M36 92C95 30 225 30 284 92C304 113 306 146 286 168L252 198C236 212 212 208 202 190L188 164C166 154 154 154 132 164L118 190C108 208 84 212 68 198L34 168C14 146 16 113 36 92Z"
          fill="#161719"
          transform="translate(10 14)"
        />
        <path
          d="M36 92C95 30 225 30 284 92C304 113 306 146 286 168L252 198C236 212 212 208 202 190L188 164C166 154 154 154 132 164L118 190C108 208 84 212 68 198L34 168C14 146 16 113 36 92Z"
          fill="#FF9C4B"
          stroke="#161719"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </g>

      {/* Speech Bubbles */}
      <g transform="translate(885 115) rotate(5)">
        <rect x="6" y="8" width="146" height="80" rx="22" fill="#161719" />
        <rect
          x="0"
          y="0"
          width="146"
          height="80"
          rx="22"
          fill="#FAF6F3"
          stroke="#161719"
          strokeWidth="5"
        />
        <rect x="24" y="24" width="98" height="10" rx="5" fill="#0C513F" />
        <rect x="24" y="44" width="66" height="10" rx="5" fill="#FF9C4B" />
      </g>

      <g transform="translate(730 430) rotate(-6)">
        <rect x="6" y="8" width="136" height="72" rx="20" fill="#161719" />
        <rect
          x="0"
          y="0"
          width="136"
          height="72"
          rx="20"
          fill="#FF9C4B"
          stroke="#161719"
          strokeWidth="5"
        />
        <circle cx="42" cy="36" r="7" fill="#161719" />
        <circle cx="68" cy="36" r="7" fill="#161719" />
        <circle cx="94" cy="36" r="7" fill="#161719" />
      </g>

      {/* Joyful Star Burst */}
      <path
        d="M1085 130L1093 153L1116 161L1093 169L1085 192L1077 169L1054 161L1077 153L1085 130Z"
        fill="#FF9C4B"
        stroke="#161719"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
