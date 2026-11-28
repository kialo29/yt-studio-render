import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BankEdifice,
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  MarginalStage,
  PlainEnglishDecoder,
  WhyItMatteredBar,
  clamp01,
  trig,
} from "./FinancialCrisis2008Primitives";

export {
  BankEdifice,
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  PlainEnglishDecoder,
  WhyItMatteredBar,
  clamp01,
  trig,
};
export type { GfcSceneProps as MarginalSceneProps } from "./FinancialCrisis2008Primitives";

function resolveAssetSrc(src: string): string {
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  return staticFile(src.replace(/^\/+/, ""));
}

/**
 * V2 Zero-Ghost progressive reveal helper: stays strictly 0 before triggerFrame
 * (never spoiling punchlines at 20-28% opacity), then eases crisply to 1.
 */
export function appear(
  frame: number,
  triggerFrame: number,
  durationFrames = 11
): number {
  if (frame < triggerFrame) return 0;
  const raw = clamp01((frame - triggerFrame) / Math.max(1, durationFrames));
  return 1 - Math.pow(1 - raw, 3);
}

/**
 * Full-scale 1920x1080 MARGINAL. stage wrapper (defaults wide=true: 1680px primary canvas, 55px headline).
 */
export const WideMarginalStage: React.FC<{
  chapter: string;
  headline: string;
  subline?: string;
  yearPill?: string;
  children: React.ReactNode;
}> = ({ chapter, headline, subline, yearPill, children }) => (
  <MarginalStage
    wide
    chapter={chapter}
    headline={headline}
    subline={subline}
    yearPill={yearPill}
  >
    {children}
  </MarginalStage>
);

export type WideTone = "forest" | "brass" | "danger" | "ink";

function toneColor(tone: WideTone): string {
  if (tone === "danger") return C.oxblood;
  if (tone === "brass") return C.brass;
  if (tone === "ink") return C.ink;
  return C.forest;
}

function toneSoft(tone: WideTone): string {
  if (tone === "danger") return C.oxbloodSoft;
  if (tone === "brass") return C.brassSoft;
  if (tone === "ink") return C.paperWarm;
  return C.forestSoft;
}

/**
 * Reusable 2-column full-scale comparison grid (minHeight 400-480px) for case studies,
 * policy pairs, before/after contrasts, and historical comparisons.
 */
