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
  BarChartScene as BarChartSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import {
  findWordStartFrame,
  getActiveStepIndex,
  getPacedStartFrame,
} from "../../utils/beats";

interface Props {
  scene: BarChartSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

function formatBarValue(current: number, target: number): string {
  if (Number.isInteger(target)) {
    return Math.round(current).toLocaleString("en-US");
  }
  const decimals = Math.min(2, (String(target).split(".")[1] ?? "").length || 1);
  return current.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export const BarChartScene: React.FC<Props> = ({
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

  const headAnim = spring({ frame, fps, config: { damping: 16 } });
  const maxVal = Math.max(...scene.bars.map((b) => b.value), 1);

  const hasFocusBeats = Boolean(scene.focusBeats && scene.focusBeats.length > 0);

  // Pace each bar's entrance (faster if focusBeats will follow for zoom/spotlight)
  const leadIn = Math.min(12, Math.floor(totalFrames * 0.05));
  const tailHold = hasFocusBeats ? 0.52 : 0.3;
  const barStarts = scene.bars.map((_, idx) =>
    getPacedStartFrame(idx, scene.bars.length, totalFrames, leadIn, tailHold)
  );
  const activeIdx = getActiveStepIndex(frame, barStarts);
  const avgGap =
    scene.bars.length > 1
      ? (barStarts[barStarts.length - 1] - barStarts[0]) /
        Math.max(1, scene.bars.length - 1)
      : 30;
  const growDur = Math.max(18, Math.min(32, Math.round(avgGap * 0.65)));
  const lastGrowEnd =
    (barStarts[barStarts.length - 1] ?? leadIn) + growDur;
  const hasHighlightedBar = scene.bars.some((b) => Boolean(b.highlight));

  // Resolve optional focusBeats (zoom & spotlight dimming on specific bars as discussed)
  const barFocusState = (() => {
    const beats = scene.focusBeats ?? [];
    if (beats.length === 0) {
      return {
        activeBeat: null as (typeof beats)[number] | null,
        weight: 0,
        zoom: 1,
        panY: 0,
      };
    }
    const baseStart = Math.max(lastGrowEnd - 8, Math.round(totalFrames * 0.35));
    const slotLen = Math.max(fps * 1.4, (totalFrames - baseStart) / beats.length);

    const windows = beats.map((b, idx) => {
      let start = Math.round(baseStart + idx * slotLen);
      if (b.word && wordTimings && wordTimings.length > 0) {
        const hit = findWordStartFrame(wordTimings, b.word, fps, -1);
        if (hit >= 0 && hit < totalFrames - 18) {
          start = Math.max(leadIn + 14, hit);
        }
      } else if (typeof b.atSec === "number") {
        start = Math.max(leadIn + 10, Math.round(b.atSec * fps));
      }
      return { ...b, startFrame: start };
    });

    for (let i = 1; i < windows.length; i++) {
      if (windows[i].startFrame < windows[i - 1].startFrame + Math.round(fps * 1.2)) {
        windows[i].startFrame = Math.min(
          totalFrames - 14,
          windows[i - 1].startFrame + Math.round(fps * 1.2)
        );
      }
    }

    const moveDur = Math.max(10, Math.round(fps * 0.55));
    for (let i = windows.length - 1; i >= 0; i--) {
      const w = windows[i];
      if (frame >= w.startFrame) {
        const t = interpolate(frame, [w.startFrame, w.startFrame + moveDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });
        const normPos =
          scene.bars.length > 1
            ? w.barIndex / (scene.bars.length - 1) - 0.5
            : 0;
        const targetZoom = Math.min(1.045, w.zoom ?? 1.04);
        const targetPanY = -normPos * 18 * t;
        return {
          activeBeat: w,
          weight: t,
          zoom: 1 + (targetZoom - 1) * t,
          panY: targetPanY,
        };
      }
    }
    return { activeBeat: null, weight: 0, zoom: 1, panY: 0 };
  })();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "150px 56px 200px" : "110px 140px 130px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 1520, margin: "0 auto" }}>
        <div
          style={{
            opacity: headAnim,
            transform: `translateY(${interpolate(headAnim, [0, 1], [24, 0])}px)`,
            marginBottom: 40,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: theme.fontDisplay,
              fontSize: isVertical ? 54 : 58,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: theme.text,
            }}
          >
            {scene.title}
          </h2>
          {scene.subtitle && (
            <p
              style={{
                margin: "10px 0 0 0",
                fontSize: isVertical ? 26 : 24,
                color: theme.textMuted,
              }}
            >
              {scene.subtitle}
            </p>
          )}
        </div>

        <div
          style={{
            borderRadius: 28,
            backgroundColor: theme.surface,
            border: `1.5px solid ${theme.surfaceBorder}`,
            transform: `translate3d(0, ${barFocusState.panY.toFixed(1)}px, 0) scale(${barFocusState.zoom.toFixed(4)})`,
            transformOrigin: "center center",
          }}
        >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 16 : 14,
            padding: isVertical ? "30px 28px" : "34px 48px",
          }}
        >
          {scene.bars.map((bar, idx) => {
            const startFrame = barStarts[idx];
            const nextStart =
              idx < scene.bars.length - 1
                ? barStarts[idx + 1]
                : Number.POSITIVE_INFINITY;

            const enterAnim = interpolate(
              frame,
              [startFrame - 4, startFrame + 10],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            const grow = interpolate(
              frame,
              [startFrame, startFrame + growDur],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              }
            );

            // Smooth spotlight on the newest bar during reveal, or locked onto active focusBeat
            const revealIn = interpolate(
              frame,
              [startFrame, startFrame + 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const revealOut =
              nextStart < Number.POSITIVE_INFINITY
                ? interpolate(frame, [nextStart, nextStart + 12], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : hasHighlightedBar && !bar.highlight
                ? interpolate(frame, [lastGrowEnd + 6, lastGrowEnd + 18], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const tailHighlightFocus = bar.highlight
              ? interpolate(frame, [lastGrowEnd + 4, lastGrowEnd + 16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 0;

            const isBeatFocused =
              barFocusState.activeBeat !== null &&
              barFocusState.activeBeat.barIndex === idx;
            const beatFocus = isBeatFocused ? barFocusState.weight : 0;

            const focus =
              barFocusState.activeBeat !== null
                ? beatFocus
                : Math.max(revealIn * revealOut, tailHighlightFocus);
            const isActive =
              barFocusState.activeBeat !== null ? isBeatFocused : idx === activeIdx;
            const pulse =
              0.5 + 0.5 * Math.sin(Math.max(0, frame - startFrame) * 0.14);

            const pct = (bar.value / maxVal) * 100 * grow;
            const countedValue = interpolate(grow, [0, 1], [0, bar.value], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const accentColor =
              isBeatFocused && barFocusState.activeBeat?.tone === "danger"
                ? theme.danger
                : bar.highlight || isBeatFocused
                ? theme.accentSecondary
                : theme.accent;
            const baseRowOpacity =
              0.24 + enterAnim * (0.62 + Math.max(focus, bar.highlight ? 0.5 : 0) * 0.14);
            const rowOpacity =
              barFocusState.activeBeat !== null
                ? isBeatFocused
                  ? 1
                  : baseRowOpacity * (1 - 0.68 * barFocusState.weight)
                : baseRowOpacity;

            return (
              <div
                key={idx}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  padding: isVertical ? "12px 16px" : "12px 20px",
                  margin: isVertical ? "0 -12px" : "0 -16px",
                  borderRadius: 18,
                  opacity: Math.min(1, rowOpacity),
                  transform: `scale(${1 + focus * 0.014})`,
                  transformOrigin: "left center",
                }}
              >
                {/* Subtle spotlight tint & crisp border layer (zero blur / backdropFilter) */}
                {focus > 0.01 && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 18,
                      backgroundColor: theme.accentSoft,
                      border: `1.5px solid ${accentColor}`,
                      opacity: focus * (0.52 + pulse * 0.16),
                      pointerEvents: "none",
                    }}
                  />
                )}

                {/* Crisp left spotlight accent rail */}
                {focus > 0.02 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "18%",
                      bottom: "18%",
                      width: 4,
                      borderRadius: 4,
                      backgroundColor: accentColor,
                      opacity: focus * 0.95,
                      pointerEvents: "none",
                    }}
                  />
                )}

                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        fontSize: isVertical ? 28 : 26,
                        fontWeight: bar.highlight || focus > 0.35 ? 800 : 600,
                        color: bar.highlight || isBeatFocused ? theme.accent : theme.text,
                      }}
                    >
                      {bar.label}
                    </span>
                    {isBeatFocused && barFocusState.activeBeat?.callout && (
                      <span
                        style={{
                          padding: "4px 12px",
                          borderRadius: 999,
                          backgroundColor: accentColor,
                          color: theme.isDark ? "#090D16" : "#FFFFFF",
                          fontFamily: theme.fontMono,
                          fontSize: 15,
                          fontWeight: 800,
                          letterSpacing: "0.04em",
                          opacity: barFocusState.weight,
                        }}
                      >
                        {barFocusState.activeBeat.callout}
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontFamily: theme.fontMono,
                      fontVariantNumeric: "tabular-nums",
                      fontSize: isVertical ? 28 : 27,
                      fontWeight: bar.highlight || focus > 0.35 ? 800 : 700,
                      color:
                        bar.highlight || isActive || focus > 0.35
                          ? theme.accent
                          : theme.textMuted,
                    }}
                  >
                    {grow > 0.005
                      ? `${formatBarValue(countedValue, bar.value)}${
                          scene.unit ? ` ${scene.unit}` : ""
                        }`
                      : `0${scene.unit ? ` ${scene.unit}` : ""}`}
                  </span>
                </div>

                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: isVertical ? 32 : 34,
                    borderRadius: 12,
                    backgroundColor: theme.bgSecondary,
                    overflow: "hidden",
                    border: `1px solid ${
                      focus > 0.35 ? accentColor : theme.surfaceBorder
                    }`,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: `${grow > 0.005 ? Math.max(2, pct) : 0}%`,
                      height: "100%",
                      borderRadius: 12,
                      background: bar.highlight || isBeatFocused
                        ? `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`
                        : theme.accent,
                      opacity: bar.highlight || isBeatFocused
                        ? 1
                        : 0.72 + focus * 0.28,
                    }}
                  >
                    {/* Crisp leading-edge highlight cap while the bar is actively counting up */}
                    {grow > 0.03 && grow < 0.995 && (
                      <div
                        style={{
                          position: "absolute",
                          right: 0,
                          top: 0,
                          bottom: 0,
                          width: 6,
                          borderRadius: "0 10px 10px 0",
                          backgroundColor: theme.isDark ? "#FFFFFF" : theme.bg,
                          opacity: 0.75,
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </div>

        {scene.source && (
          <div
            style={{
              marginTop: 18,
              fontSize: 19,
              color: theme.textMuted,
              textAlign: "right",
              opacity: 0.75,
            }}
          >
            Source: {scene.source}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
