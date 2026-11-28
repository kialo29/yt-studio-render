import React from "react";
import {
  AbsoluteFill,
  interpolate,
} from "remotion";
import { WordTiming } from "../../schema";
import { findWordStartFrame } from "../../utils/beats";

export const C = {
  paper: "#F7F3EA",
  card: "#FFFDF9",
  paperWarm: "#EFE9DC",
  ink: "#141414",
  muted: "#57534E",
  border: "rgba(20, 20, 20, 0.16)",
  forest: "#0F3D2E",
  forestLight: "#166534",
  forestSoft: "rgba(15, 61, 46, 0.10)",
  brass: "#D97706",
  brassLight: "#F59E0B",
  brassSoft: "rgba(217, 119, 6, 0.14)",
  oxblood: "#B91C1C",
  oxbloodSoft: "rgba(185, 28, 28, 0.11)",
  slate: "#334155",
};

export const FONT_DISPLAY = "Georgia, 'Times New Roman', serif";
export const FONT_BODY =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

export interface GfcSceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function trig(
  wordTimings: WordTiming[] | undefined,
  keyword: string,
  fps: number,
  fallbackSec: number,
  leadSec = 0.25
): number {
  const fb = Math.max(0, Math.round(fallbackSec * fps));
  const hit = findWordStartFrame(wordTimings, keyword, fps, fb);
  return Math.max(0, hit - Math.round(leadSec * fps));
}

