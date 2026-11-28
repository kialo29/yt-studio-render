import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

function pop(frame: number, start: number, fps: number, stiffness = 155): number {
  return frame >= start
    ? clamp01(spring({ frame: frame - start, fps, config: { damping: 14, stiffness } }))
    : 0;
}

function easeOut(frame: number, start: number, durationFrames: number): number {
  if (frame <= start) return 0;
  return interpolate(frame, [start, start + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
}

/**
 * Ultra-clean, open-canvas 9:16 stage for casual TikTok & Shorts viewing.
 * Zero tables, zero dense cards — just a quiet top marker, a crisp 2-5 word title,
 * and one large breathing visual centerpiece safely above CaptionBar.
 */
const MinimalShortStage: React.FC<{
  pill?: string;
  pillTone?: "forest" | "brass" | "danger" | "ink";
  title?: string;
  dark?: boolean;
  children: React.ReactNode;
}> = ({ pill, pillTone = "forest", title, dark = false, children }) => {
  const pillBg =
    pillTone === "danger"
      ? C.oxblood
      : pillTone === "brass"
      ? C.brass
      : pillTone === "ink"
      ? C.ink
      : C.forest;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: dark ? C.ink : C.paper,
        fontFamily: FONT_BODY,
        overflow: "hidden",
      }}
    >
      {/* Ultra-subtle archival paper texture grid (no blur, zero perf cost) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: dark
            ? "linear-gradient(rgba(255,253,249,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,253,249,0.03) 1px, transparent 1px)"
            : "linear-gradient(rgba(20,20,20,0.032) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.032) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          pointerEvents: "none",
        }}
      />

      {/* Quiet top bar */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {pill ? (
          <div
            style={{
              padding: "9px 20px",
              borderRadius: 999,
              backgroundColor: pillBg,
              color: "#FFFDF9",
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 900,
              letterSpacing: "0.09em",
            }}
          >
            {pill}
          </div>
        ) : (
          <div />
        )}
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 21,
            fontWeight: 900,
            letterSpacing: "0.14em",
            color: dark ? "rgba(255,253,249,0.6)" : C.muted,
          }}
        >
          MARGINAL.
        </div>
      </div>

      {/* Short, effortless title (max 1-2 lines, never a paragraph) */}
      {title && (
        <div
          style={{
            position: "absolute",
            top: 178,
            left: 56,
            right: 84,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: 60,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: dark ? "#FFFDF9" : C.ink,
            }}
          >
            {title}
          </h1>
        </div>
      )}

      {/* Big open visual canvas — safely above CaptionBar */}
      <div
        style={{
          position: "absolute",
          top: title ? 340 : 200,
          left: 56,
          right: 84,
          bottom: 325,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// V2 SHORT 1: FrShortV2Hook ("short-1-hook")
// Visual-first: Giant vertical bar race (France shoots past Greece!) -> 3 clean visual icons + rolling €3.6T
// ============================================================================
export const FrShortV2Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHighest = trig(wordTimings, "highest-taxed", fps, 1.4, 0.2);
  const fMore = trig(wordTimings, "more", fps, 3.8, 0.22);
  const fMinute = trig(wordTimings, "under a minute", fps, 5.9, 0.22);
  const fTraps = trig(wordTimings, "three math traps", fps, 7.2, 0.22);
  const fDebt = trig(wordTimings, "three point six", fps, 8.8, 0.22);

  const showRoadmap = frame >= fMinute;
  const greeceBar = easeOut(frame, 4, 26);
  const franceBar = easeOut(frame, fMore - 6, 26);
  const franceOvertake = pop(frame, fMore + 6, fps);
  const taxBadge = pop(frame, fHighest, fps);

  const roadIn = pop(frame, fMinute, fps);
  const trap1In = pop(frame, fTraps, fps);
  const trap2In = pop(frame, fTraps + 8, fps);
  const trap3In = pop(frame, fTraps + 16, fps);
  const debtRoll = easeOut(frame, fDebt - 6, 32);
  const debtVal = (1.8 + 1.8 * debtRoll).toFixed(1);

  return (
    <MinimalShortStage
      pill={showRoadmap ? "3 TRAPS · <60s" : "10-YEAR BORROWING COST"}
      pillTone={frame >= fMore ? "danger" : "forest"}
      title={
        showRoadmap
          ? "3 Traps Behind France's Debt"
          : "Why France Pays More Than Greece"
      }
    >
      {!showRoadmap ? (
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
          {/* Sculptural Minimal Vertical Bar Race — 0 sentences, instant visual payoff */}
          <svg width="880" height="760" viewBox="0 -70 880 790">
            {/* Baseline */}
            <line x1="80" y1="600" x2="800" y2="600" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />

            {/* Subtle horizontal reference grid */}
            <line x1="80" y1="420" x2="800" y2="420" stroke="rgba(20,20,20,0.08)" strokeWidth="2" />
            <line x1="80" y1="240" x2="800" y2="240" stroke="rgba(20,20,20,0.08)" strokeWidth="2" />

            {/* Greece Bar (4.4%) */}
            {(() => {
              const h = 410 * greeceBar;
              const y = 600 - h;
              return (
                <g>
                  <rect
                    x="160"
                    y={y}
                    width="200"
                    height={h}
                    rx="18"
                    fill={C.slate}
                    stroke={C.ink}
                    strokeWidth="4"
                  />
                  {/* Greece dashed benchmark line */}
                  {greeceBar > 0.7 && (
                    <line
                      x1="150"
                      y1={y}
                      x2="770"
                      y2={y}
                      stroke={C.slate}
                      strokeWidth="3"
                      strokeDasharray="10 10"
                      opacity="0.55"
                    />
                  )}
                  <text
                    x="260"
                    y={y - 26}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="48"
                    fontWeight="900"
                    fill={C.slate}
                    opacity={greeceBar}
                  >
                    4.4%
                  </text>
                  <text
                    x="260"
                    y="662"
                    textAnchor="middle"
                    fontFamily={FONT_DISPLAY}
                    fontSize="40"
                    fontWeight="900"
                    fill={C.ink}
                  >
                    Greece
                  </text>
                </g>
              );
            })()}

            {/* France Bar — starts below, then SHOOTS past Greece to 5.0%! */}
            {(() => {
              const baseH = 260 * greeceBar;
              const surgeH = 235 * franceBar;
              const h = baseH + surgeH;
              const y = 600 - h;
              const isHigher = franceBar > 0.55;
              return (
                <g>
                  <rect
                    x="500"
                    y={y}
                    width="220"
                    height={h}
                    rx="18"
                    fill={isHigher ? C.oxblood : C.brass}
                    stroke={C.ink}
                    strokeWidth="4"
                  />
                  {/* Stylized Eiffel silhouette etched cleanly inside the bar */}
                  <g opacity="0.22" transform={`translate(570, ${Math.max(y + 40, 340)})`}>
                    <path d="M40 0 L48 90 L72 190 L52 190 L44 150 L36 150 L28 190 L8 190 L32 90 Z" fill="#FFFDF9" />
                    <rect x="20" y="92" width="40" height="8" rx="3" fill="#FFFDF9" />
                    <rect x="14" y="138" width="52" height="10" rx="3" fill="#FFFDF9" />
                  </g>

                  <text
                    x="610"
                    y={y - 26}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="58"
                    fontWeight="900"
                    fill={isHigher ? C.oxblood : C.brass}
                  >
                    {isHigher ? "5.0%" : `${(2.8 + 2.2 * franceBar).toFixed(1)}%`}
                  </text>

                  {/* Tiny crisp arrow badge when France overtakes Greece */}
                  {franceOvertake > 0.1 && (
                    <g opacity={franceOvertake} transform={`translate(610, ${y - 108})`}>
                      <rect x="-112" y="-26" width="224" height="44" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
                      <text x="0" y="4" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                        HIGHER RISK ▲
                      </text>
                    </g>
                  )}

                  <text
                    x="610"
                    y="662"
                    textAnchor="middle"
                    fontFamily={FONT_DISPLAY}
                    fontSize="42"
                    fontWeight="900"
                    fill={isHigher ? C.oxblood : C.ink}
                  >
                    France
                  </text>
                </g>
              );
            })()}
          </svg>

          {/* Clean single-pill contrast */}
          <div
            style={{
              padding: "16px 32px",
              borderRadius: 999,
              backgroundColor: C.card,
              border: `3px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 25,
              fontWeight: 900,
              color: C.ink,
              boxShadow: "6px 6px 0 rgba(20,20,20,0.12)",
              opacity: Math.max(0.35, taxBadge),
            }}
          >
            TAXES: <span style={{ color: C.brass }}>44% OF GDP</span> · #2 IN DEVELOPED WORLD
          </div>
        </div>
      ) : (
        /* Clean Iconic Roadmap + Rolling €3.6T Counter (zero dense boxes!) */
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 54,
            opacity: Math.max(0.3, roadIn),
          }}
        >
          {/* Giant rolling debt counter */}
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: C.muted, letterSpacing: "0.1em" }}>
              FRENCH NATIONAL DEBT
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 156,
                fontWeight: 900,
                color: C.oxblood,
                lineHeight: 0.96,
                letterSpacing: "-0.04em",
                marginTop: 12,
              }}
            >
              €{debtVal}T
            </div>
          </div>

          {/* 3 Clean Graphic Icon Medallions */}
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", gap: 22 }}>
            {[
              {
                num: "01",
                label: "Spending",
                p: trap1In,
                color: C.brass,
                icon: (
                  <svg width="74" height="74" viewBox="0 0 74 74">
                    <path d="M12 56 L30 38 L44 46 L62 18" fill="none" stroke={C.brass} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M50 18 L62 18 L62 30" fill="none" stroke={C.brass} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
              },
              {
                num: "02",
                label: "5% Rates",
                p: trap2In,
                color: C.oxblood,
                icon: (
                  <svg width="74" height="74" viewBox="0 0 74 74">
                    <circle cx="37" cy="37" r="24" fill="none" stroke={C.oxblood} strokeWidth="6" />
                    <path d="M37 22 L37 38 L49 44" fill="none" stroke={C.oxblood} strokeWidth="6" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                num: "03",
                label: "Euro Trap",
                p: trap3In,
                color: C.ink,
                icon: (
                  <svg width="74" height="74" viewBox="0 0 74 74">
                    <rect x="18" y="34" width="38" height="28" rx="8" fill="none" stroke={C.ink} strokeWidth="6" />
                    <path d="M26 34 V24 A11 11 0 0 1 48 24 V34" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.num}
                style={{
                  flex: 1,
                  backgroundColor: C.card,
                  border: `3.5px solid ${item.p > 0.2 ? item.color : C.border}`,
                  borderRadius: 28,
                  padding: "30px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.1)",
                  opacity: Math.max(0.25, item.p),
                  transform: `translateY(${interpolate(item.p, [0, 1], [24, 0]).toFixed(1)}px)`,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: item.color }}>
                  TRAP {item.num}
                </span>
                {item.icon}
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </MinimalShortStage>
  );
};

// ============================================================================
// V2 SHORT 2: FrShortV2Traps ("short-2-traps")
// Pure Graphs Only!
// Phase A: Animated 1974->2026 Diverging Spending (57%) vs Tax (44%) Area Chart + Pension Donut
// Phase B: Giant Smooth 0% -> 5.0% Yield Rocket Graph + Rising €340B Wave
// ============================================================================
export const FrShortV2Traps: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f1974 = trig(wordTimings, "seventy-four", fps, 3.1, 0.25);
  const f44 = trig(wordTimings, "forty-four", fps, 5.3, 0.22);
  const f57 = trig(wordTimings, "fifty-seven", fps, 8.2, 0.22);
  const fPensions = trig(wordTimings, "pay-as-you-go", fps, 10.2, 0.22);
  const fTrap2 = trig(wordTimings, "Trap two", fps, 11.9, 0.25);
  const fFive = trig(wordTimings, "five percent", fps, 16.5, 0.25);
  const f340 = trig(wordTimings, "three hundred", fps, 18.8, 0.25);

  const isPhaseB = frame >= fTrap2;

  // Phase A chart draw progress
  const drawA = easeOut(frame, 4, Math.max(30, f57 + 16));
  const taxReveal = pop(frame, f44, fps);
  const spendReveal = pop(frame, f57, fps);
  const pensionReveal = pop(frame, fPensions, fps);
  const streakPop = pop(frame, f1974, fps);

  // Phase B chart draw progress
  const phaseBIn = pop(frame, fTrap2, fps);
  const flatDraw = easeOut(frame, fTrap2, 70);
  const spikeDraw = easeOut(frame, fFive - 14, 34);
  const wave340 = pop(frame, f340, fps);

  return (
    <MinimalShortStage
      pill={isPhaseB ? "TRAP 02 · RATE SHOCK" : "TRAP 01 · SPENDING GAP"}
      pillTone={isPhaseB ? "danger" : "brass"}
      title={
        isPhaseB
          ? "Rates Jumped From 0% to 5%"
          : "52 Years Spending More Than Taxes"
      }
    >
      {!isPhaseB ? (
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
          {/* Clean Animated Diverging Dual-Line Area Chart (1974 -> 2026) */}
          <svg width="900" height="620" viewBox="0 0 900 620">
            <defs>
              <clipPath id="revealA">
                <rect x="70" y="0" width={790 * drawA} height="620" />
              </clipPath>
            </defs>

            {/* Horizontal subtle guide lines */}
            {[
              { y: 500, label: "35%" },
              { y: 360, label: "45%" },
              { y: 220, label: "55%" },
              { y: 120, label: "62%" },
            ].map((g) => (
              <g key={g.label}>
                <line x1="85" y1={g.y} x2="840" y2={g.y} stroke="rgba(20,20,20,0.09)" strokeWidth="2" />
                <text x="70" y={g.y + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="800" fill={C.muted}>
                  {g.label}
                </text>
              </g>
            ))}

            {/* Animated Red Deficit Shaded Area + Spending & Tax Lines */}
            <g clipPath="url(#revealA)">
              {/* Filled crimson gap between Spending (top) and Taxes (bottom) */}
              <path
                d="M 100 415 C 260 340, 460 270, 620 240 C 710 218, 770 198, 825 188 L 825 374 C 750 378, 660 385, 540 390 C 370 396, 220 404, 100 415 Z"
                fill="rgba(185,28,28,0.18)"
              />

              {/* Spending Line (climbs from 41% -> 57%) */}
              <path
                d="M 100 415 C 260 340, 460 270, 620 240 C 710 218, 770 198, 825 188"
                fill="none"
                stroke={C.oxblood}
                strokeWidth="10"
                strokeLinecap="round"
              />

              {/* Tax Line (steady ~44%) */}
              <path
                d="M 100 415 C 220 404, 370 396, 540 390 C 660 385, 750 378, 825 374"
                fill="none"
                stroke={C.forest}
                strokeWidth="10"
                strokeLinecap="round"
              />
            </g>

            {/* 1974 Starting Dot */}
            <circle cx="100" cy="415" r="12" fill={C.ink} />
            <g opacity={Math.max(0.4, streakPop)}>
              <rect x="85" y="446" width="268" height="44" rx="12" fill={C.ink} />
              <text x="219" y="475" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
                1974 · LAST SURPLUS
              </text>
            </g>

            {/* Giant Bold End Labels */}
            {spendReveal > 0.1 && (
              <g opacity={spendReveal}>
                <circle cx="825" cy="188" r="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
                <text x="820" y="148" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.oxblood}>
                  57% SPENT
                </text>
              </g>
            )}

            {taxReveal > 0.1 && (
              <g opacity={taxReveal}>
                <circle cx="825" cy="374" r="14" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
                <text x="820" y="438" textAnchor="end" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill={C.forest}>
                  44% TAXED
                </text>
              </g>
            )}

            {/* Middle Deficit Gap Callout */}
            {drawA > 0.65 && (
              <text x="615" y="330" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="31" fontWeight="900" fill={C.oxblood}>
                DEFICIT EVERY YEAR
              </text>
            )}

            {/* X-axis years */}
            <text x="100" y="565" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>1974</text>
            <text x="460" y="565" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>2000</text>
            <text x="825" y="565" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>2026</text>
          </svg>

          {/* Clean Pension Visual Pill (no paragraph!) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "20px 34px",
              borderRadius: 999,
              backgroundColor: C.card,
              border: `3.5px solid ${pensionReveal > 0.2 ? C.brass : C.border}`,
              boxShadow: "7px 7px 0 rgba(20,20,20,0.1)",
              opacity: Math.max(0.25, pensionReveal),
              transform: `scale(${interpolate(pensionReveal, [0, 1], [0.92, 1]).toFixed(3)})`,
            }}
          >
            {/* Minimal mini donut ring */}
            <svg width="58" height="58" viewBox="0 0 58 58">
              <circle cx="29" cy="29" r="22" fill="none" stroke={C.paperWarm} strokeWidth="10" />
              <circle cx="29" cy="29" r="22" fill="none" stroke={C.brass} strokeWidth="10" strokeDasharray="46 138" transform="rotate(-90 29 29)" />
            </svg>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink }}>
              Pensions Alone: <span style={{ color: C.brass }}>13.4% of GDP</span>
            </span>
          </div>
        </div>
      ) : (
        /* Phase B: Giant Smooth 0% -> 5.0% Yield Rocket + €340B Rollover Counter */
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            opacity: Math.max(0.25, phaseBIn),
          }}
        >
          <svg width="900" height="580" viewBox="0 0 900 580">
            {/* Clean Y-axis guides */}
            {[
              { y: 470, label: "0%" },
              { y: 280, label: "2.5%" },
              { y: 90, label: "5.0%" },
            ].map((g) => (
              <g key={g.label}>
                <line
                  x1="90"
                  y1={g.y}
                  x2="840"
                  y2={g.y}
                  stroke={g.label === "5.0%" ? C.oxblood : "rgba(20,20,20,0.1)"}
                  strokeDasharray={g.label === "5.0%" ? "12 10" : undefined}
                  strokeWidth={g.label === "5.0%" ? 3 : 2}
                />
                <text x="74" y={g.y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={g.label === "5.0%" ? C.oxblood : C.muted}>
                  {g.label}
                </text>
              </g>
            ))}

            {/* 10-Year Flat Green "Free Money" Lull (2012 -> 2021) */}
            <path
              d={`M 100 455 Q 280 442, ${100 + 380 * flatDraw} 462`}
              fill="none"
              stroke={C.forest}
              strokeWidth="11"
              strokeLinecap="round"
            />
            <text x="290" y="418" textAnchor="middle" fontFamily={FONT_MONO} fontSize="25" fontWeight="900" fill={C.forest}>
              10 YEARS NEAR 0%
            </text>

            {/* Sudden Crimson Rocket to 5.0% */}
            {spikeDraw > 0.02 && (
              <g>
                <path
                  d={`M 480 462 L ${480 + 180 * Math.min(1, spikeDraw * 1.4)} ${462 - 190 * Math.min(1, spikeDraw * 1.4)} L ${480 + 340 * spikeDraw} ${462 - 372 * spikeDraw}`}
                  fill="none"
                  stroke={C.oxblood}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={480 + 340 * spikeDraw}
                  cy={462 - 372 * spikeDraw}
                  r="18"
                  fill={C.oxblood}
                  stroke={C.ink}
                  strokeWidth="4"
                />
                {spikeDraw > 0.6 && (
                  <text x="720" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={C.oxblood}>
                    5.0%
                  </text>
                )}
              </g>
            )}

            <text x="100" y="535" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>2012</text>
            <text x="480" y="535" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>2021</text>
            <text x="820" y="535" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>2026</text>
          </svg>

          {/* Single Bold Sculptural Rollover Pill */}
          <div
            style={{
              width: "100%",
              padding: "30px 38px",
              borderRadius: 30,
              backgroundColor: wave340 > 0.15 ? C.oxblood : C.card,
              color: wave340 > 0.15 ? "#FFFDF9" : C.ink,
              border: `4px solid ${C.ink}`,
              boxShadow: "10px 10px 0 rgba(20,20,20,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: Math.max(0.3, wave340),
              transform: `scale(${interpolate(wave340, [0, 1], [0.92, 1]).toFixed(3)})`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, opacity: 0.9 }}>
                REFINANCING DUE IN 2027
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 78, fontWeight: 900, lineHeight: 1.0, marginTop: 4 }}>
                €340B
              </div>
            </div>
            {/* Simple stack-of-bonds icon */}
            <svg width="110" height="90" viewBox="0 0 110 90">
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={10 + i * 4}
                  y={58 - i * 16}
                  width="82"
                  height="22"
                  rx="6"
                  fill={i === 3 ? C.brassLight : "#FFFDF9"}
                  stroke={C.ink}
                  strokeWidth="3.5"
                />
              ))}
            </svg>
          </div>
        </div>
      )}
    </MinimalShortStage>
  );
};

// ============================================================================
// V2 SHORT 3: FrShortV2EuroTrap ("short-3-euro-trap")
// Pure Visual Metaphors!
// Phase A: Spinning Currency Gears ($ Prints, ¥ Prints) vs Padlocked € Gear (No Printer!)
// Phase B: Cracking French Parliament Hemicycle (3 Wedges) + 2 Tipping PM Podiums
// ============================================================================
export const FrShortV2EuroTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fAmerica = trig(wordTimings, "America", fps, 3.1, 0.22);
  const fJapan = trig(wordTimings, "Japan", fps, 4.4, 0.22);
  const fFranc = trig(wordTimings, "franc", fps, 7.2, 0.22);
  const fSnap = trig(wordTimings, "snap election", fps, 11.3, 0.22);
  const fToppled = trig(wordTimings, "toppled", fps, 14.1, 0.22);

  const showParliament = frame >= fSnap;
  const usIn = pop(frame, fAmerica, fps);
  const jpIn = pop(frame, fJapan, fps);
  const frIn = pop(frame, fFranc, fps);
  const spinDeg = (frame * 2.4) % 360;

  const hemiIn = pop(frame, fSnap, fps);
  const crackGap = easeOut(frame, fSnap, 28) * 24;
  const tipAngle = easeOut(frame, fToppled - 4, 24) * 68;
  const toppledPop = pop(frame, fToppled, fps);

  return (
    <MinimalShortStage
      pill={showParliament ? "DEADLOCKED PARLIAMENT" : "TRAP 03 · NO PRINTING PRESS"}
      pillTone="danger"
      title={
        showParliament
          ? "3-Way Split. 2 PMs Toppled."
          : "France Can't Print Euros"
      }
    >
      {!showParliament ? (
        /* Three Giant Iconic Currency Printers (zero sentences!) */
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ display: "flex", gap: 28 }}>
            {/* US Dollar Gear */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `4px solid ${usIn > 0.2 ? C.forest : C.border}`,
                borderRadius: 32,
                padding: "36px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                boxShadow: "8px 8px 0 rgba(20,20,20,0.1)",
                opacity: Math.max(0.28, usIn),
              }}
            >
              <svg width="160" height="160" viewBox="0 0 160 160">
                <g transform={`rotate(${spinDeg} 80 80)`}>
                  <circle cx="80" cy="80" r="56" fill={C.forestSoft} stroke={C.forest} strokeWidth="10" strokeDasharray="24 14" />
                </g>
                <circle cx="80" cy="80" r="40" fill={C.forest} stroke={C.ink} strokeWidth="4" />
                <text x="80" y="96" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
                  $
                </text>
              </svg>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink }}>USA</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: C.forest }}>PRINTS DOLLARS</div>
            </div>

            {/* Japan Yen Gear */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `4px solid ${jpIn > 0.2 ? C.brass : C.border}`,
                borderRadius: 32,
                padding: "36px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                boxShadow: "8px 8px 0 rgba(20,20,20,0.1)",
                opacity: Math.max(0.28, jpIn),
              }}
            >
              <svg width="160" height="160" viewBox="0 0 160 160">
                <g transform={`rotate(${-spinDeg} 80 80)`}>
                  <circle cx="80" cy="80" r="56" fill={C.brassSoft} stroke={C.brass} strokeWidth="10" strokeDasharray="24 14" />
                </g>
                <circle cx="80" cy="80" r="40" fill={C.brass} stroke={C.ink} strokeWidth="4" />
                <text x="80" y="96" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
                  ¥
                </text>
              </svg>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink }}>Japan</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: C.brass }}>PRINTS YEN</div>
            </div>
          </div>

          {/* France Padlocked Euro Hero */}
          <div
            style={{
              backgroundColor: frIn > 0.2 ? C.oxblood : C.card,
              color: frIn > 0.2 ? "#FFFDF9" : C.ink,
              border: `4px solid ${C.ink}`,
              borderRadius: 34,
              padding: "38px 40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "10px 10px 0 rgba(20,20,20,0.15)",
              opacity: Math.max(0.3, frIn),
              transform: `scale(${interpolate(frIn, [0, 1], [0.94, 1]).toFixed(3)})`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, opacity: 0.9 }}>
                RETIRED THE FRANC · 1999
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 900, lineHeight: 1.0 }}>
                France (€)
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, color: C.brassLight, marginTop: 4 }}>
                LOCKED · CANNOT PRINT
              </div>
            </div>

            {/* Locked Euro Emblem */}
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="64" fill="rgba(20,20,20,0.22)" stroke="#FFFDF9" strokeWidth="6" />
              <text x="80" y="100" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill="#FFFDF9" opacity="0.45">
                €
              </text>
              {/* Padlock centered over Euro */}
              <path d="M62 74 V56 A18 18 0 0 1 98 56 V74" fill="none" stroke={C.brassLight} strokeWidth="9" strokeLinecap="round" />
              <rect x="50" y="72" width="60" height="46" rx="10" fill={C.brassLight} stroke={C.ink} strokeWidth="4" />
              <circle cx="80" cy="95" r="7" fill={C.ink} />
            </svg>
          </div>
        </div>
      ) : (
        /* Phase B: Animated Cracking Parliament Hemicycle + 2 Tipping PM Podiums! */
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44,
            opacity: Math.max(0.3, hemiIn),
          }}
        >
          {/* Animated 3-Wedge Parliament Hemicycle */}
          <svg width="880" height="440" viewBox="0 0 880 440">
            {/* Left Wedge — pulls left */}
            <g transform={`translate(${-crackGap}, 0)`}>
              <path
                d="M 440 370 L 140 370 A 300 300 0 0 1 290 110 Z"
                fill={C.oxblood}
                stroke={C.ink}
                strokeWidth="5"
              />
              <text x="255" y="290" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
                LEFT
              </text>
            </g>

            {/* Center Wedge — pulls up */}
            <g transform={`translate(0, ${-crackGap * 0.9})`}>
              <path
                d="M 440 370 L 290 110 A 300 300 0 0 1 590 110 Z"
                fill={C.brass}
                stroke={C.ink}
                strokeWidth="5"
              />
              <text x="440" y="195" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
                CENTER
              </text>
            </g>

            {/* Far-Right Wedge — pulls right */}
            <g transform={`translate(${crackGap}, 0)`}>
              <path
                d="M 440 370 L 590 110 A 300 300 0 0 1 740 370 Z"
                fill={C.ink}
                stroke={C.ink}
                strokeWidth="5"
              />
              <text x="625" y="290" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
                FAR-RIGHT
              </text>
            </g>

            {/* Inner semicircle cutout for classic parliamentary look */}
            <path d="M 330 372 A 110 110 0 0 1 550 372 Z" fill={C.paper} stroke={C.ink} strokeWidth="4" />
            <text x="440" y="352" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.oxblood}>
              0 MAJORITY
            </text>
          </svg>

          {/* Two Stylized Prime Ministers Physically Toppling Over */}
          <div style={{ width: "100%", display: "flex", gap: 30, justifyContent: "center" }}>
            {[
              { name: "Barnier", year: "DEC 2024", angle: -tipAngle },
              { name: "Bayrou", year: "SEPT 2025", angle: tipAngle },
            ].map((pm) => (
              <div
                key={pm.name}
                style={{
                  flex: 1,
                  backgroundColor: C.card,
                  border: `3.5px solid ${toppledPop > 0.2 ? C.oxblood : C.ink}`,
                  borderRadius: 28,
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  boxShadow: "8px 8px 0 rgba(20,20,20,0.1)",
                }}
              >
                <svg width="210" height="120" viewBox="-40 0 210 120">
                  <g transform={`rotate(${pm.angle.toFixed(1)} 65 98)`}>
                    {/* Head & shoulders icon */}
                    <circle cx="65" cy="30" r="18" fill={toppledPop > 0.2 ? C.oxblood : C.slate} stroke={C.ink} strokeWidth="3.5" />
                    <path d="M36 74 C36 52, 94 52, 94 74 Z" fill={toppledPop > 0.2 ? C.oxblood : C.slate} stroke={C.ink} strokeWidth="3.5" />
                    {/* Podium */}
                    <rect x="44" y="74" width="42" height="26" rx="4" fill={C.paperWarm} stroke={C.ink} strokeWidth="3.5" />
                  </g>
                  <line x1="-22" y1="106" x2="152" y2="106" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
                </svg>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink }}>
                  PM {pm.name}
                </div>
                <div
                  style={{
                    padding: "6px 16px",
                    borderRadius: 999,
                    backgroundColor: toppledPop > 0.2 ? C.oxblood : C.paperWarm,
                    color: toppledPop > 0.2 ? "#FFFDF9" : C.muted,
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 900,
                  }}
                >
                  {toppledPop > 0.2 ? "OUSTED" : pm.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </MinimalShortStage>
  );
};

// ============================================================================
// V2 SHORT 4: FrShortV2Payoff ("short-4-payoff")
// Phase A: Tall Sculptural 2-Column Bar Race (Debt Interest €91B Overtakes Schools €88B + #1 Crown!)
// Phase B: Dark Archival Editorial Finale with Animated Draining Brass Hourglass + 8 Bold Words
// ============================================================================
export const FrShortV2Payoff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f91 = trig(wordTimings, "ninety-one", fps, 2.7, 0.22);
  const fEdu = trig(wordTimings, "education", fps, 5.4, 0.22);
  const fThatsWhy = trig(wordTimings, "That's why", fps, 9.5, 0.22);
  const fCheapTime = trig(wordTimings, "cheap time", fps, 15.9, 0.28);

  const showFinale = frame >= fThatsWhy;
  const schoolsH = easeOut(frame, 4, 24) * 440;
  const interestGrow = easeOut(frame, f91 - 8, 34);
  const interestH = 180 + 315 * interestGrow;
  const interestVal = Math.round(36 + 55 * interestGrow);
  const crownIn = pop(frame, fEdu, fps);

  const finaleIn = pop(frame, fThatsWhy, fps);
  const sandDrain = easeOut(frame, fThatsWhy, 175); // sand steadily runs out!
  const timeHighlight = pop(frame, fCheapTime, fps);

  if (showFinale) {
    // Sand heights inside hourglass
    const topSandH = Math.max(8, 125 * (1 - sandDrain * 0.88));
    const botSandH = 12 + 115 * sandDrain;

    return (
      <MinimalShortStage dark pill="THE BOTTOM LINE" pillTone="brass">
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 54,
            opacity: Math.max(0.25, finaleIn),
          }}
        >
          {/* Minimalist Animated Brass Hourglass */}
          <svg width="320" height="380" viewBox="0 0 320 380">
            {/* Top & Bottom Brass Caps */}
            <rect x="64" y="24" width="192" height="22" rx="11" fill={C.brass} />
            <rect x="64" y="334" width="192" height="22" rx="11" fill={C.brass} />

            {/* Glass bulbs */}
            <path
              d="M 84 46 L 236 46 C 236 132, 176 172, 160 190 C 176 208, 236 248, 236 334 L 84 334 C 84 248, 144 208, 160 190 C 144 172, 84 132, 84 46 Z"
              fill="rgba(255,253,249,0.06)"
              stroke="#FFFDF9"
              strokeWidth="6"
              strokeLinejoin="round"
            />

            {/* Top shrinking sand */}
            <clipPath id="topBulb">
              <path d="M 92 52 L 228 52 C 228 128, 172 168, 160 184 C 148 168, 92 128, 92 52 Z" />
            </clipPath>
            <rect
              x="80"
              y={184 - topSandH}
              width="160"
              height={topSandH}
              fill={C.brassLight}
              clipPath="url(#topBulb)"
            />

            {/* Falling stream */}
            <line
              x1="160"
              y1="186"
              x2="160"
              y2={328 - botSandH}
              stroke={C.brassLight}
              strokeWidth="5"
              strokeDasharray="8 8"
              strokeDashoffset={-frame * 2}
            />

            {/* Bottom growing sand mound */}
            <clipPath id="botBulb">
              <path d="M 160 196 C 172 212, 228 252, 228 328 L 92 328 C 92 252, 148 212, 160 196 Z" />
            </clipPath>
            <rect
              x="80"
              y={328 - botSandH}
              width="160"
              height={botSandH}
              fill={C.brass}
              clipPath="url(#botBulb)"
            />
          </svg>

          {/* 8 Bold Words — Pure Effortless Impact */}
          <div
            style={{
              textAlign: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.14,
              color: "#FFFDF9",
            }}
          >
            Not out of <span style={{ color: C.brassLight }}>wealth.</span>
            <br />
            Out of{" "}
            <span
              style={{
                display: "inline-block",
                padding: "4px 20px",
                borderRadius: 16,
                backgroundColor: timeHighlight > 0.15 ? C.brass : "transparent",
                color: timeHighlight > 0.15 ? C.ink : C.brassLight,
              }}
            >
              cheap time.
            </span>
          </div>
        </div>
      </MinimalShortStage>
    );
  }

  return (
    <MinimalShortStage
      pill="2027 BUDGET"
      pillTone="danger"
      title="Interest Overtakes Schools"
    >
      {/* Giant Sculptural 2-Column Vertical Bar Race */}
      <svg width="880" height="760" viewBox="0 -70 880 790">
        <line x1="80" y1="600" x2="800" y2="600" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />

        {/* Schools Bar (~€88B) */}
        <g>
          <rect
            x="145"
            y={600 - schoolsH}
            width="230"
            height={schoolsH}
            rx="20"
            fill={C.forest}
            stroke={C.ink}
            strokeWidth="4"
          />
          <text x="260" y={600 - schoolsH - 24} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.forest}>
            €88B
          </text>
          <text x="260" y="662" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.ink}>
            Education
          </text>
        </g>

        {/* Debt Interest Bar — climbs past Education to €91B! */}
        <g>
          <rect
            x="505"
            y={600 - interestH}
            width="230"
            height={interestH}
            rx="20"
            fill={C.oxblood}
            stroke={C.ink}
            strokeWidth="4"
          />
          <text x="620" y={600 - interestH - 24} textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={C.oxblood}>
            €{interestVal}B
          </text>

          {/* #1 Crown Stamp when it passes Schools */}
          {crownIn > 0.1 && (
            <g opacity={crownIn} transform={`translate(620, ${600 - interestH - 102})`}>
              <rect x="-82" y="-26" width="164" height="46" rx="23" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
              <text x="0" y="6" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
                NEW #1
              </text>
            </g>
          )}

          <text x="620" y="662" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.oxblood}>
            Debt Interest
          </text>
        </g>
      </svg>
    </MinimalShortStage>
  );
};
