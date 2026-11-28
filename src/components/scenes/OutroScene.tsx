import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PlayCircle } from "lucide-react";
import { OutroScene as OutroSceneType } from "../../schema";
import { ThemePalette } from "../../themes";

interface Props {
  scene: OutroSceneType;
  theme: ThemePalette;
}

export const OutroScene: React.FC<Props> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const anim = spring({ frame, fps, config: { damping: 15, stiffness: 110 } });
  const cardAnim = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: isVertical ? "140px 64px" : "100px 140px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 1200,
          gap: 28,
          opacity: anim,
          transform: `scale(${interpolate(anim, [0, 1], [0.92, 1])})`,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: theme.fontDisplay,
            fontSize: isVertical ? 66 : 74,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            color: theme.text,
          }}
        >
          {scene.heading}
        </h2>

        <div
          style={{
            padding: "16px 34px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
            color: "#090D16",
            fontSize: isVertical ? 28 : 26,
            fontWeight: 800,
            letterSpacing: "0.02em",
          }}
        >
          {scene.cta}
        </div>

        {scene.nextVideoTitle && (
          <div
            style={{
              marginTop: 22,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "22px 32px",
              borderRadius: 22,
              backgroundColor: theme.surface,
              border: `1.5px solid ${theme.surfaceBorder}`,
              opacity: cardAnim,
              transform: `translateY(${interpolate(cardAnim, [0, 1], [22, 0])}px)`,
            }}
          >
            <PlayCircle size={40} color={theme.accent} />
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: theme.textMuted,
                }}
              >
                Up Next
              </div>
              <div
                style={{
                  fontSize: isVertical ? 28 : 26,
                  fontWeight: 700,
                  color: theme.text,
                }}
              >
                {scene.nextVideoTitle}
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
