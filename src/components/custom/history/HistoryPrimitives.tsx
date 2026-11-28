import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

export const HIST = {
  parchment: "#F4ECE0",
  card: "#FFFDF7",
  vellum: "#E7DAC6",
  ink: "#1C1917",
  muted: "#57534E",
  border: "rgba(28, 25, 23, 0.20)",
  navy: "#1B2A4A",
  navySoft: "rgba(27, 42, 74, 0.11)",
  crimson: "#991B1B",
  crimsonSoft: "rgba(153, 27, 27, 0.12)",
  gold: "#B45309",
  goldLight: "#D97706",
  goldSoft: "rgba(180, 83, 9, 0.14)",
  forest: "#166534",
};

const FONT_DISPLAY = "Georgia, 'Palatino Linotype', 'Times New Roman', serif";
const FONT_BODY = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

/**
 * Reusable Parchment Atlas Stage for CHRONICLE. animated history episodes.
 * Includes a crisp live Year Counter badge and clean editorial breathing room.
 */
export const HistoryStage: React.FC<{
  chapter: string;
  yearLabel: string;
  headline: string;
  subline?: string;
  children: React.ReactNode;
}> = ({ chapter, yearLabel, headline, subline, children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: HIST.parchment,
      fontFamily: FONT_BODY,
      overflow: "hidden",
    }}
  >
    {/* Subtle antique cartography grid */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(120,90,55,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120,90,55,0.06) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        pointerEvents: "none",
      }}
    />

    {/* Top chrome bar with Year Pill + CHRONICLE. wordmark */}
    <div
      style={{
        position: "absolute",
        top: 34,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            padding: "7px 18px",
            borderRadius: 999,
            backgroundColor: HIST.navy,
            color: HIST.parchment,
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 900,
            letterSpacing: "0.08em",
            border: `2px solid ${HIST.ink}`,
          }}
        >
          {yearLabel}
        </div>
        <div
          style={{
            padding: "7px 16px",
            borderRadius: 999,
            backgroundColor: "rgba(28,25,23,0.05)",
            border: `1.5px solid ${HIST.border}`,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: HIST.ink,
          }}
        >
          {chapter}
        </div>
      </div>

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: HIST.muted,
        }}
      >
        CHRONICLE.
      </div>
    </div>

    {/* Editorial Headline */}
    <div
      style={{
        position: "absolute",
        top: 102,
        left: 96,
        right: 96,
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: FONT_DISPLAY,
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: HIST.ink,
          lineHeight: 1.12,
        }}
      >
        {headline}
      </h1>
      {subline && (
        <div style={{ marginTop: 10, fontSize: 22, fontWeight: 500, color: HIST.muted }}>
          {subline}
        </div>
      )}
    </div>

    {/* Open main canvas */}
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 88,
        right: 88,
        bottom: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/**
 * Playful OverSimplified-inspired expressive Historical Character Mascot.
 * Supports headwear ("crown" | "helmet" | "tricorn" | "laurel"), faction color, mood, and speech bubble.
 */
