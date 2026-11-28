import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";

const PAPER = "#F8F7F2";
const INK = "#111827";
const MUTED = "#4B5563";
const GREEN = "#065F46";
const GREEN_BRIGHT = "#10B981";
const NAVY = "#1E3A8A";
const AMBER = "#D97706";
const GOLD = "#F59E0B";
const CRIMSON = "#DC2626";

const FONT_SANS =
  "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

export interface SyncedCustomSceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

/**
 * Finds the exact spoken frame of a target word/phrase from Breeze Blue wordTimings,
 * falling back cleanly to a proportional progress fraction when silent.
 */
function useWordTrigger(
  wordTimings: WordTiming[] | undefined,
  keywords: string[],
  fallbackProgress: number,
  durationFrames: number
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let triggerFrame = Math.floor(fallbackProgress * durationFrames);

  if (wordTimings && wordTimings.length > 0) {
    const lowerTargets = keywords.map((k) => k.toLowerCase());
    const hit = wordTimings.find((w) => {
      const cleaned = w.text.toLowerCase().replace(/[^a-z0-9]/g, "");
      return lowerTargets.some((t) => cleaned === t || cleaned.includes(t));
    });
    if (hit) {
      triggerFrame = Math.max(0, Math.floor(hit.startSec * fps));
    }
  }

  const active = frame >= triggerFrame;
  const val = active
    ? spring({
        frame: frame - triggerFrame,
        fps,
        config: { damping: 14, stiffness: 135 },
      })
    : 0;
  return { val, active, triggerFrame, localFrame: Math.max(0, frame - triggerFrame) };
}

