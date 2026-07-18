import React from 'react';

const hatStyles = {
  ranger_cap: {
    base: '#15803d',
    brim: '#14532d',
    svg: (fill, shadow) => (
      <g>
        {/* Cap dome */}
        <path d="M25 45C25 22 75 22 75 45H25Z" fill={fill} />
        {/* Cap visor */}
        <path d="M72 41C72 41 85 41 88 45C90 47 88 50 82 50H68" fill={fill} />
        {/* Small gold leaf badge on headcap */}
        <path d="M47 32C47 32 50 28 53 32C53 32 50 35 47 32Z" fill="#eab308" />
        <path d="M53 32C53 32 50 28 47 32C47 32 50 35 53 32Z" fill="#ca8a04" />
      </g>
    )
  },
  safari_hat: {
    base: '#d97706',
    brim: '#b45309',
    svg: (fill, shadow) => (
      <g>
        {/* Dome */}
        <path d="M25 45C25 15 75 15 75 45H25Z" fill={fill} />
        {/* Outer Safari Brim */}
        <ellipse cx="50" cy="45" rx="32" ry="7" fill={shadow} />
        <ellipse cx="50" cy="45" rx="28" ry="4" fill={fill} />
        {/* Strap */}
        <rect x="30" y="42" width="40" height="3" fill="#78350f" />
      </g>
    )
  },
  straw_hat: {
    base: '#eab308',
    brim: '#ca8a04',
    svg: (fill, shadow) => (
      <g>
        {/* Straw dome */}
        <path d="M28 45C28 20 72 20 72 45H28Z" fill={fill} stroke="#a16207" strokeWidth="1" />
        {/* Brim */}
        <path d="M12 45C12 41 88 41 88 45C88 49 12 49 12 45Z" fill={shadow} />
        {/* Red Ribbon */}
        <path d="M28 43C38 41 62 41 72 43V45H28V43Z" fill="#ef4444" />
      </g>
    )
  },
  royal_crown: {
    base: '#fbbf24',
    brim: '#d97706',
    svg: (fill, shadow) => (
      <g>
        {/* Golden crown spikes */}
        <path d="M24 45L22 25L36 35L50 20L64 35L78 25L76 45H24Z" fill={fill} stroke="#d97706" strokeWidth="1" />
        {/* Gems */}
        <circle cx="22" cy="24" r="2.5" fill="#ef4444" />
        <circle cx="50" cy="19" r="2.5" fill="#3b82f6" />
        <circle cx="78" cy="24" r="2.5" fill="#ef4444" />
        <circle cx="36" cy="34" r="2" fill="#22c55e" />
        <circle cx="64" cy="34" r="2" fill="#10b981" />
        {/* Velvet base */}
        <rect x="25" y="41" width="50" height="4" fill="#9333ea" />
      </g>
    )
  }
};