export const MetricCompareGrid: React.FC<{
  items: Array<{
    tag: string;
    title: string;
    highlight?: string;
    highlightStyle?: "pill" | "stat" | "stamp";
    body: string;
    footerPill?: string;
    tone?: WideTone;
    progress?: number;
  }>;
  minHeight?: number;
  maxWidth?: number;
  hideUnrevealed?: boolean;
}> = ({ items, minHeight = 410, maxWidth = 1680, hideUnrevealed = false }) => (
  <div style={{ width: "100%", maxWidth, display: "flex", gap: 36, alignItems: "stretch" }}>
    {items.map((item) => {
      const tone = item.tone ?? "forest";
      const accent = toneColor(tone);
      const soft = toneSoft(tone);
      const p = clamp01(item.progress ?? 1);

      return (
        <div
          key={item.tag + item.title}
          style={{
            flex: 1,
            minHeight,
            backgroundColor: C.card,
            border: `3.5px solid ${accent}`,
            borderRadius: 24,
            padding: "44px 46px",
            boxShadow: hideUnrevealed && p < 0.05 ? "none" : "10px 10px 0 rgba(20,20,20,0.11)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: hideUnrevealed ? p : Math.max(0.28, p),
            transform: `translateY(${interpolate(p, [0, 1], [16, 0]).toFixed(1)}px)`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: accent, letterSpacing: "0.06em" }}>
              {item.tag}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 900, marginTop: 10, color: C.ink, lineHeight: 1.12 }}>
              {item.title}
            </div>

            {item.highlight && item.highlightStyle === "stat" && (
              <div style={{ fontFamily: FONT_MONO, fontSize: 52, fontWeight: 900, color: accent, marginTop: 14 }}>
                {item.highlight}
              </div>
            )}

            {item.highlight && item.highlightStyle === "stamp" && (
              <div
                style={{
                  marginTop: 22,
                  display: "inline-block",
                  padding: "16px 30px",
                  borderRadius: 14,
                  backgroundColor: accent,
                  color: "#FFFDF9",
                  border: `3px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 38,
                  fontWeight: 900,
                }}
              >
                {item.highlight}
              </div>
            )}

            {item.highlight && (!item.highlightStyle || item.highlightStyle === "pill") && (
              <div
                style={{
                  marginTop: 18,
                  padding: "14px 22px",
                  borderRadius: 12,
                  backgroundColor: soft,
                  border: `2.5px solid ${accent}`,
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 900,
                  color: accent,
                }}
              >
                {item.highlight}
              </div>
            )}

            <div style={{ marginTop: 18, fontSize: 24, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
              {item.body}
            </div>
          </div>

          {item.footerPill && (
            <div
              style={{
                marginTop: 24,
                padding: "16px 24px",
                borderRadius: 14,
                backgroundColor: soft,
                border: `2.5px solid ${accent}`,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                color: accent,
              }}
            >
              {item.footerPill}
            </div>
          )}
        </div>
      );
    })}
  </div>
);

/**
 * Reusable 3-column cause / catalyst / pillar grid (minHeight 430px) with bold bottom stat pills.
 */
export const ThreePinGrid: React.FC<{
  cards: Array<{
    tag: string;
    title: string;
    desc: string;
    stat: string;
    tone: WideTone;
    progress: number;
  }>;
  maxWidth?: number;
  hideUnrevealed?: boolean;
}> = ({ cards, maxWidth = 1680, hideUnrevealed = false }) => (
  <div style={{ width: "100%", maxWidth, display: "flex", gap: 30, alignItems: "stretch" }}>
    {cards.map((card) => {
      const accent = toneColor(card.tone);
      const p = clamp01(card.progress);
      return (
        <div
          key={card.tag}
          style={{
            flex: 1,
            minHeight: 430,
            backgroundColor: C.card,
            border: `3.5px solid ${p > 0.2 ? accent : C.border}`,
            borderRadius: 24,
            padding: "40px 36px",
            boxShadow: p > 0.2 ? "10px 10px 0 rgba(20,20,20,0.11)" : "none",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: hideUnrevealed ? p : Math.max(0.22, p),
            transform: `translateY(${interpolate(p, [0, 1], [20, 0]).toFixed(1)}px)`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: accent, letterSpacing: "0.06em" }}>
              {card.tag}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 900, color: C.ink, marginTop: 10, lineHeight: 1.12 }}>
              {card.title}
            </div>
            <div style={{ marginTop: 18, fontSize: 23, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
              {card.desc}
            </div>
          </div>

          <div
            style={{
              marginTop: 26,
              padding: "16px 20px",
              borderRadius: 14,
              backgroundColor: accent,
              color: "#FFFDF9",
              border: `2.5px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 900,
              textAlign: "center",
            }}
          >
            {card.stat}
          </div>
        </div>
      );
    })}
  </div>
);

/**
 * Reusable 10-block visual percentage / cash / capacity slicer card.
 */
