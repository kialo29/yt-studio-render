import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ThumbnailConfig, VideoProject } from "./schema";
import { getTheme } from "./themes";

export type ThumbnailProps = {
  project: VideoProject;
  variantIndex?: number;
};

function resolveImg(src: string): string {
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  return staticFile(src.replace(/^\/+/, ""));
}

const ACCENT_PALETTES = [
  { eyebrowBg: "#F59E0B", eyebrowText: "#18181B", highlightBg: "#2563EB" },
  { eyebrowBg: "#EF4444", eyebrowText: "#FFFFFF", highlightBg: "#065F46" },
  { eyebrowBg: "#10B981", eyebrowText: "#18181B", highlightBg: "#1E3A8A" },
];

const MARGINAL_PALETTES = [
  { eyebrowBg: "#0F3D2E", eyebrowText: "#F7F3EA", highlightBg: "#D97706" },
  { eyebrowBg: "#B91C1C", eyebrowText: "#FFFFFF", highlightBg: "#0F3D2E" },
  { eyebrowBg: "#D97706", eyebrowText: "#141414", highlightBg: "#141414" },
];

const SANS_HEAVY = "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const MONO_HEAVY = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

function computeHeadlineSize(headline: string, maxBase = 120): number {
  const len = headline.trim().length;
  if (len <= 13) return maxBase;
  if (len <= 20) return Math.round(maxBase * 0.89);
  if (len <= 28) return Math.round(maxBase * 0.78);
  if (len <= 38) return Math.round(maxBase * 0.68);
  return Math.round(maxBase * 0.58);
}

function renderHighlightedHeadline(
  headline: string,
  accentWord: string | undefined,
  mode: "dark-text" | "cream-marker"
): React.ReactNode {
  if (!accentWord) return headline;
  const idx = headline.toLowerCase().indexOf(accentWord.toLowerCase());
  if (idx === -1) return headline;

  const before = headline.slice(0, idx);
  const match = headline.slice(idx, idx + accentWord.length);
  const after = headline.slice(idx + accentWord.length);

  if (mode === "dark-text") {
    return (
      <>
        {before}
        <span style={{ color: "#FACC15" }}>{match}</span>
        {after}
      </>
    );
  }

  return (
    <>
      {before}
      <span
        style={{
          backgroundColor: "#FDE047",
          color: "#141414",
          padding: "0 10px",
          borderRadius: 8,
          boxDecorationBreak: "clone",
        }}
      >
        {match}
      </span>
      {after}
    </>
  );
}

function stampColors(tone?: ThumbnailConfig["stampTone"]): {
  bg: string;
  fg: string;
  border: string;
} {
  switch (tone) {
    case "forest":
      return { bg: "#0F3D2E", fg: "#F7F3EA", border: "#141414" };
    case "gold":
    case "brass":
      return { bg: "#FACC15", fg: "#141414", border: "#141414" };
    case "danger":
    default:
      return { bg: "#DC2626", fg: "#FFFFFF", border: "#141414" };
  }
}

/**
 * Archetype A: Dark Documentary Thriller (#111413 obsidian + high-contrast real photo + 2-4 giant words).
 * Strictly protects bottom-right 250x105px YouTube timestamp zone.
 */
