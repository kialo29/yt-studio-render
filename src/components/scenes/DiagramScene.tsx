import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { DiagramScene as DiagramSceneType } from "../../schema";
import { ThemePalette } from "../../themes";

interface Props {
  scene: DiagramSceneType;
  theme: ThemePalette;
}

export const DiagramScene: React.FC<Props> = ({ scene, theme }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const headAnim = spring({ frame, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "150px 54px 200px" : "110px 110px 130px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 1660, margin: "0 auto" }}>
        <div
          style={{
            textAlign: "center",
            marginBottom: isVertical ? 48 : 56,
            opacity: headAnim,
            transform: `translateY(${interpolate(headAnim, [0, 1], [24, 0])}px)`,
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
            {scene.heading}
          </h2>
          {scene.subheading && (
            <p
              style={{
                margin: "12px 0 0 0",
                fontSize: isVertical ? 26 : 25,
                color: theme.textMuted,
              }}
            >
              {scene.subheading}
            </p>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            gap: isVertical ? 14 : 18,
          }}
        >
          {scene.nodes.map((node, idx) => {
            const nodeAnim = spring({
              frame: Math.max(0, frame - 8 - idx * 14),
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const arrowAnim = spring({
              frame: Math.max(0, frame - 16 - idx * 14),
              fps,
              config: { damping: 16 },
            });
            const pulse = 0.5 + 0.5 * Math.sin((frame - idx * 10) / 14);

            return (
              <React.Fragment key={node.id}>
                <div
                  style={{
                    flex: isVertical ? undefined : 1,
                    width: isVertical ? "100%" : undefined,
                    minHeight: isVertical ? 130 : 210,
                    padding: "28px 26px",
                    borderRadius: 24,
                    backgroundColor: node.accent ? theme.accentSoft : theme.surface,
                    border: `2px solid ${
                      node.accent ? theme.accent : theme.surfaceBorder
                    }`,
                    boxShadow: node.accent
                      ? `0 0 ${24 + pulse * 18}px ${theme.accentSoft}`
                      : "none",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    opacity: nodeAnim,
                    transform: `scale(${interpolate(nodeAnim, [0, 1], [0.88, 1])})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: node.accent ? theme.accent : theme.textMuted,
                      marginBottom: 10,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div
                    style={{
                      fontSize: isVertical ? 32 : 28,
                      fontWeight: 800,
                      color: theme.text,
                      lineHeight: 1.2,
                    }}
                  >
                    {node.title}
                  </div>
                  {node.subtitle && (
                    <div
                      style={{
                        marginTop: 10,
                        fontSize: isVertical ? 23 : 20,
                        color: theme.textMuted,
                        lineHeight: 1.35,
                      }}
                    >
                      {node.subtitle}
                    </div>
                  )}
                </div>

                {idx < scene.nodes.length - 1 && (
                  <div
                    style={{
                      color: theme.accent,
                      opacity: arrowAnim,
                      transform: `scale(${interpolate(arrowAnim, [0, 1], [0.5, 1])})`,
                      flexShrink: 0,
                    }}
                  >
                    {isVertical ? (
                      <ArrowDown size={34} strokeWidth={2.5} />
                    ) : (
                      <ArrowRight size={34} strokeWidth={2.5} />
                    )}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {scene.caption && (
          <div
            style={{
              marginTop: 38,
              textAlign: "center",
              fontSize: isVertical ? 25 : 23,
              color: theme.textMuted,
              opacity: interpolate(frame, [30, 48], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {scene.caption}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