/** Shared minimalist archival paper stage matching MARGINAL. visual DNA */
export const MarginalStage: React.FC<{
  chapter: string;
  headline: string;
  subline?: string;
  yearPill?: string;
  wide?: boolean;
  children: React.ReactNode;
}> = ({ chapter, headline, subline, yearPill, wide = false, children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.paper,
      fontFamily: FONT_BODY,
      overflow: "hidden",
    }}
  >
    {/* Subtle archival hairline graph paper */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(20,20,20,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.035) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        pointerEvents: "none",
      }}
    />

    {/* Top chrome bar */}
    <div
      style={{
        position: "absolute",
        top: wide ? 26 : 32,
        left: wide ? 56 : 64,
        right: wide ? 56 : 64,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: wide ? "8px 18px" : "7px 16px",
            borderRadius: 999,
            backgroundColor: "rgba(20,20,20,0.05)",
            border: `1.5px solid ${C.border}`,
            fontFamily: FONT_MONO,
            fontSize: wide ? 17 : 15,
            fontWeight: 800,
            letterSpacing: "0.09em",
            color: C.ink,
          }}
        >
          <span
            style={{
              width: wide ? 9 : 8,
              height: wide ? 9 : 8,
              borderRadius: "50%",
              backgroundColor: C.forest,
            }}
          />
          {chapter}
        </div>
        {yearPill && (
          <div
            style={{
              padding: wide ? "8px 16px" : "7px 14px",
              borderRadius: 999,
              backgroundColor: C.forest,
              color: "#F7F3EA",
              fontFamily: FONT_MONO,
              fontSize: wide ? 17 : 15,
              fontWeight: 900,
              letterSpacing: "0.08em",
              border: `1.5px solid ${C.ink}`,
            }}
          >
            {yearPill}
          </div>
        )}
      </div>

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: wide ? 19 : 17,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: C.muted,
        }}
      >
        MARGINAL.
      </div>
    </div>

    {/* Editorial headline */}
    <div
      style={{
        position: "absolute",
        top: wide ? 86 : 96,
        left: wide ? 60 : 92,
        right: wide ? 60 : 92,
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: FONT_DISPLAY,
          fontSize: wide ? 55 : 47,
          fontWeight: 800,
          letterSpacing: "-0.025em",
          color: C.ink,
          lineHeight: 1.1,
        }}
      >
        {headline}
      </h1>
      {subline && (
        <div
          style={{
            marginTop: 10,
            fontSize: wide ? 25 : 22,
            fontWeight: 500,
            color: C.muted,
          }}
        >
          {subline}
        </div>
      )}
    </div>

    {/* Generous open main stage */}
    <div
      style={{
        position: "absolute",
        top: wide ? 212 : 216,
        left: wide ? 56 : 84,
        right: wide ? 56 : 84,
        bottom: wide ? 44 : 62,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/** Plain-English acronym decoder bar (rules: never show acronym without instant decoder) */
export const PlainEnglishDecoder: React.FC<{
  acronym: string;
  meaning: string;
  tone?: "forest" | "brass" | "danger";
  progress: number;
  large?: boolean;
}> = ({ acronym, meaning, tone = "forest", progress, large = false }) => {
  if (progress <= 0.01) return null;
  const badgeBg =
    tone === "danger" ? C.oxblood : tone === "brass" ? C.brass : C.forest;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: large ? 1680 : 1180,
        backgroundColor: C.paperWarm,
        border: `${large ? 3 : 2.5}px solid ${C.ink}`,
        borderRadius: large ? 18 : 16,
        padding: large ? "22px 32px" : "18px 28px",
        boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
        display: "flex",
        alignItems: "center",
        gap: large ? 24 : 20,
        opacity: clamp01(progress),
        transform: `translateY(${interpolate(clamp01(progress), [0, 1], [16, 0]).toFixed(1)}px)`,
      }}
    >
      <div
        style={{
          padding: large ? "10px 18px" : "8px 16px",
          borderRadius: 10,
          backgroundColor: badgeBg,
          color: "#FFFDF9",
          fontFamily: FONT_MONO,
          fontSize: large ? 19 : 17,
          fontWeight: 900,
          letterSpacing: "0.06em",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        PLAIN ENGLISH · {acronym}
      </div>
      <div
        style={{
          fontSize: large ? 24 : 21,
          fontWeight: 600,
          color: C.ink,
          lineHeight: 1.32,
        }}
      >
        {meaning}
      </div>
    </div>
  );
};

/**
 * Recurring Episode Mascot: 142 Maple Street suburban craftsman home + Homeowner Sam.
 * Reacts visually (happy smile, worried sweat drop, shocked O-mouth) as rates & home value shift.
 */
export const MapleStreetHome: React.FC<{
  primaryPill: string;
  secondaryPill?: string;
  secondaryTone?: "muted" | "forest" | "brass" | "danger";
  mood?: "happy" | "worried" | "shocked";
  scale?: number;
  roofBadge?: string;
  roofBadgeTone?: "forest" | "brass" | "danger";
  roofBadgeProgress?: number;
  underwater?: boolean;
  showSam?: boolean;
}> = ({
  primaryPill,
  secondaryPill,
  secondaryTone = "muted",
  mood = "happy",
  scale = 1,
  roofBadge,
  roofBadgeTone = "danger",
  roofBadgeProgress = 0,
  underwater = false,
  showSam = true,
}) => {
  const dropY = interpolate(roofBadgeProgress, [0, 1], [-88, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roofSquash =
    roofBadgeProgress > 0.72 && roofBadgeProgress < 0.99
      ? 1 - Math.sin(((roofBadgeProgress - 0.72) / 0.27) * Math.PI) * 0.03
      : 1;

  const secondaryBg =
    secondaryTone === "danger"
      ? C.oxblood
      : secondaryTone === "brass"
      ? C.brass
      : secondaryTone === "forest"
      ? C.forestSoft
      : C.paperWarm;
  const secondaryColor =
    secondaryTone === "danger" || secondaryTone === "brass"
      ? "#FFFDF9"
      : secondaryTone === "forest"
      ? C.forest
      : C.muted;

  const roofColor = underwater ? C.oxblood : C.forest;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale.toFixed(3)})`,
        transformOrigin: "center center",
      }}
    >
      {roofBadge && roofBadgeProgress > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: -66,
            zIndex: 10,
            opacity: Math.min(1, roofBadgeProgress * 1.8),
            transform: `translateY(${dropY.toFixed(1)}px)`,
            backgroundColor:
              roofBadgeTone === "danger"
                ? C.oxblood
                : roofBadgeTone === "brass"
                ? C.brass
                : C.forest,
            color: "#FFFDF9",
            border: `3px solid ${C.ink}`,
            borderRadius: 12,
            padding: "8px 20px",
            boxShadow: "5px 5px 0 rgba(20,20,20,0.18)",
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          {roofBadge}
        </div>
      )}

      <svg
        width="350"
        height="268"
        viewBox="0 0 350 268"
        style={{
          overflow: "visible",
          transform: `scaleY(${roofSquash.toFixed(4)})`,
          transformOrigin: "50% 95%",
        }}
      >
        {/* Ground shadow */}
        <ellipse cx="168" cy="250" rx="152" ry="11" fill="rgba(20,20,20,0.09)" />

        {/* Subtle underwater wave wash behind base when underwater */}
        {underwater && (
          <path
            d="M 22 222 Q 65 210 108 222 T 194 222 T 280 222 L 280 250 L 22 250 Z"
            fill="rgba(185, 28, 28, 0.14)"
          />
        )}

        {/* Chimney */}
        <rect
          x="208"
          y="38"
          width="26"
          height="52"
          rx="3"
          fill={C.oxblood}
          stroke={C.ink}
          strokeWidth="3"
        />

        {/* Main Craftsman House Body */}
        <rect
          x="44"
          y="112"
          width="210"
          height="134"
          rx="6"
          fill={C.card}
          stroke={C.ink}
          strokeWidth="3.5"
        />

        {/* Pitched Roof */}
        <polygon
          points="26,116 149,34 272,116"
          fill={roofColor}
          stroke={C.ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Circular Attic Window */}
        <circle
          cx="149"
          cy="82"
          r="15"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="2.8"
        />
        <line x1="149" y1="67" x2="149" y2="97" stroke={C.ink} strokeWidth="2.2" />
        <line x1="134" y1="82" x2="164" y2="82" stroke={C.ink} strokeWidth="2.2" />

        {/* Street Sign Plaque */}
        <rect
          x="96"
          y="122"
          width="106"
          height="24"
          rx="4"
          fill={C.paperWarm}
          stroke={C.ink}
          strokeWidth="2.2"
        />
        <text
          x="149"
          y="139"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="12"
          fontWeight="900"
          letterSpacing="0.8"
          fill={C.ink}
        >
          142 MAPLE ST
        </text>

        {/* Left & Right Windows */}
        <rect
          x="60"
          y="162"
          width="50"
          height="46"
          rx="4"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="2.8"
        />
        <line x1="85" y1="162" x2="85" y2="208" stroke={C.ink} strokeWidth="2.2" />
        <line x1="60" y1="185" x2="110" y2="185" stroke={C.ink} strokeWidth="2.2" />

        <rect
          x="188"
          y="162"
          width="50"
          height="46"
          rx="4"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="2.8"
        />
        <line x1="213" y1="162" x2="213" y2="208" stroke={C.ink} strokeWidth="2.2" />
        <line x1="188" y1="185" x2="238" y2="185" stroke={C.ink} strokeWidth="2.2" />

        {/* Brass Front Door */}
        <rect
          x="127"
          y="166"
          width="44"
          height="80"
          rx="5"
          fill={C.brass}
          stroke={C.ink}
          strokeWidth="3"
        />
        <rect
          x="135"
          y="175"
          width="28"
          height="22"
          rx="3"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="2"
        />
        <circle cx="163" cy="212" r="3.2" fill={C.ink} />

        {/* Stress crack on house facade if underwater (cleanly beside right window, below plaque) */}
        {underwater && (
          <path
            d="M 174 150 L 182 170 L 173 192 L 181 218"
            fill="none"
            stroke={C.oxblood}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Homeowner Sam Mascot */}
        {showSam && (
          <g transform="translate(302, 168)">
            {/* Hair */}
            <path
              d="M -18 -14 C -18 -31, 18 -31, 18 -14 C 12 -19, -12 -19, -18 -14 Z"
              fill={C.ink}
            />
            {/* Head */}
            <circle
              cx="0"
              cy="-2"
              r="18"
              fill="#F5D0A9"
              stroke={C.ink}
              strokeWidth="2.8"
            />
            <circle cx="-6" cy="-5" r="2.5" fill={C.ink} />
            <circle cx="6" cy="-5" r="2.5" fill={C.ink} />

            {/* Eyebrows / Expression */}
            {mood === "happy" && (
              <path
                d="M -6.5 4 Q 0 10.5 6.5 4"
                fill="none"
                stroke={C.ink}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}
            {mood === "worried" && (
              <>
                <line x1="-10" y1="-10" x2="-3" y2="-12" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="10" y1="-10" x2="3" y2="-12" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
                <path
                  d="M -6 7 Q 0 3 6 7"
                  fill="none"
                  stroke={C.ink}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 21 -12 C 21 -12, 26 -4, 21 -1 C 16 -4, 21 -12, 21 -12 Z"
                  fill="#60A5FA"
                  stroke={C.ink}
                  strokeWidth="1.6"
                />
              </>
            )}
            {mood === "shocked" && (
              <>
                <ellipse cx="0" cy="6.5" rx="4.5" ry="5.8" fill={C.ink} />
                <path
                  d="M 21 -13 C 21 -13, 26 -5, 21 -2 C 16 -5, 21 -13, 21 -13 Z"
                  fill="#60A5FA"
                  stroke={C.ink}
                  strokeWidth="1.6"
                />
              </>
            )}

            {/* Sweater Body */}
            <rect
              x="-18"
              y="17"
              width="36"
              height="52"
              rx="10"
              fill={mood === "happy" ? C.forest : C.slate}
              stroke={C.ink}
              strokeWidth="2.8"
            />
            {/* Collar */}
            <polygon points="-7,17 0,25 7,17" fill="#FFFDF9" stroke={C.ink} strokeWidth="1.8" />
            {/* House key in hand when happy, bill paper when worried/shocked */}
            {mood === "happy" ? (
              <g transform="translate(-26, 39)">
                <circle cx="0" cy="0" r="5" fill={C.brassLight} stroke={C.ink} strokeWidth="2" />
                <line x1="5" y1="0" x2="13" y2="0" stroke={C.ink} strokeWidth="2.2" />
              </g>
            ) : (
              <rect
                x="-30"
                y="32"
                width="14"
                height="18"
                rx="2"
                fill="#FEE2E2"
                stroke={C.oxblood}
                strokeWidth="2"
              />
            )}
            {/* Shoes */}
            <rect x="-13" y="69" width="11" height="9" rx="3" fill={C.ink} />
            <rect x="2" y="69" width="11" height="9" rx="3" fill={C.ink} />
            {/* Tiny Sam tag */}
            <text
              x="0"
              y="92"
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="12"
              fontWeight="900"
              fill={C.muted}
            >
              SAM
            </text>
          </g>
        )}
      </svg>

      {/* Value & Status Pills */}
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 10,
            backgroundColor: underwater ? C.oxblood : C.forest,
            color: "#F7F3EA",
            fontFamily: FONT_MONO,
            fontSize: 17,
            fontWeight: 800,
            border: `2px solid ${C.ink}`,
            whiteSpace: "nowrap",
          }}
        >
          {primaryPill}
        </div>
        {secondaryPill && (
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              backgroundColor: secondaryBg,
              color: secondaryColor,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              border: `2px solid ${C.ink}`,
              whiteSpace: "nowrap",
            }}
          >
            {secondaryPill}
          </div>
        )}
      </div>
    </div>
  );
};

/** Editorial Bank / Wall Street / Central Bank Building SVG */
export const BankEdifice: React.FC<{
  variant: "local" | "wallstreet" | "fed";
  name: string;
  pillText?: string;
  pillTone?: "forest" | "brass" | "danger" | "muted";
  cracked?: boolean;
  scale?: number;
}> = ({
  variant,
  name,
  pillText,
  pillTone = "forest",
  cracked = false,
  scale = 1,
}) => {
  const pillBg =
    pillTone === "danger"
      ? C.oxblood
      : pillTone === "brass"
      ? C.brass
      : pillTone === "muted"
      ? C.paperWarm
      : C.forest;
  const pillColor = pillTone === "muted" ? C.ink : "#FFFDF9";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale.toFixed(3)})`,
        transformOrigin: "center center",
      }}
    >
      <svg width="260" height="220" viewBox="0 0 260 220" style={{ overflow: "visible" }}>
        <ellipse cx="130" cy="208" rx="108" ry="9" fill="rgba(20,20,20,0.09)" />

        {variant === "local" && (
          <>
            {/* Local stone branch */}
            <rect x="34" y="66" width="192" height="134" rx="6" fill={C.card} stroke={C.ink} strokeWidth="3.2" />
            <polygon points="24,68 130,22 236,68" fill={C.forest} stroke={C.ink} strokeWidth="3.2" strokeLinejoin="round" />
            <circle cx="130" cy="48" r="10" fill={C.brassLight} stroke={C.ink} strokeWidth="2.4" />
            {/* 4 Pillars */}
            {[54, 92, 152, 190].map((x) => (
              <rect key={x} x={x} y="82" width="16" height="118" fill={C.paperWarm} stroke={C.ink} strokeWidth="2.4" />
            ))}
            {/* Door */}
            <rect x="114" y="130" width="32" height="70" rx="3" fill={C.brass} stroke={C.ink} strokeWidth="2.6" />
            {/* Sign banner */}
            <rect x="44" y="72" width="172" height="26" rx="4" fill={C.forest} stroke={C.ink} strokeWidth="2.4" />
            <text x="130" y="90" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill="#F7F3EA" letterSpacing="1">
              {name}
            </text>
          </>
        )}

        {variant === "wallstreet" && (
          <>
            {/* Tall Wall Street Investment Tower */}
            <rect x="52" y="22" width="156" height="178" rx="6" fill={cracked ? "#FEE2E2" : C.card} stroke={cracked ? C.oxblood : C.ink} strokeWidth="3.4" />
            <rect x="44" y="14" width="172" height="20" rx="4" fill={cracked ? C.oxblood : C.ink} stroke={C.ink} strokeWidth="2.6" />
            {/* Grid of glass office windows */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={68 + col * 33}
                  y={50 + row * 28}
                  width="22"
                  height="18"
                  rx="2"
                  fill={cracked ? "#FCA5A5" : row === 0 ? C.brassSoft : C.forestSoft}
                  stroke={C.ink}
                  strokeWidth="2"
                />
              ))
            )}
            {/* Sign strip */}
            <rect x="40" y="164" width="180" height="30" rx="5" fill={cracked ? C.oxblood : C.ink} stroke={C.ink} strokeWidth="2.4" />
            <text x="130" y="184" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill="#FFFDF9" letterSpacing="1">
              {name}
            </text>
            {cracked && (
              <path
                d="M 142 36 L 126 78 L 146 112 L 118 160"
                fill="none"
                stroke={C.oxblood}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </>
        )}

        {variant === "fed" && (
          <>
            {/* Federal Reserve Marble Neoclassical Building */}
            <rect x="28" y="188" width="204" height="14" rx="2" fill={C.paperWarm} stroke={C.ink} strokeWidth="2.8" />
            <rect x="38" y="76" width="184" height="112" fill={C.card} stroke={C.ink} strokeWidth="3.2" />
            <polygon points="22,78 130,22 238,78" fill={C.card} stroke={C.ink} strokeWidth="3.4" strokeLinejoin="round" />
            <circle cx="130" cy="54" r="12" fill={C.forest} stroke={C.ink} strokeWidth="2.5" />
            <text x="130" y="59" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="900" fill={C.brassLight}>
              $
            </text>
            {[52, 86, 122, 158, 192].map((x) => (
              <rect key={x} x={x} y="82" width="14" height="106" fill={C.paperWarm} stroke={C.ink} strokeWidth="2.2" />
            ))}
            <rect x="44" y="128" width="172" height="28" rx="4" fill={C.forest} stroke={C.ink} strokeWidth="2.4" />
            <text x="130" y="147" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill="#F7F3EA" letterSpacing="1">
              {name}
            </text>
          </>
        )}
      </svg>

      {pillText && (
        <div
          style={{
            marginTop: 6,
            padding: "7px 16px",
            borderRadius: 10,
            backgroundColor: pillBg,
            color: pillColor,
            border: `2px solid ${C.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          {pillText}
        </div>
      )}
    </div>
  );
};

/**
 * Signature 10-Block CDO Waterfall Slicer:
 *   Top 7 blocks (indices 3..9 from bottom) = Senior AAA (70%)
 *   Middle 2 blocks (indices 1..2 from bottom) = Mezzanine BBB (20%)
 *   Bottom 1 block (index 0 from bottom) = Equity / First Loss (10%)
 * Supports smooth bottom-up burning (`lossBlocks`: 0..10) for Act 6 collapse!
 */
export const CdoTrancheTower: React.FC<{
  title: string;
  revealProgress?: number; // 0..1 builds blocks
  showBrackets?: number; // 0..1 shows AAA / BBB / EQUITY side brackets
  lossBlocks?: number; // 0..10 blocks wiped out from bottom upward
  compact?: boolean;
  badgeText?: string;
}> = ({
  title,
  revealProgress = 1,
  showBrackets = 1,
  lossBlocks = 0,
  compact = false,
  badgeText,
}) => {
  const blockH = compact ? 28 : 38;
  const blockGap = compact ? 5 : 6;
  const blockW = compact ? 210 : 300;
  // Render top-to-bottom: slot 9 (top) down to slot 0 (bottom)
  const slots = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: compact ? 15 : 17,
          fontWeight: 900,
          letterSpacing: "0.08em",
          color: C.ink,
          marginBottom: 10,
          textAlign: "center",
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", alignItems: "stretch", gap: compact ? 14 : 22 }}>
        {/* 10 Stacked Blocks */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: blockGap,
            padding: compact ? 10 : 14,
            backgroundColor: C.card,
            border: `2.5px solid ${C.ink}`,
            borderRadius: 14,
            boxShadow: "6px 6px 0 rgba(20,20,20,0.10)",
          }}
        >
          {slots.map((bottomIdx) => {
            const isSenior = bottomIdx >= 3; // 7 blocks
            const isMezz = bottomIdx === 1 || bottomIdx === 2; // 2 blocks
            const isBurned = bottomIdx < lossBlocks;
            const partialBurn = clamp01(lossBlocks - bottomIdx);

            const blockVisible = clamp01(revealProgress * 10 - bottomIdx);
            const baseBg = isSenior
              ? C.forest
              : isMezz
              ? C.brass
              : C.paperWarm;
            const bg = isBurned ? C.oxblood : baseBg;
            const textColor =
              isBurned || isSenior || isMezz ? "#FFFDF9" : C.ink;

            const label = isBurned
              ? isSenior
                ? "AAA · DEFAULT!"
                : isMezz
                ? "BBB · WIPED"
                : "EQUITY · GONE"
              : compact
              ? isSenior
                ? `AAA SENIOR #${bottomIdx - 2}`
                : isMezz
                ? `BBB MEZZ #${bottomIdx}`
                : "EQUITY · 1ST LOSS"
              : isSenior
              ? `AAA SENIOR · BLOCK ${bottomIdx - 2}`
              : isMezz
              ? `BBB MEZZANINE · BLOCK ${bottomIdx}`
              : "EQUITY · FIRST LOSS";

            return (
              <div
                key={bottomIdx}
                style={{
                  width: blockW,
                  height: blockH,
                  borderRadius: 7,
                  backgroundColor: bg,
                  border: `2px solid ${isBurned ? C.oxblood : C.ink}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 14px",
                  fontFamily: FONT_MONO,
                  fontSize: compact ? 12 : 14,
                  fontWeight: 900,
                  color: textColor,
                  whiteSpace: "nowrap",
                  opacity: blockVisible,
                  transform: `scale(${(0.92 + blockVisible * 0.08).toFixed(3)}) translateX(${
                    partialBurn > 0.05 && partialBurn < 0.95
                      ? Math.sin(partialBurn * Math.PI * 3) * 5
                      : 0
                  }px)`,
                }}
              >
                <span>{label}</span>
                <span>10%</span>
              </div>
            );
          })}
        </div>

        {/* Right-side Tranche Brackets */}
        {showBrackets > 0.02 && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: compact ? "10px 0" : "14px 0",
              gap: blockGap,
              opacity: clamp01(showBrackets),
            }}
          >
            {/* Senior 70% */}
            <div
              style={{
                height: 7 * blockH + 6 * blockGap,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: "100%",
                  borderRadius: 4,
                  backgroundColor: lossBlocks > 3 ? C.oxblood : C.forest,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: compact ? 16 : 20,
                    fontWeight: 900,
                    color: lossBlocks > 3 ? C.oxblood : C.forest,
                  }}
                >
                  AAA · 70%
                </div>
                <div style={{ fontSize: compact ? 13 : 15, color: C.muted, fontWeight: 600 }}>
                  {lossBlocks > 3 ? "CRACKING RED" : "Paid 1st · \"Safest\""}
                </div>
              </div>
            </div>

            {/* Mezzanine 20% */}
            <div
              style={{
                height: 2 * blockH + blockGap,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: "100%",
                  borderRadius: 4,
                  backgroundColor: lossBlocks > 1 ? C.oxblood : C.brass,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: compact ? 15 : 18,
                    fontWeight: 900,
                    color: lossBlocks > 1 ? C.oxblood : C.brass,
                  }}
                >
                  BBB · 20%
                </div>
                <div style={{ fontSize: compact ? 12 : 14, color: C.muted, fontWeight: 600 }}>
                  {lossBlocks > 1 ? "BURNED OUT" : "Middle layer"}
                </div>
              </div>
            </div>

            {/* Equity 10% */}
            <div
              style={{
                height: blockH,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: "100%",
                  borderRadius: 4,
                  backgroundColor: C.oxblood,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: compact ? 14 : 16,
                    fontWeight: 900,
                    color: C.oxblood,
                  }}
                >
                  EQUITY · 10%
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {badgeText && (
        <div
          style={{
            marginTop: 12,
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: C.oxblood,
            color: "#FFFDF9",
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 900,
            border: `2px solid ${C.ink}`,
          }}
        >
          {badgeText}
        </div>
      )}
    </div>
  );
};

/** Clean horizontal animated connector arrow with top label pill */
export const FlowArrow: React.FC<{
  label: string;
  sublabel?: string;
  direction?: "right" | "left";
  tone?: "forest" | "brass" | "danger" | "ink";
  progress: number;
  width?: number;
  large?: boolean;
}> = ({
  label,
  sublabel,
  direction = "right",
  tone = "forest",
  progress,
  width = 210,
  large = false,
}) => {
  const p = clamp01(progress);
  if (p <= 0.01) return <div style={{ width }} />;
  const color =
    tone === "danger"
      ? C.oxblood
      : tone === "brass"
      ? C.brass
      : tone === "ink"
      ? C.ink
      : C.forest;

  const lineEnd = width - (large ? 26 : 22);
  const leftEnd = large ? 26 : 22;
  const svgH = large ? 34 : 28;
  const cy = svgH / 2;
  const headLen = large ? 20 : 16;
  const headHalf = large ? 11 : 9;
  const rightTip = 12 + (lineEnd - 12) * p;
  const leftTip = width - 12 - (width - 12 - leftEnd) * p;

  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: large ? 8 : 6,
        opacity: p,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          padding: large ? "8px 16px" : "5px 12px",
          borderRadius: large ? 10 : 8,
          backgroundColor: color,
          color: "#FFFDF9",
          fontFamily: FONT_MONO,
          fontSize: large ? 17 : 13,
          fontWeight: 900,
          letterSpacing: "0.06em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <svg width={width} height={svgH} viewBox={`0 0 ${width} ${svgH}`}>
        {direction === "right" ? (
          <>
            <line
              x1="12"
              y1={cy}
              x2={rightTip.toFixed(1)}
              y2={cy}
              stroke={color}
              strokeWidth={large ? 5.5 : 4.5}
              strokeLinecap="round"
            />
            <polygon
              points={`${(rightTip + headLen).toFixed(1)},${cy} ${(rightTip - 2).toFixed(1)},${cy - headHalf} ${(rightTip - 2).toFixed(1)},${cy + headHalf}`}
              fill={color}
              opacity={p > 0.12 ? 1 : 0}
            />
          </>
        ) : (
          <>
            <line
              x1={width - 12}
              y1={cy}
              x2={leftTip.toFixed(1)}
              y2={cy}
              stroke={color}
              strokeWidth={large ? 5.5 : 4.5}
              strokeLinecap="round"
            />
            <polygon
              points={`${(leftTip - headLen).toFixed(1)},${cy} ${(leftTip + 2).toFixed(1)},${cy - headHalf} ${(leftTip + 2).toFixed(1)},${cy + headHalf}`}
              fill={color}
              opacity={p > 0.12 ? 1 : 0}
            />
          </>
        )}
      </svg>
      {sublabel && (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: large ? 16 : 13,
            fontWeight: 800,
            color: C.muted,
            textAlign: "center",
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
};

/**
 * Signature 'Why It Mattered / What That Meant' editorial takeaway ribbon.
 * Appears right as Bennett explains the real-world implication of each mechanism.
 */
export const WhyItMatteredBar: React.FC<{
  tag?: string;
  text: string;
  tone?: "forest" | "brass" | "danger";
  progress: number;
  large?: boolean;
}> = ({ tag = "WHY IT MATTERED", text, tone = "danger", progress, large = false }) => {
  const p = clamp01(progress);
  if (p <= 0.01) return null;

  const bg =
    tone === "forest" ? C.forest : tone === "brass" ? C.brass : C.oxblood;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: large ? 1680 : 1240,
        backgroundColor: bg,
        color: "#FFFDF9",
        border: `${large ? 3 : 2.5}px solid ${C.ink}`,
        borderRadius: large ? 18 : 16,
        padding: large ? "22px 32px" : "16px 26px",
        boxShadow: "8px 8px 0 rgba(20,20,20,0.16)",
        display: "flex",
        alignItems: "center",
        gap: large ? 24 : 20,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [16, 0]).toFixed(1)}px)`,
      }}
    >
      <div
        style={{
          padding: large ? "9px 16px" : "7px 14px",
          borderRadius: 10,
          backgroundColor: "rgba(20,20,20,0.28)",
          border: "1.5px solid rgba(255,253,249,0.4)",
          fontFamily: FONT_MONO,
          fontSize: large ? 18 : 15,
          fontWeight: 900,
          letterSpacing: "0.08em",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          fontSize: large ? 24 : 20,
          fontWeight: 700,
          lineHeight: 1.32,
          color: "#FFFDF9",
        }}
      >
        {text}
      </div>
    </div>
  );
};

