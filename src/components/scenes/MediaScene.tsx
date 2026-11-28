import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MediaScene as MediaSceneType } from "../../schema";
import { ThemePalette } from "../../themes";
import { resolveAssetPath } from "../assets/catalog";

interface Props {
  scene: MediaSceneType;
  theme: ThemePalette;
  durationFrames: number;
}

function resolveMediaSrc(src: string): string {
  const mapped = resolveAssetPath(src);
  if (/^https?:\/\//i.test(mapped) || mapped.startsWith("data:")) {
    return mapped;
  }
  return staticFile(mapped.replace(/^\/+/, ""));
}

export const MediaScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const progress = Math.min(1, frame / Math.max(1, durationFrames));

  let scale = 1.04;
  let tx = 0;
  switch (scene.kenBurns) {
    case "zoom-in":
      scale = interpolate(progress, [0, 1], [1.0, 1.12]);
      break;
    case "zoom-out":
      scale = interpolate(progress, [0, 1], [1.14, 1.02]);
      break;
    case "pan-left":
      scale = 1.1;
      tx = interpolate(progress, [0, 1], [28, -28]);
      break;
    case "pan-right":
      scale = 1.1;
      tx = interpolate(progress, [0, 1], [-28, 28]);
      break;
    default:
      scale = 1.0;
  }

  const resolvedSrc = resolveMediaSrc(scene.src);
  const textAnim = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16 },
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translateX(${tx}px)`,
        }}
      >
        {scene.mediaType === "video" ? (
          <OffthreadVideo
            src={resolvedSrc}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Img
            src={resolvedSrc}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </AbsoluteFill>

      {/* Editorial scrim for clean text legibility */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(0,0,0,${
            (scene.overlayOpacity ?? 0.45) * 0.75
          }) 0%, rgba(0,0,0,${(scene.overlayOpacity ?? 0.45) * 0.45}) 45%, rgba(0,0,0,${
            Math.min(0.85, (scene.overlayOpacity ?? 0.45) + 0.25)
          }) 100%)`,
        }}
      />

      {scene.headline && (
        <div
          style={{
            position: "absolute",
            top: isVertical ? 210 : 140,
            left: isVertical ? 54 : 110,
            right: isVertical ? 54 : 110,
            opacity: textAnim,
            transform: `translateY(${interpolate(textAnim, [0, 1], [28, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "16px 28px",
              borderRadius: 18,
              backgroundColor: "rgba(9, 13, 22, 0.86)",
              borderLeft: `6px solid ${theme.accent}`,
            }}
          >
            <div
              style={{
                fontFamily: theme.fontDisplay,
                fontSize: isVertical ? 50 : 54,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.15,
              }}
            >
              {scene.headline}
            </div>
            {scene.lowerThird && (
              <div
                style={{
                  marginTop: 10,
                  fontSize: isVertical ? 26 : 24,
                  color: "#E2E8F0",
                  fontWeight: 500,
                }}
              >
                {scene.lowerThird}
              </div>
            )}
          </div>
        </div>
      )}

      {scene.credit && (
        <div
          style={{
            position: "absolute",
            top: isVertical ? 120 : 44,
            right: isVertical ? 54 : 68,
            padding: "6px 14px",
            borderRadius: 8,
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            color: "rgba(255, 255, 255, 0.78)",
            fontSize: 16,
            fontWeight: 500,
          }}
        >
          {scene.credit}
        </div>
      )}
    </AbsoluteFill>
  );
};
