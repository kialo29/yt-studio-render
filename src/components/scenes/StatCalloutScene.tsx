import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StatCalloutScene as StatCalloutSceneType } from "../../schema";
import { ThemePalette } from "../../themes";
import { CameraDrift } from "../CameraDrift";

interface Props {
  scene: StatCalloutSceneType;
  theme: ThemePalette;
  durationFrames?: number;
}

export const StatCalloutScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const progress = interpolate(frame, [4, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const currentVal = scene.value * progress;
  const formatted = currentVal.toLocaleString("en-US", {
    minimumFractionDigits: scene.decimals ?? 0,
    maximumFractionDigits: scene.decimals ?? 0,
  });

  const cardAnim = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const ctxAnim = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 18 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: isVertical ? "140px 56px" : "100px 140px",
      }}
    >
      <CameraDrift durationFrames={durationFrames} fromScale={0.99} toScale={1.045}>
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
          alignItems: "center",
          textAlign: "center",
          width: "100%",
          maxWidth: isVertical ? 960 : 1380,
          padding: isVertical ? "72px 44px" : "68px 84px",
          borderRadius: 32,
          backgroundColor: theme.surface,
          border: `1.5px solid ${theme.surfaceBorder}`,
          transform: `scale(${interpolate(cardAnim, [0, 1], [0.94, 1])})`,
          opacity: cardAnim,
        }}
      >
        <div
          style={{
            fontSize: isVertical ? 28 : 24,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: theme.accent,
            marginBottom: 20,
          }}
        >
          {scene.label}
        </div>

        <div
          style={{
            fontFamily: theme.fontDisplay,
            fontSize: isVertical ? 132 : 168,
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            color: theme.text,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span style={{ color: theme.accent }}>{scene.prefix}</span>
          {formatted}
          <span style={{ color: theme.accentSecondary }}>{scene.suffix}</span>
        </div>

        {scene.context && (
          <p
            style={{
              margin: "28px 0 0 0",
              fontSize: isVertical ? 34 : 32,
              lineHeight: 1.4,
              color: theme.textMuted,
              maxWidth: 960,
              opacity: ctxAnim,
              transform: `translateY(${interpolate(ctxAnim, [0, 1], [18, 0])}px)`,
            }}
          >
            {scene.context}
          </p>
        )}

        {scene.secondaryStats && scene.secondaryStats.length > 0 && (
          <div
            style={{
              display: "flex",
              flexDirection: isVertical ? "column" : "row",
              gap: 24,
              marginTop: 42,
              width: "100%",
              justifyContent: "center",
            }}
          >
            {scene.secondaryStats.map((stat, idx) => {
              const sAnim = spring({
                frame: Math.max(0, frame - 26 - idx * 7),
                fps,
                config: { damping: 16 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    padding: "22px 28px",
                    borderRadius: 20,
                    backgroundColor: theme.bgSecondary,
                    border: `1px solid ${theme.surfaceBorder}`,
                    opacity: sAnim,
                    transform: `translateY(${interpolate(sAnim, [0, 1], [20, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontSize: isVertical ? 40 : 38,
                      fontWeight: 800,
                      color: theme.text,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: isVertical ? 22 : 19,
                      color: theme.textMuted,
                      marginTop: 6,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
        </div>
      </CameraDrift>
    </AbsoluteFill>
  );
};
