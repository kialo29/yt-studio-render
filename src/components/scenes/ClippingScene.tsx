import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ClippingScene as ClippingSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import { findWordStartFrame } from "../../utils/beats";
import { CameraDrift } from "../CameraDrift";

interface Props {
  scene: ClippingSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

/**
 * Signature Vox / Financial Times editorial clipping scene:
 * One focal document on generous archival whitespace, gentle documentary push-in,
 * and a smooth word-synced brass highlighter swipe across the exact key phrase
 * while non-highlighted text subtly dims to lock the viewer's eye.
 */
export const ClippingScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;

  const totalFrames =
    durationFrames && durationFrames > 0
      ? durationFrames
      : getSceneDurationFrames(scene, fps) || durationInFrames;

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Determine exact frame when the highlighter begins sweeping across highlightPhrase
  const defaultHighlightFrame = Math.round(totalFrames * 0.28);
  const highlightTrigger = scene.highlightWord
    ? findWordStartFrame(
        wordTimings,
        scene.highlightWord,
        fps,
        defaultHighlightFrame
      )
    : scene.highlightPhrase
    ? findWordStartFrame(
        wordTimings,
        scene.highlightPhrase.split(/\s+/).slice(0, 2).join(" "),
        fps,
        defaultHighlightFrame
      )
    : defaultHighlightFrame;

  const highlightStart = Math.max(
    8,
    Math.min(totalFrames - 20, highlightTrigger)
  );

  const sweepDur = Math.max(16, Math.min(30, Math.round(fps * 0.9)));
  const sweepProgress = interpolate(
    frame,
    [highlightStart, highlightStart + sweepDur],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Gently dim non-highlighted prose once the highlighter activates (Signaling Principle!)
  const otherTextOpacity = scene.highlightPhrase
    ? interpolate(sweepProgress, [0, 1], [0.95, 0.48])
    : 0.92;

  const calloutIn =
    scene.callout && frame >= highlightStart + Math.round(sweepDur * 0.45)
      ? spring({
          frame: frame - (highlightStart + Math.round(sweepDur * 0.45)),
          fps,
          config: { damping: 14, stiffness: 160 },
        })
      : 0;

  // Split excerpt cleanly around highlightPhrase (case-insensitive match)
  const renderExcerpt = () => {
    const phrase = scene.highlightPhrase?.trim();
    if (!phrase) {
      return <span>{scene.excerpt}</span>;
    }
    const lowerText = scene.excerpt.toLowerCase();
    const lowerPhrase = phrase.toLowerCase();
    const idx = lowerText.indexOf(lowerPhrase);
    if (idx === -1) {
      return <span>{scene.excerpt}</span>;
    }

    const before = scene.excerpt.slice(0, idx);
    const match = scene.excerpt.slice(idx, idx + phrase.length);
    const after = scene.excerpt.slice(idx + phrase.length);

    const hlBg = theme.isDark
      ? "rgba(245, 158, 11, 0.38)"
      : "rgba(245, 180, 40, 0.46)";
    const hlBorder = theme.accentSecondary;

    return (
      <>
        <span style={{ opacity: otherTextOpacity }}>{before}</span>
        <span
          style={{
            color: theme.text,
            fontWeight: 700,
            padding: "2px 6px",
            margin: "0 -2px",
            borderRadius: 5,
            backgroundImage: `linear-gradient(90deg, ${hlBg}, ${hlBg})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${(sweepProgress * 100).toFixed(1)}% 100%`,
            backgroundPosition: "left center",
            borderBottom:
              sweepProgress > 0.05 ? `3px solid ${hlBorder}` : "3px solid transparent",
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
          }}
        >
          {match}
        </span>
        <span style={{ opacity: otherTextOpacity }}>{after}</span>
      </>
    );
  };

  const paperCard = theme.isDark ? theme.surface : "#FFFDF9";
  const borderColor = theme.isDark ? theme.surfaceBorder : "rgba(20, 20, 20, 0.85)";

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: isVertical ? "150px 56px 200px" : "100px 160px 130px",
      }}
    >
      <CameraDrift
        durationFrames={totalFrames}
        fromScale={0.985}
        toScale={1.06}
        panY={-10}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: isVertical ? 940 : 1220,
              backgroundColor: paperCard,
              border: `2.5px solid ${borderColor}`,
              borderRadius: 14,
              padding: isVertical ? "44px 42px" : "48px 64px 52px",
              boxShadow: theme.isDark
                ? "0 24px 60px rgba(0,0,0,0.45)"
                : "10px 12px 0 rgba(20, 20, 20, 0.10)",
              opacity: cardIn,
              transform: `translateY(${interpolate(cardIn, [0, 1], [28, 0]).toFixed(1)}px) rotate(-0.45deg)`,
            }}
          >
            {/* Broadsheet Masthead Strip */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                paddingBottom: 16,
                marginBottom: 24,
                borderBottom: `3px double ${borderColor}`,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontDisplay,
                  fontSize: isVertical ? 24 : 26,
                  fontWeight: 900,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: theme.text,
                }}
              >
                {scene.publication}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: theme.fontMono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: theme.textMuted,
                }}
              >
                {scene.kicker && (
                  <span style={{ color: theme.accent }}>{scene.kicker}</span>
                )}
                {scene.kicker && scene.date && <span>·</span>}
                {scene.date && <span>{scene.date}</span>}
              </div>
            </div>

            {/* Broadsheet Headline */}
            <h2
              style={{
                margin: "0 0 26px 0",
                fontFamily: theme.fontDisplay,
                fontSize: isVertical ? 44 : 50,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                color: theme.text,
                opacity: scene.highlightPhrase
                  ? interpolate(sweepProgress, [0, 1], [1, 0.72])
                  : 1,
              }}
            >
              {scene.headline}
            </h2>

            {/* Clean Excerpt Body with Animated Highlighter Sweep */}
            <p
              style={{
                margin: 0,
                fontFamily: theme.fontBody,
                fontSize: isVertical ? 32 : 34,
                fontWeight: 500,
                lineHeight: 1.52,
                color: theme.text,
              }}
            >
              {renderExcerpt()}
            </p>

            {/* Optional Margin Callout Stamp (pops cleanly after highlight sweeps) */}
            {scene.callout && calloutIn > 0.01 && (
              <div
                style={{
                  marginTop: 30,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 20px",
                  borderRadius: 8,
                  backgroundColor: theme.accent,
                  color: theme.isDark ? theme.bg : "#F7F3EA",
                  fontFamily: theme.fontMono,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  opacity: calloutIn,
                  transform: `translateY(${interpolate(calloutIn, [0, 1], [12, 0]).toFixed(1)}px)`,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: theme.accentSecondary,
                  }}
                />
                {scene.callout}
              </div>
            )}

            {/* Quiet Source Line */}
            {scene.source && (
              <div
                style={{
                  marginTop: 26,
                  paddingTop: 14,
                  borderTop: `1px solid ${theme.surfaceBorder}`,
                  fontFamily: theme.fontMono,
                  fontSize: 15,
                  color: theme.textMuted,
                  letterSpacing: "0.04em",
                }}
              >
                SOURCE: {scene.source}
              </div>
            )}
          </div>
        </div>
      </CameraDrift>
    </AbsoluteFill>
  );
};
