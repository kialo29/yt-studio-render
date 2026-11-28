import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  WaterfallScene as WaterfallSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import { getActiveStepIndex, getPacedStartFrame } from "../../utils/beats";

interface Props {
  scene: WaterfallSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

/**
 * True-to-scale Financial Waterfall Chart — visually breaks down
 * Gross Pay → Tax → NI → Pension → Take-Home, or Revenue → Costs → Profit.
 * Every bar's vertical start & height matches exact cumulative arithmetic,
 * paced across 75% of scene duration with active-step spotlighting and animated bridges.
 */
export const WaterfallScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;

  const totalFrames =
    durationFrames && durationFrames > 0
      ? durationFrames
      : getSceneDurationFrames(scene, fps) || durationInFrames;

  const headAnim = spring({ frame, fps, config: { damping: 16 } });

  // Compute exact running cumulative bounds for each bar
  let running = 0;
  const computed = scene.steps.map((step) => {
    if (step.kind === "start") {
      running = step.value;
      return { ...step, low: 0, high: step.value, endTotal: running };
    }
    if (step.kind === "total") {
      const val = step.value || running;
      running = val;
      return { ...step, low: 0, high: val, endTotal: val };
    }
    if (step.kind === "add") {
      const delta = Math.abs(step.value);
      const low = running;
      running += delta;
      return { ...step, low, high: running, endTotal: running };
    }
    // subtract
    const delta = Math.abs(step.value);
    const high = running;
    running = Math.max(0, running - delta);
    return { ...step, low: running, high, endTotal: running };
  });

  // Pace waterfall steps evenly across 75% of the scene duration
  const leadIn = Math.min(14, Math.floor(totalFrames * 0.06));
  const stepStarts = computed.map((_, idx) =>
    getPacedStartFrame(idx, computed.length, totalFrames, leadIn, 0.25)
  );
  const activeIdx = getActiveStepIndex(frame, stepStarts);
  const avgGap =
    computed.length > 1
      ? (stepStarts[stepStarts.length - 1] - stepStarts[0]) /
        Math.max(1, computed.length - 1)
      : 32;
  const growDur = Math.max(18, Math.min(34, Math.round(avgGap * 0.55)));

  const maxVal =
    Math.max(...computed.map((c) => Math.max(c.high, c.low)), 1) * 1.15;

  const svgW = isVertical ? 960 : 1480;
  const svgH = isVertical ? 650 : 480;
  const padL = 44;
  const padR = 44;
  const padT = 62;
  const padB = 98;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const yFor = (val: number) => padT + plotH - (val / maxVal) * plotH;
  const colW = plotW / computed.length;
  const barW = Math.min(165, colW * 0.62);

  const fmt = (val: number, kind: string, targetValue: number) => {
    const abs = Math.abs(val);
    const targetAbs = Math.abs(targetValue);
    const num =
      targetAbs >= 1000
        ? Math.round(abs).toLocaleString("en-US")
        : Number.isInteger(targetAbs)
        ? String(Math.round(abs))
        : (Math.round(abs * 10) / 10).toFixed(1);
    const sign = kind === "subtract" ? "−" : kind === "add" ? "+" : "";
    return `${sign}${scene.prefix ?? "£"}${num}${scene.suffix ?? ""}`;
  };

  const colorFor = (kind: string) => {
    switch (kind) {
      case "start":
        return theme.accent;
      case "add":
        return theme.success;
      case "subtract":
        return theme.danger;
      case "total":
        return theme.success;
      default:
        return theme.accent;
    }
  };

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "150px 52px 210px" : "104px 120px 132px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 1560, margin: "0 auto" }}>
        <div
          style={{
            marginBottom: 26,
            opacity: headAnim,
            transform: `translateY(${interpolate(headAnim, [0, 1], [22, 0])}px)`,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: theme.fontDisplay,
              fontSize: isVertical ? 52 : 56,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: theme.text,
            }}
          >
            {scene.title}
          </h2>
          {scene.subtitle && (
            <p
              style={{
                margin: "8px 0 0 0",
                fontSize: isVertical ? 25 : 23,
                color: theme.textMuted,
              }}
            >
              {scene.subtitle}
            </p>
          )}
        </div>

