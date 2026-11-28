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
import { S911BottomTakeaway } from "./ImpactOf911Act04";

function pop(frame: number, start: number, fps: number, stiffness = 145): number {
  if (frame < start) return 0;
  return spring({ frame: frame - start, fps, config: { damping: 16, stiffness } });
}

// ============================================================================
// ACT 5: S911Act5Surplus — US Budget Balance Flip (+$236B -> -$158B+) & WWII vs Credit Card
// ============================================================================
export const S911Act5Surplus: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSurplus = trig(wordTimings, "two-hundred-and-thirty-six-billion-dollar", fps, 3.1, 0.25);
  const fLast = trig(wordTimings, "last surplus", fps, 18.8, 0.25);
  const fSlam = trig(wordTimings, "slammed", fps, 28.8, 0.25);
  const fWw2 = trig(wordTimings, "World War", fps, 32.7, 0.25);
  const fBorrow = trig(wordTimings, "borrowed", fps, 44.7, 0.25);
  const fDeficit = trig(wordTimings, "one-hundred-and-fifty-eight-billion-dollar", fps, 49.6, 0.25);

  const surIn = clamp01(pop(frame, Math.max(0, fSurplus - 8), fps, 130));
  const lastIn = clamp01(pop(frame, fLast, fps, 145));
  const slamIn = clamp01(pop(frame, fSlam, fps, 130));
  const ww2In = clamp01(pop(frame, fWw2, fps, 140));
  const borrowIn = clamp01(pop(frame, fBorrow, fps, 140));
  const defIn = clamp01(pop(frame, fDeficit, fps, 145));

  // Diverging bar chart: zeroY = 304, scale = 0.62px per $1B
  // Max surplus +236B -> 146px up (y=158). Max deficit -413B -> 256px down (y=560).
  const zeroY = 304;
  const pxPerB = 0.62;
  const years = [
    { yr: "'98", val: 69 },
    { yr: "'99", val: 126 },
    { yr: "2000", val: 236, hero: "surplus" as const },
    { yr: "'01", val: 128, hero: "last" as const },
    { yr: "'02", val: -158, hero: "flip" as const },
    { yr: "'03", val: -378 },
    { yr: "'04", val: -413 },
    { yr: "'05", val: -318 },
  ];

  return (
    <WideMarginalStage
      chapter="05 · SURPLUS TO CREDIT CARD"
      headline="How America Flipped From a $236B Surplus to Permanent Debt"
      yearPill="FY 1998 – 2005"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: US FEDERAL BUDGET SURPLUS / DEFICIT BAR CHART */}
        <text x="140" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          US FEDERAL BUDGET BALANCE ($ BILLIONS · CBO)
        </text>

        {[300, 200, 100, 0, -100, -200, -300, -400].map((v) => {
          const y = zeroY - v * pxPerB;
          const isZero = v === 0;
          return (
            <g key={v}>
              <line
                x1="140"
                y1={y}
                x2="1050"
                y2={y}
                stroke={isZero ? C.ink : "rgba(20,20,20,0.12)"}
                strokeWidth={isZero ? 4.5 : 2}
                strokeDasharray={isZero ? undefined : "8 8"}
              />
              {v % 200 === 0 && (
                <text x="122" y={y + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={isZero ? C.ink : v > 0 ? C.forest : C.oxblood}>
                  {v > 0 ? `+$${v}B` : v === 0 ? "$0" : `−$${Math.abs(v)}B`}
                </text>
              )}
            </g>
          );
        })}

        {/* Bars */}
        {years.map((d, i) => {
          const isPos = d.val > 0;
          const p = isPos ? surIn : slamIn;
          const h = Math.abs(d.val) * pxPerB;
          const x = 164 + i * 110;
          const y = isPos ? zeroY - h : zeroY;
          const fill = isPos ? (d.hero === "surplus" ? C.forest : "#2D6A4F") : d.hero === "flip" ? C.oxblood : "#991B1B";

          return (
            <g
              key={d.yr}
              opacity={Math.max(isPos ? 0.3 : 0.16, p)}
              transform={`translate(0, ${interpolate(p, [0, 1], [isPos ? 12 : -12, 0]).toFixed(1)})`}
            >
              <rect x={x} y={y} width="78" height={h} rx="10" fill={fill} stroke={C.ink} strokeWidth="3.5" />
              <text
                x={x + 39}
                y={isPos ? y - 14 : y + h + 28}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize={d.hero ? "21" : "18"}
                fontWeight="900"
                fill={isPos ? C.forest : C.oxblood}
              >
                {isPos ? `+$${d.val}B` : `−$${Math.abs(d.val)}B`}
              </text>
              <text
                x={x + 39}
                y={isPos ? zeroY + 28 : zeroY - 12}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="18"
                fontWeight="900"
                fill={C.ink}
              >
                {d.yr}
              </text>
            </g>
          );
        })}

        {/* FY 2001 "LAST SURPLUS EVER" Badge placed cleanly top right of positive half */}
        <g opacity={lastIn}>
          <rect x="610" y="96" width="440" height="62" rx="16" fill="#E7F0EC" stroke={C.forest} strokeWidth="3.5" />
          <text x="830" y="135" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            FY 2001: AMERICA&apos;S LAST SURPLUS
          </text>
          <line x1="610" y1="142" x2="574" y2="236" stroke={C.forest} strokeWidth="3.5" strokeDasharray="6 5" />
        </g>

        {/* FY 2002 Flip Callout placed cleanly lower-left open area below positive bars */}
        <g opacity={defIn}>
          <rect x="150" y="458" width="432" height="92" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="366" y="496" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FECACA">
            2002 FISCAL REVERSAL
          </text>
          <text x="366" y="534" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="31" fontWeight="900" fill="#FFFDF9">
            +$236B → −$158B Deficit
          </text>
        </g>

        {/* CENTER DIVIDER */}
        <line x1="1088" y1="52" x2="1088" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: HOW AMERICA PAID FOR WAR (WWII vs POST-9/11) */}
        <text x="1396" y="52" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          HOW WARS WERE FINANCED
        </text>

        {/* Card 1: World War II */}
        <g
          opacity={Math.max(0.24, ww2In)}
          transform={`translate(0, ${interpolate(ww2In, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="1126" y="84" width="554" height="232" rx="24" fill="#FFFDF9" stroke={C.forest} strokeWidth="4.5" />
          <rect x="1126" y="84" width="554" height="60" rx="24" fill={C.forest} />
          <rect x="1126" y="122" width="554" height="22" fill={C.forest} />
          <text x="1403" y="124" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            WORLD WAR II (1941–1945)
          </text>
          <text x="1403" y="210" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
            War Taxes &amp; Bonds
          </text>
          <rect x="1166" y="242" width="474" height="48" rx="14" fill="#E7F0EC" />
          <text x="1403" y="274" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            PAID UPFRONT BY THE PUBLIC
          </text>
        </g>

        {/* VS Badge */}
        <g opacity={borrowIn}>
          <circle cx="1403" cy="350" r="28" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="1403" y="359" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
            VS
          </text>
        </g>

        {/* Card 2: Post-9/11 Wars */}
        <g
          opacity={Math.max(0.2, borrowIn)}
          transform={`translate(0, ${interpolate(borrowIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="1126" y="384" width="554" height="256" rx="24" fill={C.ink} stroke={C.oxblood} strokeWidth="5" />
          <rect x="1126" y="384" width="554" height="60" rx="24" fill={C.oxblood} />
          <rect x="1126" y="422" width="554" height="22" fill={C.oxblood} />
          <text x="1403" y="424" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9" letterSpacing="0.08em">
            POST-9/11 WARS (2001–2021)
          </text>
          <text x="1403" y="514" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="46" fontWeight="900" fill="#FFFDF9">
            100% Borrowed
          </text>
          <rect x="1166" y="554" width="474" height="54" rx="14" fill="rgba(185,28,28,0.34)" stroke={C.oxblood} strokeWidth="2.5" />
          <text x="1403" y="588" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FECACA">
            TAX CUTS + TWO DECADES ON CREDIT
          </text>
        </g>

        <S911BottomTakeaway
          text="FY 2001 was America's last budget surplus — post-9/11 wars opened an unbroken era of compounding debt."
          tone={C.oxblood}
          progress={defIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 6: S911Act6Wars — $500k Plot -> $8T Costs of War + 940k Deaths & 38M Displaced
// ============================================================================
export const S911Act6Wars: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPlot = trig(wordTimings, "half a million", fps, 3.6, 0.25);
  const fSeventy = trig(wordTimings, "seventy-eight", fps, 21.9, 0.25);
  const fFiveEight = trig(wordTimings, "five-point-eight", fps, 32.5, 0.25);
  const fInterest = trig(wordTimings, "debt interest", fps, 41.1, 0.25);
  const fVets = trig(wordTimings, "two-point-two", fps, 43.2, 0.25);
  const fHuman = trig(wordTimings, "human cost", fps, 50.8, 0.25);
  const fDisplaced = trig(wordTimings, "thirty-eight", fps, 56.5, 0.25);

  const plotIn = clamp01(pop(frame, Math.max(0, fPlot - 8), fps, 135));
  const seventyIn = clamp01(pop(frame, fSeventy, fps, 145));
  const fiveEightIn = clamp01(pop(frame, fFiveEight, fps, 130));
  const intIn = clamp01(pop(frame, fInterest, fps, 145));
  const vetsIn = clamp01(pop(frame, fVets, fps, 140));
  const humanIn = clamp01(pop(frame, fHuman, fps, 130));
  const dispIn = clamp01(pop(frame, fDisplaced, fps, 145));

  return (
    <WideMarginalStage
      chapter="06 · THE $8 TRILLION BILL"
      headline="From a $500,000 Plot to an $8 Trillion Geopolitical Reckoning"
      yearPill="2001 – 2050"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT COLUMN: ASYMMETRIC MULTIPLIER + $8T BUDGET BREAKDOWN */}
        <text x="80" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          US BUDGETARY OBLIGATIONS (BROWN UNIV. COSTS OF WAR)
        </text>

        {/* Top Multiplier Strip: ~$500K -> $8.0 TRILLION */}
        <g
          opacity={Math.max(0.32, plotIn)}
          transform={`translate(0, ${interpolate(plotIn, [0, 1], [14, 0]).toFixed(1)})`}
        >
          <rect x="80" y="76" width="280" height="122" rx="20" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="220" y="116" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
            PLOT EXECUTION COST
          </text>
          <text x="220" y="172" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill={C.ink}>
            ~$500K
          </text>

          <path d="M 380 137 L 456 137" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
          <path d="M 436 118 L 462 137 L 436 156" fill="none" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="480" y="76" width="460" height="122" rx="20" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="710" y="116" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FECACA" letterSpacing="0.08em">
            TOTAL US POST-9/11 WAR BILL
          </text>
          <text x="710" y="176" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="58" fontWeight="900" fill="#FFFDF9">
            $8.0 Trillion
          </text>
        </g>

        {/* Geographic Reach Pill */}
        <g opacity={Math.max(0.24, seventyIn)}>
          <rect x="80" y="218" width="860" height="62" rx="16" fill={C.paperWarm} stroke={C.ink} strokeWidth="3" />
          <text x="510" y="257" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
            AFGHANISTAN (2001) · IRAQ (2003) · OPERATIONS IN 78 COUNTRIES
          </text>
        </g>

        {/* Fixed-Coordinate Horizontal Breakdown Bars ($5.8T + $2.2T) — Zero Overlap! */}
        {/* Bar 1: $5.8T War, Defense & Homeland (incl. $1T+ Interest) */}
        <g
          opacity={Math.max(0.22, fiveEightIn)}
          transform={`translate(0, ${interpolate(fiveEightIn, [0, 1], [14, 0]).toFixed(1)})`}
        >
          <text x="80" y="324" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            WAR, DEFENCE &amp; HOMELAND SECURITY OUTLAYS
          </text>
          <rect x="80" y="340" width="860" height="114" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="114" y="416" fontFamily={FONT_DISPLAY} fontSize="62" fontWeight="900" fill="#FFFDF9">
            $5.8T
          </text>
          {/* Embedded Interest Pill inside Bar 1 */}
          <g opacity={Math.max(0.25, intIn)}>
            <rect x="444" y="362" width="468" height="70" rx="14" fill={C.ink} stroke={C.brassLight} strokeWidth="3" />
            <text x="678" y="394" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.brassLight}>
              INCLUDING OVER $1.0 TRILLION
            </text>
            <text x="678" y="420" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
              ALREADY PAID IN PURE DEBT INTEREST
            </text>
          </g>
        </g>

        {/* Bar 2: $2.2T Future Veterans Care through 2050 */}
        <g
          opacity={Math.max(0.2, vetsIn)}
          transform={`translate(0, ${interpolate(vetsIn, [0, 1], [14, 0]).toFixed(1)})`}
        >
          <text x="80" y="502" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brass}>
            OBLIGATED VETERANS&apos; MEDICAL CARE (THROUGH 2050)
          </text>
          <rect x="80" y="518" width="410" height="114" rx="18" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <text x="114" y="594" fontFamily={FONT_DISPLAY} fontSize="62" fontWeight="900" fill="#FFFDF9">
            $2.2T
          </text>
          <text x="518" y="570" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            Decades Still Owed
          </text>
          <text x="518" y="608" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
            LONG AFTER TROOPS CAME HOME
          </text>
        </g>

        {/* CENTER DIVIDER */}
        <line x1="984" y1="52" x2="984" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT COLUMN: SOLEMN DARK-INK HUMAN TOLL MONUMENT */}
        <text x="1352" y="52" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          THE HUMAN COST — FAR HEAVIER STILL
        </text>

        <g
          opacity={Math.max(0.2, humanIn)}
          transform={`translate(0, ${interpolate(humanIn, [0, 1], [18, 0]).toFixed(1)})`}
        >
          <rect x="1024" y="76" width="656" height="556" rx="28" fill={C.ink} stroke={C.oxblood} strokeWidth="5.5" />

          {/* Stat 1: 940,000+ Direct War Deaths */}
          <text x="1352" y="148" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight} letterSpacing="0.1em">
            DIRECT POST-9/11 WAR DEATHS
          </text>
          <text x="1352" y="256" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="102" fontWeight="900" fill="#FFFDF9">
            940,000+
          </text>
          <text x="1352" y="302" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="#D6D3D1">
            CIVILIANS, SOLDIERS &amp; COMBATANTS
          </text>

          <line x1="1084" y1="342" x2="1620" y2="342" stroke="rgba(255,253,249,0.22)" strokeWidth="2.5" />

          {/* Stat 2: 38 Million Displaced */}
          <g opacity={Math.max(0.22, dispIn)}>
            <text x="1352" y="408" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FECACA" letterSpacing="0.1em">
              PEOPLE DISPLACED FROM HOME
            </text>
            <text x="1352" y="514" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="96" fontWeight="900" fill="#FFFDF9">
              38 Million
            </text>
            <text x="1352" y="592" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#A8A29E" letterSpacing="0.06em">
              SOURCE · WATSON INSTITUTE, BROWN UNIVERSITY
            </text>
          </g>
        </g>

        <S911BottomTakeaway
          text="A ~$500k plot snowballed into $8T in obligations, 940,000+ direct deaths, and 38 million people displaced."
          tone={C.ink}
          progress={dispIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 7: S911Act7China — 91 Days Later WTO + US Middle East Focus vs China 5% -> 35% Surge
// ============================================================================
export const S911Act7China: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fWto = trig(wordTimings, "Beijing", fps, 7.7, 0.25);
  const fFocus = trig(wordTimings, "Middle East", fps, 34.5, 0.25);
  const fFive = trig(wordTimings, "five percent", fps, 44.9, 0.25);
  const fThirtyFive = trig(wordTimings, "thirty-five", fps, 50.2, 0.25);

  const wtoIn = clamp01(pop(frame, Math.max(0, fWto - 8), fps, 135));
  const focusIn = clamp01(pop(frame, fFocus, fps, 135));
  const fiveIn = clamp01(pop(frame, fFive, fps, 115));
  const surgeIn = clamp01(pop(frame, fThirtyFive, fps, 110));

  // RIGHT CHART: China Global Manufacturing Share (0% to 40%) -> baseY=580, 10px per 1% (400px total height)
  const baseY = 580;
  const yPct = (v: number) => baseY - v * 10;
  const pts: Array<[number, number]> = [
    [940, 5.2],   // 2001 WTO entry
    [1060, 10.5], // 2005
    [1190, 18.5], // 2010
    [1340, 26.0], // 2015
    [1500, 31.0], // 2019
    [1640, 35.0], // 2023+ (~35% global manufacturing output)
  ];
  const lineD = pts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yPct(v).toFixed(1)}`).join(" ");
  const areaD = `${lineD} L 1640 ${baseY} L 940 ${baseY} Z`;

  const chartClipW =
    surgeIn > 0.02
      ? interpolate(surgeIn, [0, 1], [160, 740])
      : interpolate(fiveIn, [0, 1], [40, 160]);

  return (
    <WideMarginalStage
      chapter="07 · THE DECADE CHINA ROSE"
      headline="While Washington Looked to the Middle East, Beijing Wired the World"
      yearPill="DEC 2001 – 2021"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="s911ChinaClip">
            <rect x="928" y="140" width={chartClipW} height="460" />
          </clipPath>
        </defs>

        {/* LEFT COLUMN: 91 DAYS LATER WTO BANNER + US STRATEGIC BANDWIDTH */}
        <text x="80" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          THE GEOPOLITICAL PIVOT THAT CHANGED THE CENTURY
        </text>

        {/* Card 1: 11 Dec 2001 (+91 Days) China Joins WTO */}
        <g
          opacity={Math.max(0.32, wtoIn)}
          transform={`translate(0, ${interpolate(wtoIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="76" width="720" height="234" rx="24" fill={C.forest} stroke={C.ink} strokeWidth="5" />
          <rect x="114" y="106" width="490" height="46" rx="12" fill={C.brass} stroke={C.ink} strokeWidth="2.5" />
          <text x="359" y="136" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            11 DEC 2001 · +91 DAYS AFTER 9/11
          </text>
          <text x="114" y="216" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            China Joins the WTO
          </text>
          <text x="114" y="272" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#A7F3D0">
            OPENING PERMANENT ACCESS TO GLOBAL MARKETS
          </text>
        </g>

        {/* Card 2: US 20-Year Strategic Bandwidth Diversion */}
        <g
          opacity={Math.max(0.22, focusIn)}
          transform={`translate(0, ${interpolate(focusIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="344" width="720" height="292" rx="24" fill={C.ink} stroke={C.oxblood} strokeWidth="5" />
          <text x="116" y="394" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            WASHINGTON&apos;S STRATEGIC BANDWIDTH (2001–2021)
          </text>
          <text x="116" y="486" fontFamily={FONT_DISPLAY} fontSize="64" fontWeight="900" fill="#FFFDF9">
            20 Years · $8T
          </text>
          <text x="116" y="534" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FECACA">
            MILITARY, TREASURY &amp; DIPLOMATIC FOCUS
          </text>
          <rect x="116" y="560" width="648" height="48" rx="14" fill="rgba(185,28,28,0.34)" stroke={C.oxblood} strokeWidth="2.5" />
          <text x="440" y="592" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            DIRECTED TO THE MIDDLE EAST — NOT INDUSTRIAL POLICY
          </text>
        </g>

        {/* CENTER DIVIDER */}
        <line x1="842" y1="52" x2="842" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: CHINA MANUFACTURING SHARE SURGE (~5% -> ~35%) */}
        <text x="940" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          CHINA&apos;S SHARE OF GLOBAL MANUFACTURING (%)
        </text>

        {[0, 10, 20, 30, 40].map((v) => {
          const y = yPct(v);
          return (
            <g key={v}>
              <line x1="940" y1={y} x2="1670" y2={y} stroke={v === 0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 0 ? 4.5 : 2} strokeDasharray={v === 0 ? undefined : "10 8"} />
              <text x="922" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
                {v}%
              </text>
            </g>
          );
        })}

        <g clipPath="url(#s911ChinaClip)">
          <path d={areaD} fill="rgba(217,119,6,0.18)" />
          <path d={lineD} fill="none" stroke={C.brass} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* 2001 Starting Point (~5%) — placed cleanly in open space under curve with dashed pointer */}
        <g opacity={Math.max(0.28, fiveIn)}>
          <circle cx="940" cy={yPct(5.2)} r="11" fill={C.slate} stroke={C.ink} strokeWidth="4" />
          <line x1="954" y1={yPct(5.2)} x2="1220" y2="510" stroke={C.slate} strokeWidth="3" strokeDasharray="6 5" />
          <rect x="1220" y="472" width="290" height="72" rx="14" fill="#FFFDF9" stroke={C.slate} strokeWidth="3.5" />
          <text x="1365" y="504" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.slate}>
            2001: ~5% SHARE
          </text>
          <text x="1365" y="530" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.muted}>
            WORLD MFG. EXPORTS
          </text>
        </g>

        {/* Peak ~35% Callout cleanly placed in upper-left open quadrant of right chart */}
        <g opacity={surgeIn} transform={`translate(0, ${interpolate(surgeIn, [0, 1], [12, 0]).toFixed(1)})`}>
          <circle cx="1640" cy={yPct(35.0)} r="13" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <rect x="964" y="102" width="496" height="122" rx="20" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <text x="1212" y="158" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="56" fontWeight="900" fill="#FFFDF9">
            ~35% Output
          </text>
          <text x="1212" y="198" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FEF3C7">
            OF ALL GLOBAL MANUFACTURING TODAY
          </text>
          <line x1="1460" y1="168" x2="1626" y2={yPct(35.0) - 4} stroke={C.ink} strokeWidth="3.5" strokeDasharray="8 6" />
        </g>

        <text x="940" y="622" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>2001 (WTO)</text>
        <text x="1190" y="622" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>2010</text>
        <text x="1640" y="622" textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.brass}>2020s</text>

        <S911BottomTakeaway
          text="Ninety-one days after 9/11, China joined the WTO — climbing from ~5% to ~35% of global manufacturing."
          tone={C.forest}
          progress={surgeIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: S911Act8Ratchet — Robert Higgs Ratchet Effect + 5 Permanent Fixtures
// ============================================================================
export const S911Act8Ratchet: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRatchet = trig(wordTimings, "ratchet", fps, 10.3, 0.25);
  const fBio = trig(wordTimings, "biometric", fps, 22.3, 0.25);
  const fShoe = trig(wordTimings, "checkpoints", fps, 24.9, 0.25);
  const fIns = trig(wordTimings, "terrorism insurance", fps, 26.4, 0.25);
  const fBank = trig(wordTimings, "banking identity", fps, 28.4, 0.25);
  const fDhsB = trig(wordTimings, "homeland-security", fps, 32.2, 0.25);
  const fUp = trig(wordTimings, "upward", fps, 50.4, 0.25);

  const ratIn = clamp01(pop(frame, Math.max(0, fRatchet - 8), fps, 130));
  const f1 = clamp01(pop(frame, fBio, fps, 145));
  const f2 = clamp01(pop(frame, fShoe, fps, 145));
  const f3 = clamp01(pop(frame, fIns, fps, 145));
  const f4 = clamp01(pop(frame, fBank, fps, 145));
  const f5 = clamp01(pop(frame, fDhsB, fps, 145));
  const upIn = clamp01(pop(frame, fUp, fps, 140));

  const fixtures = [
    { label: "BIOMETRIC PASSPORTS", tag: "TRAVEL", p: f1, tone: C.forest },
    { label: "SHOE & LIQUID CHECKPOINTS", tag: "TSA", p: f2, tone: C.slate },
    { label: "FEDERAL TERRORISM INSURANCE", tag: "TRIA", p: f3, tone: C.brass },
    { label: "BANKING IDENTITY CHECKS", tag: "KYC", p: f4, tone: C.ink },
    { label: "HOMELAND SECURITY BUDGETS", tag: "DHS", p: f5, tone: C.oxblood },
  ];

  // Left Ratchet Staircase Curve: pre-2001 baseline (y=500) -> crisis peak (y=170) -> locked higher floor (y=265)
  const ratchetClipW = interpolate(ratIn, [0, 1], [120, 740]);

  return (
    <WideMarginalStage
      chapter="08 · THE PERMANENT RATCHET"
      headline="Why Crisis Powers Almost Never Return to Baseline"
      yearPill="ROBERT HIGGS"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="s911RatchetClip">
            <rect x="110" y="90" width={ratchetClipW} height="510" />
          </clipPath>
        </defs>

        {/* LEFT: MECHANICAL RATCHET STAIRCASE DIAGRAM */}
        <text x="120" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          STATE REACH &amp; EMERGENCY POWERS OVER TIME
        </text>

        {/* Axes */}
        <line x1="120" y1="580" x2="840" y2="580" stroke={C.ink} strokeWidth="4.5" />
        <line x1="120" y1="110" x2="120" y2="580" stroke={C.ink} strokeWidth="4.5" />

        {/* Old Baseline Dotted Reference Line */}
        <line x1="120" y1="490" x2="840" y2="490" stroke={C.forest} strokeWidth="3.5" strokeDasharray="10 8" />
        <text x="832" y="526" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
          PRE-2001 BASELINE (NEVER REVISITED)
        </text>

        {/* Ratchet Curve */}
        <g clipPath="url(#s911RatchetClip)">
          {/* Shaded permanent gain area between y=276 and y=490 */}
          <rect x="490" y="276" width="330" height="214" fill="rgba(185,28,28,0.12)" />
          <path
            d="M 132 490 L 320 490 L 385 170 L 490 276 L 820 276"
            fill="none"
            stroke={C.oxblood}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Crisis Spike Label (cleanly upper left/center) */}
        <g opacity={ratIn}>
          <circle cx="385" cy="170" r="11" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <rect x="200" y="88" width="346" height="54" rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
          <text x="373" y="123" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            CRISIS SURGE (2001–2002)
          </text>

          {/* Locked Ratchet Pawl Callout on New Higher Floor */}
          <circle cx="490" cy="276" r="11" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <rect x="518" y="182" width="318" height="76" rx="16" fill={C.ink} stroke={C.brass} strokeWidth="3.5" />
          <text x="677" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.brassLight}>
            RATCHET LOCKS IN PLACE
          </text>
          <text x="677" y="242" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
            PERMANENT NEW FLOOR
          </text>

          {/* Double-headed gap arrow showing permanent expansion */}
          <line x1="650" y1="292" x2="650" y2="474" stroke={C.oxblood} strokeWidth="5" />
          <path d="M 638 308 L 650 288 L 662 308" fill="none" stroke={C.oxblood} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 638 458 L 650 478 L 662 458" fill="none" stroke={C.oxblood} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="524" y="358" width="252" height="50" rx="12" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="3" />
          <text x="650" y="390" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            PERMANENT EXPANSION
          </text>
        </g>

        <text x="140" y="618" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>PRE-2001</text>
        <text x="385" y="618" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>SHOCK</text>
        <text x="820" y="618" textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>25 YEARS LATER</text>

        {/* CENTER DIVIDER */}
        <line x1="884" y1="52" x2="884" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: 5 PERMANENT POST-9/11 DAILY FIXTURES */}
        <text x="930" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          STILL LOCKED IN PLACE 25 YEARS LATER
        </text>

        {fixtures.map((item, idx) => {
          const y = 78 + idx * 114;
          return (
            <g
              key={item.label}
              opacity={Math.max(0.2, item.p)}
              transform={`translate(${interpolate(item.p, [0, 1], [22, 0]).toFixed(1)}, 0)`}
            >
              <rect x="930" y={y} width="744" height="94" rx="20" fill="#FFFDF9" stroke={item.tone} strokeWidth="4" />
              <rect x="954" y={y + 21} width="128" height="52" rx="12" fill={item.tone} stroke={C.ink} strokeWidth="2.5" />
              <text x="1018" y={y + 54} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
                {item.tag}
              </text>
              <text x="1108" y={y + 58} fontFamily={FONT_DISPLAY} fontSize="31" fontWeight="900" fill={C.ink}>
                {item.label}
              </text>
            </g>
          );
        })}

        <S911BottomTakeaway
          text="Once agencies, budgets, and laws lock into place, every temporary safeguard hardens into permanent infrastructure."
          tone={C.ink}
          progress={upIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 9: S911Act9Payoff — 10 Sept vs Today Echo + Flagship Unifying Lens Card
// ============================================================================
export const S911Act9Payoff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fScan = trig(wordTimings, "scanner", fps, 2.3, 0.25);
  const fTraded = trig(wordTimings, "traded", fps, 24.1, 0.25);
  const fLens = trig(wordTimings, "Emergencies", fps, 37.8, 0.25);
  const fFlight = trig(wordTimings, "flight", fps, 45.7, 0.25);

  const scanIn = clamp01(pop(frame, Math.max(0, fScan - 6), fps, 135));
  const tradedIn = clamp01(pop(frame, fTraded, fps, 135));
  const lensIn = clamp01(pop(frame, fLens, fps, 125));
  const flightIn = clamp01(pop(frame, fFlight, fps, 140));

  return (
    <WideMarginalStage
      chapter="09 · THE WORLD WE INHERITED"
      headline="The Invisible Boundary Drawn in September 2001"
      yearPill="2001 → TODAY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT COLUMN: FULL-CIRCLE TWO-ERA CONTRAST */}
        <text x="440" y="52" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          ONE MORNING CLOSED AN ENTIRE ERA
        </text>

        {/* Top Card: Pre-9/11 World */}
        <g
          opacity={Math.max(0.32, scanIn)}
          transform={`translate(0, ${interpolate(scanIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="80" width="720" height="236" rx="24" fill="#FFFDF9" stroke={C.forest} strokeWidth="5" />
          <rect x="80" y="80" width="720" height="58" rx="24" fill={C.forest} />
          <rect x="80" y="116" width="720" height="22" fill={C.forest} />
          <text x="440" y="118" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            10 SEPTEMBER 2001 · THE OLD BASELINE
          </text>
          <text x="440" y="198" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
            Open Gates &amp; Surpluses
          </text>
          <text x="440" y="246" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            20-MIN ARRIVALS · +$236B SURPLUS
          </text>
          <text x="440" y="282" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={C.muted}>
            1990s POST-COLD-WAR CONFIDENCE
          </text>
        </g>

        {/* Boundary Transition Arrow */}
        <g opacity={tradedIn}>
          <path d="M 440 326 L 440 374" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
          <path d="M 422 356 L 440 378 L 458 356" fill="none" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="260" y="330" width="360" height="38" rx="19" fill={C.oxblood} stroke={C.ink} strokeWidth="2.5" />
          <text x="440" y="356" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
            BOUNDARY LINE · 11 SEPT 2001
          </text>
        </g>

        {/* Bottom Card: Post-9/11 World */}
        <g
          opacity={Math.max(0.22, tradedIn)}
          transform={`translate(0, ${interpolate(tradedIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="392" width="720" height="252" rx="24" fill="#FEE2E2" stroke={C.oxblood} strokeWidth="5" />
          <rect x="80" y="392" width="720" height="58" rx="24" fill={C.oxblood} />
          <rect x="80" y="428" width="720" height="22" fill={C.oxblood} />
          <text x="440" y="430" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9" letterSpacing="0.08em">
            THE WORLD WE INHERITED
          </text>
          <text x="440" y="514" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
            Security, Debt &amp; Shift
          </text>
          <text x="440" y="566" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            TSA &amp; KYC · $8T WAR BILL · $100B TRIA
          </text>
          <text x="440" y="606" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
            PERMANENT RATCHET · MULTIPOLAR RIVALRY
          </text>
        </g>

        {/* RIGHT COLUMN: DARK-INK UNIFYING DOCUMENTARY LENS MONUMENT */}
        <g
          opacity={Math.max(0.22, lensIn)}
          transform={`translate(0, ${interpolate(lensIn, [0, 1], [18, 0]).toFixed(1)})`}
        >
          <rect x="860" y="80" width="820" height="564" rx="30" fill={C.ink} stroke={C.brass} strokeWidth="6" />
          <text x="1270" y="148" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.brassLight} letterSpacing="0.14em">
            THE MARGINAL. LENS
          </text>
          <line x1="1120" y1="176" x2="1420" y2="176" stroke={C.brass} strokeWidth="3.5" />

          {/* Clean 4-line Editorial Quote with 140px+ Side Margin */}
          <text x="1270" y="256" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill="#FFFDF9">
            &ldquo;Emergencies
          </text>
          <text x="1270" y="324" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill="#FFFDF9">
            eventually pass.
          </text>
          <text x="1270" y="400" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill={C.brassLight}>
            The systems built
          </text>
          <text x="1270" y="468" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill={C.brassLight}>
            in fear stay.&rdquo;
          </text>

          {/* Bottom 3 Echo Pills */}
          <g opacity={Math.max(0.25, flightIn)}>
            <rect x="912" y="532" width="218" height="58" rx="14" fill="#292524" stroke="#A7F3D0" strokeWidth="2.5" />
            <text x="1021" y="569" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#A7F3D0">
              EVERY FLIGHT
            </text>

            <rect x="1161" y="532" width="218" height="58" rx="14" fill="#292524" stroke="#FECACA" strokeWidth="2.5" />
            <text x="1270" y="569" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FECACA">
              EVERY DEBT
            </text>

            <rect x="1410" y="532" width="218" height="58" rx="14" fill="#292524" stroke={C.brassLight} strokeWidth="2.5" />
            <text x="1519" y="569" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.brassLight}>
              EVERY RIVALRY
            </text>
          </g>
        </g>

        <S911BottomTakeaway
          text="Every scanner we pass, every national debt we carry, and every modern rivalry traces back to September 2001."
          tone={C.forest}
          progress={flightIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