const DarkThrillerThumbnail: React.FC<{
  cfg: ThumbnailConfig;
  brandName?: string;
}> = ({ cfg, brandName }) => {
  const imgSrc = cfg.photoSrc || cfg.backgroundImage;
  const photoStyle = cfg.photoStyle || (cfg.photoSrc ? "polaroid" : "full-bleed");
  const fontSize = computeHeadlineSize(cfg.headline, 122);
  const stamp = stampColors(cfg.stampTone ?? "danger");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#111413",
        fontFamily: SANS_HEAVY,
        overflow: "hidden",
      }}
    >
      {/* Subtle dark investigation micro-grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(247,243,234,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,243,234,0.045) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Dramatic crimson/amber studio rim light behind right subject */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 78% 46%, rgba(220,38,38,0.28) 0%, rgba(217,119,6,0.14) 32%, rgba(17,20,19,0) 64%)",
        }}
      />

      {/* Right-hand real photograph: full-bleed vignette OR physical framed investigation print */}
      {imgSrc && photoStyle === "full-bleed" && (
        <>
          <Img
            src={resolveImg(imgSrc)}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "62%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              filter: "contrast(1.1) saturate(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg, #111413 0%, #111413 38%, rgba(17,20,19,0.88) 49%, rgba(17,20,19,0.22) 66%, rgba(17,20,19,0.08) 100%)",
            }}
          />
        </>
      )}

      {imgSrc && photoStyle !== "full-bleed" && (
        <div
          style={{
            position: "absolute",
            top: 38,
            right: 52,
            width: 514,
            height: 532,
            backgroundColor: photoStyle === "polaroid" ? "#FFFDF9" : "#1C211F",
            border: photoStyle === "polaroid" ? "4px solid #FFFDF9" : "3.5px solid rgba(247,243,234,0.28)",
            borderRadius: 18,
            padding: photoStyle === "polaroid" ? "16px 16px 56px 16px" : 12,
            boxShadow: "0 28px 60px rgba(0,0,0,0.68)",
            transform: "rotate(2.2deg)",
            zIndex: 6,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Masking tape strip */}
          <div
            style={{
              position: "absolute",
              top: -16,
              left: "50%",
              width: 132,
              height: 32,
              transform: "translateX(-50%) rotate(-3deg)",
              backgroundColor: "rgba(245, 232, 199, 0.86)",
              border: "1.5px solid rgba(20,20,20,0.18)",
              borderRadius: 4,
              zIndex: 8,
            }}
          />
          <div style={{ flex: 1, overflow: "hidden", borderRadius: 10, position: "relative" }}>
            <Img
              src={resolveImg(imgSrc)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "contrast(1.08) saturate(1.05)",
              }}
            />
          </div>
          {cfg.photoCaption && (
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: 20,
                right: 20,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: MONO_HEAVY,
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: "0.08em",
                color: photoStyle === "polaroid" ? "#141414" : "#F7F3EA",
                textTransform: "uppercase",
              }}
            >
              <span>{cfg.photoCaption}</span>
              <span style={{ color: "#DC2626" }}>
                ●{" "}
                {/uk\b|brit|london|nationwide|boe|£/i.test(
                  `${cfg.eyebrow ?? ""} ${cfg.arrowLabel ?? ""} ${cfg.photoCaption ?? ""} ${cfg.headline ?? ""} ${cfg.stampText ?? ""}`
                )
                  ? "UK FILING"
                  : "SEC EDGAR"}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Optional red/gold vector pointer arrow */}
      {cfg.arrowLabel && (
        <div
          style={{
            position: "absolute",
            top: 34,
            right: 472,
            zIndex: 14,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              backgroundColor: "#FACC15",
              color: "#141414",
              fontFamily: MONO_HEAVY,
              fontSize: 21,
              fontWeight: 900,
              letterSpacing: "0.06em",
              border: "2.5px solid #141414",
              boxShadow: "4px 4px 0 rgba(0,0,0,0.45)",
            }}
          >
            {cfg.arrowLabel}
          </span>
          <svg width="76" height="44" viewBox="0 0 76 44">
            <path
              d="M 4 18 Q 38 4 66 26"
              fill="none"
              stroke="#FACC15"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 52 29 L 69 28 L 62 12"
              fill="none"
              stroke="#FACC15"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Left-hand giant typography stack */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%",
          width: imgSrc ? "58%" : "88%",
          padding: "54px 60px",
          gap: 24,
        }}
      >
        {(cfg.eyebrow || brandName) && (
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              padding: "9px 18px",
              borderRadius: 8,
              backgroundColor: "rgba(247,243,234,0.10)",
              border: "2px solid rgba(247,243,234,0.24)",
              color: "#F7F3EA",
              fontFamily: MONO_HEAVY,
              fontSize: 21,
              fontWeight: 900,
              letterSpacing: "0.11em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#EF4444",
              }}
            />
            {cfg.eyebrow || brandName}
          </div>
        )}

        <div
          style={{
            fontSize,
            fontWeight: 900,
            lineHeight: 0.94,
            letterSpacing: "-0.04em",
            color: "#FFFFFF",
            textShadow: "0 10px 30px rgba(0,0,0,0.65)",
            textTransform: "uppercase",
          }}
        >
          {renderHighlightedHeadline(cfg.headline, cfg.accentWord, "dark-text")}
        </div>

        {(cfg.stampText || cfg.highlight) && (
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "12px 24px",
              borderRadius: 10,
              backgroundColor: stamp.bg,
              color: stamp.fg,
              border: "3px solid #FFFDF9",
              boxShadow: "6px 6px 0 rgba(0,0,0,0.55)",
              fontFamily: MONO_HEAVY,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: "0.03em",
              transform: "rotate(-1.5deg)",
            }}
          >
            {cfg.stampText || cfg.highlight}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Archetype B: MARGINAL. Editorial Cream Investigation Desk (#F7F3EA paper + taped photo + ink stamp).
 * Strictly protects bottom-right 250x105px YouTube timestamp zone.
 */
const EditorialCreamThumbnail: React.FC<{
  cfg: ThumbnailConfig;
  brandName?: string;
}> = ({ cfg, brandName }) => {
  const imgSrc = cfg.photoSrc || cfg.backgroundImage;
  const fontSize = computeHeadlineSize(cfg.headline, 116);
  const stamp = stampColors(cfg.stampTone ?? "forest");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F3EA",
        fontFamily: SANS_HEAVY,
        overflow: "hidden",
      }}
    >
      {/* Left editorial spine */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: 14,
          backgroundColor: "#0F3D2E",
          zIndex: 15,
        }}
      />

      {/* Archival graph hairline grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(20,20,20,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Right-hand taped investigation photo card (kept above bottom-right timestamp!) */}
      {imgSrc && (
        <div
          style={{
            position: "absolute",
            top: 46,
            right: 48,
            width: 510,
            height: 528,
            backgroundColor: "#FFFDF9",
            border: "4px solid #141414",
            borderRadius: 18,
            padding: "16px 16px 56px 16px",
            boxShadow: "12px 12px 0 #141414",
            transform: "rotate(-2.1deg)",
            zIndex: 8,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Translucent masking tape */}
          <div
            style={{
              position: "absolute",
              top: -17,
              left: "48%",
              width: 138,
              height: 32,
              transform: "translateX(-50%) rotate(2.8deg)",
              backgroundColor: "rgba(234, 215, 173, 0.88)",
              border: "1.5px solid rgba(20,20,20,0.22)",
              borderRadius: 4,
              zIndex: 10,
            }}
          />
          <div
            style={{
              flex: 1,
              overflow: "hidden",
              borderRadius: 10,
              border: "2px solid #141414",
            }}
          >
            <Img
              src={resolveImg(imgSrc)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "contrast(1.06)",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: 20,
              right: 20,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: MONO_HEAVY,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: "0.07em",
              color: "#141414",
              textTransform: "uppercase",
            }}
          >
            <span>{cfg.photoCaption || "EXHIBIT A · PRIMARY RECORD"}</span>
            <span style={{ color: "#0F3D2E" }}>MARGINAL.</span>
          </div>

          {cfg.stampText && (
            <div
              style={{
                position: "absolute",
                top: 22,
                right: -14,
                padding: "9px 18px",
                borderRadius: 8,
                backgroundColor: "#DC2626",
                color: "#FFFFFF",
                border: "3px solid #141414",
                boxShadow: "5px 5px 0 #141414",
                fontFamily: MONO_HEAVY,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: "0.06em",
                transform: "rotate(6deg)",
              }}
            >
              {cfg.stampText}
            </div>
          )}
        </div>
      )}

      {/* Left-hand bold editorial ink headline */}
      <div
        style={{
          position: "relative",
          zIndex: 12,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%",
          width: imgSrc ? "56%" : "88%",
          padding: "52px 64px 52px 68px",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            padding: "9px 20px",
            borderRadius: 8,
            backgroundColor: "#0F3D2E",
            color: "#F7F3EA",
            border: "2.5px solid #141414",
            boxShadow: "4px 4px 0 #141414",
            fontFamily: MONO_HEAVY,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {cfg.eyebrow || brandName || "MARGINAL."}
        </div>

        <div
          style={{
            fontSize,
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            color: "#141414",
            textTransform: "uppercase",
          }}
        >
          {renderHighlightedHeadline(cfg.headline, cfg.accentWord, "cream-marker")}
        </div>

        {cfg.highlight && (
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "12px 24px",
              borderRadius: 10,
              backgroundColor: stamp.bg,
              color: stamp.fg,
              border: "3px solid #141414",
              boxShadow: "6px 6px 0 #141414",
              fontFamily: MONO_HEAVY,
              fontSize: 31,
              fontWeight: 900,
            }}
          >
            {cfg.highlight}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Archetype C: Minimalist Data Split / Paradox Shock (50/50 stark contrast + 2 giant stats + 2-3 word banner).
 * Engineered for instant 0.3s comprehension on 168px mobile feed cards.
 */
const DataSplitThumbnail: React.FC<{
  cfg: ThumbnailConfig;
  brandName?: string;
}> = ({ cfg, brandName }) => {
  // Fallback split extraction from highlight ("A → B" or "A vs B") when explicit splitLeft/splitRight omitted
  let left = cfg.splitLeft;
  let right = cfg.splitRight;
  if (!left || !right) {
    const raw = cfg.highlight || "BEFORE → TODAY";
    const parts = raw.split(/\s*(?:→|->|vs\.?|VS\.?)\s*/);
    left = left ?? {
      label: "SIDE A",
      value: parts[0] || "LOSS",
      tone: "danger",
    };
    right = right ?? {
      label: "SIDE B",
      value: parts[1] || "PROFIT",
      tone: "gold",
    };
  }

  const headlineSize = computeHeadlineSize(cfg.headline, 86);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F3EA",
        fontFamily: SANS_HEAVY,
        overflow: "hidden",
      }}
    >
      {/* Top headline banner */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 204,
          backgroundColor: "#141414",
          borderBottom: "5px solid #FACC15",
          padding: "0 56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 15,
        }}
      >
        <div
          style={{
            fontSize: headlineSize,
            fontWeight: 900,
            lineHeight: 0.96,
            letterSpacing: "-0.035em",
            color: "#FFFFFF",
            textTransform: "uppercase",
          }}
        >
          {renderHighlightedHeadline(cfg.headline, cfg.accentWord, "dark-text")}
        </div>

        <div
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            backgroundColor: "#0F3D2E",
            border: "2.5px solid #F7F3EA",
            color: "#F7F3EA",
            fontFamily: MONO_HEAVY,
            fontSize: 21,
            fontWeight: 900,
            letterSpacing: "0.1em",
            whiteSpace: "nowrap",
          }}
        >
          {cfg.eyebrow || brandName || "MARGINAL."}
        </div>
      </div>

      {/* Bottom 50/50 split stage */}
      <div
        style={{
          position: "absolute",
          top: 204,
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
        }}
      >
        {/* Left half: warm cream / oxblood loss contrast */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#F7F3EA",
            borderRight: "5px solid #141414",
            padding: "46px 52px 58px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundImage:
              "linear-gradient(to right, rgba(20,20,20,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.045) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 8,
              backgroundColor: left.tone === "danger" ? "#FEE2E2" : "#E7E5E4",
              border: `2.5px solid ${left.tone === "danger" ? "#B91C1C" : "#141414"}`,
              color: left.tone === "danger" ? "#B91C1C" : "#141414",
              fontFamily: MONO_HEAVY,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {left.label}
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: MONO_HEAVY,
              fontSize: left.value.length <= 7 ? 116 : 88,
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: left.tone === "danger" ? "#DC2626" : "#141414",
            }}
          >
            {left.value}
          </div>
          {left.sub && (
            <div
              style={{
                marginTop: 14,
                fontSize: 28,
                fontWeight: 800,
                color: "#57534E",
              }}
            >
              {left.sub}
            </div>
          )}
        </div>

        {/* Right half: deep forest/obsidian profit contrast (padded above bottom-right timestamp!) */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#0F3D2E",
            padding: "46px 56px 96px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundImage:
              "linear-gradient(to right, rgba(247,243,234,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,243,234,0.055) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 8,
              backgroundColor: "rgba(250, 204, 21, 0.16)",
              border: "2.5px solid #FACC15",
              color: "#FACC15",
              fontFamily: MONO_HEAVY,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {right.label}
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: MONO_HEAVY,
              fontSize: right.value.length <= 7 ? 116 : 88,
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: right.tone === "gold" ? "#FACC15" : "#4ADE80",
              textShadow: "0 8px 24px rgba(0,0,0,0.38)",
            }}
          >
            {right.value}
          </div>
          {right.sub && (
            <div
              style={{
                marginTop: 14,
                fontSize: 28,
                fontWeight: 800,
                color: "rgba(247,243,234,0.88)",
              }}
            >
              {right.sub}
            </div>
          )}
        </div>

        {/* Center VS / Arrow medallion */}
        <div
          style={{
            position: "absolute",
            top: "46%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            padding: "14px 22px",
            borderRadius: 999,
            backgroundColor: "#FACC15",
            color: "#141414",
            border: "4px solid #141414",
            boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
            fontFamily: MONO_HEAVY,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: "0.06em",
            zIndex: 20,
          }}
        >
          {cfg.arrowLabel || "VS"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<ThumbnailProps> = ({
  project,
  variantIndex,
}) => {
  const theme = getTheme(project.theme);
  const variant =
    typeof variantIndex === "number" &&
    project.thumbnailVariants &&
    project.thumbnailVariants[variantIndex]
      ? project.thumbnailVariants[variantIndex]
      : undefined;

  const cfg: ThumbnailConfig = variant ??
    project.thumbnail ?? {
      eyebrow: project.brandName,
      headline: project.title,
    };

  // V2 Anti-Slop 3-Archetype Documentary Thumbnails
  if (cfg.archetype === "dark-thriller") {
    return <DarkThrillerThumbnail cfg={cfg} brandName={project.brandName} />;
  }
  if (cfg.archetype === "editorial-cream") {
    return <EditorialCreamThumbnail cfg={cfg} brandName={project.brandName} />;
  }
  if (cfg.archetype === "data-split") {
    return <DataSplitThumbnail cfg={cfg} brandName={project.brandName} />;
  }

  // Legacy V1 compatibility path for existing archived episodes
  const isMarginal = theme.name === "marginal";
  const paletteList = isMarginal ? MARGINAL_PALETTES : ACCENT_PALETTES;
  const palette = paletteList[(variantIndex ?? 0) % paletteList.length];

  if (!theme.isDark) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: isMarginal ? "#F7F3EA" : "#FBF7EE",
          fontFamily: isMarginal
            ? theme.fontDisplay
            : SANS_HEAVY,
          overflow: "hidden",
        }}
      >
        {cfg.backgroundImage && (
          <>
            <Img
              src={resolveImg(cfg.backgroundImage)}
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: isMarginal ? "66%" : "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isMarginal
                  ? "linear-gradient(90deg, #F7F3EA 0%, #F7F3EA 36%, rgba(247,243,234,0.86) 46%, rgba(247,243,234,0.18) 60%, rgba(247,243,234,0) 72%)"
                  : "linear-gradient(90deg, rgba(251,247,238,0.94) 0%, rgba(251,247,238,0.72) 45%, rgba(251,247,238,0) 70%)",
              }}
            />
          </>
        )}

        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            height: "100%",
            width: cfg.backgroundImage ? "56%" : "90%",
            padding: "64px 68px",
            gap: 22,
          }}
        >
          {cfg.eyebrow && (
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                padding: "10px 22px",
                borderRadius: isMarginal ? 8 : 12,
                backgroundColor: palette.eyebrowBg,
                border: isMarginal ? "2.5px solid #141414" : "3.5px solid #18181B",
                boxShadow: isMarginal ? "4px 4px 0 #141414" : "5px 5px 0 #18181B",
                color: palette.eyebrowText,
                fontFamily: theme.fontMono,
                fontSize: isMarginal ? 23 : 26,
                fontWeight: 900,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {cfg.eyebrow}
            </div>
          )}

          <div
            style={{
              fontSize: isMarginal ? 82 : 88,
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "#141414",
            }}
          >
            {cfg.headline}
          </div>

          {cfg.highlight && (
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                padding: "10px 20px",
                borderRadius: isMarginal ? 8 : 12,
                backgroundColor: palette.highlightBg,
                border: isMarginal ? "2.5px solid #141414" : "3px solid #18181B",
                boxShadow: isMarginal ? "4px 4px 0 #141414" : "5px 5px 0 #18181B",
                fontFamily: theme.fontBody,
                fontSize: 30,
                fontWeight: 800,
                color: palette.highlightBg === "#D97706" ? "#141414" : "#FFFFFF",
              }}
            >
              {cfg.highlight}
            </div>
          )}
        </div>

        {cfg.badge && (
          <div
            style={{
              position: "absolute",
              top: 34,
              right: 40,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: "3px solid #18181B",
              boxShadow: "4px 4px 0 #18181B",
              color: "#18181B",
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.06em",
            }}
          >
            {cfg.badge}
          </div>
        )}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        fontFamily: theme.fontDisplay,
        overflow: "hidden",
      }}
    >
      {cfg.backgroundImage && (
        <Img
          src={resolveImg(cfg.backgroundImage)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.42,
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 85% 20%, ${theme.accent}44 0%, transparent 55%), linear-gradient(120deg, ${theme.bg} 35%, ${theme.bg}BB 100%)`,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${theme.gridColor} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%",
          padding: "70px 84px",
          gap: 24,
        }}
      >
        {cfg.eyebrow && (
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: 12,
              backgroundColor:
                variantIndex === 1
                  ? theme.danger
                  : variantIndex === 2
                  ? theme.success
                  : theme.accent,
              color: "#090D16",
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {cfg.eyebrow}
          </div>
        )}

        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 1.03,
            letterSpacing: "-0.03em",
            color: theme.text,
            maxWidth: 1060,
            textShadow: "0 8px 32px rgba(0,0,0,0.45)",
          }}
        >
          {cfg.headline}
        </div>

        {cfg.highlight && (
          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: theme.accentSecondary,
            }}
          >
            {cfg.highlight}
          </div>
        )}
      </div>

      {/* Moved from bottom-right to top-right so YouTube's duration pill never covers it */}
      {cfg.badge && (
        <div
          style={{
            position: "absolute",
            top: 36,
            right: 48,
            padding: "12px 24px",
            borderRadius: 14,
            backgroundColor: theme.bgSecondary,
            border: `2px solid ${theme.accent}`,
            color: theme.text,
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          {cfg.badge}
        </div>
      )}
    </AbsoluteFill>
  );
};
