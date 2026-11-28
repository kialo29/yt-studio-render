import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { QuoteScene as QuoteSceneType } from "../../schema";
import { ThemePalette } from "../../themes";
import { CameraDrift } from "../CameraDrift";

interface Props {
  scene: QuoteSceneType;
  theme: ThemePalette;
  durationFrames?: number;
}

export const QuoteScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const quoteAnim = spring({ frame, fps, config: { damping: 16 } });
  const authorAnim = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 18 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: isVertical ? "160px 64px" : "120px 180px",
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
              maxWidth: 1320,
              width: "100%",
              padding: isVertical ? "54px 40px" : "60px 72px",
              borderRadius: 30,
              backgroundColor: theme.surface,
              borderLeft: `8px solid ${theme.accent}`,
              borderTop: `1px solid ${theme.surfaceBorder}`,
              borderRight: `1px solid ${theme.surfaceBorder}`,
              borderBottom: `1px solid ${theme.surfaceBorder}`,
              opacity: quoteAnim,
              transform: `translateY(${interpolate(quoteAnim, [0, 1], [32, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: theme.fontDisplay,
                fontSize: 96,
                lineHeight: 0.6,
                color: theme.accent,
                opacity: 0.55,
                marginBottom: 20,
              }}
            >
              “
            </div>
            <p
              style={{
                margin: 0,
                fontFamily: theme.fontDisplay,
                fontSize: isVertical ? 44 : 48,
                fontWeight: 700,
                lineHeight: 1.32,
                color: theme.text,
              }}
            >
              {scene.quote}
            </p>

            <div
              style={{
                marginTop: 34,
                opacity: authorAnim,
                transform: `translateY(${interpolate(authorAnim, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontSize: isVertical ? 28 : 26,
                  fontWeight: 700,
                  color: theme.accent,
                }}
              >
                — {scene.author}
              </div>
              {scene.role && (
                <div
                  style={{
                    marginTop: 4,
                    fontSize: isVertical ? 22 : 21,
                    color: theme.textMuted,
                  }}
                >
                  {scene.role}
                </div>
              )}
            </div>
          </div>
        </div>
      </CameraDrift>
    </AbsoluteFill>
  );
};
