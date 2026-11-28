import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";
import { THEMES } from "../../themes";
import {
  CharacterMood,
  EditorialCharacter,
} from "../assets/EditorialCharacters";
import { EditorialStamp } from "../assets/EditorialProps";

// ---------------------------------------------------------------------------
// Shared MARGINAL. Palette & Typography Constants
// ---------------------------------------------------------------------------

const MARGINAL_THEME = THEMES.marginal;

const PALETTE = {
  paper: "#F7F3EA",
  paperCard: "#FAF6EE",
  paperWarm: "#ECE6D8",
  paperEdge: "#D6CEBC",
  ink: "#141414",
  inkMuted: "#52525B",
  inkFaint: "rgba(20, 20, 20, 0.14)",
  grid: "rgba(20, 20, 20, 0.048)",
  forest: "#0F3D2E",
  forestDeep: "#09281E",
  forestLight: "#1E5B45",
  forestSoft: "#E6F0EC",
  brass: "#D97706",
  brassLight: "#F5C451",
  brassDeep: "#9A5204",
  brassSoft: "#FEF3C7",
  oxblood: "#B91C1C",
  oxbloodDeep: "#881313",
  oxbloodSoft: "#FEE2E2",
  white: "#FFFFFF",
} as const;

const FONT_SERIF = MARGINAL_THEME.fontDisplay;
const FONT_SANS = MARGINAL_THEME.fontBody;
const FONT_MONO = MARGINAL_THEME.fontMono;

// ---------------------------------------------------------------------------
// Shared Types & Math / Word-Sync Helpers
// ---------------------------------------------------------------------------

export interface SimulatorSceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function formatGBP(amount: number): string {
  return `£${Math.round(amount).toLocaleString("en-GB")}`;
}

function formatK(amount: number): string {
  return `£${Math.round(amount / 1000)}k`;
}

/**
 * Finds the frame corresponding to the first matching narration keyword,
 * optionally constrained to occur after `minFrame`, falling back cleanly
 * to a proportional frame of `durationFrames`.
 */
function findWordTriggerFrame(
  wordTimings: WordTiming[] | undefined,
  keywords: string[],
  fallbackFraction: number,
  durationFrames: number,
  fps: number,
  minFrame = 0
): number {
  const fallback = Math.max(
    minFrame,
    Math.min(durationFrames - 12, Math.floor(fallbackFraction * durationFrames))
  );

  if (!wordTimings || wordTimings.length === 0) {
    return fallback;
  }

  const normalizedTargets = keywords
    .map((k) => k.toLowerCase().replace(/[^a-z0-9]/g, ""))
    .filter(Boolean);

  for (const w of wordTimings) {
    const startFrame = Math.max(0, Math.floor(w.startSec * fps));
    if (startFrame < minFrame) continue;
    const cleaned = w.text.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!cleaned) continue;
    const matched = normalizedTargets.some(
      (target) =>
        cleaned === target ||
        (target.length >= 3 && cleaned.includes(target)) ||
        (cleaned.length >= 4 && target.includes(cleaned))
    );
    if (matched) {
      return Math.min(durationFrames - 12, startFrame);
    }
  }

  return fallback;
}

function delayedSpring(
  frame: number,
  fps: number,
  startFrame: number,
  config: {
    damping?: number;
    stiffness?: number;
    mass?: number;
    overshootClamping?: boolean;
  } = { damping: 15, stiffness: 120 }
): number {
  const local = frame - startFrame;
  if (local <= 0) return 0;
  return spring({ frame: local, fps, config });
}