const outfitStyles = {
  ranger_uniform: {
    base: '#fca5a5',
    shirt: '#d97706',
    shorts: '#15803d',
    svg: (shirt, shorts) => (
      <g>
        {/* Shirt body */}
        <rect x="36" y="74" width="28" height="24" rx="3" fill={shirt} />
        {/* Collar & Buttons */}
        <path d="M44 74L50 82L56 74" stroke="#78350f" strokeWidth="2.5" fill="none" />
        <circle cx="50" cy="85" r="1.5" fill="#1e293b" />
        <circle cx="50" cy="91" r="1.5" fill="#1e293b" />
        {/* Pockets */}
        <rect x="39" y="80" width="7" height="9" rx="1" fill="#b45309" />
        <rect x="54" y="80" width="7" height="9" rx="1" fill="#b45309" />
        {/* Belt */}
        <rect x="35" y="97" width="30" height="5" fill="#78350f" />
        <rect x="47" y="95" width="6" height="9" fill="#fbbf24" />
        {/* Shorts legs */}
        <rect x="36" y="102" width="11" height="15" fill={shorts} />
        <rect x="53" y="102" width="11" height="15" fill={shorts} />
      </g>
    )
  },
  explorer_coat: {
    base: '#fed7aa',
    shirt: '#854d0e',
    shorts: '#a16207',
    svg: (shirt, shorts) => (
      <g>
        {/* Long Coat body */}
        <rect x="34" y="74" width="32" height="28" rx="4" fill={shirt} />
        {/* White inner t-shirt showing */}
        <path d="M45 74L50 80L55 74Z" fill="#f8fafc" />
        {/* Pockets */}
        <rect x="37" y="82" width="8" height="10" rx="1" fill="#451a03" />
        <rect x="55" y="82" width="8" height="10" rx="1" fill="#451a03" />
        {/* Rope/buttons layout */}
        <line x1="45" y1="84" x2="55" y2="84" stroke="#fbbf24" strokeWidth="2" />
        <line x1="45" y1="90" x2="55" y2="90" stroke="#fbbf24" strokeWidth="2" />
        {/* Belt */}
        <rect x="34" y="100" width="32" height="4" fill="#2d0f00" />
        {/* Shorts */}
        <rect x="36" y="104" width="11" height="13" fill={shorts} />
        <rect x="53" y="104" width="11" height="13" fill={shorts} />
      </g>
    )
  },
  dino_outfit: {
    base: '#22c55e',
    shirt: '#22c55e',
    shorts: '#166534',
    svg: (shirt, shorts) => (
      <g>
        {/* Dino body suit */}
        <rect x="34" y="74" width="32" height="36" rx="12" fill={shirt} />
        {/* Dino tummy patch */}
        <ellipse cx="50" cy="92" rx="9" ry="12" fill="#86efac" />
        {/* Dino scales on side */}
        <path d="M34 80L28 84L34 88" fill="#eab308" />
        <path d="M34 92L28 96L34 100" fill="#eab308" />
        {/* Legs of onesie */}
        <rect x="36" y="104" width="11" height="13" fill={shirt} rx="2" />
        <rect x="53" y="104" width="11" height="13" fill={shirt} rx="2" />
      </g>
    )
  },
  robo_suit: {
    base: '#64748b',
    shirt: '#475569',
    shorts: '#334155',
    svg: (shirt, shorts) => (
      <g>
        {/* Robot metallic suit */}
        <rect x="35" y="74" width="30" height="28" rx="8" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
        {/* Cyber Center core light */}
        <circle cx="50" cy="86" r="6" fill="#38bdf8" />
        <circle cx="50" cy="86" r="3" fill="#ffffff" />
        {/* Technical wiring detail */}
        <rect x="42" y="94" width="16" height="4" fill="#0f172a" />
        {/* Leg armor */}
        <rect x="36" y="102" width="11" height="15" fill="#475569" stroke="#334155" strokeWidth="2" />
        <rect x="53" y="102" width="11" height="15" fill="#475569" stroke="#334155" strokeWidth="2" />
      </g>
    )
  }
};