export const BlockSlicerCard: React.FC<{
  title: string;
  headline?: string;
  rightBadge: string;
  rightTone?: WideTone;
  blocks: Array<{
    label: string;
    bg: string;
    textColor?: string;
    borderColor?: string;
  }>;
  blockHeight?: number;
  leftLegend?: string;
  rightLegend?: string;
  borderColor?: string;
  footer?: React.ReactNode;
}> = ({
  title,
  headline,
  rightBadge,
  rightTone = "danger",
  blocks,
  blockHeight = 96,
  leftLegend,
  rightLegend,
  borderColor = C.ink,
  footer,
}) => (
  <div
    style={{
      width: "100%",
      backgroundColor: C.card,
      border: `3.5px solid ${borderColor}`,
      borderRadius: 24,
      padding: "38px 42px",
      boxShadow: "10px 10px 0 rgba(20,20,20,0.11)",
      display: "flex",
      flexDirection: "column",
      gap: 24,
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
      <div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
          {title}
        </div>
        {headline && (
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 6 }}>
            {headline}
          </div>
        )}
      </div>
      <div
        style={{
          padding: "13px 24px",
          borderRadius: 13,
          backgroundColor: toneColor(rightTone),
          color: "#FFFDF9",
          border: `2.5px solid ${C.ink}`,
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 900,
          whiteSpace: "nowrap",
        }}
      >
        {rightBadge}
      </div>
    </div>

    <div style={{ display: "flex", gap: 9, height: blockHeight }}>
      {blocks.map((blk, idx) => (
        <div
          key={idx}
          style={{
            flex: 1,
            borderRadius: 11,
            backgroundColor: blk.bg,
            border: `2.5px solid ${blk.borderColor ?? C.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            color: blk.textColor ?? "#FFFDF9",
            textAlign: "center",
          }}
        >
          {blk.label}
        </div>
      ))}
    </div>

    {(leftLegend || rightLegend) && (
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800 }}>
        <span style={{ color: C.forest }}>{leftLegend}</span>
        <span style={{ color: C.oxblood }}>{rightLegend}</span>
      </div>
    )}

    {footer}
  </div>
);

/**
 * Reusable stacked casualty / stat-row column with bold right-aligned value badges.
 */
export const StatStackColumn: React.FC<{
  rows: Array<{
    name: string;
    detail: string;
    stat: string;
    tone?: WideTone;
    progress: number;
  }>;
  hideUnrevealed?: boolean;
}> = ({ rows, hideUnrevealed = false }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
    {rows.map((row) => {
      const accent = toneColor(row.tone ?? "danger");
      const p = clamp01(row.progress);
      return (
        <div
          key={row.name}
          style={{
            backgroundColor: C.card,
            border: `3.5px solid ${p > 0.2 ? accent : C.border}`,
            borderRadius: 22,
            padding: "30px 36px",
            boxShadow: hideUnrevealed && p < 0.05 ? "none" : "9px 9px 0 rgba(20,20,20,0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            opacity: hideUnrevealed ? p : Math.max(0.24, p),
            transform: `translateX(${interpolate(p, [0, 1], [24, 0]).toFixed(1)}px)`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>
              {row.name}
            </div>
            <div style={{ fontSize: 22, color: C.muted, fontWeight: 600, marginTop: 6 }}>
              {row.detail}
            </div>
          </div>
          <div
            style={{
              padding: "14px 24px",
              borderRadius: 14,
              backgroundColor: accent,
              color: "#FFFDF9",
              border: `2.5px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 900,
              whiteSpace: "nowrap",
            }}
          >
            {row.stat}
          </div>
        </div>
      );
    })}
  </div>
);

/**
 * Full-width pre-reserved reveal banner (prevents empty opening voids before trigger word fires).
 */
