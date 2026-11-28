import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemePalette } from "../../themes";

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function delayedSpring(
  frame: number,
  fps: number,
  delayFrames: number,
  config: { damping?: number; stiffness?: number; mass?: number; overshootClamping?: boolean }
): number {
  const localFrame = frame - delayFrames;
  if (localFrame <= 0) return 0;
  return spring({
    frame: localFrame,
    fps,
    config,
  });
}

function sanitizeSvgId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

function getPaperColors(theme: ThemePalette) {
  if (theme.isDark) {
    return {
      paperBg: "#131A26",
      paperBgAlt: "#0F1520",
      paperEdge: "#273244",
      ink: "#F1F5F9",
      inkMuted: "#94A3B8",
      inkFaint: "rgba(148, 163, 184, 0.22)",
      ruleStrong: "rgba(241, 245, 249, 0.72)",
      ruleHairline: "rgba(148, 163, 184, 0.24)",
      shadow:
        "0 20px 50px rgba(0, 0, 0, 0.55), 0 4px 14px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
      highlighter: "rgba(245, 158, 11, 0.36)",
      tapeBg: "rgba(245, 158, 11, 0.2)",
      tapeBorder: "rgba(245, 158, 11, 0.42)",
      tapeInk: "#FDE68A",
      redaction: "rgba(148, 163, 184, 0.24)",
    };
  }
  return {
    paperBg: "#FAF6EC",
    paperBgAlt: "#F3EDE0",
    paperEdge: "#D6CEBC",
    ink: "#141414",
    inkMuted: "#57534E",
    inkFaint: "rgba(20, 20, 20, 0.14)",
    ruleStrong: "#1C1917",
    ruleHairline: "rgba(20, 20, 20, 0.18)",
    shadow:
      "0 22px 48px rgba(20, 18, 14, 0.14), 0 6px 16px rgba(20, 18, 14, 0.09), 0 1px 3px rgba(20, 18, 14, 0.08)",
    highlighter: "rgba(234, 179, 8, 0.42)",
    tapeBg: "rgba(236, 226, 202, 0.94)",
    tapeBorder: "rgba(168, 156, 130, 0.55)",
    tapeInk: "#292524",
    redaction: "rgba(28, 25, 23, 0.14)",
  };
}

// ---------------------------------------------------------------------------
// 1. NewspaperHeadlineCard
// ---------------------------------------------------------------------------

export interface NewspaperHeadlineCardProps {
  publication: string;
  date?: string;
  headline: string;
  highlightText?: string;
  subhead?: string;
  theme: ThemePalette;
  delayFrames?: number;
  tiltDeg?: number;
  width?: number | string;
}

