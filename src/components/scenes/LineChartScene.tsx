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
  LineChartScene as LineChartSceneType,
  WordTiming,
  getSceneDurationFrames,
} from "../../schema";
import { ThemePalette } from "../../themes";
import { findWordStartFrame } from "../../utils/beats";

interface Props {
  scene: LineChartSceneType;
  theme: ThemePalette;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

/**
 * True-to-scale animated SVG Line & Area Chart for finance, tax, and macroeconomics.
 * Supports optional `focusBeats` to smoothly zoom the virtual camera straight onto
 * individual data points as they are discussed, dimming surrounding context and
 * popping a clean editorial callout right beside the focal point.
 */
export const LineChartScene: React.FC<Props> = ({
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
  const hasFocusBeats = Boolean(scene.focusBeats && scene.focusBeats.length > 0);

  // Resolve focus beat start/end frames early so draw pacing & camera stay perfectly aligned
  const resolvedFocusWindows = (() => {
    const beats = scene.focusBeats ?? [];
    if (beats.length === 0) return [];
    const defaultStart0 = Math.round(totalFrames * 0.28);
    const spanAfter0 = Math.max(fps * 1.5, totalFrames - defaultStart0 - Math.round(fps * 0.6));
    const slotLen = spanAfter0 / beats.length;

    const rawStarts = beats.map((b, idx) => {
      if (b.word && wordTimings && wordTimings.length > 0) {
        const hit = findWordStartFrame(wordTimings, b.word, fps, -1);
        if (hit >= 0 && hit < totalFrames - 18) {
          return Math.max(Math.round(fps * 0.7), hit);
        }
      }
      if (typeof b.atSec === "number") {
        return Math.max(Math.round(fps * 0.5), Math.round(b.atSec * fps));
      }
      return Math.round(defaultStart0 + idx * slotLen);
    });

    // Enforce clean ordering with minimum readable hold
    for (let i = 1; i < rawStarts.length; i++) {
      if (rawStarts[i] < rawStarts[i - 1] + Math.round(fps * 1.4)) {
        rawStarts[i] = Math.min(totalFrames - 16, rawStarts[i - 1] + Math.round(fps * 1.4));
      }
    }

    return beats.map((b, idx) => {
      const startFrame = rawStarts[idx];
      const nextStart =
        idx < rawStarts.length - 1 ? rawStarts[idx + 1] : totalFrames - Math.round(fps * 0.45);
      const maxEnd = Math.max(startFrame + Math.round(fps * 1.0), nextStart);
      const endFrame =
        typeof b.durationSec === "number"
          ? Math.min(maxEnd, startFrame + Math.round(b.durationSec * fps))
          : maxEnd;
      return {
        ...b,
        seriesIndex: Math.min(scene.series.length - 1, b.seriesIndex ?? 0),
        startFrame,
        endFrame,
        zoom: b.zoom ?? 1.52,
      };
    });
  })();

  // Pace progressive line reveal: if focusBeats exist, finish drawing briskly as/before first zoom
  const leadIn = Math.min(10, Math.floor(totalFrames * 0.05));
  const defaultDrawEnd = Math.min(
    Math.max(leadIn + 24, totalFrames - Math.round(totalFrames * 0.14)),
    leadIn + Math.max(24, Math.round(totalFrames * 0.72))
  );
  const drawEnd =
    hasFocusBeats && resolvedFocusWindows.length > 0
      ? Math.max(
          leadIn + Math.round(fps * 1.1),
          Math.min(
            defaultDrawEnd,
            Math.max(
              resolvedFocusWindows[0].startFrame + Math.round(fps * 0.35),
              Math.round(totalFrames * 0.32)
            )
          )
        )
      : defaultDrawEnd;

  // Balanced easing: gentle takeoff/landing while keeping steady narration rhythm across long scenes
  const paceEase = (t: number) => 0.3 * Easing.inOut(Easing.sin)(t) + 0.7 * t;

  const progressAtFrame = (f: number): number =>
    interpolate(f, [leadIn, drawEnd], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: paceEase,
    });

  const frameForProgress = (targetFrac: number): number => {
    const clamped = Math.max(0, Math.min(1, targetFrac));
    if (clamped <= 0) return leadIn;
    if (clamped >= 1) return drawEnd;
    let lo = leadIn;
    let hi = drawEnd;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) / 2;
      if (progressAtFrame(mid) < clamped) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return (lo + hi) / 2;
  };

  const drawProgress = progressAtFrame(frame);

  const allValues = [
    ...scene.series.flatMap((s) => s.values),
    ...(scene.threshold ? [scene.threshold.value] : []),
  ];
  const rawMin = Math.min(...allValues, 0);
  const rawMax = Math.max(...allValues, 1);
  const minVal = rawMin >= 0 ? 0 : rawMin * 1.1;

