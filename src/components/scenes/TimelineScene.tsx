import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TimelineScene as TimelineSceneType } from "../../schema";
import { ThemePalette } from "../../themes";

interface Props {
  scene: TimelineSceneType;
  theme: ThemePalette;
}

export const TimelineScene: React.FC<Props> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const headAnim = spring({ frame, fps, config: { damping: 16 } });
  const lineProgress = interpolate(
    frame,
    [10, 18 + scene.steps.length * 14],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "150px 56px 200px" : "110px 120px 130px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 1620, margin: "0 auto" }}>
        <h2
          style={{
            margin: "0 0 56px 0",
            fontFamily: theme.fontDisplay,
            fontSize: isVertical ? 54 : 58,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            color: theme.text,
            textAlign: isVertical ? "left" : "center",
            opacity: headAnim,
            transform: `translateY(${interpolate(headAnim, [0, 1], [22, 0])}px)`,
          }}
        >
          {scene.heading}
        </h2>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            gap: isVertical ? 32 : 24,
            justifyContent: "space-between",
          }}
        >
          {/* Connecting progress rail */}
          {!isVertical && (
            <div
              style={{
                position: "absolute",
                top: 26,
                left: 40,
                right: 40,
                height: 4,
                backgroundColor: theme.surfaceBorder,
                borderRadius: 99,
                zIndex: 0,
              }}
            >
              <div
                style={{
                  width: `${lineProgress}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
                  borderRadius: 99,
                }}
              />
            </div>
          )}

          {scene.steps.map((step, idx) => {
            const anim = spring({
              frame: Math.max(0, frame - 10 - idx * 12),
              fps,
              config: { damping: 15, stiffness: 120 },
            });
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  flexDirection: isVertical ? "row" : "column",
                  alignItems: isVertical ? "flex-start" : "center",
                  textAlign: isVertical ? "left" : "center",
                  gap: 18,
                  opacity: anim,
                  transform: `translateY(${interpolate(anim, [0, 1], [28, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    backgroundColor: theme.bg,
                    border: `3px solid ${theme.accent}`,
                    color: theme.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: theme.fontMono,
                    fontSize: 22,
                    fontWeight: 800,
                    flexShrink: 0,
                    boxShadow: `0 0 24px ${theme.accentSoft}`,
                  }}
                >
                  {idx + 1}
                </div>

                <div
                  style={{
                    flex: 1,
                    width: "100%",
                    padding: "24px 24px",
                    borderRadius: 22,
                    backgroundColor: theme.surface,
                    border: `1px solid ${theme.surfaceBorder}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: theme.accentSecondary,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      marginBottom: 8,
                    }}
                  >
                    {step.label}
                  </div>
                  <div
                    style={{
                      fontSize: isVertical ? 30 : 26,
                      fontWeight: 800,
                      color: theme.text,
                      lineHeight: 1.25,
                    }}
                  >
                    {step.title}
                  </div>
                  {step.detail && (
                    <div
                      style={{
                        marginTop: 10,
                        fontSize: isVertical ? 23 : 20,
                        color: theme.textMuted,
                        lineHeight: 1.4,
                      }}
                    >
                      {step.detail}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
