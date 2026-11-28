import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ComparisonScene as ComparisonSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import { findWordStartFrame } from "../../utils/beats";
import { CameraDrift } from "../CameraDrift";

interface Props {
  scene: ComparisonSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

export const ComparisonScene: React.FC<Props> = ({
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

  // Pace left column immediately, then bring in right column on spoken pivot or at ~36% of shot
  const leftCardStart = 6;
  const defaultRightStart = Math.max(24, Math.round(totalFrames * 0.36));
  let rightCardStart = defaultRightStart;
  if (wordTimings && wordTimings.length > 0) {
    for (const cue of ["invested", "instead", "whereas", "meanwhile", "while"]) {
      const hit = findWordStartFrame(wordTimings, cue, fps, -1);
      if (hit >= Math.round(totalFrames * 0.2) && hit <= Math.round(totalFrames * 0.65)) {
        rightCardStart = Math.max(20, hit - Math.round(fps * 0.25));
        break;
      }
    }
  }

  const leftAnim = spring({
    frame: Math.max(0, frame - leftCardStart),
    fps,
    config: { damping: 16, stiffness: 115 },
  });
  const rightAnim =
    frame >= rightCardStart
      ? spring({
          frame: Math.max(0, frame - rightCardStart),
          fps,
          config: { damping: 16, stiffness: 115 },
        })
      : 0;

  // Spread points smoothly inside each column's active window
  const leftSpan = Math.max(24, rightCardStart - leftCardStart - 12);
  const rightSpan = Math.max(24, Math.round(totalFrames * 0.78) - rightCardStart);
  const bothDoneFrame = rightCardStart + rightSpan + 12;

  const toneColor = (tone?: string) => {
    switch (tone) {
      case "danger":
        return theme.danger;
      case "success":
        return theme.success;
      case "accent":
        return theme.accent;
      default:
        return theme.textMuted;
    }
  };

  const renderCard = (
    col: ComparisonSceneType["left"] | ComparisonSceneType["right"],
    anim: number,
    slideDir: number,
    cardStartFrame: number,
    pointsSpan: number,
    dimMultiplier: number
  ) => {
    const color = toneColor(col.tone);
    const isHighlight = col.tone === "accent" || col.tone === "success";
    const ptStep = pointsSpan / Math.max(1, col.points.length);

    return (
      <div
        style={{
          flex: 1,
          padding: isVertical ? "36px 32px" : "42px 44px",
          borderRadius: 28,
          backgroundColor: theme.surface,
          border: `2.5px solid ${isHighlight || col.tone === "danger" ? color : theme.surfaceBorder}`,
          opacity: anim * dimMultiplier,
          transform: `translateX(${interpolate(anim, [0, 1], [slideDir * 44, 0])}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3
            style={{
              margin: 0,
              fontFamily: theme.fontDisplay,
              fontSize: isVertical ? 38 : 38,
              fontWeight: 800,
              color: theme.text,
            }}
          >
            {col.title}
          </h3>
          {col.tag && (
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color,
                backgroundColor: `${color}20`,
                border: `1px solid ${color}55`,
              }}
            >
              {col.tag}
            </span>
          )}
        </div>

        <div
          style={{
            height: 3,
            width: "100%",
            backgroundColor: `${color}44`,
            borderRadius: 99,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {col.points.map((pt, idx) => {
            const ptStart = Math.round(cardStartFrame + 10 + idx * ptStep);
            const ptAnim =
              frame >= ptStart
                ? spring({
                    frame: Math.max(0, frame - ptStart),
                    fps,
                    config: { damping: 16, stiffness: 130 },
                  })
                : 0;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  opacity: ptAnim,
                  transform: `translateY(${interpolate(ptAnim, [0, 1], [14, 0])}px)`,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: color,
                    marginTop: 12,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: isVertical ? 28 : 26,
                    lineHeight: 1.38,
                    color: theme.text,
                  }}
                >
                  {pt}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Gently soften left while right builds, then show both at full clarity for final hold
  const leftDim = frame >= rightCardStart && frame < bothDoneFrame ? 0.72 : 1;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "150px 52px 200px" : "110px 130px 130px",
      }}
    >
      <CameraDrift durationFrames={totalFrames} fromScale={0.992} toScale={1.03}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ width: "100%", maxWidth: 1560, margin: "0 auto" }}>
            <h2
              style={{
                margin: "0 0 38px 0",
                fontFamily: theme.fontDisplay,
                fontSize: isVertical ? 54 : 58,
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: theme.text,
                textAlign: "center",
                opacity: headAnim,
                transform: `translateY(${interpolate(headAnim, [0, 1], [24, 0])}px)`,
              }}
            >
              {scene.heading}
            </h2>

            <div
              style={{
                display: "flex",
                flexDirection: isVertical ? "column" : "row",
                gap: isVertical ? 28 : 34,
              }}
            >
              {renderCard(scene.left, leftAnim, -1, leftCardStart, leftSpan, leftDim)}
              {renderCard(scene.right, rightAnim, 1, rightCardStart, rightSpan, 1)}
            </div>
          </div>
        </div>
      </CameraDrift>
    </AbsoluteFill>
  );
};