export const HeroBannerCard: React.FC<{
  kicker: string;
  headline: string;
  idleHeadline?: string;
  badge: string;
  idleBadge?: string;
  tone?: WideTone;
  progress: number;
  maxWidth?: number;
}> = ({
  kicker,
  headline,
  idleHeadline,
  badge,
  idleBadge,
  tone = "brass",
  progress,
  maxWidth = 1680,
}) => {
  const p = clamp01(progress);
  const active = p > 0.05;
  const bg = toneColor(tone);

  return (
    <div
      style={{
        width: "100%",
        maxWidth,
        backgroundColor: active ? bg : C.paperWarm,
        color: active ? "#FFFDF9" : C.muted,
        border: `3.5px solid ${active ? C.ink : C.border}`,
        borderRadius: 22,
        padding: "32px 48px",
        boxShadow: active ? "10px 10px 0 rgba(20,20,20,0.16)" : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 28,
        opacity: active ? Math.max(0.3, p) : 0.48,
        transform: `translateY(${interpolate(p, [0, 1], [10, 0]).toFixed(1)}px)`,
      }}
    >
      <div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, opacity: 0.92, letterSpacing: "0.08em" }}>
          {kicker}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 62, fontWeight: 900, marginTop: 6, lineHeight: 1.05 }}>
          {active ? headline : idleHeadline ?? headline}
        </div>
      </div>
      <div
        style={{
          padding: "16px 28px",
          borderRadius: 14,
          backgroundColor: active ? "rgba(20,20,20,0.26)" : "rgba(20,20,20,0.06)",
          border: `2.5px solid ${active ? "rgba(255,253,249,0.5)" : C.border}`,
          fontFamily: FONT_MONO,
          fontSize: 23,
          fontWeight: 900,
          whiteSpace: "nowrap",
        }}
      >
        {active ? badge : idleBadge ?? badge}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// V2 ANTI-SLOP MIXED-MEDIA DOCUMENTARY PRIMITIVES (16:9 · 1920x1080)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * High-contrast Dark Documentary Stage (#111413 obsidian or #0C291F deep forest)
 * for ~10% midpoint crisis twists, plot reversals, and covert corporate reveals.
 */
