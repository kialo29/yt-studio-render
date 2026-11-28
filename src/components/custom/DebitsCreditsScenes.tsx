import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PAPER = "#FBF7EE";
const INK = "#18181B";
const MUTED = "#52525B";
const COBALT = "#2563EB";
const CORAL = "#EF4444";
const EMERALD = "#10B981";
const MUSTARD = "#F59E0B";
const BRASS = "#C7932E";
const BRASS_DARK = "#9A6F1C";

const FONT_SANS =
  "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

/** Shared tactile editorial paper stage with subtle dot pattern & playful shapes */
const PaperStage: React.FC<{
  chapter?: string;
  children: React.ReactNode;
}> = ({ chapter, children }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 22) * 8;
  const spin = frame * 0.4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER,
        fontFamily: FONT_SANS,
        color: INK,
        overflow: "hidden",
      }}
    >
      {/* Subtle sketchbook dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(rgba(24, 24, 27, 0.11) 1.5px, transparent 1.5px)`,
          backgroundSize: "34px 34px",
        }}
      />

      {/* Playful floating geometric accents (matching thumbnail art) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <circle
          cx="120"
          cy={190 + bob}
          r="22"
          fill={MUSTARD}
          opacity="0.35"
        />
        <path
          d="M 1810 170 A 38 38 0 0 1 1810 246"
          fill="none"
          stroke={COBALT}
          strokeWidth="14"
          opacity="0.3"
          transform={`translate(0 ${-bob})`}
        />
        <polygon
          points="1780,820 1825,850 1790,890"
          fill={CORAL}
          opacity="0.28"
          transform={`rotate(${spin} 1800 855)`}
        />
        <circle
          cx="145"
          cy={830 - bob * 0.8}
          r="16"
          fill={EMERALD}
          opacity="0.32"
        />
      </svg>

      {/* Top channel header */}
      <div
        style={{
          position: "absolute",
          top: 38,
          left: 58,
          right: 58,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${INK}`,
              boxShadow: `4px 4px 0 ${INK}`,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: MUSTARD,
                border: `2px solid ${INK}`,
                display: "inline-block",
              }}
            />
            LEDGER LAB
          </div>
          {chapter && (
            <div
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: "#EFE8D8",
                border: `2px solid ${INK}33`,
                fontSize: 17,
                fontWeight: 700,
                color: MUTED,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              {chapter}
            </div>
          )}
        </div>
      </div>

      {/* Main content safe zone (leaves clean bottom margin for captions) */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 72,
          right: 72,
          bottom: 138,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * REUSABLE HAND-CRAFTED EDITORIAL SVG PROPS
 * ========================================================================== */

const EspressoMachineSVG: React.FC<{ size?: number }> = ({ size = 160 }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
    {/* Body */}
    <rect
      x="28"
      y="20"
      width="106"
      height="136"
      rx="18"
      fill="#F06449"
      stroke={INK}
      strokeWidth="6"
    />
    {/* Top metallic accent */}
    <rect
      x="42"
      y="34"
      width="78"
      height="34"
      rx="8"
      fill="#FDE68A"
      stroke={INK}
      strokeWidth="4.5"
    />
    {/* Pressure gauge */}
    <circle cx="81" cy="51" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
    <line x1="81" y1="51" x2="87" y2="44" stroke={CORAL} strokeWidth="3.5" strokeLinecap="round" />
    {/* Indicator lights */}
    <circle cx="55" cy="46" r="4" fill={EMERALD} stroke={INK} strokeWidth="2.5" />
    <circle cx="55" cy="57" r="4" fill={MUSTARD} stroke={INK} strokeWidth="2.5" />
    {/* Dial knob */}
    <circle cx="107" cy="51" r="7" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
    {/* Grouphead + portafilter */}
    <rect x="65" y="74" width="32" height="16" rx="4" fill="#E5E7EB" stroke={INK} strokeWidth="4.5" />
    <line x1="97" y1="82" x2="146" y2="90" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    {/* Drip recess */}
    <rect x="44" y="96" width="74" height="44" rx="8" fill="#FEE2D5" stroke={INK} strokeWidth="4" />
    {/* Tiny espresso cup */}
    <path d="M 67 114 H 95 V 128 C 95 134 89 138 81 138 C 73 138 67 134 67 128 Z" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
    {/* Base */}
    <rect x="20" y="148" width="122" height="16" rx="8" fill="#D94832" stroke={INK} strokeWidth="5.5" />
  </svg>
);

const CashStackSVG: React.FC<{ size?: number }> = ({ size = 148 }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 180 130" fill="none">
    {[24, 16, 8, 0].map((offset, i) => (
      <rect
        key={i}
        x="16"
        y={26 + offset}
        width="148"
        height="70"
        rx="10"
        fill={i === 3 ? "#34D399" : "#10B981"}
        stroke={INK}
        strokeWidth="5"
      />
    ))}
    {/* Center paper band */}
    <rect x="74" y="24" width="32" height="96" rx="4" fill="#FDE68A" stroke={INK} strokeWidth="4.5" />
    {/* Dollar symbol */}
    <text
      x="90"
      y="70"
      textAnchor="middle"
      fontFamily={FONT_SANS}
      fontSize="30"
      fontWeight="900"
      fill={INK}
    >
      $
    </text>
  </svg>
);

const LatteCupSVG: React.FC<{ size?: number; frame: number }> = ({
  size = 180,
  frame,
}) => {
  const wave = Math.sin(frame / 9) * 6;
  const steamOpacity = 0.5 + 0.35 * Math.sin(frame / 11);
  return (
    <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
      {/* Animated rising steam */}
      <path
        d={`M 66 56 Q ${58 + wave} 38 68 20`}
        stroke="#B8A992"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={steamOpacity}
      />
      <path
        d={`M 90 52 Q ${98 - wave} 32 88 12`}
        stroke="#B8A992"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={steamOpacity}
      />
      <path
        d={`M 114 58 Q ${106 + wave} 40 116 24`}
        stroke="#B8A992"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={steamOpacity}
      />
      {/* Cup handle */}
      <path
        d="M 134 86 C 160 86 160 124 134 124"
        stroke={INK}
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 134 86 C 154 86 154 124 134 124"
        stroke="#FDE68A"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Cup body */}
      <path
        d="M 38 74 H 138 V 116 C 138 142 118 156 88 156 C 58 156 38 142 38 116 Z"
        fill="#FFFBEB"
        stroke={INK}
        strokeWidth="6"
      />
      {/* Coffee sleeve */}
      <rect x="44" y="96" width="88" height="32" rx="6" fill={MUSTARD} stroke={INK} strokeWidth="4.5" />
      <circle cx="88" cy="112" r="9" fill="#FFFBEB" stroke={INK} strokeWidth="3.5" />
      {/* Coffee rim */}
      <ellipse cx="88" cy="74" rx="50" ry="11" fill="#78350F" stroke={INK} strokeWidth="5.5" />
      {/* Latte heart foam */}
      <circle cx="88" cy="74" r="14" fill="#FDE68A" opacity="0.85" />
      {/* Saucer */}
      <ellipse cx="88" cy="160" rx="64" ry="10" fill="#E7DFCE" stroke={INK} strokeWidth="5" />
    </svg>
  );
};

const BalanceScaleSVG: React.FC<{
  tiltDeg: number;
  leftLabel?: string;
  rightLabel?: string;
  size?: number;
}> = ({ tiltDeg, leftLabel = "DR", rightLabel = "CR", size = 340 }) => {
  return (
    <svg width={size} height={size * 0.55} viewBox="0 0 360 200" fill="none">
      {/* Pedestal base */}
      <path
        d="M 90 182 H 270 L 254 156 H 106 Z"
        fill={BRASS}
        stroke={INK}
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      {/* Center pillar */}
      <rect
        x="166"
        y="62"
        width="28"
        height="94"
        rx="8"
        fill={BRASS}
        stroke={INK}
        strokeWidth="5.5"
      />
      {/* Rotating crossbeam group */}
      <g transform={`rotate(${tiltDeg} 180 72)`}>
        <rect
          x="52"
          y="64"
          width="256"
          height="16"
          rx="8"
          fill={BRASS_DARK}
          stroke={INK}
          strokeWidth="5"
        />
        {/* Left pan */}
        <line x1="74" y1="80" x2="74" y2="114" stroke={INK} strokeWidth="5" />
        <path
          d="M 28 114 H 120 C 114 134 34 134 28 114 Z"
          fill={COBALT}
          stroke={INK}
          strokeWidth="5"
        />
        <text
          x="74"
          y="104"
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontSize="22"
          fontWeight="900"
          fill={COBALT}
        >
          {leftLabel}
        </text>
        {/* Right pan */}
        <line x1="286" y1="80" x2="286" y2="114" stroke={INK} strokeWidth="5" />
        <path
          d="M 240 114 H 332 C 326 134 246 134 240 114 Z"
          fill={CORAL}
          stroke={INK}
          strokeWidth="5"
        />
        <text
          x="286"
          y="104"
          textAnchor="middle"
          fontFamily={FONT_SANS}
          fontSize="22"
          fontWeight="900"
          fill={CORAL}
        >
          {rightLabel}
        </text>
      </g>
      {/* Center pivot pin */}
      <circle cx="180" cy="72" r="14" fill="#FDE68A" stroke={INK} strokeWidth="5" />
    </svg>
  );
};

/* ============================================================================
 * SCENE 1: THE BANK TRAP (HOOK)
 * ========================================================================== */
export const DcHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const stampIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const flipProgress = interpolate(frame, [78, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const showAccountingSide = flipProgress >= 0.5;
  const rotateY = flipProgress * 180;
  const wobble = Math.sin(frame / 7) * (frame > 105 ? 4 : 0);

  return (
    <PaperStage chapter="The Confusion">
      <div
        style={{
          textAlign: "center",
          marginBottom: 34,
          opacity: cardIn,
          transform: `translateY(${interpolate(cardIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            letterSpacing: "-0.035em",
            lineHeight: 1.06,
          }}
        >
          Why Do{" "}
          <span style={{ color: COBALT }}>Debits</span> &{" "}
          <span style={{ color: CORAL }}>Credits</span> Feel Backwards?
        </div>
      </div>

      {/* 3D Flipping Card: Bank Debit Card -> Accounting Ledger */}
      <div style={{ position: "relative", perspective: 1400 }}>
        <div
          style={{
            width: 700,
            height: 380,
            borderRadius: 30,
            backgroundColor: showAccountingSide ? "#ECFDF5" : "#1E293B",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            transform: `scale(${interpolate(cardIn, [0, 1], [0.85, 1])}) rotateY(${
              showAccountingSide ? rotateY - 180 : rotateY
            }deg) rotate(${wobble * 0.4}deg)`,
            padding: "40px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {!showAccountingSide ? (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    color: "#94A3B8",
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                  }}
                >
                  YOUR BANK SAYS:
                </span>
                <div
                  style={{
                    width: 68,
                    height: 48,
                    borderRadius: 10,
                    backgroundColor: MUSTARD,
                    border: `3px solid ${INK}`,
                  }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ color: "#FFFFFF", fontSize: 54, fontWeight: 900 }}>
                    DEBIT CARD
                  </div>
                  <div style={{ color: "#CBD5E1", fontSize: 24, marginTop: 6 }}>
                    Swipe card → money leaves
                  </div>
                </div>
                <div
                  style={{
                    padding: "16px 26px",
                    borderRadius: 18,
                    backgroundColor: CORAL,
                    border: `4px solid ${INK}`,
                    color: "#FFFFFF",
                    fontSize: 52,
                    fontWeight: 900,
                    fontFamily: FONT_MONO,
                  }}
                >
                  -$5.00
                </div>
              </div>

              <div style={{ color: "#64748B", fontFamily: FONT_MONO, fontSize: 22 }}>
                ••••  ••••  ••••  1010
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    color: EMERALD,
                    fontSize: 22,
                    fontWeight: 900,
                    letterSpacing: "0.14em",
                  }}
                >
                  ACCOUNTING 101 SAYS:
                </span>
                <span
                  style={{
                    padding: "6px 16px",
                    borderRadius: 999,
                    backgroundColor: MUSTARD,
                    border: `3px solid ${INK}`,
                    fontSize: 18,
                    fontWeight: 900,
                  }}
                >
                  PLOT TWIST!
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ color: INK, fontSize: 54, fontWeight: 900 }}>
                    DEBIT CASH
                  </div>
                  <div style={{ color: MUTED, fontSize: 24, marginTop: 6, fontWeight: 600 }}>
                    Wait... money GOES UP?!
                  </div>
                </div>
                <div
                  style={{
                    padding: "16px 26px",
                    borderRadius: 18,
                    backgroundColor: EMERALD,
                    border: `4px solid ${INK}`,
                    color: "#FFFFFF",
                    fontSize: 52,
                    fontWeight: 900,
                    fontFamily: FONT_MONO,
                  }}
                >
                  +$500
                </div>
              </div>

              <div style={{ color: MUTED, fontSize: 22, fontWeight: 700 }}>
                Same word. Opposite direction. Let’s fix this in 60 seconds.
              </div>
            </>
          )}
        </div>

        {/* Slammed comic stamp before flip */}
        {!showAccountingSide && frame >= 42 && (
          <div
            style={{
              position: "absolute",
              top: -24,
              right: -46,
              padding: "12px 26px",
              borderRadius: 16,
              backgroundColor: MUSTARD,
              border: `4px solid ${INK}`,
              boxShadow: `6px 6px 0 ${INK}`,
              fontSize: 30,
              fontWeight: 900,
              transform: `rotate(10deg) scale(${interpolate(stampIn, [0, 1], [2.0, 1])})`,
              opacity: stampIn,
            }}
          >
            WAIT A SEC...
          </div>
        )}
      </div>
    </PaperStage>
  );
};

