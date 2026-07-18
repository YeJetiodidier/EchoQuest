import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  BOOTS_HEX,
  COMPANION_EMOJI,
  HAIR_HEX,
  OUTFIT_HEX,
  SKIN_HEX,
  type CharacterConfig,
} from "@/lib/character-options";

interface Props {
  character: CharacterConfig;
  size?: number;
}

export function Character({ character, size = 360 }: Props) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const skin = SKIN_HEX[character.skinTone];
  const hair = HAIR_HEX[character.hairColor];
  const outfit = OUTFIT_HEX[character.outfit];
  const boots = BOOTS_HEX[character.boots];

  return (
    <div className="relative" style={{ width: size, height: size }} aria-label="Character preview">
      {/* breathing + slight sway */}
      <motion.svg
        viewBox="0 0 200 220"
        width={size}
        height={size}
        animate={{ y: [0, -4, 0], rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)]"
      >
        {/* Legs */}
        <rect x="82" y="150" width="14" height="26" rx="6" fill={skin} />
        <rect x="104" y="150" width="14" height="26" rx="6" fill={skin} />
        {/* Boots */}
        <ellipse cx="89" cy="180" rx="14" ry="8" fill={boots} stroke="#2a2a2a" strokeWidth="2" />
        <ellipse cx="111" cy="180" rx="14" ry="8" fill={boots} stroke="#2a2a2a" strokeWidth="2" />

        {/* Body / outfit */}
        <path
          d="M60 110 Q60 92 100 92 Q140 92 140 110 L140 152 Q100 168 60 152 Z"
          fill={outfit.top}
          stroke={outfit.trim}
          strokeWidth="3"
        />
        {/* Belt */}
        <rect x="66" y="146" width="68" height="6" rx="3" fill={outfit.trim} />

        {/* Backpack strap */}
        {character.backpack !== "none" && (
          <>
            <path d="M74 100 Q70 130 78 150" stroke={outfit.trim} strokeWidth="4" fill="none" />
            <path d="M126 100 Q130 130 122 150" stroke={outfit.trim} strokeWidth="4" fill="none" />
          </>
        )}

        {/* Right arm (waving) */}
        <motion.g
          style={{ transformOrigin: "140px 108px" }}
          animate={{ rotate: [0, -22, 0, -18, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", times: [0, 0.2, 0.4, 0.6, 1] }}
        >
          <rect x="136" y="102" width="12" height="34" rx="6" fill={outfit.top} stroke={outfit.trim} strokeWidth="2" />
          <circle cx="142" cy="140" r="7" fill={skin} />
        </motion.g>

        {/* Left arm */}
        <rect x="52" y="102" width="12" height="34" rx="6" fill={outfit.top} stroke={outfit.trim} strokeWidth="2" />
        <circle cx="58" cy="140" r="7" fill={skin} />

        {/* Head */}
        <circle cx="100" cy="70" r="30" fill={skin} stroke="#00000018" strokeWidth="1.5" />

        {/* Hair */}
        <HairShape style={character.hairstyle} color={hair} />

        {/* Hat */}
        <HatShape hat={character.hat} />

        {/* Face */}
        {/* Eyes */}
        {blink ? (
          <>
            <rect x="86" y="72" width="8" height="2" rx="1" fill="#222" />
            <rect x="106" y="72" width="8" height="2" rx="1" fill="#222" />
          </>
        ) : (
          <>
            <circle cx="90" cy="72" r="3" fill="#222" />
            <circle cx="110" cy="72" r="3" fill="#222" />
            <circle cx="91" cy="71" r="1" fill="#fff" />
            <circle cx="111" cy="71" r="1" fill="#fff" />
          </>
        )}
        {/* Cheeks */}
        <circle cx="82" cy="82" r="4" fill="#ff8a8a" opacity="0.5" />
        <circle cx="118" cy="82" r="4" fill="#ff8a8a" opacity="0.5" />
        {/* Smile */}
        <path d="M92 86 Q100 92 108 86" stroke="#3a2a1a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </motion.svg>

      {/* Companion */}
      {character.companion !== "none" && (
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] right-[6%] text-5xl drop-shadow-md"
          aria-hidden
        >
          {COMPANION_EMOJI[character.companion]}
        </motion.div>
      )}
    </div>
  );
}

function HairShape({ style, color }: { style: CharacterConfig["hairstyle"]; color: string }) {
  switch (style) {
    case "short":
      return <path d="M72 62 Q80 40 100 40 Q120 40 128 62 Q118 54 100 54 Q82 54 72 62 Z" fill={color} />;
    case "curly":
      return (
        <g fill={color}>
          <circle cx="80" cy="52" r="10" />
          <circle cx="92" cy="44" r="10" />
          <circle cx="108" cy="44" r="10" />
          <circle cx="120" cy="52" r="10" />
        </g>
      );
    case "long":
      return (
        <g fill={color}>
          <path d="M70 60 Q72 40 100 38 Q128 40 130 60 L130 110 Q120 100 118 88 Q110 72 100 72 Q90 72 82 88 Q80 100 70 110 Z" />
        </g>
      );
    case "bun":
      return (
        <g fill={color}>
          <circle cx="100" cy="34" r="12" />
          <path d="M72 62 Q80 44 100 44 Q120 44 128 62 Q118 56 100 56 Q82 56 72 62 Z" />
        </g>
      );
    case "mohawk":
      return <path d="M92 34 L108 34 L104 62 L96 62 Z" fill={color} />;
    case "buzz":
      return <path d="M76 60 Q100 50 124 60 Q118 58 100 58 Q82 58 76 60 Z" fill={color} opacity="0.9" />;
  }
}

function HatShape({ hat }: { hat: CharacterConfig["hat"] }) {
  switch (hat) {
    case "cap":
      return (
        <g>
          <path d="M72 52 Q100 30 128 52 L128 58 L72 58 Z" fill="#2f7a3a" />
          <path d="M128 58 L150 62 L128 66 Z" fill="#2f7a3a" />
        </g>
      );
    case "safari":
      return (
        <g>
          <ellipse cx="100" cy="58" rx="42" ry="6" fill="#c9a875" />
          <path d="M74 56 Q100 30 126 56 Z" fill="#d9b98a" />
        </g>
      );
    case "beanie":
      return (
        <g>
          <path d="M72 58 Q80 32 100 32 Q120 32 128 58 Z" fill="#c14a3f" />
          <rect x="72" y="56" width="56" height="6" fill="#8f3229" />
        </g>
      );
    case "none":
      return null;
  }
}