const backpackStyles = {
  satchel: {
    color: '#b45309',
    svg: (color) => (
      <g>
        {/* Satchel straps showing on shoulders */}
        <path d="M33 76C33 72 38 72 38 78" stroke={color} strokeWidth="3.5" fill="none" />
        <path d="M67 76C67 72 62 72 62 78" stroke={color} strokeWidth="3.5" fill="none" />
        {/* Satchel protruding behind the body */}
        <rect x="28" y="78" width="8" height="20" rx="2" fill={color} />
      </g>
    )
  },
  leaf_pack: {
    color: '#4ade80',
    svg: (color) => (
      <g>
        {/* Straps */}
        <path d="M33 76C33 72 37 72 37 78" stroke="#16a34a" strokeWidth="3" fill="none" />
        <path d="M67 76C67 72 63 72 63 78" stroke="#16a34a" strokeWidth="3" fill="none" />
        {/* Leaf structure behind */}
        <path d="M20 72C20 72 26 80 27 94C20 90 16 80 20 72Z" fill={color} />
        <path d="M73 72C73 72 74 80 73 94C80 90 84 80 73 72Z" fill={color} />
      </g>
    )
  },
  water_tank: {
    color: '#38bdf8',
    svg: (color) => (
      <g>
        {/* Metal Harness */}
        <path d="M32 76C32 72 36 72 36 82" stroke="#64748b" strokeWidth="3" fill="none" />
        <path d="M68 76C68 72 64 72 64 82" stroke="#64748b" strokeWidth="3" fill="none" />
        {/* Blue Cylindrical Water Tank */}
        <rect x="23" y="74" width="10" height="24" rx="4" fill={color} stroke="#0284c7" strokeWidth="1.5" />
        <rect x="67" y="74" width="10" height="24" rx="4" fill={color} stroke="#0284c7" strokeWidth="1.5" />
      </g>
    )
  },
  jetpack: {
    color: '#ec4899',
    svg: (color) => (
      <g>
        {/* Straps */}
        <path d="M32 76C32 72 36 72 36 82" stroke="#334155" strokeWidth="3" fill="none" />
        <path d="M68 76C68 72 64 72 64 82" stroke="#334155" strokeWidth="3" fill="none" />
        {/* Thruster tanks */}
        <rect x="20" y="72" width="12" height="26" rx="6" fill="#f43f5e" />
        <rect x="68" y="72" width="12" height="26" rx="6" fill="#f43f5e" />
        {/* Fire emission (yellow/orange flares) */}
        <path d="M23 98L26 112L29 98Z" fill="#fbbf24" className="animate-pulse" />
        <path d="M71 98L74 112L77 98Z" fill="#fbbf24" className="animate-pulse" />
      </g>
    )
  }
};

export default function RangerAvatar({ hat, outfit, backpack, scale = 1, className = '' }) {
  const hatConfig = hatStyles[hat] || hatStyles.ranger_cap;
  const outfitConfig = outfitStyles[outfit] || outfitStyles.ranger_uniform;
  const backpackConfig = backpackStyles[backpack];

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ transform: `scale(${scale})` }}>
      <svg width="100" height="150" viewBox="0 0 100 150" fill="none" className="overflow-visible">
        {/* Render Backpack behind ranger body */}
        {backpackConfig && backpackConfig.svg(backpackConfig.color)}

        {/* Head / Hair */}
        <rect x="32" y="42" width="36" height="30" rx="10" fill="#fed7aa" />
        
        {/* Brown Hair overlay */}
        <path d="M30 45C33 39 40 40 40 40C45 35 55 35 60 40C60 40 68 39 71 45C71 45 74 44 71 52H29C26 44 30 45 30 45Z" fill="#78350f" />
        
        {/* Eyes */}
        <circle cx="43" cy="56" r="3" fill="#1e293b" />
        <circle cx="57" cy="56" r="3" fill="#1e293b" />
        
        {/* Smile */}
        <path d="M46 64C50 67 52 67 54 64" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Blush */}
        <ellipse cx="37" cy="62" rx="3.5" ry="2" fill="#fca5a5" />
        <ellipse cx="63" cy="62" rx="3.5" ry="2" fill="#fca5a5" />

        {/* Render Outfit (Torso, Shirt details, shorts) */}
        {outfitConfig.svg(outfitConfig.shirt, outfitConfig.shorts)}

        {/* Red necktie default detail */}
        <path d="M46 76L50 84L54 76H46Z" fill="#ef4444" />

        {/* Legs/Socks & Boots */}
        <rect x="36" y="117" width="11" height="8" rx="1" fill="#fed7aa" />
        <rect x="53" y="117" width="11" height="8" rx="1" fill="#fed7aa" />
        <rect x="37" y="125" width="12" height="15" rx="3" fill="#78350f" />
        <rect x="52" y="125" width="12" height="15" rx="3" fill="#78350f" />
        <rect x="34" y="133" width="16" height="7" rx="2" fill="#b45309" />
        <rect x="50" y="133" width="16" height="7" rx="2" fill="#b45309" />

        {/* Render Hat */}
        {hatConfig.svg(hatConfig.base, hatConfig.brim)}
      </svg>
    </div>
  );
}