export const DarkMarginalStage: React.FC<{
  chapter: string;
  headline: string;
  subline?: string;
  yearPill?: string;
  variant?: "ink" | "forest";
  children: React.ReactNode;
}> = ({
  chapter,
  headline,
  subline,
  yearPill,
  variant = "ink",
  children,
}) => {
  const bg = variant === "forest" ? "#0B261D" : "#111413";
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        fontFamily: FONT_BODY,
        overflow: "hidden",
      }}
    >
      {/* Subtle dark investigation grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(247,243,234,0.042) 1px, transparent 1px), linear-gradient(90deg, rgba(247,243,234,0.042) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          pointerEvents: "none",
        }}
      />

      {/* Top chrome bar */}
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 56,
          right: 56,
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
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(247,243,234,0.08)",
              border: "1.5px solid rgba(247,243,234,0.22)",
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.09em",
              color: "#F7F3EA",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: "#F59E0B",
              }}
            />
            {chapter}
          </div>
          {yearPill && (
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: "#D97706",
                color: "#141414",
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              {yearPill}
            </div>
          )}
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: "rgba(247,243,234,0.62)",
          }}
        >
          MARGINAL.
        </div>
      </div>

      {/* Editorial cream headline */}
      <div
        style={{
          position: "absolute",
          top: 86,
          left: 60,
          right: 60,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: 55,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            color: "#F7F3EA",
            lineHeight: 1.1,
          }}
        >
          {headline}
        </h1>
        {subline && (
          <div
            style={{
              marginTop: 10,
              fontSize: 25,
              fontWeight: 500,
              color: "rgba(247,243,234,0.72)",
            }}
          >
            {subline}
          </div>
        )}
      </div>

      {/* Open main stage */}
      <div
        style={{
          position: "absolute",
          top: 212,
          left: 56,
          right: 56,
          bottom: 44,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Physical archival / press photograph print card with subtle Ken Burns drift,
 * optional masking tape, optional rubber stamp, and mandatory source attribution.
 */
export const ArchivalPhotoCard: React.FC<{
  src: string;
  caption: string;
  credit: string;
  width?: number | string;
  height?: number;
  tiltDeg?: number;
  tape?: boolean;
  stampText?: string;
  stampTone?: WideTone;
  progress?: number;
  durationFrames?: number;
  darkMat?: boolean;
}> = ({
  src,
  caption,
  credit,
  width = 720,
  height = 540,
  tiltDeg = -1.4,
  tape = true,
  stampText,
  stampTone = "danger",
  progress = 1,
  durationFrames = 180,
  darkMat = false,
}) => {
  const frame = useCurrentFrame();
  const p = clamp01(progress);
  if (p <= 0.01) return null;

  const kbScale = interpolate(
    frame,
    [0, Math.max(30, durationFrames)],
    [1.0, 1.058],
    { extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: darkMat ? "#1C211F" : "#FFFDF9",
        border: `3.5px solid ${darkMat ? "rgba(247,243,234,0.34)" : C.ink}`,
        borderRadius: 18,
        padding: "16px 16px 66px 16px",
        boxShadow: darkMat
          ? "0 20px 44px rgba(0,0,0,0.48)"
          : "12px 12px 0 rgba(20,20,20,0.14)",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [22, 0]).toFixed(1)}px) rotate(${tiltDeg}deg)`,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      {tape && (
        <div
          style={{
            position: "absolute",
            top: -15,
            left: "48%",
            width: 132,
            height: 30,
            transform: "translateX(-50%) rotate(2.4deg)",
            backgroundColor: "rgba(235, 218, 178, 0.88)",
            border: "1.5px solid rgba(20,20,20,0.20)",
            borderRadius: 4,
            zIndex: 6,
          }}
        />
      )}

      <div
        style={{
          flex: 1,
          overflow: "hidden",
          borderRadius: 10,
          border: `2px solid ${darkMat ? "rgba(247,243,234,0.18)" : C.ink}`,
          position: "relative",
        }}
      >
        <Img
          src={resolveAssetSrc(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${kbScale.toFixed(4)})`,
            filter: "contrast(1.06) saturate(1.03)",
          }}
        />
      </div>

      {/* Bottom caption + archival credit strip */}
      <div
        style={{
          position: "absolute",
          bottom: 13,
          left: 20,
          right: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            color: darkMat ? "#F7F3EA" : C.ink,
            letterSpacing: "0.04em",
          }}
        >
          {caption}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            color: darkMat ? "rgba(247,243,234,0.62)" : C.muted,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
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
            right: -14,
            padding: "9px 18px",
            borderRadius: 8,
            backgroundColor: toneColor(stampTone),
            color: "#FFFDF9",
            border: `3px solid ${C.ink}`,
            boxShadow: "5px 5px 0 rgba(20,20,20,0.28)",
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: "0.06em",
            transform: "rotate(5deg)",
            zIndex: 8,
          }}
        >
          {stampText}
        </div>
      )}
    </div>
  );
};

/**
 * Primary Filing / SEC Form 10-K / Government Table Excerpt on bond paper with
 * animated felt-tip highlighter sweep synced to spoken numbers.
 */
