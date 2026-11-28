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

// ============================================================================
// BEAT 1: ShortMb22Act1Hook — Cracking £1.5T UK Pension Vault + 72-Hour Stamp
// ============================================================================
export const ShortMb22Act1Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCollapse = trig(wordTimings, "collapse", fps, 3.0, 0.22);
  const fTrap = trig(wordTimings, "seventy-two-hour", fps, 6.2, 0.22);

  const vaultIn = clamp01(shortPop(frame, 0, fps, 155));
  const crackIn = clamp01(shortPop(frame, fCollapse, fps, 165));
  const trapIn = clamp01(shortPop(frame, fTrap, fps, 175));

  return (
    <ShortMarginalStage
      badge="SEPTEMBER 2022"
      headline="How a Tax Cut Nearly Broke UK Pensions"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Giant Illustrated UK Pension Vault */}
        <g opacity={Math.max(0.28, vaultIn)} transform={`translate(0, ${interpolate(vaultIn, [0, 1], [24, 0]).toFixed(1)})`}>
          <rect x="96" y="42" width="750" height="624" rx="44" fill={C.forest} stroke={C.ink} strokeWidth="8" />
          <rect x="134" y="80" width="674" height="548" rx="28" fill="#14523E" stroke={C.brassLight} strokeWidth="4" />

          {/* Vault Dial Wheel */}
          <circle cx="471" cy="306" r="144" fill="#FFFDF9" stroke={C.ink} strokeWidth="7" />
          <circle cx="471" cy="306" r="102" fill="#E7F0EC" stroke={C.forest} strokeWidth="5" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={471 - Math.cos((deg * Math.PI) / 180) * 102}
              y1={306 - Math.sin((deg * Math.PI) / 180) * 102}
              x2={471 + Math.cos((deg * Math.PI) / 180) * 102}
              y2={306 + Math.sin((deg * Math.PI) / 180) * 102}
              stroke={C.forest}
              strokeWidth="8"
            />
          ))}
          <circle cx="471" cy="306" r="54" fill={C.forest} stroke={C.ink} strokeWidth="5" />
          <text x="471" y="324" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.brassLight}>
            £
          </text>

          {/* Jagged Crimson Fracture Bolt Cracking Vault Dial on "collapse" */}
          {crackIn > 0.05 && (
            <path
              d="M 548 82 L 496 202 L 542 236 L 444 378 L 482 414 L 454 456"
              fill="none"
              stroke={C.oxblood}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={crackIn}
            />
          )}

          <text x="471" y="528" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="76" fontWeight="900" fill="#FFFDF9">
            £1.5 Trillion
          </text>
          <text x="471" y="582" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            BRITAIN&apos;S SAFEST PENSION FUNDS
          </text>
        </g>

        {/* DRAMATIC SLAMMING 72-HOUR COLLAPSE STAMP */}
        <g
          opacity={trapIn}
          transform={`translate(471, 860) rotate(-3.5) scale(${interpolate(trapIn, [0, 1], [1.26, 1]).toFixed(3)}) translate(-471, -860)`}
        >
          <rect x="86" y="756" width="770" height="202" rx="28" fill={C.oxblood} stroke={C.ink} strokeWidth="7" />
          <rect x="106" y="776" width="730" height="162" rx="18" fill="none" stroke="rgba(255,253,249,0.5)" strokeWidth="4" strokeDasharray="12 8" />
          <text x="471" y="852" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill="#FFFDF9">
            72-HOUR TRAP
          </text>
          <text x="471" y="912" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            HOURS FROM COLLAPSE — HERE&apos;S WHY ↓
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortMb22Act2Leverage — Vertical LDI Collateral Stack (Borrowed Bet)
// ============================================================================
export const ShortMb22Act2Leverage: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBorrow = trig(wordTimings, "borrowed", fps, 2.5, 0.22);
  const fGilts = trig(wordTimings, "gilts", fps, 5.2, 0.22);
  const fFast = trig(wordTimings, "fast", fps, 9.5, 0.22);

  const baseIn = clamp01(shortPop(frame, Math.max(0, fGilts - 8), fps, 150));
  const stackIn = clamp01(shortPop(frame, fBorrow, fps, 145));
  const warnIn = clamp01(shortPop(frame, fFast, fps, 155));

  const wobble = warnIn > 0.2 ? Math.sin(frame * 0.55) * 2.4 * warnIn : 0;

  return (
    <ShortMarginalStage
      badge="THE BORROWED BET"
      headline="How LDI Leverage Worked"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Giant Top Leveraged Tower Balanced on Smaller Gilt Collateral Base */}
        <g transform={`translate(471, 560) rotate(${wobble.toFixed(2)}) translate(-471, -560)`}>
          {/* 3× Borrowed Leverage Upper Tower */}
          <g opacity={Math.max(0.24, stackIn)} transform={`translate(0, ${interpolate(stackIn, [0, 1], [-28, 0]).toFixed(1)})`}>
            <rect x="92" y="54" width="758" height="398" rx="34" fill={C.ink} stroke={C.brass} strokeWidth="6" />
            <text x="471" y="138" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill={C.brassLight} letterSpacing="0.1em">
              BORROWED LDI CONTRACTS
            </text>
            <text x="471" y="280" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="132" fontWeight="900" fill="#FFFDF9">
              3× BET
            </text>
            <rect x="206" y="338" width="530" height="66" rx="33" fill="rgba(217,119,6,0.28)" stroke={C.brass} strokeWidth="3" />
            <text x="471" y="382" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FEF3C7">
              LOCKED IN RETIREE PAYOUTS
            </text>
          </g>

          {/* Narrow Fulcrum Pin */}
          <polygon points="471,464 416,554 526,554" fill={C.brass} stroke={C.ink} strokeWidth="5" />
        </g>

        {/* Bottom Collateral Base: UK Gilts */}
        <g opacity={Math.max(0.28, baseIn)}>
          <rect x="172" y="556" width="598" height="254" rx="30" fill={C.forest} stroke={C.ink} strokeWidth="6" />
          <text x="471" y="636" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            SECURITY DEPOSIT (COLLATERAL)
          </text>
          <text x="471" y="726" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="74" fontWeight="900" fill="#FFFDF9">
            UK Gilts
          </text>
          <text x="471" y="778" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#86EFAC">
            GOVERNMENT BONDS · SAFE ON PAPER
          </text>
        </g>

        {/* Bottom Warning Strip */}
        <g opacity={Math.max(0.22, warnIn)} transform={`translate(0, ${interpolate(warnIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="72" y="878" width="798" height="118" rx="26" fill={warnIn > 0.2 ? C.oxblood : "#E7E1D4"} stroke={C.ink} strokeWidth="5" />
          <text x="471" y="950" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={warnIn > 0.2 ? "#FFFDF9" : C.muted}>
            ...Unless Bond Prices Fall Fast
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortMb22Act3Loop — Iconic Vertical 4-Node Pension Doom Loop
// ============================================================================
export const ShortMb22Act3Loop: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCut = trig(wordTimings, "forty-five", fps, 1.8, 0.22);
  const fThird = trig(wordTimings, "collateral", fps, 8.1, 0.22);
  const fBanks = trig(wordTimings, "banks", fps, 10.4, 0.22);
  const fForced = trig(wordTimings, "forced", fps, 12.8, 0.22);

  const p1 = clamp01(shortPop(frame, Math.max(0, fCut - 6), fps, 155));
  const p2 = clamp01(shortPop(frame, fThird, fps, 155));
  const p3 = clamp01(shortPop(frame, fBanks, fps, 155));
  const p4 = clamp01(shortPop(frame, fForced, fps, 165));

  const nodes = [
    { num: "01", title: "YIELDS > 5%", sub: "£45B UNFUNDED TAX CUTS", y: 68, p: p1, color: C.brass },
    { num: "02", title: "GILTS −33%", sub: "COLLATERAL PLUNGES", y: 318, p: p2, color: C.oxblood },
    { num: "03", title: "24HR CALLS", sub: "BANKS DEMAND CASH", y: 568, p: p3, color: C.oxblood },
    { num: "04", title: "FIRE-SALE", sub: "DUMP MORE GILTS → REPEAT!", y: 818, p: p4, color: C.ink },
  ];

  return (
    <ShortMarginalStage
      badge="THE PENSION DOOM LOOP"
      headline="4 Steps to Meltdown"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Giant Return Loop Arrow Sweeping Up Left Edge */}
        <g opacity={p4}>
          <path
            d="M 106 912 L 32 912 L 32 162 L 106 162"
            fill="none"
            stroke={C.oxblood}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M 80 132 L 114 162 L 80 192" fill="none" stroke={C.oxblood} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {nodes.map((n, idx) => (
          <g key={n.num}>
            <g
              opacity={Math.max(0.2, n.p)}
              transform={`translate(0, ${interpolate(n.p, [0, 1], [18, 0]).toFixed(1)})`}
            >
              <rect x="122" y={n.y} width="760" height="186" rx="28" fill={n.color === C.ink ? C.ink : "#FFFDF9"} stroke={n.color} strokeWidth="6" />
              <rect x="154" y={n.y + 42} width="96" height="100" rx="20" fill={n.color === C.ink ? C.oxblood : n.color} stroke={C.ink} strokeWidth="4" />
              <text x="202" y={n.y + 108} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill="#FFFDF9">
                {n.num}
              </text>
              <text x="284" y={n.y + 92} fontFamily={FONT_DISPLAY} fontSize="62" fontWeight="900" fill={n.color === C.ink ? "#FFFDF9" : n.color}>
                {n.title}
              </text>
              <text x="284" y={n.y + 144} fontFamily={FONT_MONO} fontSize="25" fontWeight="900" fill={n.color === C.ink ? C.brassLight : C.muted}>
                {n.sub}
              </text>
            </g>

            {idx < 3 && (
              <g opacity={Math.max(0.18, nodes[idx + 1].p)}>
                <line x1="502" y1={n.y + 194} x2="502" y2={n.y + 240} stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" />
                <path d={`M 480 ${n.y + 222} L 502 ${n.y + 246} L 524 ${n.y + 222}`} fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        ))}
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 4: ShortMb22Act4Rescue — Dark-Ink £65B BoE Rescue Wall + Profit + Follow
// ============================================================================
export const ShortMb22Act4Rescue: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRescue = trig(wordTimings, "sixty-five-billion-pound", fps, 2.2, 0.22);
  const fProfit = trig(wordTimings, "profit", fps, 8.2, 0.22);
  const fFollow = trig(wordTimings, "follow", fps, 10.2, 0.22);

  const rescueIn = clamp01(shortPop(frame, fRescue, fps, 155));
  const profitIn = clamp01(shortPop(frame, fProfit, fps, 155));
  const followIn = clamp01(shortPop(frame, fFollow, fps, 160));

  // Yield crash curve inside portrait card: x=70..872, y=140..510
  const clipW = interpolate(rescueIn, [0, 1], [380, 820]);

  return (
    <ShortMarginalStage
      badge="THE £65BN FIREBREAK"
      headline="Bank of England Steps In"
      dark
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="shortMb22RescueClip">
            <rect x="64" y="96" width={clipW} height="450" />
          </clipPath>
        </defs>

        {/* TOP GRAPH CARD: 5.08% -> 3.9% SNAP-DOWN */}
        <rect x="26" y="42" width="890" height="516" rx="32" fill="#1F2421" stroke={C.brass} strokeWidth="5" />
        <text x="68" y="102" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
          30-YEAR UK GILT YIELD (%)
        </text>

        {/* Gridlines */}
        <line x1="68" y1="472" x2="872" y2="472" stroke="rgba(255,253,249,0.2)" strokeWidth="3" />
        <line x1="68" y1="316" x2="872" y2="316" stroke="rgba(255,253,249,0.14)" strokeWidth="2.5" strokeDasharray="10 8" />
        <line x1="68" y1="168" x2="872" y2="168" stroke="rgba(255,253,249,0.14)" strokeWidth="2.5" strokeDasharray="10 8" />

        {/* Vertical Green £65B Rescue Wall */}
        <g opacity={rescueIn}>
          <line x1="476" y1="128" x2="476" y2="472" stroke="#4ADE80" strokeWidth="7" strokeDasharray="12 8" />
          <rect x="304" y="114" width="344" height="54" rx="27" fill={C.forest} stroke="#4ADE80" strokeWidth="3.5" />
          <text x="476" y="150" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
            £65B BoE RESCUE
          </text>
        </g>

        <g clipPath="url(#shortMb22RescueClip)">
          <path
            d="M 86 436 L 236 392 L 368 296 L 476 186 L 548 366 L 716 382 L 850 374"
            fill="none"
            stroke={C.brassLight}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <circle cx="476" cy="186" r="14" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="4" />
        <text x="438" y="218" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FCA5A5">
          5.08%
        </text>
        <g opacity={rescueIn}>
          <circle cx="850" cy="374" r="14" fill="#4ADE80" stroke={C.ink} strokeWidth="4" />
          <text x="844" y="338" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#86EFAC">
            3.9%
          </text>
        </g>

        {/* MIDDLE PROFIT TWIST PILL */}
        <g opacity={Math.max(0.24, profitIn)} transform={`translate(0, ${interpolate(profitIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="26" y="594" width="890" height="212" rx="30" fill={C.forest} stroke="#4ADE80" strokeWidth="5" />
          <text x="471" y="656" textAnchor="middle" fontFamily={FONT_MONO} fontSize="25" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            ONLY SPENT £19.3BN · LATER RESOLD FOR
          </text>
          <text x="471" y="756" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="86" fontWeight="900" fill="#FFFDF9">
            +£3.8B Profit
          </text>
        </g>

        {/* BOTTOM BRASS MARGINAL. FOLLOW STAMP */}
        <g opacity={Math.max(0.32, followIn)} transform={`translate(0, ${interpolate(followIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="26" y="852" width="890" height="192" rx="28" fill={followIn > 0.15 ? C.brass : "rgba(217,119,6,0.22)"} stroke={C.brass} strokeWidth="4.5" />
          <text x="68" y="918" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={followIn > 0.15 ? C.ink : "#FEF3C7"} letterSpacing="0.1em">
            FOLLOW FOR HIDDEN MONEY MATH
          </text>
          <text x="66" y="994" fontFamily={FONT_DISPLAY} fontSize="66" fontWeight="900" fill={followIn > 0.15 ? C.ink : "#FFFDF9"}>
            MARGINAL.
          </text>
          <rect x="646" y="908" width="236" height="78" rx="39" fill={C.ink} />
          <text x="764" y="957" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
            + FOLLOW
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};
