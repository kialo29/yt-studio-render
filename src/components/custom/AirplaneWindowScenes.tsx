import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";

const PAPER = "#FBF7EE";
const INK = "#18181B";
const MUTED = "#52525B";
const SKY = "#2563EB";
const SKY_LIGHT = "#60A5FA";
const CORAL = "#EF4444";
const EMERALD = "#10B981";
const MUSTARD = "#F59E0B";
const AMBER_SOFT = "#FEF3C7";

const FONT_SANS =
  "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

export interface AirplaneSceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

function useWordTrigger(
  wordTimings: WordTiming[] | undefined,
  keywords: string[],
  fallbackProgress: number,
  durationFrames: number
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let triggerFrame = Math.floor(fallbackProgress * durationFrames);

  if (wordTimings && wordTimings.length > 0) {
    const lowerTargets = keywords.map((k) => k.toLowerCase());
    const hit = wordTimings.find((w) => {
      const cleaned = w.text.toLowerCase().replace(/[^a-z0-9]/g, "");
      return lowerTargets.some((t) => cleaned === t || cleaned.includes(t));
    });
    if (hit) {
      triggerFrame = Math.max(0, Math.floor(hit.startSec * fps));
    }
  }

  const active = frame >= triggerFrame;
  const val = active
    ? spring({
        frame: frame - triggerFrame,
        fps,
        config: { damping: 14, stiffness: 140 },
      })
    : 0;
  return { val, active, triggerFrame, localFrame: Math.max(0, frame - triggerFrame) };
}