        <div
          style={{
            padding: isVertical ? "24px 14px" : "26px 32px",
            borderRadius: 28,
            backgroundColor: theme.surface,
            border: `1.5px solid ${theme.surfaceBorder}`,
          }}
        >
          <svg
            width="100%"
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ display: "block", overflow: "visible" }}
          >
            {/* Subtle column spotlight panels rendered behind bars (zero blur) */}
            {computed.map((item, idx) => {
              const startFrame = stepStarts[idx];
              const nextStart =
                idx < computed.length - 1
                  ? stepStarts[idx + 1]
                  : Number.POSITIVE_INFINITY;
              const spotlightIn = interpolate(
                frame,
                [startFrame, startFrame + 10],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const spotlightOut =
                nextStart < Number.POSITIVE_INFINITY
                  ? interpolate(frame, [nextStart, nextStart + 12], [1, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1;
              const spotlight = spotlightIn * spotlightOut;
              if (spotlight <= 0.01) return null;

              const cx = padL + idx * colW + colW / 2;
              const colHighlightW = Math.min(colW - 10, barW + 38);
              const pulse = 0.5 + 0.5 * Math.sin(Math.max(0, frame - startFrame) * 0.14);
              const color = colorFor(item.kind);

              return (
                <rect
                  key={`spot-${idx}`}
                  x={cx - colHighlightW / 2}
                  y={padT - 34}
                  width={colHighlightW}
                  height={plotH + 34}
                  rx="18"
                  fill={color}
                  opacity={spotlight * (0.06 + pulse * 0.035)}
                />
              );
            })}

            {/* Baseline */}
            <line
              x1={padL}
              y1={yFor(0)}
              x2={padL + plotW}
              y2={yFor(0)}
              stroke={theme.surfaceBorder}
              strokeWidth="2.5"
            />

            {computed.map((item, idx) => {
              const startFrame = stepStarts[idx];
              const nextStart =
                idx < computed.length - 1
                  ? stepStarts[idx + 1]
                  : Number.POSITIVE_INFINITY;

              const grow = interpolate(
                frame,
                [startFrame, startFrame + growDur],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );

              const spotlightIn = interpolate(
                frame,
                [startFrame, startFrame + 10],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const spotlightOut =
                nextStart < Number.POSITIVE_INFINITY
                  ? interpolate(frame, [nextStart, nextStart + 12], [1, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1;
              const spotlight = spotlightIn * spotlightOut;
              const isActive = idx === activeIdx;
              const isRevealed = frame >= startFrame;
              const pulse = 0.5 + 0.5 * Math.sin(Math.max(0, frame - startFrame) * 0.15);

              const cx = padL + idx * colW + colW / 2;
              const x = cx - barW / 2;
              const yTop = yFor(item.high);
              const yBot = yFor(item.low);
              const fullH = Math.max(8, yBot - yTop);
              const animH = fullH * grow;
              const animY = item.kind === "subtract" ? yTop : yBot - animH;
              const color = colorFor(item.kind);

              // Smoothly animated dashed connector bridge to the next bar
              const nextCx =
                idx < computed.length - 1
                  ? padL + (idx + 1) * colW + colW / 2
                  : null;
              const bridgeY = yFor(item.endTotal);
              const bridgeStart = startFrame + Math.round(growDur * 0.52);
              const bridgeEnd =
                nextStart < Number.POSITIVE_INFINITY
                  ? Math.max(
                      bridgeStart + 10,
                      Math.min(nextStart, bridgeStart + Math.max(14, Math.round(avgGap * 0.48)))
                    )
                  : bridgeStart + 16;
              const bridgeProgress = interpolate(
                frame,
                [bridgeStart, bridgeEnd],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                }
              );
              const bridgeX1 = x + barW + 2;
              const bridgeTargetX2 = nextCx !== null ? nextCx - barW / 2 - 2 : bridgeX1;
              const bridgeX2 =
                bridgeX1 + (bridgeTargetX2 - bridgeX1) * bridgeProgress;

              const shownVal = interpolate(grow, [0, 1], [0, item.value], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const valOpacity = interpolate(grow, [0, 0.22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const valLiftY = interpolate(grow, [0, 0.7], [10, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              const barFillOpacity =
                item.kind === "total"
                  ? 1
                  : isActive || spotlight > 0.1
                  ? 0.92 + spotlight * 0.08
                  : 0.82;

              return (
                <g key={idx}>
                  {/* Animated dashed connector bridge */}
                  {nextCx !== null && bridgeProgress > 0.01 && (
                    <g>
                      <line
                        x1={bridgeX1}
                        y1={bridgeY}
                        x2={bridgeX2}
                        y2={bridgeY}
                        stroke={spotlight > 0.15 ? color : theme.textMuted}
                        strokeWidth={spotlight > 0.15 ? "2.5" : "2"}
                        strokeDasharray="7 6"
                        opacity={0.48 + spotlight * 0.34}
                      />
                      {bridgeProgress > 0.05 && bridgeProgress < 0.99 && (
                        <circle
                          cx={bridgeX2}
                          cy={bridgeY}
                          r="4"
                          fill={color}
                          opacity={0.9}
                        />
                      )}
                    </g>
                  )}

                  {/* Crisp animated outer border halo on active bar (zero blur) */}
                  {animH > 2 && spotlight > 0.02 && (
                    <rect
                      x={x - 5}
                      y={animY - 5}
                      width={barW + 10}
                      height={animH + 10}
                      rx="16"
                      fill="none"
                      stroke={color}
                      strokeWidth={2.5 + pulse * 1.6}
                      opacity={spotlight * (0.34 + pulse * 0.3)}
                    />
                  )}

                  {/* Waterfall Bar */}
                  {animH > 0.5 && (
                    <rect
                      x={x}
                      y={animY}
                      width={barW}
                      height={animH}
                      rx="12"
                      fill={color}
                      opacity={barFillOpacity}
                      stroke={theme.isDark ? "#FFFFFF" : color}
                      strokeWidth={spotlight > 0.05 ? "2.25" : "0"}
                      strokeOpacity={spotlight * 0.72}
                    />
                  )}

                  {/* Live-counting Value Callout above bar */}
                  {valOpacity > 0.01 && (
                    <text
                      x={cx}
                      y={yTop - 16 + valLiftY}
                      textAnchor="middle"
                      fontFamily={theme.fontMono}
                      fontSize={isVertical ? "22" : "24"}
                      fontWeight="900"
                      fill={color}
                      opacity={valOpacity}
                    >
                      {fmt(shownVal, item.kind, item.value)}
                    </text>
                  )}

                  {/* Category label below axis */}
                  <text
                    x={cx}
                    y={yFor(0) + 36}
                    textAnchor="middle"
                    fontFamily={theme.fontBody}
                    fontSize={isVertical ? "21" : "22"}
                    fontWeight="800"
                    fill={isActive ? color : theme.text}
                    opacity={isRevealed ? 0.82 + spotlight * 0.18 : 0.38}
                  >
                    {item.label}
                  </text>

                  {/* Crisp active-step underline pill */}
                  {spotlight > 0.02 && (
                    <rect
                      x={cx - 18 * spotlight}
                      y={yFor(0) + 44}
                      width={36 * spotlight}
                      height="3.5"
                      rx="2"
                      fill={color}
                      opacity={spotlight * 0.9}
                    />
                  )}

                  {item.note && (
                    <text
                      x={cx}
                      y={yFor(0) + 68}
                      textAnchor="middle"
                      fontFamily={theme.fontBody}
                      fontSize="18"
                      fontWeight="600"
                      fill={theme.textMuted}
                      opacity={isRevealed ? 0.72 + spotlight * 0.28 : 0.32}
                    >
                      {item.note}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {scene.source && (
          <div
            style={{
              marginTop: 14,
              fontSize: 18,
              color: theme.textMuted,
              textAlign: "right",
              opacity: 0.78,
            }}
          >
            Source: {scene.source}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
