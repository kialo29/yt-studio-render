import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  ShortMarginalStage,
  clamp01,
  shortPop,
  trig,
} from "./MarginalShortPrimitives";

/** Clean British red-brick terraced house icon for 9:16 vertical stage. */
const ShortBrickHouse: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect x="34" y="6" width="22" height="38" rx="3" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
    <rect x="144" y="6" width="22" height="38" rx="3" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
    <polygon points="8,72 100,14 192,72" fill={C.ink} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
    <rect x="22" y="72" width="156" height="100" rx="5" fill={C.oxblood} stroke={C.ink} strokeWidth="5" />
    <rect x="42" y="84" width="30" height="28" rx="3" fill="#FEF3C7" stroke={C.ink} strokeWidth="3.5" />
    <rect x="128" y="84" width="30" height="28" rx="3" fill="#FEF3C7" stroke={C.ink} strokeWidth="3.5" />
    <rect x="38" y="126" width="40" height="32" rx="3" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
    <rect x="116" y="122" width="38" height="50" rx="4" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
    <circle cx="144" cy="149" r="4" fill={C.brassLight} />
    <rect x="14" y="168" width="172" height="8" rx="3" fill={C.ink} />
  </g>
);

// ============================================================================
// BEAT 1: ShortHouse1Myth — Giant 2% Mortgage Tag + Slamming "ACTUALLY NO."
// ============================================================================
export const ShortHouse1Myth: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCheaper = trig(wordTimings, "cheaper", fps, 2.2, 0.2);
  const fExploded = trig(wordTimings, "exploded", fps, 6.2, 0.25);

  const cardIn = clamp01(shortPop(frame, 0, fps, 155));
  const cheapIn = clamp01(shortPop(frame, fCheaper, fps, 160));
  const boomIn = clamp01(shortPop(frame, fExploded, fps, 175));

  return (
    <ShortMarginalStage
      badge="THE 2% RATE MYTH"
      headline="Do Low Rates Cut Prices?"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Giant Illustrated Mortgage Tag Card */}
        <g opacity={Math.max(0.25, cardIn)} transform={`translate(0, ${interpolate(cardIn, [0, 1], [24, 0]).toFixed(1)})`}>
          <rect x="86" y="42" width="770" height="632" rx="36" fill="#FFFDF9" stroke={C.ink} strokeWidth="7" />
          {/* Header Banner */}
          <rect x="86" y="42" width="770" height="96" rx="36" fill={C.forest} />
          <rect x="86" y="106" width="770" height="32" fill={C.forest} />
          <text x="471" y="108" textAnchor="middle" fontFamily={FONT_MONO} fontSize="29" fontWeight="900" fill="#FEF3C7" letterSpacing="0.1em">
            WHAT EVERYONE ASSUMES
          </text>

          {/* Brick House Icon Centered */}
          <ShortBrickHouse x={346} y={176} scale={1.25} />

          {/* Big 2% Rate Pill */}
          <g opacity={Math.max(0.3, cheapIn)}>
            <rect x="176" y="434" width="590" height="104" rx="24" fill={C.brass} stroke={C.ink} strokeWidth="5" />
            <text x="471" y="502" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="58" fontWeight="900" fill="#FFFDF9">
              2% Mortgage Rate
            </text>
          </g>

          <text x="471" y="616" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill={C.muted}>
            = CHEAPER HOUSES?
          </text>
        </g>

        {/* DRAMATIC SLAMMING "ACTUALLY NO." STAMP */}
        <g
          opacity={boomIn}
          transform={`translate(471, 856) rotate(-4) scale(${interpolate(boomIn, [0, 1], [1.28, 1]).toFixed(3)}) translate(-471, -856)`}
        >
          <rect x="96" y="756" width="750" height="196" rx="28" fill={C.oxblood} stroke={C.ink} strokeWidth="7" />
          <rect x="114" y="774" width="714" height="160" rx="18" fill="none" stroke="rgba(255,253,249,0.5)" strokeWidth="4" strokeDasharray="12 8" />
          <text x="471" y="846" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="76" fontWeight="900" fill="#FFFDF9">
            ACTUALLY NO.
          </text>
          <text x="471" y="906" textAnchor="middle" fontFamily={FONT_MONO} fontSize="27" fontWeight="900" fill="#FEF3C7" letterSpacing="0.06em">
            CHEAP RATES BLEW PRICES UP ↑
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortHouse2Math — Rate Plunge Curve (13% -> 2%) + Monthly Budget Filter
// ============================================================================
export const ShortHouse2Math: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTumbled = trig(wordTimings, "tumbled", fps, 4.0, 0.22);
  const fTotal = trig(wordTimings, "total", fps, 8.8, 0.22);
  const fMonthly = trig(wordTimings, "monthly", fps, 11.2, 0.24);

  const curveIn = clamp01(shortPop(frame, Math.max(0, fTumbled - 12), fps, 125));
  const totalIn = clamp01(shortPop(frame, fTotal, fps, 155));
  const monthIn = clamp01(shortPop(frame, fMonthly, fps, 165));

  // Top Chart: 0% -> y=476, 15% -> y=116 (24px per %)
  const ry = (pct: number) => 476 - pct * 24;
  const ratePath = `M 142 ${ry(12.5)} C 266 ${ry(11.6)}, 340 ${ry(8.4)}, 468 ${ry(5.8)} S 672 ${ry(2.6)}, 820 ${ry(2.0)}`;
  const pathLen = 840;
  const dashOffset = pathLen * (1 - curveIn);

  return (
    <ShortMarginalStage
      badge="THE MONTHLY CATCH"
      headline="Rates Fell From 13% to 2%"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* TOP PANEL: UK MORTGAGE RATE CURVE */}
        <text x="128" y="62" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          UK MORTGAGE INTEREST RATE
        </text>
        {[0, 5, 10, 15].map((pct) => (
          <g key={pct}>
            <line x1="128" y1={ry(pct)} x2="848" y2={ry(pct)} stroke="rgba(20,20,20,0.1)" strokeWidth="2.5" />
            <text x="110" y={ry(pct) + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
              {pct}%
            </text>
          </g>
        ))}
        <line x1="128" y1="476" x2="852" y2="476" stroke={C.ink} strokeWidth="5" />

        <path
          d={ratePath}
          fill="none"
          stroke={C.oxblood}
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={pathLen}
          strokeDashoffset={dashOffset}
        />

        {/* Start Dot 1985 */}
        <circle cx="142" cy={ry(12.5)} r="13" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
        <rect x="172" y={ry(12.5) - 38} width="206" height="60" rx="16" fill={C.forest} stroke={C.ink} strokeWidth="4" />
        <text x="275" y={ry(12.5) + 4} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#FFFDF9">
          12–13%
        </text>
        <text x="142" y="518" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.ink}>
          1985
        </text>
        <text x="820" y="518" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.oxblood}>
          2021
        </text>

        {/* End Dot 2021 */}
        <g opacity={curveIn}>
          <circle cx="820" cy={ry(2.0)} r="14" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          <rect x="652" y={ry(2.0) - 104} width="194" height="68" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="749" y={ry(2.0) - 56} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill="#FFFDF9">
            ~2%
          </text>
        </g>

        {/* BOTTOM PANEL: HOW BUYERS ACTUALLY SHOP */}
        {/* Crossed-out Total Price Tag */}
        <g opacity={Math.max(0.22, totalIn)}>
          <rect x="116" y="578" width="710" height="122" rx="24" fill="#EFEAE0" stroke={C.ink} strokeWidth="4" />
          <text x="471" y="634" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.muted}>
            Total Price Tag
          </text>
          <text x="471" y="676" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            NOT HOW BUYERS SHOP
          </text>
          <line x1="158" y1="600" x2="784" y2="682" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
        </g>

        {/* Down Arrow */}
        <g opacity={monthIn}>
          <path d="M 471 716 L 471 768" stroke={C.brass} strokeWidth="10" strokeLinecap="round" />
          <path d="M 448 748 L 471 774 L 494 748" fill="none" stroke={C.brass} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Glowing Monthly Budget Card */}
        <g opacity={Math.max(0.2, monthIn)} transform={`translate(0, ${interpolate(monthIn, [0, 1], [22, 0]).toFixed(1)})`}>
          <rect x="96" y="790" width="750" height="206" rx="28" fill={C.ink} stroke={C.brass} strokeWidth="6" />
          <text x="471" y="852" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill={C.brassLight} letterSpacing="0.1em">
            WHAT SETS THE PRICE INSTEAD
          </text>
          <text x="471" y="936" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill="#FFFDF9">
            £1,000 / Month
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortHouse3Tower — Dark-Ink £95k vs £235k True-Scale Loan Towers
// ============================================================================
export const ShortHouse3Tower: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLow = trig(wordTimings, "ninety-five", fps, 4.2, 0.22);
  const fHigh = trig(wordTimings, "thirty-five", fps, 8.8, 0.24);
  const fMatch = trig(wordTimings, "match", fps, 14.5, 0.25);
  const fFollow = trig(wordTimings, "follow", fps, 16.0, 0.22);

  const lowIn = clamp01(shortPop(frame, fLow, fps, 150));
  const highIn = clamp01(shortPop(frame, fHigh, fps, 140));
  const matchIn = clamp01(shortPop(frame, fMatch, fps, 155));
  const followIn = clamp01(shortPop(frame, fFollow, fps, 160));

  // True-to-scale vertical borrowing towers rising from baseY = 678
  // £95,000 -> 204px tall; £235,000 -> 504px tall (exact 2.47× scale!)
  const baseY = 678;
  const h95 = 204 * Math.max(0.22, lowIn);
  const h235 = 504 * highIn;

  return (
    <ShortMarginalStage
      badge="THE £1,000/MO MATH"
      headline="Same Payment. 2.5× Loan."
      dark
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Shared Baseline */}
        <line x1="78" y1={baseY} x2="864" y2={baseY} stroke={C.brass} strokeWidth="6" />

        {/* Left Tower: 12% Rate -> £95,000 */}
        <g opacity={Math.max(0.25, lowIn)}>
          <rect x="122" y={baseY - h95} width="290" height={h95} rx="24" fill={C.forest} stroke="#FFFDF9" strokeWidth="5" />
          <text x="267" y={baseY - h95 - 26} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill="#FEF3C7">
            £95k
          </text>
          <text x="267" y={baseY - h95 + 78} textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill="#FFFDF9">
            12% RATE
          </text>
          <text x="267" y={baseY - h95 + 122} textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="800" fill="#D5E8DF">
            1985 LOAN
          </text>
        </g>

        {/* Right Tower: 2% Rate -> £235,000 */}
        <g opacity={Math.max(0.18, highIn)}>
          <rect x="530" y={baseY - h235} width="290" height={h235} rx="24" fill={C.oxblood} stroke={C.brassLight} strokeWidth="6" />
          {highIn > 0.25 && (
            <>
              <text x="675" y={baseY - h235 - 28} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="900" fill={C.brassLight}>
                £235k
              </text>
              <text x="675" y={baseY - h235 + 110} textAnchor="middle" fontFamily={FONT_MONO} fontSize="38" fontWeight="900" fill="#FFFDF9">
                2% RATE
              </text>
              <text x="675" y={baseY - h235 + 158} textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="800" fill="#FEF3C7">
                2021 LOAN
              </text>
              <rect x="572" y={baseY - h235 + 216} width="206" height="58" rx="29" fill={C.brass} stroke={C.ink} strokeWidth="4" />
              <text x="675" y={baseY - h235 + 254} textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#141414">
                2.5× LOAN!
              </text>
            </>
          )}
        </g>

        {/* Shared £1,000/month Base Pill */}
        <rect x="116" y="706" width="710" height="72" rx="18" fill="rgba(255,253,249,0.12)" stroke={C.brass} strokeWidth="4" />
        <text x="471" y="753" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FEF3C7">
          SAME £1,000/MONTH · 25-YEAR LOAN
        </text>

        {/* Punchline Verdict Banner */}
        <g opacity={Math.max(0.25, matchIn)} transform={`translate(0, ${interpolate(matchIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="86" y="810" width="770" height="104" rx="24" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="5" />
          <text x="471" y="874" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
            Sellers raised sticker prices to match ↑
          </text>
        </g>

        {/* Follow MARGINAL. CTA Pill */}
        <g opacity={Math.max(0.25, followIn)} transform={`scale(${interpolate(followIn, [0, 1], [0.92, 1]).toFixed(3)})`} style={{ transformOrigin: "471px 992px" }}>
          <rect x="206" y="948" width="530" height="84" rx="42" fill={C.brass} stroke="#FFFDF9" strokeWidth="4.5" />
          <text x="471" y="1001" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill="#141414" letterSpacing="0.08em">
            FOLLOW MARGINAL.
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};