/** Shared resolution-independent 1920x1080 POUNDWISE stage */
const Stage60: React.FC<{
  chapter: string;
  step: string;
  children: React.ReactNode;
}> = ({ chapter, step, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);
  const bob = Math.sin(frame / 22) * 7;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          fontFamily: FONT_SANS,
          color: INK,
        }}
      >
        {/* Crisp editorial dot grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(rgba(17, 24, 39, 0.095) 1.5px, transparent 1.5px)`,
            backgroundSize: "36px 36px",
          }}
        />

        {/* Subtle geometric motifs */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <circle cx="96" cy={210 + bob} r="18" fill={GREEN_BRIGHT} opacity="0.22" />
          <rect
            x="1820"
            y={180 - bob}
            width="34"
            height="34"
            rx="8"
            fill={GOLD}
            opacity="0.26"
            transform="rotate(14 1837 197)"
          />
        </svg>

        {/* Top Header */}
        <div
          style={{
            position: "absolute",
            top: 34,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: GREEN,
                border: `3.5px solid ${INK}`,
                boxShadow: `4px 4px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 19,
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              <span style={{ color: "#FDE68A" }}>£</span> POUNDWISE
            </div>
            <div
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: "#ECEAE0",
                border: `2px solid ${INK}33`,
                fontSize: 17,
                fontWeight: 800,
                color: MUTED,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
              }}
            >
              {chapter}
            </div>
          </div>

          <div
            style={{
              padding: "6px 16px",
              borderRadius: 10,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${INK}`,
              fontSize: 16,
              fontWeight: 800,
              fontFamily: FONT_MONO,
            }}
          >
            {step} • UK 2026/27
          </div>
        </div>

        {/* Safe Visual Canvas */}
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 72,
            right: 72,
            bottom: 138,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 1: THE £50k -> £55k PAY-RISE MYTH (WORD-SYNCED)
 * ========================================================================== */
export const Uk60HookScene: React.FC<SyncedCustomSceneProps> = ({
  durationFrames = 330,
  wordTimings,
}) => {
  const bRaise = useWordTrigger(wordTimings, ["fifty", "raise"], 0.0, durationFrames);
  const bMyth = useWordTrigger(wordTimings, ["forty", "everything"], 0.34, durationFrames);
  const bBust = useWordTrigger(wordTimings, ["false", "wrong", "works", "myth"], 0.68, durationFrames);

  return (
    <Stage60 chapter="The Pay-Rise Myth" step="01/04">
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: "-0.03em" }}>
          UK Income Tax in <span style={{ color: GREEN }}>60 Seconds</span>
        </div>
        <div style={{ fontSize: 27, color: MUTED, fontWeight: 600, marginTop: 8 }}>
          Why a pay rise won’t make you poorer — and the one trap that actually stings
        </div>
      </div>

      <div style={{ display: "flex", gap: 40, width: "100%", maxWidth: 1500, alignItems: "stretch" }}>
        {/* Left: True-to-scale £50k vs £55k visual bar */}
        <div
          style={{
            flex: 1,
            padding: "36px 40px",
            borderRadius: 28,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bRaise.val,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: GREEN }}>YOUR NEW SALARY</div>
          {/* £50,000 bar = 90.9% of £55,000 */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 22, marginBottom: 6 }}>
              <span>Before</span>
              <span style={{ fontFamily: FONT_MONO }}>£50,000</span>
            </div>
            <div style={{ width: "100%", height: 42, borderRadius: 12, backgroundColor: "#ECEAE0", border: `3px solid ${INK}`, overflow: "hidden" }}>
              <div style={{ width: `${90.9 * bRaise.val}%`, height: "100%", backgroundColor: NAVY }} />
            </div>
          </div>
          {/* £55,000 bar = 100% */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 22, marginBottom: 6 }}>
              <span>After +£5,000 Pay Rise</span>
              <span style={{ fontFamily: FONT_MONO, color: GREEN }}>£55,000</span>
            </div>
            <div style={{ width: "100%", height: 42, borderRadius: 12, backgroundColor: "#ECEAE0", border: `3px solid ${INK}`, overflow: "hidden", display: "flex" }}>
              <div style={{ width: `${90.9 * bRaise.val}%`, height: "100%", backgroundColor: NAVY }} />
              <div style={{ width: `${9.1 * bRaise.val}%`, height: "100%", backgroundColor: GREEN_BRIGHT, borderLeft: `3px solid ${INK}` }} />
            </div>
          </div>
        </div>

        {/* Right: Office Myth + Slammed Stamp on exact spoken punchline */}
        <div style={{ flex: 1, position: "relative", display: "flex" }}>
          <div
            style={{
              flex: 1,
              padding: "36px 40px",
              borderRadius: 28,
              backgroundColor: "#FEF2F2",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              opacity: bMyth.val,
              transform: `translateX(${interpolate(bMyth.val, [0, 1], [50, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: CRIMSON }}>THE OFFICE MYTH:</div>
            <div style={{ fontSize: 38, fontWeight: 900, marginTop: 14, lineHeight: 1.24 }}>
              “Crossing £50,270 means 40% tax on EVERYTHING — you’ll take home less!”
            </div>
          </div>

          {bBust.active && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(-50%, -50%) rotate(-9deg) scale(${interpolate(
                  bBust.val,
                  [0, 1],
                  [2.1, 1]
                )})`,
                padding: "16px 36px",
                borderRadius: 18,
                backgroundColor: CRIMSON,
                border: `5px solid ${INK}`,
                boxShadow: `8px 8px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 44,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              NOT HOW IT WORKS!
            </div>
          )}
        </div>
      </div>
    </Stage60>
  );
};

/* ============================================================================
 * SCENE 2: ONE PROPORTIONAL £55,000 SALARY BAR SLICED LIVE BY EXACT %!
 *   - Segment 1: £12,570 = 22.85% width | 0% tax sliced off top
 *   - Segment 2: £37,700 = 68.55% width | EXACTLY top 20% height lifts as £7,540 tax
 *   - Segment 3: £4,730  =  8.60% width | EXACTLY top 40% height lifts as £1,892 tax
 * ========================================================================== */
export const Uk60SliceBarScene: React.FC<SyncedCustomSceneProps> = ({
  durationFrames = 540,
  wordTimings,
}) => {
  const bZero = useWordTrigger(wordTimings, ["twelve", "zero", "free"], 0.08, durationFrames);
  const bTwenty = useWordTrigger(wordTimings, ["twenty", "next"], 0.34, durationFrames);
  const bForty = useWordTrigger(wordTimings, ["only", "forty", "four"], 0.58, durationFrames);
  const bTotal = useWordTrigger(wordTimings, ["seventeen", "total", "effective"], 0.80, durationFrames);

  // Exact proportional widths summing to 100% of £55,000
  const w1 = (12570 / 55000) * 100; // 22.85%
  const w2 = (37700 / 55000) * 100; // 68.55%
  const w3 = (4730 / 55000) * 100;  //  8.60%

  const BAR_H = 260;

  return (
    <Stage60 chapter="True-To-Scale £55,000 Breakdown" step="02/04">
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Your Actual <span style={{ color: GREEN }}>£55,000 Salary</span> — Drawn to Exact Scale
        </div>
        <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 6 }}>
          Width = exact share of £55,000 • Height lifted off top = exact % taken in Income Tax
        </div>
      </div>

      {/* Top tax-slice callout row */}
      <div style={{ display: "flex", width: "100%", maxWidth: 1540, gap: 10, marginBottom: 14 }}>
        <div style={{ width: `${w1}%`, textAlign: "center", opacity: bZero.val }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: GREEN }}>0% TAX = £0</div>
        </div>
        <div style={{ width: `${w2}%`, textAlign: "center", opacity: bTwenty.val }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: NAVY }}>
            Top 20% sliced off → £7,540 Tax
          </div>
        </div>
        <div style={{ width: `${w3}%`, textAlign: "center", opacity: bForty.val }}>
          <div style={{ fontSize: 19, fontWeight: 900, color: AMBER, whiteSpace: "nowrap", marginLeft: -40 }}>
            40% → £1,892
          </div>
        </div>
      </div>

      {/* ONE SINGLE PROPORTIONAL £55,000 BAR (Exact pixel widths & exact % heights!) */}
      <div
        style={{
          display: "flex",
          width: "100%",
          maxWidth: 1540,
          gap: 10,
          height: BAR_H + 54,
          alignItems: "flex-end",
        }}
      >
        {/* SLICE 1: £12,570 (22.85% width, 0% tax) */}
        <div style={{ width: `${w1}%`, height: BAR_H, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div
            style={{
              height: "100%",
              backgroundColor: "#D1FAE5",
              border: `4.5px solid ${INK}`,
              boxShadow: `6px 6px 0 ${INK}`,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: 10,
              textAlign: "center",
              opacity: Math.max(0.35, bZero.val),
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: GREEN }}>£12,570</div>
            <div style={{ fontSize: 19, fontWeight: 800, color: GREEN, marginTop: 4 }}>100% Kept</div>
            <div style={{ fontSize: 16, color: MUTED, fontWeight: 700, marginTop: 4 }}>(22.9% of pay)</div>
          </div>
        </div>

        {/* SLICE 2: £37,700 (68.55% width, EXACTLY 20% height lifts off top!) */}
        <div style={{ width: `${w2}%`, height: BAR_H, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          {/* Top 20% Tax Strip that detaches & lifts upward */}
          <div
            style={{
              height: `${BAR_H * 0.20}px`,
              backgroundColor: NAVY,
              border: `4px solid ${INK}`,
              borderRadius: "14px 14px 6px 6px",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 900,
              fontFamily: FONT_MONO,
              transform: `translateY(${interpolate(bTwenty.val, [0, 1], [0, -28])}px)`,
              opacity: bTwenty.val,
            }}
          >
            20% INCOME TAX (£7,540)
          </div>
          {/* Bottom 80% Kept Strip */}
          <div
            style={{
              height: `${BAR_H * 0.80}px`,
              backgroundColor: "#D1FAE5",
              border: `4.5px solid ${INK}`,
              boxShadow: `6px 6px 0 ${INK}`,
              borderRadius: "6px 6px 16px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: GREEN }}>
              £37,700 Basic Band
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: GREEN, marginTop: 4 }}>
              80% Kept (£30,160) • 68.5% of your salary
            </div>
          </div>
        </div>

        {/* SLICE 3: £4,730 (8.60% width — visually TINY! — EXACTLY 40% height lifts off top!) */}
        <div style={{ width: `${w3}%`, height: BAR_H, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          {/* Top 40% Tax Strip */}
          <div
            style={{
              height: `${BAR_H * 0.40}px`,
              backgroundColor: AMBER,
              border: `4px solid ${INK}`,
              borderRadius: "14px 14px 6px 6px",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 900,
              fontFamily: FONT_MONO,
              transform: `translateY(${interpolate(bForty.val, [0, 1], [0, -28])}px)`,
              opacity: bForty.val,
            }}
          >
            40%
          </div>
          {/* Bottom 60% Kept Strip */}
          <div
            style={{
              height: `${BAR_H * 0.60}px`,
              backgroundColor: "#D1FAE5",
              border: `4.5px solid ${INK}`,
              boxShadow: `6px 6px 0 ${INK}`,
              borderRadius: "6px 6px 16px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: 4,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: GREEN }}>£4.7k</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: MUTED }}>8.6%</div>
          </div>
        </div>
      </div>

      {/* Bottom Summary Strip */}
      <div
        style={{
          marginTop: 28,
          width: "100%",
          maxWidth: 1540,
          padding: "20px 34px",
          borderRadius: 20,
          backgroundColor: GREEN,
          border: `5px solid ${INK}`,
          boxShadow: `9px 9px 0 ${INK}`,
          color: "#FFFFFF",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: bTotal.val,
          transform: `translateY(${interpolate(bTotal.val, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 900 }}>
          Total Income Tax: £0 + £7,540 + £1,892 = <span style={{ color: "#FDE68A" }}>£9,432</span>
        </div>
        <div
          style={{
            padding: "8px 22px",
            borderRadius: 14,
            backgroundColor: "#FDE68A",
            border: `3.5px solid ${INK}`,
            color: INK,
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 900,
          }}
        >
          17.2% Effective Rate (Not 40%!)
        </div>
      </div>
    </Stage60>
  );
};

/* ============================================================================
 * SCENE 3: TRUE-TO-SCALE 60% TAX TRAP GRAPH + LIVE SHRINKING ALLOWANCE GAUGE
 *   - Linear X-axis: £0..£150,000 mapped strictly linearly to x=90..990 (6px per £1k)
 *   - Linear Y-axis: 0%..70% mapped strictly linearly to y=360..45 (4.5px per 1%)
 * ========================================================================== */
export const Uk60TrapTrueScene: React.FC<SyncedCustomSceneProps> = ({
  durationFrames = 480,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const bHundred = useWordTrigger(wordTimings, ["hundred", "trap", "weirdest"], 0.16, durationFrames);
  const bSixty = useWordTrigger(wordTimings, ["sixty", "spikes"], 0.44, durationFrames);
  const bDrop = useWordTrigger(wordTimings, ["drops", "fortyfive"], 0.76, durationFrames);

  // Linear coordinate helpers (100% mathematically true to scale!)
  const xFor = (gbp: number) => 90 + (gbp / 150000) * 900; // 0->90, 150k->990
  const yFor = (pct: number) => 360 - (pct / 70) * 315;    // 0%->360, 60%->90, 70%->45

  const x0 = xFor(0);
  const x12 = xFor(12570);   // 165.4
  const x50 = xFor(50270);   // 391.6
  const x100 = xFor(100000); // 690.0
  const x125 = xFor(125140); // 840.8
  const x150 = xFor(150000); // 990.0

  const pathD = [
    `M ${x0} ${yFor(0)}`,
    `L ${x12} ${yFor(0)}`,
    `L ${x12} ${yFor(20)}`,
    `L ${x50} ${yFor(20)}`,
    `L ${x50} ${yFor(40)}`,
    `L ${x100} ${yFor(40)}`,
    `L ${x100} ${yFor(60)}`,
    `L ${x125} ${yFor(60)}`,
    `L ${x125} ${yFor(45)}`,
    `L ${x150} ${yFor(45)}`,
  ].join(" ");

  const drawProgress = interpolate(
    frame,
    [0, bSixty.triggerFrame + 28, Math.max(bSixty.triggerFrame + 48, bDrop.triggerFrame + 18)],
    [0.15, 0.78, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  // Personal allowance gauge drains from £12,570 -> £0 as narrator explains the 60% spike
  const allowanceRemaining = Math.round(
    interpolate(bSixty.val, [0, 1], [12570, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const allowancePct = (allowanceRemaining / 12570) * 100;

  return (
    <Stage60 chapter="The Real Catch: £100k–£125,140" step="03/04">
      <div style={{ textAlign: "center", marginBottom: 22 }}>
        <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em" }}>
          The One Trap That Actually Stings: <span style={{ color: CRIMSON }}>The 60% Cliff</span>
        </div>
        <div style={{ fontSize: 23, color: MUTED, fontWeight: 600 }}>
          True-to-scale UK Marginal Income Tax Rate (linear £0–£150k axis & linear 0%–70% axis)
        </div>
      </div>

      <div style={{ display: "flex", gap: 32, width: "100%", maxWidth: 1620, alignItems: "stretch" }}>
        {/* Left: True-to-Scale Marginal Rate Graph */}
        <div
          style={{
            flex: 1.55,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            borderRadius: 26,
            padding: "20px 24px",
            position: "relative",
          }}
        >
          <svg width="1020" height="415" viewBox="0 0 1040 415" style={{ display: "block", margin: "0 auto" }}>
            {/* Crimson highlight behind exact £100k–£125,140 band */}
            <rect
              x={x100}
              y={yFor(65)}
              width={x125 - x100}
              height={yFor(0) - yFor(65)}
              fill="#FEE2E2"
              opacity={bSixty.val}
            />

            {/* Linear Y-axis gridlines */}
            {[0, 20, 40, 45, 60].map((pct) => (
              <g key={pct}>
                <line
                  x1={x0}
                  y1={yFor(pct)}
                  x2={x150}
                  y2={yFor(pct)}
                  stroke={pct === 60 ? "#FCA5A5" : "#E5E7EB"}
                  strokeWidth={pct === 60 ? 3 : 2}
                  strokeDasharray="6 6"
                />
                <text
                  x={x0 - 14}
                  y={yFor(pct) + 7}
                  textAnchor="end"
                  fontFamily={FONT_MONO}
                  fontSize="20"
                  fontWeight="800"
                  fill={pct === 60 ? CRIMSON : MUTED}
                >
                  {pct}%
                </text>
              </g>
            ))}

            {/* Linear X-axis ticks (exact £0, £50k, £100k, £125k, £150k) */}
            {[
              { v: 0, l: "£0" },
              { v: 50270, l: "£50.3k" },
              { v: 100000, l: "£100k" },
              { v: 125140, l: "£125.1k" },
              { v: 150000, l: "£150k" },
            ].map((t) => (
              <g key={t.v}>
                <line x1={xFor(t.v)} y1={yFor(0)} x2={xFor(t.v)} y2={yFor(0) + 10} stroke={INK} strokeWidth="3" />
                <text
                  x={xFor(t.v)}
                  y={yFor(0) + 34}
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="19"
                  fontWeight="800"
                  fill={t.v === 100000 || t.v === 125140 ? CRIMSON : INK}
                >
                  {t.l}
                </text>
              </g>
            ))}

            {/* Animated True-Scale Step Curve */}
            <path
              d={pathD}
              fill="none"
              stroke={INK}
              strokeWidth="9"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray="1500"
              strokeDashoffset={1500 * (1 - drawProgress)}
            />

            {/* Crimson highlight on 60% peak */}
            <path
              d={`M ${x100} ${yFor(40)} L ${x100} ${yFor(60)} L ${x125} ${yFor(60)} L ${x125} ${yFor(45)}`}
              fill="none"
              stroke={CRIMSON}
              strokeWidth="10"
              strokeLinejoin="round"
              opacity={bSixty.val}
            />

            <text x={(x12 + x50) / 2} y={yFor(20) - 14} textAnchor="middle" fontSize="22" fontWeight="900" fill={NAVY}>
              20%
            </text>
            <text x={(x50 + x100) / 2} y={yFor(40) - 14} textAnchor="middle" fontSize="22" fontWeight="900" fill={AMBER}>
              40%
            </text>
            <text x={(x100 + x125) / 2} y={yFor(60) - 16} textAnchor="middle" fontSize="28" fontWeight="900" fill={CRIMSON} opacity={bSixty.val}>
              60%!
            </text>
            <text x={(x125 + x150) / 2} y={yFor(45) - 14} textAnchor="middle" fontSize="21" fontWeight="900" fill={MUTED} opacity={bDrop.val}>
              45% ↓
            </text>
          </svg>
        </div>

        {/* Right: Live Draining Personal Allowance Meter (explains WHY!) */}
        <div
          style={{
            flex: 0.72,
            backgroundColor: "#FEF2F2",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            borderRadius: 26,
            padding: "28px 28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: Math.max(0.3, bHundred.val),
          }}
        >
          <div>
            <div style={{ fontSize: 21, fontWeight: 900, color: CRIMSON }}>WHY DOES IT SPIKE?</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 10, lineHeight: 1.3 }}>
              Every <strong>£2</strong> earned over £100k deletes <strong>£1</strong> of your tax-free allowance:
            </div>
          </div>

          {/* Vertical draining Personal Allowance bar */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 22, marginTop: 14 }}>
            <div
              style={{
                width: 90,
                height: 185,
                borderRadius: 14,
                backgroundColor: "#FFFFFF",
                border: `4px solid ${INK}`,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: `${allowancePct}%`,
                  backgroundColor: allowancePct > 30 ? GREEN_BRIGHT : CRIMSON,
                }}
              />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: MUTED }}>TAX-FREE ALLOWANCE</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 900, color: allowanceRemaining === 0 ? CRIMSON : GREEN }}>
                £{allowanceRemaining.toLocaleString("en-GB")}
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: MUTED, marginTop: 6 }}>
                40% tax + 20% lost allowance = <strong style={{ color: CRIMSON }}>60%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Stage60>
  );
};

