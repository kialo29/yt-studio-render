import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlockSlicerCard,
  C,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  HeroBannerCard,
  MarginalSceneProps,
  MetricCompareGrid,
  PlainEnglishDecoder,
  ThreePinGrid,
  WideMarginalStage,
  WhyItMatteredBar,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

const STAGE_COL: React.CSSProperties = {
  width: "100%",
  maxWidth: 1680,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const SHADOW_CARD: React.CSSProperties = {
  backgroundColor: C.card,
  borderRadius: 24,
  boxShadow: "10px 10px 0 rgba(20,20,20,0.11)",
};

function pop(frame: number, start: number, fps: number, stiffness = 148): number {
  return frame >= start
    ? clamp01(spring({ frame: frame - start, fps, config: { damping: 14, stiffness } }))
    : 0;
}

function easeInOut(frame: number, start: number, durationFrames: number): number {
  if (frame <= start) return 0;
  return interpolate(frame, [start, start + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
}

// ============================================================================
// ACT 1: FrAct1Paradox ("01 · THE HIGHEST-TAX PARADOX")
// Phase A (0s -> October@27.3s): 44% Tax Burden vs 52 Straight Deficit Years + 1974 Banner
// Phase B (October@27.3s -> end): 10Y OAT 5.0% Bond Yield Shock + Southern Europe Comparison
//         + 10-Block €100 Economy Slicer (44% Taxed vs 57% Spent) + Swap Slot
// ============================================================================
export const FrAct1Paradox: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFortyFour = trig(wordTimings, "forty-four", fps, 5.3, 0.25);
  const fFiftyTwo = trig(wordTimings, "fifty-two", fps, 11.5, 0.25);
  const f1974 = trig(wordTimings, "nineteen seventy-four", fps, 17.4, 0.25);
  const fOctober = trig(wordTimings, "October", fps, 27.3, 0.25);
  const fFivePct = trig(wordTimings, "five percent", fps, 34.7, 0.25);
  const fGreece = trig(wordTimings, "Greece", fps, 45.7, 0.25);
  const fWhyMatter = trig(wordTimings, "Why does that matter", fps, 50.9, 0.25);
  const fFiftySeven = trig(wordTimings, "fifty-seven", fps, 57.3, 0.25);

  const isPhaseB = frame >= fOctober;

  const fortyFourIn = pop(frame, fFortyFour, fps);
  const fiftyTwoIn = pop(frame, fFiftyTwo, fps);
  const nixonIn = pop(frame, f1974, fps);
  const phaseBIn = pop(frame, fOctober, fps, 136);
  const fivePctIn = pop(frame, fFivePct, fps);
  const greeceIn = pop(frame, fGreece, fps);
  const whyMatterIn = pop(frame, fWhyMatter, fps);
  const fiftySevenIn = pop(frame, fFiftySeven, fps);

  const curveDraw = easeInOut(frame, fOctober, Math.round(fps * 1.8));
  const peerBarAnim = easeInOut(frame, fGreece, Math.round(fps * 1.0));

  const headline = !isPhaseB
    ? frame >= f1974
      ? "No Balanced Budget Since 1974 — Yet Markets Shrugged"
      : frame >= fFiftyTwo
      ? "44% Tax Burden — And 52 Straight Years of Deficits"
      : "One of the Highest Tax Burdens in the Developed World"
    : frame >= fFiftySeven
    ? "44% Taxed vs. 57% Spent: A Permanent Structural Gap"
    : frame >= fWhyMatter
    ? "Why a 5% Yield Breaks France's Fiscal Math"
    : frame >= fGreece
    ? "France Now Borrows at Higher Rates Than Italy & Greece"
    : "October 2026: French 10-Year Yields Pierce 5.0%";

  const subline = !isPhaseB
    ? frame >= f1974
      ? "Five decades of unbroken deficits since Richard Nixon — financed cheaply until October 2026"
      : "France collects 44 cents of every euro produced, yet still runs a chronic budget shortfall"
    : frame >= fWhyMatter
    ? "When taxes already claim 44% of GDP and spending hits 57%, investors ask where the next euro comes from"
    : "Highest borrowing cost since 2002 — overtaking Spain, Portugal, Italy, and Greece";

  const yearPill = !isPhaseB
    ? frame >= f1974
      ? "LAST SURPLUS: 1974"
      : frame >= fFiftyTwo
      ? "52 DEFICIT YEARS"
      : "#2 IN OECD"
    : frame >= fFiftySeven
    ? "44% VS 57% GDP"
    : frame >= fGreece
    ? "ABOVE GREECE"
    : "OCT 2026 · 5.0%";

  const hideIdleSlot = Math.max(fivePctIn, whyMatterIn);

  // 10 × €10 visual blocks of a €100 French economy: 44% taxed vs 57% spent
  const economyBlocks = Array.from({ length: 10 }, (_, idx) => {
    if (idx < 4) {
      return {
        label: "€10 TAX",
        bg: C.forest,
        textColor: "#FFFDF9",
        borderColor: C.ink,
      };
    }
    if (idx === 4) {
      return {
        label: fiftySevenIn > 0.2 ? "€4T / €6D" : "€4 TAX",
        bg: fiftySevenIn > 0.2 ? C.brass : C.forestLight,
        textColor: "#FFFDF9",
        borderColor: C.ink,
      };
    }
    if (idx === 5) {
      return {
        label: fiftySevenIn > 0.2 ? "€7 GAP" : "SPEND",
        bg: fiftySevenIn > 0.2 ? C.oxblood : C.oxbloodSoft,
        textColor: fiftySevenIn > 0.2 ? "#FFFDF9" : C.oxblood,
        borderColor: C.ink,
      };
    }
    return {
      label: "PRIVATE",
      bg: C.paperWarm,
      textColor: C.muted,
      borderColor: C.border,
    };
  });

  // Yield chart points (2021 -> Oct 2026) inside SVG 760x195
  const yieldPoints: Array<{ x: number; y: number; label: string }> = [
    { x: 64, y: 158, label: "2021" },
    { x: 200, y: 118, label: "2022" },
    { x: 345, y: 98, label: "2023" },
    { x: 490, y: 92, label: "2024" },
    { x: 605, y: 78, label: "2025" },
    { x: 705, y: 34, label: "OCT 26" },
  ];
  const yieldPathD = yieldPoints
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");
  const totalYieldLen = 760;

  const peerCountries = [
    { name: "SPAIN", yieldStr: "3.7%", pct: 74, isFrance: false },
    { name: "PORTUGAL", yieldStr: "3.8%", pct: 76, isFrance: false },
    { name: "ITALY", yieldStr: "4.3%", pct: 86, isFrance: false },
    { name: "GREECE", yieldStr: "4.4%", pct: 88, isFrance: false },
    { name: "FRANCE (OAT)", yieldStr: "5.0%", pct: 100, isFrance: true },
  ];

  return (
    <WideMarginalStage
      chapter="01 · THE HIGHEST-TAX PARADOX"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 26 }}>
          <MetricCompareGrid
            minHeight={380}
            items={[
              {
                tag: "#2 HIGHEST TAX BURDEN IN THE OECD",
                title: "44% Tax Burden",
                highlight: "44¢ OF EVERY €1",
                highlightStyle: "stat",
                body: "The French state collects forty-four cents of every single euro produced across the economy — leaving almost no tax headroom.",
                footerPill: "NEAR-RECORD TAXATION · TOP OF DEVELOPED WORLD",
                tone: "brass",
                progress: Math.max(0.55, fortyFourIn),
              },
              {
                tag: "UNBROKEN RED INK SINCE NIXON",
                title: "52 Straight Deficits",
                highlight: "LAST BALANCED: 1974",
                highlightStyle: "stat",
                body: "France has not passed a single balanced budget since 1974, when Richard Nixon was still in the White House.",
                footerPill: "52 CONSECUTIVE DEFICIT YEARS · 1974 → 2026",
                tone: "danger",
                progress: Math.max(0.45, fiftyTwoIn),
              },
            ]}
          />

          <HeroBannerCard
            kicker="HALF A CENTURY OF SHORTFALLS · CHEAP BORROWING MASKED THE CRACKS"
            headline="Last Surplus: 1974 · Until October 2026"
            idleHeadline="Last Surplus: 1974 · Yet Investors Shrugged for Decades"
            badge={nixonIn > 0.2 ? "OCT 2026: BOND SHOCK" : "52 YEARS IN THE RED"}
            idleBadge="52 YEARS IN THE RED"
            tone={nixonIn > 0.2 ? "danger" : "brass"}
            progress={Math.max(0.35, nixonIn)}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 16, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Bond Yield Shock Panel */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.oxblood}`,
              padding: "18px 26px",
              display: "flex",
              gap: 28,
              alignItems: "stretch",
            }}
          >
            {/* Left: 10-Year OAT Yield Spike SVG */}
            <div style={{ flex: 1.15, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.oxblood,
                    letterSpacing: "0.07em",
                  }}
                >
                  FRENCH 10-YEAR OAT BOND YIELD
                </span>
                <span
                  style={{
                    padding: "5px 14px",
                    borderRadius: 9,
                    backgroundColor: fivePctIn > 0.2 ? C.oxblood : C.brass,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    opacity: Math.max(0.4, fivePctIn),
                  }}
                >
                  5.0% · HIGHEST SINCE 2002
                </span>
              </div>

              <svg
                width="100%"
                height={196}
                viewBox="0 0 760 196"
                style={{ display: "block", marginTop: 6 }}
              >
                {/* Horizontal reference gridlines */}
                {[
                  { y: 160, lbl: "0%" },
                  { y: 120, lbl: "2%" },
                  { y: 80, lbl: "3.5%" },
                  { y: 40, lbl: "5.0%" },
                ].map((g) => (
                  <g key={g.lbl}>
                    <line
                      x1={52}
                      y1={g.y}
                      x2={730}
                      y2={g.y}
                      stroke={g.lbl === "5.0%" ? C.oxblood : C.border}
                      strokeWidth={g.lbl === "5.0%" ? 2.5 : 1.2}
                      strokeDasharray={g.lbl === "5.0%" ? "9 7" : undefined}
                    />
                    <text
                      x={44}
                      y={g.y + 5}
                      textAnchor="end"
                      fill={g.lbl === "5.0%" ? C.oxblood : C.muted}
                      fontFamily={FONT_MONO}
                      fontSize={13}
                      fontWeight={800}
                    >
                      {g.lbl}
                    </text>
                  </g>
                ))}

                {/* Animated yield line */}
                <path
                  d={yieldPathD}
                  fill="none"
                  stroke={C.oxblood}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={totalYieldLen}
                  strokeDashoffset={totalYieldLen * (1 - curveDraw)}
                />

                {/* X-axis year labels */}
                {yieldPoints.map((pt) => (
                  <text
                    key={pt.label}
                    x={pt.x}
                    y={184}
                    textAnchor="middle"
                    fill={pt.label === "OCT 26" ? C.oxblood : C.muted}
                    fontFamily={FONT_MONO}
                    fontSize={13}
                    fontWeight={800}
                  >
                    {pt.label}
                  </text>
                ))}

                {/* 5.0% Peak dot & callout */}
                {curveDraw > 0.82 && (
                  <g opacity={Math.max(0.4, fivePctIn)}>
                    <circle
                      cx={705}
                      cy={34}
                      r={9}
                      fill={C.oxblood}
                      stroke={C.ink}
                      strokeWidth={2.5}
                    />
                    <rect
                      x={526}
                      y={8}
                      width={162}
                      height={30}
                      rx={8}
                      fill={C.oxblood}
                      stroke={C.ink}
                      strokeWidth={2}
                    />
                    <text
                      x={607}
                      y={28}
                      textAnchor="middle"
                      fill="#FFFDF9"
                      fontFamily={FONT_MONO}
                      fontSize={14}
                      fontWeight={900}
                    >
                      PIERCES 5.0%!
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Divider */}
            <div style={{ width: 2, backgroundColor: C.border }} />

            {/* Right: Southern Europe Yield Flip */}
            <div style={{ flex: 0.92, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.ink,
                    letterSpacing: "0.06em",
                  }}
                >
                  EUROZONE 10Y BORROWING COST
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 8,
                    backgroundColor: greeceIn > 0.2 ? C.oxbloodSoft : C.paperWarm,
                    color: greeceIn > 0.2 ? C.oxblood : C.muted,
                    border: `2px solid ${greeceIn > 0.2 ? C.oxblood : C.border}`,
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  OVERTAKES SOUTH
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                {peerCountries.map((row) => {
                  const barPct = row.isFrance
                    ? row.pct * Math.max(0.25, curveDraw)
                    : row.pct * Math.max(0.35, peerBarAnim);
                  return (
                    <div
                      key={row.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        opacity: row.isFrance ? 1 : Math.max(0.35, greeceIn),
                      }}
                    >
                      <div
                        style={{
                          width: 138,
                          fontFamily: FONT_MONO,
                          fontSize: 15,
                          fontWeight: 900,
                          color: row.isFrance ? C.oxblood : C.ink,
                        }}
                      >
                        {row.name}
                      </div>
                      <div
                        style={{
                          flex: 1,
                          height: 24,
                          borderRadius: 8,
                          backgroundColor: C.paperWarm,
                          border: `1.5px solid ${row.isFrance ? C.oxblood : C.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${barPct}%`,
                            height: "100%",
                            backgroundColor: row.isFrance ? C.oxblood : C.slate,
                            borderRadius: 6,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          width: 58,
                          textAlign: "right",
                          fontFamily: FONT_MONO,
                          fontSize: 16,
                          fontWeight: 900,
                          color: row.isFrance ? C.oxblood : C.muted,
                        }}
                      >
                        {row.yieldStr}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 10-Block €100 Economy Slicer: 44% Taxed vs 57% Spent */}
          <BlockSlicerCard
            title="EVERY €100 OF FRENCH GDP · 10 × €10 BLOCKS (44% TAXED VS 57% SPENT)"
            rightBadge={fiftySevenIn > 0.2 ? "57% SPENT → STRUCTURAL GAP" : "44% TAXED · 57% SPENT"}
            rightTone="danger"
            blockHeight={62}
            blocks={economyBlocks}
            leftLegend="44% COLLECTED IN TAXES (€44 OF €100)"
            rightLegend="57% SPENT BY STATE → PERMANENT DEFICIT GAP"
          />

          {/* Pre-reserved bottom swap slot: hint -> BUDGET DEFICIT decoder -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
            {hideIdleSlot < 0.8 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px dashed ${C.border}`,
                  borderRadius: 18,
                  padding: "18px 30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - hideIdleSlot * 2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  THE FISCAL PARADOX
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Near-maximum taxation still leaves a double-digit gap to public spending
                </span>
              </div>
            )}

            {whyMatterIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - whyMatterIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="BUDGET DEFICIT"
                  meaning="When a government spends more in a year than it collects in taxes — forcing it to borrow the gap from bond markets."
                  tone="danger"
                  progress={fivePctIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERS"
                text="When taxes already claim 44% of GDP and spending hits 57%, bond markets ask: where can the money come from next?"
                tone="danger"
                progress={whyMatterIn}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: FrAct2DebtClimb ("02 · FIFTY YEARS OF THE RATCHET")
// Phase A (0s -> Meanwhile@43.2s): Bespoke SVG 50-Year Debt-to-GDP Escalator Chart (1640x430)
//         + EU 60% Maastricht Ceiling + Shock Badges + Ratchet HeroBannerCard
// Phase B (Meanwhile@43.2s -> end): Neighbors Held the Line vs France #1 €3.6T
//         + Pre-reserved bottom swap slot (DEBT-TO-GDP RATIO -> WhyItMatteredBar)
// ============================================================================
export const FrAct2DebtClimb: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwenty = trig(wordTimings, "twenty percent", fps, 5.6, 0.25);
  const fFiftyNine = trig(wordTimings, "fifty-nine", fps, 12.4, 0.25);
  const fRatchet = trig(wordTimings, "ratchet effect", fps, 25.3, 0.25);
  const f2008 = trig(wordTimings, "two thousand and eight", fps, 28.4, 0.25);
  const fPandemic = trig(wordTimings, "pandemic's", fps, 31.6, 0.25);
  const fMeanwhile = trig(wordTimings, "Meanwhile", fps, 43.2, 0.25);
  const fSweden = trig(wordTimings, "Sweden", fps, 44.1, 0.25);
  const fFirstPlace = trig(wordTimings, "first place", fps, 52.9, 0.25);
  const fThreeSix = trig(wordTimings, "three point six", fps, 61.0, 0.25);
  const fSixty = trig(wordTimings, "sixty percent", fps, 68.1, 0.25);

  const isPhaseB = frame >= fMeanwhile;

  const twentyIn = pop(frame, fTwenty, fps);
  const fiftyNineIn = pop(frame, fFiftyNine, fps);
  const ratchetIn = pop(frame, fRatchet, fps);
  const crash2008In = pop(frame, f2008, fps);
  const euroCrisisIn = pop(frame, f2008 + Math.round(fps * 1.4), fps);
  const pandemicIn = pop(frame, fPandemic, fps);
  const energyIn = pop(frame, fPandemic + Math.round(fps * 3.0), fps);

  const phaseBIn = pop(frame, fMeanwhile, fps, 136);
  const swedenIn = pop(frame, fSweden, fps);
  const firstPlaceIn = pop(frame, fFirstPlace, fps);
  const threeSixIn = pop(frame, fThreeSix, fps);
  const sixtyIn = pop(frame, fSixty, fps);

  const headline = !isPhaseB
    ? frame >= fPandemic
      ? '"Whatever It Costs" Pushed French Debt Past 115% of GDP'
      : frame >= fRatchet
      ? "The Ratchet Effect: Debt Jumps in Crises, Never Drops Back"
      : frame >= fFiftyNine
      ? "2001 Euro Launch: France and Germany Started Even at 59%"
      : "1980: France Started With Debt at Just 20% of GDP"
    : frame >= fSixty
    ? "119% of GDP — Nearly Twice the EU's 60% Legal Ceiling"
    : frame >= fThreeSix
    ? "€3.6 Trillion in Debt: +€1.1T Added Since 2019 Alone"
    : frame >= fFirstPlace
    ? "France Climbed to #1 in Eurozone Nominal Debt"
    : "Neighbors Reined Spending In — France Kept Climbing";

  const subline = !isPhaseB
    ? frame >= fRatchet
      ? "Every shock lifted spending to a new floor while good years failed to bring the ratio back down"
      : "Half a century of one-way fiscal ratcheting turned a modest debt load into Europe's largest"
    : frame >= fThreeSix
    ? "Starting tied with Germany at 59% in 2001, fifty years of deficits doubled France's debt burden"
    : "Sweden slashed spending and Germany held its brake while Paris added over a trillion euros in six years";

  const yearPill = !isPhaseB
    ? frame >= fPandemic
      ? "2026 · 119% GDP"
      : frame >= f2008
      ? "CRISIS RATCHET"
      : frame >= fFiftyNine
      ? "2001 · TIED AT 59%"
      : "1980 · 20% DEBT"
    : frame >= fSixty
    ? "2× EU 60% LIMIT"
    : frame >= fThreeSix
    ? "€3.6 TRILLION"
    : "EUROPE DIVERGES";

  // Escalator chart coordinates inside viewBox 1640 x 430
  // Y-axis: 0% -> y=375, 130% -> y=50 (2.5 px per 1%)
  const yForPct = (pct: number) => 375 - pct * 2.5;
  const chartPts = [
    { year: "1980", pct: 20, x: 115, y: yForPct(20) },
    { year: "2001", pct: 59, x: 465, y: yForPct(59) },
    { year: "2008", pct: 69, x: 755, y: yForPct(69) },
    { year: "2012", pct: 91, x: 1000, y: yForPct(91) },
    { year: "2020", pct: 115, x: 1310, y: yForPct(115) },
    { year: "2026", pct: 119, x: 1545, y: yForPct(119) },
  ];

  // Smooth stage-by-stage line reveal synced to narration milestones
  const seg1 = easeInOut(frame, fTwenty, Math.round(fps * 1.4)); // up to 1980 -> 2001
  const seg2 = easeInOut(frame, fFiftyNine, Math.round(fps * 1.5)); // 2001 -> 2008
  const seg3 = easeInOut(frame, f2008, Math.round(fps * 1.6)); // 2008 -> 2012
  const seg4 = easeInOut(frame, fPandemic, Math.round(fps * 1.8)); // 2012 -> 2026
  const drawFraction = clamp01(0.08 + seg1 * 0.2 + seg2 * 0.22 + seg3 * 0.22 + seg4 * 0.28);

  const linePathD = chartPts
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaPathD = `${linePathD} L ${chartPts[chartPts.length - 1].x} 375 L ${chartPts[0].x} 375 Z`;
  const approxPathLen = 1620;
  const maastrichtY = yForPct(60);

  const hideIdleSlot = Math.max(firstPlaceIn, threeSixIn);

  return (
    <WideMarginalStage
      chapter="02 · FIFTY YEARS OF THE RATCHET"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 18 }}>
          {/* Bespoke 50-Year Debt-to-GDP Escalator Chart */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.ink}`,
              padding: "16px 18px 10px 18px",
            }}
          >
            <svg width="100%" height={430} viewBox="0 0 1640 430" style={{ display: "block" }}>
              {/* Subtle horizontal gridlines */}
              {[0, 30, 60, 90, 120].map((pct) => {
                const gy = yForPct(pct);
                const isCeiling = pct === 60;
                return (
                  <g key={pct}>
                    <line
                      x1={84}
                      y1={gy}
                      x2={1590}
                      y2={gy}
                      stroke={isCeiling ? C.oxblood : C.border}
                      strokeWidth={isCeiling ? 3.5 : 1.4}
                      strokeDasharray={isCeiling ? "14 9" : undefined}
                    />
                    <text
                      x={72}
                      y={gy + 6}
                      textAnchor="end"
                      fill={isCeiling ? C.oxblood : C.muted}
                      fontFamily={FONT_MONO}
                      fontSize={16}
                      fontWeight={900}
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {/* EU 60% Maastricht Ceiling Label Pill */}
              <g>
                <rect
                  x={1245}
                  y={maastrichtY - 17}
                  width={338}
                  height={34}
                  rx={10}
                  fill={C.oxblood}
                  stroke={C.ink}
                  strokeWidth={2}
                />
                <text
                  x={1414}
                  y={maastrichtY + 5}
                  textAnchor="middle"
                  fill="#FFFDF9"
                  fontFamily={FONT_MONO}
                  fontSize={15}
                  fontWeight={900}
                >
                  EU 60% MAASTRICHT CEILING
                </text>
              </g>

              {/* Soft shaded area clipped by reveal width */}
              <defs>
                <clipPath id="frDebtRevealClip">
                  <rect x={84} y={0} width={1510 * drawFraction} height={430} />
                </clipPath>
              </defs>
              <path d={areaPathD} fill={C.oxbloodSoft} clipPath="url(#frDebtRevealClip)" />

              {/* Escalator Debt Line */}
              <path
                d={linePathD}
                fill="none"
                stroke={C.oxblood}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={approxPathLen}
                strokeDashoffset={approxPathLen * (1 - drawFraction)}
              />

              {/* X-axis year ticks */}
              {chartPts.map((pt) => (
                <g key={pt.year}>
                  <line x1={pt.x} y1={375} x2={pt.x} y2={385} stroke={C.ink} strokeWidth={2} />
                  <text
                    x={pt.x}
                    y={412}
                    textAnchor="middle"
                    fill={C.ink}
                    fontFamily={FONT_MONO}
                    fontSize={17}
                    fontWeight={900}
                  >
                    {pt.year}
                  </text>
                </g>
              ))}

              {/* 1980: 20% Badge */}
              <g opacity={Math.max(0.45, twentyIn)}>
                <circle cx={115} cy={yForPct(20)} r={9} fill={C.forest} stroke={C.ink} strokeWidth={2.5} />
                <rect x={92} y={yForPct(20) - 56} width={166} height={38} rx={10} fill={C.forest} stroke={C.ink} strokeWidth={2} />
                <text x={175} y={yForPct(20) - 32} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_MONO} fontSize={16} fontWeight={900}>
                  1980: 20%
                </text>
              </g>

              {/* 2001 Euro Entry: 59% Tied with Germany */}
              <g opacity={fiftyNineIn}>
                <circle cx={465} cy={yForPct(59)} r={9} fill={C.brass} stroke={C.ink} strokeWidth={2.5} />
                <rect x={305} y={yForPct(59) - 72} width={320} height={52} rx={11} fill={C.brass} stroke={C.ink} strokeWidth={2.2} />
                <text x={465} y={yForPct(59) - 49} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_MONO} fontSize={15} fontWeight={900}>
                  2001 EURO ENTRY: 59%
                </text>
                <text x={465} y={yForPct(59) - 29} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_MONO} fontSize={13} fontWeight={800}>
                  TIED WITH GERMANY!
                </text>
              </g>

              {/* 2008 Crash: 69% */}
              <g opacity={crash2008In}>
                <circle cx={755} cy={yForPct(69)} r={9} fill={C.oxblood} stroke={C.ink} strokeWidth={2.5} />
                <rect x={645} y={yForPct(69) - 62} width={220} height={42} rx={10} fill={C.card} stroke={C.oxblood} strokeWidth={2.5} />
                <text x={755} y={yForPct(69) - 36} textAnchor="middle" fill={C.oxblood} fontFamily={FONT_MONO} fontSize={15} fontWeight={900}>
                  2008 CRASH: 69%
                </text>
              </g>

              {/* 2012 Euro Crisis: 91% */}
              <g opacity={euroCrisisIn}>
                <circle cx={1000} cy={yForPct(91)} r={9} fill={C.oxblood} stroke={C.ink} strokeWidth={2.5} />
                <rect x={866} y={yForPct(91) - 62} width={268} height={42} rx={10} fill={C.card} stroke={C.oxblood} strokeWidth={2.5} />
                <text x={1000} y={yForPct(91) - 36} textAnchor="middle" fill={C.oxblood} fontFamily={FONT_MONO} fontSize={15} fontWeight={900}>
                  2012 EURO CRISIS: 91%
                </text>
              </g>

              {/* 2020 COVID "Whatever It Costs": 115% */}
              <g opacity={pandemicIn}>
                <circle cx={1310} cy={yForPct(115)} r={10} fill={C.oxblood} stroke={C.ink} strokeWidth={2.5} />
                <rect x={1126} y={14} width={356} height={54} rx={12} fill={C.oxblood} stroke={C.ink} strokeWidth={2.5} />
                <text x={1304} y={37} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_MONO} fontSize={15} fontWeight={900}>
                  2020 COVID · &quot;WHATEVER IT COSTS&quot;
                </text>
                <text x={1304} y={57} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_MONO} fontSize={14} fontWeight={800}>
                  SURGES TO 115% OF GDP
                </text>
              </g>

              {/* 2022 Energy Shock + 2026: 119% */}
              <g opacity={energyIn}>
                <circle cx={1545} cy={yForPct(119)} r={11} fill={C.oxblood} stroke={C.ink} strokeWidth={3} />
                <rect x={1418} y={yForPct(119) + 22} width={182} height={52} rx={11} fill={C.ink} stroke={C.oxblood} strokeWidth={2.5} />
                <text x={1509} y={yForPct(119) + 45} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_MONO} fontSize={16} fontWeight={900}>
                  2026: 119%
                </text>
                <text x={1509} y={yForPct(119) + 64} textAnchor="middle" fill={C.brassLight} fontFamily={FONT_MONO} fontSize={12} fontWeight={800}>
                  + ENERGY SHOCK
                </text>
              </g>
            </svg>
          </div>

          <HeroBannerCard
            kicker="THE RATCHET EFFECT · 1980 → 2026"
            headline="Spending Jumps in Every Crisis — Never Drops Back in Booms"
            idleHeadline="Every Crisis Lifts the Floor — Good Years Never Rewind It"
            badge={ratchetIn > 0.2 ? "20% → 119% OF GDP" : "ONE-WAY CLIMB"}
            idleBadge="ONE-WAY CLIMB"
            tone={ratchetIn > 0.2 ? "danger" : "brass"}
            progress={Math.max(0.35, ratchetIn)}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          <MetricCompareGrid
            minHeight={420}
            items={[
              {
                tag: "EUROPEAN PEERS · FISCAL DISCIPLINE",
                title: "Neighbors Held the Line",
                highlight: "SWEDEN: 63% → 49%",
                highlightStyle: "stat",
                body: "Sweden cut public spending from 63% down to 49% of GDP after its 1990s crisis, while Germany held firm to its fiscal rules.",
                footerPill: "CUT DEFICITS IN BOOMS · KEPT DEBT LOW",
                tone: "forest",
                progress: Math.max(0.5, swedenIn),
              },
              {
                tag: "#1 IN EUROZONE NOMINAL DEBT",
                title: "France Climbed to #1",
                highlight: "€3.6 TRILLION",
                highlightStyle: "stat",
                body: "+€1.1 trillion added since 2019 alone — pushing total debt to 119% of GDP, nearly twice the EU's 60% Maastricht limit.",
                footerPill: sixtyIn > 0.2 ? "119% OF GDP · 2× EU 60% LIMIT" : "+€1.1T ADDED SINCE 2019 ALONE",
                tone: "danger",
                progress: Math.max(0.45, firstPlaceIn),
              },
            ]}
          />

          {/* Pre-reserved bottom swap slot: hint -> DEBT-TO-GDP RATIO decoder -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
            {hideIdleSlot < 0.8 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px dashed ${C.border}`,
                  borderRadius: 18,
                  padding: "20px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - hideIdleSlot * 2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  THE 25-YEAR DIVERGENCE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Two eurozone peers started identical at 59% — only one let the ratchet run
                </span>
              </div>
            )}

            {threeSixIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - threeSixIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="DEBT-TO-GDP RATIO"
                  meaning="Total government debt divided by one year of national economic output — the yardstick lenders use to judge solvency."
                  tone="brass"
                  progress={firstPlaceIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERED"
                text="Starting equal to Germany in 2001 at 59%, France's spending ratchet doubled its debt to €3.6T — nearly twice the EU limit."
                tone="danger"
                progress={threeSixIn}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: FrAct3SpendingMachine ("03 · WHERE 57% OF GDP ACTUALLY GOES")
// Phase A (0s -> To fund@51.4s): 10 × €10 BlockSlicerCard breaking down €57 state spend
//         (€34 Social, €15 Public Services, €5.5 Subsidies, €2.5 Interest, €43 Private)
//         + 4 horizontal category cards lighting up in word sync
// Phase B (To fund@51.4s -> end): Maison Lumière Lyon Bakery SVG storefront + payslip wedge
//         side-by-side with MetricCompareGrid + Swap Slot (PRIMARY DEFICIT -> WhyItMatteredBar)
// ============================================================================
export const FrAct3SpendingMachine: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFiftySeven = trig(wordTimings, "fifty-seven", fps, 2.3, 0.25);
  const fMaison = trig(wordTimings, "Maison Lumière", fps, 17.9, 0.25);
  const fThirtyFour = trig(wordTimings, "thirty-four", fps, 22.6, 0.25);
  const fFifteen = trig(wordTimings, "Fifteen", fps, 34.6, 0.25);
  const fFiveHalf = trig(wordTimings, "Five and a half", fps, 42.0, 0.25);
  const fInterest = trig(wordTimings, "debt interest", fps, 46.5, 0.25);
  const fToFund = trig(wordTimings, "To fund", fps, 51.4, 0.25);
  const fStretched = trig(wordTimings, "stretched", fps, 64.3, 0.25);
  const fPrimary = trig(wordTimings, "primary deficit", fps, 70.7, 0.25);

  const isPhaseB = frame >= fToFund;

  const fiftySevenIn = pop(frame, fFiftySeven, fps);
  const maisonIn = pop(frame, fMaison, fps);
  const thirtyFourIn = pop(frame, fThirtyFour, fps);
  const fifteenIn = pop(frame, fFifteen, fps);
  const fiveHalfIn = pop(frame, fFiveHalf, fps);
  const interestIn = pop(frame, fInterest, fps);

  const phaseBIn = pop(frame, fToFund, fps, 136);
  const stretchedIn = pop(frame, fStretched, fps);
  const primaryIn = pop(frame, fPrimary, fps);

  const headline = !isPhaseB
    ? frame >= fInterest
      ? "Plus €2.50 in Debt Interest — Rising Every Single Year"
      : frame >= fFiveHalf
      ? "€5.50 for Business Subsidies & Public Investment"
      : frame >= fFifteen
      ? "€15 for Public Services & 35,000 Municipalities"
      : frame >= fThirtyFour
      ? "€34 of Every €100 Goes Straight to Social Protection"
      : frame >= fMaison
      ? "Follow €100 Through France — Starting at Maison Lumière"
      : "57% of France's Entire Economy Flows Through the State"
    : frame >= fPrimary
    ? "A Primary Deficit — In the Red Before Paying Any Interest"
    : frame >= fStretched
    ? "Record 57% Spending — Yet Stretched Hospitals & Schools"
    : "How Maison Lumière Pays for a 57%-of-GDP State";

  const subline = !isPhaseB
    ? frame >= fThirtyFour
      ? "Automatic social transfers claim over a third of GDP before a single school or hospital opens its doors"
      : "Out of every €100 produced in France, €57 is spent by government and €43 stays private"
    : frame >= fPrimary
    ? "Automatic transfers swallow every extra euro — leaving zero buffer for debt service"
    : "Steep employer charges hit Lyon's small businesses before a single worker receives net pay";

  const yearPill = !isPhaseB
    ? frame >= fInterest
      ? "€57 STATE / €100"
      : frame >= fFifteen
      ? "35,000 TOWNS"
      : frame >= fThirtyFour
      ? "€34 SOCIAL"
      : "57% OF GDP"
    : frame >= fPrimary
    ? "PRIMARY DEFICIT"
    : frame >= fStretched
    ? "SERVICE PARADOX"
    : "MAISON LUMIÈRE";

  // 10 × €10 blocks representing €100 French economy:
  // €34 Social (3.4 blocks), €15 Public (1.5 blocks), €5.5 Subsidies + €2.5 Interest = €8 (0.8 blocks) -> €57 total state, €43 private
  const spendingBlocks = [
    {
      label: thirtyFourIn > 0.2 ? "€10 SOC" : "€10 STATE",
      bg: thirtyFourIn > 0.2 ? C.forest : C.slate,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    },
    {
      label: thirtyFourIn > 0.2 ? "€10 SOC" : "€10 STATE",
      bg: thirtyFourIn > 0.2 ? C.forest : C.slate,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    },
    {
      label: thirtyFourIn > 0.2 ? "€10 SOC" : "€10 STATE",
      bg: thirtyFourIn > 0.2 ? C.forest : C.slate,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    },
    {
      label: fifteenIn > 0.2 ? "€4S · €6P" : thirtyFourIn > 0.2 ? "€4 SOC" : "€10 STATE",
      bg: thirtyFourIn > 0.2 ? C.forestLight : C.slate,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    },
    {
      label: fifteenIn > 0.2 ? "€9 PUB" : "€10 STATE",
      bg: fifteenIn > 0.2 ? C.brass : C.slate,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    },
    {
      label: interestIn > 0.2 ? "€5.5+€2.5" : fiveHalfIn > 0.2 ? "€5.5 SUB" : "€7 STATE",
      bg: interestIn > 0.2 ? C.oxblood : fiveHalfIn > 0.2 ? C.slate : C.muted,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    },
    { label: "PRIVATE", bg: C.paperWarm, textColor: C.muted, borderColor: C.border },
    { label: "PRIVATE", bg: C.paperWarm, textColor: C.muted, borderColor: C.border },
    { label: "PRIVATE", bg: C.paperWarm, textColor: C.muted, borderColor: C.border },
    { label: "PRIVATE", bg: C.paperWarm, textColor: C.muted, borderColor: C.border },
  ];

  const categories = [
    {
      amount: "€34",
      title: "Social Protection",
      detail: "Pensions, healthcare & welfare transfers — 60% of all public spend.",
      accent: C.forest,
      soft: C.forestSoft,
      prog: thirtyFourIn,
    },
    {
      amount: "€15",
      title: "Public Services",
      detail: "Schools, hospitals, policing & 35,000 municipalities across France.",
      accent: C.brass,
      soft: C.brassSoft,
      prog: fifteenIn,
    },
    {
      amount: "€5.5",
      title: "Subsidies & Invest",
      detail: "Business aid, energy credits, rail & public capital investment.",
      accent: C.slate,
      soft: "rgba(51, 65, 85, 0.10)",
      prog: fiveHalfIn,
    },
    {
      amount: "€2.5",
      title: "Debt Interest",
      detail: "Fastest-growing line item as cheap legacy debt rolls over at 5%.",
      accent: C.oxblood,
      soft: C.oxbloodSoft,
      prog: interestIn,
    },
  ];

  const hideIdleSlot = Math.max(stretchedIn, primaryIn);

  return (
    <WideMarginalStage
      chapter="03 · WHERE 57% OF GDP ACTUALLY GOES"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 18 }}>
          {/* Compact Maison Lumière Anchor Strip */}
          <div
            style={{
              width: "100%",
              backgroundColor: maisonIn > 0.2 ? C.brassSoft : C.paperWarm,
              border: `2.5px solid ${maisonIn > 0.2 ? C.brass : C.border}`,
              borderRadius: 16,
              padding: "12px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: Math.max(0.55, fiftySevenIn),
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: maisonIn > 0.2 ? C.brass : C.muted, letterSpacing: "0.07em" }}>
              {maisonIn > 0.2 ? "CASE STUDY · MAISON LUMIÈRE BAKERY (LYON)" : "FRANCE'S €100 ECONOMY · PUBLIC VS. PRIVATE SPLIT"}
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.ink }}>
              €57 GOVERNMENT SPENDING  ·  €43 PRIVATE ECONOMY
            </span>
          </div>

          <BlockSlicerCard
            title="EVERY €100 PRODUCED IN FRANCE · 10 × €10 VISUAL BLOCKS"
            rightBadge="5.7 BLOCKS = STATE SPEND"
            rightTone="danger"
            blockHeight={74}
            blocks={spendingBlocks}
            leftLegend="€34 SOCIAL + €15 SERVICES + €5.5 SUBSIDIES + €2.5 INTEREST = €57"
            rightLegend="€43 REMAINING PRIVATE ECONOMY"
          />

          {/* 4 Compact Horizontal Category Cards lighting up in exact word sync */}
          <div style={{ width: "100%", display: "flex", gap: 20, alignItems: "stretch" }}>
            {categories.map((cat) => {
              const active = cat.prog > 0.15;
              return (
                <div
                  key={cat.title}
                  style={{
                    ...SHADOW_CARD,
                    flex: 1,
                    minHeight: 226,
                    padding: "22px 24px",
                    border: `3.5px solid ${active ? cat.accent : C.border}`,
                    backgroundColor: active ? cat.soft : C.card,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: Math.max(0.32, cat.prog),
                    transform: `translateY(${interpolate(cat.prog, [0, 1], [14, 0]).toFixed(1)}px)`,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 42, fontWeight: 900, color: cat.accent, lineHeight: 1 }}>
                        {cat.amount}
                      </span>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: 8,
                          backgroundColor: cat.accent,
                          color: "#FFFDF9",
                          fontFamily: FONT_MONO,
                          fontSize: 13,
                          fontWeight: 900,
                        }}
                      >
                        OF €100
                      </span>
                    </div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                      {cat.title}
                    </div>
                  </div>
                  <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, lineHeight: 1.36, marginTop: 10 }}>
                    {cat.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 20, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Maison Lumière Storefront + Payslip Wedge side-by-side with MetricCompareGrid */}
          <div style={{ width: "100%", display: "flex", gap: 26, alignItems: "stretch" }}>
            {/* Left: Custom Clean SVG Maison Lumière Storefront Badge + Payslip Wedge */}
            <div
              style={{
                ...SHADOW_CARD,
                width: 430,
                flexShrink: 0,
                border: `3.5px solid ${C.brass}`,
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.brass, letterSpacing: "0.08em" }}>
                  LYON BAKERY · PAYSLIP WEDGE
                </div>

                {/* Clean Archival SVG Storefront Badge (zero blur / feTurbulence) */}
                <svg width="100%" height={154} viewBox="0 0 380 154" style={{ display: "block", marginTop: 10 }}>
                  {/* Storefront frame */}
                  <rect x={16} y={18} width={348} height={126} rx={14} fill={C.paperWarm} stroke={C.ink} strokeWidth={3} />
                  {/* Signboard */}
                  <rect x={44} y={8} width={292} height={32} rx={8} fill={C.forest} stroke={C.ink} strokeWidth={2.5} />
                  <text x={190} y={29} textAnchor="middle" fill="#FFFDF9" fontFamily={FONT_DISPLAY} fontSize={17} fontWeight={900}>
                    MAISON LUMIÈRE · LYON
                  </text>
                  {/* Striped Bakery Awning */}
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <rect
                      key={i}
                      x={26 + i * 41}
                      y={44}
                      width={41}
                      height={22}
                      fill={i % 2 === 0 ? C.brass : "#FFFDF9"}
                      stroke={C.ink}
                      strokeWidth={1.8}
                    />
                  ))}
                  {/* Display window & door */}
                  <rect x={40} y={76} width={174} height={54} rx={8} fill="#FFFDF9" stroke={C.ink} strokeWidth={2.2} />
                  {/* Stylized Baguette & Croissant silhouettes */}
                  <rect x={60} y={96} width={66} height={14} rx={7} fill={C.brass} stroke={C.ink} strokeWidth={1.8} transform="rotate(-12 93 103)" />
                  <circle cx={166} cy={104} r={14} fill={C.brassLight} stroke={C.ink} strokeWidth={1.8} />
                  <rect x={238} y={76} width={96} height={68} rx={6} fill={C.forestSoft} stroke={C.ink} strokeWidth={2.2} />
                  <circle cx={254} cy={112} r={4} fill={C.ink} />
                  <text x={286} y={102} textAnchor="middle" fill={C.forest} fontFamily={FONT_MONO} fontSize={11} fontWeight={900}>
                    OUVERT
                  </text>
                </svg>
              </div>

              {/* Payslip Wedge Visual Breakdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.ink }}>
                  ONE BAKER&apos;S MONTHLY COST BREAKDOWN
                </div>

                {[
                  { label: "EMPLOYER COST", val: "100%", w: 100, color: C.ink },
                  { label: "EMPLOYER + PAYROLL", val: "−46%", w: 46, color: C.oxblood },
                  { label: "NET TAKE-HOME", val: "54%", w: 54, color: C.forest },
                ].map((bar) => (
                  <div key={bar.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900 }}>
                      <span style={{ color: bar.color }}>{bar.label}</span>
                      <span style={{ color: bar.color }}>{bar.val}</span>
                    </div>
                    <div style={{ height: 14, borderRadius: 6, backgroundColor: C.paperWarm, border: `1.5px solid ${C.border}`, overflow: "hidden" }}>
                      <div style={{ width: `${bar.w}%`, height: "100%", backgroundColor: bar.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: MetricCompareGrid */}
            <div style={{ flex: 1 }}>
              <MetricCompareGrid
                minHeight={430}
                maxWidth={1224}
                items={[
                  {
                    tag: "MAISON LUMIÈRE · PAYSLIP WEDGE",
                    title: "Steep Employer Charges",
                    highlight: "HEAVIEST PAYROLL WEDGE",
                    highlightStyle: "pill",
                    body: "Before a Lyon baker takes home net pay, steep employer and social charges siphon off nearly half of total labor cost.",
                    footerPill: "SMALL FIRMS CARRY THE 57% STATE",
                    tone: "brass",
                    progress: Math.max(0.6, phaseBIn),
                  },
                  {
                    tag: "THE PUBLIC SERVICE PARADOX",
                    title: "Stretched Services",
                    highlight: "57% GDP · STILL STRAINED",
                    highlightStyle: "pill",
                    body: "Despite record spending, hospitals and schools feel stretched — because automatic cash transfers eat most of the budget.",
                    footerPill: "TRANSFERS CROWD OUT CORE SERVICES",
                    tone: "danger",
                    progress: Math.max(0.45, stretchedIn),
                  },
                ]}
              />
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: hint -> PRIMARY DEFICIT decoder -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
            {hideIdleSlot < 0.8 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px dashed ${C.border}`,
                  borderRadius: 18,
                  padding: "20px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - hideIdleSlot * 2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  THE BUDGET SQUEEZE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Heavy payroll taxes fund automatic payouts — yet still leave a deficit
                </span>
              </div>
            )}

            {primaryIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - primaryIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="PRIMARY DEFICIT"
                  meaning="Spending more than tax revenue on everyday programs even BEFORE paying a single cent of interest on the national debt."
                  tone="brass"
                  progress={stretchedIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERS"
                text="Automatic transfers swallow every extra euro — leaving France in deficit even before paying a single cent of interest."
                tone="danger"
                progress={primaryIn}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: FrAct4PensionTimebomb ("04 · THE PAY-AS-YOU-GO PENSION TRAP")
// Phase A (0s -> relay race@35.9s): ThreePinGrid comparing Public Pensions % of GDP
//         (France 13.4%, Germany 10.8%, US 7.3%) + Private Funds < 0.5% HeroBannerCard
// Phase B (relay race@35.9s -> end): Generational Relay Race (Baker -> WIRED THIS FRIDAY -> Retiree)
//         + Demographic Flip (4:1 -> 40/100 -> 53/100) + Political Reversal Banner (62->64 PAUSED 2026)
//         + Pre-reserved bottom swap slot (PAY-AS-YOU-GO (PAYG) -> WhyItMatteredBar)
// ============================================================================
export const FrAct4PensionTimebomb: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThirteen = trig(wordTimings, "thirteen", fps, 8.5, 0.25);
  const fGermany = trig(wordTimings, "Germany", fps, 14.9, 0.25);
  const fAmerica = trig(wordTimings, "America", fps, 17.3, 0.25);
  const fPayg = trig(wordTimings, "pay-as-you-go", fps, 27.9, 0.25);
  const fRelay = trig(wordTimings, "relay race", fps, 35.9, 0.25);
  const fFourWorkers = trig(wordTimings, "four workers", fps, 48.5, 0.25);
  const fFortySeniors = trig(wordTimings, "forty seniors", fps, 55.9, 0.25);
  const fFiftyThree = trig(wordTimings, "fifty-three", fps, 61.8, 0.25);
  const fSixtyTwo = trig(wordTimings, "sixty-two", fps, 69.4, 0.25);
  const fPause = trig(wordTimings, "pause", fps, 75.0, 0.25);

  const isPhaseB = frame >= fRelay;

  const thirteenIn = pop(frame, fThirteen, fps);
  const germanyIn = pop(frame, fGermany, fps);
  const americaIn = pop(frame, fAmerica, fps);
  const paygIn = pop(frame, fPayg, fps);

  const phaseBIn = pop(frame, fRelay, fps, 136);
  const fourWorkersIn = pop(frame, fFourWorkers, fps);
  const fortySeniorsIn = pop(frame, fFortySeniors, fps);
  const fiftyThreeIn = pop(frame, fFiftyThree, fps);
  const sixtyTwoIn = pop(frame, fSixtyTwo, fps);
  const pauseIn = pop(frame, fPause, fps);

  const bar1960Anim = easeInOut(frame, fFourWorkers, Math.round(fps * 0.9));
  const bar2024Anim = easeInOut(frame, fFortySeniors, Math.round(fps * 0.9));
  const bar2054Anim = easeInOut(frame, fFiftyThree, Math.round(fps * 0.9));

  const headline = !isPhaseB
    ? frame >= fPayg
      ? "Under 0.5% Private Pension Funds — Almost 100% State-Run"
      : frame >= fAmerica
      ? "France Spends Nearly Twice America's Share on Public Pensions"
      : frame >= fThirteen
      ? "Public Cash Pensions Alone Claim 13.4% of French GDP"
      : "The Largest Single Commitment Inside France's Budget"
    : frame >= fPause
    ? "2026: Pension Reform Paused — The Math Hits Bond Markets"
    : frame >= fSixtyTwo
    ? "Raising Retirement From 62 to 64 Triggered a Political Storm"
    : frame >= fFiftyThree
    ? "By 2054: 53 Seniors for Every 100 Working-Age Adults"
    : frame >= fFortySeniors
    ? "From 4 Workers Per Retiree to 40 Seniors Per 100 Today"
    : "A Generational Relay Race — With No Saved Vault";

  const subline = !isPhaseB
    ? frame >= fPayg
      ? "Unlike the US or Netherlands, French retirees have virtually no private capital pools — the state pays directly"
      : "Public pension checks absorb more than one euro in every eight produced across the French economy"
    : frame >= fPause
    ? "When demography tightens a pay-as-you-go system and politics pauses reform, yields price the gap"
    : "Today's payroll taxes wire directly to today's retirees — turning demographics into fiscal destiny";

  const yearPill = !isPhaseB
    ? frame >= fPayg
      ? "< 0.5% PRIVATE"
      : frame >= fThirteen
      ? "13.4% OF GDP"
      : "PUBLIC PENSIONS"
    : frame >= fPause
    ? "2026 · PAUSED"
    : frame >= fSixtyTwo
    ? "AGE 62 → 64"
    : frame >= fFiftyThree
    ? "2054 · 53 / 100"
    : "PAY-AS-YOU-GO";

  const hideIdleSlot = Math.max(fourWorkersIn, pauseIn);

  const demoRows = [
    {
      era: "1960s GOLDEN ERA",
      ratio: "4:1 WORKERS (25 / 100)",
      pct: 47,
      anim: bar1960Anim,
      prog: fourWorkersIn,
      color: C.forest,
    },
    {
      era: "TODAY (2024)",
      ratio: "40 SENIORS / 100 WORKERS",
      pct: 75,
      anim: bar2024Anim,
      prog: fortySeniorsIn,
      color: C.brass,
    },
    {
      era: "PROJECTION (2054)",
      ratio: "53 SENIORS / 100 WORKERS",
      pct: 100,
      anim: bar2054Anim,
      prog: fiftyThreeIn,
      color: C.oxblood,
    },
  ];

  return (
    <WideMarginalStage
      chapter="04 · THE PAY-AS-YOU-GO PENSION TRAP"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 24 }}>
          <ThreePinGrid
            cards={[
              {
                tag: "FRANCE · STATE-RUN PENSIONS",
                title: "France: 13.4%",
                desc: "Public cash pensions alone claim 13.4% of GDP — funded almost exclusively through mandatory payroll taxes.",
                stat: "13.4% OF GDP",
                tone: "danger",
                progress: Math.max(0.55, thirteenIn),
              },
              {
                tag: "GERMANY · EUROZONE PEER",
                title: "Germany: 10.8%",
                desc: "Even an older industrial neighbor spends 2.6 percentage points less of its GDP on state pension payouts.",
                stat: "10.8% OF GDP",
                tone: "brass",
                progress: Math.max(0.4, germanyIn),
              },
              {
                tag: "UNITED STATES · HYBRID MODEL",
                title: "United States: 7.3%",
                desc: "Public Social Security is cushioned by deep private 401(k) and IRA capital pools invested in markets.",
                stat: "7.3% OF GDP",
                tone: "forest",
                progress: Math.max(0.4, americaIn),
              },
            ]}
          />

          <HeroBannerCard
            kicker="PRIVATE PENSION FUNDS IN FRANCE · % OF GDP"
            headline="Under 0.5% of GDP — Almost 100% Relies on the State"
            idleHeadline="Private Pension Funds in France: Under 0.5% of GDP"
            badge={paygIn > 0.2 ? "NO PRIVATE VAULT" : "< 0.5% PRIVATE"}
            idleBadge="< 0.5% PRIVATE"
            tone={paygIn > 0.2 ? "danger" : "brass"}
            progress={Math.max(0.35, paygIn)}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 16, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Top Row: Generational Relay Race (Left) + Demographic Flip (Right) */}
          <div style={{ width: "100%", display: "flex", gap: 22, alignItems: "stretch" }}>
            {/* Left: Generational Relay Race */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1.04,
                border: `3.5px solid ${C.ink}`,
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 332,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.ink, letterSpacing: "0.07em" }}>
                  GENERATIONAL RELAY RACE
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 8,
                    backgroundColor: C.oxbloodSoft,
                    color: C.oxblood,
                    border: `2px solid ${C.oxblood}`,
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  NO VAULT IN THE MIDDLE!
                </span>
              </div>

              {/* Flow diagram: Baker -> WIRED THIS FRIDAY -> Retiree */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 10 }}>
                {/* Maison Lumière Baker */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: C.forestSoft,
                    border: `3px solid ${C.forest}`,
                    borderRadius: 18,
                    padding: "16px 14px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <svg width={52} height={52} viewBox="0 0 52 52">
                    <circle cx={26} cy={26} r={24} fill={C.card} stroke={C.forest} strokeWidth={2.5} />
                    <path d="M16 24 C14 16 21 12 26 14 C31 12 38 16 36 24 Z" fill={C.forest} />
                    <rect x={17} y={24} width={18} height={6} rx={2} fill={C.brass} />
                    <circle cx={26} cy={37} r={6} fill={C.forest} />
                  </svg>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.forest }}>
                    MAISON LUMIÈRE
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 900, color: C.ink, lineHeight: 1.1 }}>
                    Today&apos;s Baker
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.muted }}>
                    Pays payroll tax
                  </div>
                </div>

                {/* FlowArrow */}
                <div style={{ flexShrink: 0 }}>
                  <FlowArrow
                    label="WIRED THIS FRIDAY"
                    sublabel="zero saved vault"
                    tone="danger"
                    progress={Math.max(0.55, phaseBIn)}
                    width={176}
                  />
                </div>

                {/* Today's Retiree */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: C.oxbloodSoft,
                    border: `3px solid ${C.oxblood}`,
                    borderRadius: 18,
                    padding: "16px 14px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <svg width={52} height={52} viewBox="0 0 52 52">
                    <circle cx={26} cy={26} r={24} fill={C.card} stroke={C.oxblood} strokeWidth={2.5} />
                    <circle cx={26} cy={19} r={7} fill={C.oxblood} />
                    <path d="M14 40 C15 31 37 31 38 40" fill={C.oxblood} />
                  </svg>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.oxblood }}>
                    DIRECT PAYOUT
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 900, color: C.ink, lineHeight: 1.1 }}>
                    Today&apos;s Retiree
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.muted }}>
                    Receives check now
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 12,
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: C.paperWarm,
                  border: `2px solid ${C.border}`,
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.ink,
                  textAlign: "center",
                }}
              >
                NO INVESTED POT · EACH GENERATION PAYS THE ONE AHEAD OF IT
              </div>
            </div>

            {/* Right: Animated Demographic Flip */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 0.96,
                border: `3.5px solid ${C.oxblood}`,
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 332,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood, letterSpacing: "0.07em" }}>
                  THE DEMOGRAPHIC FLIP
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.muted }}>
                  SENIORS PER 100 WORKERS
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 10 }}>
                {demoRows.map((row) => {
                  const widthPct = row.pct * Math.max(0.18, row.anim);
                  return (
                    <div key={row.era} style={{ opacity: Math.max(0.32, row.prog) }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.ink }}>
                          {row.era}
                        </span>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: row.color }}>
                          {row.ratio}
                        </span>
                      </div>
                      <div
                        style={{
                          height: 30,
                          borderRadius: 10,
                          backgroundColor: C.paperWarm,
                          border: `2px solid ${row.prog > 0.2 ? row.color : C.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${widthPct}%`,
                            height: "100%",
                            backgroundColor: row.color,
                            borderRadius: 7,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 10,
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.oxblood,
                  textAlign: "right",
                }}
              >
                MORE RETIREES PER WORKER → STRUCTURAL SHORTFALL
              </div>
            </div>
          </div>

          {/* Middle Strip: Political Reversal Banner (2023 Reform 62 -> 64 PAUSED in 2026) */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${pauseIn > 0.2 ? C.oxblood : C.brass}`,
              backgroundColor: pauseIn > 0.2 ? C.oxbloodSoft : C.brassSoft,
              padding: "16px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              opacity: Math.max(0.4, sixtyTwoIn),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                POLITICAL REVERSAL
              </span>
              <div style={{ position: "relative", display: "inline-block" }}>
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 900,
                    color: pauseIn > 0.2 ? C.muted : C.ink,
                  }}
                >
                  2023 Reform: Retirement Age 62 → 64
                </span>
                {pauseIn > 0.15 && (
                  <div
                    style={{
                      position: "absolute",
                      left: -6,
                      right: -6,
                      top: "52%",
                      height: 5,
                      backgroundColor: C.oxblood,
                      borderRadius: 3,
                      transform: `scaleX(${clamp01(pauseIn)}) rotate(-1.5deg)`,
                      transformOrigin: "left center",
                    }}
                  />
                )}
              </div>
            </div>

            <div
              style={{
                padding: "12px 24px",
                borderRadius: 12,
                backgroundColor: pauseIn > 0.2 ? C.oxblood : C.brass,
                color: "#FFFDF9",
                border: `3px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {pauseIn > 0.2 ? "2026: PAUSED BY PM LECORNU TO SURVIVE" : "PASSED 2023 · MASS BACKLASH"}
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: hint -> PAY-AS-YOU-GO (PAYG) decoder -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
            {hideIdleSlot < 0.8 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px dashed ${C.border}`,
                  borderRadius: 18,
                  padding: "18px 30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - hideIdleSlot * 2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  DEMOGRAPHIC DESTINY
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  When fewer workers support more retirees, a no-vault pension runs short
                </span>
              </div>
            )}

            {pauseIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - pauseIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="PAY-AS-YOU-GO (PAYG)"
                  meaning="A state pension system with no invested vault — today's workers' payroll taxes are wired straight out to today's retirees."
                  tone="brass"
                  progress={fourWorkersIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERS"
                text="When an aging population meets a pay-as-you-go system and reform is paused, the math falls straight onto bond markets."
                tone="danger"
                progress={pauseIn}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};
