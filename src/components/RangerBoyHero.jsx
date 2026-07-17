import React from 'react';

/**
 * RangerBoy – inline SVG illustration of the young Black eco-ranger
 * from the EcoQuest reference design. Drawn to match the cartoon art style.
 */
export default function RangerBoy({ className = '', style = {} }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 320"
      fill="none"
      className={className}
      style={{ display: 'block', ...style }}
      aria-label="Eco-ranger hero character"
    >
      {/* ── SHADOW ── */}
      <ellipse cx="100" cy="310" rx="45" ry="8" fill="rgba(0,0,0,0.12)" />

      {/* ── SHOES ── */}
      <ellipse cx="80" cy="298" rx="22" ry="9" fill="#3e2723" />
      <ellipse cx="120" cy="298" rx="22" ry="9" fill="#3e2723" />
      <rect x="60" y="285" width="38" height="16" rx="8" fill="#4e342e" />
      <rect x="102" y="285" width="38" height="16" rx="8" fill="#4e342e" />

      {/* ── LEGS ── */}
      <rect x="72" y="230" width="28" height="60" rx="10" fill="#4caf50" />
      <rect x="100" y="230" width="28" height="60" rx="10" fill="#388e3c" />

      {/* ── BODY / JACKET ── */}
      <rect x="55" y="155" width="90" height="82" rx="20" fill="#4caf50" />
      {/* Jacket zipper line */}
      <rect x="98" y="158" width="4" height="76" rx="2" fill="#2e7d32" />
      {/* Eco badge on chest */}
      <circle cx="75" cy="180" r="12" fill="#fff" />
      <text x="75" y="184" textAnchor="middle" fontSize="12" fill="#4caf50">♻</text>

      {/* ── COLLAR ── */}
      <path d="M80 155 Q100 170 120 155" stroke="#2e7d32" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* ── LEFT ARM (waving) ── */}
      <rect x="20" y="158" width="28" height="70" rx="14" fill="#5d4037" transform="rotate(-30 34 158)" />
      {/* Left hand */}
      <circle cx="22" cy="210" r="14" fill="#5d4037" />
      {/* Fingers */}
      <ellipse cx="12" cy="200" rx="5" ry="8" fill="#5d4037" transform="rotate(-20 12 200)" />
      <ellipse cx="10" cy="210" rx="5" ry="8" fill="#5d4037" transform="rotate(-10 10 210)" />
      <ellipse cx="14" cy="220" rx="5" ry="8" fill="#6d4c41" />

      {/* ── RIGHT ARM ── */}
      <rect x="148" y="160" width="28" height="65" rx="14" fill="#5d4037" transform="rotate(15 162 160)" />
      {/* Right hand */}
      <circle cx="178" cy="215" r="13" fill="#5d4037" />

      {/* ── NECK ── */}
      <rect x="87" y="138" width="26" height="22" rx="8" fill="#5d4037" />

      {/* ── HEAD ── */}
      <ellipse cx="100" cy="118" rx="45" ry="44" fill="#5d4037" />

      {/* ── EARS ── */}
      <ellipse cx="55" cy="118" rx="10" ry="13" fill="#5d4037" />
      <ellipse cx="145" cy="118" rx="10" ry="13" fill="#5d4037" />
      <ellipse cx="55" cy="118" rx="6" ry="9" fill="#6d4c41" />
      <ellipse cx="145" cy="118" rx="6" ry="9" fill="#6d4c41" />

      {/* ── FACE ── */}
      {/* Whites of eyes */}
      <ellipse cx="84" cy="112" rx="13" ry="14" fill="white" />
      <ellipse cx="116" cy="112" rx="13" ry="14" fill="white" />
      {/* Irises */}
      <circle cx="87" cy="114" r="8" fill="#1a237e" />
      <circle cx="113" cy="114" r="8" fill="#1a237e" />
      {/* Pupils */}
      <circle cx="88" cy="114" r="4" fill="#0d0d0d" />
      <circle cx="114" cy="114" r="4" fill="#0d0d0d" />
      {/* Eye shine */}
      <circle cx="90" cy="111" r="2" fill="white" />
      <circle cx="116" cy="111" r="2" fill="white" />
      {/* Eyebrows */}
      <path d="M74 100 Q84 96 94 100" stroke="#3e2723" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M106 100 Q116 96 126 100" stroke="#3e2723" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Smile */}
      <path d="M84 132 Q100 146 116 132" stroke="#3e2723" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Teeth */}
      <path d="M86 134 Q100 144 114 134" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Cheek blush */}
      <ellipse cx="72" cy="122" rx="9" ry="6" fill="rgba(255,120,100,0.3)" />
      <ellipse cx="128" cy="122" rx="9" ry="6" fill="rgba(255,120,100,0.3)" />
      {/* Nose */}
      <ellipse cx="100" cy="122" rx="5" ry="4" fill="#4e342e" />

      {/* ── HAT ── */}
      {/* Brim */}
      <ellipse cx="100" cy="79" rx="50" ry="11" fill="#2e7d32" />
      {/* Crown */}
      <rect x="65" y="42" width="70" height="40" rx="18" fill="#388e3c" />
      {/* Hat band */}
      <rect x="65" y="71" width="70" height="10" rx="4" fill="#1b5e20" />
      {/* Leaf on hat */}
      <path d="M95 56 C90 44 108 38 110 52 C110 52 100 60 95 56Z" fill="#66bb6a" />
      <path d="M100 52 C100 52 102 44 108 44" stroke="#4caf50" strokeWidth="1.5" fill="none" />

      {/* ── BACKPACK STRAP hint ── */}
      <rect x="130" y="162" width="10" height="55" rx="5" fill="#2e7d32" />
    </svg>
  );
}
