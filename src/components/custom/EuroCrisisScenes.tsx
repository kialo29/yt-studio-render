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

function pop(frame: number, start: number, fps: number, stiffness = 145): number {
  if (frame < start) return 0;
  return spring({ frame: frame - start, fps, config: { damping: 15, stiffness } });
}

/** Shared minimalist bottom single-line takeaway pill (no chunky prose boxes!) */
const BottomTakeaway: React.FC<{
  text: string;
  tone?: string;
  progress: number;
  y?: number;
}> = ({ text, tone = C.ink, progress, y = 696 }) => {
  const p = clamp01(progress);
  return (
    <g
      opacity={Math.max(0.18, p)}
      transform={`translate(0, ${interpolate(p, [0, 1], [14, 0]).toFixed(1)})`}
    >
      <rect
        x="110"
        y={y}
        width="1540"
        height="72"
        rx="18"
        fill={p > 0.15 ? tone : "#E7E1D4"}
        stroke={C.ink}
        strokeWidth="3.5"
      />
      <text
        x="880"
        y={y + 46}
        textAnchor="middle"
        fontFamily={FONT_BODY}
        fontSize="28"
        fontWeight="800"
        fill={p > 0.15 ? "#FFFDF9" : C.muted}
      >
        {text}
      </text>
    </g>
  );
};

