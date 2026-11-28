import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CheckCircle2,
  Clock,
  Cpu,
  Globe,
  Layers,
  Rocket,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  BulletListScene as BulletListSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import {
  findWordStartFrame,
  getActiveStepIndex,
  getPacedStartFrame,
} from "../../utils/beats";
import { CameraDrift } from "../CameraDrift";

const ICONS = {
  check: CheckCircle2,
  zap: Zap,
  sparkles: Sparkles,
  layers: Layers,
  globe: Globe,
  cpu: Cpu,
  trending: TrendingUp,
  clock: Clock,
  shield: Shield,
  rocket: Rocket,
};

const ORDINAL_WORDS = ["first", "second", "third", "fourth", "fifth", "sixth"];

interface Props {
  scene: BulletListSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

export const BulletListScene: React.FC<Props> = ({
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

  // Sync each bullet to spoken ordinals ("First", "Second", "Third"...) when present,
  // otherwise pace smoothly across the shot so items never dump in the first second.
  const leadFrames = Math.round(fps * 0.25);
  const rawStarts = scene.items.map((_, idx) => {
    const fallback = getPacedStartFrame(idx, scene.items.length, totalFrames, 14, 0.24);
    const ordinal = ORDINAL_WORDS[idx];
    if (ordinal && wordTimings && wordTimings.length > 0) {
      const hit = findWordStartFrame(wordTimings, ordinal, fps, -1);
      if (hit >= 0 && hit < totalFrames - 18) {
        return Math.max(8, hit - leadFrames);
      }
    }
    return fallback;
  });

  // Enforce monotonically increasing reveal order
  const itemStarts = rawStarts.map((s, idx) => {
    if (idx === 0) return s;
    const prev = rawStarts[idx - 1];
    return Math.max(s, prev + Math.round(fps * 0.45));
  });

  const activeIdx = getActiveStepIndex(frame, itemStarts);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "150px 56px 200px" : "110px 140px 130px",
      }}
    >
      <CameraDrift durationFrames={totalFrames} fromScale={0.994} toScale={1.03}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ width: "100%", maxWidth: 1520, margin: "0 auto" }}>
            <div
              style={{
                opacity: headAnim,
                transform: `translateY(${interpolate(headAnim, [0, 1], [24, 0])}px)`,
                marginBottom: isVertical ? 44 : 38,
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontFamily: theme.fontDisplay,
                  fontSize: isVertical ? 58 : 62,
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
                    fontSize: isVertical ? 28 : 26,
                    color: theme.textMuted,
                  }}
                >
                  {scene.subheading}
                </p>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 24 : 20 }}>
              {scene.items.map((item, idx) => {
                const startF = itemStarts[idx];
                const isRevealed = frame >= startF;
                const anim = isRevealed
                  ? spring({
                      frame: Math.max(0, frame - startF),
                      fps,
                      config: { damping: 15, stiffness: 125 },
                    })
                  : 0;
                const isActive = idx === activeIdx;
                const focusDim = !isRevealed ? 0 : isActive ? 1 : 0.68;
                const Icon = ICONS[item.icon ?? "check"] ?? CheckCircle2;

                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 24,
                      padding: isVertical ? "28px 30px" : "24px 32px",
                      borderRadius: 22,
                      backgroundColor: isActive ? theme.surface : theme.surface,
                      border: isActive
                        ? `2.5px solid ${theme.accent}`
                        : `1.5px solid ${theme.surfaceBorder}`,
                      boxShadow: isActive
                        ? "0 14px 32px rgba(20, 20, 20, 0.08)"
                        : "none",
                      opacity: anim * focusDim,
                      transform: `translateX(${interpolate(anim, [0, 1], [-40, 0])}px) scale(${
                        isActive ? 1.012 : 0.992
                      })`,
                    }}
                  >
                    <div
                      style={{
                        width: isVertical ? 60 : 54,
                        height: isVertical ? 60 : 54,
                        borderRadius: 16,
                        backgroundColor: isActive ? theme.accent : theme.accentSoft,
                        border: `1.5px solid ${theme.accent}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: isActive ? "#FFFFFF" : theme.accent,
                      }}
                    >
                      <Icon size={isVertical ? 30 : 28} strokeWidth={2.2} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: isVertical ? 34 : 30,
                          fontWeight: 700,
                          color: theme.text,
                          lineHeight: 1.25,
                        }}
                      >
                        {item.title}
                      </div>
                      {item.detail && (
                        <div
                          style={{
                            marginTop: 6,
                            fontSize: isVertical ? 25 : 23,
                            color: theme.textMuted,
                            lineHeight: 1.4,
                          }}
                        >
                          {item.detail}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CameraDrift>
    </AbsoluteFill>
  );
};