export const HistoricalFigureBadge: React.FC<{
  name: string;
  role?: string;
  factionColor?: string;
  headwear?: "crown" | "helmet" | "tricorn" | "laurel" | "none";
  mood?: "confident" | "scheming" | "panicking" | "defeated";
  speechBubble?: string;
  scale?: number;
}> = ({
  name,
  role,
  factionColor = HIST.navy,
  headwear = "helmet",
  mood = "confident",
  speechBubble,
  scale = 1,
}) => (
  <div
    style={{
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      transform: `scale(${scale.toFixed(3)})`,
    }}
  >
    {speechBubble && (
      <div
        style={{
          marginBottom: 14,
          padding: "10px 18px",
          borderRadius: 14,
          backgroundColor: HIST.card,
          border: `2.5px solid ${HIST.ink}`,
          boxShadow: "4px 4px 0 rgba(28,25,23,0.14)",
          fontFamily: FONT_BODY,
          fontSize: 18,
          fontWeight: 700,
          color: HIST.ink,
          maxWidth: 280,
          textAlign: "center",
        }}
      >
        “{speechBubble}”
      </div>
    )}

    <svg width="144" height="156" viewBox="0 0 144 156" style={{ overflow: "visible" }}>
      <ellipse cx="72" cy="146" rx="46" ry="7" fill="rgba(28,25,23,0.12)" />

      {/* Tunic / Cape Body */}
      <rect
        x="38"
        y="78"
        width="68"
        height="62"
        rx="16"
        fill={factionColor}
        stroke={HIST.ink}
        strokeWidth="3.2"
      />
      {/* Diagonal sash */}
      <line x1="46" y1="84" x2="98" y2="132" stroke={HIST.goldLight} strokeWidth="7" strokeLinecap="round" />

      {/* Head */}
      <circle cx="72" cy="52" r="26" fill="#F5D0A9" stroke={HIST.ink} strokeWidth="3.2" />

      {/* Headwear */}
      {headwear === "crown" && (
        <polygon
          points="48,32 54,12 64,24 72,8 80,24 90,12 96,32"
          fill={HIST.goldLight}
          stroke={HIST.ink}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      )}
      {headwear === "helmet" && (
        <g>
          <path d="M 45 46 C 45 18, 99 18, 99 46 Z" fill="#94A3B8" stroke={HIST.ink} strokeWidth="3" />
          <path d="M 60 22 C 66 4, 84 4, 86 22 Z" fill={HIST.crimson} stroke={HIST.ink} strokeWidth="2.4" />
        </g>
      )}
      {headwear === "tricorn" && (
        <path
          d="M 38 36 Q 72 10 106 36 L 94 42 Q 72 34 50 42 Z"
          fill={HIST.navy}
          stroke={HIST.ink}
          strokeWidth="3"
        />
      )}
      {headwear === "laurel" && (
        <path
          d="M 48 34 Q 72 20 96 34"
          fill="none"
          stroke={HIST.forest}
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}

      {/* Eyes & Brows */}
      {mood === "defeated" ? (
        <g stroke={HIST.ink} strokeWidth="2.6" strokeLinecap="round">
          <line x1="59" y1="45" x2="67" y2="53" />
          <line x1="67" y1="45" x2="59" y2="53" />
          <line x1="77" y1="45" x2="85" y2="53" />
          <line x1="85" y1="45" x2="77" y2="53" />
        </g>
      ) : (
        <g>
          <circle cx="63" cy="49" r="3" fill={HIST.ink} />
          <circle cx="81" cy="49" r="3" fill={HIST.ink} />
          {mood === "scheming" && (
            <g stroke={HIST.ink} strokeWidth="2.6" strokeLinecap="round">
              <line x1="57" y1="41" x2="68" y2="44" />
              <line x1="87" y1="41" x2="76" y2="44" />
            </g>
          )}
        </g>
      )}

      {/* Mouth */}
      {mood === "confident" && (
        <path d="M 63 60 Q 72 68 81 60" fill="none" stroke={HIST.ink} strokeWidth="2.8" strokeLinecap="round" />
      )}
      {mood === "scheming" && (
        <path d="M 64 62 Q 74 66 83 58" fill="none" stroke={HIST.ink} strokeWidth="2.8" strokeLinecap="round" />
      )}
      {mood === "panicking" && (
        <>
          <ellipse cx="72" cy="63" rx="6" ry="7" fill={HIST.ink} />
          <path
            d="M 102 36 C 102 36, 108 45, 102 49 C 96 45, 102 36, 102 36 Z"
            fill="#60A5FA"
            stroke={HIST.ink}
            strokeWidth="1.8"
          />
        </>
      )}
      {mood === "defeated" && (
        <path d="M 64 66 Q 72 58 80 66" fill="none" stroke={HIST.ink} strokeWidth="2.8" strokeLinecap="round" />
      )}
    </svg>

    <div
      style={{
        marginTop: 6,
        padding: "6px 16px",
        borderRadius: 10,
        backgroundColor: factionColor,
        color: "#FFFDF7",
        border: `2px solid ${HIST.ink}`,
        fontFamily: FONT_MONO,
        fontSize: 16,
        fontWeight: 900,
        whiteSpace: "nowrap",
      }}
    >
      {name}
    </div>
    {role && (
      <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: HIST.muted }}>{role}</div>
    )}
  </div>
);

/** Animated SVG troop/voyage arrow that draws smoothly along progress 0..1 */
export const AnimatedRouteArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  color?: string;
  dashed?: boolean;
}> = ({ x1, y1, x2, y2, progress, color = HIST.crimson, dashed = true }) => {
  const p = Math.max(0, Math.min(1, progress));
  const curX = interpolate(p, [0, 1], [x1, x2]);
  const curY = interpolate(p, [0, 1], [y1, y2]);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  if (p <= 0.02) return null;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={curX}
        y2={curY}
        stroke={color}
        strokeWidth="5"
        strokeDasharray={dashed ? "10 7" : undefined}
        strokeLinecap="round"
      />
      <polygon
        points="0,-9 18,0 0,9"
        fill={color}
        transform={`translate(${curX.toFixed(1)}, ${curY.toFixed(1)}) rotate(${angle.toFixed(1)})`}
      />
    </g>
  );
};
