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
import { THEMES } from "../../themes";
import { EditorialCharacter } from "../assets/EditorialCharacters";
import { EditorialStamp } from "../assets/EditorialProps";
import { WhiteboardProp } from "../assets/RegionalMaps";

// ============================================================================
// MARGINAL. House Design Tokens (Archival Broadsheet Palette — Zero Blur/Noise)
// ============================================================================

const MARGINAL_THEME = THEMES.marginal;

const PALETTE = {
  paper: "#F7F3EA",
  paperDeep: "#ECE6D8",
  paperCard: "#FFFDF8",
  paperRule: "rgba(20, 20, 20, 0.14)",
  paperGrid: "rgba(20, 20, 20, 0.048)",
  ink: "#141414",
  inkSoft: "#2E2B26",
  muted: "#52525B",
  forest: "#0F3D2E",
  forestMid: "#175943",
  forestBright: "#1F7A5A",
  forestSoft: "#E6F0EC",
  brass: "#D97706",
  brassLight: "#F5C451",
  brassDeep: "#9A5204",
  brassSoft: "#FEF3C7",
  oxblood: "#B91C1C",
  oxbloodDeep: "#7F1D1D",
  oxbloodSoft: "#FEE2E2",
  steel: "#475569",
  steelLight: "#CBD5E1",
  skyTint: "#F1ECDF",
} as const;

const FONT_DISPLAY = MARGINAL_THEME.fontDisplay;
const FONT_BODY = MARGINAL_THEME.fontBody;
const FONT_MONO = MARGINAL_THEME.fontMono;

// ============================================================================
// Shared Types & Timing Helpers
// ============================================================================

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

/**
 * Resolves a keyword cue from narration wordTimings into a frame number,
 * falling back cleanly to a proportional timestamp across totalFrames.
 */
function resolveWordFrame(
  wordTimings: WordTiming[] | undefined,
  keywords: string[],
  fallbackProgress: number,
  totalFrames: number,
  fps: number,
  minProgress = 0.04,
  maxProgress = 0.88
): number {
  const fallback = Math.round(clamp01(fallbackProgress) * totalFrames);
  if (!wordTimings || wordTimings.length === 0) {
    return fallback;
  }
  const targets = keywords.map((k) => k.toLowerCase());
  const hit = wordTimings.find((w) => {
    const clean = w.text.toLowerCase().replace(/[^a-z0-9]/g, "");
    return targets.some((t) => clean === t || clean.includes(t));
  });
  if (!hit) {
    return fallback;
  }
  const hitFrame = Math.round(hit.startSec * fps);
  const minF = Math.round(minProgress * totalFrames);
  const maxF = Math.round(maxProgress * totalFrames);
  return Math.max(minF, Math.min(maxF, hitFrame));
}

function fmtComma(n: number): string {
  return Math.round(n).toLocaleString("en-GB");
}

function fmtGBP(n: number): string {
  return `£${fmtComma(n)}`;
}

/** Smooth cubic Bezier point evaluator for SVG pipe particle streams */
interface Pt {
  x: number;
  y: number;
}

function cubicBezierPoint(p0: Pt, p1: Pt, p2: Pt, p3: Pt, tRaw: number): Pt {
  const t = clamp01(tRaw);
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x:
      mt2 * mt * p0.x +
      3 * mt2 * t * p1.x +
      3 * mt * t2 * p2.x +
      t2 * t * p3.x,
    y:
      mt2 * mt * p0.y +
      3 * mt2 * t * p1.y +
      3 * mt * t2 * p2.y +
      t2 * t * p3.y,
  };
}

/** Multi-segment polyline / bezier sampler */
type PathSegment =
  | { kind: "line"; from: Pt; to: Pt; weight: number }
  | { kind: "cubic"; p0: Pt; p1: Pt; p2: Pt; p3: Pt; weight: number };

function sampleSegments(segments: PathSegment[], progressRaw: number): Pt {
  const p = clamp01(progressRaw);
  const totalWeight = segments.reduce((acc, s) => acc + s.weight, 0);
  let target = p * totalWeight;
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (target <= seg.weight || i === segments.length - 1) {
      const localT = seg.weight > 0 ? clamp01(target / seg.weight) : 0;
      if (seg.kind === "line") {
        return {
          x: seg.from.x + (seg.to.x - seg.from.x) * localT,
          y: seg.from.y + (seg.to.y - seg.from.y) * localT,
        };
      }
      return cubicBezierPoint(seg.p0, seg.p1, seg.p2, seg.p3, localT);
    }
    target -= seg.weight;
  }
  return { x: 0, y: 0 };
}

// ============================================================================
// Shared MARGINAL. Archival Paper Frame & Top Masthead Chrome
// ============================================================================

const MarginalChromeFrame: React.FC<{
  chapterPill: string;
  pillTone?: "forest" | "brass" | "oxblood";
  progress: number;
  footerLeft?: string;
  footerRight?: string;
  children: React.ReactNode;
}> = ({
  chapterPill,
  pillTone = "forest",
  progress,
  footerLeft,
  footerRight,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const virtualW = 1920;
  const virtualH = 1080;
  const scale = Math.min(width / virtualW, height / virtualH);
  const offsetX = (width - virtualW * scale) / 2;
  const offsetY = (height - virtualH * scale) / 2;

  const livePulse = 0.55 + 0.45 * Math.sin(frame * 0.2);

  const pillDotColor =
    pillTone === "oxblood"
      ? PALETTE.oxblood
      : pillTone === "brass"
        ? PALETTE.brass
        : PALETTE.forestBright;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.paper, overflow: "hidden" }}>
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
          color: PALETTE.ink,
          fontFamily: FONT_BODY,
          overflow: "hidden",
        }}
      >
        {/* Subtle archival broadsheet ledger grid (pure CSS, fast CPU render) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, ${PALETTE.paperGrid} 1px, transparent 1px),
              linear-gradient(to bottom, ${PALETTE.paperGrid} 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            pointerEvents: "none",
          }}
        />
        {/* Fine archival paper stipple */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.045,
            backgroundImage:
              "radial-gradient(rgba(20,20,20,0.6) 0.75px, transparent 0.75px)",
            backgroundSize: "14px 14px",
            pointerEvents: "none",
          }}
        />

        {/* Top Editorial Masthead Bar */}
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 56,
            right: 56,
            height: 58,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `2px solid ${PALETTE.paperRule}`,
            paddingBottom: 12,
            zIndex: 40,
          }}
        >
          {/* Left: Chapter Pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 16px",
              borderRadius: 999,
              backgroundColor: PALETTE.paperCard,
              border: `1.8px solid ${PALETTE.ink}`,
              boxShadow: "3px 3px 0 rgba(20,20,20,0.12)",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: pillDotColor,
                opacity: livePulse,
                display: "inline-block",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13.5,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: PALETTE.ink,
                textTransform: "uppercase",
              }}
            >
              {chapterPill}
            </span>
          </div>

          {/* Right: MARGINAL. Broadsheet Wordmark */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 6,
                backgroundColor: PALETTE.forest,
                border: `2px solid ${PALETTE.ink}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "2px 2px 0 rgba(20,20,20,0.16)",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 19,
                  fontWeight: 800,
                  color: PALETTE.paper,
                  lineHeight: 1,
                }}
              >
                M<span style={{ color: PALETTE.brassLight }}>.</span>
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 25,
                fontWeight: 800,
                letterSpacing: "0.11em",
                color: PALETTE.ink,
                lineHeight: 1,
              }}
            >
              MARGINAL<span style={{ color: PALETTE.brass }}>.</span>
            </span>
          </div>
        </div>

        {/* Scene Main Content Canvas */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 10,
          }}
        >
          {children}
        </div>

        {/* Bottom Archival Progress & Caption Rule */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 56,
            right: 56,
            height: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            zIndex: 40,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: PALETTE.muted,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {footerLeft ?? "MARGINAL. ECONOMIC SIMULATOR SERIES"}
          </span>

          {/* Thin brass-on-paper progress rail */}
          <div
            style={{
              flex: 1,
              maxWidth: 460,
              height: 4,
              backgroundColor: "rgba(20,20,20,0.1)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${(clamp01(progress) * 100).toFixed(2)}%`,
                height: "100%",
                backgroundColor: PALETTE.forest,
              }}
            />
          </div>

          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: PALETTE.muted,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {footerRight ?? "MODELLED AT 1080P · CONTINUOUS RUN"}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// COMPONENT 1: SupplyVsDemandSimulator
// "Tokyo vs. London — Why Building Beats Rent Inflation"
// ============================================================================

interface TokyoTowerSpec {
  x: number;
  width: number;
  stories: number;
  storyH: number;
  startP: number;
  endP: number;
  roofKind: "tank" | "penthouse" | "antenna" | "solar";
  facadeTone: string;
}

const TOKYO_TOWERS: TokyoTowerSpec[] = [
  {
    x: 44,
    width: 82,
    stories: 5,
    storyH: 44,
    startP: 0.14,
    endP: 0.44,
    roofKind: "tank",
    facadeTone: "#FAF6EC",
  },
  {
    x: 138,
    width: 92,
    stories: 7,
    storyH: 43,
    startP: 0.22,
    endP: 0.58,
    roofKind: "antenna",
    facadeTone: "#F5EFE0",
  },
  {
    x: 242,
    width: 86,
    stories: 6,
    storyH: 44,
    startP: 0.34,
    endP: 0.68,
    roofKind: "solar",
    facadeTone: "#FAF6EC",
  },
  {
    x: 340,
    width: 96,
    stories: 8,
    storyH: 43,
    startP: 0.44,
    endP: 0.82,
    roofKind: "penthouse",
    facadeTone: "#F3EBDA",
  },
  {
    x: 448,
    width: 84,
    stories: 6,
    storyH: 44,
    startP: 0.56,
    endP: 0.9,
    roofKind: "tank",
    facadeTone: "#FAF6EC",
  },
];

