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
import { SplitMediaScene as SplitMediaSceneType } from "../../schema";
import { ThemePalette } from "../../themes";
import { resolveAssetPath } from "../assets/catalog";

interface Props {
  scene: SplitMediaSceneType;
  theme: ThemePalette;
  durationFrames: number;
}

function resolveSrc(src: string): string {
  const mapped = resolveAssetPath(src);
  if (/^https?:\/\//i.test(mapped) || mapped.startsWith("data:")) return mapped;
  return staticFile(mapped.replace(/^\/+/, ""));
}

/**
 * Split-screen B-roll / editorial photo paired with crisp motion-graphics takeaways.
 * Keeps 8-12 minute finance/economics videos visually dynamic without losing data clarity.
 */
export const SplitMediaScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const progress = Math.min(1, frame / Math.max(1, durationFrames));
  const zoom = interpolate(progress, [0, 1], [1.0, 1.09]);
  const mediaIn = spring({ frame, fps, config: { damping: 16 } });
  const textIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16 },
  });

  const resolved = resolveSrc(scene.src);

  const mediaPanel = (
    <div
      style={{
        flex: isVertical ? undefined : 1.05,
        height: isVertical ? 540 : 640,
        borderRadius: 28,
        overflow: "hidden",
        position: "relative",
        border: `2px solid ${theme.surfaceBorder}`,
        boxShadow: "0 18px 44px rgba(0,0,0,0.28)",
        opacity: mediaIn,
        transform: `scale(${interpolate(mediaIn, [0, 1], [0.95, 1])})`,
      }}
    >
      <div style={{ width: "100%", height: "100%", transform: `scale(${zoom})` }}>
        {scene.mediaType === "video" ? (
          <OffthreadVideo
            src={resolved}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Img
            src={resolved}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </div>

      {scene.statValue && (
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 24,
            right: 24,
            padding: "18px 24px",
            borderRadius: 18,
            backgroundColor: "rgba(9, 13, 22, 0.92)",
            borderLeft: `6px solid ${theme.accent}`,
            color: "#FFFFFF",
          }}
        >
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: 44,
              fontWeight: 900,
              color: theme.accent,
              lineHeight: 1.05,
            }}
          >
            {scene.statValue}
          </div>
          {scene.statLabel && (
            <div style={{ fontSize: 21, color: "#E2E8F0", marginTop: 4, fontWeight: 600 }}>
              {scene.statLabel}
            </div>
          )}
        </div>
      )}

      {scene.credit && (
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            padding: "5px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(0,0,0,0.58)",
            color: "rgba(255,255,255,0.8)",
            fontSize: 15,
          }}
        >
          {scene.credit}
        </div>
      )}
    </div>
  );

  const infoPanel = (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 22,
        opacity: textIn,
        transform: `translateY(${interpolate(textIn, [0, 1], [24, 0])}px)`,
      }}
    >
      {scene.kicker && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: theme.accent,
          }}
        >
          {scene.kicker}
        </div>
      )}

      <h2
        style={{
          margin: 0,
          fontFamily: theme.fontDisplay,
          fontSize: isVertical ? 50 : 54,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: "-0.025em",
          color: theme.text,
        }}
      >
        {scene.heading}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 6 }}>
        {scene.points.map((pt, idx) => {
          const ptAnim = spring({
            frame: Math.max(0, frame - 14 - idx * 10),
            fps,
            config: { damping: 16 },
          });
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
                padding: "18px 22px",
                borderRadius: 18,
                backgroundColor: theme.surface,
                border: `1px solid ${theme.surfaceBorder}`,
                opacity: ptAnim,
                transform: `translateX(${interpolate(ptAnim, [0, 1], [24, 0])}px)`,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: theme.accent,
                  marginTop: 11,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: isVertical ? 27 : 25,
                  lineHeight: 1.38,
                  color: theme.text,
                  fontWeight: 600,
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

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "140px 52px 210px" : "100px 108px 130px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          gap: isVertical ? 32 : 52,
          width: "100%",
          maxWidth: 1640,
          margin: "0 auto",
        }}
      >
        {scene.mediaSide === "right" && !isVertical ? (
          <>
            {infoPanel}
            {mediaPanel}
          </>
        ) : (
          <>
            {mediaPanel}
            {infoPanel}
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
