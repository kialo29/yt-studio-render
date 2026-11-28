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
  KineticTextScene as KineticTextSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import { findWordStartFrame, getPacedStartFrame } from "../../utils/beats";
import { CameraDrift } from "../CameraDrift";

interface Props {
  scene: KineticTextSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

/**
 * Clean full-screen editorial statement / pattern-interrupt breather.
 * Supports archival paper, deep forest-green, or ink canvas tones,
 * word-synced line reveals, animated left-to-right highlighter sweeps,
 * and calm documentary push-in drift.
 */
export const KineticTextScene: React.FC<Props> = ({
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

  const highlightSet = new Set(
    (scene.highlightWords ?? []).map((w) =>
      w.replace(/[^a-zA-Z0-9£$%.-]/g, "").toLowerCase()
    )
  );

  const tone = scene.tone ?? "paper";
  const align = scene.align ?? "left";

  // Palette overrides for clean pattern-interrupt tones ("forest" / "ink" / "paper")
  const isInverted = tone === "forest" || tone === "ink";
  const bgColor =
    tone === "forest"
      ? theme.accent
      : tone === "ink"
      ? "#141414"
      : "transparent";
  const mainTextColor = isInverted ? "#F7F3EA" : theme.text;
  const mutedTextColor = isInverted ? "rgba(247, 243, 234, 0.72)" : theme.textMuted;
  const kickerColor = isInverted ? "#F59E0B" : theme.accent;
  const hlBgColor = isInverted ? "#D97706" : theme.accent;
  const hlTextColor = isInverted ? "#141414" : theme.bg;

  const kickerAnim = spring({ frame, fps, config: { damping: 18 } });

  // Compute smart start frame per line: sync to first matching spoken word, fallback to clean pacing
  const lineStarts = scene.lines.map((line, lineIdx) => {
    if (lineIdx === 0) return 3;
    const words = line
      .split(/\s+/)
      .map((w) => w.replace(/[^a-zA-Z0-9]/g, ""))
      .filter((w) => w.length >= 3);
    const probe = words[0];
    if (probe && wordTimings && wordTimings.length > 0) {
      const hit = findWordStartFrame(wordTimings, probe, fps, -1);
      if (hit > 4 && hit < totalFrames - 12) {
        return hit;
      }
    }
    return getPacedStartFrame(lineIdx, scene.lines.length, totalFrames, 4, 0.34);
  });

  // Guarantee strictly non-decreasing starts so lines always land in reading order
  for (let i = 1; i < lineStarts.length; i++) {
    if (lineStarts[i] < lineStarts[i - 1] + 8) {
      lineStarts[i] = Math.min(totalFrames - 10, lineStarts[i - 1] + 10);
    }
  }

  const lastLineStart = lineStarts[lineStarts.length - 1] ?? 10;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        justifyContent: "center",
        alignItems: "center",
        padding: isVertical ? "160px 64px" : "120px 150px",
      }}
    >
      {/* Subtle architectural hairline frame on inverted tones */}
      {isInverted && (
        <div
          style={{
            position: "absolute",
            inset: 36,
            border: "1.5px solid rgba(247, 243, 234, 0.14)",
            borderRadius: 16,
            pointerEvents: "none",
          }}
        />
      )}

      <CameraDrift
        durationFrames={totalFrames}
        fromScale={0.99}
        toScale={1.045}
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
              display: "flex",
              flexDirection: "column",
              alignItems: align === "center" ? "center" : "flex-start",
              textAlign: align === "center" ? "center" : "left",
              width: "100%",
              maxWidth: isVertical ? 940 : 1420,
              gap: isVertical ? 28 : 22,
            }}
          >
            {scene.kicker && (
              <div
                style={{
                  opacity: kickerAnim,
                  transform: `translateX(${interpolate(kickerAnim, [0, 1], [-18, 0])}px)`,
                  color: kickerColor,
                  fontFamily: theme.fontMono,
                  fontSize: isVertical ? 24 : 21,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 2.5,
                    backgroundColor: kickerColor,
                    display: "inline-block",
                  }}
                />
                {scene.kicker}
              </div>
            )}

            {scene.lines.map((line, lineIdx) => {
              const delay = lineStarts[lineIdx];
              const anim =
                frame >= delay
                  ? spring({
                      frame: frame - delay,
                      fps,
                      config: { damping: 16, stiffness: 130 },
                    })
                  : 0;
              const hlSweep = interpolate(
                frame,
                [delay + 4, delay + 18],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );

              const tokens = line.split(" ");
              return (
                <div
                  key={lineIdx}
                  style={{
                    fontFamily: theme.fontDisplay,
                    fontSize:
                      scene.lines.length <= 2
                        ? isVertical
                          ? 72
                          : 84
                        : isVertical
                        ? 62
                        : 72,
                    fontWeight: 800,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em",
                    color: mainTextColor,
                    opacity: anim,
                    transform: `translateY(${interpolate(anim, [0, 1], [32, 0]).toFixed(1)}px)`,
                  }}
                >
                  {tokens.map((token, tIdx) => {
                    const cleaned = token
                      .replace(/[^a-zA-Z0-9£$%.-]/g, "")
                      .toLowerCase();
                    const isHighlighted = highlightSet.has(cleaned);
                    return (
                      <span
                        key={tIdx}
                        style={{
                          display: "inline-block",
                          marginRight: tIdx === tokens.length - 1 ? 0 : 18,
                          color:
                            isHighlighted && hlSweep > 0.35
                              ? hlTextColor
                              : mainTextColor,
                          backgroundImage: isHighlighted
                            ? `linear-gradient(90deg, ${hlBgColor}, ${hlBgColor})`
                            : undefined,
                          backgroundRepeat: "no-repeat",
                          backgroundSize: isHighlighted
                            ? `${(hlSweep * 100).toFixed(1)}% 100%`
                            : undefined,
                          backgroundPosition: "left center",
                          padding: isHighlighted ? "2px 16px" : "0",
                          borderRadius: isHighlighted ? 10 : 0,
                        }}
                      >
                        {token}
                      </span>
                    );
                  })}
                </div>
              );
            })}

            {scene.footnote && (
              <div
                style={{
                  marginTop: 18,
                  fontSize: isVertical ? 26 : 24,
                  color: mutedTextColor,
                  fontWeight: 500,
                  opacity: interpolate(
                    frame,
                    [lastLineStart + 8, lastLineStart + 22],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  ),
                }}
              >
                {scene.footnote}
              </div>
            )}
          </div>
        </div>
      </CameraDrift>
    </AbsoluteFill>
  );
};