export const NewspaperHeadlineCard: React.FC<NewspaperHeadlineCardProps> = ({
  publication,
  date,
  headline,
  highlightText,
  subhead,
  theme,
  delayFrames = 0,
  tiltDeg = -0.8,
  width,
}) => {
  const frame = useCurrentFrame();
  const { width: videoW, height: videoH, fps } = useVideoConfig();
  const isVertical = videoH > videoW;
  const uid = sanitizeSvgId(React.useId());
  const palette = getPaperColors(theme);

  const enter = delayedSpring(frame, fps, delayFrames, {
    damping: 16,
    stiffness: 170,
    mass: 0.85,
  });

  const opacity = interpolate(frame - delayFrames, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(enter, [0, 1], [38, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);
  const rotate = interpolate(enter, [0, 1], [tiltDeg * 1.9, tiltDeg]);

  // Animated warm brass/yellow highlighter sweep across highlightText
  const highlightStart = delayFrames + 12;
  const highlightSweep = interpolate(
    frame - highlightStart,
    [0, 22],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  // Smooth ease-out curve for marker stroke
  const highlightPct = 100 * (1 - Math.pow(1 - highlightSweep / 100, 3));

  const renderHeadlineWithHighlight = () => {
    if (!highlightText || !highlightText.trim()) {
      return headline;
    }
    const idx = headline.toLowerCase().indexOf(highlightText.toLowerCase());
    if (idx === -1) {
      return headline;
    }
    const before = headline.slice(0, idx);
    const match = headline.slice(idx, idx + highlightText.length);
    const after = headline.slice(idx + highlightText.length);

    const markerColor = theme.isDark
      ? "rgba(245, 158, 11, 0.38)"
      : "rgba(234, 179, 8, 0.44)";

    return (
      <>
        {before}
        <span
          style={{
            backgroundImage: `linear-gradient(104deg, transparent 0%, ${markerColor} 2%, ${markerColor} 98%, transparent 100%)`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${highlightPct.toFixed(2)}% 0.88em`,
            backgroundPosition: "0 78%",
            padding: "0 4px",
            margin: "0 -4px",
            borderRadius: 2,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
          }}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  const resolvedWidth = width ?? (isVertical ? 880 : 780);
  const headlineSize = isVertical ? 40 : 42;
  const subheadSize = isVertical ? 20 : 21;
  const padX = isVertical ? 34 : 42;
  const padTop = isVertical ? 26 : 30;

  // Deterministic newspaper column line lengths for authentic archival clipping texture
  const columns = [
    [94, 88, 96, 72],
    [91, 95, 84, 65],
    [89, 93, 79, 52],
  ];

  return (
    <div
      style={{
        width: resolvedWidth,
        maxWidth: "100%",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: "center center",
        position: "relative",
        filter: theme.isDark
          ? "drop-shadow(0 20px 36px rgba(0, 0, 0, 0.52))"
          : "drop-shadow(0 18px 30px rgba(20, 18, 14, 0.16))",
      }}
    >
      {/* Main broadsheet card */}
      <div
        style={{
          position: "relative",
          backgroundColor: palette.paperBg,
          backgroundImage: theme.isDark
            ? "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.03), transparent 55%)"
            : "radial-gradient(circle at 18% 12%, rgba(255,255,255,0.7), transparent 55%), linear-gradient(180deg, rgba(214,206,188,0.12) 0%, rgba(214,206,188,0.22) 100%)",
          borderTop: `1px solid ${palette.paperEdge}`,
          borderLeft: `1px solid ${palette.paperEdge}`,
          borderRight: `1px solid ${palette.paperEdge}`,
          padding: `${padTop}px ${padX}px 22px ${padX}px`,
          color: palette.ink,
          overflow: "hidden",
        }}
      >
        {/* Subtle lightweight archival paper stipple (fast CPU render, no feTurbulence) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: theme.isDark ? 0.04 : 0.055,
            backgroundImage:
              "radial-gradient(rgba(20,20,20,0.55) 0.75px, transparent 0.75px)",
            backgroundSize: "10px 10px",
          }}
        />

        {/* Top hairline rule */}
        <div
          style={{
            borderTop: `1px solid ${palette.ruleHairline}`,
            paddingTop: 10,
            marginBottom: 12,
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 16,
            position: "relative",
          }}
        >
          <div
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: isVertical ? 19 : 21,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: palette.ink,
              lineHeight: 1.1,
            }}
          >
            {publication}
          </div>
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: isVertical ? 12 : 13,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: palette.inkMuted,
              whiteSpace: "nowrap",
            }}
          >
            {date ? `${date}  •  ARCHIVE` : "ARCHIVAL CLIPPING"}
          </div>
        </div>

        {/* Classic broadsheet double masthead rule */}
        <div
          style={{
            borderTop: `3px solid ${palette.ruleStrong}`,
            borderBottom: `1px solid ${palette.ruleStrong}`,
            height: 5,
            marginBottom: isVertical ? 20 : 22,
          }}
        />

        {/* Serif Headline */}
        <div
          style={{
            fontFamily: theme.fontDisplay,
            fontSize: headlineSize,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.015em",
            color: palette.ink,
            position: "relative",
          }}
        >
          {renderHeadlineWithHighlight()}
        </div>

        {/* Optional Subhead */}
        {subhead && (
          <div
            style={{
              marginTop: 14,
              paddingLeft: 14,
              borderLeft: `3px solid ${theme.accent}`,
              fontFamily: theme.fontDisplay,
              fontStyle: "italic",
              fontSize: subheadSize,
              lineHeight: 1.4,
              color: palette.inkMuted,
              position: "relative",
            }}
          >
            {subhead}
          </div>
        )}

        {/* Archival newspaper columns below the fold */}
        <div
          style={{
            marginTop: 22,
            paddingTop: 16,
            borderTop: `1px solid ${palette.ruleHairline}`,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 20,
            position: "relative",
          }}
        >
          {columns.map((lines, colIdx) => (
            <div
              key={colIdx}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 7,
                paddingRight: colIdx < 2 ? 12 : 0,
                borderRight:
                  colIdx < 2 ? `1px solid ${palette.ruleHairline}` : "none",
              }}
            >
              {lines.map((wPct, lineIdx) => (
                <div
                  key={lineIdx}
                  style={{
                    height: 5,
                    width: `${wPct}%`,
                    backgroundColor: palette.inkFaint,
                    borderRadius: 1,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Torn/clipped archival bottom edge */}
      <svg
        viewBox="0 0 800 18"
        preserveAspectRatio="none"
        style={{
          display: "block",
          width: "100%",
          height: 14,
          marginTop: -1,
        }}
      >
        <path
          d="M0,0 L800,0 L800,6 L782,12 L764,5 L744,14 L720,7 L698,13 L672,5 L648,15 L622,8 L595,13 L570,6 L544,14 L518,7 L492,15 L466,6 L438,13 L412,5 L386,14 L358,7 L332,12 L305,5 L278,15 L252,8 L224,13 L198,6 L172,14 L145,7 L118,13 L92,5 L65,14 L38,7 L18,12 L0,6 Z"
          fill={palette.paperBg}
        />
        <path
          d="M0,6 L18,12 L38,7 L65,14 L92,5 L118,13 L145,7 L172,14 L198,6 L224,13 L252,8 L278,15 L305,5 L332,12 L358,7 L386,14 L412,5 L438,13 L466,6 L492,15 L518,7 L544,14 L570,6 L595,13 L622,8 L648,15 L672,5 L698,13 L720,7 L744,14 L764,5 L782,12 L800,6"
          fill="none"
          stroke={palette.paperEdge}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. SecFilingCallout
// ---------------------------------------------------------------------------

export interface SecFilingCalloutProps {
  docType?: string;
  entity: string;
  filingDate?: string;
  excerptTitle: string;
  metricLabel: string;
  metricValue: string;
  note?: string;
  theme: ThemePalette;
  delayFrames?: number;
  width?: number | string;
}

export const SecFilingCallout: React.FC<SecFilingCalloutProps> = ({
  docType = "FORM 10-K • ANNUAL FILING",
  entity,
  filingDate,
  excerptTitle,
  metricLabel,
  metricValue,
  note,
  theme,
  delayFrames = 0,
  width,
}) => {
  const frame = useCurrentFrame();
  const { width: videoW, height: videoH, fps } = useVideoConfig();
  const isVertical = videoH > videoW;
  const palette = getPaperColors(theme);

  const cardEnter = delayedSpring(frame, fps, delayFrames, {
    damping: 18,
    stiffness: 165,
    mass: 0.9,
  });

  const cardOpacity = interpolate(frame - delayFrames, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardY = interpolate(cardEnter, [0, 1], [34, 0]);

  // Snap-in callout focus box onto the key figure
  const calloutDelay = delayFrames + 14;
  const calloutSpring = delayedSpring(frame, fps, calloutDelay, {
    damping: 12,
    stiffness: 240,
    mass: 0.72,
  });
  const calloutOpacity = interpolate(frame - calloutDelay, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const calloutScale = interpolate(calloutSpring, [0, 1], [1.14, 1]);

  // Determine callout highlight accent (oxblood if negative/warning or theme danger, else forest green / accent)
  const isNegativeFigure =
    metricValue.trim().startsWith("-") ||
    metricValue.trim().startsWith("(") ||
    /loss|deficit|fine|penalty|tax/i.test(metricLabel);

  const focusColor = isNegativeFigure ? theme.danger : theme.accent;
  const focusBg = isNegativeFigure
    ? theme.isDark
      ? "rgba(251, 113, 133, 0.14)"
      : "rgba(185, 28, 28, 0.08)"
    : theme.isDark
      ? "rgba(56, 189, 248, 0.13)"
      : "rgba(15, 61, 46, 0.08)";

  const resolvedWidth = width ?? (isVertical ? 880 : 760);

  const topMutedLines = [
    { num: "01", segments: [26, 48, 16] },
    { num: "02", segments: [38, 18, 34] },
  ];
  const bottomMutedLines = [
    { num: "07", segments: [42, 22, 26] },
    { num: "08", segments: [30, 44] },
  ];

  return (
    <div
      style={{
        width: resolvedWidth,
        maxWidth: "100%",
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
        backgroundColor: theme.isDark ? "#111827" : "#FCFBF7",
        border: `1px solid ${palette.paperEdge}`,
        borderTop: `4px solid ${palette.ruleStrong}`,
        boxShadow: palette.shadow,
        color: palette.ink,
        fontFamily: theme.fontMono,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Regulatory Header Bar */}
      <div
        style={{
          padding: isVertical ? "18px 24px 14px" : "20px 30px 16px",
          borderBottom: `1.5px solid ${palette.ruleStrong}`,
          backgroundColor: theme.isDark
            ? "rgba(255, 255, 255, 0.03)"
            : "rgba(20, 20, 20, 0.025)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontSize: isVertical ? 12 : 13,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: theme.isDark ? "#E2E8F0" : "#FAF6EC",
              backgroundColor: theme.isDark ? "#1E293B" : "#1C1917",
              padding: "4px 10px",
              borderRadius: 2,
            }}
          >
            {docType}
          </span>
          {filingDate && (
            <span
              style={{
                fontSize: isVertical ? 12 : 13,
                letterSpacing: "0.08em",
                color: palette.inkMuted,
                textTransform: "uppercase",
              }}
            >
              FILED: {filingDate}
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: isVertical ? 24 : 26,
              fontWeight: 800,
              letterSpacing: "0.02em",
              color: palette.ink,
              textTransform: "uppercase",
            }}
          >
            {entity}
          </div>
          <div
            style={{
              fontSize: isVertical ? 13 : 14,
              color: palette.inkMuted,
              letterSpacing: "0.04em",
            }}
          >
            {excerptTitle}
          </div>
        </div>
      </div>

      {/* Document Body with Line Codes */}
      <div
        style={{
          padding: isVertical ? "18px 24px 22px" : "20px 30px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Preceding redacted/muted filing lines */}
        {topMutedLines.map((row) => (
          <div
            key={row.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                fontSize: 12,
                color: palette.inkMuted,
                opacity: 0.6,
                width: 24,
                flexShrink: 0,
                borderRight: `1px solid ${palette.ruleHairline}`,
                paddingRight: 8,
              }}
            >
              {row.num}
            </span>
            <div style={{ display: "flex", gap: 10, flex: 1, alignItems: "center" }}>
              {row.segments.map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 8,
                    width: `${w}%`,
                    backgroundColor:
                      i === 1 ? palette.redaction : palette.inkFaint,
                    borderRadius: 1,
                  }}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Focus Callout Box snapping onto the key figure */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: 14,
            margin: "4px 0",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              fontSize: 12,
              fontWeight: 700,
              color: focusColor,
              width: 24,
              flexShrink: 0,
              borderRight: `2px solid ${focusColor}`,
              paddingRight: 8,
              paddingTop: 6,
              paddingBottom: 6,
            }}
          >
            <span>03</span>
            <span>04</span>
            <span>05</span>
          </div>

          <div
            style={{
              flex: 1,
              position: "relative",
              opacity: calloutOpacity,
              transform: `scale(${calloutScale})`,
              transformOrigin: "center center",
              backgroundColor: focusBg,
              border: `2.5px solid ${focusColor}`,
              padding: isVertical ? "18px 20px" : "20px 26px",
              borderRadius: 2,
              boxShadow: theme.isDark
                ? `0 0 24px rgba(0, 0, 0, 0.35)`
                : `0 8px 22px rgba(20, 18, 14, 0.08)`,
            }}
          >
            {/* Corner registration ticks */}
            <div
              style={{
                position: "absolute",
                top: -11,
                right: 14,
                backgroundColor: focusColor,
                color: theme.isDark ? "#090D16" : "#FFFFFF",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.12em",
                padding: "2px 8px",
                textTransform: "uppercase",
              }}
            >
              KEY DISCLOSURE
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ flex: "1 1 220px" }}>
                <div
                  style={{
                    fontSize: isVertical ? 12 : 13,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: focusColor,
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  LINE ITEM
                </div>
                <div
                  style={{
                    fontFamily: theme.fontBody,
                    fontSize: isVertical ? 20 : 22,
                    fontWeight: 700,
                    color: palette.ink,
                    lineHeight: 1.25,
                  }}
                >
                  {metricLabel}
                </div>
              </div>

              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: isVertical ? 38 : 44,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: focusColor,
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1.05,
                }}
              >
                {metricValue}
              </div>
            </div>
          </div>
        </div>

        {/* Trailing redacted/muted lines */}
        {bottomMutedLines.map((row) => (
          <div
            key={row.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                fontSize: 12,
                color: palette.inkMuted,
                opacity: 0.6,
                width: 24,
                flexShrink: 0,
                borderRight: `1px solid ${palette.ruleHairline}`,
                paddingRight: 8,
              }}
            >
              {row.num}
            </span>
            <div style={{ display: "flex", gap: 10, flex: 1, alignItems: "center" }}>
              {row.segments.map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 8,
                    width: `${w}%`,
                    backgroundColor: palette.inkFaint,
                    borderRadius: 1,
                  }}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Optional Footnote */}
        {note && (
          <div
            style={{
              marginTop: 6,
              paddingTop: 12,
              borderTop: `1px dashed ${palette.ruleHairline}`,
              fontSize: isVertical ? 13 : 14,
              lineHeight: 1.45,
              color: palette.inkMuted,
              fontFamily: theme.fontBody,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontMono,
                fontWeight: 700,
                color: palette.ink,
                marginRight: 8,
              }}
            >
              NOTE:
            </span>
            {note}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. WorldTradeMap
// ---------------------------------------------------------------------------

export type MapHubId =
  | "new-york"
  | "san-francisco"
  | "london"
  | "dublin"
  | "cayman"
  | "zurich"
  | "frankfurt"
  | "brussels"
  | "dubai"
  | "singapore"
  | "hong-kong"
  | "tokyo"
  | "beijing"
  | "sydney";

// Mapped onto a 1000x500 clean Equirectangular/Robinson-inspired editorial SVG grid:
// x = ((lon + 180) / 360) * 1000, y = ((80 - lat) / 138) * 500
export const MAP_HUBS: Record<
  MapHubId,
  { label: string; x: number; y: number; region: string }
> = {
  "san-francisco": { label: "San Francisco", x: 160, y: 153, region: "North America" },
  "new-york": { label: "New York", x: 294, y: 142, region: "North America" },
  cayman: { label: "Cayman Islands", x: 274, y: 220, region: "Caribbean" },
  dublin: { label: "Dublin", x: 482, y: 97, region: "Europe" },
  london: { label: "London", x: 500, y: 103, region: "Europe" },
  brussels: { label: "Brussels", x: 512, y: 106, region: "Europe" },
  frankfurt: { label: "Frankfurt", x: 524, y: 108, region: "Europe" },
  zurich: { label: "Zurich", x: 524, y: 118, region: "Europe" },
  dubai: { label: "Dubai", x: 654, y: 199, region: "Middle East" },
  singapore: { label: "Singapore", x: 788, y: 285, region: "Southeast Asia" },
  "hong-kong": { label: "Hong Kong", x: 817, y: 209, region: "East Asia" },
  beijing: { label: "Beijing", x: 823, y: 145, region: "East Asia" },
  tokyo: { label: "Tokyo", x: 888, y: 161, region: "East Asia" },
  sydney: { label: "Sydney", x: 920, y: 413, region: "Oceania" },
};

// Smart per-hub label offsets to prevent collisions in dense regions like Europe & East Asia
const HUB_LABEL_OFFSET: Record<
  MapHubId,
  { dx: number; dy: number; anchor: "start" | "middle" | "end" }
> = {
  "san-francisco": { dx: -10, dy: 4, anchor: "end" },
  "new-york": { dx: 11, dy: 4, anchor: "start" },
  cayman: { dx: 11, dy: 5, anchor: "start" },
  dublin: { dx: -12, dy: -6, anchor: "end" },
  london: { dx: -11, dy: 14, anchor: "end" },
  brussels: { dx: 0, dy: -13, anchor: "middle" },
  frankfurt: { dx: 12, dy: -6, anchor: "start" },
  zurich: { dx: 12, dy: 13, anchor: "start" },
  dubai: { dx: 11, dy: 5, anchor: "start" },
  singapore: { dx: -11, dy: 14, anchor: "end" },
  "hong-kong": { dx: 11, dy: 8, anchor: "start" },
  beijing: { dx: -11, dy: -8, anchor: "end" },
  tokyo: { dx: 11, dy: 4, anchor: "start" },
  sydney: { dx: -11, dy: 5, anchor: "end" },
};

// Clean stylized editorial world continent silhouettes aligned to the same 1000x500 grid
const CONTINENT_PATHS: Array<{ id: string; d: string }> = [
  // North America
  {
    id: "north-america",
    d: "M 42 54 L 68 38 L 118 36 L 166 42 L 210 38 L 245 48 L 260 72 L 278 66 L 306 76 L 348 104 L 352 122 L 325 130 L 302 138 L 292 152 L 284 176 L 278 200 L 268 197 L 263 180 L 244 178 L 232 192 L 236 212 L 254 218 L 255 232 L 270 246 L 286 258 L 280 264 L 256 248 L 238 232 L 215 215 L 194 206 L 188 188 L 172 172 L 158 153 L 156 128 L 142 104 L 112 84 L 78 78 L 48 84 L 36 68 Z",
  },
  // Greenland
  {
    id: "greenland",
    d: "M 342 14 L 404 12 L 434 26 L 420 56 L 388 72 L 368 62 L 352 38 Z",
  },
  // Cuba & Caribbean
  {
    id: "caribbean",
    d: "M 264 208 L 289 211 L 292 216 L 268 214 Z M 296 218 L 308 219 L 307 224 L 295 223 Z",
  },
  // South America
  {
    id: "south-america",
    d: "M 286 258 L 314 252 L 348 264 L 378 286 L 404 310 L 400 344 L 378 378 L 354 412 L 332 454 L 320 486 L 306 484 L 298 446 L 296 394 L 284 352 L 274 316 L 278 284 Z",
  },
  // Iceland
  {
    id: "iceland",
    d: "M 436 52 L 456 50 L 458 60 L 438 62 Z",
  },
  // Ireland
  {
    id: "ireland",
    d: "M 472 92 L 483 89 L 484 102 L 473 103 Z",
  },
  // Great Britain
  {
    id: "great-britain",
    d: "M 488 78 L 498 79 L 505 97 L 502 108 L 486 109 L 488 94 Z",
  },
  // Continental Europe
  {
    id: "europe",
    d: "M 476 138 L 502 134 L 512 128 L 502 118 L 512 103 L 526 96 L 524 84 L 516 74 L 528 52 L 552 36 L 580 34 L 588 52 L 570 72 L 560 88 L 576 92 L 594 106 L 588 128 L 570 136 L 560 154 L 548 156 L 542 140 L 534 150 L 524 140 L 520 132 L 508 144 L 494 158 L 476 156 Z",
  },
  // Africa
  {
    id: "africa",
    d: "M 478 164 L 516 162 L 552 174 L 590 179 L 610 212 L 626 236 L 642 246 L 628 278 L 612 312 L 606 352 L 584 394 L 556 416 L 542 406 L 534 366 L 522 326 L 518 286 L 498 272 L 468 270 L 452 242 L 456 208 L 468 182 Z",
  },
  // Madagascar
  {
    id: "madagascar",
    d: "M 624 342 L 635 338 L 636 372 L 624 374 Z",
  },
  // Asia Mainland
  {
    id: "asia",
    d: "M 588 52 L 646 38 L 714 32 L 788 34 L 866 42 L 944 52 L 952 72 L 916 84 L 906 112 L 882 104 L 868 128 L 856 146 L 852 162 L 842 158 L 840 138 L 824 144 L 832 166 L 838 188 L 822 212 L 798 218 L 802 244 L 788 256 L 790 284 L 780 282 L 774 252 L 758 232 L 742 224 L 728 242 L 716 264 L 702 238 L 690 208 L 664 202 L 656 196 L 664 218 L 634 236 L 616 212 L 598 180 L 582 164 L 584 146 L 606 144 L 612 130 L 594 114 Z",
  },
  // Sri Lanka
  {
    id: "sri-lanka",
    d: "M 723 262 L 729 264 L 727 273 L 721 271 Z",
  },
  // Taiwan
  {
    id: "taiwan",
    d: "M 835 201 L 841 203 L 839 214 L 833 212 Z",
  },
  // Japan
  {
    id: "japan",
    d: "M 894 128 L 906 132 L 904 144 L 892 142 Z M 872 166 L 886 154 L 896 148 L 898 162 L 884 172 L 868 176 Z",
  },
  // Philippines
  {
    id: "philippines",
    d: "M 836 226 L 846 230 L 850 256 L 838 258 L 834 242 Z",
  },
  // Indonesia & Maritime SE Asia
  {
    id: "indonesia",
    d: "M 768 282 L 786 296 L 792 310 L 774 300 Z M 796 310 L 826 314 L 826 321 L 796 317 Z M 812 276 L 832 278 L 830 298 L 810 296 Z M 840 284 L 852 288 L 848 304 L 838 300 Z M 866 296 L 904 304 L 902 318 L 866 308 Z",
  },
  // Australia
  {
    id: "australia",
    d: "M 818 362 L 844 336 L 876 332 L 900 334 L 924 366 L 928 398 L 916 426 L 890 426 L 866 410 L 836 414 L 814 398 Z",
  },
  // Tasmania
  {
    id: "tasmania",
    d: "M 902 436 L 914 436 L 911 446 L 903 444 Z",
  },
  // New Zealand
  {
    id: "new-zealand",
    d: "M 962 418 L 974 426 L 966 440 L 958 434 Z M 950 442 L 962 446 L 950 464 L 942 458 Z",
  },
];

interface Point {
  x: number;
  y: number;
}

function getArcControlPoint(from: Point, to: Point): Point {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  // Lift arc gracefully northward for readable editorial great-circle curvature
  const lift = Math.min(135, Math.max(28, dist * 0.28));
  return {
    x: mx,
    y: Math.max(24, my - lift),
  };
}

function evalQuadBezier(p0: Point, p1: Point, p2: Point, t: number): Point {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function approximateQuadBezierLength(p0: Point, p1: Point, p2: Point): number {
  const steps = 28;
  let total = 0;
  let prev = p0;
  for (let i = 1; i <= steps; i++) {
    const cur = evalQuadBezier(p0, p1, p2, i / steps);
    total += Math.hypot(cur.x - prev.x, cur.y - prev.y);
    prev = cur;
  }
  return total;
}

export interface WorldTradeMapProps {
  hubs?: MapHubId[];
  arcs?: Array<{ from: MapHubId; to: MapHubId; label?: string; color?: string }>;
  caption?: string;
  theme: ThemePalette;
  delayFrames?: number;
  width?: number;
  height?: number;
}

export const WorldTradeMap: React.FC<WorldTradeMapProps> = ({
  hubs,
  arcs = [],
  caption,
  theme,
  delayFrames = 0,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { width: videoW, height: videoH, fps } = useVideoConfig();
  const isVertical = videoH > videoW;
  const uid = sanitizeSvgId(React.useId());
  const palette = getPaperColors(theme);

  const mapEnter = delayedSpring(frame, fps, delayFrames, {
    damping: 18,
    stiffness: 140,
    mass: 0.9,
  });
  const mapOpacity = interpolate(frame - delayFrames, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapY = interpolate(mapEnter, [0, 1], [24, 0]);

  // Resolve active hubs: explicit hubs + all arc endpoints (fallback to key financial hubs if empty)
  const activeHubSet = new Set<MapHubId>(hubs ?? []);
  for (const arc of arcs) {
    activeHubSet.add(arc.from);
    activeHubSet.add(arc.to);
  }
  if (activeHubSet.size === 0) {
    activeHubSet.add("new-york");
    activeHubSet.add("london");
    activeHubSet.add("singapore");
    activeHubSet.add("tokyo");
  }
  const activeHubs = Array.from(activeHubSet);

  const resolvedWidth = width ?? (isVertical ? 960 : 1180);
  const resolvedHeight = height ?? Math.round(resolvedWidth * 0.5);

  const oceanBg = theme.isDark ? "#0B1220" : "#F3EFE4";
  const landFill = theme.isDark ? "#1E293B" : "#DDD6C7";
  const landStroke = theme.isDark ? "#334155" : "#BDB4A2";
  const gridStroke = theme.isDark
    ? "rgba(148, 163, 184, 0.13)"
    : "rgba(120, 113, 108, 0.2)";
  const coordText = theme.isDark
    ? "rgba(148, 163, 184, 0.52)"
    : "rgba(87, 83, 78, 0.56)";

  // Latitude lines: 60°N, 30°N, 0° (Equator), 30°S
  const latLines = [
    { label: "60°N", y: Math.round(((80 - 60) / 138) * 500) },
    { label: "30°N", y: Math.round(((80 - 30) / 138) * 500) },
    { label: "0°", y: Math.round(((80 - 0) / 138) * 500), equator: true },
    { label: "30°S", y: Math.round(((80 - -30) / 138) * 500) },
  ];

  // Longitude meridians
  const lonLines = [167, 333, 500, 667, 833];

  return (
    <div
      style={{
        width: resolvedWidth,
        maxWidth: "100%",
        opacity: mapOpacity,
        transform: `translateY(${mapY}px)`,
        backgroundColor: oceanBg,
        border: `1px solid ${palette.paperEdge}`,
        boxShadow: palette.shadow,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* SVG Cartographic Viewport */}
      <svg
        viewBox="0 0 1000 500"
        width="100%"
        height={resolvedHeight}
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block" }}
      >
        {/* Subtle editorial ocean vignette */}
        <rect x={0} y={0} width={1000} height={500} fill={oceanBg} />

        {/* Latitude & Longitude Grid */}
        <g>
          {latLines.map((lat) => (
            <g key={lat.label}>
              <line
                x1={0}
                y1={lat.y}
                x2={1000}
                y2={lat.y}
                stroke={gridStroke}
                strokeWidth={lat.equator ? 1.1 : 0.75}
                strokeDasharray={lat.equator ? "6 4" : "2 5"}
              />
              <text
                x={12}
                y={lat.y - 5}
                fill={coordText}
                fontSize={10}
                fontFamily={theme.fontMono}
                letterSpacing="0.06em"
              >
                {lat.label}
              </text>
            </g>
          ))}
          {lonLines.map((x) => (
            <line
              key={x}
              x1={x}
              y1={0}
              x2={x}
              y2={500}
              stroke={gridStroke}
              strokeWidth={0.75}
              strokeDasharray="2 6"
            />
          ))}
        </g>

        {/* Stylized Continent Silhouettes */}
        <g>
          {CONTINENT_PATHS.map((land) => (
            <path
              key={land.id}
              d={land.d}
              fill={landFill}
              stroke={landStroke}
              strokeWidth={1.15}
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* Trade / Capital Flow Arcs */}
        <g>
          {arcs.map((arc, idx) => {
            const fromHub = MAP_HUBS[arc.from];
            const toHub = MAP_HUBS[arc.to];
            if (!fromHub || !toHub) return null;

            const p0: Point = { x: fromHub.x, y: fromHub.y };
            const p2: Point = { x: toHub.x, y: toHub.y };
            const p1 = getArcControlPoint(p0, p2);
            const pathD = `M ${p0.x} ${p0.y} Q ${p1.x} ${p1.y} ${p2.x} ${p2.y}`;
            const arcLen = approximateQuadBezierLength(p0, p1, p2);

            const arcStart = delayFrames + 12 + idx * 10;
            const drawProgress = clamp01(
              interpolate(frame - arcStart, [0, 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            );
            // Smooth cubic ease-in-out
            const eased =
              drawProgress < 0.5
                ? 4 * drawProgress * drawProgress * drawProgress
                : 1 - Math.pow(-2 * drawProgress + 2, 3) / 2;

            const arcColor =
              arc.color ??
              (idx % 2 === 0 ? theme.accent : theme.accentSecondary);

            // Travelling dot follows leading tip during draw, then loops softly along route
            const loopFrame = Math.max(0, frame - (arcStart + 30));
            const travellerT =
              drawProgress < 1
                ? eased
                : ((loopFrame % 75) / 75);
            const dotPos = evalQuadBezier(p0, p1, p2, travellerT);
            const showDot = drawProgress > 0.02;

            // Midpoint badge pops in once arc passes 50%
            const midPos = evalQuadBezier(p0, p1, p2, 0.5);
            const badgeOpacity = interpolate(
              drawProgress,
              [0.45, 0.72],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const badgeWidth = arc.label
              ? Math.max(66, arc.label.length * 7.2 + 18)
              : 0;

            return (
              <g key={`${arc.from}-${arc.to}-${idx}`}>
                {/* Faint dashed guide line */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={arcColor}
                  strokeOpacity={0.22 * mapOpacity}
                  strokeWidth={1.25}
                  strokeDasharray="4 4"
                />

                {/* Animated primary arc stroke */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={arcColor}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeDasharray={arcLen}
                  strokeDashoffset={arcLen * (1 - eased)}
                />

                {/* Travelling dot with lightweight concentric halo (no feGaussianBlur) */}
                {showDot && (
                  <g>
                    <circle
                      cx={dotPos.x}
                      cy={dotPos.y}
                      r={10}
                      fill={arcColor}
                      fillOpacity={0.14}
                    />
                    <circle
                      cx={dotPos.x}
                      cy={dotPos.y}
                      r={6.5}
                      fill={arcColor}
                      fillOpacity={0.3}
                    />
                    <circle
                      cx={dotPos.x}
                      cy={dotPos.y}
                      r={3.5}
                      fill="#FFFFFF"
                      stroke={arcColor}
                      strokeWidth={2}
                    />
                  </g>
                )}

                {/* Midpoint label badge */}
                {arc.label && badgeOpacity > 0.01 && (
                  <g
                    opacity={badgeOpacity}
                    transform={`translate(${midPos.x}, ${midPos.y - 12})`}
                  >
                    <rect
                      x={-badgeWidth / 2}
                      y={-11}
                      width={badgeWidth}
                      height={21}
                      rx={3}
                      fill={theme.isDark ? "#0F172A" : "#FAF6EC"}
                      stroke={arcColor}
                      strokeWidth={1.35}
                    />
                    <text
                      x={0}
                      y={3}
                      textAnchor="middle"
                      fill={theme.isDark ? "#F8FAFC" : "#141414"}
                      fontSize={10.5}
                      fontWeight={700}
                      fontFamily={theme.fontMono}
                      letterSpacing="0.04em"
                    >
                      {arc.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Pulsing Concentric Hub Markers */}
        <g>
          {activeHubs.map((hubId, idx) => {
            const hub = MAP_HUBS[hubId];
            if (!hub) return null;
            const offset = HUB_LABEL_OFFSET[hubId];

            const hubDelay = delayFrames + 6 + idx * 3;
            const hubPop = delayedSpring(frame, fps, hubDelay, {
              damping: 14,
              stiffness: 210,
              mass: 0.7,
            });

            // Continuous gentle radar pulse ring
            const pulseCycle = ((frame + idx * 14) % 54) / 54;
            const pulseRadius = 5 + pulseCycle * 15;
            const pulseOpacity = (1 - pulseCycle) * 0.55 * clamp01(hubPop);

            const markerColor = theme.accent;

            return (
              <g
                key={hubId}
                transform={`translate(${hub.x}, ${hub.y})`}
                opacity={clamp01(hubPop)}
              >
                {/* Pulsing concentric ring */}
                <circle
                  cx={0}
                  cy={0}
                  r={pulseRadius}
                  fill="none"
                  stroke={markerColor}
                  strokeWidth={1.4}
                  opacity={pulseOpacity}
                />
                {/* Outer static halo */}
                <circle
                  cx={0}
                  cy={0}
                  r={7.5 * Math.min(1.15, hubPop)}
                  fill={markerColor}
                  fillOpacity={0.18}
                />
                {/* Core pin */}
                <circle
                  cx={0}
                  cy={0}
                  r={4.2 * Math.min(1.15, hubPop)}
                  fill={markerColor}
                  stroke={theme.isDark ? "#0B1220" : "#FAF6EC"}
                  strokeWidth={1.8}
                />

                {/* City label with crisp readability halo */}
                <text
                  x={offset.dx}
                  y={offset.dy}
                  textAnchor={offset.anchor}
                  fontFamily={theme.fontMono}
                  fontSize={11.5}
                  fontWeight={700}
                  letterSpacing="0.05em"
                  stroke={oceanBg}
                  strokeWidth={3.8}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fill={palette.ink}
                >
                  {hub.label.toUpperCase()}
                </text>
              </g>
            );
          })}
        </g>

        {/* Subtle editorial map frame corner registration */}
        <rect
          x={6}
          y={6}
          width={988}
          height={488}
          fill="none"
          stroke={palette.ruleHairline}
          strokeWidth={1}
        />
      </svg>

      {/* Optional Caption Footer */}
      {caption && (
        <div
          style={{
            padding: isVertical ? "12px 18px" : "13px 22px",
            borderTop: `1px solid ${palette.paperEdge}`,
            backgroundColor: palette.paperBg,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: isVertical ? 12 : 13,
              color: palette.inkMuted,
              letterSpacing: "0.04em",
            }}
          >
            {caption}
          </div>
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: palette.inkMuted,
              opacity: 0.75,
              whiteSpace: "nowrap",
            }}
          >
            GLOBAL FLOW • PROJECTION
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. ReceiptBreakdown
// ---------------------------------------------------------------------------

export interface ReceiptBreakdownProps {
  merchant: string;
  subtitle?: string;
  items: Array<{
    label: string;
    amount: string;
    negative?: boolean;
    highlight?: boolean;
  }>;
  totalLabel: string;
  totalAmount: string;
  footnote?: string;
  theme: ThemePalette;
  delayFrames?: number;
  width?: number | string;
}

export const ReceiptBreakdown: React.FC<ReceiptBreakdownProps> = ({
  merchant,
  subtitle,
  items,
  totalLabel,
  totalAmount,
  footnote,
  theme,
  delayFrames = 0,
  width,
}) => {
  const frame = useCurrentFrame();
  const { width: videoW, height: videoH, fps } = useVideoConfig();
  const isVertical = videoH > videoW;
  const palette = getPaperColors(theme);

  const cardEnter = delayedSpring(frame, fps, delayFrames, {
    damping: 17,
    stiffness: 165,
    mass: 0.85,
  });
  const cardOpacity = interpolate(frame - delayFrames, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardY = interpolate(cardEnter, [0, 1], [36, 0]);

  const itemStagger = 6;
  const totalDelay = delayFrames + 10 + items.length * itemStagger;
  const totalSpring = delayedSpring(frame, fps, totalDelay, {
    damping: 14,
    stiffness: 200,
    mass: 0.8,
  });
  const totalOpacity = interpolate(frame - totalDelay, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const resolvedWidth = width ?? (isVertical ? 760 : 540);
  const receiptBg = theme.isDark ? "#131A26" : "#FAF8F2";

  // Generate crisp serrated zig-zag SVG polygon points along 500-unit width
  const teethCount = 26;
  const toothW = 500 / teethCount;
  const zigPoints: string[] = ["0,0", "500,0", "500,4"];
  for (let i = teethCount; i >= 1; i--) {
    const xMid = (i - 0.5) * toothW;
    const xLeft = (i - 1) * toothW;
    zigPoints.push(`${xMid.toFixed(1)},14`);
    zigPoints.push(`${xLeft.toFixed(1)},4`);
  }
  const zigPath = `M ${zigPoints.join(" L ")} Z`;

  // Subtle decorative barcode widths
  const barcodeBars = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 3, 1];

  return (
    <div
      style={{
        width: resolvedWidth,
        maxWidth: "100%",
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
        filter: theme.isDark
          ? "drop-shadow(0 20px 36px rgba(0, 0, 0, 0.55))"
          : "drop-shadow(0 18px 28px rgba(20, 18, 14, 0.15))",
      }}
    >
      {/* Receipt Paper Body */}
      <div
        style={{
          backgroundColor: receiptBg,
          borderTop: `1px solid ${palette.paperEdge}`,
          borderLeft: `1px solid ${palette.paperEdge}`,
          borderRight: `1px solid ${palette.paperEdge}`,
          padding: isVertical ? "28px 30px 20px" : "30px 34px 22px",
          color: palette.ink,
          fontFamily: theme.fontMono,
        }}
      >
        {/* Merchant Masthead */}
        <div
          style={{
            textAlign: "center",
            paddingBottom: 16,
            borderBottom: `1.5px dashed ${palette.ruleHairline}`,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: isVertical ? 23 : 24,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: palette.ink,
            }}
          >
            {merchant}
          </div>
          {subtitle && (
            <div
              style={{
                marginTop: 6,
                fontSize: isVertical ? 13 : 14,
                color: palette.inkMuted,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>

        {/* Column Header Micro-labels */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: palette.inkMuted,
            opacity: 0.78,
            marginBottom: 12,
          }}
        >
          <span>DESCRIPTION</span>
          <span>AMOUNT</span>
        </div>

        {/* Line Items printing in sequentially */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, idx) => {
            const itemDelay = delayFrames + 8 + idx * itemStagger;
            const itemSpring = delayedSpring(frame, fps, itemDelay, {
              damping: 16,
              stiffness: 220,
              mass: 0.65,
            });
            const itemOpacity = interpolate(frame - itemDelay, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const itemY = interpolate(itemSpring, [0, 1], [12, 0]);

            const amountColor = item.negative
              ? theme.danger
              : item.highlight
                ? theme.accent
                : palette.ink;

            const rowHighlightBg = item.highlight
              ? theme.isDark
                ? "rgba(245, 158, 11, 0.14)"
                : "rgba(217, 119, 6, 0.12)"
              : "transparent";

            return (
              <div
                key={`${item.label}-${idx}`}
                style={{
                  opacity: itemOpacity,
                  transform: `translateY(${itemY}px)`,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                  padding: item.highlight ? "7px 10px" : "3px 0",
                  margin: item.highlight ? "0 -10px" : 0,
                  backgroundColor: rowHighlightBg,
                  borderLeft: item.highlight
                    ? `3px solid ${theme.accentSecondary}`
                    : "none",
                  borderRadius: item.highlight ? 2 : 0,
                }}
              >
                <span
                  style={{
                    fontSize: isVertical ? 16 : 17,
                    fontWeight: item.highlight ? 700 : 500,
                    color: palette.ink,
                    lineHeight: 1.3,
                  }}
                >
                  {item.label}
                </span>

                {/* Dotted leader */}
                <span
                  style={{
                    flex: 1,
                    borderBottom: `1.5px dotted ${palette.ruleHairline}`,
                    transform: "translateY(-4px)",
                    minWidth: 16,
                  }}
                />

                <span
                  style={{
                    fontSize: isVertical ? 17 : 18,
                    fontWeight: item.highlight || item.negative ? 700 : 600,
                    color: amountColor,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.amount}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bold Double-Ruled Total Bar */}
        <div
          style={{
            marginTop: 20,
            opacity: totalOpacity,
            transform: `scale(${interpolate(totalSpring, [0, 1], [0.96, 1])})`,
            transformOrigin: "center center",
          }}
        >
          <div
            style={{
              borderTop: `2.5px solid ${palette.ruleStrong}`,
              borderBottom: `1px solid ${palette.ruleStrong}`,
              height: 4,
              marginBottom: 12,
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 16,
            }}
          >
            <span
              style={{
                fontSize: isVertical ? 18 : 19,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: palette.ink,
              }}
            >
              {totalLabel}
            </span>
            <span
              style={{
                fontSize: isVertical ? 26 : 28,
                fontWeight: 800,
                fontVariantNumeric: "tabular-nums",
                color: palette.ink,
                letterSpacing: "-0.02em",
              }}
            >
              {totalAmount}
            </span>
          </div>
          <div
            style={{
              borderTop: `1px solid ${palette.ruleStrong}`,
              borderBottom: `2.5px solid ${palette.ruleStrong}`,
              height: 4,
              marginTop: 12,
            }}
          />
        </div>

        {/* Footnote & Archival Barcode */}
        {footnote && (
          <div
            style={{
              marginTop: 16,
              textAlign: "center",
              fontSize: isVertical ? 12 : 13,
              lineHeight: 1.45,
              color: palette.inkMuted,
            }}
          >
            {footnote}
          </div>
        )}

        <div
          style={{
            marginTop: 18,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 2.5,
            opacity: theme.isDark ? 0.25 : 0.22,
          }}
        >
          {barcodeBars.map((barW, i) => (
            <div
              key={i}
              style={{
                width: barW * 1.6,
                height: 20,
                backgroundColor: palette.ink,
              }}
            />
          ))}
        </div>
      </div>

      {/* Serrated Zig-Zag SVG Bottom Edge */}
      <svg
        viewBox="0 0 500 16"
        preserveAspectRatio="none"
        style={{
          display: "block",
          width: "100%",
          height: 14,
          marginTop: -1,
        }}
      >
        <path d={zigPath} fill={receiptBg} />
        <polyline
          points={zigPoints.slice(2).join(" ")}
          fill="none"
          stroke={palette.paperEdge}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. EditorialStamp
// ---------------------------------------------------------------------------

export interface EditorialStampProps {
  text: string;
  tone?: "danger" | "accent" | "brass";
  angle?: number;
  delayFrames?: number;
  theme: ThemePalette;
  size?: "sm" | "md" | "lg";
}

export const EditorialStamp: React.FC<EditorialStampProps> = ({
  text,
  tone = "danger",
  angle = -8,
  delayFrames = 0,
  theme,
  size = "md",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = delayedSpring(frame, fps, delayFrames, {
    damping: 11,
    stiffness: 270,
    mass: 0.65,
  });

  const opacity = interpolate(frame - delayFrames, [0, 3.5], [0, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slams from scale(2.1) -> scale(1) with spring overshoot
  const scale = interpolate(slam, [0, 1], [2.1, 1]);
  const rotate = interpolate(slam, [0, 1], [angle - 6, angle]);

  const toneColor =
    tone === "danger"
      ? theme.danger
      : tone === "accent"
        ? theme.accent
        : theme.accentSecondary;

  const sizeStyles = {
    sm: {
      fontSize: 16,
      padY: 6,
      padX: 14,
      outerBorder: 3,
      innerBorder: 1.5,
      gap: 3,
      letterSpacing: "0.14em",
    },
    md: {
      fontSize: 24,
      padY: 9,
      padX: 22,
      outerBorder: 4,
      innerBorder: 1.75,
      gap: 4,
      letterSpacing: "0.16em",
    },
    lg: {
      fontSize: 36,
      padY: 13,
      padX: 30,
      outerBorder: 5,
      innerBorder: 2,
      gap: 5,
      letterSpacing: "0.18em",
    },
  }[size];

  const inkTint = theme.isDark
    ? "rgba(0, 0, 0, 0.22)"
    : "rgba(255, 252, 245, 0.28)";

  return (
    <div
      style={{
        display: "inline-block",
        opacity,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: "center center",
        border: `${sizeStyles.outerBorder}px solid ${toneColor}`,
        borderRadius: 4,
        padding: sizeStyles.gap,
        backgroundColor: inkTint,
        boxShadow: theme.isDark
          ? `0 6px 20px rgba(0, 0, 0, 0.35)`
          : `0 4px 12px rgba(20, 18, 14, 0.08)`,
        position: "relative",
        userSelect: "none",
      }}
    >
      {/* Inner double border */}
      <div
        style={{
          border: `${sizeStyles.innerBorder}px solid ${toneColor}`,
          borderRadius: 2,
          padding: `${sizeStyles.padY}px ${sizeStyles.padX}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: size === "sm" ? 8 : 12,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle distressed ink-stamp texture dots */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 60"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: theme.isDark ? 0.14 : 0.18,
          }}
        >
          <circle cx="22" cy="14" r="1.4" fill={theme.bg} />
          <circle cx="58" cy="46" r="1.8" fill={theme.bg} />
          <circle cx="94" cy="18" r="1.2" fill={theme.bg} />
          <circle cx="132" cy="42" r="1.7" fill={theme.bg} />
          <circle cx="170" cy="20" r="1.5" fill={theme.bg} />
          <circle cx="148" cy="12" r="1.1" fill={theme.bg} />
          <circle cx="40" cy="36" r="1.3" fill={theme.bg} />
        </svg>

        <span
          style={{
            width: size === "sm" ? 5 : 7,
            height: size === "sm" ? 5 : 7,
            borderRadius: "50%",
            backgroundColor: toneColor,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: theme.fontMono,
            fontSize: sizeStyles.fontSize,
            fontWeight: 900,
            letterSpacing: sizeStyles.letterSpacing,
            textTransform: "uppercase",
            color: toneColor,
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
        <span
          style={{
            width: size === "sm" ? 5 : 7,
            height: size === "sm" ? 5 : 7,
            borderRadius: "50%",
            backgroundColor: toneColor,
            flexShrink: 0,
          }}
        />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 6. StickerCutout
// ---------------------------------------------------------------------------

export interface StickerCutoutProps {
  children: React.ReactNode;
  label?: string;
  badge?: string;
  tiltDeg?: number;
  delayFrames?: number;
  theme: ThemePalette;
  padding?: number;
}

export const StickerCutout: React.FC<StickerCutoutProps> = ({
  children,
  label,
  badge,
  tiltDeg = 1.2,
  delayFrames = 0,
  theme,
  padding = 24,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getPaperColors(theme);

  const enter = delayedSpring(frame, fps, delayFrames, {
    damping: 15,
    stiffness: 175,
    mass: 0.8,
  });

  const opacity = interpolate(frame - delayFrames, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle continuous floating micro-motion once mounted
  const activeFrames = Math.max(0, frame - delayFrames);
  const floatY = Math.sin(activeFrames / 24) * 3.5 * clamp01(enter);
  const floatTilt = Math.sin(activeFrames / 34) * 0.55 * clamp01(enter);

  const translateY = interpolate(enter, [0, 1], [28, 0]) + floatY;
  const scale = interpolate(enter, [0, 1], [0.88, 1]);
  const rotate = tiltDeg + floatTilt;

  const dieCutOuter = theme.isDark ? "#E2E8F0" : "#FFFDF8";
  const innerCardBg = theme.isDark ? "#141C2B" : "#F8F4EA";
  const innerBorder = theme.isDark
    ? "rgba(255, 255, 255, 0.1)"
    : "rgba(20, 20, 20, 0.1)";

  return (
    <div
      style={{
        display: "inline-block",
        position: "relative",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: "center center",
        paddingBottom: label ? 16 : 0,
      }}
    >
      {/* Die-cut archival sticker outer frame */}
      <div
        style={{
          backgroundColor: dieCutOuter,
          padding: 7,
          borderRadius: 10,
          boxShadow: theme.isDark
            ? "0 22px 44px rgba(0, 0, 0, 0.58), 0 6px 14px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(255,255,255,0.12)"
            : "0 20px 38px rgba(20, 18, 14, 0.18), 0 6px 12px rgba(20, 18, 14, 0.11), 0 1px 2px rgba(20, 18, 14, 0.14)",
          position: "relative",
        }}
      >
        {/* Inner content surface */}
        <div
          style={{
            backgroundColor: innerCardBg,
            border: `1px solid ${innerBorder}`,
            borderRadius: 5,
            padding,
            color: theme.text,
            position: "relative",
          }}
        >
          {children}
        </div>

        {/* Optional top-right editorial badge */}
        {badge && (
          <div
            style={{
              position: "absolute",
              top: -12,
              right: 16,
              backgroundColor: theme.accent,
              color: theme.isDark ? "#090D16" : "#FAF6EC",
              fontFamily: theme.fontMono,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "4px 11px",
              borderRadius: 3,
              border: `2px solid ${dieCutOuter}`,
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.18)",
              transform: "rotate(1.5deg)",
            }}
          >
            {badge}
          </div>
        )}
      </div>

      {/* Optional bottom archival monospace tape label */}
      {label && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 0,
            transform: "translateX(-50%) rotate(-1.4deg)",
            backgroundColor: palette.tapeBg,
            border: `1px solid ${palette.tapeBorder}`,
            padding: "5px 16px",
            boxShadow: theme.isDark
              ? "0 4px 12px rgba(0, 0, 0, 0.4)"
              : "0 4px 10px rgba(20, 18, 14, 0.12)",
            fontFamily: theme.fontMono,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: palette.tapeInk,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
