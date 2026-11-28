import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TitleScene as TitleSceneType } from "../../schema";
import { ThemePalette } from "../../themes";

interface Props {
  scene: TitleSceneType;
  theme: ThemePalette;
}

export const TitleScene: React.FC<Props> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const badgeAnim = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const titleAnim = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const subAnim = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const barWidth = interpolate(frame, [10, 34], [0, isVertical ? 220 : 280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderTitle = () => {
    if (!scene.accentWord) return scene.title;
    const parts = scene.title.split(new RegExp(`(${scene.accentWord})`, "gi"));
    return parts.map((part, idx) =>
      part.toLowerCase() === scene.accentWord!.toLowerCase() ? (
        <span
          key={idx}
          style={{
            color: theme.accent,
            textDecoration: "none",
            borderBottom: `6px solid ${theme.accent}`,
            paddingBottom: 4,
          }}
        >
          {part}
        </span>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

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
          maxWidth: isVertical ? 940 : 1440,
        }}
      >
        {scene.badge && (
          <div
            style={{
              transform: `translateY(${interpolate(badgeAnim, [0, 1], [24, 0])}px)`,
              opacity: badgeAnim,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: theme.accentSoft,
              border: `1.5px solid ${theme.accent}`,
              color: theme.accent,
              fontSize: isVertical ? 24 : 20,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 32,
            }}
          >
            {scene.badge}
          </div>
        )}

        <h1
          style={{
            margin: 0,
            fontFamily: theme.fontDisplay,
            fontSize: isVertical ? 82 : 98,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: theme.text,
            transform: `translateY(${interpolate(titleAnim, [0, 1], [42, 0])}px)`,
            opacity: titleAnim,
          }}
        >
          {renderTitle()}
        </h1>

        <div
          style={{
            width: barWidth,
            height: 6,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
            marginTop: 34,
            marginBottom: 32,
          }}
        />

        {scene.subtitle && (
          <p
            style={{
              margin: 0,
              fontFamily: theme.fontBody,
              fontSize: isVertical ? 36 : 34,
              fontWeight: 400,
              lineHeight: 1.45,
              color: theme.textMuted,
              maxWidth: isVertical ? 840 : 1120,
              transform: `translateY(${interpolate(subAnim, [0, 1], [28, 0])}px)`,
              opacity: subAnim,
            }}
          >
            {scene.subtitle}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};