export const PrimaryDocumentExcerpt: React.FC<{
  agency: string;
  formBadge?: string;
  entity: string;
  filingDate: string;
  sectionTitle: string;
  rows: Array<{
    label: string;
    value: string;
    note?: string;
    highlight?: boolean;
    highlightTone?: "yellow" | "danger" | "forest";
    highlightProgress?: number;
  }>;
  verbatimQuote?: string;
  quoteHighlightProgress?: number;
  footnote?: string;
  width?: number | string;
  progress?: number;
}> = ({
  agency,
  formBadge = "FORM 10-K",
  entity,
  filingDate,
  sectionTitle,
  rows,
  verbatimQuote,
  quoteHighlightProgress = 0,
  footnote,
  width = 860,
  progress = 1,
}) => {
  const p = clamp01(progress);
  if (p <= 0.01) return null;

  return (
    <div
      style={{
        width,
        backgroundColor: "#FFFDF7",
        border: `3.5px solid ${C.ink}`,
        borderRadius: 18,
        padding: "30px 36px",
        boxShadow: "12px 12px 0 rgba(20,20,20,0.13)",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [18, 0]).toFixed(1)}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      {/* Official filing header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          paddingBottom: 14,
          borderBottom: `2.5px solid ${C.ink}`,
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              color: C.muted,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
            }}
          >
            {agency}
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 32,
              fontWeight: 900,
              color: C.ink,
              marginTop: 4,
            }}
          >
            {entity}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <div
            style={{
              padding: "6px 14px",
              borderRadius: 6,
              backgroundColor: C.ink,
              color: "#FFFDF7",
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: "0.08em",
            }}
          >
            {formBadge}
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: C.muted,
            }}
          >
            {filingDate}
          </div>
        </div>
      </div>

      {/* Table section title */}
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 900,
          color: C.forest,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {sectionTitle}
      </div>

      {/* Line items with optional animated felt-tip marker sweep */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map((r) => {
          const hp = clamp01(r.highlightProgress ?? (r.highlight ? 1 : 0));
          const markerBg =
            r.highlightTone === "danger"
              ? "rgba(254, 202, 202, 0.88)"
              : r.highlightTone === "forest"
              ? "rgba(187, 247, 208, 0.85)"
              : "rgba(253, 224, 71, 0.78)";
          const valColor =
            r.highlightTone === "danger"
              ? C.oxblood
              : r.highlightTone === "forest"
              ? C.forest
              : C.ink;

          return (
            <div
              key={r.label}
              style={{
                position: "relative",
                padding: "13px 18px",
                borderRadius: 10,
                border: `1.5px solid ${hp > 0.1 ? C.ink : "rgba(20,20,20,0.14)"}`,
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
                    top: 0,
                    bottom: 0,
                    left: 0,
                    width: `${(hp * 100).toFixed(1)}%`,
                    backgroundColor: markerBg,
                    zIndex: 0,
                  }}
                />
              )}
              <div style={{ position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 22,
                    fontWeight: r.highlight ? 800 : 600,
                    color: C.ink,
                  }}
                >
                  {r.label}
                </div>
                {r.note && (
                  <div style={{ fontSize: 16, fontWeight: 600, color: C.muted, marginTop: 2 }}>
                    {r.note}
                  </div>
                )}
              </div>
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 900,
                  color: valColor,
                  whiteSpace: "nowrap",
                }}
              >
                {r.value}
              </div>
            </div>
          );
        })}
      </div>

      {verbatimQuote && (
        <div
          style={{
            position: "relative",
            padding: "14px 18px",
            borderRadius: 10,
            backgroundColor: C.paperWarm,
            borderLeft: `5px solid ${C.brass}`,
            overflow: "hidden",
          }}
        >
          {quoteHighlightProgress > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                width: `${(clamp01(quoteHighlightProgress) * 100).toFixed(1)}%`,
                backgroundColor: "rgba(253, 224, 71, 0.55)",
              }}
            />
          )}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              fontFamily: FONT_DISPLAY,
              fontSize: 21,
              fontStyle: "italic",
              color: C.ink,
              lineHeight: 1.38,
            }}
          >
            “{verbatimQuote}”
          </div>
        </div>
      )}

      {footnote && (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            color: C.muted,
            letterSpacing: "0.04em",
          }}
        >
          {footnote}
        </div>
      )}
    </div>
  );
};

/**
 * Clean Financial Times / Vox bottom source citation & takeaway bar for open-canvas charts.
 */
export const SourceCitationBar: React.FC<{
  source: string;
  takeaway?: string;
  takeawayTone?: WideTone;
  dark?: boolean;
  maxWidth?: number;
}> = ({
  source,
  takeaway,
  takeawayTone = "forest",
  dark = false,
  maxWidth = 1720,
}) => (
  <div
    style={{
      width: "100%",
      maxWidth,
      paddingTop: 14,
      borderTop: `2px solid ${dark ? "rgba(247,243,234,0.16)" : "rgba(20,20,20,0.14)"}`,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 24,
    }}
  >
    <div
      style={{
        fontFamily: FONT_MONO,
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: "0.05em",
        color: dark ? "rgba(247,243,234,0.66)" : C.muted,
        textTransform: "uppercase",
      }}
    >
      SOURCE: {source}
    </div>
    {takeaway && (
      <div
        style={{
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: toneColor(takeawayTone),
          color: "#FFFDF9",
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 900,
          letterSpacing: "0.04em",
          whiteSpace: "nowrap",
        }}
      >
        {takeaway}
      </div>
    )}
  </div>
);