function quadBezier(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  t: number
): { x: number; y: number } {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

/**
 * Generates an exact interlocking mechanical gear SVG path with crisp trapezoidal teeth.
 */
function createGearPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  teeth: number
): string {
  const step = (Math.PI * 2) / teeth;
  const parts: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.14;
    const a2 = a0 + step * 0.25;
    const a3 = a0 + step * 0.57;
    const a4 = a0 + step * 0.68;

    const pts: Array<[number, number]> = [
      [cx + innerR * Math.cos(a0), cy + innerR * Math.sin(a0)],
      [cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1)],
      [cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2)],
      [cx + outerR * Math.cos(a3), cy + outerR * Math.sin(a3)],
      [cx + innerR * Math.cos(a4), cy + innerR * Math.sin(a4)],
    ];

    for (let j = 0; j < pts.length; j++) {
      const [px, py] = pts[j];
      const cmd = i === 0 && j === 0 ? "M" : "L";
      parts.push(`${cmd} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
  }

  parts.push("Z");
  return parts.join(" ");
}

/**
 * Converts a dial angle (0 deg = 12 o'clock, negative = left, positive = right)
 * into SVG coordinates around (cx, cy).
 */
function polarDialPoint(
  cx: number,
  cy: number,
  radius: number,
  dialDeg: number
): { x: number; y: number } {
  const rad = ((dialDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function createDialArcPath(
  cx: number,
  cy: number,
  radius: number,
  startDialDeg: number,
  endDialDeg: number
): string {
  const start = polarDialPoint(cx, cy, radius, startDialDeg);
  const end = polarDialPoint(cx, cy, radius, endDialDeg);
  const delta = endDialDeg - startDialDeg;
  const largeArc = Math.abs(delta) > 180 ? 1 : 0;
  const sweep = delta >= 0 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

// ---------------------------------------------------------------------------
// Shared MARGINAL. Archival Paper Backdrop & Masthead Chrome
// ---------------------------------------------------------------------------

const MarginalSimulatorStage: React.FC<{
  chapterPill: string;
  children: React.ReactNode;
}> = ({ chapterPill, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const virtualW = 1920;
  const virtualH = 1080;
  const scale = Math.min(width / virtualW, height / virtualH);
  const offsetX = (width - virtualW * scale) / 2;
  const offsetY = (height - virtualH * scale) / 2;

  // Slow continuous ambient ledger grid drift (zero blur, fast CPU render)
  const gridShift = (frame * 0.18) % 56;
  const chromeOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.paper,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: offsetX,
          top: offsetY,
          width: virtualW,
          height: virtualH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          backgroundColor: PALETTE.paper,
          backgroundImage:
            "radial-gradient(ellipse at 18% 12%, rgba(217, 119, 6, 0.065) 0%, transparent 52%), radial-gradient(ellipse at 86% 88%, rgba(15, 61, 46, 0.065) 0%, transparent 55%)",
          fontFamily: FONT_SANS,
          color: PALETTE.ink,
          overflow: "hidden",
        }}
      >
        {/* Subtle fine editorial ledger grid */}
        <div
          style={{
            position: "absolute",
            inset: -56,
            backgroundImage: `
              linear-gradient(to right, ${PALETTE.grid} 1px, transparent 1px),
              linear-gradient(to bottom, ${PALETTE.grid} 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
            transform: `translate3d(${gridShift.toFixed(2)}px, ${(gridShift * 0.5).toFixed(2)}px, 0)`,
            pointerEvents: "none",
          }}
        />

        {/* Subtle lightweight archival paper stipple (no feTurbulence) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(20, 20, 20, 0.42) 0.7px, transparent 0.7px)",
            backgroundSize: "14px 14px",
            opacity: 0.045,
            pointerEvents: "none",
          }}
        />

        {/* Top Editorial Masthead: Chapter Pill + MARGINAL. Wordmark */}
        <div
          style={{
            position: "absolute",
            top: 30,
            left: 64,
            right: 64,
            height: 58,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px solid ${PALETTE.inkFaint}`,
            paddingBottom: 12,
            opacity: chromeOpacity,
            zIndex: 30,
          }}
        >
          {/* Left: Top Chapter Pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: PALETTE.paperCard,
              border: `1.8px solid ${PALETTE.ink}`,
              boxShadow: "2px 2px 0 rgba(20, 20, 20, 0.14)",
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: PALETTE.forest,
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: PALETTE.forest,
                display: "inline-block",
              }}
            />
            {chapterPill.replace(/^[•·\s]+/, "")}
          </div>

          {/* Right: MARGINAL. Wordmark */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: PALETTE.inkMuted,
              }}
            >
              ECONOMIC MECHANISM LAB
            </span>
            <span
              style={{
                color: PALETTE.inkFaint,
                fontWeight: 700,
              }}
            >
              |
            </span>
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: "0.08em",
                color: PALETTE.ink,
                lineHeight: 1,
              }}
            >
              MARGINAL<span style={{ color: PALETTE.brass }}>.</span>
            </span>
          </div>
        </div>

        {/* Scene Content */}
        {children}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Shared Editorial SVG Artwork: Forest-Green Broadsheet House
// ---------------------------------------------------------------------------

const EditorialHouseSvg: React.FC<{
  x: number;
  yBottom: number;
  scale?: number;
  windowGlow?: number;
  accentChimney?: boolean;
}> = ({ x, yBottom, scale = 1, windowGlow = 1, accentChimney = true }) => {
  // Base house dimensions: width 196 (-98..98), height 142 (y: -142..0)
  const glowFill = windowGlow > 0.5 ? "#FEF3C7" : "#F7F3EA";
  const glowInner = windowGlow > 0.5 ? "#F5C451" : "#E5DEC9";

  return (
    <g transform={`translate(${x.toFixed(2)} ${yBottom.toFixed(2)}) scale(${scale.toFixed(4)})`}>
      {/* Crisp foundation plinth shadow */}
      <rect
        x={-102}
        y={-8}
        width={204}
        height={10}
        rx={2}
        fill={PALETTE.ink}
        opacity={0.18}
      />

      {/* Brick/Terracotta Chimney */}
      <g>
        <rect
          x={44}
          y={-140}
          width={24}
          height={46}
          fill={accentChimney ? PALETTE.oxblood : PALETTE.forestDeep}
          stroke={PALETTE.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <rect
          x={40}
          y={-145}
          width={32}
          height={9}
          rx={2}
          fill={PALETTE.paperWarm}
          stroke={PALETTE.ink}
          strokeWidth={2.8}
        />
      </g>

      {/* Main House Body (Forest Green with architectural side depth) */}
      <rect
        x={-84}
        y={-86}
        width={168}
        height={84}
        fill={PALETTE.forest}
        stroke={PALETTE.ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      {/* Left shaded architectural bay */}
      <rect
        x={-84}
        y={-86}
        width={30}
        height={84}
        fill={PALETTE.forestDeep}
        opacity={0.58}
      />
      {/* Subtle cornice horizontal trim */}
      <line
        x1={-84}
        y1={-44}
        x2={84}
        y2={-44}
        stroke={PALETTE.paperWarm}
        strokeWidth={2}
        opacity={0.35}
      />

      {/* Crisp Pitched Gable Roof */}
      <polygon
        points="-98,-84 0,-142 98,-84"
        fill={PALETTE.forestDeep}
        stroke={PALETTE.ink}
        strokeWidth={3.4}
        strokeLinejoin="round"
      />
      {/* Inner gable cream pediment inset */}
      <polygon
        points="-76,-88 0,-130 76,-88"
        fill={PALETTE.forestLight}
        stroke={PALETTE.ink}
        strokeWidth={2}
        strokeLinejoin="round"
        opacity={0.75}
      />
      {/* Brass attic oculus window */}
      <circle
        cx={0}
        cy={-105}
        r={11}
        fill={glowFill}
        stroke={PALETTE.ink}
        strokeWidth={2.5}
      />
      <line x1={-11} y1={-105} x2={11} y2={-105} stroke={PALETTE.ink} strokeWidth={1.6} />
      <line x1={0} y1={-116} x2={0} y2={-94} stroke={PALETTE.ink} strokeWidth={1.6} />

      {/* Left Sash Window */}
      <g>
        <rect
          x={-68}
          y={-68}
          width={36}
          height={40}
          rx={2}
          fill={glowFill}
          stroke={PALETTE.ink}
          strokeWidth={2.6}
        />
        <rect
          x={-64}
          y={-64}
          width={28}
          height={14}
          fill={glowInner}
          opacity={0.5}
        />
        <line x1={-50} y1={-68} x2={-50} y2={-28} stroke={PALETTE.ink} strokeWidth={2} />
        <line x1={-68} y1={-48} x2={-32} y2={-48} stroke={PALETTE.ink} strokeWidth={2} />
        {/* Window sill */}
        <rect
          x={-72}
          y={-28}
          width={44}
          height={5}
          fill={PALETTE.paperWarm}
          stroke={PALETTE.ink}
          strokeWidth={2}
        />
      </g>

      {/* Right Sash Window */}
      <g>
        <rect
          x={32}
          y={-68}
          width={36}
          height={40}
          rx={2}
          fill={glowFill}
          stroke={PALETTE.ink}
          strokeWidth={2.6}
        />
        <rect
          x={36}
          y={-64}
          width={28}
          height={14}
          fill={glowInner}
          opacity={0.5}
        />
        <line x1={50} y1={-68} x2={50} y2={-28} stroke={PALETTE.ink} strokeWidth={2} />
        <line x1={32} y1={-48} x2={68} y2={-48} stroke={PALETTE.ink} strokeWidth={2} />
        {/* Window sill */}
        <rect
          x={28}
          y={-28}
          width={44}
          height={5}
          fill={PALETTE.paperWarm}
          stroke={PALETTE.ink}
          strokeWidth={2}
        />
      </g>

      {/* Arched Front Door with Brass Fanlight & Knob */}
      <g>
        <path
          d="M -18 -2 L -18 -52 C -18 -64 18 -64 18 -52 L 18 -2 Z"
          fill={PALETTE.brass}
          stroke={PALETTE.ink}
          strokeWidth={2.8}
          strokeLinejoin="round"
        />
        <path
          d="M -14 -50 C -14 -59 14 -59 14 -50 Z"
          fill={PALETTE.paperCard}
          stroke={PALETTE.ink}
          strokeWidth={1.8}
        />
        <rect
          x={-11}
          y={-43}
          width={22}
          height={16}
          fill={PALETTE.brassDeep}
          opacity={0.45}
        />
        <circle cx={10} cy={-24} r={3.2} fill={PALETTE.brassLight} stroke={PALETTE.ink} strokeWidth={1.6} />
      </g>

      {/* Crisp Stone Foundation Step */}
      <rect
        x={-92}
        y={-6}
        width={184}
        height={8}
        rx={2}
        fill={PALETTE.paperWarm}
        stroke={PALETTE.ink}
        strokeWidth={2.8}
      />
    </g>
  );
};

// ---------------------------------------------------------------------------
// COMPONENT 1: RateLeverSimulator
// "Why Falling Interest Rates Triple House Prices on the Exact Same Monthly Budget"
// ---------------------------------------------------------------------------

export const RateLeverSimulator: React.FC<SimulatorSceneProps> = ({
  data,
  durationFrames,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const totalFrames = Math.max(90, durationFrames ?? durationInFrames ?? 360);

  // Word-synced 3-stage choreography with proportional fallbacks (10%, 42%, 72%)
  const minGap = Math.max(24, Math.floor(totalFrames * 0.16));
  const stage1Frame = findWordTriggerFrame(
    wordTimings,
    ["thirteen", "13", "1990", "nineteen", "ninety"],
    0.1,
    totalFrames,
    fps,
    0
  );
  const stage2Frame = findWordTriggerFrame(
    wordTimings,
    ["six", "6", "2005", "five"],
    0.42,
    totalFrames,
    fps,
    Math.min(totalFrames - 36, stage1Frame + minGap)
  );
  const stage3Frame = findWordTriggerFrame(
    wordTimings,
    ["two", "2", "2021", "twentyone"],
    0.72,
    totalFrames,
    fps,
    Math.min(totalFrames - 24, stage2Frame + minGap)
  );
  const stampFrame = findWordTriggerFrame(
    wordTimings,
    ["sellers", "seller", "capture", "tripled", "triple", "pocket"],
    0.82,
    totalFrames,
    fps,
    Math.min(totalFrames - 18, stage3Frame + Math.max(16, Math.floor(totalFrames * 0.08)))
  );

  // Entrance & Stage Springs
  const introSpring = delayedSpring(frame, fps, 0, {
    damping: 16,
    stiffness: 110,
    mass: 0.9,
  });
  const stage1Spring = delayedSpring(frame, fps, Math.max(4, stage1Frame - 6), {
    damping: 15,
    stiffness: 95,
    mass: 1.0,
  });
  const t12 = delayedSpring(frame, fps, stage2Frame, {
    damping: 14,
    stiffness: 56,
    mass: 1.05,
  });
  const t23 = delayedSpring(frame, fps, stage3Frame, {
    damping: 13,
    stiffness: 52,
    mass: 1.1,
  });

  // Subtle continuous mechanical vitality so every frame feels alive
  const needleMicroTremor = Math.sin(frame * 0.28) * 0.055;
  const ambientPulse = 0.5 + 0.5 * Math.sin(frame * 0.14);

  // Continuous economic variables driven smoothly by stage springs
  // Pre-stage1 calibration sweeps from 14.0% down to 13.0% so gears turn immediately!
  const calibratedStartRate = 14 - 1.0 * stage1Spring;
  const rawRate = calibratedStartRate - 7.0 * t12 - 4.0 * t23;
  const displayRate = Math.max(0, Math.min(14, rawRate));
  const needleRate = Math.max(0, Math.min(14, rawRate + needleMicroTremor));

  const borrowingPower =
    133000 + (233000 - 133000) * t12 + (354000 - 233000) * t23;
  const multiplier = borrowingPower / 133000;
  const depositRequired =
    20000 + (35000 - 20000) * t12 + (53000 - 35000) * t23;

  // Active stage index (1, 2, 3)
  const activeStage = frame >= stage3Frame ? 3 : frame >= stage2Frame ? 2 : 1;
  const activeYear = activeStage === 3 ? "2021" : activeStage === 2 ? "2005" : "1990";
  const stageBadgeColor =
    activeStage === 3
      ? PALETTE.oxblood
      : activeStage === 2
        ? PALETTE.brass
        : PALETTE.forest;

  // Dial Geometry (viewBox 0 0 680 390)
  // 14% -> -110 deg (left), 7% -> 0 deg (top), 0% -> +110 deg (right)
  const dialCx = 382;
  const dialCy = 216;
  const dialR = 166;
  const rateToDialDeg = (r: number) => -110 + ((14 - r) / 14) * 220;
  const needleDeg = rateToDialDeg(needleRate);

  // Interlocking Brass Gears driven directly by dial angle
  // Gear 1 (16 teeth, pitch R = 80) at (154, 272)
  // Gear 2 (10 teeth, pitch R = 50) at exact center distance 130px along -122 deg
  const g1Cx = 158;
  const g1Cy = 270;
  const gearCenterDist = 130;
  const g2AngleRad = (-122 * Math.PI) / 180;
  const g2Cx = g1Cx + gearCenterDist * Math.cos(g2AngleRad);
  const g2Cy = g1Cy + gearCenterDist * Math.sin(g2AngleRad);

  // Gear rotation proportional to dial sweep + tiny subtle escapement creep
  const gearSweepDeg = (14 - needleRate) * 27;
  const gear1Rot = gearSweepDeg;
  const gear2Rot = -gearSweepDeg * (16 / 10) + 19;
  const gear1Path = createGearPath(0, 0, 88, 72, 16);
  const gear2Path = createGearPath(0, 0, 58, 42, 10);

  // Small right-side brass escapement gear (12 teeth)
  const g3Cx = 594;
  const g3Cy = 286;
  const gear3Rot = gearSweepDeg * 1.45;
  const gear3Path = createGearPath(0, 0, 44, 34, 12);

  // Right Panel Ruler & Coin Stack Geometry (viewBox 0 0 860 440)
  // £0 -> y = 416, £400k -> y = 172 (244px span -> 61px per £100k)
  const rulerBottomY = 416;
  const rulerTopY = 172;
  const rulerSpan = rulerBottomY - rulerTopY;
  const yForPounds = (val: number) =>
    rulerBottomY - (Math.max(0, Math.min(410000, val)) / 400000) * rulerSpan;

  const stackTopY = yForPounds(borrowingPower);
  const stackHeight = Math.max(18, rulerBottomY - stackTopY);

  // Coins in stack: 22 discrete milled brass coins filling up to stackHeight
  const maxCoins = 22;
  const coinStepY = 10.2;
  const visibleCoinFloat = stackHeight / coinStepY;
  const coinStackCx = 468;

  // House scales smoothly from 0.84 -> 1.00 -> 1.16 as borrowing power climbs
  const houseScale = 0.84 + 0.16 * t12 + 0.16 * t23;
  // Subtle micro-bounce when hitting Stage 2 or Stage 3
  const stage2Pop =
    frame >= stage2Frame
      ? Math.sin(Math.min(1, (frame - stage2Frame) / 18) * Math.PI) * 0.035
      : 0;
  const stage3Pop =
    frame >= stage3Frame
      ? Math.sin(Math.min(1, (frame - stage3Frame) / 20) * Math.PI) * 0.045
      : 0;
  const finalHouseScale = houseScale + stage2Pop + stage3Pop;

  // Deposit bar progress (max reference £60k)
  const depositBarPct = clamp01(depositRequired / 60000) * 100;

  // Multiplier badge pop at Stage 3
  const multPop = delayedSpring(frame, fps, stage3Frame + 8, {
    damping: 10,
    stiffness: 180,
  });

  const headline =
    typeof data?.title === "string"
      ? data.title
      : "Why Falling Interest Rates Triple House Prices";

  const dialMajorTicks = [14, 10, 6, 2, 0];
  const milestoneRates = [
    { rate: 13, year: "1990", reached: frame >= stage1Frame },
    { rate: 6, year: "2005", reached: frame >= stage2Frame },
    { rate: 2, year: "2021", reached: frame >= stage3Frame },
  ];

  // Active sweep arc from 13% down to current needle rate
  const sweepEndDeg = Math.max(rateToDialDeg(13), needleDeg);

  // Subtle camera/card settle
  const panelLeftY = interpolate(introSpring, [0, 1], [28, 0]);
  const panelRightY = interpolate(introSpring, [0, 1], [38, 0]);

  // Stamp impact shake (3 frames of crisp physical punch when stamp lands)
  const stampLocal = frame - stampFrame;
  const impactShakeY =
    stampLocal >= 0 && stampLocal < 8
      ? Math.sin(stampLocal * 2.1) * (1 - stampLocal / 8) * 5
      : 0;

  return (
    <MarginalSimulatorStage chapterPill="• MECHANISM 01 · RATE LEVER">
      <div
        style={{
          position: "absolute",
          top: 98,
          left: 64,
          right: 64,
          bottom: 44,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          transform: `translateY(${impactShakeY.toFixed(2)}px)`,
        }}
      >
        {/* Top Editorial Headline Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            opacity: introSpring,
            transform: `translateY(${interpolate(introSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_SERIF,
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
                color: PALETTE.ink,
              }}
            >
              {headline}
            </h1>
            <div
              style={{
                marginTop: 5,
                fontFamily: FONT_SANS,
                fontSize: 19,
                fontWeight: 500,
                color: PALETTE.inkMuted,
              }}
            >
              Exact same{" "}
              <strong style={{ color: PALETTE.forest }}>£1,500/month</strong>{" "}
              repayment budget across a 25-year mortgage — radically different
              bidding power.
            </div>
          </div>

          {/* Era Chronology Step Indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: PALETTE.paperCard,
              border: `2px solid ${PALETTE.ink}`,
              borderRadius: 10,
              padding: "8px 14px",
              boxShadow: "3px 3px 0 rgba(20,20,20,0.12)",
            }}
          >
            {[
              { id: 1, year: "1990", rate: "13%" },
              { id: 2, year: "2005", rate: "6%" },
              { id: 3, year: "2021", rate: "2%" },
            ].map((st, idx) => {
              const isCurrent = activeStage === st.id;
              const isPast = activeStage > st.id;
              const pillBg = isCurrent
                ? st.id === 3
                  ? PALETTE.oxblood
                  : st.id === 2
                    ? PALETTE.brass
                    : PALETTE.forest
                : isPast
                  ? PALETTE.paperWarm
                  : "transparent";
              const pillColor = isCurrent ? PALETTE.paperCard : PALETTE.inkMuted;
              return (
                <React.Fragment key={st.year}>
                  <div
                    style={{
                      padding: "5px 12px",
                      borderRadius: 6,
                      backgroundColor: pillBg,
                      color: pillColor,
                      border: isCurrent
                        ? `1.5px solid ${PALETTE.ink}`
                        : "1.5px solid transparent",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {st.year} · {st.rate}
                  </div>
                  {idx < 2 && (
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 800,
                        color: PALETTE.inkMuted,
                      }}
                    >
                      →
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Two-Column Broadcast Simulator Deck */}
        <div
          style={{
            flex: 1,
            display: "flex",
            gap: 28,
            minHeight: 0,
          }}
        >
          {/* =============================================================== */}
          {/* LEFT PANEL: Mechanical Interest Rate Gauge & Meshing Brass Gears */}
          {/* =============================================================== */}
          <div
            style={{
              width: 790,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: PALETTE.paperCard,
              border: `2.8px solid ${PALETTE.ink}`,
              borderRadius: 12,
              padding: "22px 26px 24px",
              boxShadow: "7px 7px 0 rgba(20, 20, 20, 0.13)",
              opacity: introSpring,
              transform: `translateY(${panelLeftY.toFixed(2)}px)`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Panel Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1.5px solid ${PALETTE.inkFaint}`,
                paddingBottom: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    backgroundColor: stageBadgeColor,
                    border: `1.5px solid ${PALETTE.ink}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: PALETTE.ink,
                  }}
                >
                  INTEREST RATE LEVER
                </span>
              </div>

              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 800,
                  padding: "4px 12px",
                  borderRadius: 6,
                  backgroundColor:
                    activeStage === 3
                      ? PALETTE.oxbloodSoft
                      : activeStage === 2
                        ? PALETTE.brassSoft
                        : PALETTE.forestSoft,
                  color: stageBadgeColor,
                  border: `1.5px solid ${stageBadgeColor}`,
                }}
              >
                ERA: {activeYear} ·{" "}
                {activeStage === 3
                  ? "ULTRA-LOW RATES"
                  : activeStage === 2
                    ? "FALLING RATES"
                    : "HIGH-RATE NORM"}
              </div>
            </div>

            {/* Mechanical Gauge + Meshing Brass Gears SVG */}
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 680 390"
                style={{ overflow: "visible", maxHeight: 410 }}
              >
                {/* Mechanical chassis mounting plate behind gears */}
                <rect
                  x={56}
                  y={104}
                  width={220}
                  height={232}
                  rx={16}
                  fill={PALETTE.paperWarm}
                  stroke={PALETTE.ink}
                  strokeWidth={2.2}
                  strokeDasharray="6 4"
                  opacity={0.7}
                />

                {/* Right-side auxiliary brass escapement gear */}
                <g transform={`translate(${g3Cx} ${g3Cy}) rotate(${gear3Rot.toFixed(2)})`}>
                  <path
                    d={gear3Path}
                    fill={PALETTE.brassDeep}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={22}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={8}
                    fill={PALETTE.paperCard}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                </g>

                {/* Interlocking Brass Gear 2 (Smaller Pinion - 10 Teeth) */}
                <g
                  transform={`translate(${g2Cx.toFixed(2)} ${g2Cy.toFixed(2)}) rotate(${gear2Rot.toFixed(2)})`}
                >
                  <path
                    d={gear2Path}
                    fill={PALETTE.brassDeep}
                    stroke={PALETTE.ink}
                    strokeWidth={2.8}
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={32}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  {/* Spoke cutouts */}
                  {[0, 90, 180, 270].map((deg) => (
                    <circle
                      key={deg}
                      cx={18 * Math.cos((deg * Math.PI) / 180)}
                      cy={18 * Math.sin((deg * Math.PI) / 180)}
                      r={6.5}
                      fill={PALETTE.paperCard}
                      stroke={PALETTE.ink}
                      strokeWidth={1.8}
                    />
                  ))}
                  <circle
                    cx={0}
                    cy={0}
                    r={10}
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                  />
                  <circle cx={0} cy={0} r={3.5} fill={PALETTE.ink} />
                </g>

                {/* Interlocking Brass Gear 1 (Main Drive Gear - 16 Teeth) */}
                <g
                  transform={`translate(${g1Cx} ${g1Cy}) rotate(${gear1Rot.toFixed(2)})`}
                >
                  <path
                    d={gear1Path}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={3}
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={58}
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={48}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  {/* 6 machined spokes */}
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <circle
                      key={deg}
                      cx={31 * Math.cos((deg * Math.PI) / 180)}
                      cy={31 * Math.sin((deg * Math.PI) / 180)}
                      r={9.5}
                      fill={PALETTE.paperWarm}
                      stroke={PALETTE.ink}
                      strokeWidth={2}
                    />
                  ))}
                  <circle
                    cx={0}
                    cy={0}
                    r={15}
                    fill={PALETTE.paperCard}
                    stroke={PALETTE.ink}
                    strokeWidth={2.6}
                  />
                  <circle cx={0} cy={0} r={5} fill={PALETTE.ink} />
                </g>

                {/* Brass linkage bar connecting Gear 1 hub to Dial center */}
                <line
                  x1={g1Cx}
                  y1={g1Cy}
                  x2={dialCx}
                  y2={dialCy}
                  stroke={PALETTE.ink}
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={0.14}
                />

                {/* ========================================================= */}
                {/* GIANT CIRCULAR BRASS-AND-CREAM ANALOG SPEEDOMETER DIAL    */}
                {/* ========================================================= */}
                {/* Solid offset shadow */}
                <circle
                  cx={dialCx + 7}
                  cy={dialCy + 8}
                  r={dialR + 18}
                  fill="rgba(20, 20, 20, 0.14)"
                />

                {/* Outer Burnished Brass Bezel */}
                <circle
                  cx={dialCx}
                  cy={dialCy}
                  r={dialR + 18}
                  fill={PALETTE.brass}
                  stroke={PALETTE.ink}
                  strokeWidth={3.8}
                />
                {/* Bezel specular rim highlight arc */}
                <path
                  d={createDialArcPath(dialCx, dialCy, dialR + 11, -135, 45)}
                  fill="none"
                  stroke={PALETTE.brassLight}
                  strokeWidth={5}
                  strokeLinecap="round"
                  opacity={0.78}
                />
                {/* Bezel rivet screws */}
                {[-135, -45, 45, 135].map((deg) => {
                  const pt = polarDialPoint(dialCx, dialCy, dialR + 9, deg);
                  return (
                    <g key={deg}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={4.2}
                        fill={PALETTE.paperWarm}
                        stroke={PALETTE.ink}
                        strokeWidth={1.6}
                      />
                    </g>
                  );
                })}

                {/* Cream Archival Dial Face */}
                <circle
                  cx={dialCx}
                  cy={dialCy}
                  r={dialR}
                  fill={PALETTE.paperCard}
                  stroke={PALETTE.ink}
                  strokeWidth={3}
                />
                {/* Inner decorative fine hairline ring */}
                <circle
                  cx={dialCx}
                  cy={dialCy}
                  r={dialR - 14}
                  fill="none"
                  stroke={PALETTE.inkFaint}
                  strokeWidth={1.4}
                />

                {/* Color-coded Speedometer Rate Zone Arcs */}
                {/* High-rate zone: 14% -> 9% (Forest Green) */}
                <path
                  d={createDialArcPath(
                    dialCx,
                    dialCy,
                    dialR - 26,
                    rateToDialDeg(14),
                    rateToDialDeg(9)
                  )}
                  fill="none"
                  stroke={PALETTE.forest}
                  strokeWidth={16}
                  opacity={0.22}
                />
                {/* Mid-rate zone: 9% -> 4% (Brass Gold) */}
                <path
                  d={createDialArcPath(
                    dialCx,
                    dialCy,
                    dialR - 26,
                    rateToDialDeg(9),
                    rateToDialDeg(4)
                  )}
                  fill="none"
                  stroke={PALETTE.brass}
                  strokeWidth={16}
                  opacity={0.28}
                />
                {/* Ultra-cheap money zone: 4% -> 0% (Oxblood Red) */}
                <path
                  d={createDialArcPath(
                    dialCx,
                    dialCy,
                    dialR - 26,
                    rateToDialDeg(4),
                    rateToDialDeg(0)
                  )}
                  fill="none"
                  stroke={PALETTE.oxblood}
                  strokeWidth={16}
                  opacity={0.32}
                />

                {/* Active Swept Rate-Drop Trail Arc (13% -> current needle) */}
                {sweepEndDeg > rateToDialDeg(13) + 1 && (
                  <path
                    d={createDialArcPath(
                      dialCx,
                      dialCy,
                      dialR - 26,
                      rateToDialDeg(13),
                      sweepEndDeg
                    )}
                    fill="none"
                    stroke={
                      activeStage === 3
                        ? PALETTE.oxblood
                        : PALETTE.brass
                    }
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                )}

                {/* All 15 Tick Marks (0%..14%) + Labeled Major Ticks (14%, 10%, 6%, 2%, 0%) */}
                {Array.from({ length: 15 }, (_, idx) => {
                  const rateVal = 14 - idx;
                  const deg = rateToDialDeg(rateVal);
                  const isMajor = dialMajorTicks.includes(rateVal);
                  const outer = polarDialPoint(dialCx, dialCy, dialR - 14, deg);
                  const inner = polarDialPoint(
                    dialCx,
                    dialCy,
                    isMajor ? dialR - 38 : dialR - 28,
                    deg
                  );
                  const labelPt = polarDialPoint(dialCx, dialCy, dialR - 58, deg);

                  return (
                    <g key={rateVal}>
                      <line
                        x1={inner.x}
                        y1={inner.y}
                        x2={outer.x}
                        y2={outer.y}
                        stroke={PALETTE.ink}
                        strokeWidth={isMajor ? 3.2 : 1.8}
                        strokeLinecap="round"
                      />
                      {isMajor && (
                        <text
                          x={labelPt.x}
                          y={labelPt.y + 6}
                          textAnchor="middle"
                          fontFamily={FONT_MONO}
                          fontSize={18}
                          fontWeight={800}
                          fill={
                            rateVal <= 2
                              ? PALETTE.oxblood
                              : rateVal === 6
                                ? PALETTE.brassDeep
                                : PALETTE.ink
                          }
                        >
                          {rateVal}%
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Milestone Pins (13% '90, 6% '05, 2% '21) */}
                {milestoneRates.map((ms) => {
                  const deg = rateToDialDeg(ms.rate);
                  const pinPt = polarDialPoint(dialCx, dialCy, dialR - 26, deg);
                  return (
                    <circle
                      key={ms.year}
                      cx={pinPt.x}
                      cy={pinPt.y}
                      r={ms.reached ? 6.5 : 4}
                      fill={
                        ms.reached
                          ? ms.rate === 2
                            ? PALETTE.oxblood
                            : ms.rate === 6
                              ? PALETTE.brass
                              : PALETTE.forest
                          : PALETTE.paperCard
                      }
                      stroke={PALETTE.ink}
                      strokeWidth={2}
                    />
                  );
                })}

                {/* Mechanical Odometer Window in Lower Dial Face */}
                <g>
                  <rect
                    x={dialCx - 74}
                    y={dialCy + 56}
                    width={148}
                    height={56}
                    rx={8}
                    fill={PALETTE.ink}
                    stroke={PALETTE.brass}
                    strokeWidth={2.6}
                  />
                  <text
                    x={dialCx}
                    y={dialCy + 93}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={31}
                    fontWeight={800}
                    fill={
                      activeStage === 3
                        ? "#FCA5A5"
                        : activeStage === 2
                          ? PALETTE.brassLight
                          : PALETTE.paperCard
                    }
                  >
                    {displayRate.toFixed(1)}%
                  </text>
                  <text
                    x={dialCx}
                    y={dialCy + 129}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={12}
                    fontWeight={800}
                    letterSpacing="0.14em"
                    fill={PALETTE.inkMuted}
                  >
                    MORTGAGE RATE
                  </text>
                </g>

                {/* Oxblood Mechanical Dial Needle */}
                <g
                  transform={`translate(${dialCx} ${dialCy}) rotate(${needleDeg.toFixed(2)})`}
                >
                  {/* Needle drop shadow */}
                  <polygon
                    points="-6,28 6,28 2.5,-132 -2.5,-132"
                    fill="rgba(20, 20, 20, 0.2)"
                    transform="translate(4 4)"
                  />
                  {/* Tapered Oxblood Needle Blade */}
                  <polygon
                    points="-7.5,26 7.5,26 2.8,-132 0,-142 -2.8,-132"
                    fill={PALETTE.oxblood}
                    stroke={PALETTE.ink}
                    strokeWidth={2.6}
                    strokeLinejoin="round"
                  />
                  {/* Brass counterweight tail cap */}
                  <circle
                    cx={0}
                    cy={22}
                    r={6.5}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  {/* Central machined brass hub */}
                  <circle
                    cx={0}
                    cy={0}
                    r={18}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={3}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={8}
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                </g>
              </svg>
            </div>

            {/* Below Dial: Rock-Steady Locked Monthly Budget Badge */}
            <div
              style={{
                backgroundColor: PALETTE.forest,
                color: PALETTE.paperCard,
                border: `2.6px solid ${PALETTE.ink}`,
                borderRadius: 10,
                padding: "16px 20px",
                boxShadow: "4px 4px 0 rgba(20, 20, 20, 0.16)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {/* Crisp Brass Padlock SVG */}
                  <svg width={26} height={28} viewBox="0 0 26 28">
                    <path
                      d="M 7 12 V 8 C 7 4.2 19 4.2 19 8 V 12"
                      fill="none"
                      stroke={PALETTE.brassLight}
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    <rect
                      x={3}
                      y={12}
                      width={20}
                      height={14}
                      rx={3}
                      fill={PALETTE.brass}
                      stroke={PALETTE.ink}
                      strokeWidth={2}
                    />
                    <circle cx={13} cy={19} r={2.4} fill={PALETTE.ink} />
                  </svg>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 19,
                      fontWeight: 800,
                      letterSpacing: "0.05em",
                    }}
                  >
                    FIXED MONTHLY BUDGET: £1,500 / mo
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 800,
                    padding: "4px 10px",
                    borderRadius: 999,
                    backgroundColor: "rgba(245, 196, 81, 0.2)",
                    border: `1.5px solid ${PALETTE.brassLight}`,
                    color: PALETTE.brassLight,
                    letterSpacing: "0.08em",
                  }}
                >
                  LOCKED · NEVER MOVES
                </span>
              </div>

              {/* Immobile Balance Bar proving budget stays 100% constant */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    flex: 1,
                    height: 16,
                    backgroundColor: PALETTE.forestDeep,
                    border: `1.8px solid ${PALETTE.paperWarm}`,
                    borderRadius: 999,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Rock-steady exact 60% fixed marker bar */}
                  <div
                    style={{
                      width: "60%",
                      height: "100%",
                      backgroundColor: PALETTE.brassLight,
                      borderRight: `3px solid ${PALETTE.ink}`,
                    }}
                  />
                  {/* Fixed measurement ticks */}
                  {[20, 40, 60, 80].map((pct) => (
                    <div
                      key={pct}
                      style={{
                        position: "absolute",
                        left: `${pct}%`,
                        top: 0,
                        bottom: 0,
                        width: 1.5,
                        backgroundColor: "rgba(20,20,20,0.35)",
                      }}
                    />
                  ))}
                </div>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: PALETTE.paperWarm,
                    opacity: 0.78 + ambientPulse * 0.22,
                    minWidth: 96,
                    textAlign: "right",
                  }}
                >
                  Δ £0 / mo
                </span>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* RIGHT PANEL: Live Expanding House & Growing Coin Stack          */}
          {/* =============================================================== */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backgroundColor: PALETTE.paperCard,
              border: `2.8px solid ${PALETTE.ink}`,
              borderRadius: 12,
              padding: "22px 28px 22px",
              boxShadow: "7px 7px 0 rgba(20, 20, 20, 0.13)",
              opacity: introSpring,
              transform: `translateY(${panelRightY.toFixed(2)}px)`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top Monospace Borrowing-Power Odometer Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1.5px solid ${PALETTE.inkFaint}`,
                paddingBottom: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: PALETTE.inkMuted,
                  }}
                >
                  MAXIMUM MORTGAGE BORROWING POWER
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 54,
                    fontWeight: 900,
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                    color:
                      activeStage === 3
                        ? PALETTE.oxblood
                        : activeStage === 2
                          ? PALETTE.brassDeep
                          : PALETTE.forest,
                    marginTop: 2,
                  }}
                >
                  {formatGBP(borrowingPower)}
                </div>
              </div>

              {/* Dynamic Multiplier Callout Badge */}
              <div
                style={{
                  backgroundColor:
                    activeStage === 3
                      ? PALETTE.oxblood
                      : activeStage === 2
                        ? PALETTE.brass
                        : PALETTE.forest,
                  color: PALETTE.paperCard,
                  border: `2.5px solid ${PALETTE.ink}`,
                  borderRadius: 10,
                  padding: "12px 20px",
                  boxShadow: "4px 4px 0 rgba(20, 20, 20, 0.16)",
                  textAlign: "center",
                  transform: `scale(${(1 + multPop * 0.06).toFixed(3)})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 34,
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  {multiplier.toFixed(1)}×
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    marginTop: 4,
                    textTransform: "uppercase",
                  }}
                >
                  BORROWING POWER
                </div>
              </div>
            </div>

            {/* Center Stage SVG: Height Ruler + Growing Brass Coin Stack + Expanding House */}
            <div
              style={{
                flex: 1,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 0,
              }}
            >
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 860 440"
                style={{ overflow: "visible", maxHeight: 445 }}
              >
                {/* Ground Platform Line */}
                <line
                  x1={92}
                  y1={rulerBottomY}
                  x2={800}
                  y2={rulerBottomY}
                  stroke={PALETTE.ink}
                  strokeWidth={3}
                />

                {/* Vertical Architectural Height Ruler (£100k, £200k, £300k, £400k) */}
                <line
                  x1={112}
                  y1={rulerTopY - 12}
                  x2={112}
                  y2={rulerBottomY}
                  stroke={PALETTE.ink}
                  strokeWidth={2.6}
                />
                {[100000, 200000, 300000, 400000].map((val) => {
                  const ry = yForPounds(val);
                  const reached = borrowingPower >= val - 2000;
                  return (
                    <g key={val}>
                      {/* Full-width architectural reference hairline */}
                      <line
                        x1={112}
                        y1={ry}
                        x2={790}
                        y2={ry}
                        stroke={reached ? PALETTE.brassDeep : PALETTE.ink}
                        strokeWidth={reached ? 1.5 : 1}
                        strokeDasharray="6 6"
                        opacity={reached ? 0.45 : 0.2}
                      />
                      {/* Ruler notch */}
                      <line
                        x1={100}
                        y1={ry}
                        x2={118}
                        y2={ry}
                        stroke={PALETTE.ink}
                        strokeWidth={2.6}
                      />
                      {/* Ruler label */}
                      <text
                        x={90}
                        y={ry + 6}
                        textAnchor="end"
                        fontFamily={FONT_MONO}
                        fontSize={17}
                        fontWeight={800}
                        fill={reached ? PALETTE.ink : PALETTE.inkMuted}
                      >
                        {formatK(val)}
                      </text>
                    </g>
                  );
                })}

                {/* Live Ruler Tracking Pointer Line */}
                <g>
                  <line
                    x1={112}
                    y1={stackTopY}
                    x2={coinStackCx - 102}
                    y2={stackTopY}
                    stroke={PALETTE.oxblood}
                    strokeWidth={2.4}
                    strokeDasharray="5 4"
                  />
                  <polygon
                    points={`112,${stackTopY} 126,${stackTopY - 7} 126,${stackTopY + 7}`}
                    fill={PALETTE.oxblood}
                  />
                  <rect
                    x={136}
                    y={stackTopY - 17}
                    width={92}
                    height={32}
                    rx={6}
                    fill={PALETTE.oxblood}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  <text
                    x={182}
                    y={stackTopY + 5}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={17}
                    fontWeight={800}
                    fill={PALETTE.paperCard}
                  >
                    {formatK(borrowingPower)}
                  </text>
                </g>

                {/* Shadow oval beneath coin stack */}
                <ellipse
                  cx={coinStackCx}
                  cy={rulerBottomY + 2}
                  rx={106}
                  ry={11}
                  fill="rgba(20, 20, 20, 0.16)"
                />

                {/* LIVE-GROWING STACK OF BURNISHED BRASS COINS */}
                {Array.from({ length: maxCoins }, (_, idx) => {
                  const coinProgress = clamp01(visibleCoinFloat - idx);
                  if (coinProgress <= 0.01) return null;

                  const coinY = rulerBottomY - 6 - idx * coinStepY;
                  const coinScale = 0.85 + 0.15 * easeOutCubic(coinProgress);
                  const slightOffset = Math.sin(idx * 1.9) * 3.2;
                  const cx = coinStackCx + slightOffset;
                  const rx = 92 * coinScale;
                  const ry = 14 * coinScale;
                  const thickness = 10.5 * coinScale;

                  return (
                    <g key={idx} opacity={clamp01(coinProgress * 2.2)}>
                      {/* Coin milled side rim */}
                      <path
                        d={`M ${cx - rx} ${coinY - thickness} L ${cx - rx} ${coinY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${coinY} L ${cx + rx} ${coinY - thickness} Z`}
                        fill={idx % 2 === 0 ? PALETTE.brass : PALETTE.brassDeep}
                        stroke={PALETTE.ink}
                        strokeWidth={2.2}
                        strokeLinejoin="round"
                      />
                      {/* Milled vertical ridge marks */}
                      {[-58, -28, 0, 28, 58].map((dx) => (
                        <line
                          key={dx}
                          x1={cx + dx * coinScale}
                          y1={coinY - thickness + 4}
                          x2={cx + dx * coinScale}
                          y2={coinY + ry * 0.65}
                          stroke={PALETTE.ink}
                          strokeWidth={1.3}
                          opacity={0.35}
                        />
                      ))}
                      {/* Top burnished brass face */}
                      <ellipse
                        cx={cx}
                        cy={coinY - thickness}
                        rx={rx}
                        ry={ry}
                        fill={PALETTE.brassLight}
                        stroke={PALETTE.ink}
                        strokeWidth={2.2}
                      />
                      <ellipse
                        cx={cx}
                        cy={coinY - thickness}
                        rx={rx * 0.78}
                        ry={ry * 0.68}
                        fill="none"
                        stroke={PALETTE.brassDeep}
                        strokeWidth={1.3}
                        opacity={0.7}
                      />
                    </g>
                  );
                })}

                {/* CRISP EDITORIAL FOREST-GREEN HOUSE PERCHED ON THE COIN STACK */}
                <EditorialHouseSvg
                  x={coinStackCx}
                  yBottom={stackTopY - 8}
                  scale={finalHouseScale}
                  windowGlow={1}
                />

                {/* Right-side Architectural Elevation Dimension Bracket */}
                <g>
                  <line
                    x1={686}
                    y1={rulerBottomY}
                    x2={686}
                    y2={stackTopY}
                    stroke={PALETTE.forest}
                    strokeWidth={2.6}
                  />
                  <line
                    x1={674}
                    y1={rulerBottomY}
                    x2={698}
                    y2={rulerBottomY}
                    stroke={PALETTE.forest}
                    strokeWidth={2.6}
                  />
                  <line
                    x1={674}
                    y1={stackTopY}
                    x2={698}
                    y2={stackTopY}
                    stroke={PALETTE.forest}
                    strokeWidth={2.6}
                  />
                  <polygon
                    points={`686,${stackTopY} 679,${stackTopY + 13} 693,${stackTopY + 13}`}
                    fill={PALETTE.forest}
                  />
                  <rect
                    x={708}
                    y={(rulerBottomY + stackTopY) / 2 - 26}
                    width={126}
                    height={52}
                    rx={8}
                    fill={PALETTE.paperWarm}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  <text
                    x={771}
                    y={(rulerBottomY + stackTopY) / 2 - 4}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={20}
                    fontWeight={900}
                    fill={
                      activeStage === 3 ? PALETTE.oxblood : PALETTE.forest
                    }
                  >
                    +{Math.round(((borrowingPower - 133000) / 133000) * 100)}%
                  </text>
                  <text
                    x={771}
                    y={(rulerBottomY + stackTopY) / 2 + 16}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={11}
                    fontWeight={800}
                    fill={PALETTE.inkMuted}
                  >
                    VS 1990 LOAN
                  </text>
                </g>
              </svg>

              {/* FINAL STAMP SLAM: "SELLERS CAPTURE IT" around 82% of scene */}
              <div
                style={{
                  position: "absolute",
                  top: 22,
                  right: 16,
                  zIndex: 25,
                  pointerEvents: "none",
                }}
              >
                <EditorialStamp
                  text="SELLERS CAPTURE IT"
                  tone="danger"
                  angle={-9}
                  delayFrames={stampFrame}
                  theme={MARGINAL_THEME}
                  size="lg"
                />
              </div>
            </div>

            {/* Bottom Oxblood Deposit-Gap Callout Bar */}
            <div
              style={{
                backgroundColor: PALETTE.oxbloodSoft,
                border: `2.4px solid ${PALETTE.oxblood}`,
                borderRadius: 10,
                padding: "13px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                      padding: "3px 8px",
                      borderRadius: 4,
                      backgroundColor: PALETTE.oxblood,
                      color: PALETTE.paperCard,
                      letterSpacing: "0.08em",
                    }}
                  >
                    DEPOSIT GAP
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 17,
                      fontWeight: 800,
                      color: PALETTE.oxbloodDeep,
                    }}
                  >
                    15% Deposit Required: £20k → {formatK(depositRequired)}
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 900,
                    color: PALETTE.oxblood,
                  }}
                >
                  {formatGBP(depositRequired)}
                </span>
              </div>

              {/* Live Growing Oxblood Progress Bar */}
              <div
                style={{
                  position: "relative",
                  height: 16,
                  backgroundColor: "rgba(185, 28, 28, 0.14)",
                  border: `1.8px solid ${PALETTE.ink}`,
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${depositBarPct.toFixed(2)}%`,
                    height: "100%",
                    backgroundColor: PALETTE.oxblood,
                    borderRight: `2.5px solid ${PALETTE.ink}`,
                  }}
                />
                {/* Milestone markers at £20k (33%), £35k (58%), £53k (88%) */}
                {[
                  { label: "£20k", pct: 33.3 },
                  { label: "£35k", pct: 58.3 },
                  { label: "£53k", pct: 88.3 },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      position: "absolute",
                      left: `${m.pct}%`,
                      top: 0,
                      bottom: 0,
                      width: 2,
                      backgroundColor: "rgba(20, 20, 20, 0.35)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MarginalSimulatorStage>
  );
};

// ---------------------------------------------------------------------------
// COMPONENT 2: AuctionBiddingSimulator
// "How a £20,000 Buyer Subsidy Instantly Becomes a £20,000 Price Hike"
// ---------------------------------------------------------------------------

/** Animated Numbered Editorial Auction Paddle */
const AuctionPaddle: React.FC<{
  side: "left" | "right";
  paddleNum: string;
  bidLabel: string;
  raiseProgress: number; // 0 = lowered, 1 = raised high
  tone: "forest" | "brass" | "danger";
  popEnergy: number; // 0..1 burst when a fresh bid pops
}> = ({ side, paddleNum, bidLabel, raiseProgress, tone, popEnergy }) => {
  const accent =
    tone === "danger"
      ? PALETTE.oxblood
      : tone === "brass"
        ? PALETTE.brass
        : PALETTE.forest;
  const fillBg =
    tone === "danger"
      ? PALETTE.oxbloodSoft
      : tone === "brass"
        ? PALETTE.brassSoft
        : PALETTE.paperCard;

  const liftY = interpolate(raiseProgress, [0, 1], [68, -72]);
  const baseTilt = side === "left" ? -18 : 18;
  const raisedTilt = side === "left" ? 10 : -10;
  const tiltDeg = interpolate(raiseProgress, [0, 1], [baseTilt, raisedTilt]);
  const scale = 1 + popEnergy * 0.14;

  return (
    <div
      style={{
        position: "relative",
        width: 140,
        height: 190,
        transform: `translateY(${liftY.toFixed(2)}px) rotate(${tiltDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
        transformOrigin: "50% 92%",
        pointerEvents: "none",
      }}
    >
      <svg
        width={140}
        height={190}
        viewBox="0 0 140 190"
        style={{ overflow: "visible" }}
      >
        {/* Kinetic burst ticks around paddle head on fresh bid */}
        {popEnergy > 0.08 && (
          <g opacity={clamp01(popEnergy * 1.4)}>
            {[-52, -24, 0, 24, 52].map((deg) => {
              const r1 = 62;
              const r2 = 76 + popEnergy * 10;
              const p1 = polarDialPoint(70, 62, r1, deg);
              const p2 = polarDialPoint(70, 62, r2, deg);
              return (
                <line
                  key={deg}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={accent}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}

        {/* Wooden Handle */}
        <rect
          x={61}
          y={104}
          width={18}
          height={80}
          rx={7}
          fill={PALETTE.brassDeep}
          stroke={PALETTE.ink}
          strokeWidth={3}
        />
        <line
          x1={66}
          y1={112}
          x2={66}
          y2={176}
          stroke={PALETTE.brassLight}
          strokeWidth={2.5}
          opacity={0.45}
        />

        {/* Crisp Paddle Placard */}
        <ellipse
          cx={70}
          cy={62}
          rx={60}
          ry={50}
          fill={fillBg}
          stroke={PALETTE.ink}
          strokeWidth={3.8}
        />
        <ellipse
          cx={70}
          cy={62}
          rx={51}
          ry={41}
          fill="none"
          stroke={accent}
          strokeWidth={3}
        />

        {/* Paddle Number */}
        <text
          x={70}
          y={41}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={13}
          fontWeight={800}
          letterSpacing="0.1em"
          fill={PALETTE.inkMuted}
        >
          PADDLE #{paddleNum}
        </text>

        {/* Bold Bid Amount */}
        <text
          x={70}
          y={75}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize={29}
          fontWeight={900}
          fill={accent}
        >
          {bidLabel}
        </text>
      </svg>
    </div>
  );
};

/** Archival Treasury Grant Cheque Card (+£20,000 GRANT) */
const TreasuryGrantCheque: React.FC<{
  x: number;
  y: number;
  rotateDeg: number;
  scale: number;
  opacity: number;
  shimmerPhase: number;
}> = ({ x, y, rotateDeg, scale, opacity, shimmerPhase }) => {
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 248,
        height: 112,
        transform: `translate(-50%, -50%) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
        opacity,
        zIndex: 28,
        pointerEvents: "none",
      }}
    >
      {/* Golden radiant halo ring (pure layered border, zero blur) */}
      <div
        style={{
          position: "absolute",
          inset: -8,
          borderRadius: 12,
          border: `3px solid ${PALETTE.brassLight}`,
          backgroundColor: "rgba(245, 196, 81, 0.18)",
          opacity: 0.72 + 0.28 * Math.sin(shimmerPhase),
        }}
      />

      {/* Archival Treasury Cheque Surface */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundColor: "#FFFDF5",
          border: `2.8px solid ${PALETTE.ink}`,
          borderRadius: 8,
          padding: "10px 14px",
          boxShadow: "5px 6px 0 rgba(20, 20, 20, 0.18)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        {/* Subtle inner cheque filigree border */}
        <div
          style={{
            position: "absolute",
            inset: 4,
            border: `1.5px dashed ${PALETTE.brass}`,
            borderRadius: 5,
            pointerEvents: "none",
          }}
        />

        {/* Header Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: "0.08em",
              color: PALETTE.forest,
              textTransform: "uppercase",
            }}
          >
            HM TREASURY
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11,
              fontWeight: 800,
              padding: "2px 6px",
              borderRadius: 4,
              backgroundColor: PALETTE.brassSoft,
              color: PALETTE.brassDeep,
              border: `1px solid ${PALETTE.brass}`,
            }}
          >
            SUBSIDY
          </span>
        </div>

        {/* Center Grant Value */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 28,
              fontWeight: 900,
              color: PALETTE.brassDeep,
              letterSpacing: "-0.02em",
            }}
          >
            +£20,000
          </span>
          {/* Gold Treasury Wax Seal */}
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: PALETTE.brassLight,
              border: `2.2px solid ${PALETTE.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_SERIF,
              fontSize: 16,
              fontWeight: 900,
              color: PALETTE.ink,
            }}
          >
            £
          </div>
        </div>

        {/* Footer Micro-text */}
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: PALETTE.inkMuted,
            textTransform: "uppercase",
            position: "relative",
          }}
        >
          +£20,000 GRANT · PAY TO BUYER
        </div>
      </div>
    </div>
  );
};

export const AuctionBiddingSimulator: React.FC<SimulatorSceneProps> = ({
  data,
  durationFrames,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const totalFrames = Math.max(100, durationFrames ?? durationInFrames ?? 390);

  // Word-synced 4-beat live action with proportional fallbacks (8%, 34%, 60%, 80%)
  const minBeatGap = Math.max(20, Math.floor(totalFrames * 0.14));
  const beat1Frame = findWordTriggerFrame(
    wordTimings,
    ["normal", "auction", "three", "300", "start", "home"],
    0.08,
    totalFrames,
    fps,
    0
  );
  const beat2Frame = findWordTriggerFrame(
    wordTimings,
    ["grant", "subsidy", "twenty", "20000", "government", "cheque", "check"],
    0.34,
    totalFrames,
    fps,
    Math.min(totalFrames - 52, beat1Frame + minBeatGap)
  );
  const beat3Frame = findWordTriggerFrame(
    wordTimings,
    ["bid", "bidding", "310", "320", "335", "outbid", "war", "higher"],
    0.6,
    totalFrames,
    fps,
    Math.min(totalFrames - 34, beat2Frame + minBeatGap)
  );
  const beat4Frame = findWordTriggerFrame(
    wordTimings,
    ["seller", "pocket", "pockets", "profit", "windfall", "extra", "hike", "trap"],
    0.8,
    totalFrames,
    fps,
    Math.min(totalFrames - 20, beat3Frame + Math.max(18, Math.floor(totalFrames * 0.12)))
  );

  // Sub-beats inside Beat 3 Bidding War (£310k -> £320k -> £335k)
  const warSpan = Math.max(24, beat4Frame - beat3Frame);
  const bid310Frame = beat3Frame;
  const bid320Frame = beat3Frame + Math.floor(warSpan * 0.34);
  const bid335Frame = beat3Frame + Math.floor(warSpan * 0.68);
  const stampFrame = Math.min(totalFrames - 12, beat4Frame + 12);

  // Entrance springs
  const stageIn = delayedSpring(frame, fps, 0, { damping: 16, stiffness: 115 });
  const beat1Spring = delayedSpring(frame, fps, beat1Frame, {
    damping: 12,
    stiffness: 170,
  });

  // Beat 2: Curved-arc Treasury Grant Cheque Flight
  const flightDuration = Math.max(22, Math.min(34, Math.floor((beat3Frame - beat2Frame) * 0.5)));
  const chequeFlightRaw = clamp01((frame - beat2Frame) / flightDuration);
  const chequeFlightT = easeInOutCubic(chequeFlightRaw);
  const chequeLanded = frame >= beat2Frame + flightDuration;

  // Cheque fade/tuck smoothly once Beat 3 bidding war starts so paddles shine
  const chequeDockFade =
    frame < beat3Frame
      ? 1
      : 1 - clamp01((frame - beat3Frame) / 10) * 0.85;

  const leftChequePos = quadBezier(
    { x: -160, y: 210 },
    { x: 140, y: 155 },
    { x: 335, y: 362 },
    chequeFlightT
  );
  const rightChequePos = quadBezier(
    { x: 2080, y: 210 },
    { x: 1780, y: 155 },
    { x: 1585, y: 362 },
    chequeFlightT
  );
  const chequeVisible = frame >= beat2Frame && chequeDockFade > 0.05;
  const leftChequeRot = interpolate(chequeFlightT, [0, 0.5, 1], [-24, 6, -5]);
  const rightChequeRot = interpolate(chequeFlightT, [0, 0.5, 1], [24, -6, 5]);
  const chequeScale =
    interpolate(chequeFlightT, [0, 0.8, 1], [0.7, 0.96, 0.86]) *
    (0.8 + 0.2 * chequeDockFade);

  // Beat 3 Bid Escalation Springs
  const s310 = delayedSpring(frame, fps, bid310Frame, {
    damping: 11,
    stiffness: 200,
  });
  const s320 = delayedSpring(frame, fps, bid320Frame, {
    damping: 11,
    stiffness: 210,
  });
  const s335 = delayedSpring(frame, fps, bid335Frame, {
    damping: 10,
    stiffness: 220,
  });

  // Beat 4 Seller Windfall Banner Spring
  const windfallSpring = delayedSpring(frame, fps, beat4Frame, {
    damping: 13,
    stiffness: 150,
  });

  // Overhead Price Ticker Value (£292k calibration -> £300k -> £310k -> £320k -> £335k)
  const initialTick = 290000 + 10000 * beat1Spring;
  const liveAuctionPrice =
    initialTick + 10000 * s310 + 10000 * s320 + 15000 * s335;
  const priceDelta = Math.max(0, liveAuctionPrice - 300000);

  // Active Beat State for Styling & Status Pill
  const isBeat4 = frame >= beat4Frame;
  const isBeat3 = frame >= beat3Frame && !isBeat4;
  const isBeat2 = frame >= beat2Frame && !isBeat3 && !isBeat4;

  const tickerAccent =
    frame >= bid320Frame
      ? PALETTE.oxblood
      : frame >= bid310Frame
        ? PALETTE.brass
        : PALETTE.forest;

  const statusText = isBeat4
    ? "SOLD · SELLER POCKETS SUBSIDY"
    : frame >= bid335Frame
      ? "BIDDING WAR · £335,000!"
      : frame >= bid320Frame
        ? "COUNTER-BID · £320,000!"
        : frame >= bid310Frame
          ? "BIDDING WAR · £310,000!"
          : isBeat2
            ? "+£20,000 GRANT DROPPED TO BOTH"
            : frame >= beat1Frame
              ? "NORMAL BID · MARKET EQUILIBRIUM"
              : "AUCTION OPENING";

  // Character Moods across Beats 1–4
  const leftMood: CharacterMood = isBeat4
    ? "stressed"
    : frame >= bid335Frame
      ? "shocked"
      : frame >= bid320Frame
        ? "stressed"
        : frame >= bid310Frame
          ? "shocked"
          : isBeat2 && chequeFlightT > 0.65
            ? "celebrating"
            : frame >= beat1Frame
              ? "pointing"
              : "neutral";

  const rightMood: CharacterMood = isBeat4
    ? "stressed"
    : frame >= bid335Frame
      ? "stressed"
      : frame >= bid320Frame
        ? "shocked"
        : frame >= bid310Frame
          ? "pointing"
          : isBeat2 && chequeFlightT > 0.65
            ? "celebrating"
            : frame >= beat1Frame + 16
              ? "thinking"
              : "neutral";

  // Left & Right Auction Paddle Physics
  // Left bidder raises on Beat 1 (£300k), lowers slightly during Beat 2 celebration,
  // then pops UP hard on £320k!
  const leftBeat1Raise =
    beat1Spring * (1 - clamp01((frame - beat2Frame) / 10) * 0.72);
  const leftBid320Raise =
    s320 * (1 - clamp01((frame - bid335Frame) / 14) * 0.25);
  const leftPaddleRaise = Math.max(leftBeat1Raise, leftBid320Raise);
  const leftPaddleLabel = frame >= bid320Frame ? "£320k" : "£300k";
  const leftPaddleTone: "forest" | "brass" | "danger" =
    frame >= bid320Frame ? "danger" : "forest";
  const leftPopEnergy =
    frame >= bid320Frame && frame < bid320Frame + 16
      ? Math.sin(((frame - bid320Frame) / 16) * Math.PI)
      : frame >= beat1Frame && frame < beat1Frame + 14
        ? Math.sin(((frame - beat1Frame) / 14) * Math.PI)
        : 0;

  // Right bidder pops UP on £310k, dips briefly on £320k, then rockets UP on £335k!
  const rightBid310Raise =
    s310 * (1 - clamp01((frame - bid320Frame) / 10) * 0.45);
  const rightBid335Raise = s335;
  const rightPaddleRaise = Math.max(rightBid310Raise, rightBid335Raise);
  const rightPaddleLabel =
    frame >= bid335Frame ? "£335k" : frame >= bid310Frame ? "£310k" : "£295k";
  const rightPaddleTone: "forest" | "brass" | "danger" =
    frame >= bid335Frame ? "danger" : frame >= bid310Frame ? "brass" : "forest";
  const rightPopEnergy =
    frame >= bid335Frame && frame < bid335Frame + 16
      ? Math.sin(((frame - bid335Frame) / 16) * Math.PI)
      : frame >= bid310Frame && frame < bid310Frame + 14
        ? Math.sin(((frame - bid310Frame) / 14) * Math.PI)
        : 0;

  // Seller Profit Counter in Beat 4
  const sellerExtraProfit = Math.round(20000 * windfallSpring);

  // Subtle Stamp Slam Impact Shake
  const stampLocal = frame - stampFrame;
  const impactShakeY =
    stampLocal >= 0 && stampLocal < 8
      ? Math.sin(stampLocal * 2.2) * (1 - stampLocal / 8) * 5
      : 0;

  // House subtle pulse when price bids hit
  const bidHousePulse =
    1 +
    (leftPopEnergy * 0.03 + rightPopEnergy * 0.035) +
    (isBeat4 ? Math.sin(frame * 0.22) * 0.012 : 0);

  const headline =
    typeof data?.title === "string"
      ? data.title
      : "How a £20,000 Buyer Subsidy Becomes a £20,000 Price Hike";

  return (
    <MarginalSimulatorStage chapterPill="• MECHANISM 02 · LIVE AUCTION">
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${impactShakeY.toFixed(2)}px)`,
        }}
      >
        {/* Top Editorial Title Row + Fixed Supply Badge */}
        <div
          style={{
            position: "absolute",
            top: 98,
            left: 64,
            right: 64,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: stageIn,
            transform: `translateY(${interpolate(stageIn, [0, 1], [14, 0])}px)`,
            zIndex: 20,
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_SERIF,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: PALETTE.ink,
                lineHeight: 1.08,
              }}
            >
              {headline}
            </h1>
          </div>

          {/* Fixed Supply Badge ("SUPPLY: 1 HOME") */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 10,
              backgroundColor: PALETTE.forest,
              color: PALETTE.paperCard,
              border: `2.6px solid ${PALETTE.ink}`,
              boxShadow: "4px 4px 0 rgba(20, 20, 20, 0.16)",
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                backgroundColor: PALETTE.brassLight,
                border: `1.5px solid ${PALETTE.ink}`,
              }}
            />
            SUPPLY: 1 HOME
          </div>
        </div>

        {/* ================================================================= */}
        {/* OVERHEAD DIGITAL-BROADSHEET PRICE TICKER                          */}
        {/* ================================================================= */}
        <div
          style={{
            position: "absolute",
            top: 170,
            left: "50%",
            width: 720,
            transform: `translateX(-50%) scale(${interpolate(stageIn, [0, 1], [0.92, 1]).toFixed(3)})`,
            opacity: stageIn,
            zIndex: 22,
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.paperCard,
              border: `3px solid ${PALETTE.ink}`,
              borderRadius: 12,
              padding: "14px 26px 16px",
              boxShadow: "7px 7px 0 rgba(20, 20, 20, 0.15)",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {/* Top Ticker Status Bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1.5px solid ${PALETTE.inkFaint}`,
                paddingBottom: 7,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: tickerAccent,
                    opacity: 0.55 + 0.45 * Math.sin(frame * 0.25),
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: tickerAccent,
                    textTransform: "uppercase",
                  }}
                >
                  {statusText}
                </span>
              </div>

              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 800,
                  color: PALETTE.inkMuted,
                  letterSpacing: "0.08em",
                }}
              >
                LOT #01 · FIXED SUPPLY
              </span>
            </div>

            {/* Live Broadsheet Price Figure + Delta Pill */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 64,
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: "-0.025em",
                  color: tickerAccent,
                }}
              >
                {formatGBP(liveAuctionPrice)}
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 900,
                    padding: "5px 14px",
                    borderRadius: 8,
                    backgroundColor:
                      priceDelta > 500
                        ? PALETTE.oxbloodSoft
                        : PALETTE.forestSoft,
                    color:
                      priceDelta > 500 ? PALETTE.oxblood : PALETTE.forest,
                    border: `2px solid ${
                      priceDelta > 500 ? PALETTE.oxblood : PALETTE.forest
                    }`,
                  }}
                >
                  {priceDelta > 500
                    ? `+${formatGBP(priceDelta)} HIKE`
                    : "BASELINE £300k"}
                </div>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    fontWeight: 700,
                    color: PALETTE.inkMuted,
                    letterSpacing: "0.06em",
                  }}
                >
                  {priceDelta > 500
                    ? "BID UP BY SUBSIDY CASH"
                    : "PRE-SUBSIDY CLEARING BID"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* BEAT 4: SELLER PROFIT BANNER (+£20,000 EXTRA TO SELLER)           */}
        {/* ================================================================= */}
        {windfallSpring > 0.01 && (
          <div
            style={{
              position: "absolute",
              top: 320,
              left: "50%",
              transform: `translateX(-50%) translateY(${interpolate(windfallSpring, [0, 1], [24, 0]).toFixed(2)}px) scale(${interpolate(windfallSpring, [0, 1], [0.85, 1]).toFixed(3)})`,
              opacity: clamp01(windfallSpring * 1.4),
              zIndex: 26,
            }}
          >
            <div
              style={{
                backgroundColor: PALETTE.brass,
                color: PALETTE.ink,
                border: `3px solid ${PALETTE.ink}`,
                borderRadius: 12,
                padding: "11px 28px",
                boxShadow: "6px 6px 0 rgba(20, 20, 20, 0.18)",
                display: "flex",
                alignItems: "center",
                gap: 16,
                whiteSpace: "nowrap",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  backgroundColor: PALETTE.brassLight,
                  border: `2.4px solid ${PALETTE.ink}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_SERIF,
                  fontSize: 20,
                  fontWeight: 900,
                }}
              >
                £
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                    lineHeight: 1.05,
                    color: PALETTE.ink,
                  }}
                >
                  +{formatGBP(sellerExtraProfit)} EXTRA TO SELLER
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: PALETTE.paperCard,
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}
                >
                  SAME HOUSE · ZERO NEW SUPPLY · WINDFALL CAPTURED
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* MAIN AUCTION FLOOR SVG: HOUSE ON PLINTH + STREAMING BRASS COINS   */}
        {/* ================================================================= */}
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 12,
          }}
        >
          {/* Crisp Editorial Auction Floor Line */}
          <line
            x1={76}
            y1={844}
            x2={1844}
            y2={844}
            stroke={PALETTE.ink}
            strokeWidth={3.4}
          />
          <line
            x1={76}
            y1={852}
            x2={1844}
            y2={852}
            stroke={PALETTE.inkFaint}
            strokeWidth={1.6}
          />

          {/* Subtle architectural spotlight arch behind center house */}
          <path
            d="M 730 844 L 730 560 C 730 432 1190 432 1190 560 L 1190 844 Z"
            fill={PALETTE.paperWarm}
            stroke={PALETTE.inkFaint}
            strokeWidth={2}
            strokeDasharray="7 6"
            opacity={0.75}
          />

          {/* BEAT 4: ANIMATED BRASS COINS STREAMING UPWARD FROM HOUSE TO SELLER BANNER */}
          {isBeat4 &&
            Array.from({ length: 12 }, (_, idx) => {
              const cycleFrames = 34;
              const local = frame - beat4Frame - idx * 3.5;
              if (local < 0) return null;
              const t = (local % cycleFrames) / cycleFrames;
              const easedT = easeOutCubic(t);

              const spreadX = ((idx % 5) - 2) * 34;
              const swayX = Math.sin(t * Math.PI * 2 + idx) * 18;
              const coinX = 960 + spreadX * (1 - easedT * 0.45) + swayX;
              const coinY = interpolate(easedT, [0, 1], [545, 376]);
              const coinAlpha =
                t < 0.14
                  ? t / 0.14
                  : t > 0.82
                    ? (1 - t) / 0.18
                    : 1;
              const coinScale = 0.78 + 0.25 * Math.sin(t * Math.PI);

              return (
                <g
                  key={idx}
                  transform={`translate(${coinX.toFixed(1)} ${coinY.toFixed(1)}) scale(${coinScale.toFixed(3)})`}
                  opacity={clamp01(coinAlpha)}
                >
                  <circle
                    cx={0}
                    cy={0}
                    r={16}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={11.5}
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.brassDeep}
                    strokeWidth={1.4}
                  />
                  <text
                    x={0}
                    y={5.5}
                    textAnchor="middle"
                    fontFamily={FONT_SERIF}
                    fontSize={16}
                    fontWeight={900}
                    fill={PALETTE.ink}
                  >
                    £
                  </text>
                </g>
              );
            })}

          {/* Center Stage: Editorial Forest-Green House on Auction Plinth */}
          <g>
            <EditorialHouseSvg
              x={960}
              yBottom={706}
              scale={1.45 * bidHousePulse}
              windowGlow={1}
            />

            {/* Architectural Auction Plinth */}
            {/* Top cap */}
            <rect
              x={754}
              y={706}
              width={412}
              height={20}
              rx={4}
              fill={PALETTE.paperWarm}
              stroke={PALETTE.ink}
              strokeWidth={3.2}
            />
            {/* Main Plinth Pedestal */}
            <rect
              x={774}
              y={726}
              width={372}
              height={96}
              fill={PALETTE.forest}
              stroke={PALETTE.ink}
              strokeWidth={3.4}
            />
            {/* Plinth side shade */}
            <rect
              x={774}
              y={726}
              width={48}
              height={96}
              fill={PALETTE.forestDeep}
              opacity={0.55}
            />
            {/* Brass Auction Plaque on Plinth */}
            <rect
              x={838}
              y={748}
              width={244}
              height={52}
              rx={6}
              fill={PALETTE.paperCard}
              stroke={PALETTE.brass}
              strokeWidth={2.6}
            />
            <text
              x={960}
              y={771}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={14}
              fontWeight={900}
              letterSpacing="0.1em"
              fill={PALETTE.forest}
            >
              AUCTION LOT 01
            </text>
            <text
              x={960}
              y={790}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={13}
              fontWeight={800}
              letterSpacing="0.06em"
              fill={PALETTE.inkMuted}
            >
              SUPPLY: 1 HOME ONLY
            </text>
            {/* Base footing */}
            <rect
              x={740}
              y={822}
              width={440}
              height={22}
              rx={3}
              fill={PALETTE.paperWarm}
              stroke={PALETTE.ink}
              strokeWidth={3.2}
            />
          </g>
        </svg>

        {/* ================================================================= */}
        {/* LEFT BIDDER: homebuyer (facing right) + Animated Auction Paddle   */}
        {/* ================================================================= */}
        <div
          style={{
            position: "absolute",
            left: 168,
            top: 472,
            zIndex: 16,
            opacity: stageIn,
            transform: `translateX(${interpolate(stageIn, [0, 1], [-40, 0]).toFixed(2)}px)`,
          }}
        >
          <EditorialCharacter
            id="homebuyer"
            mood={leftMood}
            facing="right"
            size={380}
            theme={MARGINAL_THEME}
            animate={true}
            frame={frame}
            fps={fps}
            speechBubble={
              frame >= bid320Frame && frame < beat4Frame
                ? "I'll bid £320k!"
                : isBeat2 && chequeLanded
                  ? "+£20k free cash!"
                  : frame >= beat1Frame && frame < beat2Frame
                    ? "Bid £300,000!"
                    : undefined
            }
            bubbleTone={
              frame >= bid320Frame
                ? "danger"
                : isBeat2
                  ? "brass"
                  : "paper"
            }
          />
        </div>

        {/* Left Bidder's Animated Auction Paddle */}
        <div
          style={{
            position: "absolute",
            left: 446,
            top: 520,
            zIndex: 18,
            opacity: stageIn,
          }}
        >
          <AuctionPaddle
            side="left"
            paddleNum="01"
            bidLabel={leftPaddleLabel}
            raiseProgress={leftPaddleRaise}
            tone={leftPaddleTone}
            popEnergy={leftPopEnergy}
          />
        </div>

        {/* Left Bidder Budget Card below floor */}
        <div
          style={{
            position: "absolute",
            left: 136,
            top: 868,
            width: 390,
            backgroundColor: PALETTE.paperCard,
            border: `2.4px solid ${PALETTE.ink}`,
            borderRadius: 10,
            padding: "11px 18px",
            boxShadow: "4px 4px 0 rgba(20, 20, 20, 0.13)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 18,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: PALETTE.inkMuted,
              }}
            >
              BUYER A · FIRST-TIME BUYER
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                color: chequeLanded ? PALETTE.brassDeep : PALETTE.forest,
              }}
            >
              BUDGET: {chequeLanded ? "£320,000" : "£300,000"}
            </div>
          </div>
          {chequeLanded && (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 900,
                padding: "5px 10px",
                borderRadius: 6,
                backgroundColor: PALETTE.brassSoft,
                color: PALETTE.brassDeep,
                border: `1.8px solid ${PALETTE.brass}`,
              }}
            >
              +£20k GRANT
            </span>
          )}
        </div>

        {/* ================================================================= */}
        {/* RIGHT BIDDER: commuter (facing left) + Animated Auction Paddle    */}
        {/* ================================================================= */}
        <div
          style={{
            position: "absolute",
            right: 168,
            top: 472,
            zIndex: 16,
            opacity: stageIn,
            transform: `translateX(${interpolate(stageIn, [0, 1], [40, 0]).toFixed(2)}px)`,
          }}
        >
          <EditorialCharacter
            id="commuter"
            mood={rightMood}
            facing="left"
            size={380}
            theme={MARGINAL_THEME}
            animate={true}
            frame={frame}
            fps={fps}
            speechBubble={
              frame >= bid335Frame && frame < beat4Frame
                ? "£335,000!"
                : frame >= bid310Frame && frame < bid320Frame
                  ? "£310,000!"
                  : isBeat2 && chequeLanded
                    ? "I got £20k too!"
                    : undefined
            }
            bubbleTone={
              frame >= bid335Frame
                ? "danger"
                : frame >= bid310Frame || isBeat2
                  ? "brass"
                  : "paper"
            }
          />
        </div>

        {/* Right Bidder's Animated Auction Paddle */}
        <div
          style={{
            position: "absolute",
            right: 446,
            top: 520,
            zIndex: 18,
            opacity: stageIn,
          }}
        >
          <AuctionPaddle
            side="right"
            paddleNum="02"
            bidLabel={rightPaddleLabel}
            raiseProgress={rightPaddleRaise}
            tone={rightPaddleTone}
            popEnergy={rightPopEnergy}
          />
        </div>

        {/* Right Bidder Budget Card below floor */}
        <div
          style={{
            position: "absolute",
            right: 136,
            top: 868,
            width: 390,
            backgroundColor: PALETTE.paperCard,
            border: `2.4px solid ${PALETTE.ink}`,
            borderRadius: 10,
            padding: "11px 18px",
            boxShadow: "4px 4px 0 rgba(20, 20, 20, 0.13)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 18,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: PALETTE.inkMuted,
              }}
            >
              BUYER B · COMPETING BIDDER
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                color: chequeLanded ? PALETTE.brassDeep : PALETTE.forest,
              }}
            >
              BUDGET: {chequeLanded ? "£320,000" : "£300,000"}
            </div>
          </div>
          {chequeLanded && (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 900,
                padding: "5px 10px",
                borderRadius: 6,
                backgroundColor: PALETTE.brassSoft,
                color: PALETTE.brassDeep,
                border: `1.8px solid ${PALETTE.brass}`,
              }}
            >
              +£20k GRANT
            </span>
          )}
        </div>

        {/* ================================================================= */}
        {/* BEAT 2: FLYING TREASURY GRANT CHEQUES ALONG CURVED BEZIER ARCS    */}
        {/* ================================================================= */}
        {chequeVisible && (
          <>
            <TreasuryGrantCheque
              x={leftChequePos.x}
              y={leftChequePos.y}
              rotateDeg={leftChequeRot}
              scale={chequeScale}
              opacity={chequeDockFade}
              shimmerPhase={frame * 0.25}
            />
            <TreasuryGrantCheque
              x={rightChequePos.x}
              y={rightChequePos.y}
              rotateDeg={rightChequeRot}
              scale={chequeScale}
              opacity={chequeDockFade}
              shimmerPhase={frame * 0.25 + 1.4}
            />
          </>
        )}

        {/* ================================================================= */}
        {/* BEAT 4: EDITORIAL STAMP SLAM ("DEMAND TRAP")                      */}
        {/* ================================================================= */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 760,
            transform: "translate(-50%, -50%)",
            zIndex: 35,
            pointerEvents: "none",
          }}
        >
          <EditorialStamp
            text="DEMAND TRAP"
            tone="danger"
            angle={-8}
            delayFrames={stampFrame}
            theme={MARGINAL_THEME}
            size="lg"
          />
        </div>
      </div>
    </MarginalSimulatorStage>
  );
};
