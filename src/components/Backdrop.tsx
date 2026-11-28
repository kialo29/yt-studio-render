import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemePalette } from "../themes";

interface BackdropProps {
  theme: ThemePalette;
  chapter?: string;
  brandName?: string;
  sceneIndex?: number;
  totalScenes?: number;
}

export const Backdrop: React.FC<BackdropProps> = ({
  theme,
  chapter,
  brandName,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  // Subtle ambient drift so every frame feels alive
  const driftX = Math.sin(frame / 90) * 60;
  const driftY = Math.cos(frame / 110) * 40;
  const gridShift = (frame * 0.35) % 64;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        overflow: "hidden",
        fontFamily: theme.fontBody,
      }}
    >
      {/* Ambient radial light orbs (no CSS blur — soft radial gradient falloff renders ~2.5x faster on CPU) */}
      <div
        style={{
          position: "absolute",
          width: isVertical ? 960 : 1180,
          height: isVertical ? 960 : 1180,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accentSoft} 0%, transparent 70%)`,
          top: -340 + driftY,
          left: -280 + driftX,
          opacity: theme.isDark ? 0.85 : 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: isVertical ? 860 : 1020,
          height: isVertical ? 860 : 1020,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.accentSecondary}22 0%, transparent 70%)`,
          bottom: -360 - driftY,
          right: -260 - driftX,
          opacity: theme.isDark ? 0.75 : 0.42,
        }}
      />

      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: -64,
          backgroundImage: `
            linear-gradient(to right, ${theme.gridColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${theme.gridColor} 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          transform: `translate3d(${gridShift}px, ${gridShift * 0.5}px, 0)`,
        }}
      />

      {/* Top editorial chrome */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 64 : 42,
          left: isVertical ? 54 : 68,
          right: isVertical ? 54 : 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        {chapter ? (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 999,
              backgroundColor: theme.surface,
              border: `1px solid ${theme.surfaceBorder}`,
              color: theme.textMuted,
              fontSize: isVertical ? 22 : 18,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: interpolate(frame, [0, 12], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: theme.accent,
                display: "inline-block",
              }}
            />
            {chapter}
          </div>
        ) : (
          <div />
        )}

        {brandName && (
          <div
            style={{
              color: theme.textMuted,
              fontSize: isVertical ? 20 : 17,
              fontWeight: 600,
              letterSpacing: "0.06em",
              opacity: 0.65,
            }}
          >
            {brandName}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