/**
 * Dedicated YouTube 16:9 End-Screen Binge Bridge (final 8-10 seconds).
 * Left side holds the lingering bridge hook; right side frames a physical 640x360
 * 16:9 slot aligned cleanly with YouTube Studio's clickable End-Screen Video Element.
 */
export const EndScreenBingeBridge: React.FC<{
  kicker?: string;
  headline: string;
  bridgeQuestion: string;
  nextEpisodeTitle: string;
  nextEpisodeTag?: string;
  dark?: boolean;
}> = ({
  kicker = "NEXT INVESTIGATION",
  headline,
  bridgeQuestion,
  nextEpisodeTitle,
  nextEpisodeTag = "UP NEXT IN PLAYLIST",
  dark = true,
}) => {
  const frame = useCurrentFrame();
  const arrowNudge = Math.sin(frame * 0.22) * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: dark ? "#111413" : C.paper,
        fontFamily: FONT_BODY,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: dark
            ? "linear-gradient(rgba(247,243,234,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(247,243,234,0.045) 1px, transparent 1px)"
            : "linear-gradient(rgba(20,20,20,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.04) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          height: "100%",
          padding: "76px 92px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 64,
        }}
      >
        {/* Left 48%: Lingering curiosity bridge */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "9px 18px",
              borderRadius: 999,
              backgroundColor: C.brass,
              color: C.ink,
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
            }}
          >
            {kicker}
          </div>

          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 58,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: dark ? "#F7F3EA" : C.ink,
            }}
          >
            {headline}
          </div>

          <div
            style={{
              fontSize: 27,
              fontWeight: 500,
              lineHeight: 1.42,
              color: dark ? "rgba(247,243,234,0.80)" : C.muted,
            }}
          >
            {bridgeQuestion}
          </div>

          <div
            style={{
              marginTop: 12,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              fontFamily: FONT_MONO,
              fontSize: 23,
              fontWeight: 900,
              color: "#FACC15",
              letterSpacing: "0.06em",
            }}
          >
            <span>WATCH THIS NEXT</span>
            <span style={{ transform: `translateX(${arrowNudge.toFixed(1)}px)`, display: "inline-block" }}>
              →
            </span>
          </div>
        </div>

        {/* Right 640x360 YouTube End-Screen Video Element target frame */}
        <div
          style={{
            width: 656,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 900,
              letterSpacing: "0.1em",
              color: dark ? "rgba(247,243,234,0.75)" : C.forest,
              textTransform: "uppercase",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{nextEpisodeTag}</span>
            <span>MARGINAL.</span>
          </div>

          <div
            style={{
              width: 656,
              height: 369,
              borderRadius: 20,
              border: `3.5px dashed ${dark ? "#FACC15" : C.forest}`,
              backgroundColor: dark ? "rgba(247,243,234,0.05)" : "rgba(15,61,46,0.06)",
              padding: 28,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 22,
                right: 24,
                padding: "6px 14px",
                borderRadius: 8,
                backgroundColor: dark ? "rgba(250,204,21,0.18)" : C.forestSoft,
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 800,
                color: dark ? "#FACC15" : C.forest,
              }}
            >
              CLICK VIDEO ABOVE
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 32,
                fontWeight: 800,
                lineHeight: 1.18,
                color: dark ? "#F7F3EA" : C.ink,
              }}
            >
              {nextEpisodeTitle}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
