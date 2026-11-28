import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  appear,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

export { C, FONT_BODY, FONT_DISPLAY, FONT_MONO, appear, clamp01, trig };
export type { MarginalSceneProps } from "./MarginalWidePrimitives";

export type ShortTone = "forest" | "brass" | "danger" | "ink";

export function shortToneColor(tone: ShortTone): string {
  if (tone === "danger") return C.oxblood;
  if (tone === "brass") return C.brass;
  if (tone === "ink") return C.ink;
  return C.forest;
}

export function shortToneSoft(tone: ShortTone): string {
  if (tone === "danger") return "#FBEAEA";
  if (tone === "brass") return "#FEF3E2";
  if (tone === "ink") return C.paperWarm;
  return "#E7F0EC";
}

export function shortPop(frame: number, start: number, fps: number, stiffness = 170): number {
  if (frame < start) return 0;
  return spring({ frame: frame - start, fps, config: { damping: 14, stiffness } });
}

/**
 * TikTok / YouTube Shorts / Reels native active-word karaoke caption strip.
 * Placed safely above platform bottom UI (~255px from bottom) with 3-4 words per beat
 * so muted mobile scrollers lock onto every number and punchline.
 */
export const ShortKaraokeCaptions: React.FC<{
  wordTimings?: WordTiming[];
  dark?: boolean;
}> = ({ wordTimings, dark = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!wordTimings || wordTimings.length === 0) return null;

  const currentSec = frame / fps;
  const chunkSize = 4;
  const chunks: WordTiming[][] = [];
  for (let i = 0; i < wordTimings.length; i += chunkSize) {
    chunks.push(wordTimings.slice(i, i + chunkSize));
  }

  let globalIdx = 0;
  for (let i = 0; i < wordTimings.length; i++) {
    if (currentSec >= wordTimings[i].startSec - 0.04) {
      globalIdx = i;
    } else {
      break;
    }
  }

  const chunkIdx = Math.min(chunks.length - 1, Math.floor(globalIdx / chunkSize));
  const activeInChunk = globalIdx - chunkIdx * chunkSize;
  const activeChunk = chunks[chunkIdx];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 268,
        left: 48,
        right: 86,
        display: "flex",
        justifyContent: "center",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: dark ? "rgba(247, 243, 234, 0.96)" : "rgba(20, 20, 20, 0.94)",
          border: `3.5px solid ${dark ? C.brass : C.ink}`,
          borderRadius: 22,
          padding: "18px 28px",
          boxShadow: "0 10px 0 rgba(20,20,20,0.18)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px 11px",
          maxWidth: 936,
        }}
      >
        {activeChunk.map((w, idx) => {
          const isCurrent = idx === activeInChunk;
          const isPast = idx < activeInChunk;
          return (
            <span
              key={`${chunkIdx}-${idx}`}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 44,
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: "-0.015em",
                padding: isCurrent ? "4px 13px" : "4px 4px",
                borderRadius: 11,
                backgroundColor: isCurrent ? C.brass : "transparent",
                color: isCurrent
                  ? "#141414"
                  : dark
                  ? isPast
                    ? C.ink
                    : "rgba(20,20,20,0.52)"
                  : isPast
                  ? "#FFFDF9"
                  : "rgba(255,253,249,0.55)",
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Native 1080x1920 vertical MARGINAL. stage engineered around TikTok / Shorts / Reels UI safe zones:
 * - Top safe inset (100px) clears TikTok top tabs & Shorts header
 * - Right inset (86px) clears Like/Comment/Share button column
 * - Bottom reserved zone (415px) holds karaoke captions + clears TikTok bio/audio bar
 */
export const ShortMarginalStage: React.FC<{
  badge: string;
  headline: string;
  subline?: string;
  dark?: boolean;
  wordTimings?: WordTiming[];
  children: React.ReactNode;
}> = ({ badge, headline, subline, dark = false, wordTimings, children }) => {
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1080, height / 1920);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: dark ? C.ink : C.paper,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          fontFamily: FONT_BODY,
          color: dark ? "#FFFDF9" : C.ink,
        }}
      >
        {/* Archival editorial grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: dark
              ? "linear-gradient(rgba(247,243,234,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(247,243,234,0.05) 1px, transparent 1px)"
              : "linear-gradient(rgba(20,20,20,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.045) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Top header bar inside safe zone */}
        <div
          style={{
            position: "absolute",
            top: 98,
            left: 52,
            right: 86,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: dark ? C.brass : C.forest,
              color: dark ? C.ink : "#FFFDF9",
              border: `2.5px solid ${dark ? C.brass : C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {badge}
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 900,
              letterSpacing: "0.14em",
              color: dark ? "rgba(247,243,234,0.88)" : C.ink,
            }}
          >
            MARGINAL.
          </div>
        </div>

        {/* Bold vertical display headline + editorial anchor rule */}
        <div
          style={{
            position: "absolute",
            top: 172,
            left: 52,
            right: 86,
            textAlign: "left",
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: dark ? "#FFFDF9" : C.ink,
            }}
          >
            {headline}
          </div>
          {subline && (
            <div
              style={{
                marginTop: 12,
                fontSize: 28,
                fontWeight: 600,
                lineHeight: 1.28,
                color: dark ? "rgba(247,243,234,0.82)" : C.muted,
              }}
            >
              {subline}
            </div>
          )}
          <div
            style={{
              marginTop: 18,
              height: 4,
              width: "100%",
              backgroundColor: dark ? "rgba(217,119,6,0.55)" : "rgba(20,20,20,0.16)",
              borderRadius: 999,
            }}
          />
        </div>

        {/* Primary Vertical Focal Canvas filling y: 360..1505 (~1145px bold focal window) */}
        <div
          style={{
            position: "absolute",
            top: subline ? 344 : 368,
            bottom: 410,
            left: 52,
            right: 86,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 26,
          }}
        >
          {children}
        </div>

        {/* TikTok-safe karaoke subtitle pill */}
        <ShortKaraokeCaptions wordTimings={wordTimings} dark={dark} />
      </div>
    </AbsoluteFill>
  );
};

function resolveShortAsset(src: string): string {
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  return staticFile(src.replace(/^\/+/, ""));
}

/** Bold stacked editorial card sized for 9:16 mobile legibility */
export const ShortCard: React.FC<{
  tone?: ShortTone;
  solid?: boolean;
  progress?: number;
  padding?: string;
  hideUnrevealed?: boolean;
  children: React.ReactNode;
}> = ({
  tone = "forest",
  solid = false,
  progress = 1,
  padding = "28px 32px",
  hideUnrevealed = false,
  children,
}) => {
  const accent = shortToneColor(tone);
  const p = clamp01(progress);

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: solid ? accent : C.card,
        color: solid ? "#FFFDF9" : C.ink,
        border: `4px solid ${solid ? C.ink : accent}`,
        borderRadius: 24,
        padding,
        boxShadow: hideUnrevealed && p < 0.05 ? "none" : "8px 8px 0 rgba(20,20,20,0.14)",
        opacity: hideUnrevealed ? p : Math.max(0.28, p),
        transform: `translateY(${interpolate(p, [0, 1], [18, 0]).toFixed(1)}px) scale(${interpolate(
          p,
          [0, 1],
          [0.97, 1]
        ).toFixed(3)})`,
      }}
    >
      {children}
    </div>
  );
};

/** Vertical top-to-bottom connector arrow for 9:16 stacked flows */
export const ShortDownArrow: React.FC<{
  label?: string;
  tone?: ShortTone;
  progress?: number;
  hideUnrevealed?: boolean;
}> = ({ label, tone = "forest", progress = 1, hideUnrevealed = false }) => {
  const accent = shortToneColor(tone);
  const p = clamp01(progress);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        opacity: hideUnrevealed ? p : Math.max(0.2, p),
        transform: `scale(${interpolate(p, [0, 1], [0.9, 1]).toFixed(3)})`,
      }}
    >
      <svg width="44" height="46" viewBox="0 0 44 46">
        <line x1="22" y1="4" x2="22" y2="34" stroke={accent} strokeWidth="6" strokeLinecap="round" />
        <path
          d="M 10 25 L 22 39 L 34 25"
          fill="none"
          stroke={accent}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label && (
        <span
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: accent,
            color: "#FFFDF9",
            border: `2.5px solid ${C.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};

/**
 * V2 9:16 Taped Archival Photograph Card with Ken Burns slow drift and source credit.
 */
export const ShortArchivalPhoto: React.FC<{
  src: string;
  caption: string;
  credit: string;
  height?: number;
  tiltDeg?: number;
  stampText?: string;
  stampTone?: ShortTone;
  objectPosition?: string;
  progress?: number;
  durationFrames?: number;
}> = ({
  src,
  caption,
  credit,
  height = 510,
  tiltDeg = -1.2,
  stampText,
  stampTone = "danger",
  objectPosition = "center",
  progress = 1,
  durationFrames = 150,
}) => {
  const frame = useCurrentFrame();
  const p = clamp01(progress);
  if (p <= 0.01) return null;

  const kb = interpolate(frame, [0, Math.max(30, durationFrames)], [1.0, 1.055], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height,
        backgroundColor: "#FFFDF9",
        border: `4px solid ${C.ink}`,
        borderRadius: 22,
        padding: "16px 16px 70px 16px",
        boxShadow: "10px 10px 0 rgba(20,20,20,0.16)",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [20, 0]).toFixed(1)}px) rotate(${tiltDeg}deg)`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -15,
          left: "48%",
          width: 136,
          height: 30,
          transform: "translateX(-50%) rotate(2.2deg)",
          backgroundColor: "rgba(235, 218, 178, 0.88)",
          border: "1.5px solid rgba(20,20,20,0.22)",
          borderRadius: 4,
          zIndex: 6,
        }}
      />

      <div
        style={{
          flex: 1,
          overflow: "hidden",
          borderRadius: 12,
          border: `2.5px solid ${C.ink}`,
        }}
      >
        <Img
          src={resolveShortAsset(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            transform: `scale(${kb.toFixed(4)})`,
            filter: "contrast(1.06)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: 22,
          right: 22,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 900,
            color: C.ink,
          }}
        >
          {caption}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 700,
            color: C.muted,
            textTransform: "uppercase",
          }}
        >
          {credit}
        </span>
      </div>

      {stampText && (
        <div
          style={{
            position: "absolute",
            top: 24,
            right: -10,
            padding: "10px 20px",
            borderRadius: 10,
            backgroundColor: shortToneColor(stampTone),
            color: "#FFFDF9",
            border: `3px solid ${C.ink}`,
            boxShadow: "5px 5px 0 rgba(20,20,20,0.25)",
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 900,
            transform: "rotate(5deg)",
          }}
        >
          {stampText}
        </div>
      )}
    </div>
  );
};

/**
 * V2 9:16 Primary SEC 10-K / Official Filing Excerpt Card with animated marker sweep.
 */
export const ShortFilingExcerpt: React.FC<{
  agency: string;
  entity: string;
  formBadge?: string;
  rows: Array<{
    label: string;
    value: string;
    highlight?: boolean;
    highlightTone?: "yellow" | "danger" | "forest";
    highlightProgress?: number;
  }>;
  progress?: number;
}> = ({ agency, entity, formBadge = "FORM 10-K", rows, progress = 1 }) => {
  const p = clamp01(progress);
  if (p <= 0.01) return null;

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#FFFDF7",
        border: `4px solid ${C.ink}`,
        borderRadius: 22,
        padding: "28px 30px",
        boxShadow: "10px 10px 0 rgba(20,20,20,0.14)",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [18, 0]).toFixed(1)}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 12,
          borderBottom: `2.5px solid ${C.ink}`,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: C.muted }}>
            {agency}
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            {entity}
          </div>
        </div>
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            backgroundColor: C.ink,
            color: "#FFFDF7",
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
          }}
        >
          {formBadge}
        </div>
      </div>

      {rows.map((r) => {
        const hp = clamp01(r.highlightProgress ?? (r.highlight ? 1 : 0));
        const markerBg =
          r.highlightTone === "danger"
            ? "rgba(254, 202, 202, 0.9)"
            : r.highlightTone === "forest"
            ? "rgba(187, 247, 208, 0.88)"
            : "rgba(253, 224, 71, 0.8)";
        return (
          <div
            key={r.label}
            style={{
              position: "relative",
              padding: "16px 20px",
              borderRadius: 12,
              border: `2px solid ${hp > 0.1 ? C.ink : "rgba(20,20,20,0.16)"}`,
              overflow: "hidden",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
            }}
          >
            {r.highlight && hp > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  width: `${(hp * 100).toFixed(1)}%`,
                  backgroundColor: markerBg,
                }}
              />
            )}
            <span
              style={{
                position: "relative",
                zIndex: 1,
                fontSize: 27,
                fontWeight: r.highlight ? 800 : 600,
                color: C.ink,
              }}
            >
              {r.label}
            </span>
            <span
              style={{
                position: "relative",
                zIndex: 1,
                fontFamily: FONT_MONO,
                fontSize: 34,
                fontWeight: 900,
                color:
                  r.highlightTone === "danger"
                    ? C.oxblood
                    : r.highlightTone === "forest"
                    ? C.forest
                    : C.ink,
              }}
            >
              {r.value}
            </span>
          </div>
        );
      })}
    </div>
  );
};