// ============================================================================
// ACT 1: EuroAct1Paradox — 1992–2008 Bond Yield Convergence Chart
// Pure Economist-style dual line graph: Greece (18%) merges onto Germany (4.5%)
// ============================================================================
export const EuroAct1Paradox: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStart = trig(wordTimings, "eighteen", fps, 3.5, 0.25);
  const fEuro = trig(wordTimings, "1999", fps, 12.0, 0.3);
  const fMerge = trig(wordTimings, "four-point-five", fps, 18.0, 0.25);
  const fWhy = trig(wordTimings, "cheap credit", fps, 27.0, 0.25);

  const phase1 = clamp01(pop(frame, Math.max(0, fStart - 12), fps, 70));
  const euroIn = clamp01(pop(frame, fEuro, fps, 120));
  const phase2 = clamp01(pop(frame, fEuro + 4, fps, 55));
  const mergeIn = clamp01(pop(frame, fMerge, fps, 140));
  const whyIn = clamp01(pop(frame, fWhy, fps, 130));

  // Chart area: x=140..1640 (1500px across 1992..2008), y=95..595 (500px for 0%..20% -> 25px per %)
  const baseY = 595;
  const pxPct = 25;
  const yPct = (pct: number) => baseY - pct * pxPct;
  const xYear = (yr: number) => 140 + ((yr - 1992) / 16) * 1500;

  // Clip progresses smoothly from 1992 -> 1999 in phase1, then 1999 -> 2008 in phase2
  const clipRightX =
    phase2 > 0.01
      ? interpolate(phase2, [0, 1], [xYear(1999), xYear(2008) + 20])
      : interpolate(phase1, [0, 1], [140, xYear(1999)]);

  // Real historical 10Y bond yields (approx)
  const greecePts: Array<[number, number]> = [
    [1992, 19.6],
    [1994, 19.0],
    [1995, 18.0],
    [1996, 14.5],
    [1997, 9.9],
    [1998, 8.5],
    [1999, 6.3],
    [2000, 6.1],
    [2001, 5.3],
    [2002, 5.1],
    [2003, 4.3],
    [2004, 4.3],
    [2005, 3.6],
    [2006, 4.1],
    [2007, 4.5],
    [2008, 4.8],
  ];
  const germanyPts: Array<[number, number]> = [
    [1992, 7.9],
    [1994, 6.9],
    [1995, 6.9],
    [1996, 6.2],
    [1997, 5.6],
    [1998, 4.6],
    [1999, 4.5],
    [2000, 5.3],
    [2001, 4.8],
    [2002, 4.8],
    [2003, 4.1],
    [2004, 4.0],
    [2005, 3.4],
    [2006, 3.8],
    [2007, 4.2],
    [2008, 4.0],
  ];

  const toPath = (pts: Array<[number, number]>) =>
    pts
      .map(([yr, pct], i) => `${i === 0 ? "M" : "L"} ${xYear(yr).toFixed(1)} ${yPct(pct).toFixed(1)}`)
      .join(" ");

  return (
    <WideMarginalStage
      chapter="01 · THE 1999 ILLUSION"
      headline="How Greece Suddenly Borrowed Like Germany"
      yearPill="1992 – 2008"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="euroAct1Clip">
            <rect x="132" y="60" width={Math.max(0, clipRightX - 132)} height="560" />
          </clipPath>
        </defs>

        {/* Chart title & subtle legend */}
        <text x="140" y="54" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          10-YEAR GOVERNMENT BORROWING RATE (%)
        </text>
        <g transform="translate(1220, 32)">
          <line x1="0" y1="14" x2="42" y2="14" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
          <text x="54" y="22" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.oxblood}>Greece</text>
          <line x1="186" y1="14" x2="228" y2="14" stroke={C.forest} strokeWidth="7" strokeLinecap="round" />
          <text x="240" y="22" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.forest}>Germany</text>
        </g>

        {/* Subtle convergence highlight band (2001–2008) */}
        <rect
          x={xYear(2001)}
          y={yPct(6.6)}
          width={xYear(2008) - xYear(2001)}
          height={yPct(2.6) - yPct(6.6)}
          rx="18"
          fill="#FEF3C7"
          stroke={C.brass}
          strokeWidth="3"
          strokeDasharray="10 8"
          opacity={0.9 * mergeIn}
        />

        {/* Horizontal Y-Axis Gridlines */}
        {[0, 5, 10, 15, 20].map((val) => {
          const y = yPct(val);
          return (
            <g key={val}>
              <line
                x1="140"
                y1={y}
                x2="1650"
                y2={y}
                stroke={val === 0 ? C.ink : "rgba(20,20,20,0.14)"}
                strokeWidth={val === 0 ? 4.5 : 2}
                strokeDasharray={val === 0 ? undefined : "10 8"}
              />
              <text
                x="118"
                y={y + 8}
                textAnchor="end"
                fontFamily={FONT_MONO}
                fontSize="23"
                fontWeight="900"
                fill={val === 0 ? C.ink : C.muted}
              >
                {val}%
              </text>
            </g>
          );
        })}

        {/* Vertical 1999 Euro Launch Line */}
        <g opacity={euroIn}>
          <line
            x1={xYear(1999)}
            y1="80"
            x2={xYear(1999)}
            y2={baseY}
            stroke={C.brass}
            strokeWidth="4.5"
            strokeDasharray="12 8"
          />
          <rect
            x={xYear(1999) - 138}
            y="72"
            width="276"
            height="48"
            rx="24"
            fill={C.brass}
            stroke={C.ink}
            strokeWidth="3"
          />
          <text
            x={xYear(1999)}
            y="104"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="20"
            fontWeight="900"
            fill="#FFFDF9"
            letterSpacing="0.06em"
          >
            1999 · EURO LAUNCH
          </text>
        </g>

        {/* Animated Lines */}
        <g clipPath="url(#euroAct1Clip)">
          <path d={toPath(germanyPts)} fill="none" stroke={C.forest} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d={toPath(greecePts)} fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* 1995 Opening Rate Callouts — cleanly clear of curves & 1999 pill */}
        <g opacity={phase1}>
          <circle cx={xYear(1995)} cy={yPct(18)} r="10" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x={xYear(1995) + 22} y={yPct(18) - 2} fontFamily={FONT_DISPLAY} fontSize="46" fontWeight="900" fill={C.oxblood}>
            18%
          </text>
          <text x={xYear(1995) + 24} y={yPct(18) + 26} fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
            GREECE (1995)
          </text>

          <circle cx={xYear(1995)} cy={yPct(6.9)} r="10" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x={xYear(1995) - 14} y={yPct(6.9) + 56} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.forest}>
            7%
          </text>
          <text x={xYear(1995) - 14} y={yPct(6.9) + 84} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
            GERMANY
          </text>
        </g>

        {/* Post-Euro Convergence Callout */}
        <g
          opacity={mergeIn}
          transform={`translate(0, ${interpolate(mergeIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <circle cx={xYear(2004)} cy={yPct(4.3)} r="11" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <line x1={xYear(2004)} y1={yPct(4.3) - 14} x2={xYear(2004)} y2={yPct(10.5)} stroke={C.ink} strokeWidth="3.5" strokeDasharray="6 6" />
          <rect x={xYear(2004) - 210} y={yPct(14.5)} width="420" height="106" rx="20" fill="#FFFDF9" stroke={C.brass} strokeWidth="4" />
          <text x={xYear(2004)} y={yPct(14.5) + 52} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="46" fontWeight="900" fill={C.ink}>
            ~4.5% Together
          </text>
          <text x={xYear(2004)} y={yPct(14.5) + 86} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.brass} letterSpacing="0.06em">
            TREATED AS IDENTICAL RISK
          </text>
        </g>

        {/* X-Axis Years */}
        {[1992, 1995, 1999, 2002, 2005, 2008].map((yr) => (
          <text
            key={yr}
            x={xYear(yr)}
            y={baseY + 38}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="22"
            fontWeight="900"
            fill={yr === 1999 ? C.brass : C.muted}
          >
            {yr}
          </text>
        ))}

        {/* Concise Single-Line Why-It-Mattered Bar */}
        <BottomTakeaway
          text="Cheap credit flooded Southern Europe — masking deep debt behind one shared currency."
          tone={C.forest}
          progress={whyIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: EuroAct2DesignFlaw — Clean Architectural Contrast: Escape Valve vs Locked
// ============================================================================
export const EuroAct2DesignFlaw: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNormal = trig(wordTimings, "normal country", fps, 2.0, 0.25);
  const fValve = trig(wordTimings, "escape valve", fps, 12.0, 0.25);
  const fEuro = trig(wordTimings, "nineteen", fps, 22.0, 0.25);
  const fForeign = trig(wordTimings, "foreign currency", fps, 34.0, 0.25);

  const normalIn = clamp01(pop(frame, fNormal, fps, 140));
  const valveIn = clamp01(pop(frame, fValve, fps, 140));
  const euroIn = clamp01(pop(frame, fEuro, fps, 140));
  const foreignIn = clamp01(pop(frame, fForeign, fps, 145));

  // Smooth spinning wheel on normal country's escape valve
  const wheelAngle = valveIn * 140 + Math.max(0, frame - fValve) * 1.1;

  const countries = [
    { code: "DE", x: 1030, tone: C.forest },
    { code: "FR", x: 1165, tone: C.slate },
    { code: "ES", x: 1300, tone: C.brass },
    { code: "IT", x: 1435, tone: C.brass },
    { code: "GR", x: 1570, tone: C.oxblood },
  ];

  return (
    <WideMarginalStage
      chapter="02 · THE DESIGN FLAW"
      headline="One Central Bank, Nineteen Separate Budgets"
      yearPill="THE MISSING VALVE"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Center Vertical Divider */}
        <line x1="880" y1="36" x2="880" y2="650" stroke="rgba(20,20,20,0.16)" strokeWidth="4" strokeDasharray="12 10" />

        {/* ============================================================ */}
        {/* LEFT SIDE: NORMAL COUNTRY (UK / US) WITH ESCAPE VALVE        */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.25, normalIn)}>
          <text x="440" y="52" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            NORMAL COUNTRY (UK · US)
          </text>

          {/* Illustrated Central Bank Building */}
          <g transform="translate(310, 96)">
            <polygon points="130,0 250,52 10,52" fill={C.forest} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
            <rect x="26" y="52" width="208" height="106" fill="#FFFDF9" stroke={C.ink} strokeWidth="5" />
            {[56, 104, 152, 200].map((cx) => (
              <rect key={cx} x={cx - 10} y="66" width="20" height="78" rx="4" fill="#E7F0EC" stroke={C.ink} strokeWidth="3" />
            ))}
            <rect x="10" y="158" width="240" height="22" rx="6" fill={C.ink} />
          </g>
          <text x="440" y="314" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            1 Central Bank · 1 Treasury
          </text>

          {/* Clean vertical pipe connecting to Escape Valve */}
          <line x1="440" y1="336" x2="440" y2="412" stroke={C.forest} strokeWidth="10" strokeLinecap="round" />

          {/* Illustrated Spinning Escape Valve Wheel */}
          <g opacity={Math.max(0.3, valveIn)}>
            <g transform={`translate(440, 492) rotate(${wheelAngle.toFixed(1)})`}>
              <circle cx="0" cy="0" r="70" fill="#E7F0EC" stroke={C.forest} strokeWidth="10" />
              <circle cx="0" cy="0" r="22" fill={C.forest} stroke={C.ink} strokeWidth="4" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-22"
                  x2="0"
                  y2="-66"
                  stroke={C.forest}
                  strokeWidth="9"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
            {/* Clean label beside/below valve */}
            <rect x="195" y="592" width="490" height="60" rx="30" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
            <text x="440" y="631" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9" letterSpacing="0.06em">
              ESCAPE VALVE: PRINT OR DEVALUE
            </text>
          </g>
        </g>

        {/* ============================================================ */}
        {/* RIGHT SIDE: EUROZONE (1 LOCKED ECB -> 19 BUDGETS)            */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.22, euroIn)}>
          <text x="1300" y="52" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
            THE EUROZONE (1999)
          </text>

          {/* Single Shared ECB Tower with Padlock */}
          <g transform="translate(1170, 96)">
            <rect x="44" y="16" width="172" height="142" rx="14" fill={C.slate} stroke={C.ink} strokeWidth="5" />
            <text x="130" y="96" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill="#FFFDF9">
              ECB
            </text>
            <text x="130" y="132" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FEF3C7">
              FRANKFURT
            </text>
            {/* Crimson Padlock stamped on corner */}
            <g transform="translate(184, -4)">
              <path d="M 16 26 L 16 14 A 16 16 0 0 1 48 14 L 48 26" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
              <rect x="6" y="24" width="52" height="44" rx="10" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
              <circle cx="32" cy="43" r="6" fill="#FFFDF9" />
              <line x1="32" y1="45" x2="32" y2="57" stroke="#FFFDF9" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>

          <text x="1300" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            NO BAILOUTS ALLOWED
          </text>

          {/* Fan Lines Branching Down to 19 National Budgets */}
          {countries.map((c) => (
            <g key={c.code}>
              <path
                d={`M 1300 314 Q ${(1300 + c.x) / 2} 364 ${c.x} 418`}
                fill="none"
                stroke={C.ink}
                strokeWidth="4"
                strokeDasharray="8 6"
              />
              <circle cx={c.x} cy="456" r="44" fill={c.tone} stroke={C.ink} strokeWidth="4.5" />
              <text x={c.x} y="468" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
                {c.code}
              </text>
            </g>
          ))}

          <text x="1300" y="544" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            19 Separate National Budgets
          </text>

          {/* Crossed-out Escape Valve Stamp */}
          <g
            opacity={foreignIn}
            transform={`translate(0, ${interpolate(foreignIn, [0, 1], [14, 0]).toFixed(1)})`}
          >
            <rect x="996" y="592" width="608" height="60" rx="30" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
            <text x="1300" y="631" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9" letterSpacing="0.05em">
              ✕ NO OWN CURRENCY · ✕ NO DEVALUATION
            </text>
          </g>
        </g>

        <BottomTakeaway
          text="Countries effectively borrowed in a foreign currency they couldn't print — meaning they could run out of cash."
          tone={C.oxblood}
          progress={foreignIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: EuroAct3GreeceSpark — Deficit Bar Jump + 2008–2012 Yield Explosion
// ============================================================================
export const EuroAct3GreeceSpark: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRep = trig(wordTimings, "three-point-seven", fps, 7.0, 0.25);
  const fReal = trig(wordTimings, "twelve-point-seven", fps, 11.0, 0.25);
  const fSpike = trig(wordTimings, "rocketed", fps, 24.0, 0.25);
  const fBail = trig(wordTimings, "bailout", fps, 38.0, 0.25);

  const repIn = clamp01(pop(frame, fRep, fps, 145));
  const realIn = clamp01(pop(frame, fReal, fps, 145));
  const spikeIn = clamp01(pop(frame, fSpike, fps, 55));
  const bailIn = clamp01(pop(frame, fBail, fps, 135));

  // LEFT CHART: Greek Deficit % GDP (baseY=570, 15% = 420px -> 28px/%)
  const lBase = 570;
  const hReported = 3.7 * 28 * Math.max(0.2, repIn);
  const hReality = 12.7 * 28 * realIn;

  // RIGHT CHART: 2008–2012 Bond Yields (x=760..1650, baseY=570, 36% = 450px -> 12.5px/%)
  const rBase = 570;
  const yR = (pct: number) => rBase - pct * 12.5;
  const xR = (yr: number) => 780 + ((yr - 2008) / 4.2) * 850;
  const clipW = interpolate(spikeIn, [0, 1], [0, 880]);

  const greeceSpike: Array<[number, number]> = [
    [2008, 4.8],
    [2009, 5.1],
    [2009.8, 5.6],
    [2010.3, 10.5],
    [2010.8, 11.8],
    [2011.4, 16.5],
    [2011.8, 24.0],
    [2012.2, 35.0],
  ];
  const germanySafe: Array<[number, number]> = [
    [2008, 4.0],
    [2009, 3.2],
    [2010, 2.7],
    [2011, 2.5],
    [2012.2, 1.5],
  ];
  const toRPath = (pts: Array<[number, number]>) =>
    pts.map(([yr, p], i) => `${i === 0 ? "M" : "L"} ${xR(yr).toFixed(1)} ${yR(p).toFixed(1)}`).join(" ");

  return (
    <WideMarginalStage
      chapter="03 · OCTOBER 2009: THE SPARK"
      headline="The Hidden Deficit That Blew Up Borrowing Costs"
      yearPill="2009 – 2012"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="euroAct3Clip">
            <rect x="770" y="80" width={clipW} height="510" />
          </clipPath>
        </defs>

        {/* ============================================================ */}
        {/* LEFT: GREEK BUDGET DEFICIT BAR SHOCK                         */}
        {/* ============================================================ */}
        <text x="90" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          GREEK DEFICIT (% OF GDP)
        </text>
        <line x1="90" y1={lBase} x2="640" y2={lBase} stroke={C.ink} strokeWidth="5" />

        {/* Bar 1: Reported 3.7% */}
        <rect x="122" y={lBase - hReported} width="142" height={hReported} rx="14" fill={C.slate} stroke={C.ink} strokeWidth="4" />
        <text x="193" y={lBase - hReported - 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="46" fontWeight="900" fill={C.slate} opacity={Math.max(0.3, repIn)}>
          3.7%
        </text>
        <text x="193" y={lBase + 40} textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.ink}>
          Reported
        </text>

        {/* Bar 2: Reality 12.7% */}
        {realIn > 0.02 && (
          <rect x="318" y={lBase - hReality} width="152" height={hReality} rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
        )}
        <text x="394" y={lBase - hReality - 20} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="58" fontWeight="900" fill={C.oxblood} opacity={realIn}>
          12.7%
        </text>
        <text x="394" y={lBase + 40} textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="900" fill={C.oxblood}>
          Oct 2009 Truth
        </text>

        {/* 3% EU Rule Dashed Line — rendered cleanly AFTER bars with unobstructed right pill */}
        <line x1="90" y1={lBase - 3 * 28} x2="640" y2={lBase - 3 * 28} stroke={C.forest} strokeWidth="3.5" strokeDasharray="10 8" />
        <rect x="492" y={lBase - 3 * 28 - 22} width="148" height="44" rx="10" fill="#E7F0EC" stroke={C.forest} strokeWidth="3" />
        <text x="566" y={lBase - 3 * 28 + 7} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
          3% EU LIMIT
        </text>

        {/* Divider between left shock & right market explosion */}
        <line x1="680" y1="54" x2="680" y2="620" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: 2008–2012 BOND YIELD DIVERGENCE EXPLOSION             */}
        {/* ============================================================ */}
        <text x="780" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          10-YEAR BORROWING RATES AFTER THE SHOCK
        </text>

        {/* Y-Axis Gridlines */}
        {[0, 10, 20, 30].map((val) => {
          const y = yR(val);
          return (
            <g key={val}>
              <line
                x1="780"
                y1={y}
                x2="1655"
                y2={y}
                stroke={val === 0 ? C.ink : "rgba(20,20,20,0.14)"}
                strokeWidth={val === 0 ? 4.5 : 2}
                strokeDasharray={val === 0 ? undefined : "10 8"}
              />
              <text x="762" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
                {val}%
              </text>
            </g>
          );
        })}

        {/* Animated Curves */}
        <g clipPath="url(#euroAct3Clip)">
          <path d={toRPath(germanySafe)} fill="none" stroke={C.forest} strokeWidth="9" strokeLinecap="round" />
          <path d={toRPath(greeceSpike)} fill="none" stroke={C.oxblood} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* End Callouts */}
        <g opacity={spikeIn}>
          <circle cx={xR(2012.2)} cy={yR(35)} r="12" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x={xR(2012.2) - 24} y={yR(35) + 12} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="62" fontWeight="900" fill={C.oxblood}>
            35%+ Greece
          </text>

          <circle cx={xR(2012.2)} cy={yR(1.5)} r="10" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x={xR(2012.2) - 22} y={yR(1.5) - 22} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.forest}>
            1.5% Germany (Safe Haven)
          </text>
        </g>

        {/* Bailout Marker — wider crisp pill with connector line */}
        <g opacity={bailIn}>
          <line x1={xR(2010.3)} y1={yR(10.5) - 12} x2={xR(2010.3)} y2={yR(10.5) - 42} stroke={C.brass} strokeWidth="3.5" />
          <circle cx={xR(2010.3)} cy={yR(10.5)} r="10" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <rect x={xR(2010.3) - 182} y={yR(10.5) - 100} width="364" height="58" rx="14" fill="#FEF3C7" stroke={C.brass} strokeWidth="3.5" />
          <text x={xR(2010.3)} y={yR(10.5) - 63} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.ink}>
            MAY 2010 · €110B BAILOUT
          </text>
        </g>

        {/* X-Axis Years */}
        {[2008, 2009, 2010, 2011, 2012].map((yr) => (
          <text key={yr} x={xR(yr)} y={rBase + 40} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            {yr}
          </text>
        ))}

        <BottomTakeaway
          text="At 35% interest, Greece was locked out of markets — triggering a €110B rescue."
          tone={C.oxblood}
          progress={bailIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: EuroAct4DoomLoop — Animated Circular Doom Loop + Contagion Bar Chart
// ============================================================================
export const EuroAct4DoomLoop: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLoop = trig(wordTimings, "doom", fps, 6.5, 0.25);
  const fCrash = trig(wordTimings, "crashed", fps, 14.0, 0.25);
  const fContagion = trig(wordTimings, "seven percent", fps, 28.0, 0.25);
  const fItaly = trig(wordTimings, "two trillion", fps, 36.0, 0.25);

  const loopIn = clamp01(pop(frame, fLoop, fps, 140));
  const crashIn = clamp01(pop(frame, fCrash, fps, 130));
  const contagionIn = clamp01(pop(frame, fContagion, fps, 130));
  const italyIn = clamp01(pop(frame, fItaly, fps, 145));

  // Contagion horizontal bar ladder (peak 2011-12 yields)
  const bars = [
    { name: "Germany", pct: 1.8, label: "1.8%", fill: C.forest, w: 68 },
    { name: "Italy", pct: 7.2, label: "7.2%", fill: C.brass, w: 230, tag: "€2T DEBT!" },
    { name: "Spain", pct: 7.5, label: "7.5%", fill: C.brass, w: 242 },
    { name: "Portugal", pct: 14.0, label: "14%", fill: C.oxblood, w: 390 },
    { name: "Greece", pct: 35.0, label: "35%+", fill: "#7F1D1D", w: 545 },
  ];

  return (
    <WideMarginalStage
      chapter="04 · THE DOOM LOOP"
      headline="How a 2% Economy Threatened All of Europe"
      yearPill="2010 – 2012"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: ANIMATED SOVEREIGN-BANK DOOM LOOP DIAGRAM              */}
        {/* ============================================================ */}
        <text x="455" y="50" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
          THE SOVEREIGN–BANK DOOM LOOP
        </text>

        {/* Top Node: National Government */}
        <g opacity={Math.max(0.3, loopIn)}>
          <rect x="295" y="84" width="320" height="122" rx="24" fill="#FFFDF9" stroke={C.ink} strokeWidth="4.5" />
          <text x="455" y="138" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
            Government
          </text>
          <text x="455" y="176" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            ISSUES PUBLIC BONDS
          </text>
        </g>

        {/* Bottom Node: Local Banks */}
        <g opacity={Math.max(0.3, loopIn)}>
          <rect x="295" y="492" width="320" height="122" rx="24" fill="#FFFDF9" stroke={C.ink} strokeWidth="4.5" />
          <text x="455" y="546" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
            Local Banks
          </text>
          <text x="455" y="584" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.slate}>
            HOLD HUGE BOND PILES
          </text>
        </g>

        {/* Sweeping Curved Arrow 1 (Right side: Gov -> Banks) */}
        <g opacity={crashIn}>
          <path
            d="M 630 165 C 765 225, 765 465, 632 535"
            fill="none"
            stroke={C.oxblood}
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path d="M 656 508 L 626 538 L 668 548" fill="none" stroke={C.oxblood} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="646" y="314" width="212" height="72" rx="14" fill="#FBEAEA" stroke={C.oxblood} strokeWidth="3.5" />
          <text x="752" y="346" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            1 · BONDS CRASH
          </text>
          <text x="752" y="372" textAnchor="middle" fontFamily={FONT_BODY} fontSize="19" fontWeight="700" fill={C.ink}>
            Banks lose billions
          </text>
        </g>

        {/* Sweeping Curved Arrow 2 (Left side: Banks -> Gov) */}
        <g opacity={crashIn}>
          <path
            d="M 280 535 C 145 465, 145 225, 278 165"
            fill="none"
            stroke={C.brass}
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path d="M 254 192 L 284 162 L 242 152" fill="none" stroke={C.brass} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="46" y="314" width="218" height="72" rx="14" fill="#FEF3C7" stroke={C.brass} strokeWidth="3.5" />
          <text x="155" y="346" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brass}>
            2 · BANK BAILOUT
          </text>
          <text x="155" y="372" textAnchor="middle" fontFamily={FONT_BODY} fontSize="19" fontWeight="700" fill={C.ink}>
            Gov debt explodes
          </text>
        </g>

        {/* Center Pulsing Doom Loop Badge */}
        <g opacity={crashIn}>
          <circle cx="455" cy="350" r="88" fill={C.oxblood} stroke={C.ink} strokeWidth="5" />
          <text x="455" y="344" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
            DOOM
          </text>
          <text x="455" y="382" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FEF3C7">
            LOOP
          </text>
        </g>

        {/* Divider */}
        <line x1="904" y1="54" x2="904" y2="635" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: CONTAGION HORIZONTAL BAR LADDER (2011–12 PEAK RATES)  */}
        {/* ============================================================ */}
        <text x="955" y="50" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          CONTAGION: PEAK BORROWING RATES
        </text>

        <g opacity={Math.max(0.22, contagionIn)}>
          {bars.map((b, idx) => {
            const y = 104 + idx * 104;
            const bw = b.w * Math.max(0.12, contagionIn);
            return (
              <g key={b.name}>
                <text x="1095" y={y + 42} textAnchor="end" fontFamily={FONT_BODY} fontSize="28" fontWeight="900" fill={C.ink}>
                  {b.name}
                </text>
                <rect x="1115" y={y + 6} width={bw} height="56" rx="14" fill={b.fill} stroke={C.ink} strokeWidth="3.5" />
                <text x={1115 + bw + 18} y={y + 44} fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill={b.fill}>
                  {b.label}
                </text>
                {b.tag && italyIn > 0.1 && (
                  <g opacity={italyIn}>
                    <rect x="1450" y={y + 8} width="230" height="52" rx="12" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
                    <text x="1565" y={y + 42} textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                      TOO BIG TO BAIL
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        <BottomTakeaway
          text="Greece was 2% of Europe — Italy's €2T debt was too big for any rescue fund to save."
          tone={C.oxblood}
          progress={italyIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 5: EuroAct5AusterityTrap — Animated Fraction Metaphor + GDP vs Debt Chart
// ============================================================================
export const EuroAct5AusterityTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFrac = trig(wordTimings, "fraction", fps, 10.0, 0.25);
  const fShrink = trig(wordTimings, "twenty-five", fps, 24.0, 0.25);
  const fRatio = trig(wordTimings, "one-seventy-nine", fps, 36.0, 0.25);

  const fracIn = clamp01(pop(frame, fFrac, fps, 140));
  const shrinkIn = clamp01(pop(frame, fShrink, fps, 95));
  const ratioIn = clamp01(pop(frame, fRatio, fps, 110));

  // Animated denominator width shrinking visually by 25%!
  const denomW = interpolate(shrinkIn, [0, 1], [440, 310]);
  const numerW = interpolate(shrinkIn, [0, 1], [440, 415]);

  // Right dual-trend chart (2008..2014)
  const xG = (yr: number) => 830 + ((yr - 2008) / 6) * 810;
  // Top panel inside right: Debt-to-GDP (100% -> 185%, y: 95..325)
  const yDebt = (pct: number) => 325 - ((pct - 100) / 85) * 215;
  // Bottom panel inside right: Greek Economy GDP Index (100 -> 70, y: 390..610)
  const yGdp = (idx: number) => 395 + ((100 - idx) / 30) * 195;

  const debtPts: Array<[number, number]> = [
    [2008, 109],
    [2009, 127],
    [2010, 146],
    [2011, 172],
    [2012, 160],
    [2013, 177],
    [2014, 179],
  ];
  const gdpPts: Array<[number, number]> = [
    [2008, 100],
    [2009, 96],
    [2010, 90],
    [2011, 82],
    [2012, 76],
    [2013, 74],
    [2014, 75],
  ];

  const debtClipW = interpolate(ratioIn, [0, 1], [0, 840]);
  const gdpClipW = interpolate(shrinkIn, [0, 1], [0, 840]);

  return (
    <WideMarginalStage
      chapter="05 · THE AUSTERITY TRAP"
      headline="Why Spending Cuts Made Greece's Debt Ratio Worse"
      yearPill="2008 – 2014"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="euroAct5DebtClip">
            <rect x="820" y="60" width={debtClipW} height="300" />
          </clipPath>
          <clipPath id="euroAct5GdpClip">
            <rect x="820" y="365" width={gdpClipW} height="270" />
          </clipPath>
        </defs>

        {/* ============================================================ */}
        {/* LEFT: GIANT ANIMATED FRACTION (DEBT ÷ SHRINKING ECONOMY)     */}
        {/* ============================================================ */}
        <text x="390" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          THE SIMPLE FRACTION PROBLEM
        </text>

        <g opacity={Math.max(0.28, fracIn)}>
          {/* Numerator: DEBT */}
          <rect
            x={390 - numerW / 2}
            y="126"
            width={numerW}
            height="120"
            rx="22"
            fill={C.slate}
            stroke={C.ink}
            strokeWidth="4.5"
          />
          <text x="390" y="198" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            TOTAL DEBT
          </text>

          {/* Giant Fraction Bar */}
          <line x1="120" y1="296" x2="660" y2="296" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />

          {/* Denominator: ECONOMY (GDP) — VISUALLY SHRINKS BY 25%! */}
          <rect
            x={390 - denomW / 2}
            y="344"
            width={denomW}
            height="120"
            rx="22"
            fill={shrinkIn > 0.15 ? C.oxblood : C.forest}
            stroke={C.ink}
            strokeWidth="4.5"
          />
          <text x="390" y="408" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={shrinkIn > 0.15 ? "42" : "48"} fontWeight="900" fill="#FFFDF9">
            ECONOMY
          </text>
          {shrinkIn > 0.2 && (
            <text x="390" y="444" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill="#FEF3C7">
              SHRINKS −25%!
            </text>
          )}

          {/* Compression arrows squeezing denominator inward */}
          {shrinkIn > 0.15 && (
            <g opacity={shrinkIn}>
              <path d="M 116 404 L 204 404 M 184 386 L 208 404 L 184 422" fill="none" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 664 404 L 576 404 M 596 386 L 572 404 L 596 422" fill="none" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}

          {/* Result Badge underneath fraction — generous width so = and ↑ never graze edges */}
          <g opacity={ratioIn} transform={`translate(0, ${interpolate(ratioIn, [0, 1], [14, 0]).toFixed(1)})`}>
            <rect x="100" y="520" width="580" height="86" rx="22" fill="#FBEAEA" stroke={C.oxblood} strokeWidth="4.5" />
            <text x="390" y="574" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.oxblood}>
              = DEBT RATIO SURGES ↑
            </text>
          </g>
        </g>

        {/* Center Divider */}
        <line x1="744" y1="54" x2="744" y2="635" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: STACKED DUAL TREND GRAPHS (GREECE 2008–2014)          */}
        {/* ============================================================ */}
        {/* Top Graph: Debt-to-GDP Rising 109% -> 179% */}
        <text x="830" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
          GREEK DEBT-TO-GDP RATIO
        </text>
        <line x1="830" y1="325" x2="1655" y2="325" stroke={C.ink} strokeWidth="3.5" />
        <line x1="830" y1={yDebt(150)} x2="1655" y2={yDebt(150)} stroke="rgba(20,20,20,0.12)" strokeWidth="2" strokeDasharray="8 8" />

        <g clipPath="url(#euroAct5DebtClip)">
          <path
            d={debtPts.map(([yr, p], i) => `${i === 0 ? "M" : "L"} ${xG(yr).toFixed(1)} ${yDebt(p).toFixed(1)}`).join(" ")}
            fill="none"
            stroke={C.oxblood}
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g opacity={ratioIn}>
          <circle cx={xG(2008)} cy={yDebt(109)} r="9" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
          <text x={xG(2008) - 4} y={yDebt(109) - 28} fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill={C.muted}>109%</text>
          <circle cx={xG(2014)} cy={yDebt(179)} r="11" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x={xG(2014) - 16} y={yDebt(179) - 18} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill={C.oxblood}>179%</text>
        </g>

        {/* Bottom Graph: Greek Economy (GDP) Falling -25% */}
        <text x="830" y="378" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.slate} letterSpacing="0.08em">
          SIZE OF GREEK ECONOMY (GDP)
        </text>
        <line x1="830" y1="600" x2="1655" y2="600" stroke={C.ink} strokeWidth="4" />
        <line x1="830" y1={yGdp(100)} x2="1655" y2={yGdp(100)} stroke="rgba(20,20,20,0.12)" strokeWidth="2" strokeDasharray="8 8" />

        <g clipPath="url(#euroAct5GdpClip)">
          <path
            d={gdpPts.map(([yr, p], i) => `${i === 0 ? "M" : "L"} ${xG(yr).toFixed(1)} ${yGdp(p).toFixed(1)}`).join(" ")}
            fill="none"
            stroke={C.slate}
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g opacity={shrinkIn}>
          <circle cx={xG(2014)} cy={yGdp(75)} r="11" fill={C.slate} stroke={C.ink} strokeWidth="3.5" />
          <text x={xG(2014) - 16} y={yGdp(75) - 24} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill={C.slate}>−25% GDP</text>
          <text x={xG(2014) - 16} y={yGdp(75) + 32} textAnchor="end" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.oxblood}>27% UNEMPLOYMENT</text>
        </g>

        {/* X-Axis Years */}
        {[2008, 2010, 2012, 2014].map((yr) => (
          <text key={yr} x={xG(yr)} y="638" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            {yr}
          </text>
        ))}

        <BottomTakeaway
          text="Slashing budgets mid-crash shrank the economy faster than the debt — pushing the ratio up to 179%."
          tone={C.slate}
          progress={ratioIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 6: EuroAct6WhateverItTakes — Pull-Quote + ECB Shield + Yield Collapse Chart
// ============================================================================
export const EuroAct6WhateverItTakes: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fQuote = trig(wordTimings, "whatever", fps, 9.5, 0.25);
  const fPlunge = trig(wordTimings, "plunged", fps, 28.0, 0.25);
  const fZero = trig(wordTimings, "zero", fps, 36.0, 0.25);
  const fTake = trig(wordTimings, "takeaway", fps, 42.0, 0.25);

  const quoteIn = clamp01(pop(frame, fQuote, fps, 145));
  const plungeIn = clamp01(pop(frame, fPlunge, fps, 60));
  const zeroIn = clamp01(pop(frame, fZero, fps, 150));
  const takeIn = clamp01(pop(frame, fTake, fps, 130));

  // Right chart: Italy & Spain 10Y yields 2011..2014 (x=820..1650, baseY=590, 0%..8% -> 58px/%)
  const rBase = 590;
  const yY = (pct: number) => rBase - pct * 58;
  const xY = (yr: number) => 820 + ((yr - 2011) / 3.5) * 825;
  const speechX = xY(2012.56); // July 26, 2012

  // Reveal left half up to speech first, then collapse right after speech!
  const preSpeechW = speechX - 810;
  const clipW =
    plungeIn > 0.01
      ? interpolate(plungeIn, [0, 1], [preSpeechW, 855])
      : interpolate(clamp01(pop(frame, 4, fps, 70)), [0, 1], [0, preSpeechW]);

  const spainPts: Array<[number, number]> = [
    [2011.0, 5.4],
    [2011.6, 6.1],
    [2011.9, 6.5],
    [2012.3, 6.3],
    [2012.56, 7.5],
    [2012.8, 5.6],
    [2013.2, 4.7],
    [2013.8, 4.1],
    [2014.5, 2.3],
  ];
  const italyPts: Array<[number, number]> = [
    [2011.0, 4.8],
    [2011.6, 5.9],
    [2011.9, 7.2],
    [2012.3, 5.8],
    [2012.56, 6.6],
    [2012.8, 4.9],
    [2013.2, 4.4],
    [2013.8, 4.1],
    [2014.5, 2.4],
  ];
  const toYPath = (pts: Array<[number, number]>) =>
    pts.map(([yr, p], i) => `${i === 0 ? "M" : "L"} ${xY(yr).toFixed(1)} ${yY(p).toFixed(1)}`).join(" ");

  return (
    <WideMarginalStage
      chapter="06 · JULY 26, 2012"
      headline="Three Words That Saved the Euro"
      yearPill="2012 – 2014"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="euroAct6Clip">
            <rect x="810" y="70" width={clipW} height="540" />
          </clipPath>
        </defs>

        {/* ============================================================ */}
        {/* LEFT: EDITORIAL PULL-QUOTE + ECB SHIELD + €0 SPENT BADGE     */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.26, quoteIn)} transform={`translate(0, ${interpolate(quoteIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <text x="90" y="64" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.brass} letterSpacing="0.1em">
            MARIO DRAGHI · LONDON · JULY 26, 2012
          </text>

          {/* Giant Editorial Quote Block */}
          <rect x="86" y="92" width="640" height="248" rx="26" fill={C.ink} stroke={C.brass} strokeWidth="5" />
          <text x="406" y="196" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill="#FEF3C7">
            &ldquo;Whatever
          </text>
          <text x="406" y="280" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill={C.brassLight}>
            it takes.&rdquo;
          </text>

          {/* Illustrated ECB Backstop Shield */}
          <g transform="translate(96, 376)">
            <path
              d="M 70 8 L 134 30 L 134 86 C 134 132 70 166 70 166 C 70 166 6 132 6 86 L 6 30 Z"
              fill={C.forest}
              stroke={C.ink}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <text x="70" y="96" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FEF3C7">
              €
            </text>
            <text x="166" y="68" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
              Unlimited ECB Backstop
            </text>
            <text x="166" y="106" fontFamily={FONT_MONO} fontSize="21" fontWeight="800" fill={C.muted}>
              OMT BOND BUYING PLEDGE
            </text>
          </g>

          {/* Punchline €0 Spent Stamp */}
          <g opacity={zeroIn} transform={`translate(0, ${interpolate(zeroIn, [0, 1], [14, 0]).toFixed(1)})`}>
            <rect x="86" y="566" width="640" height="82" rx="20" fill="#E7F0EC" stroke={C.forest} strokeWidth="4.5" />
            <text x="122" y="618" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.forest}>
              EUROS ACTUALLY SPENT:
            </text>
            <text x="690" y="624" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="58" fontWeight="900" fill={C.forest}>
              €0
            </text>
          </g>
        </g>

        {/* ============================================================ */}
        {/* RIGHT: ITALY & SPAIN BOND YIELD COLLAPSE CHART               */}
        {/* ============================================================ */}
        <text x="820" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          SPAIN &amp; ITALY 10-YEAR RATES (%)
        </text>
        <g transform="translate(1395, 32)">
          <line x1="0" y1="14" x2="34" y2="14" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
          <text x="44" y="22" fontFamily={FONT_BODY} fontSize="22" fontWeight="800" fill={C.oxblood}>Spain</text>
          <line x1="138" y1="14" x2="172" y2="14" stroke={C.forest} strokeWidth="7" strokeLinecap="round" />
          <text x="182" y="22" fontFamily={FONT_BODY} fontSize="22" fontWeight="800" fill={C.forest}>Italy</text>
        </g>

        {/* Danger Zone tint above 6.5% */}
        <rect x="820" y={yY(8)} width="830" height={yY(6.5) - yY(8)} fill="#FBEAEA" opacity="0.8" rx="10" />
        <text x="1635" y={yY(7.35)} textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
          PANIC ZONE (7%+)
        </text>

        {/* Horizontal Y-Axis Gridlines */}
        {[0, 2, 4, 6, 8].map((val) => {
          const y = yY(val);
          return (
            <g key={val}>
              <line
                x1="820"
                y1={y}
                x2="1655"
                y2={y}
                stroke={val === 0 ? C.ink : "rgba(20,20,20,0.14)"}
                strokeWidth={val === 0 ? 4.5 : 2}
                strokeDasharray={val === 0 ? undefined : "10 8"}
              />
              <text x="802" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
                {val}%
              </text>
            </g>
          );
        })}

        {/* Vertical Speech Marker (July 26, 2012) */}
        <g opacity={quoteIn}>
          <line x1={speechX} y1="90" x2={speechX} y2={rBase} stroke={C.brass} strokeWidth="5" strokeDasharray="12 8" />
          <rect x={speechX - 116} y="82" width="232" height="44" rx="22" fill={C.brass} stroke={C.ink} strokeWidth="3" />
          <text x={speechX} y="112" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
            JUL 2012 · SPEECH
          </text>
        </g>

        {/* Animated Lines */}
        <g clipPath="url(#euroAct6Clip)">
          <path d={toYPath(spainPts)} fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d={toYPath(italyPts)} fill="none" stroke={C.forest} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Clean Unobstructed Callout Floating Above the Collapsed Rates */}
        <g opacity={plungeIn}>
          <circle cx={xY(2014.5)} cy={yY(2.3)} r="10" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <circle cx={xY(2014.5)} cy={yY(2.4)} r="10" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <line
            x1={xY(2014.5)}
            y1={yY(2.4) - 14}
            x2={xY(2014.5)}
            y2="310"
            stroke={C.forest}
            strokeWidth="3.5"
            strokeDasharray="6 6"
          />
          <rect x="1405" y="218" width="262" height="92" rx="18" fill="#E7F0EC" stroke={C.forest} strokeWidth="3.5" />
          <text x="1536" y="268" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="46" fontWeight="900" fill={C.forest}>
            &lt; 2.5%
          </text>
          <text x="1536" y="296" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.ink}>
            PANIC EVAPORATED
          </text>
        </g>

        {/* X-Axis Years */}
        {[2011, 2012, 2013, 2014].map((yr) => (
          <text key={yr} x={xY(yr)} y={rBase + 40} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            {yr}
          </text>
        ))}

        <BottomTakeaway
          text="Credibility defeated panic — yet 1 shared currency & 20 separate budgets still shape Europe today."
          tone={C.forest}
          progress={takeIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