  // Snap Y-axis ceiling to a clean human-friendly multiple divisible by 4
  const span = Math.max(0.0001, rawMax * 1.1 - minVal);
  const roughStep = span / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  const niceNorm =
    norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  const niceStep = niceNorm * mag;
  const maxVal = minVal + niceStep * 4;
  const range = Math.max(0.0001, maxVal - minVal);

  const svgW = isVertical ? 960 : 1440;
  const svgH = isVertical ? 650 : 480;
  const padL = 114;
  const padR = 148;
  const padT = 50;
  const padB = 64;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xFor = (idx: number, len: number) =>
    padL + (idx / Math.max(1, len - 1)) * plotW;
  const yFor = (val: number) =>
    padT + plotH - ((val - minVal) / range) * plotH;

  const defaultColors = [theme.accent, theme.accentSecondary, theme.success];
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => minVal + t * range);

  const formatNum = (val: number) => {
    const abs = Math.abs(val);
    const formatted =
      abs >= 1000000
        ? `${(val / 1000000).toFixed(1)}M`
        : abs >= 1000
        ? `${Math.round(val).toLocaleString("en-US")}`
        : abs >= 10
        ? `${Math.round(val * 10) / 10}`
        : `${Math.round(val * 100) / 100}`;
    const unitStr = scene.unit ?? "";
    const compactUnit = /^(k|m|b|%|×|x)$/i.test(unitStr.trim());
    return `${scene.prefix ?? ""}${formatted}${unitStr ? (compactUnit ? unitStr : ` ${unitStr}`) : ""}`;
  };

  // Interpolate a series' Y coordinate at any normalized X fraction in [0, 1]
  const sampleSeriesAtFrac = (values: number[], frac: number) => {
    const len = values.length;
    const clamped = Math.max(0, Math.min(1, frac));
    const floatIdx = clamped * Math.max(0, len - 1);
    const segIdx = Math.min(Math.max(0, len - 2), Math.floor(floatIdx));
    const segFrac = floatIdx - segIdx;
    const v0 = values[segIdx] ?? 0;
    const v1 = values[Math.min(len - 1, segIdx + 1)] ?? v0;
    const val = v0 + (v1 - v0) * segFrac;
    return {
      val,
      x: padL + clamped * plotW,
      y: yFor(val),
    };
  };

  // Detect exact threshold crossing point & optimal collision-free threshold label box
  const thresholdInfo = (() => {
    if (!scene.threshold) return null;
    const thrVal = scene.threshold.value;
    const thrY = yFor(thrVal);
    const thrColor = scene.threshold.color ?? theme.danger;

    let crossFrac: number | null = null;
    scene.series.forEach((s) => {
      const len = s.values.length;
      for (let i = 0; i < len - 1; i++) {
        const v0 = s.values[i];
        const v1 = s.values[i + 1];
        if ((v0 - thrVal) * (v1 - thrVal) <= 0) {
          const localT = v1 === v0 ? 0 : (thrVal - v0) / (v1 - v0);
          const frac = (i + localT) / Math.max(1, len - 1);
          if (crossFrac === null || frac < crossFrac) {
            crossFrac = frac;
          }
        }
      }
    });

    const crossFrame =
      crossFrac !== null ? frameForProgress(crossFrac) : frameForProgress(0.45);
    const crossAnim =
      frame >= crossFrame
        ? spring({
            frame: frame - crossFrame,
            fps,
            config: { damping: 14, stiffness: 160 },
          })
        : 0;
    const crossRipple =
      frame >= crossFrame
        ? interpolate(frame, [crossFrame, crossFrame + 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0;

    // Choose a collision-free pill placement above or below the threshold line
    const pillW = Math.min(
      plotW * 0.46,
      Math.max(128, scene.threshold.label.length * 10.6 + 30)
    );
    const pillH = 34;

    const candidates = [
      { x: padL + 12, y: thrY - pillH - 10, above: true, edge: true },
      { x: padL + plotW - pillW - 12, y: thrY - pillH - 10, above: true, edge: true },
      { x: padL + 12, y: thrY + 10, above: false, edge: true },
      { x: padL + plotW - pillW - 12, y: thrY + 10, above: false, edge: true },
      { x: padL + (plotW - pillW) / 2, y: thrY - pillH - 10, above: true, edge: false },
      { x: padL + (plotW - pillW) / 2, y: thrY + 10, above: false, edge: false },
    ];

    let best = candidates[0];
    let bestScore = -Infinity;

    for (const c of candidates) {
      let score = (c.above ? 8 : 0) + (c.edge ? 4 : 0);
      if (c.y < padT - 18 || c.y + pillH > padT + plotH + 8) {
        score -= 1000;
      }

      let minClearance = Infinity;
      const samples = 9;
      for (let k = 0; k < samples; k++) {
        const sx = c.x - 10 + ((pillW + 20) * k) / (samples - 1);
        const sFrac = Math.max(0, Math.min(1, (sx - padL) / Math.max(1, plotW)));
        for (const s of scene.series) {
          const sy = sampleSeriesAtFrac(s.values, sFrac).y;
          let dist = 0;
          if (sy < c.y) dist = c.y - sy;
          else if (sy > c.y + pillH) dist = sy - (c.y + pillH);
          else dist = -20; // directly collides with curve
          if (dist < minClearance) minClearance = dist;
        }
      }

      // Avoid sitting directly on top of the crossing intersection dot
      if (crossFrac !== null) {
        const cx = padL + crossFrac * plotW;
        if (cx >= c.x - 16 && cx <= c.x + pillW + 16) {
          score -= 18;
        }
      }

      score += Math.min(minClearance, 120);
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }

    return {
      thrVal,
      thrY,
      thrColor,
      crossFrac,
      crossX: crossFrac !== null ? padL + crossFrac * plotW : null,
      crossFrame,
      crossAnim,
      crossRipple,
      labelX: best.x,
      labelY: best.y,
      pillW,
      pillH,
    };
  })();

  // Determine which intermediate X points get milestone value badges (keeps layout clean)
  const getMilestoneIndices = (values: number[], seriesIdx: number): Set<number> => {
    const len = values.length;
    const indices = new Set<number>();
    if (len <= 2) {
      indices.add(0);
      return indices;
    }

    if (seriesIdx === 0) {
      if (len <= 6) {
        for (let i = 0; i < len - 1; i++) indices.add(i);
      } else {
        indices.add(0);
        const stride = Math.ceil((len - 1) / 4);
        for (let i = stride; i < len - 1; i += stride) {
          indices.add(i);
        }
        // Always include the peak point if it is not the final point
        let peakIdx = 0;
        for (let i = 1; i < len - 1; i++) {
          if (values[i] > values[peakIdx]) peakIdx = i;
        }
        indices.add(peakIdx);
      }
    } else if (len >= 3) {
      // Secondary series: show start & midpoint if visually clear
      indices.add(0);
      indices.add(Math.floor((len - 1) / 2));
    }
    return indices;
  };

  // Precompute endpoint pill Y positions with vertical collision avoidance
  const endpointLayout = (() => {
    const items = scene.series.map((s, sIdx) => {
      const lastVal = s.values[s.values.length - 1];
      return {
        sIdx,
        color: s.color ?? defaultColors[sIdx % defaultColors.length],
        lastVal,
        endX: xFor(s.values.length - 1, s.values.length),
        targetY: yFor(lastVal),
        y: yFor(lastVal),
      };
    });
    const sorted = [...items].sort((a, b) => a.targetY - b.targetY);
    const minGap = 44;
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i].y - sorted[i - 1].y < minGap) {
        sorted[i].y = sorted[i - 1].y + minGap;
      }
    }
    for (let i = sorted.length - 1; i >= 0; i--) {
      if (sorted[i].y > padT + plotH - 12) {
        sorted[i].y = padT + plotH - 12;
      }
      if (i > 0 && sorted[i].y - sorted[i - 1].y < minGap) {
        sorted[i - 1].y = Math.max(padT + 14, sorted[i].y - minGap);
      }
    }
    return items;
  })();

  const endBadgeSpring =
    frame >= drawEnd - 4
      ? spring({
          frame: frame - (drawEnd - 4),
          fps,
          config: { damping: 14, stiffness: 170 },
        })
      : 0;

  const clipWidth =
    drawProgress <= 0
      ? 0
      : drawProgress >= 1
      ? plotW + 16
      : 8 + plotW * drawProgress;

  const beaconPulse = (frame % 28) / 28;
  const primaryTip = sampleSeriesAtFrac(scene.series[0].values, drawProgress);
  const tickerFade = interpolate(drawProgress, [0.95, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------------------------------------------------------------------------
  // Virtual Camera Zoom-to-Point + Spotlight Dimming (Signaling Principle)
  // ---------------------------------------------------------------------------
  const clampTx = (rawTx: number, z: number) =>
    Math.max(svgW * (1 - z), Math.min(0, rawTx));
  const clampTy = (rawTy: number, z: number) =>
    Math.max(svgH * (1 - z), Math.min(0, rawTy));

  const targetCamForBeat = (beat: (typeof resolvedFocusWindows)[number]) => {
    const series = scene.series[beat.seriesIndex] ?? scene.series[0];
    const pIdx = Math.max(0, Math.min(series.values.length - 1, beat.pointIndex));
    const px = xFor(pIdx, series.values.length);
    const py = yFor(series.values[pIdx]);
    const z = beat.zoom;
    return {
      z,
      tx: clampTx(svgW * 0.5 - px * z, z),
      ty: clampTy(svgH * 0.52 - py * z, z),
      px,
      py,
      val: series.values[pIdx],
      xLabel: scene.xLabels[pIdx] ?? "",
      color:
        beat.tone === "danger"
          ? theme.danger
          : beat.tone === "brass"
          ? theme.accentSecondary
          : series.color ?? defaultColors[beat.seriesIndex % defaultColors.length],
    };
  };

  // Evaluate smooth camera pose + active spotlight beat at current frame
  const cameraState = (() => {
    // Calm subtle push-in when no focusBeats are defined
    if (resolvedFocusWindows.length === 0) {
      const driftT = interpolate(frame, [0, totalFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.sin),
      });
      const z = 1 + 0.03 * driftT;
      return {
        z,
        tx: svgW * (1 - z) * 0.5,
        ty: svgH * (1 - z) * 0.5,
        activeBeat: null as (typeof resolvedFocusWindows)[number] | null,
        activeTarget: null as ReturnType<typeof targetCamForBeat> | null,
        focusWeight: 0,
      };
    }

    const moveDur = Math.max(12, Math.round(fps * 0.7));
    const beats = resolvedFocusWindows;

    // Build piecewise camera keyframes: Wide -> Beat 0 -> Beat 1 -> ... -> Wide (if tail room)
    type CamPose = { z: number; tx: number; ty: number; focusWeight: number };
    const widePose: CamPose = { z: 1, tx: 0, ty: 0, focusWeight: 0 };

    // Determine which segment we are in
    const first = beats[0];
    if (frame < first.startFrame) {
      return {
        ...widePose,
        activeBeat: null,
        activeTarget: null,
      };
    }

    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      const target = targetCamForBeat(b);
      const prevTarget = i > 0 ? targetCamForBeat(beats[i - 1]) : null;
      const prevEnd = i > 0 ? beats[i - 1].endFrame : 0;
      const gapFromPrev = i > 0 ? b.startFrame - prevEnd : 0;
      const glideFromPrev = i > 0 && gapFromPrev <= Math.round(fps * 0.8);

      const nextBeat = i < beats.length - 1 ? beats[i + 1] : null;
      const segmentEnd = nextBeat ? nextBeat.startFrame : totalFrames;

      if (frame >= b.startFrame && frame < segmentEnd) {
        // 1) Moving INTO beat i
        if (frame < b.startFrame + moveDur) {
          const t = interpolate(frame, [b.startFrame, b.startFrame + moveDur], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.cubic),
          });
          const fromZ = glideFromPrev && prevTarget ? prevTarget.z : 1;
          const fromTx = glideFromPrev && prevTarget ? prevTarget.tx : 0;
          const fromTy = glideFromPrev && prevTarget ? prevTarget.ty : 0;
          const fromW = glideFromPrev ? 1 : 0;
          return {
            z: fromZ + (target.z - fromZ) * t,
            tx: fromTx + (target.tx - fromTx) * t,
            ty: fromTy + (target.ty - fromTy) * t,
            activeBeat: b,
            activeTarget: target,
            focusWeight: fromW + (1 - fromW) * t,
          };
        }

        // 2) Holding calmly ON beat i (with tiny 2% cinema lens creep)
        const pullBackStart = b.endFrame;
        const shouldPullBack =
          (!nextBeat && totalFrames - pullBackStart >= Math.round(fps * 0.55)) ||
          (nextBeat && nextBeat.startFrame - pullBackStart > Math.round(fps * 0.8));

        if (!shouldPullBack || frame < pullBackStart) {
          const holdSpan = Math.max(1, pullBackStart - (b.startFrame + moveDur));
          const creep = Math.min(1, Math.max(0, (frame - (b.startFrame + moveDur)) / holdSpan));
          const z = target.z + creep * 0.035;
          return {
            z,
            tx: clampTx(svgW * 0.5 - target.px * z, z),
            ty: clampTy(svgH * 0.52 - target.py * z, z),
            activeBeat: b,
            activeTarget: target,
            focusWeight: 1,
          };
        }

        // 3) Smooth pull-back to Wide before gap or end of scene
        const outT = interpolate(frame, [pullBackStart, pullBackStart + moveDur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });
        const zStart = target.z + 0.035;
        const txStart = clampTx(svgW * 0.5 - target.px * zStart, zStart);
        const tyStart = clampTy(svgH * 0.52 - target.py * zStart, zStart);
        return {
          z: zStart + (1 - zStart) * outT,
          tx: txStart * (1 - outT),
          ty: tyStart * (1 - outT),
          activeBeat: b,
          activeTarget: target,
          focusWeight: 1 - outT,
        };
      }
    }

    return {
      ...widePose,
      activeBeat: null,
      activeTarget: null,
    };
  })();

  const contextDimOpacity = 1 - cameraState.focusWeight * 0.62;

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
            display: "flex",
            justifyContent: "space-between",
            alignItems: isVertical ? "flex-start" : "flex-end",
            flexDirection: isVertical ? "column" : "row",
            gap: 16,
            marginBottom: 26,
            opacity: headAnim,
            transform: `translateY(${interpolate(headAnim, [0, 1], [22, 0])}px)`,
          }}
        >
          <div>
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

          {/* Series legend pills */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {scene.series.map((s, idx) => {
              const color = s.color ?? defaultColors[idx % defaultColors.length];
              return (
                <div
                  key={idx}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 16px",
                    borderRadius: 999,
                    backgroundColor: theme.surface,
                    border: `1.5px solid ${theme.surfaceBorder}`,
                    fontSize: 20,
                    fontWeight: 700,
                    color: theme.text,
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      backgroundColor: color,
                      display: "inline-block",
                    }}
                  />
                  {s.name}
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart Card (clips zoomed camera cleanly inside rounded editorial frame) */}
        <div
          style={{
            padding: isVertical ? "24px 16px" : "26px 34px",
            borderRadius: 28,
            backgroundColor: theme.surface,
            border: `1.5px solid ${theme.surfaceBorder}`,
            overflow: "hidden",
          }}
        >
          <svg
            width="100%"
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ display: "block", overflow: "hidden" }}
          >
            <defs>
              {scene.series.map((s, idx) => {
                const color = s.color ?? defaultColors[idx % defaultColors.length];
                return (
                  <linearGradient
                    key={idx}
                    id={`lineFill-${idx}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={color} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={color} stopOpacity="0.0" />
                  </linearGradient>
                );
              })}
              <clipPath id="lineRevealClip">
                <rect x={padL - 8} y={0} width={clipWidth} height={svgH} />
              </clipPath>
            </defs>

            {/* Virtual Camera Group (smoothly zooms & pans onto focal data points) */}
            <g
              transform={`translate(${cameraState.tx.toFixed(2)}, ${cameraState.ty.toFixed(
                2
              )}) scale(${cameraState.z.toFixed(4)})`}
            >
              {/* Base chart context — softly dims during a spotlight zoom */}
              <g opacity={contextDimOpacity}>

            {/* Horizontal linear Y-axis gridlines */}
            {yTicks.map((val, i) => {
              const y = yFor(val);
              return (
                <g key={i}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={padL + plotW}
                    y2={y}
                    stroke={theme.surfaceBorder}
                    strokeWidth="1.5"
                    strokeDasharray={i === 0 ? undefined : "6 6"}
                  />
                  <text
                    x={padL - 16}
                    y={y + 7}
                    textAnchor="end"
                    fontFamily={theme.fontMono}
                    fontSize="20"
                    fontWeight="700"
                    fill={theme.textMuted}
                  >
                    {formatNum(val)}
                  </text>
                </g>
              );
            })}

            {/* Vertical live scanner hairline tracking the drawing tip */}
            {drawProgress > 0.01 && tickerFade > 0.01 && (
              <line
                x1={primaryTip.x}
                y1={padT}
                x2={primaryTip.x}
                y2={padT + plotH}
                stroke={theme.accent}
                strokeWidth="1.75"
                strokeDasharray="5 6"
                opacity={0.32 * tickerFade}
              />
            )}

            {/* X-axis tick labels lighting up smoothly as the curve passes each point */}
            {scene.xLabels.map((lbl, i) => {
              const frac = i / Math.max(1, scene.xLabels.length - 1);
              const reachFrame = frameForProgress(frac);
              const lit = interpolate(frame, [reachFrame - 4, reachFrame + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const tickX = xFor(i, scene.xLabels.length);
              return (
                <g key={i}>
                  <line
                    x1={tickX}
                    y1={padT + plotH}
                    x2={tickX}
                    y2={padT + plotH + 8}
                    stroke={lit > 0.5 ? theme.accent : theme.surfaceBorder}
                    strokeWidth={lit > 0.5 ? "2.5" : "1.5"}
                  />
                  <text
                    x={tickX}
                    y={padT + plotH + 38}
                    textAnchor="middle"
                    fontFamily={theme.fontMono}
                    fontSize="20"
                    fontWeight={lit > 0.5 ? "800" : "600"}
                    fill={lit > 0.5 ? theme.text : theme.textMuted}
                    opacity={0.55 + lit * 0.45}
                  >
                    {lbl}
                  </text>
                </g>
              );
            })}

            {/* Optional horizontal threshold line with crossing highlight & collision-free label */}
            {thresholdInfo && scene.threshold && (
              <g>
                {/* Crisp soft backing stroke activated on crossing (zero blur) */}
                {thresholdInfo.crossAnim > 0.01 && (
                  <line
                    x1={padL}
                    y1={thresholdInfo.thrY}
                    x2={padL + plotW}
                    y2={thresholdInfo.thrY}
                    stroke={thresholdInfo.thrColor}
                    strokeWidth="10"
                    opacity={0.14 * thresholdInfo.crossAnim}
                  />
                )}
                <line
                  x1={padL}
                  y1={thresholdInfo.thrY}
                  x2={padL + plotW}
                  y2={thresholdInfo.thrY}
                  stroke={thresholdInfo.thrColor}
                  strokeWidth={2 + thresholdInfo.crossAnim * 1.5}
                  strokeDasharray="10 8"
                  opacity={0.44 + thresholdInfo.crossAnim * 0.56}
                />

                {/* Collision-free threshold pill label */}
                <g
                  opacity={0.62 + thresholdInfo.crossAnim * 0.38}
                  transform={`translate(0, ${interpolate(
                    thresholdInfo.crossAnim,
                    [0, 1],
                    [3, 0]
                  )})`}
                >
                  <rect
                    x={thresholdInfo.labelX}
                    y={thresholdInfo.labelY}
                    width={thresholdInfo.pillW}
                    height={thresholdInfo.pillH}
                    rx="9"
                    fill={theme.bg}
                    stroke={thresholdInfo.thrColor}
                    strokeWidth={1.5 + thresholdInfo.crossAnim * 1.2}
                  />
                  {thresholdInfo.crossAnim > 0.05 && (
                    <rect
                      x={thresholdInfo.labelX}
                      y={thresholdInfo.labelY}
                      width={thresholdInfo.pillW}
                      height={thresholdInfo.pillH}
                      rx="9"
                      fill={thresholdInfo.thrColor}
                      opacity={0.14 * thresholdInfo.crossAnim}
                    />
                  )}
                  <text
                    x={thresholdInfo.labelX + thresholdInfo.pillW / 2}
                    y={thresholdInfo.labelY + 23}
                    textAnchor="middle"
                    fontFamily={theme.fontBody}
                    fontSize="18"
                    fontWeight="800"
                    fill={thresholdInfo.thrColor}
                  >
                    {scene.threshold.label}
                  </text>
                </g>
              </g>
            )}

            {/* Series area fills & animated polylines */}
            <g clipPath="url(#lineRevealClip)">
              {scene.series.map((s, sIdx) => {
                const color = s.color ?? defaultColors[sIdx % defaultColors.length];
                const pts = s.values.map((v, i) => ({
                  x: xFor(i, s.values.length),
                  y: yFor(v),
                }));
                const lineD = pts
                  .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
                  .join(" ");
                const areaD = `${lineD} L ${pts[pts.length - 1].x} ${
                  padT + plotH
                } L ${pts[0].x} ${padT + plotH} Z`;

                return (
                  <g key={sIdx}>
                    {s.fill !== false && (
                      <path d={areaD} fill={`url(#lineFill-${sIdx})`} />
                    )}
                    <path
                      d={lineD}
                      fill="none"
                      stroke={color}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}
            </g>

            {/* Threshold crossing intersection ripple & pin */}
            {thresholdInfo &&
              thresholdInfo.crossX !== null &&
              thresholdInfo.crossAnim > 0.01 && (
                <g>
                  {thresholdInfo.crossRipple < 1 && (
                    <circle
                      cx={thresholdInfo.crossX}
                      cy={thresholdInfo.thrY}
                      r={8 + thresholdInfo.crossRipple * 26}
                      fill="none"
                      stroke={thresholdInfo.thrColor}
                      strokeWidth="2.5"
                      opacity={(1 - thresholdInfo.crossRipple) * 0.8}
                    />
                  )}
                  <circle
                    cx={thresholdInfo.crossX}
                    cy={thresholdInfo.thrY}
                    r={6.5 * Math.min(1, thresholdInfo.crossAnim)}
                    fill={thresholdInfo.thrColor}
                    stroke={theme.bg}
                    strokeWidth="2.5"
                  />
                </g>
              )}

            {/* Data point markers & milestone value badges popping in as the curve reaches each X point */}
            {scene.series.map((s, sIdx) => {
              const color = s.color ?? defaultColors[sIdx % defaultColors.length];
              const len = s.values.length;
              const milestones = getMilestoneIndices(s.values, sIdx);

              return (
                <g key={`pts-${sIdx}`}>
                  {s.values.map((val, pIdx) => {
                    const ptFrac = pIdx / Math.max(1, len - 1);
                    const reachFrame = frameForProgress(ptFrac);
                    if (frame < reachFrame - 1) return null;

                    const pop = spring({
                      frame: Math.max(0, frame - reachFrame),
                      fps,
                      config: { damping: 14, stiffness: 190 },
                    });

                    const px = xFor(pIdx, len);
                    const py = yFor(val);
                    const isMilestone = milestones.has(pIdx);

                    // Decide badge vertical side so it stays clear of top edge, other series, and threshold
                    let showBadge = isMilestone;
                    let placeBelow = py < padT + 48;

                    if (showBadge && scene.series.length > 1) {
                      for (let oIdx = 0; oIdx < scene.series.length; oIdx++) {
                        if (oIdx === sIdx) continue;
                        const otherY = sampleSeriesAtFrac(
                          scene.series[oIdx].values,
                          ptFrac
                        ).y;
                        if (Math.abs(otherY - py) < 28 && sIdx > 0) {
                          showBadge = false;
                        } else if (otherY < py && py - otherY < 54) {
                          placeBelow = true;
                        }
                      }
                    }

                    const labelStr = formatNum(val);
                    const badgeW = Math.max(70, labelStr.length * 10.2 + 22);
                    const badgeH = 28;
                    const rawBadgeX = px - badgeW / 2;
                    const badgeX = Math.max(
                      padL - 4,
                      Math.min(padL + plotW - badgeW + 6, rawBadgeX)
                    );
                    let badgeY = placeBelow ? py + 16 : py - badgeH - 16;

                    // Keep milestone badge clear of threshold label pill if nearby
                    if (thresholdInfo && showBadge) {
                      const overlapsX =
                        badgeX < thresholdInfo.labelX + thresholdInfo.pillW + 8 &&
                        badgeX + badgeW > thresholdInfo.labelX - 8;
                      const overlapsY =
                        badgeY < thresholdInfo.labelY + thresholdInfo.pillH + 6 &&
                        badgeY + badgeH > thresholdInfo.labelY - 6;
                      if (overlapsX && overlapsY) {
                        const altY = placeBelow ? py - badgeH - 16 : py + 16;
                        if (altY >= padT - 12 && altY + badgeH <= padT + plotH - 4) {
                          badgeY = altY;
                        }
                      }
                    }

                    const liftY = interpolate(pop, [0, 1], [placeBelow ? -8 : 8, 0]);

                    return (
                      <g key={pIdx}>
                        <circle
                          cx={px}
                          cy={py}
                          r={6.5 * Math.min(1.12, pop)}
                          fill={theme.bg}
                          stroke={color}
                          strokeWidth="4"
                        />

                        {showBadge && (
                          <g
                            opacity={Math.min(1, pop * 1.25)}
                            transform={`translate(0, ${liftY})`}
                          >
                            <rect
                              x={badgeX}
                              y={badgeY}
                              width={badgeW}
                              height={badgeH}
                              rx="8"
                              fill={theme.bg}
                              stroke={color}
                              strokeWidth="1.75"
                            />
                            <text
                              x={badgeX + badgeW / 2}
                              y={badgeY + 19}
                              textAnchor="middle"
                              fontFamily={theme.fontMono}
                              fontSize="16"
                              fontWeight="800"
                              fill={theme.text}
                            >
                              {labelStr}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* Animated travelling beacon dot at each curve's leading tip */}
            {drawProgress > 0.005 &&
              scene.series.map((s, sIdx) => {
                const color = s.color ?? defaultColors[sIdx % defaultColors.length];
                const tip = sampleSeriesAtFrac(s.values, drawProgress);
                const pulseScale = drawProgress < 1 ? 1 : 0.72;
                return (
                  <g key={`beacon-${sIdx}`}>
                    {/* Expanding crisp radar ring (zero blur) */}
                    <circle
                      cx={tip.x}
                      cy={tip.y}
                      r={10 + beaconPulse * 15 * pulseScale}
                      fill="none"
                      stroke={color}
                      strokeWidth="2.5"
                      opacity={(1 - beaconPulse) * 0.58 * pulseScale}
                    />
                    {/* Soft translucent inner halo */}
                    <circle
                      cx={tip.x}
                      cy={tip.y}
                      r={12}
                      fill={color}
                      opacity={0.22}
                    />
                    {/* Crisp solid core beacon */}
                    <circle
                      cx={tip.x}
                      cy={tip.y}
                      r={7}
                      fill={color}
                      stroke={theme.bg}
                      strokeWidth="3"
                    />
                  </g>
                );
              })}

            {/* Endpoint value badges popping in cleanly as the curve lands */}
            {endBadgeSpring > 0.01 &&
              endpointLayout.map((ep) => {
                const labelText = formatNum(ep.lastVal);
                const pillW = Math.max(114, labelText.length * 11.4 + 24);
                const slideX = interpolate(endBadgeSpring, [0, 1], [-10, 0]);
                return (
                  <g
                    key={`end-${ep.sIdx}`}
                    opacity={Math.min(1, endBadgeSpring * 1.2)}
                    transform={`translate(${slideX}, 0)`}
                  >
                    <rect
                      x={ep.endX + 14}
                      y={ep.y - 19}
                      width={pillW}
                      height="38"
                      rx="10"
                      fill={ep.color}
                    />
                    <text
                      x={ep.endX + 14 + pillW / 2}
                      y={ep.y + 7}
                      textAnchor="middle"
                      fontFamily={theme.fontMono}
                      fontSize="19"
                      fontWeight="900"
                      fill={theme.isDark ? "#090D16" : "#FFFFFF"}
                    >
                      {labelText}
                    </text>
                  </g>
                );
              })}
              </g>

              {/* Full-Contrast Spotlight Layer for Active Focus Beat */}
              {cameraState.activeBeat &&
                cameraState.activeTarget &&
                cameraState.focusWeight > 0.05 &&
                (() => {
                  const tgt = cameraState.activeTarget;
                  const beat = cameraState.activeBeat;
                  const w = cameraState.focusWeight;
                  const invScale = 1 / Math.sqrt(Math.max(1, cameraState.z));
                  const valText = formatNum(tgt.val);
                  const headlineText = beat.callout ?? `${tgt.xLabel} · ${valText}`;
                  const subText = beat.callout ? `${tgt.xLabel} · ${valText}` : "";

                  const boxW =
                    Math.max(
                      180,
                      Math.max(headlineText.length * 10.6, subText.length * 9.5) + 36
                    ) * invScale;
                  const boxH = (subText ? 68 : 44) * invScale;

                  const visMinX = -cameraState.tx / cameraState.z;
                  const visMaxX = (svgW - cameraState.tx) / cameraState.z;
                  const visMinY = -cameraState.ty / cameraState.z;
                  const visMaxY = (svgH - cameraState.ty) / cameraState.z;

                  // Prefer above-right or above-left of the point; flip below if near top
                  const preferLeft = tgt.px > padL + plotW * 0.62;
                  const preferBelow = tgt.py - boxH - 28 * invScale < visMinY + 14;
                  const rawX = preferLeft
                    ? tgt.px - boxW - 22 * invScale
                    : tgt.px + 22 * invScale;
                  const rawY = preferBelow
                    ? tgt.py + 22 * invScale
                    : tgt.py - boxH - 22 * invScale;

                  const boxX = Math.max(
                    visMinX + 18 * invScale,
                    Math.min(visMaxX - boxW - 18 * invScale, rawX)
                  );
                  const boxY = Math.max(
                    visMinY + 14 * invScale,
                    Math.min(visMaxY - boxH - 14 * invScale, rawY)
                  );

                  return (
                    <g opacity={w}>
                      {/* Crisp dashed guide drop to X-axis */}
                      <line
                        x1={tgt.px}
                        y1={tgt.py}
                        x2={tgt.px}
                        y2={padT + plotH}
                        stroke={tgt.color}
                        strokeWidth={2 * invScale}
                        strokeDasharray={`${6 * invScale} ${5 * invScale}`}
                        opacity={0.7}
                      />
                      {/* Highlighted X-axis tick label */}
                      {tgt.xLabel && (
                        <text
                          x={tgt.px}
                          y={padT + plotH + 38}
                          textAnchor="middle"
                          fontFamily={theme.fontMono}
                          fontSize="21"
                          fontWeight="900"
                          fill={tgt.color}
                        >
                          {tgt.xLabel}
                        </text>
                      )}
                      {/* Concentric focus pulse ring */}
                      <circle
                        cx={tgt.px}
                        cy={tgt.py}
                        r={(12 + beaconPulse * 18) * invScale}
                        fill="none"
                        stroke={tgt.color}
                        strokeWidth={2.5 * invScale}
                        opacity={(1 - beaconPulse) * 0.65}
                      />
                      <circle
                        cx={tgt.px}
                        cy={tgt.py}
                        r={15 * invScale}
                        fill={tgt.color}
                        opacity={0.18}
                      />
                      <circle
                        cx={tgt.px}
                        cy={tgt.py}
                        r={8 * invScale}
                        fill={tgt.color}
                        stroke={theme.bg}
                        strokeWidth={3.5 * invScale}
                      />
                      {/* Pointer stem from dot to callout card */}
                      <line
                        x1={tgt.px}
                        y1={tgt.py}
                        x2={preferLeft ? boxX + boxW : boxX}
                        y2={boxY + boxH * 0.5}
                        stroke={tgt.color}
                        strokeWidth={2 * invScale}
                        opacity={0.65}
                      />
                      {/* Crisp Editorial Callout Card */}
                      <rect
                        x={boxX}
                        y={boxY}
                        width={boxW}
                        height={boxH}
                        rx={11 * invScale}
                        fill={theme.isDark ? theme.bg : "#FFFDF9"}
                        stroke={tgt.color}
                        strokeWidth={2.4 * invScale}
                      />
                      <text
                        x={boxX + 16 * invScale}
                        y={boxY + (subText ? 28 : 28) * invScale}
                        fontFamily={theme.fontDisplay}
                        fontSize={21 * invScale}
                        fontWeight="800"
                        fill={theme.text}
                      >
                        {headlineText}
                      </text>
                      {subText && (
                        <text
                          x={boxX + 16 * invScale}
                          y={boxY + 52 * invScale}
                          fontFamily={theme.fontMono}
                          fontSize={16 * invScale}
                          fontWeight="700"
                          fill={tgt.color}
                        >
                          {subText}
                        </text>
                      )}
                    </g>
                  );
                })()}
            </g>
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