const CabinStage: React.FC<{
  chapter: string;
  step: string;
  children: React.ReactNode;
}> = ({ chapter, step, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);
  const bob = Math.sin(frame / 18) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          fontFamily: FONT_SANS,
          color: INK,
        }}
      >
        {/* Subtle editorial dot grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(rgba(24, 24, 27, 0.095) 1.5px, transparent 1.5px)`,
            backgroundSize: "34px 34px",
          }}
        />

        {/* Subtle geometric motifs */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <circle cx="96" cy={210 + bob} r="18" fill={SKY} opacity="0.2" />
          <circle cx="1824" cy={840 - bob} r="22" fill={MUSTARD} opacity="0.28" />
          <polygon
            points="1800,175 1842,202 1812,238"
            fill={CORAL}
            opacity="0.22"
            transform={`translate(0 ${bob * 0.7})`}
          />
        </svg>

        {/* Top Chrome */}
        <div
          style={{
            position: "absolute",
            top: 34,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: SKY,
                border: `3.5px solid ${INK}`,
                boxShadow: `4px 4px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 19,
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              ✈ CURIOUS MECHANICS
            </div>
            <div
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: "#EFEAD9",
                border: `2px solid ${INK}33`,
                fontSize: 17,
                fontWeight: 800,
                color: MUTED,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
              }}
            >
              {chapter}
            </div>
          </div>

          <div
            style={{
              padding: "6px 16px",
              borderRadius: 10,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${INK}`,
              fontSize: 16,
              fontWeight: 800,
              fontFamily: FONT_MONO,
            }}
          >
            {step} • 35,000 FT
          </div>
        </div>

        {/* Safe Visual Stage */}
        <div
          style={{
            position: "absolute",
            top: 112,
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
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 1: HOOK — THE TINY BREATHER HOLE IN EVERY AIRPLANE WINDOW
 * ========================================================================== */
export const AwHookScene: React.FC<AirplaneSceneProps> = ({
  durationFrames = 180,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const bHole = useWordTrigger(wordTimings, ["tiny", "hole", "bottom"], 0.12, durationFrames);
  const bLife = useWordTrigger(wordTimings, ["saving", "life", "actually"], 0.62, durationFrames);

  const cloudDrift = (frame * 1.4) % 260;
  const pulse = 1 + 0.14 * Math.sin(frame / 5);

  return (
    <CabinStage chapter="The Mystery" step="01/03">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 72,
          width: "100%",
          maxWidth: 1520,
        }}
      >
        {/* Left: Animated Editorial Airplane Window SVG */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <svg width="450" height="540" viewBox="0 0 450 540" fill="none">
            <defs>
              <clipPath id="windowSkyClip">
                <rect x="92" y="72" width="266" height="396" rx="130" />
              </clipPath>
            </defs>

            {/* Outer cabin wall frame */}
            <rect
              x="44"
              y="24"
              width="362"
              height="492"
              rx="178"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="10"
            />
            <rect
              x="68"
              y="48"
              width="314"
              height="444"
              rx="154"
              fill="#F3EFE4"
              stroke={INK}
              strokeWidth="6"
            />

            {/* Cobalt sky + animated drifting clouds */}
            <g clipPath="url(#windowSkyClip)">
              <rect x="92" y="72" width="266" height="396" fill={SKY} />
              <rect x="92" y="290" width="266" height="178" fill={SKY_LIGHT} opacity="0.55" />
              <g transform={`translate(${cloudDrift - 110}, 0)`}>
                <circle cx="150" cy="180" r="42" fill="#FFFFFF" />
                <circle cx="194" cy="174" r="52" fill="#FFFFFF" />
                <circle cx="240" cy="184" r="36" fill="#FFFFFF" />
                <rect x="145" y="180" width="100" height="34" fill="#FFFFFF" />
              </g>
              <g transform={`translate(${((frame * 0.9 + 120) % 280) - 100}, 0)`}>
                <circle cx="130" cy="315" r="34" fill="#FFFFFF" opacity="0.92" />
                <circle cx="170" cy="308" r="44" fill="#FFFFFF" opacity="0.92" />
                <circle cx="212" cy="318" r="30" fill="#FFFFFF" opacity="0.92" />
                <rect x="128" y="315" width="84" height="28" fill="#FFFFFF" opacity="0.92" />
              </g>
              {/* Subtle glass sheen */}
              <path
                d="M 110 140 L 210 85 L 245 85 L 110 190 Z"
                fill="#FFFFFF"
                opacity="0.22"
              />
            </g>

            {/* Inner window bezel */}
            <rect
              x="92"
              y="72"
              width="266"
              height="396"
              rx="130"
              fill="none"
              stroke={INK}
              strokeWidth="8"
            />

            {/* The tiny breather hole at the bottom center! */}
            <circle cx="225" cy="436" r="6.5" fill={INK} />
            <circle cx="225" cy="436" r="3" fill="#FFFFFF" />

            {/* Pulsing golden spotlight ring zooming onto the hole */}
            {bHole.active && (
              <g opacity={bHole.val}>
                <circle
                  cx="225"
                  cy="436"
                  r={28 * pulse}
                  fill={MUSTARD}
                  fillOpacity="0.28"
                  stroke={MUSTARD}
                  strokeWidth="6"
                />
                <line
                  x1="252"
                  y1="436"
                  x2="372"
                  y2="436"
                  stroke={INK}
                  strokeWidth="5"
                  strokeDasharray="8 6"
                />
                <circle cx="378" cy="436" r="8" fill={CORAL} stroke={INK} strokeWidth="3" />
              </g>
            )}
          </svg>
        </div>

        {/* Right: Headline + Callout */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: 12,
              backgroundColor: MUSTARD,
              border: `4px solid ${INK}`,
              boxShadow: `6px 6px 0 ${INK}`,
              fontSize: 23,
              fontWeight: 900,
              letterSpacing: "0.08em",
            }}
          >
            EVERY COMMERCIAL JET HAS IT
          </div>

          <div
            style={{
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
            }}
          >
            Why Airplane Windows Have That{" "}
            <span style={{ color: SKY }}>Tiny Hole</span>
          </div>

          <div
            style={{
              padding: "24px 30px",
              borderRadius: 22,
              backgroundColor: bLife.active ? "#FEF2F2" : "#FFFFFF",
              border: `5px solid ${bLife.active ? CORAL : INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              opacity: Math.max(0.25, bHole.val),
              transform: `scale(${interpolate(bLife.val, [0, 1], [0.95, 1.03])})`,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 900,
                color: bLife.active ? CORAL : MUTED,
                letterSpacing: "0.08em",
              }}
            >
              {bLife.active ? "ENGINEERING SECRET:" : "CALLED A “BLEED HOLE”"}
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 8, lineHeight: 1.2 }}>
              {bLife.active
                ? "It’s a tiny pressure valve keeping the window from blowing out."
                : "About 1.5 mm wide — drilled right into the middle acrylic pane."}
            </div>
          </div>
        </div>
      </div>
    </CabinStage>
  );
};

/* ============================================================================
 * SCENE 2: TRUE-TO-PHYSICS 3-LAYER CUTAWAY + 8.3 PSI EQUALIZATION
 * ========================================================================== */
export const AwLayersScene: React.FC<AirplaneSceneProps> = ({
  durationFrames = 260,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const bThree = useWordTrigger(wordTimings, ["three", "layers"], 0.05, durationFrames);
  const bOuter = useWordTrigger(wordTimings, ["outer", "eight", "pressure"], 0.30, durationFrames);
  const bBleed = useWordTrigger(wordTimings, ["bleed", "middle", "unstressed", "hole"], 0.62, durationFrames);

  const flowShift = (frame * 3.5) % 44;

  // Accurate cruising altitude physics (35,000 ft):
  // Outside air = 3.5 PSI | Cabin air = 11.8 PSI | Delta P = 8.3 PSI
  const cabinBarPct = 100 * bOuter.val;
  const outsideBarPct = (3.5 / 11.8) * 100 * bOuter.val; // exact 29.7% ratio!

  return (
    <CabinStage chapter="3-Layer Cross Section" step="02/03">
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Inside the Window: <span style={{ color: SKY }}>3 Separate Panes</span>
        </div>
        <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 4 }}>
          Cruising at 35,000 ft: Cabin = 11.8 PSI vs Outside = 3.5 PSI (8.3 PSI outward force)
        </div>
      </div>

      {/* Side-profile cutaway SVG */}
      <div
        style={{
          width: "100%",
          maxWidth: 1580,
          backgroundColor: "#FFFFFF",
          border: `5px solid ${INK}`,
          boxShadow: `12px 12px 0 ${INK}`,
          borderRadius: 28,
          padding: "24px 36px",
        }}
      >
        <svg width="1490" height="430" viewBox="0 0 1490 430" style={{ display: "block", margin: "0 auto" }}>
          {/* Left Zone: OUTSIDE SKY (3.5 PSI) */}
          <rect x="20" y="34" width="330" height="350" rx="22" fill="#DBEAFE" stroke={INK} strokeWidth="4" />
          <text x="185" y="88" textAnchor="middle" fontSize="28" fontWeight="900" fill={SKY}>
            OUTSIDE AIR
          </text>
          <text x="185" y="128" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill={INK}>
            3.5 PSI
          </text>
          <text x="185" y="162" textAnchor="middle" fontSize="20" fontWeight="700" fill={MUTED}>
            Thin & freezing (-55°C)
          </text>

          {/* True-to-scale Outside PSI bar (29.7% of 11.8 PSI) */}
          <rect x="65" y="210" width="240" height="30" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
          <rect x="65" y="210" width={240 * (outsideBarPct / 100)} height="30" rx="9" fill={SKY_LIGHT} stroke={INK} strokeWidth="3" />
          <text x="185" y="274" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={SKY}>
            30% of cabin pressure
          </text>

          {/* Right Zone: CABIN AIR (11.8 PSI) */}
          <rect x="1140" y="34" width="330" height="350" rx="22" fill="#FEF3C7" stroke={INK} strokeWidth="4" />
          <text x="1305" y="88" textAnchor="middle" fontSize="28" fontWeight="900" fill={MUSTARD}>
            PASSENGER CABIN
          </text>
          <text x="1305" y="128" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill={INK}>
            11.8 PSI
          </text>
          <text x="1305" y="162" textAnchor="middle" fontSize="20" fontWeight="700" fill={MUTED}>
            Pressurized & comfortable
          </text>

          {/* True-to-scale Cabin PSI bar (100%) */}
          <rect x="1185" y="210" width="240" height="30" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
          <rect x="1185" y="210" width={240 * (cabinBarPct / 100)} height="30" rx="9" fill={MUSTARD} stroke={INK} strokeWidth="3" />
          <text x="1305" y="274" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={INK}>
            +8.3 PSI pushing out!
          </text>

          {/* PANE 1: OUTER PANE (Takes full 8.3 PSI load) */}
          <g opacity={bThree.val}>
            <rect
              x="420"
              y="52"
              width="58"
              height="284"
              rx="14"
              fill={bOuter.active ? "#FEE2E2" : "#E0F2FE"}
              stroke={bOuter.active ? CORAL : INK}
              strokeWidth="6"
            />
            <text x="449" y="372" textAnchor="middle" fontSize="22" fontWeight="900" fill={bOuter.active ? CORAL : INK}>
              1. OUTER
            </text>
            <text x="449" y="398" textAnchor="middle" fontSize="18" fontWeight="700" fill={MUTED}>
              Full 8.3 PSI Load
            </text>
          </g>

          {/* PANE 2: MIDDLE PANE (With tiny BLEED HOLE near bottom!) */}
          <g opacity={bThree.val}>
            {/* Upper acrylic segment */}
            <rect
              x="716"
              y="52"
              width="58"
              height="218"
              rx="12"
              fill={bBleed.active ? "#D1FAE5" : "#E0F2FE"}
              stroke={bBleed.active ? EMERALD : INK}
              strokeWidth="6"
            />
            {/* Lower acrylic segment below the bleed hole */}
            <rect
              x="716"
              y="292"
              width="58"
              height="44"
              rx="10"
              fill={bBleed.active ? "#D1FAE5" : "#E0F2FE"}
              stroke={bBleed.active ? EMERALD : INK}
              strokeWidth="6"
            />
            {/* Bleed hole glow */}
            <rect
              x="708"
              y="269"
              width="74"
              height="24"
              rx="8"
              fill={MUSTARD}
              opacity={bBleed.val * 0.45}
            />
            <text x="745" y="372" textAnchor="middle" fontSize="22" fontWeight="900" fill={bBleed.active ? EMERALD : INK}>
              2. MIDDLE
            </text>
            <text x="745" y="398" textAnchor="middle" fontSize="18" fontWeight="700" fill={MUTED}>
              {bBleed.active ? "0 PSI Stress (Fresh!)" : "Backup + Bleed Hole"}
            </text>
          </g>

          {/* PANE 3: INNER SCRATCH PANE */}
          <g opacity={bThree.val}>
            <rect
              x="1012"
              y="52"
              width="34"
              height="284"
              rx="10"
              fill="#F4F4F5"
              stroke={INK}
              strokeWidth="5"
            />
            <text x="1029" y="372" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
              3. INNER
            </text>
            <text x="1029" y="398" textAnchor="middle" fontSize="18" fontWeight="700" fill={MUTED}>
              Scratch Guard
            </text>
          </g>

          {/* Animated Cabin Pressure Arrows pushing LEFT against the OUTER PANE */}
          {bOuter.active && (
            <g opacity={bOuter.val}>
              {[110, 175, 240].map((y, idx) => (
                <g key={idx}>
                  <line
                    x1={660 - flowShift * 0.4}
                    y1={y}
                    x2={510 - flowShift * 0.4}
                    y2={y}
                    stroke={CORAL}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${495 - flowShift * 0.4},${y} ${518 - flowShift * 0.4},${y - 12} ${518 - flowShift * 0.4},${y + 12}`}
                    fill={CORAL}
                  />
                </g>
              ))}
              <rect x="518" y="54" width="160" height="40" rx="10" fill={CORAL} stroke={INK} strokeWidth="3" />
              <text x="598" y="81" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFFFF">
                11.8 PSI
              </text>
            </g>
          )}

          {/* Animated Air Equalization flowing through the BLEED HOLE */}
          {bBleed.active && (
            <g opacity={bBleed.val}>
              <line
                x1="975"
                y1="281"
                x2="540"
                y2="281"
                stroke={EMERALD}
                strokeWidth="7"
                strokeDasharray="16 14"
                strokeDashoffset={flowShift}
                strokeLinecap="round"
              />
              <rect x="815" y="128" width="166" height="44" rx="12" fill={EMERALD} stroke={INK} strokeWidth="3.5" />
              <text x="898" y="157" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFFFF">
                11.8 = 11.8
              </text>
              <text x="898" y="198" textAnchor="middle" fontSize="19" fontWeight="900" fill={EMERALD}>
                EQUALIZED ✓
              </text>
              <rect x="802" y="218" width="192" height="36" rx="10" fill={MUSTARD} stroke={INK} strokeWidth="3" />
              <text x="898" y="242" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>
                BLEED HOLE ↙
              </text>
            </g>
          )}
        </svg>
      </div>
    </CabinStage>
  );
};