/** Reusable vertical calibrated Rent Thermometer / Gauge */
const RentThermometer: React.FC<{
  rentAmount: number; // £1000..£2600
  statusTag: string;
  deltaLabel: string;
  mode: "rising" | "flat";
  pulsePhase: number;
}> = ({ rentAmount, statusTag, deltaLabel, mode, pulsePhase }) => {
  // Scale: £900 (bottom) to £2,600 (top)
  const fillFrac = clamp01((rentAmount - 900) / (2600 - 900));
  const isDanger = mode === "rising" && rentAmount >= 2150;
  const isAmber = mode === "rising" && rentAmount >= 1520 && rentAmount < 2150;

  const mercuryColor =
    mode === "flat"
      ? PALETTE.forestBright
      : isDanger
        ? PALETTE.oxblood
        : isAmber
          ? PALETTE.brass
          : PALETTE.forestBright;

  const mercuryBg =
    mode === "flat"
      ? PALETTE.forestSoft
      : isDanger
        ? PALETTE.oxbloodSoft
        : isAmber
          ? PALETTE.brassSoft
          : PALETTE.forestSoft;

  const pulseScale = isDanger ? 1 + 0.032 * Math.sin(pulsePhase * 0.32) : 1;

  const tubeH = 316;
  const fillH = Math.max(18, Math.round(fillFrac * tubeH));

  return (
    <div
      style={{
        width: 176,
        height: "100%",
        backgroundColor: PALETTE.paperCard,
        border: `2.2px solid ${PALETTE.ink}`,
        borderRadius: 10,
        padding: "14px 12px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "4px 4px 0 rgba(20,20,20,0.1)",
        position: "relative",
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.1em",
          color: PALETTE.muted,
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        AVG MONTHLY RENT
      </div>

      {/* Live Numeric Readout */}
      <div
        style={{
          transform: `scale(${pulseScale.toFixed(4)})`,
          textAlign: "center",
          marginTop: 2,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 27,
            fontWeight: 900,
            color: mercuryColor,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {fmtGBP(rentAmount)}
          <span style={{ fontSize: 13, fontWeight: 700 }}>/mo</span>
        </div>
        <div
          style={{
            marginTop: 5,
            display: "inline-block",
            padding: "3px 8px",
            borderRadius: 4,
            backgroundColor: mercuryBg,
            border: `1.5px solid ${mercuryColor}`,
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 800,
            color: mercuryColor,
            letterSpacing: "0.04em",
          }}
        >
          {deltaLabel}
        </div>
      </div>

      {/* Calibrated Glass Thermometer Tube */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          marginTop: 8,
          marginBottom: 4,
        }}
      >
        {/* Scale ticks */}
        <div
          style={{
            height: tubeH,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontFamily: FONT_MONO,
            fontSize: 10,
            fontWeight: 700,
            color: PALETTE.muted,
            paddingBottom: 2,
          }}
        >
          <span>£2.5k</span>
          <span>£2.0k</span>
          <span>£1.5k</span>
          <span>£1.0k</span>
        </div>

        {/* Tube + Bulb */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 34,
              height: tubeH,
              borderRadius: "17px 17px 6px 6px",
              border: `2.6px solid ${PALETTE.ink}`,
              backgroundColor: PALETTE.paperDeep,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Horizontal calibration hairlines */}
            {[0.25, 0.5, 0.75].map((tick) => (
              <div
                key={tick}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: `${tick * 100}%`,
                  height: 1.5,
                  backgroundColor: "rgba(20,20,20,0.16)",
                  zIndex: 2,
                }}
              />
            ))}

            {/* Rising Mercury Column */}
            <div
              style={{
                position: "absolute",
                left: 3,
                right: 3,
                bottom: 0,
                height: fillH,
                backgroundColor: mercuryColor,
                borderRadius: "8px 8px 0 0",
                transition: "none",
              }}
            >
              {/* Gloss highlight stripe (flat vector, no blur) */}
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  bottom: 6,
                  left: 4,
                  width: 5,
                  borderRadius: 4,
                  backgroundColor: "rgba(255,255,255,0.28)",
                }}
              />
            </div>
          </div>

          {/* Thermometer Bulb */}
          <div
            style={{
              marginTop: -10,
              width: 50,
              height: 50,
              borderRadius: "50%",
              border: `2.6px solid ${PALETTE.ink}`,
              backgroundColor: mercuryColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: isDanger
                ? `0 0 0 ${4 + Math.round(3 * Math.abs(Math.sin(pulsePhase * 0.25)))}px rgba(185, 28, 28, 0.22)`
                : "none",
              zIndex: 3,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.34)",
                transform: "translate(-7px, -7px)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Status Pill */}
      <div
        style={{
          width: "100%",
          padding: "5px 6px",
          borderRadius: 6,
          backgroundColor:
            mode === "flat"
              ? PALETTE.forest
              : isDanger
                ? PALETTE.oxblood
                : PALETTE.ink,
          color: PALETTE.paper,
          fontFamily: FONT_MONO,
          fontSize: 10.5,
          fontWeight: 800,
          letterSpacing: "0.06em",
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        {statusTag}
      </div>
    </div>
  );
};

export const SupplyVsDemandSimulator: React.FC<SimulatorSceneProps> = ({
  data,
  durationFrames,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const totalFrames = Math.max(90, durationFrames ?? durationInFrames ?? 360);
  const progress = clamp01(frame / totalFrames);

  // Word-synced event anchors (with strictly ordered proportional fallbacks)
  const londonFrame = resolveWordFrame(
    wordTimings,
    ["london", "sanfrancisco", "veto", "nimby", "block", "restricted"],
    0.1,
    totalFrames,
    fps,
    0.04,
    0.25
  );
  const veto1Frame = Math.max(
    londonFrame + Math.round(totalFrames * 0.14),
    resolveWordFrame(
      wordTimings,
      ["veto", "vetoed", "blocked", "objection", "refused"],
      0.28,
      totalFrames,
      fps,
      0.2,
      0.42
    )
  );
  const veto2Frame = Math.min(
    Math.round(totalFrames * 0.78),
    Math.max(veto1Frame + Math.round(totalFrames * 0.28), Math.round(totalFrames * 0.62))
  );
  const tokyoStartFrame = resolveWordFrame(
    wordTimings,
    ["tokyo", "japan", "build", "zoning", "byright"],
    0.12,
    totalFrames,
    fps,
    0.05,
    0.34
  );
  const rentEmphasisFrame = resolveWordFrame(
    wordTimings,
    ["rent", "inflation", "double", "flat", "affordability"],
    0.55,
    totalFrames,
    fps,
    0.3,
    0.78
  );

  // Simulated Year 2000 -> 2025 ticking cleanly
  const simYear = Math.round(
    interpolate(progress, [0.05, 0.94], [2000, 2025], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // ---- LONDON LEFT SIDE PHYSICS (2 Distinct Crane Drop + VETO Slam Cycles) ----
  const cycle1Start = Math.max(4, londonFrame - Math.round(totalFrames * 0.05));
  const cycle2Start = veto1Frame + Math.round((veto2Frame - veto1Frame) * 0.42);

  const isCycle2 = frame >= cycle2Start;
  const activeStart = isCycle2 ? cycle2Start : cycle1Start;
  const activeVeto = isCycle2 ? veto2Frame : veto1Frame;
  const lowerDuration = Math.max(12, activeVeto - activeStart);

  // Crane hoist descent before veto
  const lowerT = clamp01((frame - activeStart) / lowerDuration);
  const lowerEased = easeInOutCubic(lowerT);

  // Post-veto bounce / eject physics
  const framesAfterVeto = frame - activeVeto;
  const isVetoed = framesAfterVeto >= 0;
  const ejectT = clamp01(framesAfterVeto / Math.max(18, Math.round(totalFrames * 0.1)));

  // Hoisted apartment block coordinates in London SVG (viewBox 560 x 520)
  // Ground y = 450, existing short base building sits at x=190..350, y=355..450
  const trolleyX = isVetoed
    ? 270 - ejectT * 28
    : interpolate(lowerEased, [0, 0.35, 1], [150, 270, 270]);

  const cableBottomY = isVetoed
    ? 282 - easeOutCubic(ejectT) * 76
    : interpolate(lowerEased, [0, 0.3, 1], [148, 165, 282]);

  const blockX = isVetoed
    ? 270 + easeOutCubic(ejectT) * (isCycle2 ? 125 : -118)
    : trolleyX;
  const blockY = isVetoed
    ? 282 - Math.sin(ejectT * Math.PI) * 95 + ejectT * 36
    : cableBottomY;
  const blockRot = isVetoed ? easeOutCubic(ejectT) * (isCycle2 ? 26 : -24) : 0;
  const blockOpacity = isVetoed ? Math.max(0, 1 - ejectT * 1.15) : 1;

  // Brief panel shock shake on each VETO slam
  const shake1 =
    frame >= veto1Frame && frame < veto1Frame + 14
      ? Math.sin((frame - veto1Frame) * 2.4) * (1 - (frame - veto1Frame) / 14) * 7
      : 0;
  const shake2 =
    frame >= veto2Frame && frame < veto2Frame + 14
      ? Math.sin((frame - veto2Frame) * 2.4) * (1 - (frame - veto2Frame) / 14) * 8
      : 0;
  const londonShakeX = shake1 + shake2;

  // Veto stamp visibility windows:
  // Stamp 1 slams at veto1Frame and stays visible until cycle2 resets;
  // Stamp 2 slams at veto2Frame and stays pinned through the end!
  const showVeto1Stamp = frame >= veto1Frame && frame < cycle2Start + 4;
  const veto1FadeOut =
    frame > cycle2Start - 10
      ? interpolate(frame, [cycle2Start - 10, cycle2Start + 4], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const showVeto2Stamp = frame >= veto2Frame;

  // Retiree mood reacts calmly (neutral -> pointing on impact)
  const retireePointing =
    (frame >= veto1Frame - 4 && frame < veto1Frame + 38) ||
    (frame >= veto2Frame - 4 && frame < veto2Frame + 45);

  // London Rent Gauge climbing £1,200 -> £1,850 -> £2,500
  const londonRent = (() => {
    const p1 = Math.max(0.18, veto1Frame / totalFrames);
    const p2 = Math.max(p1 + 0.16, veto2Frame / totalFrames);
    const pEnd = Math.min(0.95, Math.max(p2 + 0.14, 0.88));
    return interpolate(
      progress,
      [0.04, p1, p2, pEnd],
      [1200, 1620, 2120, 2500],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      }
    );
  })();
  const londonPctGain = Math.round(((londonRent - 1200) / 1200) * 100);

  // ---- TOKYO RIGHT SIDE PHYSICS (By-Right Permit + 5 Rising Towers) ----
  const tokyoBadgeSpring =
    frame >= tokyoStartFrame
      ? spring({
          frame: frame - tokyoStartFrame,
          fps,
          config: { damping: 12, stiffness: 220, mass: 0.7 },
        })
      : 0;

  // Smooth Tokyo crane trolley sweeping between the 5 buildings
  const tokyoCraneTrolleyX = interpolate(
    progress,
    [0.08, 0.25, 0.42, 0.58, 0.74, 0.92],
    [85, 184, 285, 388, 490, 388],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    }
  );
  const tokyoCraneCableLen = 44 + 28 * Math.abs(Math.sin(frame * 0.08));

  // Tokyo live homes counter ticking 0 -> 142,400 / yr
  const tokyoHomesBuilt = Math.round(
    interpolate(
      frame,
      [tokyoStartFrame, Math.round(totalFrames * 0.92)],
      [0, 142800],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    )
  );

  // Tokyo Rent Gauge stays rock-steady forest green around £1,150/mo
  const tokyoRent = 1150 + Math.round(Math.sin(frame * 0.09) * 9);

  // Subtle Rent Comparison Callout highlight synced to "rent"
  const rentHighlightPulse =
    frame >= rentEmphasisFrame
      ? spring({
          frame: frame - rentEmphasisFrame,
          fps,
          config: { damping: 14, stiffness: 180 },
        })
      : 0;

  const headline =
    typeof data?.headline === "string"
      ? data.headline
      : "Tokyo vs. London — Why Building Beats Rent Inflation";

  return (
    <MarginalChromeFrame
      chapterPill="• LIVE SIMULATION · SUPPLY VS. VETO"
      pillTone="forest"
      progress={progress}
      footerLeft="SIMULATION 01 · HOUSING SUPPLY ELASTICITY"
      footerRight={`YEAR ${simYear} · LONDON VS. GREATER TOKYO`}
    >
      {/* Headline & Live Year Strip */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          right: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 35,
            fontWeight: 700,
            color: PALETTE.ink,
            letterSpacing: "-0.015em",
            lineHeight: 1.1,
          }}
        >
          {headline}
        </div>

        {/* Mechanical Year Ticker Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: PALETTE.ink,
            color: PALETTE.paper,
            padding: "8px 18px",
            borderRadius: 8,
            border: `2px solid ${PALETTE.ink}`,
            boxShadow: "3px 3px 0 rgba(217,119,6,0.45)",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 700,
              color: PALETTE.brassLight,
              letterSpacing: "0.1em",
            }}
          >
            TIMELINE
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.06em",
            }}
          >
            {simYear}
          </span>
        </div>
      </div>

      {/* Main Split-Screen Container */}
      <div
        style={{
          position: "absolute",
          top: 158,
          left: 56,
          right: 56,
          bottom: 58,
          display: "flex",
          alignItems: "stretch",
          gap: 28,
        }}
      >
        {/* ============================================================== */}
        {/* LEFT HALF: LONDON / SAN FRANCISCO (RESTRICTED SUPPLY)          */}
        {/* ============================================================== */}
        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.paperCard,
            border: `2.6px solid ${PALETTE.ink}`,
            borderRadius: 14,
            boxShadow: "6px 6px 0 rgba(20,20,20,0.12)",
            padding: "18px 20px 18px 20px",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            overflow: "hidden",
            transform: `translate3d(${londonShakeX.toFixed(2)}px, 0, 0)`,
          }}
        >
          {/* Left Panel Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `2px solid ${PALETTE.paperRule}`,
              paddingBottom: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  fontWeight: 800,
                  color: PALETTE.oxblood,
                  letterSpacing: "0.11em",
                  textTransform: "uppercase",
                }}
              >
                RESTRICTED SUPPLY · DISCRETIONARY PLANNING
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 27,
                  fontWeight: 800,
                  color: PALETTE.ink,
                  marginTop: 2,
                }}
              >
                LONDON / SAN FRANCISCO
              </div>
            </div>

            <div
              style={{
                padding: "7px 13px",
                borderRadius: 8,
                backgroundColor: isVetoed ? PALETTE.oxblood : PALETTE.oxbloodSoft,
                color: isVetoed ? PALETTE.paper : PALETTE.oxblood,
                border: `2px solid ${PALETTE.oxblood}`,
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 900,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {isVetoed ? "✕ PERMIT VETOED" : "⏳ REVIEW PENDING"}
            </div>
          </div>

          {/* Left Body: Animated City Canvas + Vertical Rent Thermometer */}
          <div
            style={{
              flex: 1,
              display: "flex",
              gap: 14,
              alignItems: "stretch",
              minHeight: 0,
            }}
          >
            {/* London Architectural Skyline + Crane + Retiree */}
            <div
              style={{
                flex: 1,
                position: "relative",
                backgroundColor: PALETTE.skyTint,
                border: `2px solid ${PALETTE.ink}`,
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              {/* Top-left built counter */}
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  backgroundColor: PALETTE.paperCard,
                  border: `1.8px solid ${PALETTE.ink}`,
                  borderRadius: 7,
                  padding: "6px 12px",
                  zIndex: 12,
                  boxShadow: "2px 2px 0 rgba(20,20,20,0.12)",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 10,
                    fontWeight: 800,
                    color: PALETTE.muted,
                    letterSpacing: "0.08em",
                  }}
                >
                  NEW FLATS APPROVED
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 900,
                    color: PALETTE.oxblood,
                    lineHeight: 1.1,
                  }}
                >
                  0{" "}
                  <span style={{ fontSize: 11, color: PALETTE.muted }}>
                    ({showVeto2Stamp ? "2 VETOES" : showVeto1Stamp ? "1 VETO" : "STALLED"})
                  </span>
                </div>
              </div>

              {/* London Scene SVG */}
              <svg
                viewBox="0 0 560 560"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMax slice"
                style={{ display: "block" }}
              >
                {/* Architectural grid sky lines */}
                {[110, 190, 270, 350, 430].map((y) => (
                  <line
                    key={y}
                    x1={0}
                    y1={y}
                    x2={560}
                    y2={y}
                    stroke="rgba(20,20,20,0.06)"
                    strokeWidth={1}
                  />
                ))}

                {/* Distant low-rise Victorian silhouettes */}
                <path
                  d="M 0 475 L 0 410 L 38 386 L 76 410 L 76 420 L 118 420 L 118 395 L 154 395 L 154 475 Z"
                  fill="#E4DCCB"
                  stroke="rgba(20,20,20,0.22)"
                  strokeWidth={1.6}
                />
                <path
                  d="M 412 475 L 412 405 L 456 382 L 500 405 L 500 416 L 560 416 L 560 475 Z"
                  fill="#E4DCCB"
                  stroke="rgba(20,20,20,0.22)"
                  strokeWidth={1.6}
                />

                {/* Ground Baseline */}
                <rect
                  x={0}
                  y={474}
                  width={560}
                  height={86}
                  fill={PALETTE.paperDeep}
                />
                <line
                  x1={0}
                  y1={474}
                  x2={560}
                  y2={474}
                  stroke={PALETTE.ink}
                  strokeWidth={3}
                />

                {/* Brass Tower Crane (Left-side mast, horizontal jib over lot) */}
                <g>
                  {/* Crane concrete footing */}
                  <rect
                    x={396}
                    y={456}
                    width={56}
                    height={18}
                    fill={PALETTE.steel}
                    stroke={PALETTE.ink}
                    strokeWidth={2.5}
                  />
                  {/* Vertical lattice mast */}
                  <rect
                    x={412}
                    y={104}
                    width={24}
                    height={352}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.5}
                  />
                  {/* Cross-bracing X lines */}
                  {[128, 168, 208, 248, 288, 328, 368, 408].map((my) => (
                    <g key={my}>
                      <line
                        x1={412}
                        y1={my}
                        x2={436}
                        y2={my + 36}
                        stroke={PALETTE.ink}
                        strokeWidth={1.8}
                      />
                      <line
                        x1={436}
                        y1={my}
                        x2={412}
                        y2={my + 36}
                        stroke={PALETTE.ink}
                        strokeWidth={1.8}
                      />
                    </g>
                  ))}

                  {/* Crane Apex Peak + Tension Cables */}
                  <polygon
                    points="424,62 406,104 442,104"
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                  />
                  <line
                    x1={424}
                    y1={64}
                    x2={106}
                    y2={108}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  <line
                    x1={424}
                    y1={64}
                    x2={514}
                    y2={108}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />

                  {/* Horizontal Jib Arm */}
                  <rect
                    x={92}
                    y={106}
                    width={436}
                    height={18}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                  />
                  {/* Counterweight */}
                  <rect
                    x={488}
                    y={102}
                    width={38}
                    height={28}
                    rx={3}
                    fill={PALETTE.ink}
                  />
                  {/* Operator Cab */}
                  <rect
                    x={392}
                    y={124}
                    width={24}
                    height={24}
                    rx={2}
                    fill={PALETTE.paperCard}
                    stroke={PALETTE.ink}
                    strokeWidth={2.2}
                  />

                  {/* Moving Trolley */}
                  <rect
                    x={trolleyX - 18}
                    y={122}
                    width={36}
                    height={12}
                    rx={2}
                    fill={PALETTE.ink}
                  />

                  {/* Steel Hoist Cable */}
                  <line
                    x1={trolleyX}
                    y1={134}
                    x2={trolleyX}
                    y2={cableBottomY}
                    stroke={PALETTE.ink}
                    strokeWidth={2.4}
                    strokeDasharray={isVetoed ? "5 4" : undefined}
                  />
                  {/* Hook */}
                  <path
                    d={`M ${trolleyX - 8} ${cableBottomY} L ${trolleyX + 8} ${cableBottomY} L ${trolleyX} ${cableBottomY + 12} Z`}
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                </g>

                {/* Existing Short 2-Story Terrace Base on the Lot */}
                <g>
                  {/* Dashed ghost outline showing proposed extension */}
                  <rect
                    x={208}
                    y={282}
                    width={124}
                    height={92}
                    fill="rgba(185, 28, 28, 0.05)"
                    stroke={PALETTE.oxblood}
                    strokeWidth={2}
                    strokeDasharray="7 5"
                  />
                  <text
                    x={270}
                    y={334}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={11}
                    fontWeight={800}
                    fill={PALETTE.oxblood}
                    opacity={0.7}
                  >
                    PROPOSED +3 FLOORS
                  </text>

                  {/* Ground 2-story terrace */}
                  <rect
                    x={198}
                    y={374}
                    width={144}
                    height={100}
                    fill="#EFE6D5"
                    stroke={PALETTE.ink}
                    strokeWidth={2.8}
                  />
                  <rect
                    x={194}
                    y={368}
                    width={152}
                    height={9}
                    fill={PALETTE.inkSoft}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  {/* Windows on existing low-rise */}
                  {[218, 258, 298].map((wx) => (
                    <g key={wx}>
                      <rect
                        x={wx}
                        y={390}
                        width={22}
                        height={28}
                        fill={PALETTE.paperCard}
                        stroke={PALETTE.ink}
                        strokeWidth={2}
                      />
                      <rect
                        x={wx}
                        y={430}
                        width={22}
                        height={28}
                        fill={PALETTE.paperCard}
                        stroke={PALETTE.ink}
                        strokeWidth={2}
                      />
                    </g>
                  ))}
                </g>

                {/* Hoisted New Apartment Story Block (Bounces away & fades on VETO!) */}
                {blockOpacity > 0.02 && (
                  <g
                    opacity={blockOpacity}
                    transform={`translate(${blockX.toFixed(1)}, ${(blockY + 46).toFixed(1)}) rotate(${blockRot.toFixed(1)})`}
                  >
                    {/* Sling straps */}
                    {!isVetoed && (
                      <>
                        <line
                          x1={0}
                          y1={-40}
                          x2={-52}
                          y2={-36}
                          stroke={PALETTE.brassDeep}
                          strokeWidth={2}
                        />
                        <line
                          x1={0}
                          y1={-40}
                          x2={52}
                          y2={-36}
                          stroke={PALETTE.brassDeep}
                          strokeWidth={2}
                        />
                      </>
                    )}
                    <rect
                      x={-62}
                      y={-36}
                      width={124}
                      height={76}
                      rx={3}
                      fill={PALETTE.paperCard}
                      stroke={PALETTE.ink}
                      strokeWidth={3}
                    />
                    <rect
                      x={-64}
                      y={-40}
                      width={128}
                      height={10}
                      fill={PALETTE.forest}
                      stroke={PALETTE.ink}
                      strokeWidth={2.2}
                    />
                    {/* 3 Crisp Apartment Windows */}
                    {[-44, -11, 22].map((wx) => (
                      <rect
                        key={wx}
                        x={wx}
                        y={-18}
                        width={22}
                        height={38}
                        rx={2}
                        fill={PALETTE.brassLight}
                        stroke={PALETTE.ink}
                        strokeWidth={2.2}
                      />
                    ))}
                  </g>
                )}

                {/* Impact Shockwave Ring on VETO Slam */}
                {isVetoed && framesAfterVeto < 18 && (
                  <circle
                    cx={270}
                    cy={312}
                    r={24 + framesAfterVeto * 8}
                    fill="none"
                    stroke={PALETTE.oxblood}
                    strokeWidth={3.5 * (1 - framesAfterVeto / 18)}
                    opacity={1 - framesAfterVeto / 18}
                  />
                )}

                {/* Wooden "LOCAL OBJECTION" Picket Sign beside Retiree */}
                <g transform="translate(106, 368)">
                  <rect
                    x={31}
                    y={38}
                    width={7}
                    height={68}
                    fill="#7C4A22"
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  <rect
                    x={-6}
                    y={0}
                    width={84}
                    height={46}
                    rx={4}
                    fill={PALETTE.paperCard}
                    stroke={PALETTE.oxblood}
                    strokeWidth={2.6}
                  />
                  <text
                    x={36}
                    y={19}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={10.5}
                    fontWeight={900}
                    fill={PALETTE.oxblood}
                  >
                    LOCAL
                  </text>
                  <text
                    x={36}
                    y={35}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={10.5}
                    fontWeight={900}
                    fill={PALETTE.ink}
                  >
                    OBJECTION
                  </text>
                </g>
              </svg>

              {/* Tiny Retiree Character nodding calmly beside "LOCAL OBJECTION" sign */}
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  bottom: 18,
                  zIndex: 14,
                }}
              >
                <EditorialCharacter
                  id="retiree"
                  mood={retireePointing ? "pointing" : "neutral"}
                  facing="right"
                  size={156}
                  theme={MARGINAL_THEME}
                  speechBubble={
                    showVeto2Stamp ? "Not on my street." : undefined
                  }
                  bubbleTone="paper"
                  delayFrames={showVeto2Stamp ? veto2Frame : 0}
                />
              </div>

              {/* Bold Oxblood VETOED Stamp #1 */}
              {showVeto1Stamp && (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "44%",
                    transform: "translate(-50%, -50%)",
                    opacity: veto1FadeOut,
                    zIndex: 24,
                    pointerEvents: "none",
                  }}
                >
                  <EditorialStamp
                    text="VETOED"
                    tone="danger"
                    angle={-11}
                    delayFrames={veto1Frame}
                    theme={MARGINAL_THEME}
                    size="lg"
                  />
                </div>
              )}

              {/* Bold Oxblood VETOED Stamp #2 */}
              {showVeto2Stamp && (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "43%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 25,
                    pointerEvents: "none",
                  }}
                >
                  <EditorialStamp
                    text="VETOED"
                    tone="danger"
                    angle={9}
                    delayFrames={veto2Frame}
                    theme={MARGINAL_THEME}
                    size="lg"
                  />
                </div>
              )}
            </div>

            {/* London Vertical Rent Thermometer */}
            <RentThermometer
              rentAmount={londonRent}
              deltaLabel={`+${londonPctGain}% SURGE`}
              statusTag={londonRent >= 2150 ? "RENT CRISIS" : "RISING FAST"}
              mode="rising"
              pulsePhase={frame}
            />
          </div>
        </div>

        {/* Center Brass VS Medallion Divider */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${(1 + 0.06 * rentHighlightPulse).toFixed(3)})`,
            width: 54,
            height: 54,
            borderRadius: "50%",
            backgroundColor: PALETTE.brass,
            border: `3px solid ${PALETTE.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 30,
            boxShadow: "0 4px 0 rgba(20,20,20,0.22)",
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 19,
              fontWeight: 900,
              color: PALETTE.paper,
              letterSpacing: "0.04em",
            }}
          >
            VS
          </span>
        </div>

        {/* ============================================================== */}
        {/* RIGHT HALF: GREATER TOKYO (BY-RIGHT NATIONAL ZONING)           */}
        {/* ============================================================== */}
        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.paperCard,
            border: `2.6px solid ${PALETTE.ink}`,
            borderRadius: 14,
            boxShadow: "6px 6px 0 rgba(20,20,20,0.12)",
            padding: "18px 20px 18px 20px",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Right Panel Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `2px solid ${PALETTE.paperRule}`,
              paddingBottom: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  fontWeight: 800,
                  color: PALETTE.forest,
                  letterSpacing: "0.11em",
                  textTransform: "uppercase",
                }}
              >
                NATIONAL STANDARD · AUTOMATIC APPROVAL
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 27,
                  fontWeight: 800,
                  color: PALETTE.ink,
                  marginTop: 2,
                }}
              >
                GREATER TOKYO
              </div>
            </div>

            {/* Lighting-up BY-RIGHT PERMIT ✓ Badge */}
            <div
              style={{
                padding: "7px 14px",
                borderRadius: 8,
                backgroundColor:
                  tokyoBadgeSpring > 0.1 ? PALETTE.forest : PALETTE.paperDeep,
                color:
                  tokyoBadgeSpring > 0.1 ? PALETTE.paper : PALETTE.muted,
                border: `2px solid ${PALETTE.forest}`,
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 900,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transform: `scale(${interpolate(tokyoBadgeSpring, [0, 1], [0.88, 1]).toFixed(3)})`,
                boxShadow:
                  tokyoBadgeSpring > 0.4
                    ? "0 0 0 4px rgba(15, 61, 46, 0.16)"
                    : "none",
              }}
            >
              BY-RIGHT PERMIT ✓
            </div>
          </div>

          {/* Right Body: Rising Tokyo Skyline + Steady Rent Thermometer */}
          <div
            style={{
              flex: 1,
              display: "flex",
              gap: 14,
              alignItems: "stretch",
              minHeight: 0,
            }}
          >
            {/* Tokyo Rising Skyline Canvas */}
            <div
              style={{
                flex: 1,
                position: "relative",
                backgroundColor: PALETTE.skyTint,
                border: `2px solid ${PALETTE.ink}`,
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              {/* Live Homes Counter Card */}
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  backgroundColor: PALETTE.paperCard,
                  border: `2px solid ${PALETTE.forest}`,
                  borderRadius: 8,
                  padding: "7px 14px",
                  zIndex: 15,
                  boxShadow: "3px 3px 0 rgba(15,61,46,0.18)",
                  textAlign: "right",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 10,
                    fontWeight: 800,
                    color: PALETTE.forest,
                    letterSpacing: "0.09em",
                  }}
                >
                  NEW HOMES BUILT / YR
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 900,
                    color: PALETTE.ink,
                    lineHeight: 1.1,
                  }}
                >
                  {tokyoHomesBuilt >= 140000
                    ? "140,000+"
                    : fmtComma(tokyoHomesBuilt)}
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: PALETTE.forestBright,
                      marginLeft: 4,
                    }}
                  >
                    / yr
                  </span>
                </div>
              </div>

              {/* Tokyo Rising Skyline SVG */}
              <svg
                viewBox="0 0 560 560"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMax slice"
                style={{ display: "block" }}
              >
                {/* Architectural grid lines */}
                {[110, 190, 270, 350, 430].map((y) => (
                  <line
                    key={y}
                    x1={0}
                    y1={y}
                    x2={560}
                    y2={y}
                    stroke="rgba(15,61,46,0.07)"
                    strokeWidth={1}
                  />
                ))}

                {/* Smoothly Sweeping Brass Construction Crane behind skyline */}
                <g opacity={0.92}>
                  <rect
                    x={268}
                    y={72}
                    width={18}
                    height={402}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  {[102, 142, 182, 222, 262, 302, 342, 382].map((my) => (
                    <line
                      key={my}
                      x1={268}
                      y1={my}
                      x2={286}
                      y2={my + 34}
                      stroke={PALETTE.ink}
                      strokeWidth={1.5}
                    />
                  ))}
                  {/* Crane Apex */}
                  <polygon
                    points="277,40 264,72 290,72"
                    fill={PALETTE.brassLight}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  <line
                    x1={277}
                    y1={42}
                    x2={54}
                    y2={76}
                    stroke={PALETTE.ink}
                    strokeWidth={1.8}
                  />
                  <line
                    x1={277}
                    y1={42}
                    x2={514}
                    y2={76}
                    stroke={PALETTE.ink}
                    strokeWidth={1.8}
                  />
                  {/* Wide Horizontal Jib */}
                  <rect
                    x={44}
                    y={74}
                    width={480}
                    height={14}
                    fill={PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  {/* Moving Trolley + Hoist Cable */}
                  <rect
                    x={tokyoCraneTrolleyX - 14}
                    y={87}
                    width={28}
                    height={10}
                    rx={2}
                    fill={PALETTE.ink}
                  />
                  <line
                    x1={tokyoCraneTrolleyX}
                    y1={97}
                    x2={tokyoCraneTrolleyX}
                    y2={97 + tokyoCraneCableLen}
                    stroke={PALETTE.ink}
                    strokeWidth={2}
                  />
                  {/* Small suspended girder beam */}
                  <rect
                    x={tokyoCraneTrolleyX - 18}
                    y={97 + tokyoCraneCableLen}
                    width={36}
                    height={8}
                    rx={2}
                    fill={PALETTE.forest}
                    stroke={PALETTE.ink}
                    strokeWidth={1.8}
                  />
                </g>

                {/* Ground Baseline */}
                <rect
                  x={0}
                  y={474}
                  width={560}
                  height={86}
                  fill={PALETTE.paperDeep}
                />
                <line
                  x1={0}
                  y1={474}
                  x2={560}
                  y2={474}
                  stroke={PALETTE.ink}
                  strokeWidth={3}
                />

                {/* 5 Crisp Geometric Cream-and-Forest-Green Apartment Towers */}
                {TOKYO_TOWERS.map((tower, tIdx) => {
                  const towerProg = clamp01(
                    (progress - tower.startP) / (tower.endP - tower.startP)
                  );
                  const storiesFloat = towerProg * tower.stories;
                  const groundY = 474;
                  const topComplete = towerProg >= 0.99;

                  return (
                    <g key={tIdx}>
                      {/* Render each story smoothly rising from bottom up */}
                      {Array.from({ length: tower.stories }).map((_, sIdx) => {
                        const storyProg = clamp01(storiesFloat - sIdx);
                        if (storyProg <= 0.01) return null;
                        const eased = easeOutCubic(storyProg);
                        const h = tower.storyH * eased;
                        const y = groundY - sIdx * tower.storyH - h;
                        const isLit = storyProg >= 0.88;
                        const isFresh = storyProg > 0.85 && storyProg < 1.0;

                        const cols = tower.width >= 90 ? 3 : 2;
                        const padX = 11;
                        const gapX = 9;
                        const winW =
                          (tower.width - padX * 2 - gapX * (cols - 1)) / cols;
                        const winH = Math.max(0, h - 18);

                        return (
                          <g key={sIdx}>
                            {/* Cream facade block */}
                            <rect
                              x={tower.x}
                              y={y}
                              width={tower.width}
                              height={h}
                              fill={tower.facadeTone}
                              stroke={PALETTE.ink}
                              strokeWidth={2.4}
                            />
                            {/* Forest-green floor slab / balcony trim */}
                            <rect
                              x={tower.x - 2}
                              y={y}
                              width={tower.width + 4}
                              height={Math.min(7, h)}
                              fill={PALETTE.forest}
                              stroke={PALETTE.ink}
                              strokeWidth={1.6}
                            />
                            {/* Windows lighting up brass gold upon story completion */}
                            {winH > 8 &&
                              Array.from({ length: cols }).map((__, cIdx) => {
                                const wx =
                                  tower.x + padX + cIdx * (winW + gapX);
                                // Subtle warm stagger across windows
                                const windowLit =
                                  isLit &&
                                  (storyProg >= 0.98 ||
                                    ((sIdx + cIdx + tIdx) % 2 === 0
                                      ? storyProg > 0.9
                                      : storyProg > 0.95));
                                return (
                                  <rect
                                    key={cIdx}
                                    x={wx}
                                    y={y + 11}
                                    width={winW}
                                    height={winH}
                                    rx={1.5}
                                    fill={
                                      windowLit
                                        ? PALETTE.brassLight
                                        : PALETTE.forestSoft
                                    }
                                    stroke={PALETTE.ink}
                                    strokeWidth={1.6}
                                  />
                                );
                              })}
                            {/* Fresh floor completion brass glint */}
                            {isFresh && (
                              <line
                                x1={tower.x - 6}
                                y1={y}
                                x2={tower.x + tower.width + 6}
                                y2={y}
                                stroke={PALETTE.brass}
                                strokeWidth={3}
                              />
                            )}
                          </g>
                        );
                      })}

                      {/* Ground-floor emerald entrance awning once first floor rises */}
                      {storiesFloat > 0.5 && (
                        <rect
                          x={tower.x + tower.width / 2 - 14}
                          y={groundY - 22}
                          width={28}
                          height={22}
                          fill={PALETTE.forest}
                          stroke={PALETTE.ink}
                          strokeWidth={2}
                        />
                      )}

                      {/* Rooftop crown details when building tops out */}
                      {topComplete && (
                        <g
                          transform={`translate(${tower.x}, ${groundY - tower.stories * tower.storyH})`}
                        >
                          <rect
                            x={-3}
                            y={-8}
                            width={tower.width + 6}
                            height={8}
                            fill={PALETTE.forest}
                            stroke={PALETTE.ink}
                            strokeWidth={2}
                          />
                          {tower.roofKind === "tank" && (
                            <g>
                              <rect
                                x={14}
                                y={-24}
                                width={22}
                                height={16}
                                rx={3}
                                fill={PALETTE.paperDeep}
                                stroke={PALETTE.ink}
                                strokeWidth={2}
                              />
                              <rect
                                x={46}
                                y={-18}
                                width={16}
                                height={10}
                                fill={PALETTE.brass}
                                stroke={PALETTE.ink}
                                strokeWidth={1.8}
                              />
                            </g>
                          )}
                          {tower.roofKind === "antenna" && (
                            <g>
                              <rect
                                x={tower.width / 2 - 14}
                                y={-22}
                                width={28}
                                height={14}
                                fill={PALETTE.forestMid}
                                stroke={PALETTE.ink}
                                strokeWidth={2}
                              />
                              <line
                                x1={tower.width / 2}
                                y1={-22}
                                x2={tower.width / 2}
                                y2={-46}
                                stroke={PALETTE.ink}
                                strokeWidth={2.4}
                              />
                              <circle
                                cx={tower.width / 2}
                                cy={-48}
                                r={3.5}
                                fill={PALETTE.brass}
                                stroke={PALETTE.ink}
                                strokeWidth={1.5}
                              />
                            </g>
                          )}
                          {tower.roofKind === "penthouse" && (
                            <rect
                              x={16}
                              y={-26}
                              width={tower.width - 32}
                              height={18}
                              fill={PALETTE.paperCard}
                              stroke={PALETTE.ink}
                              strokeWidth={2.2}
                            />
                          )}
                          {tower.roofKind === "solar" && (
                            <g>
                              <polygon
                                points="12,-8 22,-22 44,-22 34,-8"
                                fill={PALETTE.forestMid}
                                stroke={PALETTE.ink}
                                strokeWidth={1.8}
                              />
                              <polygon
                                points="42,-8 52,-22 74,-22 64,-8"
                                fill={PALETTE.forestMid}
                                stroke={PALETTE.ink}
                                strokeWidth={1.8}
                              />
                            </g>
                          )}
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Bottom Green Street Banner */}
              <div
                style={{
                  position: "absolute",
                  bottom: 12,
                  left: 14,
                  right: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "6px 12px",
                  borderRadius: 6,
                  backgroundColor: "rgba(15, 61, 46, 0.92)",
                  color: PALETTE.paper,
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                }}
              >
                <span>5 MIXED-USE TOWERS UNDER CONSTRUCTION</span>
                <span style={{ color: PALETTE.brassLight }}>0 LOCAL VETOES</span>
              </div>
            </div>

            {/* Tokyo Vertical Rent Thermometer (Steady Calm Forest Green) */}
            <RentThermometer
              rentAmount={tokyoRent}
              deltaLabel="FLAT FOR 25 YRS"
              statusTag="STABLE RENTS"
              mode="flat"
              pulsePhase={frame}
            />
          </div>
        </div>
      </div>
    </MarginalChromeFrame>
  );
};

// ============================================================================
// COMPONENT 2: MoneyFlowSimulator
// "Where Every Pound Actually Flows When You Buy a House"
// ============================================================================

// Pipe path definitions in 1760 x 730 SVG schematic space
const PIPE_BUYER_TO_JUNCTION: PathSegment[] = [
  { kind: "line", from: { x: 325, y: 405 }, to: { x: 675, y: 405 }, weight: 350 },
];

const PIPE_BANK_TO_JUNCTION: PathSegment[] = [
  { kind: "line", from: { x: 675, y: 215 }, to: { x: 675, y: 318 }, weight: 103 },
  {
    kind: "cubic",
    p0: { x: 675, y: 318 },
    p1: { x: 675, y: 382 },
    p2: { x: 690, y: 405 },
    p3: { x: 755, y: 405 },
    weight: 120,
  },
];

const PIPE_MAIN_TRUNK_TO_VAULT: PathSegment[] = [
  { kind: "line", from: { x: 675, y: 405 }, to: { x: 1335, y: 405 }, weight: 660 },
];

const PIPE_VALVE_TO_TREASURY: PathSegment[] = [
  { kind: "line", from: { x: 960, y: 405 }, to: { x: 960, y: 556 }, weight: 151 },
];

export const MoneyFlowSimulator: React.FC<SimulatorSceneProps> = ({
  data,
  durationFrames,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const totalFrames = Math.max(90, durationFrames ?? durationInFrames ?? 360);
  const progress = clamp01(frame / totalFrames);

  // Synced milestones across the plumbing flow
  const bankStartFrame = resolveWordFrame(
    wordTimings,
    ["mortgage", "bank", "leverage", "credit", "loan"],
    0.16,
    totalFrames,
    fps,
    0.08,
    0.3
  );
  const valveOpenFrame = Math.max(
    bankStartFrame + Math.round(totalFrames * 0.14),
    resolveWordFrame(
      wordTimings,
      ["stamp", "duty", "tax", "treasury", "valve", "penalty"],
      0.38,
      totalFrames,
      fps,
      0.26,
      0.56
    )
  );
  const cgtBadgeFrame = Math.max(
    valveOpenFrame + Math.round(totalFrames * 0.2),
    resolveWordFrame(
      wordTimings,
      ["seller", "vault", "capital", "gains", "windfall", "taxfree"],
      0.7,
      totalFrames,
      fps,
      0.55,
      0.8
    )
  );
  const stampSlamFrame = Math.min(
    Math.round(totalFrames * 0.88),
    cgtBadgeFrame + Math.round(totalFrames * 0.08)
  );

  // Node 1: Buyer Savings drains £100,000 -> £0 continuously
  const buyerDrainProg = clamp01(
    interpolate(progress, [0.04, 0.84], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    })
  );
  const buyerRemaining = Math.round(100000 * (1 - buyerDrainProg));
  const buyerLiquidLevel = Math.max(0.05, 1 - buyerDrainProg * 0.94);

  // Node 2: Mortgage Bank (5x Leverage) adds +£382,500
  const bankActive = frame >= bankStartFrame;
  const bankFlowProg = clamp01(
    interpolate(
      frame,
      [bankStartFrame, Math.round(totalFrames * 0.88)],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    )
  );
  const bankCreditIssued = Math.round(382500 * bankFlowProg);
  const bankEnterSpring = bankActive
    ? spring({
        frame: frame - bankStartFrame,
        fps,
        config: { damping: 14, stiffness: 180 },
      })
    : 0;

  // Node 3: Stamp Duty Tax Valve rotates physically open mid-scene
  const valveSpring =
    frame >= valveOpenFrame
      ? spring({
          frame: frame - valveOpenFrame,
          fps,
          config: { damping: 10, stiffness: 190, mass: 0.75 },
        })
      : 0;
  const valveAngleDeg = interpolate(valveSpring, [0, 1], [0, -78]);
  const valveOpen = valveSpring > 0.25;

  const treasuryFillProg = clamp01(
    interpolate(
      frame,
      [valveOpenFrame + 6, Math.round(totalFrames * 0.88)],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      }
    )
  );
  const stampDutyCollected = Math.round(10000 * treasuryFillProg);

  // Node 4: Seller Tax-Free Vault fills £0 -> £450,000
  const vaultFillProg = clamp01(
    interpolate(
      frame,
      [Math.round(totalFrames * 0.14), Math.round(totalFrames * 0.9)],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    )
  );
  const sellerReceived = Math.round(450000 * vaultFillProg);
  const vaultWheelDeg = frame * 1.45;

  const cgtBadgeSpring =
    frame >= cgtBadgeFrame
      ? spring({
          frame: frame - cgtBadgeFrame,
          fps,
          config: { damping: 12, stiffness: 210, mass: 0.72 },
        })
      : 0;

  const headline =
    typeof data?.headline === "string"
      ? data.headline
      : "Where Every Pound Actually Flows When You Buy a House";

  // Continuous particle stream speed (cycles per second)
  const flowTime = frame / Math.max(1, fps);

  return (
    <MarginalChromeFrame
      chapterPill="• LIVE FLOW · FOLLOW THE MONEY"
      pillTone="brass"
      progress={progress}
      footerLeft="SIMULATION 02 · £450,000 UK PROPERTY TRANSACTION PLUMBING"
      footerRight="CREDIT CREATION · STAMP DUTY · TAX-FREE EQUITY"
    >
      {/* Title & Live Legend Bar */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          right: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 700,
              color: PALETTE.ink,
              letterSpacing: "-0.015em",
              lineHeight: 1.1,
            }}
          >
            {headline}
          </div>
        </div>

        {/* Color-Coded Stream Legend */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: PALETTE.paperCard,
            border: `2px solid ${PALETTE.ink}`,
            borderRadius: 9,
            padding: "8px 16px",
            boxShadow: "3px 3px 0 rgba(20,20,20,0.1)",
          }}
        >
          {[
            { label: "BUYER CASH", color: PALETTE.brassLight },
            { label: "BANK CREDIT", color: PALETTE.forestBright },
            { label: "STAMP DUTY", color: PALETTE.oxblood },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", alignItems: "center", gap: 7 }}
            >
              <span
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: "50%",
                  backgroundColor: item.color,
                  border: `1.8px solid ${PALETTE.ink}`,
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: PALETTE.ink,
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Plumbing Schematic Stage */}
      <div
        style={{
          position: "absolute",
          top: 152,
          left: 56,
          right: 56,
          bottom: 58,
          backgroundColor: PALETTE.paperCard,
          border: `2.6px solid ${PALETTE.ink}`,
          borderRadius: 16,
          boxShadow: "7px 7px 0 rgba(20,20,20,0.12)",
          overflow: "hidden",
        }}
      >
        {/* Inner blueprint sub-grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(20,20,20,0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(20,20,20,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "36px 36px",
            pointerEvents: "none",
          }}
        />

        {/* Full-Stage SVG Plumbing Network (viewBox 1760 x 820) */}
        <svg
          viewBox="0 0 1760 820"
          width="100%"
          height="100%"
          style={{ display: "block", position: "relative", zIndex: 2 }}
        >
          {/* ============================================================ */}
          {/* LAYER 1: THICK CHARCOAL-OUTLINED PIPES & FLANGED JOINTS      */}
          {/* ============================================================ */}

          {/* Pipe 1: Buyer Savings -> Bank Merge Junction */}
          <g>
            <path
              d="M 325 405 L 675 405"
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth={44}
              strokeLinecap="butt"
            />
            <path
              d="M 325 405 L 675 405"
              fill="none"
              stroke="#E9DEC6"
              strokeWidth={34}
              strokeLinecap="butt"
            />
            {/* Animated dashed flow center highlight */}
            <path
              d="M 332 405 L 668 405"
              fill="none"
              stroke={PALETTE.brass}
              strokeWidth={4}
              strokeDasharray="16 18"
              strokeDashoffset={-frame * 3.4}
              opacity={0.55}
            />
          </g>

          {/* Pipe 2: Mortgage Bank (5x Leverage) -> Curved Brass Trunk Merge */}
          <g>
            <path
              d="M 675 215 L 675 318 C 675 382 690 405 755 405"
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth={56}
              strokeLinecap="round"
            />
            <path
              d="M 675 215 L 675 318 C 675 382 690 405 755 405"
              fill="none"
              stroke={bankActive ? PALETTE.brassLight : "#DDD5C4"}
              strokeWidth={44}
              strokeLinecap="round"
            />
            {bankActive && (
              <path
                d="M 675 220 L 675 318 C 675 382 690 405 755 405"
                fill="none"
                stroke={PALETTE.forest}
                strokeWidth={5}
                strokeDasharray="18 16"
                strokeDashoffset={-frame * 4.5}
                opacity={0.65}
              />
            )}
          </g>

          {/* Pipe 3: Combined High-Pressure Trunk -> Seller Vault */}
          <g>
            <path
              d="M 675 405 L 1345 405"
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth={56}
              strokeLinecap="butt"
            />
            <path
              d="M 675 405 L 1345 405"
              fill="none"
              stroke="#DCEAE4"
              strokeWidth={44}
              strokeLinecap="butt"
            />
            <path
              d="M 685 405 L 1335 405"
              fill="none"
              stroke={PALETTE.forestBright}
              strokeWidth={5}
              strokeDasharray="20 18"
              strokeDashoffset={-frame * 4.8}
              opacity={0.65}
            />
          </g>

          {/* Pipe 4: Downward Oxblood Tax Branch -> HM Treasury Bucket */}
          <g>
            <path
              d="M 960 405 L 960 564"
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth={38}
              strokeLinecap="butt"
            />
            <path
              d="M 960 405 L 960 564"
              fill="none"
              stroke={valveOpen ? PALETTE.oxbloodSoft : "#E5DFD2"}
              strokeWidth={28}
              strokeLinecap="butt"
            />
            {valveOpen && (
              <path
                d="M 960 420 L 960 560"
                fill="none"
                stroke={PALETTE.oxblood}
                strokeWidth={4.5}
                strokeDasharray="14 14"
                strokeDashoffset={-frame * 4.2}
                opacity={0.75}
              />
            )}
          </g>

          {/* Flanged Pipe Collars with Brass Bolts */}
          {[
            { x: 332, y: 405, vertical: true, h: 58 },
            { x: 616, y: 405, vertical: true, h: 58 },
            { x: 785, y: 405, vertical: true, h: 70 },
            { x: 1326, y: 405, vertical: true, h: 70 },
            { x: 675, y: 228, vertical: false, h: 70 },
            { x: 960, y: 546, vertical: false, h: 52 },
          ].map((flange, idx) =>
            flange.vertical ? (
              <g key={idx}>
                <rect
                  x={flange.x - 8}
                  y={flange.y - flange.h / 2}
                  width={16}
                  height={flange.h}
                  rx={3}
                  fill={PALETTE.brass}
                  stroke={PALETTE.ink}
                  strokeWidth={2.5}
                />
                <circle
                  cx={flange.x}
                  cy={flange.y - flange.h / 2 + 8}
                  r={2.8}
                  fill={PALETTE.ink}
                />
                <circle
                  cx={flange.x}
                  cy={flange.y + flange.h / 2 - 8}
                  r={2.8}
                  fill={PALETTE.ink}
                />
              </g>
            ) : (
              <g key={idx}>
                <rect
                  x={flange.x - flange.h / 2}
                  y={flange.y - 8}
                  width={flange.h}
                  height={16}
                  rx={3}
                  fill={PALETTE.brass}
                  stroke={PALETTE.ink}
                  strokeWidth={2.5}
                />
                <circle
                  cx={flange.x - flange.h / 2 + 8}
                  cy={flange.y}
                  r={2.8}
                  fill={PALETTE.ink}
                />
                <circle
                  cx={flange.x + flange.h / 2 - 8}
                  cy={flange.y}
                  r={2.8}
                  fill={PALETTE.ink}
                />
              </g>
            )
          )}

          {/* ============================================================ */}
          {/* LAYER 2: LIVE ANIMATED CASH / COIN PACKET STREAMS            */}
          {/* ============================================================ */}

          {/* Stream A: Golden Buyer Savings Coin Packets */}
          {Array.from({ length: 7 }).map((_, i) => {
            const t = (flowTime * 0.58 + i / 7) % 1;
            const pt = sampleSegments(PIPE_BUYER_TO_JUNCTION, t);
            return (
              <g key={`buyer-coin-${i}`} transform={`translate(${pt.x}, ${pt.y})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={12.5}
                  fill={PALETTE.brassLight}
                  stroke={PALETTE.ink}
                  strokeWidth={2.2}
                />
                <text
                  x={0}
                  y={4.5}
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize={13}
                  fontWeight={900}
                  fill={PALETTE.ink}
                >
                  £
                </text>
              </g>
            );
          })}

          {/* Stream B: Massive Bank Credit Brass-and-Emerald Packets */}
          {bankActive &&
            Array.from({ length: 8 }).map((_, i) => {
              const t = (flowTime * 0.72 + i / 8) % 1;
              const pt = sampleSegments(PIPE_BANK_TO_JUNCTION, t);
              const isGreen = i % 2 === 0;
              return (
                <g key={`bank-coin-${i}`} transform={`translate(${pt.x}, ${pt.y})`}>
                  <rect
                    x={-15}
                    y={-11}
                    width={30}
                    height={22}
                    rx={5}
                    fill={isGreen ? PALETTE.forestBright : PALETTE.brass}
                    stroke={PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  <text
                    x={0}
                    y={4.5}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={12.5}
                    fontWeight={900}
                    fill={PALETTE.paper}
                  >
                    £
                  </text>
                </g>
              );
            })}

          {/* Stream C: Combined Green + Brass Stream into Seller Vault */}
          {Array.from({ length: 12 }).map((_, i) => {
            const t = (flowTime * 0.62 + i / 12) % 1;
            const pt = sampleSegments(PIPE_MAIN_TRUNK_TO_VAULT, t);
            // Alternate green credit & golden buyer coin packets
            const isGold = i % 3 === 0;
            const yJitter = ((i % 3) - 1) * 5;
            return (
              <g
                key={`trunk-coin-${i}`}
                transform={`translate(${pt.x}, ${pt.y + yJitter})`}
              >
                {isGold ? (
                  <>
                    <circle
                      cx={0}
                      cy={0}
                      r={13}
                      fill={PALETTE.brassLight}
                      stroke={PALETTE.ink}
                      strokeWidth={2.2}
                    />
                    <text
                      x={0}
                      y={4.5}
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize={13}
                      fontWeight={900}
                      fill={PALETTE.ink}
                    >
                      £
                    </text>
                  </>
                ) : (
                  <>
                    <rect
                      x={-16}
                      y={-11}
                      width={32}
                      height={22}
                      rx={5}
                      fill={PALETTE.forest}
                      stroke={PALETTE.ink}
                      strokeWidth={2.2}
                    />
                    <text
                      x={0}
                      y={4.5}
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize={12.5}
                      fontWeight={900}
                      fill={PALETTE.brassLight}
                    >
                      £
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Stream D: Red Oxblood Tax Packets splitting down into HM Treasury */}
          {valveOpen &&
            Array.from({ length: 5 }).map((_, i) => {
              const t = (flowTime * 0.9 + i / 5) % 1;
              const pt = sampleSegments(PIPE_VALVE_TO_TREASURY, t);
              return (
                <g key={`tax-coin-${i}`} transform={`translate(${pt.x}, ${pt.y})`}>
                  <circle
                    cx={0}
                    cy={0}
                    r={11.5}
                    fill={PALETTE.oxblood}
                    stroke={PALETTE.ink}
                    strokeWidth={2.2}
                  />
                  <text
                    x={0}
                    y={4}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize={12}
                    fontWeight={900}
                    fill={PALETTE.paper}
                  >
                    £
                  </text>
                </g>
              );
            })}

          {/* ============================================================ */}
          {/* NODE 1 (LEFT): BUYER SAVINGS DRAINING TANK                   */}
          {/* ============================================================ */}
          <g transform="translate(52, 225)">
            {/* Card frame */}
            <rect
              x={0}
              y={0}
              width={276}
              height={372}
              rx={12}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={3}
            />
            {/* Header band */}
            <rect
              x={0}
              y={0}
              width={276}
              height={54}
              rx={10}
              fill={PALETTE.ink}
            />
            <rect x={0} y={40} width={276} height={14} fill={PALETTE.ink} />
            <text
              x={138}
              y={24}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11.5}
              fontWeight={800}
              fill={PALETTE.brassLight}
              letterSpacing="1.6"
            >
              NODE 01 · OUTFLOW
            </text>
            <text
              x={138}
              y={44}
              textAnchor="middle"
              fontFamily={FONT_DISPLAY}
              fontSize={20}
              fontWeight={800}
              fill={PALETTE.paper}
            >
              BUYER SAVINGS
            </text>

            {/* Cutaway Glass Liquid Tank */}
            <g transform="translate(34, 74)">
              <clipPath id={`buyer-tank-clip-${uid}`}>
                <rect x={0} y={0} width={208} height={198} rx={10} />
              </clipPath>

              <rect
                x={0}
                y={0}
                width={208}
                height={198}
                rx={10}
                fill={PALETTE.paperDeep}
                stroke={PALETTE.ink}
                strokeWidth={2.6}
              />

              {/* Draining golden savings liquid + coin ripples */}
              <g clipPath={`url(#buyer-tank-clip-${uid})`}>
                {(() => {
                  const liqH = 198 * buyerLiquidLevel;
                  const topY = 198 - liqH;
                  const waveY = Math.sin(frame * 0.22) * 4;
                  return (
                    <>
                      <path
                        d={`M 0 ${topY + waveY} Q 52 ${topY - waveY - 5} 104 ${topY + waveY} T 208 ${topY - waveY} L 208 205 L 0 205 Z`}
                        fill={PALETTE.brassLight}
                      />
                      <rect
                        x={0}
                        y={topY + 14}
                        width={208}
                        height={200}
                        fill={PALETTE.brass}
                        opacity={0.35}
                      />
                      {/* Horizontal gold coin strata */}
                      {[40, 76, 112, 148, 178].map(
                        (cy) =>
                          cy > topY + 12 && (
                            <line
                              key={cy}
                              x1={14}
                              y1={cy}
                              x2={194}
                              y2={cy}
                              stroke={PALETTE.brassDeep}
                              strokeWidth={2}
                              strokeDasharray="18 10"
                              opacity={0.45}
                            />
                          )
                      )}
                    </>
                  );
                })()}
              </g>

              {/* Tank measurement tick lines */}
              {[0.25, 0.5, 0.75].map((r) => (
                <line
                  key={r}
                  x1={0}
                  y1={198 * r}
                  x2={18}
                  y2={198 * r}
                  stroke={PALETTE.ink}
                  strokeWidth={2}
                />
              ))}

              {/* Glass border overlay */}
              <rect
                x={0}
                y={0}
                width={208}
                height={198}
                rx={10}
                fill="none"
                stroke={PALETTE.ink}
                strokeWidth={2.6}
              />
            </g>

            {/* Live Ticking Tank Counter */}
            <text
              x={138}
              y={308}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={30}
              fontWeight={900}
              fill={PALETTE.ink}
            >
              {fmtGBP(buyerRemaining)}
            </text>
            <text
              x={138}
              y={330}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={12}
              fontWeight={800}
              fill={PALETTE.brassDeep}
              letterSpacing="0.8"
            >
              DEPOSIT + FEES DRAINING ({Math.round(buyerDrainProg * 100)}%)
            </text>
            <text
              x={138}
              y={352}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11}
              fontWeight={700}
              fill={PALETTE.muted}
            >
              STARTED AT £100,000 CASH
            </text>
          </g>

          {/* ============================================================ */}
          {/* NODE 2 (TOP CENTER): MORTGAGE BANK (5x LEVERAGE)             */}
          {/* ============================================================ */}
          <g
            transform={`translate(474, 24) scale(${(0.95 + 0.05 * bankEnterSpring).toFixed(4)})`}
            style={{ transformOrigin: "675px 120px" }}
          >
            {/* Classical Pediment Roof */}
            <polygon
              points="201,0 14,34 388,34"
              fill={PALETTE.forest}
              stroke={PALETTE.ink}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <rect
              x={22}
              y={34}
              width={358}
              height={162}
              rx={8}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={3}
            />
            {/* Decorative classical side columns */}
            <rect
              x={34}
              y={44}
              width={14}
              height={142}
              fill={PALETTE.paperDeep}
              stroke={PALETTE.ink}
              strokeWidth={2}
            />
            <rect
              x={354}
              y={44}
              width={14}
              height={142}
              fill={PALETTE.paperDeep}
              stroke={PALETTE.ink}
              strokeWidth={2}
            />

            {/* 5x Leverage Pill */}
            <rect
              x={124}
              y={46}
              width={154}
              height={24}
              rx={12}
              fill={PALETTE.brassSoft}
              stroke={PALETTE.brass}
              strokeWidth={2}
            />
            <text
              x={201}
              y={62.5}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11.5}
              fontWeight={900}
              fill={PALETTE.brassDeep}
              letterSpacing="1"
            >
              5× BANK LEVERAGE
            </text>

            <text
              x={201}
              y={94}
              textAnchor="middle"
              fontFamily={FONT_DISPLAY}
              fontSize={23}
              fontWeight={800}
              fill={PALETTE.ink}
            >
              MORTGAGE BANK
            </text>

            {/* Live Created Bank Credit Readout */}
            <rect
              x={68}
              y={108}
              width={266}
              height={48}
              rx={8}
              fill={PALETTE.forestSoft}
              stroke={PALETTE.forest}
              strokeWidth={2.2}
            />
            <text
              x={201}
              y={141}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={28}
              fontWeight={900}
              fill={PALETTE.forest}
            >
              +{fmtGBP(bankCreditIssued)}
            </text>

            <text
              x={201}
              y={178}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11.5}
              fontWeight={800}
              fill={PALETTE.muted}
              letterSpacing="0.8"
            >
              NEW BANK CREDIT CREATED INTO FLOW
            </text>
          </g>

          {/* Bank Merge Junction Medallion */}
          <g transform="translate(675, 405)">
            <circle
              cx={0}
              cy={0}
              r={34}
              fill={PALETTE.brass}
              stroke={PALETTE.ink}
              strokeWidth={3}
            />
            <circle
              cx={0}
              cy={0}
              r={22}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={2}
            />
            <text
              x={0}
              y={6}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={19}
              fontWeight={900}
              fill={PALETTE.ink}
            >
              +
            </text>
          </g>

          {/* ============================================================ */}
          {/* NODE 3 (MIDDLE JUNCTION): ANIMATED STAMP DUTY TAX VALVE      */}
          {/* ============================================================ */}
          <g transform="translate(960, 405)">
            {/* Valve Housing Collar */}
            <rect
              x={-48}
              y={-42}
              width={96}
              height={84}
              rx={12}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={3}
            />
            {/* Status Indicator LED */}
            <circle
              cx={30}
              cy={-24}
              r={7}
              fill={valveOpen ? PALETTE.oxblood : PALETTE.brass}
              stroke={PALETTE.ink}
              strokeWidth={1.8}
            />

            {/* Top Valve Stem + Rotating Red Handle Lever */}
            <rect
              x={-8}
              y={-72}
              width={16}
              height={30}
              fill={PALETTE.steel}
              stroke={PALETTE.ink}
              strokeWidth={2.4}
            />
            <g transform={`translate(0, -72) rotate(${valveAngleDeg.toFixed(1)})`}>
              {/* Valve lever bar */}
              <rect
                x={-6}
                y={-10}
                width={86}
                height={18}
                rx={9}
                fill={PALETTE.oxblood}
                stroke={PALETTE.ink}
                strokeWidth={2.6}
              />
              {/* Lever grip cap */}
              <rect
                x={58}
                y={-12}
                width={26}
                height={22}
                rx={6}
                fill={PALETTE.oxbloodDeep}
                stroke={PALETTE.ink}
                strokeWidth={2.2}
              />
              {/* Pivot bolt */}
              <circle
                cx={0}
                cy={-1}
                r={12}
                fill={PALETTE.brassLight}
                stroke={PALETTE.ink}
                strokeWidth={2.6}
              />
              <circle cx={0} cy={-1} r={4} fill={PALETTE.ink} />
            </g>

            {/* Label plaque above valve */}
            <g transform="translate(0, -138)">
              <rect
                x={-114}
                y={-22}
                width={228}
                height={48}
                rx={8}
                fill={valveOpen ? PALETTE.oxblood : PALETTE.ink}
                stroke={PALETTE.ink}
                strokeWidth={2.4}
              />
              <text
                x={0}
                y={-2}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={12.5}
                fontWeight={900}
                fill={PALETTE.paper}
                letterSpacing="1"
              >
                STAMP DUTY TAX VALVE
              </text>
              <text
                x={0}
                y={16}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={11}
                fontWeight={800}
                fill={valveOpen ? PALETTE.brassLight : PALETTE.steelLight}
              >
                {valveOpen ? "● OPEN — SKIMMING CASH" : "○ STANDBY"}
              </text>
            </g>

            {/* Internal mechanical gate icon */}
            <circle
              cx={0}
              cy={0}
              r={20}
              fill={valveOpen ? PALETTE.oxbloodSoft : PALETTE.paperDeep}
              stroke={PALETTE.ink}
              strokeWidth={2.4}
            />
            <line
              x1={-12}
              y1={0}
              x2={12}
              y2={0}
              stroke={valveOpen ? PALETTE.oxblood : PALETTE.ink}
              strokeWidth={3.5}
              transform={`rotate(${(valveSpring * 90).toFixed(1)})`}
            />
          </g>

          {/* HM TREASURY (STAMP DUTY) BUCKET BELOW VALVE */}
          <g transform="translate(808, 562)">
            <rect
              x={0}
              y={0}
              width={304}
              height={224}
              rx={12}
              fill={PALETTE.paperCard}
              stroke={PALETTE.oxblood}
              strokeWidth={3}
            />

            {/* Rising Oxblood Fill inside Treasury Bucket */}
            <clipPath id={`treasury-fill-clip-${uid}`}>
              <rect x={4} y={4} width={296} height={216} rx={9} />
            </clipPath>
            <g clipPath={`url(#treasury-fill-clip-${uid})`}>
              <rect
                x={0}
                y={224 - treasuryFillProg * 145}
                width={304}
                height={155}
                fill={PALETTE.oxbloodSoft}
              />
              {treasuryFillProg > 0.03 && (
                <line
                  x1={0}
                  y1={224 - treasuryFillProg * 145}
                  x2={304}
                  y2={224 - treasuryFillProg * 145}
                  stroke={PALETTE.oxblood}
                  strokeWidth={3}
                />
              )}
            </g>

            {/* Moving Penalty Tag */}
            <rect
              x={74}
              y={14}
              width={156}
              height={24}
              rx={12}
              fill={PALETTE.oxblood}
              stroke={PALETTE.ink}
              strokeWidth={1.8}
            />
            <text
              x={152}
              y={30}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11.5}
              fontWeight={900}
              fill={PALETTE.paper}
              letterSpacing="1"
            >
              MOVING PENALTY
            </text>

            <text
              x={152}
              y={70}
              textAnchor="middle"
              fontFamily={FONT_DISPLAY}
              fontSize={21}
              fontWeight={800}
              fill={PALETTE.ink}
            >
              HM TREASURY
            </text>
            <text
              x={152}
              y={90}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11.5}
              fontWeight={800}
              fill={PALETTE.muted}
              letterSpacing="1"
            >
              STAMP DUTY LAND TAX
            </text>

            {/* Live Ticking Treasury Counter */}
            <text
              x={152}
              y={154}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={40}
              fontWeight={900}
              fill={PALETTE.oxblood}
            >
              {fmtGBP(stampDutyCollected)}
            </text>
            <text
              x={152}
              y={192}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11}
              fontWeight={800}
              fill={PALETTE.oxbloodDeep}
            >
              PAID UPFRONT JUST TO MOVE
            </text>
          </g>

          {/* ============================================================ */}
          {/* NODE 4 (RIGHT): SELLER TAX-FREE VAULT                        */}
          {/* ============================================================ */}
          <g transform="translate(1338, 128)">
            {/* Classical Vault Pediment Crown */}
            <polygon
              points="188,0 8,42 368,42"
              fill={PALETTE.forest}
              stroke={PALETTE.ink}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <rect
              x={14}
              y={42}
              width={348}
              height={556}
              rx={12}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={3.2}
            />

            {/* Header Bar */}
            <rect
              x={14}
              y={42}
              width={348}
              height={66}
              fill={PALETTE.forest}
              stroke={PALETTE.ink}
              strokeWidth={3}
            />
            <text
              x={188}
              y={68}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={11.5}
              fontWeight={800}
              fill={PALETTE.brassLight}
              letterSpacing="1.6"
            >
              NODE 04 · FINAL DESTINATION
            </text>
            <text
              x={188}
              y={94}
              textAnchor="middle"
              fontFamily={FONT_DISPLAY}
              fontSize={23}
              fontWeight={800}
              fill={PALETTE.paper}
            >
              SELLER TAX-FREE VAULT
            </text>

            {/* Vault Chamber Fill Meter */}
            <g transform="translate(42, 130)">
              <clipPath id={`vault-chamber-clip-${uid}`}>
                <rect x={0} y={0} width={292} height={240} rx={12} />
              </clipPath>
              <rect
                x={0}
                y={0}
                width={292}
                height={240}
                rx={12}
                fill={PALETTE.paperDeep}
                stroke={PALETTE.ink}
                strokeWidth={2.8}
              />

              {/* Rising Green & Brass Wealth Level */}
              <g clipPath={`url(#vault-chamber-clip-${uid})`}>
                <rect
                  x={0}
                  y={240 - vaultFillProg * 218}
                  width={292}
                  height={230}
                  fill={PALETTE.forestSoft}
                />
                <rect
                  x={0}
                  y={240 - vaultFillProg * 218}
                  width={292}
                  height={10}
                  fill={PALETTE.brass}
                />
              </g>

              {/* Rotating Classical Brass Safe Wheel */}
              <g transform={`translate(146, 120) rotate(${vaultWheelDeg.toFixed(1)})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={66}
                  fill="none"
                  stroke={PALETTE.forest}
                  strokeWidth={10}
                  opacity={0.22}
                />
                <circle
                  cx={0}
                  cy={0}
                  r={58}
                  fill="none"
                  stroke={PALETTE.brass}
                  strokeWidth={6}
                />
                <circle
                  cx={0}
                  cy={0}
                  r={58}
                  fill="none"
                  stroke={PALETTE.ink}
                  strokeWidth={2.2}
                />
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <line
                    key={deg}
                    x1={0}
                    y1={0}
                    x2={56 * Math.cos((deg * Math.PI) / 180)}
                    y2={56 * Math.sin((deg * Math.PI) / 180)}
                    stroke={PALETTE.ink}
                    strokeWidth={4}
                  />
                ))}
                <circle
                  cx={0}
                  cy={0}
                  r={18}
                  fill={PALETTE.brassLight}
                  stroke={PALETTE.ink}
                  strokeWidth={2.6}
                />
              </g>

              {/* Border overlay */}
              <rect
                x={0}
                y={0}
                width={292}
                height={240}
                rx={12}
                fill="none"
                stroke={PALETTE.ink}
                strokeWidth={2.8}
              />
            </g>

            {/* Live Seller Counter (£0 -> £450,000) */}
            <text
              x={188}
              y={426}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={44}
              fontWeight={900}
              fill={PALETTE.forest}
            >
              {fmtGBP(sellerReceived)}
            </text>
            <text
              x={188}
              y={452}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize={12}
              fontWeight={800}
              fill={PALETTE.muted}
              letterSpacing="1"
            >
              PRIMARY RESIDENCE SALE PROCEEDS
            </text>

            {/* Brass £0 CAPITAL GAINS TAX Badge */}
            <g
              transform={`translate(188, 502) scale(${cgtBadgeSpring.toFixed(4)})`}
              opacity={clamp01(cgtBadgeSpring)}
            >
              <rect
                x={-140}
                y={-26}
                width={280}
                height={52}
                rx={10}
                fill={PALETTE.brassSoft}
                stroke={PALETTE.brass}
                strokeWidth={3}
              />
              <text
                x={0}
                y={6}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={16.5}
                fontWeight={900}
                fill={PALETTE.brassDeep}
                letterSpacing="1"
              >
                £0 CAPITAL GAINS TAX
              </text>
            </g>
          </g>
        </svg>

        {/* Final EditorialStamp ("TAX-FREE WINDFALL") slamming onto Seller Vault */}
        {frame >= stampSlamFrame && (
          <div
            style={{
              position: "absolute",
              right: 84,
              bottom: 66,
              zIndex: 25,
              pointerEvents: "none",
            }}
          >
            <EditorialStamp
              text="TAX-FREE WINDFALL"
              tone="brass"
              angle={-7}
              delayFrames={stampSlamFrame}
              theme={MARGINAL_THEME}
              size="md"
            />
          </div>
        )}
      </div>
    </MarginalChromeFrame>
  );
};

// ============================================================================
// COMPONENT 3: CameraPanStage
// Vox-Style Smooth 2.5D Virtual Camera Choreography (2400px Logical Stage)
// ============================================================================

export const CameraPanStage: React.FC<SimulatorSceneProps> = ({
  data,
  durationFrames,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const totalFrames = Math.max(90, durationFrames ?? durationInFrames ?? 360);
  const progress = clamp01(frame / totalFrames);

  // Camera phase timing (with optional word-sync override for pan start)
  const panStartP = Math.min(
    0.34,
    Math.max(
      0.22,
      resolveWordFrame(
        wordTimings,
        ["fix", "solution", "three", "part", "answer", "first"],
        0.28,
        totalFrames,
        fps,
        0.22,
        0.34
      ) / totalFrames
    )
  );
  const panEndP = Math.min(0.46, panStartP + 0.12);
  const pullbackStartP = 0.68;
  const pullbackEndP = 0.8;

  // Compute smooth virtual camera focal point (wx, wy) & zoom (camScale)
  // Stage logical space: 2400 x 1080
  // - Homebuyer stands at wx=450
  // - Economist stands at wx=1185, facing right toward WhiteboardProp
  // - WhiteboardProp sits at wx=1380..2060 (center wx=1720)
  let focusX: number;
  let focusY: number;
  let camScale: number;
  let cameraLabel: string;

  if (progress < panStartP) {
    // Phase 1 (0% – 28%): Zoomed in (scale ~1.24) on homebuyer on the left
    const t = clamp01(progress / Math.max(0.01, panStartP));
    focusX = interpolate(t, [0, 1], [470, 505]);
    focusY = interpolate(t, [0, 1], [545, 530]);
    camScale = interpolate(t, [0, 1], [1.22, 1.25]);
    cameraLabel = "CAM 01 · CLOSE-UP";
  } else if (progress < panEndP) {
    // Cinematic pan transition from Homebuyer -> Economist + Whiteboard
    const t = easeInOutCubic((progress - panStartP) / (panEndP - panStartP));
    focusX = interpolate(t, [0, 1], [505, 1650]);
    focusY = interpolate(t, [0, 1], [530, 520]);
    camScale = interpolate(t, [0, 1], [1.25, 1.19]);
    cameraLabel = "CAM 02 · BRIEFING PAN";
  } else if (progress < pullbackStartP) {
    // Phase 2 Hold (38% – 68%): Slow documentary drift while bullets reveal
    const t = clamp01(
      (progress - panEndP) / Math.max(0.01, pullbackStartP - panEndP)
    );
    focusX = interpolate(t, [0, 1], [1650, 1675]);
    focusY = interpolate(t, [0, 1], [520, 515]);
    camScale = interpolate(t, [0, 1], [1.19, 1.21]);
    cameraLabel = "CAM 02 · THE 3-PART FIX";
  } else if (progress < pullbackEndP) {
    // Smooth pull-back to Full Wide Shot (scale -> 1.0)
    const t = easeInOutCubic(
      (progress - pullbackStartP) / (pullbackEndP - pullbackStartP)
    );
    focusX = interpolate(t, [0, 1], [1675, 1200]);
    focusY = interpolate(t, [0, 1], [515, 535]);
    camScale = interpolate(t, [0, 1], [1.21, 1.0]);
    cameraLabel = "CAM 03 · WIDE PULL-BACK";
  } else {
    // Phase 3 Wide Hold (80% – 100%): Full wide stage + MARGINAL. brass ribbon
    focusX = 1200;
    focusY = 535;
    camScale = 1.0;
    cameraLabel = "CAM 03 · FULL STAGE";
  }

  // Convert camera focal point -> CSS transform for 2400x1080 logical stage inside 1920x1080
  const camTx = 960 - focusX * camScale;
  const camTy = 540 - focusY * camScale;

  // Parallax background moves slightly slower (0.72x horizontal offset) for true 2.5D depth
  const bgParallaxX = (1200 - focusX) * 0.36;

  // Character choreography states
  const homebuyerBubbleDelay = Math.round(totalFrames * 0.05);
  const homebuyerMood = progress >= 0.56 ? "thinking" : "stressed";

  // Whiteboard reveal timed right as the camera arrives on the right!
  const whiteboardDelay = Math.round(totalFrames * (panStartP + 0.04));

  // Sequential brass spotlight highlight tracking across the 3 bullets during Phase 2
  const activeBulletIdx =
    progress < panEndP + 0.02
      ? -1
      : progress < panEndP + 0.1
        ? 0
        : progress < panEndP + 0.19
          ? 1
          : 2;

  // Final Brass MARGINAL. Sign-Off Ribbon unfurls smoothly during Phase 3 (72% -> 100%)
  const ribbonStartFrame = Math.round(totalFrames * 0.72);
  const ribbonSpring =
    frame >= ribbonStartFrame
      ? spring({
          frame: frame - ribbonStartFrame,
          fps,
          config: { damping: 14, stiffness: 155, mass: 0.85 },
        })
      : 0;

  const buyerQuestion =
    typeof data?.question === "string"
      ? data.question
      : "So can we ever fix this?";

  const boardTitle =
    typeof data?.boardTitle === "string" ? data.boardTitle : "THE 3-PART FIX";

  const boardBullets = Array.isArray(data?.bullets)
    ? (data.bullets as string[])
    : [
        "By-Right Building — Replace local vetoes with clear national zoning rules",
        "End Stamp Duty — Cut the £10k moving tax that freezes housing supply",
        "Stop Demand Subsidies — Quit bidding up fixed stock with cheap credit",
      ];

  return (
    <MarginalChromeFrame
      chapterPill="• THE VERDICT · DYNAMIC STAGE"
      pillTone="forest"
      progress={progress}
      footerLeft="SIMULATION 03 · 2.5D VIRTUAL CAMERA STAGE (2400PX LOGICAL CANVAS)"
      footerRight={cameraLabel}
    >
      {/* Subtle Live Studio Viewfinder HUD Chip (Top-Right below masthead) */}
      <div
        style={{
          position: "absolute",
          top: 98,
          right: 56,
          zIndex: 35,
          display: "flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: PALETTE.paperCard,
          border: `1.8px solid ${PALETTE.ink}`,
          borderRadius: 8,
          padding: "6px 14px",
          boxShadow: "3px 3px 0 rgba(20,20,20,0.1)",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11.5,
            fontWeight: 800,
            color: PALETTE.forest,
            letterSpacing: "0.08em",
          }}
        >
          {cameraLabel}
        </span>
        <span style={{ color: PALETTE.paperRule }}>|</span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11.5,
            fontWeight: 900,
            color: PALETTE.brassDeep,
          }}
        >
          {camScale.toFixed(2)}×
        </span>
      </div>

      {/* Camera Viewport Clip Frame */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: 0,
          right: 0,
          bottom: 46,
          overflow: "hidden",
        }}
      >
        {/* ================================================================ */}
        {/* LAYER A: FAR 2.5D PARALLAX ARCHITECTURAL STUDIO WALL             */}
        {/* ================================================================ */}
        <div
          style={{
            position: "absolute",
            left: -240,
            top: -86,
            width: 2400,
            height: 1080,
            transform: `translate3d(${bgParallaxX.toFixed(2)}px, 0, 0)`,
            pointerEvents: "none",
          }}
        >
          <svg
            viewBox="0 0 2400 1080"
            width={2400}
            height={1080}
            style={{ display: "block" }}
          >
            {/* Soft architectural wall wainscoting panels */}
            {[160, 560, 960, 1360, 1760, 2160].map((cx) => (
              <g key={cx} opacity={0.42}>
                <path
                  d={`M ${cx - 125} 800 L ${cx - 125} 280 A 125 125 0 0 1 ${cx + 125} 280 L ${cx + 125} 800 Z`}
                  fill={PALETTE.paperDeep}
                  stroke="rgba(20,20,20,0.09)"
                  strokeWidth={2}
                />
                <rect
                  x={cx - 102}
                  y={250}
                  width={204}
                  height={530}
                  rx={4}
                  fill="none"
                  stroke="rgba(20,20,20,0.06)"
                  strokeWidth={1.5}
                />
              </g>
            ))}

            {/* Warm geometric studio overhead light cones (flat opacity, no blur) */}
            <polygon
              points="450,80 180,820 720,820"
              fill={PALETTE.brassLight}
              opacity={0.075}
            />
            <polygon
              points="1680,80 1240,820 2120,820"
              fill={PALETTE.forestBright}
              opacity={0.055}
            />

            {/* Subtle editorial background watermark typography */}
            <text
              x={1200}
              y={230}
              textAnchor="middle"
              fontFamily={FONT_DISPLAY}
              fontSize={120}
              fontWeight={800}
              letterSpacing="18"
              fill={PALETTE.ink}
              opacity={0.032}
            >
              MARGINAL.
            </text>
          </svg>
        </div>

        {/* ================================================================ */}
        {/* LAYER B: MAIN 2400px VIRTUAL CAMERA STAGE                        */}
        {/* ================================================================ */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: -86,
            width: 2400,
            height: 1080,
            transform: `translate3d(${camTx.toFixed(2)}px, ${camTy.toFixed(2)}px, 0) scale(${camScale.toFixed(4)})`,
            transformOrigin: "0 0",
          }}
        >
          {/* Studio Timber-and-Paper Floor Plane spanning full 2400px (+ bleed) */}
          <div
            style={{
              position: "absolute",
              left: -300,
              right: -300,
              top: 786,
              height: 360,
              backgroundColor: PALETTE.paperDeep,
              borderTop: `3.5px solid ${PALETTE.ink}`,
            }}
          >
            {/* Subtle floor perspective guide rules */}
            <div
              style={{
                position: "absolute",
                top: 12,
                left: 0,
                right: 0,
                height: 2,
                backgroundColor: "rgba(20,20,20,0.08)",
              }}
            />
          </div>

          {/* Left Decorative Studio Side-Table & Stacked Dossiers (grounding left frame) */}
          <svg
            viewBox="0 0 220 220"
            width={220}
            height={220}
            style={{
              position: "absolute",
              left: 162,
              top: 590,
              overflow: "visible",
            }}
          >
            {/* Shadow oval */}
            <ellipse
              cx={110}
              cy={205}
              rx={78}
              ry={10}
              fill="rgba(20,20,20,0.12)"
            />
            {/* Minimal mid-century studio table */}
            <line
              x1={56}
              y1={116}
              x2={46}
              y2={202}
              stroke={PALETTE.ink}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
            <line
              x1={164}
              y1={116}
              x2={174}
              y2={202}
              stroke={PALETTE.ink}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
            <rect
              x={38}
              y={104}
              width={144}
              height={14}
              rx={4}
              fill={PALETTE.brass}
              stroke={PALETTE.ink}
              strokeWidth={3}
            />
            {/* Stacked housing policy ledgers */}
            <rect
              x={56}
              y={84}
              width={96}
              height={20}
              rx={2}
              fill={PALETTE.forest}
              stroke={PALETTE.ink}
              strokeWidth={2.5}
            />
            <rect
              x={64}
              y={66}
              width={86}
              height={18}
              rx={2}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={2.5}
            />
            <rect
              x={72}
              y={50}
              width={72}
              height={16}
              rx={2}
              fill={PALETTE.oxblood}
              stroke={PALETTE.ink}
              strokeWidth={2.5}
            />
            {/* Brass coffee mug */}
            <rect
              x={152}
              y={80}
              width={20}
              height={24}
              rx={3}
              fill={PALETTE.paperCard}
              stroke={PALETTE.ink}
              strokeWidth={2.4}
            />
          </svg>

          {/* LEFT ACTOR: Animated Homebuyer (stressed -> thinking) + Speech Bubble */}
          <div
            style={{
              position: "absolute",
              left: 332,
              bottom: 248,
              zIndex: 12,
            }}
          >
            <EditorialCharacter
              id="homebuyer"
              mood={homebuyerMood}
              facing="right"
              size={395}
              theme={MARGINAL_THEME}
              speechBubble={buyerQuestion}
              bubbleTone="paper"
              label="FIRST-TIME BUYER"
              delayFrames={homebuyerBubbleDelay}
            />
          </div>

          {/* Center-Stage Divider Signpost (visible on pan sweep & wide shot) */}
          <div
            style={{
              position: "absolute",
              left: 846,
              top: 392,
              width: 146,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: interpolate(
                progress,
                [panStartP - 0.04, panStartP + 0.06],
                [0.25, 0.92],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              ),
            }}
          >
            <div
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                backgroundColor: PALETTE.brassSoft,
                border: `2px solid ${PALETTE.brass}`,
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 900,
                color: PALETTE.brassDeep,
                letterSpacing: "0.08em",
              }}
            >
              THE FIX →
            </div>
            <svg width={90} height={26} viewBox="0 0 90 26">
              <path
                d="M 6 13 L 78 13 M 68 5 L 80 13 L 68 21"
                fill="none"
                stroke={PALETTE.brass}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* CENTER-RIGHT ACTOR: Animated Economist Host (pointing at Whiteboard) */}
          <div
            style={{
              position: "absolute",
              left: 1030,
              bottom: 248,
              zIndex: 14,
            }}
          >
            <EditorialCharacter
              id="economist"
              mood="pointing"
              facing="right"
              size={410}
              theme={MARGINAL_THEME}
              speechBubble={
                progress >= panEndP && progress < pullbackStartP + 0.05
                  ? "Three structural levers."
                  : undefined
              }
              bubbleTone="accent"
              label="DR. VANCE · ECONOMIST"
              delayFrames={Math.round(totalFrames * panEndP)}
            />
          </div>

          {/* RIGHT PROP: Framed Broadsheet WhiteboardProp ("THE 3-PART FIX") */}
          <div
            style={{
              position: "absolute",
              left: 1365,
              top: 230,
              zIndex: 11,
            }}
          >
            <WhiteboardProp
              title={boardTitle}
              equation="Supply ↑  +  Friction ↓  =  Affordability"
              bullets={boardBullets}
              highlightNote="Fix supply first — every demand subsidy without new homes only bids up prices."
              theme={MARGINAL_THEME}
              delayFrames={whiteboardDelay}
              width={690}
            />

            {/* Active Bullet Brass Indicator Pin (sweeps down 01 -> 02 -> 03 during briefing hold) */}
            {activeBulletIdx >= 0 && progress < pullbackStartP + 0.04 && (
              <div
                style={{
                  position: "absolute",
                  left: "calc(100% + 14px)",
                  top: 234 + activeBulletIdx * 76,
                  whiteSpace: "nowrap",
                  backgroundColor: PALETTE.brass,
                  color: PALETTE.paper,
                  border: `2.2px solid ${PALETTE.ink}`,
                  borderRadius: 6,
                  padding: "5px 12px",
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  boxShadow: "3px 3px 0 rgba(20,20,20,0.18)",
                }}
              >
                ◀ LEVER 0{activeBulletIdx + 1}
              </div>
            )}
          </div>
        </div>

        {/* ================================================================ */}
        {/* LAYER C: BOLD BRASS MARGINAL. SIGN-OFF RIBBON (WIDE PULL-BACK)   */}
        {/* ================================================================ */}
        {ribbonSpring > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: 56,
              right: 56,
              bottom: 24,
              zIndex: 32,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
              opacity: clamp01(ribbonSpring),
              transform: `translateY(${interpolate(ribbonSpring, [0, 1], [48, 0]).toFixed(2)}px) scale(${interpolate(ribbonSpring, [0, 1], [0.95, 1]).toFixed(4)})`,
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 1680,
                backgroundColor: PALETTE.forest,
                border: `3px solid ${PALETTE.ink}`,
                borderRadius: 12,
                padding: "16px 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "6px 6px 0 rgba(20,20,20,0.22)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Left Brass Ribbon Accent Stripe */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 14,
                  backgroundColor: PALETTE.brass,
                  borderRight: `2px solid ${PALETTE.ink}`,
                }}
              />

              {/* Subtle Moving Brass Highlight Sweep */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${interpolate(progress, [0.74, 0.98], [-15, 115], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }).toFixed(1)}%`,
                  width: 90,
                  backgroundColor: "rgba(245, 196, 81, 0.14)",
                  transform: "skewX(-20deg)",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  paddingLeft: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 900,
                    letterSpacing: "0.12em",
                    color: PALETTE.paper,
                  }}
                >
                  MARGINAL<span style={{ color: PALETTE.brassLight }}>.</span>
                </span>
                <span
                  style={{
                    width: 2,
                    height: 28,
                    backgroundColor: "rgba(247,243,234,0.28)",
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 22,
                    fontWeight: 600,
                    color: PALETTE.brassLight,
                    letterSpacing: "0.01em",
                  }}
                >
                  Build the homes. Remove the friction. Fix the incentives.
                </span>
              </div>

              <div
                style={{
                  padding: "7px 16px",
                  borderRadius: 999,
                  backgroundColor: PALETTE.brass,
                  border: `2px solid ${PALETTE.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 900,
                  color: PALETTE.paper,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                THE VERDICT ✓
              </div>
            </div>
          </div>
        )}
      </div>
    </MarginalChromeFrame>
  );
};