/* ============================================================================
 * SCENE 2: THE BIG SECRET — LITERALLY JUST LEFT & RIGHT
 * ========================================================================== */
export const DcLeftRightScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mythsIn = spring({ frame, fps, config: { damping: 16 } });
  const slashProgress = interpolate(frame, [26, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftCard = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const rightCard = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  return (
    <PaperStage chapter="The Secret">
      {/* Crossed-out myths at top */}
      <div
        style={{
          display: "flex",
          gap: 32,
          marginBottom: 52,
          opacity: mythsIn,
          transform: `translateY(${interpolate(mythsIn, [0, 1], [-24, 0])}px)`,
        }}
      >
        {["Debit = Bad / Minus", "Credit = Good / Plus"].map((myth, i) => (
          <div
            key={i}
            style={{
              position: "relative",
              padding: "16px 32px",
              borderRadius: 18,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${INK}`,
              fontSize: 30,
              fontWeight: 800,
              color: MUTED,
            }}
          >
            {myth}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 360 72"
              preserveAspectRatio="none"
              style={{ position: "absolute", inset: 0 }}
            >
              <line
                x1="14"
                y1="56"
                x2="346"
                y2="16"
                stroke={CORAL}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray="360"
                strokeDashoffset={360 * (1 - slashProgress)}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Giant Left vs Right directional cards */}
      <div style={{ display: "flex", gap: 44, width: "100%", maxWidth: 1460 }}>
        {/* DEBIT = LEFT */}
        <div
          style={{
            flex: 1,
            padding: "46px 44px",
            borderRadius: 30,
            backgroundColor: COBALT,
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            color: "#FFFFFF",
            opacity: leftCard,
            transform: `translateX(${interpolate(leftCard, [0, 1], [-90, 0])}px) rotate(-1.5deg)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, opacity: 0.9, letterSpacing: "0.12em" }}>
            LATIN: DEBERE
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1 }}>
            DEBIT
          </div>
          <div
            style={{
              marginTop: 8,
              padding: "12px 32px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `4px solid ${INK}`,
              color: INK,
              fontSize: 44,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span>←</span>
            <span>LEFT SIDE</span>
          </div>
        </div>

        {/* CREDIT = RIGHT */}
        <div
          style={{
            flex: 1,
            padding: "46px 44px",
            borderRadius: 30,
            backgroundColor: CORAL,
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            color: "#FFFFFF",
            opacity: rightCard,
            transform: `translateX(${interpolate(rightCard, [0, 1], [90, 0])}px) rotate(1.5deg)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, opacity: 0.9, letterSpacing: "0.12em" }}>
            LATIN: CREDERE
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1 }}>
            CREDIT
          </div>
          <div
            style={{
              marginTop: 8,
              padding: "12px 32px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `4px solid ${INK}`,
              color: INK,
              fontSize: 44,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span>RIGHT SIDE</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </PaperStage>
  );
};

/* ============================================================================
 * SCENE 3: THE T-ACCOUNT & DOUBLE-ENTRY BALANCE RULE
 * ========================================================================== */
export const DcTAccountScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topLine = interpolate(frame, [6, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stemLine = interpolate(frame, [26, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const labelsIn = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 14 },
  });
  const scaleIn = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 14 },
  });
  // Playful settling wobble on the balance scale
  const tilt =
    frame < 74
      ? -12
      : Math.sin((frame - 74) / 7) * 14 * Math.exp(-(frame - 74) / 28);

  return (
    <PaperStage chapter="Rule #1">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 72,
          width: "100%",
          maxWidth: 1580,
        }}
      >
        {/* Live-drawn T-Account */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            borderRadius: 28,
            padding: "36px 44px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 900, marginBottom: 14 }}>
            ANY ACCOUNT (A “T-Account”)
          </div>
          <svg width="560" height="320" viewBox="0 0 560 320" style={{ display: "block", margin: "0 auto" }}>
            {/* Top horizontal bar of T */}
            <line
              x1="30"
              y1="36"
              x2="530"
              y2="36"
              stroke={INK}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="500"
              strokeDashoffset={500 * (1 - topLine)}
            />
            {/* Vertical stem of T */}
            <line
              x1="280"
              y1="36"
              x2="280"
              y2="296"
              stroke={INK}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="260"
              strokeDashoffset={260 * (1 - stemLine)}
            />
            {/* Left DR badge */}
            <g opacity={labelsIn} transform={`translate(0 ${(1 - labelsIn) * 18})`}>
              <rect x="64" y="74" width="176" height="92" rx="18" fill={COBALT} stroke={INK} strokeWidth="4.5" />
              <text x="152" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="900" fontFamily={FONT_SANS}>
                DEBIT
              </text>
              <text x="152" y="150" textAnchor="middle" fill="#DBEAFE" fontSize="20" fontWeight="700" fontFamily={FONT_SANS}>
                (Always Left)
              </text>
            </g>
            {/* Right CR badge */}
            <g opacity={labelsIn} transform={`translate(0 ${(1 - labelsIn) * 18})`}>
              <rect x="320" y="74" width="176" height="92" rx="18" fill={CORAL} stroke={INK} strokeWidth="4.5" />
              <text x="408" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="900" fontFamily={FONT_SANS}>
                CREDIT
              </text>
              <text x="408" y="150" textAnchor="middle" fill="#FEE2E2" fontSize="20" fontWeight="700" fontFamily={FONT_SANS}>
                (Always Right)
              </text>
            </g>
          </svg>
        </div>

        {/* Balancing Scale & Golden Rule */}
        <div
          style={{
            flex: 0.9,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 24,
            opacity: scaleIn,
            transform: `scale(${interpolate(scaleIn, [0, 1], [0.85, 1])})`,
          }}
        >
          <BalanceScaleSVG tiltDeg={tilt} leftLabel="DEBITS" rightLabel="CREDITS" size={440} />
          <div
            style={{
              padding: "16px 32px",
              borderRadius: 20,
              backgroundColor: MUSTARD,
              border: `4px solid ${INK}`,
              boxShadow: `8px 8px 0 ${INK}`,
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            TOTAL DEBITS = TOTAL CREDITS
          </div>
          <div style={{ fontSize: 25, color: MUTED, fontWeight: 600, maxWidth: 460 }}>
            Every transaction touches at least two accounts so the scale stays flat.
          </div>
        </div>
      </div>
    </PaperStage>
  );
};

/* ============================================================================
 * SCENE 4: COFFEE CART EXAMPLE #1 — BUYING A $500 ESPRESSO MACHINE
 * ========================================================================== */
export const DcEspressoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 16 } });
  const equipHit = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const cashHit = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const balancedStamp = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 11, stiffness: 180 },
  });

  // Scale tilts left when $500 Equipment debit hits, then snaps level when $500 Cash credit hits!
  const tiltDeg =
    interpolate(equipHit, [0, 1], [0, -13]) +
    interpolate(cashHit, [0, 1], [0, 13]);

  return (
    <PaperStage chapter="Example 1: Your Coffee Cart">
      {/* Top banner + live mini scale */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: 1580,
          marginBottom: 24,
          opacity: headerIn,
        }}
      >
        <div>
          <div
            style={{
              display: "inline-block",
              padding: "6px 16px",
              borderRadius: 10,
              backgroundColor: MUSTARD,
              border: `3px solid ${INK}`,
              fontSize: 20,
              fontWeight: 900,
              marginBottom: 10,
            }}
          >
            BEAN MACHINE COFFEE CART
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-0.03em" }}>
            You Buy a $500 Espresso Machine (Cash)
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <BalanceScaleSVG
            tiltDeg={tiltDeg}
            leftLabel={frame >= 42 ? "$500" : "$0"}
            rightLabel={frame >= 115 ? "$500" : "$0"}
            size={280}
          />
          {frame >= 165 && (
            <div
              style={{
                position: "absolute",
                top: -32,
                left: "50%",
                transform: `translateX(-50%) rotate(-5deg) scale(${interpolate(
                  balancedStamp,
                  [0, 1],
                  [1.8, 1]
                )})`,
                padding: "6px 18px",
                borderRadius: 12,
                backgroundColor: EMERALD,
                border: `3.5px solid ${INK}`,
                boxShadow: `4px 4px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              BALANCED ✓
            </div>
          )}
        </div>
      </div>

      {/* Side-by-side T-Accounts */}
      <div style={{ display: "flex", gap: 40, width: "100%", maxWidth: 1580 }}>
        {/* EQUIPMENT T-ACCOUNT */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            borderRadius: 26,
            padding: "28px 34px",
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontSize: 32,
              fontWeight: 900,
              borderBottom: `6px solid ${INK}`,
              paddingBottom: 14,
            }}
          >
            EQUIPMENT <span style={{ color: MUTED, fontSize: 22 }}>(Asset)</span>
          </div>
          <div style={{ display: "flex", minHeight: 290 }}>
            {/* Left DR */}
            <div
              style={{
                flex: 1,
                borderRight: `6px solid ${INK}`,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                backgroundColor: frame >= 42 ? "#EFF6FF" : "transparent",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 900, color: COBALT }}>DEBIT (LEFT)</div>
              <div
                style={{
                  opacity: equipHit,
                  transform: `translateY(${interpolate(equipHit, [0, 1], [-45, 0])}px) scale(${interpolate(equipHit, [0, 1], [0.7, 1])})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <EspressoMachineSVG size={135} />
                <div
                  style={{
                    padding: "8px 20px",
                    borderRadius: 12,
                    backgroundColor: COBALT,
                    border: `3px solid ${INK}`,
                    color: "#FFFFFF",
                    fontSize: 30,
                    fontWeight: 900,
                    fontFamily: FONT_MONO,
                  }}
                >
                  +$500 ↑
                </div>
              </div>
            </div>
            {/* Right CR */}
            <div
              style={{
                flex: 1,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 900, color: MUTED, opacity: 0.5 }}>
                CREDIT (RIGHT)
              </div>
            </div>
          </div>
        </div>

        {/* CASH T-ACCOUNT */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            borderRadius: 26,
            padding: "28px 34px",
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontSize: 32,
              fontWeight: 900,
              borderBottom: `6px solid ${INK}`,
              paddingBottom: 14,
            }}
          >
            CASH <span style={{ color: MUTED, fontSize: 22 }}>(Asset)</span>
          </div>
          <div style={{ display: "flex", minHeight: 290 }}>
            {/* Left DR */}
            <div
              style={{
                flex: 1,
                borderRight: `6px solid ${INK}`,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 900, color: MUTED, opacity: 0.5 }}>
                DEBIT (LEFT)
              </div>
            </div>
            {/* Right CR */}
            <div
              style={{
                flex: 1,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                backgroundColor: frame >= 115 ? "#FEF2F2" : "transparent",
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 900, color: CORAL }}>CREDIT (RIGHT)</div>
              <div
                style={{
                  opacity: cashHit,
                  transform: `translateX(${interpolate(cashHit, [0, 1], [50, 0])}px) scale(${interpolate(cashHit, [0, 1], [0.7, 1])})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <CashStackSVG size={145} />
                <div
                  style={{
                    padding: "8px 20px",
                    borderRadius: 12,
                    backgroundColor: CORAL,
                    border: `3px solid ${INK}`,
                    color: "#FFFFFF",
                    fontSize: 30,
                    fontWeight: 900,
                    fontFamily: FONT_MONO,
                  }}
                >
                  -$500 ↓
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PaperStage>
  );
};

/* ============================================================================
 * SCENE 5: SELLING A $5 LATTE — CREDITS CAN GO UP TOO!
 * ========================================================================== */
export const DcLatteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cupSlide = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cashIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 13, stiffness: 130 },
  });
  const revIn = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 13, stiffness: 130 },
  });
  const stickerIn = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 11, stiffness: 180 },
  });

  return (
    <PaperStage chapter="Example 2: First Sale!">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 48,
          width: "100%",
          maxWidth: 1580,
        }}
      >
        {/* Left: Cute steaming latte hero */}
        <div
          style={{
            width: 420,
            padding: "36px 28px",
            borderRadius: 30,
            backgroundColor: "#FFFBEB",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
            opacity: cupSlide,
            transform: `translateX(${interpolate(cupSlide, [0, 1], [-80, 0])}px)`,
          }}
        >
          <LatteCupSVG size={210} frame={frame} />
          <div style={{ fontSize: 36, fontWeight: 900 }}>Oat Milk Latte</div>
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: EMERALD,
              border: `3.5px solid ${INK}`,
              color: "#FFFFFF",
              fontSize: 34,
              fontWeight: 900,
              fontFamily: FONT_MONO,
            }}
          >
            SOLD: $5.00
          </div>
        </div>

        {/* Right: Two stacked T-account cards */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28, position: "relative" }}>
          {/* CASH: DR +$5 */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              borderRadius: 24,
              padding: "24px 32px",
              opacity: cashIn,
              transform: `translateY(${interpolate(cashIn, [0, 1], [32, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 900, color: COBALT, letterSpacing: "0.08em" }}>
                  LEFT SIDE • DEBIT
                </div>
                <div style={{ fontSize: 40, fontWeight: 900 }}>CASH (Asset)</div>
              </div>
              <div
                style={{
                  padding: "14px 28px",
                  borderRadius: 16,
                  backgroundColor: COBALT,
                  border: `4px solid ${INK}`,
                  color: "#FFFFFF",
                  fontSize: 42,
                  fontWeight: 900,
                  fontFamily: FONT_MONO,
                }}
              >
                DR +$5 ↑
              </div>
            </div>
          </div>

          {/* REVENUE: CR +$5 */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              borderRadius: 24,
              padding: "24px 32px",
              opacity: revIn,
              transform: `translateY(${interpolate(revIn, [0, 1], [32, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 900, color: CORAL, letterSpacing: "0.08em" }}>
                  RIGHT SIDE • CREDIT
                </div>
                <div style={{ fontSize: 40, fontWeight: 900 }}>SALES REVENUE</div>
              </div>
              <div
                style={{
                  padding: "14px 28px",
                  borderRadius: 16,
                  backgroundColor: CORAL,
                  border: `4px solid ${INK}`,
                  color: "#FFFFFF",
                  fontSize: 42,
                  fontWeight: 900,
                  fontFamily: FONT_MONO,
                }}
              >
                CR +$5 ↑
              </div>
            </div>
          </div>

          {/* Cheeky callout sticker */}
          {frame >= 150 && (
            <div
              style={{
                alignSelf: "flex-end",
                marginTop: 6,
                padding: "14px 28px",
                borderRadius: 18,
                backgroundColor: MUSTARD,
                border: `4px solid ${INK}`,
                boxShadow: `6px 6px 0 ${INK}`,
                fontSize: 28,
                fontWeight: 900,
                transform: `rotate(-2deg) scale(${interpolate(stickerIn, [0, 1], [1.6, 1])})`,
                opacity: stickerIn,
              }}
            >
              Mind blown: BOTH accounts went UP! ↑
            </div>
          )}
        </div>
      </div>
    </PaperStage>
  );
};

/* ============================================================================
 * SCENE 6: THE D-E-A-L-E-R CHEAT CODE (SCREENSHOT-WORTHY FRAME!)
 * ========================================================================== */
export const DcDealerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tiles = [
    { letter: "D", word: "Dividends", side: "left" as const },
    { letter: "E", word: "Expenses", side: "left" as const },
    { letter: "A", word: "Assets", side: "left" as const },
    { letter: "L", word: "Liabilities", side: "right" as const },
    { letter: "E", word: "Equity", side: "right" as const },
    { letter: "R", word: "Revenue", side: "right" as const },
  ];

  const badgeIn = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  const leftTiles = tiles.filter((t) => t.side === "left");
  const rightTiles = tiles.filter((t) => t.side === "right");

  return (
    <PaperStage chapter="The Cheat Code">
      <div style={{ textAlign: "center", marginBottom: 34 }}>
        <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: "-0.03em" }}>
          The 3-Second Memory Hack:{" "}
          <span
            style={{
              backgroundColor: MUSTARD,
              padding: "2px 18px",
              borderRadius: 14,
              border: `4px solid ${INK}`,
            }}
          >
            D-E-A-L-E-R
          </span>
        </div>
      </div>

      {/* Two grouped panels: DEA vs LER */}
      <div style={{ display: "flex", gap: 36, width: "100%", maxWidth: 1560 }}>
        {/* Left group: DEA goes UP with DEBITS */}
        <div
          style={{
            flex: 1,
            padding: "32px 34px",
            borderRadius: 28,
            backgroundColor: "#EFF6FF",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: COBALT }}>D • E • A</div>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: COBALT,
                border: `3.5px solid ${INK}`,
                color: "#FFFFFF",
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              DEBIT = UP ↑
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {leftTiles.map((tile, idx) => {
              const anim = spring({
                frame: Math.max(0, frame - 18 - idx * 18),
                fps,
                config: { damping: 14, stiffness: 130 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "16px 22px",
                    borderRadius: 18,
                    backgroundColor: "#FFFFFF",
                    border: `4px solid ${INK}`,
                    boxShadow: `5px 5px 0 ${INK}`,
                    opacity: anim,
                    transform: `translateX(${interpolate(anim, [0, 1], [-40, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 14,
                      backgroundColor: COBALT,
                      border: `3.5px solid ${INK}`,
                      color: "#FFFFFF",
                      fontSize: 38,
                      fontWeight: 900,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {tile.letter}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 900 }}>{tile.word}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right group: LER goes UP with CREDITS */}
        <div
          style={{
            flex: 1,
            padding: "32px 34px",
            borderRadius: 28,
            backgroundColor: "#FEF2F2",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: CORAL }}>L • E • R</div>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: CORAL,
                border: `3.5px solid ${INK}`,
                color: "#FFFFFF",
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              CREDIT = UP ↑
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {rightTiles.map((tile, idx) => {
              const anim = spring({
                frame: Math.max(0, frame - 72 - idx * 18),
                fps,
                config: { damping: 14, stiffness: 130 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "16px 22px",
                    borderRadius: 18,
                    backgroundColor: "#FFFFFF",
                    border: `4px solid ${INK}`,
                    boxShadow: `5px 5px 0 ${INK}`,
                    opacity: anim,
                    transform: `translateX(${interpolate(anim, [0, 1], [40, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 14,
                      backgroundColor: CORAL,
                      border: `3.5px solid ${INK}`,
                      color: "#FFFFFF",
                      fontSize: 38,
                      fontWeight: 900,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {tile.letter}
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 900 }}>{tile.word}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Screenshot-worthy bottom callout */}
      {frame >= 135 && (
        <div
          style={{
            marginTop: 28,
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: MUSTARD,
            border: `4px solid ${INK}`,
            boxShadow: `6px 6px 0 ${INK}`,
            fontSize: 26,
            fontWeight: 900,
            opacity: badgeIn,
            transform: `scale(${interpolate(badgeIn, [0, 1], [0.85, 1])})`,
          }}
        >
          📸 Pause & screenshot this! To decrease any account, just flip to the opposite side.
        </div>
      )}
    </PaperStage>
  );
};

/* ============================================================================
 * SCENE 7: THE BANK PLOT TWIST — WHY YOUR DEBIT CARD FELT BACKWARDS!
 * ========================================================================== */
export const DcBankTwistScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const rightIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const ahaIn = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  return (
    <PaperStage chapter="The Plot Twist">
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-0.03em" }}>
          So Why Does Your Bank Call Withdrawals a{" "}
          <span style={{ color: COBALT }}>“Debit”</span>?
        </div>
      </div>

      <div style={{ display: "flex", gap: 40, width: "100%", maxWidth: 1520 }}>
        {/* Your perspective */}
        <div
          style={{
            flex: 1,
            padding: "36px 40px",
            borderRadius: 28,
            backgroundColor: "#ECFDF5",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: leftIn,
            transform: `translateX(${interpolate(leftIn, [0, 1], [-60, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: EMERALD, letterSpacing: "0.1em" }}>
            YOUR BOOKS
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, marginTop: 10 }}>
            Your Deposit = Asset
          </div>
          <div style={{ fontSize: 25, color: MUTED, fontWeight: 600, marginTop: 14, lineHeight: 1.4 }}>
            Cash in your account belongs to you, so adding money is a{" "}
            <strong style={{ color: COBALT }}>DEBIT</strong> on your books.
          </div>
        </div>

        {/* Bank's perspective */}
        <div
          style={{
            flex: 1,
            padding: "36px 40px",
            borderRadius: 28,
            backgroundColor: "#FEF2F2",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: rightIn,
            transform: `translateX(${interpolate(rightIn, [0, 1], [60, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: CORAL, letterSpacing: "0.1em" }}>
            THE BANK’S BOOKS
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, marginTop: 10 }}>
            Your Deposit = Liability
          </div>
          <div style={{ fontSize: 25, color: MUTED, fontWeight: 600, marginTop: 14, lineHeight: 1.4 }}>
            The bank <em>owes</em> that cash back to you! When you spend it, their liability drops — so they{" "}
            <strong style={{ color: COBALT }}>DEBIT</strong> your account.
          </div>
        </div>
      </div>

      {/* Aha banner */}
      <div
        style={{
          marginTop: 34,
          padding: "18px 36px",
          borderRadius: 20,
          backgroundColor: MUSTARD,
          border: `4.5px solid ${INK}`,
          boxShadow: `8px 8px 0 ${INK}`,
          fontSize: 32,
          fontWeight: 900,
          opacity: ahaIn,
          transform: `scale(${interpolate(ahaIn, [0, 1], [0.88, 1])})`,
        }}
      >
        Mystery solved: Your bank statement is written from the BANK’S point of view!
      </div>
    </PaperStage>
  );
};