/* ============================================================================
 * SCENE 3: FAILSAFE BACKUP + ZERO FOGGING BONUS
 * ========================================================================== */
export const AwBackupScene: React.FC<AirplaneSceneProps> = ({
  durationFrames = 195,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const bCrack = useWordTrigger(wordTimings, ["cracks", "outer", "backup", "holds"], 0.08, durationFrames);
  const bFog = useWordTrigger(wordTimings, ["hole", "stops", "fogging", "fog"], 0.56, durationFrames);

  const crackDraw = interpolate(bCrack.localFrame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const mistFade = interpolate(bFog.val, [0, 1], [0.85, 0.05]);

  return (
    <CabinStage chapter="Fail-Safe + Anti-Fog" step="03/03">
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          One Tiny Hole, <span style={{ color: EMERALD }}>Two Brilliant Jobs</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 36, width: "100%", maxWidth: 1540, alignItems: "stretch" }}>
        {/* Card 1: Fail-Safe Backup Holds Cabin Tight */}
        <div
          style={{
            flex: 1.1,
            padding: "34px 38px",
            borderRadius: 28,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            opacity: Math.max(0.3, bCrack.val),
            transform: `translateY(${interpolate(bCrack.val, [0, 1], [28, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-block",
                padding: "7px 16px",
                borderRadius: 10,
                backgroundColor: "#ECFDF5",
                border: `3px solid ${EMERALD}`,
                color: EMERALD,
                fontSize: 19,
                fontWeight: 900,
              }}
            >
              JOB #1 • FAIL-SAFE BACKUP
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 14, lineHeight: 1.15 }}>
              Outer Cracks → Middle Steps In Fresh
            </div>
            <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 10, lineHeight: 1.38 }}>
              Because the middle pane spent zero flights flexing under pressure, it’s ready at 100% strength if the outer pane fails.
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              padding: "20px 24px",
              borderRadius: 20,
              backgroundColor: "#F8FAFC",
              border: `3.5px solid ${INK}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            {/* Cracked outer pane icon */}
            <div style={{ textAlign: "center" }}>
              <svg width="78" height="106" viewBox="0 0 78 106" fill="none">
                <rect x="8" y="6" width="62" height="94" rx="12" fill="#FEE2E2" stroke={CORAL} strokeWidth="5" />
                <polyline
                  points="40,12 28,36 48,54 30,78 44,96"
                  fill="none"
                  stroke={CORAL}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="140"
                  strokeDashoffset={140 * (1 - crackDraw)}
                />
              </svg>
              <div style={{ fontSize: 17, fontWeight: 900, color: CORAL, marginTop: 4 }}>OUTER CRACKS</div>
            </div>

            <div style={{ fontSize: 42, fontWeight: 900, color: INK }}>→</div>

            {/* Fresh green middle pane icon */}
            <div style={{ textAlign: "center" }}>
              <svg width="78" height="106" viewBox="0 0 78 106" fill="none">
                <rect x="8" y="6" width="62" height="94" rx="12" fill="#D1FAE5" stroke={EMERALD} strokeWidth="5" />
                <path
                  d="M 24 54 L 35 66 L 56 40"
                  fill="none"
                  stroke={EMERALD}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={{ fontSize: 17, fontWeight: 900, color: EMERALD, marginTop: 4 }}>BACKUP HOLDS ✓</div>
            </div>
          </div>
        </div>

        {/* Card 2: Bonus Anti-Fogging */}
        <div
          style={{
            flex: 0.9,
            padding: "34px 38px",
            borderRadius: 28,
            backgroundColor: AMBER_SOFT,
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            opacity: bFog.val,
            transform: `translateY(${interpolate(bFog.val, [0, 1], [32, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-block",
                padding: "7px 16px",
                borderRadius: 10,
                backgroundColor: MUSTARD,
                border: `3px solid ${INK}`,
                color: INK,
                fontSize: 19,
                fontWeight: 900,
              }}
            >
              JOB #2 • BONUS
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 14, lineHeight: 1.15 }}>
              Stops Fog & Frost Between Panes
            </div>
            <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 10, lineHeight: 1.38 }}>
              Vents trapped moisture so your window-seat cloud photos stay crystal clear.
            </div>
          </div>

          <div
            style={{
              marginTop: 24,
              padding: "18px 24px",
              borderRadius: 20,
              backgroundColor: SKY,
              border: `4px solid ${INK}`,
              position: "relative",
              overflow: "hidden",
              textAlign: "center",
              color: "#FFFFFF",
            }}
          >
            {/* Evaporating frost overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#FFFFFF",
                opacity: mistFade,
              }}
            />
            <div style={{ position: "relative", zIndex: 2, fontSize: 28, fontWeight: 900 }}>
              ✨ CRYSTAL CLEAR VIEW
            </div>
            <div
              style={{
                position: "relative",
                zIndex: 2,
                fontSize: 18,
                fontWeight: 700,
                opacity: 0.9,
                marginTop: 4,
              }}
            >
              Follow Curious Mechanics for more 20s explainers
            </div>
          </div>
        </div>
      </div>
    </CabinStage>
  );
};