/* ============================================================================
 * SCENE 4: 10 IDENTICAL £1,000 BLOCKS — £10k BONUS VS PENSION ESCAPE
 *   - Literally 10 equal £1k blocks = £10,000
 *   - 4 lift to 40% Tax, 2 lift to Lost Allowance -> 4 remain (3.8 w/ NI)
 *   - Then on "pension", ALL 10 snap green inside your Pension Vault!
 * ========================================================================== */
export const Uk60BonusBlocksScene: React.FC<SyncedCustomSceneProps> = ({
  durationFrames = 480,
  wordTimings,
}) => {
  const bFour = useWordTrigger(wordTimings, ["four", "forty"], 0.14, durationFrames);
  const bTwo = useWordTrigger(wordTimings, ["two", "allowance"], 0.36, durationFrames);
  const bPension = useWordTrigger(wordTimings, ["pension", "instead"], 0.64, durationFrames);

  const blocks = Array.from({ length: 10 }, (_, i) => i);

  return (
    <Stage60 chapter="£10,000 Bonus at £100k — And the Fix" step="04/04">
      <div style={{ textAlign: "center", marginBottom: 26 }}>
        <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em" }}>
          {bPension.active ? (
            <>
              Put That <span style={{ color: GREEN }}>£10,000 Into Your Pension</span> Instead
            </>
          ) : (
            <>
              A <span style={{ color: GREEN }}>£10,000 Bonus</span> at £100k (10 × £1,000 Blocks)
            </>
          )}
        </div>
        <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 6 }}>
          {bPension.active
            ? "All 10 blocks stay invested for your future — and you reclaim your Personal Allowance!"
            : "Each block = £1,000. Watch how many HMRC takes vs how many you keep."}
        </div>
      </div>

      {/* 10 Exact Equal £1,000 Blocks */}
      <div
        style={{
          width: "100%",
          maxWidth: 1560,
          padding: "56px 40px 40px",
          borderRadius: 28,
          backgroundColor: bPension.active ? "#ECFDF5" : "#FFFFFF",
          border: `5px solid ${bPension.active ? GREEN : INK}`,
          boxShadow: `12px 12px 0 ${INK}`,
        }}
      >
        <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", height: 220 }}>
          {blocks.map((idx) => {
            const isTax40 = idx < 4;
            const isLostAllow = idx >= 4 && idx < 6;

            let liftY = 0;
            let bg = GREEN_BRIGHT;
            let tag = "YOU";

            if (!bPension.active) {
              if (isTax40 && bFour.active) {
                liftY = interpolate(bFour.val, [0, 1], [0, -56]);
                bg = AMBER;
                tag = "40%";
              } else if (isLostAllow && bTwo.active) {
                liftY = interpolate(bTwo.val, [0, 1], [0, -56]);
                bg = CRIMSON;
                tag = "TRAP";
              }
            } else {
              // Snap back cleanly together into your Pension!
              liftY = interpolate(bPension.val, [0, 1], [isTax40 || isLostAllow ? -56 : 0, 0]);
              bg = GREEN;
              tag = "PENSION";
            }

            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 150,
                  borderRadius: 18,
                  backgroundColor: bg,
                  border: `4px solid ${INK}`,
                  boxShadow: `5px 5px 0 ${INK}`,
                  transform: `translateY(${liftY}px)`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#FFFFFF",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900 }}>£1k</div>
                <div style={{ fontSize: 16, fontWeight: 900, marginTop: 6, opacity: 0.92 }}>
                  {tag}
                </div>
              </div>
            );
          })}
        </div>

        {/* Exact legend strip directly underneath matching the blocks above */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 28, paddingTop: 20, borderTop: `3.5px solid ${INK}22` }}>
          {!bPension.active ? (
            <>
              <div style={{ display: "flex", gap: 24, fontSize: 24, fontWeight: 900 }}>
                <span style={{ color: AMBER, opacity: bFour.val }}>■ 4 blocks (£4k) = 40% Tax</span>
                <span style={{ color: CRIMSON, opacity: bTwo.val }}>■ 2 blocks (£2k) = Lost Allowance</span>
                <span style={{ color: GREEN }}>■ 4 blocks = £4,000*</span>
              </div>
              <div style={{ fontSize: 20, color: MUTED, fontWeight: 700 }}>
                *£3,800 after 2% National Insurance
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 30, fontWeight: 900, color: GREEN }}>
                ✓ All 10 blocks (£10,000) kept in your Pension — for ~£3,800 of take-home pay!
              </div>
              <div
                style={{
                  padding: "10px 24px",
                  borderRadius: 999,
                  backgroundColor: GOLD,
                  border: `3.5px solid ${INK}`,
                  color: INK,
                  fontSize: 22,
                  fontWeight: 900,
                }}
              >
                FOLLOW POUNDWISE ▶
              </div>
            </>
          )}
        </div>
      </div>
    </Stage60>
  );
};
