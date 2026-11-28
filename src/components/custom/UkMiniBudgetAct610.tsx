import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  WideMarginalStage,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";
import { Mb22BottomTakeaway } from "./UkMiniBudgetAct05";

function pop(frame: number, start: number, fps: number, stiffness = 145): number {
  if (frame < start) return 0;
  return spring({ frame: frame - start, fps, config: { damping: 15, stiffness } });
}

// ============================================================================
// ACT 6: Mb22Act6Boe — £65B BoE Firebreak Wall + Yield Snap-Down + £3.8B Profit
// ============================================================================
export const Mb22Act6Boe: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPeak = trig(wordTimings, "bust", fps, 7.1, 0.25);
  const fWall = trig(wordTimings, "sixty-five-billion-pound", fps, 25.2, 0.25);
  const fDrop = trig(wordTimings, "percentage", fps, 36.8, 0.25);
  const fSpent = trig(wordTimings, "nineteen-point-three", fps, 48.6, 0.25);
  const fProfit = trig(wordTimings, "three-point-eight-billion-pound", fps, 54.0, 0.25);

  const peakIn = clamp01(pop(frame, Math.max(0, fPeak - 8), fps, 90));
  const wallIn = clamp01(pop(frame, fWall, fps, 145));
  const dropIn = clamp01(pop(frame, fDrop, fps, 85));
  const spentIn = clamp01(pop(frame, fSpent, fps, 145));
  const profitIn = clamp01(pop(frame, fProfit, fps, 145));

  // Left Yield Rescue Curve: x=130..1010, baseY=590 for 3.0%..5.5% -> 185px/%
  const yG = (v: number) => 590 - (v - 3.0) * 185;
  const clipW =
    dropIn > 0.02
      ? interpolate(dropIn, [0, 1], [460, 895])
      : interpolate(peakIn, [0, 1], [80, 460]);

  const pts: Array<[number, number]> = [
    [140, 3.55],
    [250, 3.77],
    [370, 4.18],
    [480, 4.65],
    [575, 5.08], // Wed 28 Sept 10:59 AM
    [625, 4.02], // Wed 28 Sept afternoon snap-down!
    [760, 3.92],
    [900, 4.15],
    [995, 3.88],
  ];
  const curveD = pts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yG(v).toFixed(1)}`).join(" ");

  return (
    <WideMarginalStage
      chapter="06 · THE £65BN FIREBREAK"
      headline="The Bank of England's Emergency Rescue — And Profit"
      yearPill="28 SEPT – 14 OCT"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="mb22Act6Clip">
            <rect x="130" y="70" width={clipW} height="540" />
          </clipPath>
        </defs>

        {/* LEFT: 30-YEAR GILT YIELD SNAP-DOWN CHART */}
        <text x="140" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          30-YEAR UK GILT YIELD (%) · BEFORE &amp; AFTER BoE RESCUE
        </text>

        {[3.0, 3.5, 4.0, 4.5, 5.0].map((v) => {
          const y = yG(v);
          return (
            <g key={v}>
              <line x1="140" y1={y} x2="1010" y2={y} stroke={v === 3.0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 3.0 ? 4.5 : 2} strokeDasharray={v === 3.0 ? undefined : "10 8"} />
              <text x="122" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted}>
                {v.toFixed(1)}%
              </text>
            </g>
          );
        })}

        {/* Vertical Green 11:00 AM £65BN FIREBREAK WALL */}
        <g opacity={wallIn}>
          <line x1="575" y1="108" x2="575" y2="590" stroke={C.forest} strokeWidth="6" strokeDasharray="12 8" />
          <rect x="392" y="74" width="366" height="54" rx="27" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x="575" y="109" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
            28 SEPT · £65B BoE BACKSTOP
          </text>
        </g>

        <g clipPath="url(#mb22Act6Clip)">
          <path d={curveD} fill="none" stroke={C.oxblood} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g opacity={peakIn}>
          <circle cx="575" cy={yG(5.08)} r="12" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="556" y={yG(5.08) - 18} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.oxblood}>
            5.08%
          </text>
        </g>

        <g opacity={dropIn}>
          <circle cx="625" cy={yG(4.02)} r="11" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <rect x="654" y={yG(4.48) - 24} width="268" height="60" rx="14" fill="#E7F0EC" stroke={C.forest} strokeWidth="3.5" />
          <text x="788" y={yG(4.48) + 15} textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill={C.forest}>
            −100 BPS IN HOURS
          </text>
        </g>

        <text x="160" y="630" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>22 SEPT</text>
        <text x="575" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>28 SEPT 11 AM</text>
        <text x="985" y="630" textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>14 OCT CUTOFF</text>

        {/* Divider */}
        <line x1="1062" y1="54" x2="1062" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: PLEDGED £65B vs SPENT £19.3B + £3.8B TAXPAYER PROFIT */}
        <text x="1386" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          CREDIBILITY DID THE HEAVY LIFTING
        </text>

        {/* Bar 1: £65B Pledged */}
        <g opacity={Math.max(0.25, wallIn)}>
          <text x="1116" y="124" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            MAXIMUM BACKSTOP PLEDGED
          </text>
          <rect x="1116" y="142" width={540 * Math.max(0.2, wallIn)} height="86" rx="16" fill={C.slate} stroke={C.ink} strokeWidth="4" />
          <text x="1146" y="198" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            £65.0 Billion
          </text>
        </g>

        {/* Bar 2: £19.3B Actually Spent */}
        <g opacity={Math.max(0.2, spentIn)}>
          <text x="1116" y="284" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            ACTUALLY NEEDED TO BUY (30%)
          </text>
          <rect x="1116" y="302" width={166 * Math.max(0.2, spentIn)} height="86" rx="16" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="1306" y="360" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.forest}>
            £19.3 Billion
          </text>
        </g>

        {/* Bottom Brass Profit Card */}
        <g opacity={Math.max(0.2, profitIn)} transform={`translate(0, ${interpolate(profitIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="1116" y="438" width="540" height="184" rx="26" fill={C.ink} stroke={C.brass} strokeWidth="5" />
          <text x="1386" y="492" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            RESOLD FOR £23.1BN BY JAN 2023
          </text>
          <text x="1386" y="566" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="68" fontWeight="900" fill="#FFFDF9">
            +£3.8B Profit
          </text>
          <text x="1386" y="602" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#86EFAC">
            TRANSFERRED BACK TO HM TREASURY
          </text>
        </g>

        <Mb22BottomTakeaway
          text="A £65bn central-bank backstop broke the panic in hours — using under a third of the cash and making £3.8bn."
          tone={C.forest}
          progress={profitIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 7: Mb22Act7Mortgages — 2-Yr Fixed Curve (4.74%->6.65%) + £250k Payment Bars
// ============================================================================
export const Mb22Act7Mortgages: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSwap = trig(wordTimings, "swap", fps, 14.0, 0.25);
  const fYank = trig(wordTimings, "yanked", fps, 27.0, 0.25);
  const fPeak = trig(wordTimings, "six-point-six-five", fps, 36.0, 0.25);
  const fSix = trig(wordTimings, "six hundred", fps, 49.0, 0.25);

  const swapIn = clamp01(pop(frame, Math.max(0, fSwap - 10), fps, 120));
  const yankIn = clamp01(pop(frame, fYank, fps, 145));
  const peakIn = clamp01(pop(frame, fPeak, fps, 120));
  const sixIn = clamp01(pop(frame, fSix, fps, 145));

  // Left Mortgage Rate Curve: x=130..840, y: 0%..7% -> 68px/% -> baseY=590
  const yR = (v: number) => 590 - v * 68;
  const rPts: Array<[number, number]> = [
    [140, 2.5],
    [290, 2.8],
    [430, 3.7],
    [560, 4.74],
    [660, 5.95],
    [790, 6.65],
  ];
  const rPath = rPts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yR(v).toFixed(1)}`).join(" ");
  const clipW =
    peakIn > 0.02
      ? interpolate(peakIn, [0, 1], [440, 690])
      : interpolate(swapIn, [0, 1], [100, 440]);

  // Right Monthly Payment Bars (£250k / 25yr): baseY=590, £1,800 = 420px -> 0.233px/£
  const bY = 590;
  const h1 = 1122 * 0.233 * Math.max(0.3, swapIn);
  const h2 = 1424 * 0.233 * Math.max(0.25, yankIn);
  const h3 = 1712 * 0.233 * Math.max(0.15, peakIn);

  return (
    <WideMarginalStage
      chapter="07 · THE MORTGAGE BOMB"
      headline="How City Swap Rates Hit British Kitchen Tables"
      yearPill="UK 2-YEAR FIXES"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="mb22Act7Clip">
            <rect x="130" y="90" width={clipW} height="520" />
          </clipPath>
        </defs>

        {/* LEFT: AVERAGE 2-YEAR FIXED RATE JUMP */}
        <text x="140" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          UK AVERAGE 2-YEAR FIXED MORTGAGE RATE (%)
        </text>

        {[0, 2, 4, 6].map((v) => {
          const y = yR(v);
          return (
            <g key={v}>
              <line x1="140" y1={y} x2="840" y2={y} stroke={v === 0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 0 ? 4.5 : 2} strokeDasharray={v === 0 ? undefined : "10 8"} />
              <text x="122" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted}>
                {v}%
              </text>
            </g>
          );
        })}

        <g clipPath="url(#mb22Act7Clip)">
          <path d={rPath} fill="none" stroke={C.oxblood} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* 23 Sept Marker */}
        <g opacity={yankIn}>
          <line x1="560" y1="120" x2="560" y2="590" stroke={C.brass} strokeWidth="4.5" strokeDasharray="10 8" />
          <line x1="518" y1="120" x2="560" y2="120" stroke={C.brass} strokeWidth="4.5" />
          <rect x="150" y="96" width="368" height="48" rx="24" fill={C.brass} stroke={C.ink} strokeWidth="3" />
          <text x="334" y="128" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
            935 DEALS PULLED OVERNIGHT
          </text>
          <circle cx="560" cy={yR(4.74)} r="10" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="540" y={yR(4.74) - 14} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.brass}>
            4.74%
          </text>
        </g>

        {/* 6.65% Peak */}
        <g opacity={peakIn}>
          <circle cx="790" cy={yR(6.65)} r="12" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="790" y={yR(6.65) - 22} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.oxblood}>
            6.65%
          </text>
        </g>

        <text x="150" y="630" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>2021 FIX</text>
        <text x="560" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brass}>23 SEPT</text>
        <text x="790" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>20 OCT</text>

        {/* Divider */}
        <line x1="896" y1="54" x2="896" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: £250,000 MONTHLY REPAYMENT JUMP BARS */}
        <text x="1310" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          MONTHLY BILL ON A £250,000 MORTGAGE (25 YRS)
        </text>

        <line x1="956" y1={bY} x2="1654" y2={bY} stroke={C.ink} strokeWidth="5" />

        {/* Bar 1: Old 2.5% Fix (£1,122) */}
        <g opacity={Math.max(0.3, swapIn)}>
          <rect x="996" y={bY - h1} width="166" height={h1} rx="16" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="1079" y={bY - h1 - 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.forest}>
            £1,122
          </text>
          <text x="1079" y={bY + 38} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            2.5% OLD FIX
          </text>
        </g>

        {/* Bar 2: Pre-Budget 4.74% (£1,424) */}
        <g opacity={Math.max(0.24, yankIn)}>
          <rect x="1224" y={bY - h2} width="166" height={h2} rx="16" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <text x="1307" y={bY - h2 - 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.brass}>
            £1,424
          </text>
          <text x="1307" y={bY + 38} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brass}>
            4.74% SEPT
          </text>
        </g>

        {/* Bar 3: Peak 6.65% (£1,712) */}
        <g opacity={Math.max(0.18, peakIn)}>
          <rect x="1452" y={bY - h3} width="166" height={h3} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          <text x="1535" y={bY - h3 - 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.oxblood}>
            £1,712
          </text>
          <text x="1535" y={bY + 38} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            6.65% PEAK
          </text>
        </g>

        {/* Sweeping +£590/MO Squeeze Bracket */}
        <g opacity={sixIn}>
          <path d="M 1079 258 L 1079 114 L 1535 114 L 1535 142" fill="none" stroke={C.oxblood} strokeWidth="4.5" strokeDasharray="8 6" />
          <rect x="1156" y="88" width="302" height="52" rx="26" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="1307" y="122" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill="#FFFDF9">
            +£590/MO SQUEEZE
          </text>
        </g>

        <Mb22BottomTakeaway
          text="Because UK mortgages re-fix every 2–5 years off swap rates, a gilt shock lands straight on household bills."
          tone={C.oxblood}
          progress={sixIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: Mb22Act8UTurn — 28-Day Domino Collapse Timeline + 60p Lettuce Trophy
// ============================================================================
export const Mb22Act8UTurn: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fOct3 = trig(wordTimings, "third", fps, 10.0, 0.25);
  const fSack = trig(wordTimings, "sacked", fps, 22.0, 0.25);
  const fLettuce = trig(wordTimings, "lettuce", fps, 31.0, 0.25);
  const fHunt = trig(wordTimings, "Hunt", fps, 40.0, 0.25);
  const fResign = trig(wordTimings, "forty-nine", fps, 49.0, 0.25);

  const steps = [
    { date: "23 SEPT", title: "£45bn Mini-Budget Unveiled", badge: "DAY 1", p: 1, color: C.ink },
    { date: "3 OCT", title: "45p Top Tax Rate Cut Scrapped", badge: "U-TURN #1", p: clamp01(pop(frame, fOct3, fps, 150)), color: C.brass },
    { date: "14 OCT", title: "Kwarteng Sacked · Corp Tax Reversed", badge: "38 DAYS", p: clamp01(pop(frame, fSack, fps, 150)), color: C.oxblood },
    { date: "17 OCT", title: "Jeremy Hunt Tears Up £32bn/Yr", badge: "SCRAPPED", p: clamp01(pop(frame, fHunt, fps, 150)), color: C.oxblood },
    { date: "20 OCT", title: "Liz Truss Resigns Outside No. 10", badge: "49 DAYS", p: clamp01(pop(frame, fResign, fps, 155)), color: C.oxblood },
  ];

  const lettuceIn = clamp01(pop(frame, fLettuce, fps, 145));
  const resignIn = clamp01(pop(frame, fResign, fps, 145));

  return (
    <WideMarginalStage
      chapter="08 · 49 DAYS & A LETTUCE"
      headline="25 Minutes to Announce — 24 Days to Burn It Down"
      yearPill="SHORTEST PM IN HISTORY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: 5-STEP DOMINO COLLAPSE TIMELINE */}
        <text x="110" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          AUTUMN 2022 · THE HISTORIC U-TURN TIMELINE
        </text>
        <line x1="176" y1="112" x2="176" y2="594" stroke={C.ink} strokeWidth="5" />

        {steps.map((s, idx) => {
          const y = 96 + idx * 108;
          return (
            <g
              key={s.date}
              opacity={Math.max(0.22, s.p)}
              transform={`translate(${interpolate(s.p, [0, 1], [-18, 0]).toFixed(1)}, 0)`}
            >
              <circle cx="176" cy={y + 40} r="16" fill={s.color} stroke={C.ink} strokeWidth="4" />
              <rect x="216" y={y} width="844" height="82" rx="18" fill="#FFFDF9" stroke={s.color} strokeWidth="4" />
              <rect x="232" y={y + 18} width="124" height="46" rx="12" fill={s.color} />
              <text x="294" y={y + 49} textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                {s.date}
              </text>
              <text x="380" y={y + 51} fontFamily={FONT_DISPLAY} fontSize="31" fontWeight="900" fill={C.ink}>
                {s.title}
              </text>
              <rect x="912" y={y + 18} width="132" height="46" rx="12" fill={s.color === C.oxblood ? "#FBEAEA" : "#FEF3C7"} />
              <text x="978" y={y + 48} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={s.color}>
                {s.badge}
              </text>
            </g>
          );
        })}

        {/* Divider */}
        <line x1="1116" y1="54" x2="1116" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: 60p ICEBERG LETTUCE vs 49-DAY PREMIERSHIP */}
        <text x="1408" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
          DAILY STAR LIVESTREAM · 14 OCT
        </text>

        <g opacity={Math.max(0.24, lettuceIn)} transform={`translate(0, ${interpolate(lettuceIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="1166" y="96" width="484" height="532" rx="28" fill={resignIn > 0.3 ? C.ink : "#FFFDF9"} stroke={C.forest} strokeWidth="5.5" />

          {/* Clean Editorial Vector Iceberg Lettuce Illustration */}
          <g transform="translate(1408, 256)">
            <circle cx="0" cy="0" r="102" fill="#2E7D32" stroke={C.ink} strokeWidth="5" />
            <circle cx="-38" cy="-24" r="56" fill="#4CAF50" stroke={C.ink} strokeWidth="4" />
            <circle cx="40" cy="-18" r="52" fill="#66BB6A" stroke={C.ink} strokeWidth="4" />
            <circle cx="0" cy="26" r="58" fill="#81C784" stroke={C.ink} strokeWidth="4" />
            <path d="M -38 8 Q 0 -30 42 12" fill="none" stroke="#E8F5E9" strokeWidth="6" strokeLinecap="round" />
            <path d="M -24 38 Q 6 12 34 38" fill="none" stroke="#E8F5E9" strokeWidth="5" strokeLinecap="round" />
            {/* Tiny Golden Crown on Victory */}
            {resignIn > 0.25 && (
              <polygon
                points="-46,-98 -34,-138 -8,-112 0,-146 8,-112 34,-138 46,-98"
                fill={C.brassLight}
                stroke={C.ink}
                strokeWidth="4"
                strokeLinejoin="round"
              />
            )}
          </g>

          <text x="1408" y="422" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill={resignIn > 0.3 ? "#FFFDF9" : C.ink}>
            60p Lettuce
          </text>
          <text x="1408" y="468" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={resignIn > 0.3 ? C.brassLight : C.forest}>
            OUTLASTED A PRIME MINISTER
          </text>

          <rect x="1220" y="508" width="376" height="84" rx="18" fill={resignIn > 0.3 ? C.oxblood : "#E7F0EC"} stroke={C.ink} strokeWidth="3.5" />
          <text x="1408" y="548" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={resignIn > 0.3 ? "#FFFDF9" : C.forest}>
            49 DAYS TOTAL
          </text>
          <text x="1408" y="578" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={resignIn > 0.3 ? "#FEF3C7" : C.muted}>
            SHORTEST IN BRITISH HISTORY
          </text>
        </g>

        <Mb22BottomTakeaway
          text="When the Bank of England's rescue ended on 14 October, the mini-budget — and the government — collapsed."
          tone={C.ink}
          progress={resignIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 9: Mb22Act9MoronPremium — £30B Hangover Breakdown + Credibility Wedge
// ============================================================================
export const Mb22Act9MoronPremium: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fMoron = trig(wordTimings, "moron", fps, 11.6, 0.25);
  const fThirty = trig(wordTimings, "thirty", fps, 28.8, 0.25);
  const fTen = trig(wordTimings, "plus ten", fps, 36.0, 0.25);
  const fStrait = trig(wordTimings, "straitjacket", fps, 50.4, 0.25);

  const moronIn = clamp01(pop(frame, Math.max(0, fMoron - 8), fps, 130));
  const thirtyIn = clamp01(pop(frame, fThirty, fps, 130));
  const tenIn = clamp01(pop(frame, fTen, fps, 140));
  const straitIn = clamp01(pop(frame, fStrait, fps, 145));

  // Left Dual-Line Spread Chart: UK 10Y Gilt vs Germany/US Peer Baseline (x=130..880, baseY=590 for 1%..5% -> 110px/%)
  const yS = (v: number) => 590 - (v - 1.0) * 110;
  const peerPts: Array<[number, number]> = [
    [140, 2.2],
    [290, 2.6],
    [440, 3.1],
    [590, 3.4],
    [730, 3.3],
    [870, 3.2],
  ];
  const ukPts: Array<[number, number]> = [
    [140, 2.3],
    [290, 2.8],
    [440, 3.5],
    [540, 4.55],
    [660, 4.15],
    [770, 3.85],
    [870, 3.75],
  ];
  const toP = (pts: Array<[number, number]>) => pts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yS(v).toFixed(1)}`).join(" ");
  const clipW = interpolate(moronIn, [0, 1], [120, 760]);

  // Right £30B Stacked Hangover Tower (baseY=590, £20B = 280px, +£10B = 140px)
  const bY = 590;
  const h20 = 280;
  const h10 = 140;

  return (
    <WideMarginalStage
      chapter="09 · THE CREDIBILITY TAX"
      headline="The £30 Billion Hangover — And the 'Moron Risk Premium'"
      yearPill="LASTING COST"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="mb22Act9Clip">
            <rect x="130" y="90" width={clipW} height="520" />
          </clipPath>
        </defs>

        {/* LEFT: UK vs PEER BORROWING COST ("MORON RISK PREMIUM" WEDGE) */}
        <text x="140" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          UK BORROWING RATE vs GLOBAL PEERS (%)
        </text>

        {[1, 2, 3, 4, 5].map((v) => {
          const y = yS(v);
          return (
            <g key={v}>
              <line x1="140" y1={y} x2="880" y2={y} stroke={v === 1 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 1 ? 4.5 : 2} strokeDasharray={v === 1 ? undefined : "10 8"} />
              <text x="122" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted}>
                {v}%
              </text>
            </g>
          );
        })}

        {/* Shaded Risk Premium Wedge */}
        <g clipPath="url(#mb22Act9Clip)">
          <polygon
            points={`440,${yS(3.5)} 540,${yS(4.55)} 660,${yS(4.15)} 870,${yS(3.75)} 870,${yS(3.2)} 730,${yS(3.3)} 590,${yS(3.4)} 440,${yS(3.1)}`}
            fill="#FBEAEA"
            opacity="0.9"
          />
          <path d={toP(peerPts)} fill="none" stroke={C.forest} strokeWidth="7.5" strokeDasharray="12 8" strokeLinecap="round" />
          <path d={toP(ukPts)} fill="none" stroke={C.oxblood} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g opacity={moronIn}>
          <rect x="444" y="102" width="406" height="62" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="647" y="142" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
            &ldquo;MORON RISK PREMIUM&rdquo;
          </text>
          <line x1="600" y1="164" x2="555" y2={yS(4.45)} stroke={C.oxblood} strokeWidth="4" strokeDasharray="6 6" />
        </g>

        {/* Legend */}
        <text x="868" y={yS(3.75) - 14} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
          UK GILTS
        </text>
        <text x="868" y={yS(3.2) + 28} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
          PEER BENCHMARK
        </text>

        <text x="160" y="630" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>AUG 2022</text>
        <text x="540" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>OCT 2022</text>
        <text x="860" y="630" textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>AFTERWARDS</text>

        {/* Divider */}
        <line x1="934" y1="54" x2="934" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: £30 BILLION LASTING BILL TOWER (RESOLUTION FOUNDATION) */}
        <text x="1310" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          LASTING FISCAL HANGOVER (RESOLUTION FOUNDATION)
        </text>

        <line x1="984" y1={bY} x2="1654" y2={bY} stroke={C.ink} strokeWidth="5" />

        {/* Bottom £20B Block: Kept NI & Stamp Duty Cuts (fixed non-overlapping position) */}
        <g
          opacity={Math.max(0.22, thirtyIn)}
          transform={`translate(0, ${interpolate(thirtyIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="1020" y={bY - h20} width="248" height={h20} rx="16" fill={C.brass} stroke={C.ink} strokeWidth="4.5" />
          <text x="1144" y={bY - h20 / 2 + 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="60" fontWeight="900" fill="#FFFDF9">
            £20B
          </text>
          <text x="1302" y={bY - h20 / 2 - 4} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            Kept Tax Cuts
          </text>
          <text x="1302" y={bY - h20 / 2 + 30} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            NI &amp; STAMP DUTY REMAINED
          </text>
        </g>

        {/* Top £10B Block: Higher Debt Interest & Credibility Premium (fixed non-overlapping position) */}
        <g
          opacity={Math.max(0.18, tenIn)}
          transform={`translate(0, ${interpolate(tenIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="1020" y={bY - h20 - h10} width="248" height={h10} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          <text x="1144" y={bY - h20 - h10 / 2 + 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            +£10B
          </text>
          <text x="1302" y={bY - h20 - h10 / 2 - 4} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.oxblood}>
            Credibility Tax
          </text>
          <text x="1302" y={bY - h20 - h10 / 2 + 30} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            EXTRA BORROWING INTEREST
          </text>
        </g>

        <text x="1144" y="138" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="60" fontWeight="900" fill={C.ink} opacity={tenIn}>
          = £30B
        </text>

        <Mb22BottomTakeaway
          text="Every future chancellor inherited one iron rule: never unveil major borrowing without an OBR stamp."
          tone={C.ink}
          progress={straitIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 10: Mb22Act10Payoff — Full-Circle Mortgage Echo + Unifying Lens Finale
// ============================================================================
export const Mb22Act10Payoff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEcho = trig(wordTimings, "seventeen", fps, 7.5, 0.25);
  const fLaw = trig(wordTimings, "legislate", fps, 28.7, 0.25);
  const fEnd = trig(wordTimings, "moment lenders", fps, 50.8, 0.25);

  const echoIn = clamp01(pop(frame, Math.max(0, fEcho - 10), fps, 140));
  const lawIn = clamp01(pop(frame, fLaw, fps, 135));
  const endIn = clamp01(pop(frame, fEnd, fps, 140));

  return (
    <WideMarginalStage
      chapter="10 · WHO REALLY RULES"
      headline="What the 2022 Mini-Budget Actually Proved"
      yearPill="THE REAL RULE"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: FULL-CIRCLE MORTGAGE RECEIPT CALLBACK */}
        <g opacity={Math.max(0.28, echoIn)} transform={`translate(0, ${interpolate(echoIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <text x="410" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
            THE KITCHEN-TABLE VERDICT
          </text>

          <rect x="110" y="92" width="600" height="516" rx="28" fill="#FFFDF9" stroke={C.ink} strokeWidth="5.5" />
          <text x="410" y="154" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.forest}>
            £250,000 BRITISH MORTGAGE
          </text>

          <rect x="160" y="182" width="500" height="96" rx="18" fill="#E7F0EC" stroke={C.forest} strokeWidth="3.5" />
          <text x="196" y="242" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
            23 SEPT
          </text>
          <text x="624" y="248" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill={C.forest}>
            £1,424/mo
          </text>

          {/* Down Arrow */}
          <path d="M 410 294 L 410 342" stroke={C.brass} strokeWidth="8" strokeLinecap="round" />
          <path d="M 388 324 L 410 348 L 432 324" fill="none" stroke={C.brass} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="160" y="366" width="500" height="106" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="196" y="430" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FEF3C7">
            20 OCT
          </text>
          <text x="624" y="438" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="58" fontWeight="900" fill="#FFFDF9">
            £1,712/mo
          </text>

          <text x="410" y="534" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.oxblood}>
            +£3,452 / Year Shock
          </text>
          <text x="410" y="572" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
            49 DAYS · £30B HANGOVER · £65B RESCUE
          </text>
        </g>

        {/* RIGHT: DARK-INK UNIFYING LENS FINALE CARD */}
        <g opacity={Math.max(0.24, lawIn)} transform={`translate(0, ${interpolate(lawIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="780" y="92" width="874" height="516" rx="30" fill={C.ink} stroke={C.brass} strokeWidth="5.5" />

          {/* Contrast Pills */}
          <rect x="830" y="142" width="366" height="56" rx="28" fill="rgba(255,253,249,0.12)" stroke="rgba(255,253,249,0.28)" strokeWidth="2.5" />
          <text x="1013" y="178" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="rgba(255,253,249,0.82)">
            PARLIAMENT SETS TAX RATES
          </text>
          <rect x="1226" y="142" width="378" height="56" rx="28" fill={C.brass} />
          <text x="1415" y="178" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
            BOND MARKETS PRICE TRUST
          </text>

          {/* Giant Memorable Unifying Principle */}
          <text x="1217" y="316" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            You can legislate a tax cut.
          </text>
          <text x="1217" y="400" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="52" fontWeight="900" fill={C.brassLight}>
            You cannot legislate cheap debt.
          </text>

          <line x1="930" y1="474" x2="1504" y2="474" stroke="rgba(255,253,249,0.22)" strokeWidth="3" />
          <text x="1217" y="544" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill="#FEF3C7" letterSpacing="0.14em">
            MARGINAL. · MACROECONOMICS
          </text>
        </g>

        <Mb22BottomTakeaway
          text="The moment lenders doubt your arithmetic, the bill lands on kitchen tables before Westminster finishes clapping."
          tone={C.forest}
          progress={endIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
