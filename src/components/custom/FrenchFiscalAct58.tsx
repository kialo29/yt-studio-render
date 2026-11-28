import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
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
// ACT 5: FrAct5BondVigilantes ("05 · HOW BOND MARKETS PRICED THE PANIC")
// Phase A: 0% Free Lunch vs OAT-Bund Spread Explained + OAT-BUND SPREAD decoder
// Phase B: Animated 2026 Yield & Spread Blowout SVG Chart + Foreign Ownership Block Slicer
//          + Pre-reserved bottom swap slot (WhyItMatteredBar at "fifty-six")
// ============================================================================
export const FrAct5BondVigilantes: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNearZero = trig(wordTimings, "near zero", fps, 7.9, 0.25);
  const fInflation = trig(wordTimings, "inflation", fps, 14.5, 0.25);
  const fOatBund = trig(wordTimings, "OAT-Bund", fps, 27.1, 0.25);
  const fBasisPoints = trig(wordTimings, "basis points", fps, 39.6, 0.25);
  const fFebruary = trig(wordTimings, "February", fps, 47.1, 0.25);
  const fFivePercent = trig(wordTimings, "five percent", fps, 57.0, 0.25);
  const fFiftySix = trig(wordTimings, "fifty-six", fps, 66.0, 0.25);

  const isPhaseB = frame >= fFebruary;

  const nearZeroIn = pop(frame, fNearZero, fps);
  const inflationIn = pop(frame, fInflation, fps);
  const oatBundIn = pop(frame, fOatBund, fps);
  const basisIn = pop(frame, fBasisPoints, fps);
  const phaseBIn = pop(frame, fFebruary, fps, 136);
  const fivePctIn = pop(frame, fFivePercent, fps);
  const fiftySixIn = pop(frame, fFiftySix, fps);

  // Derived smooth beats anchored to real word timings
  const fCalmStart = fFebruary + Math.round(3.0 * fps); // ~50.1s ("fifty-five")
  const fOctSurge = fFebruary + Math.round(6.3 * fps); // ~53.4s ("October")
  const fItalyCross = fFivePercent + Math.round(5.6 * fps); // ~62.6s ("Italy")
  const fJapanContrast = fFiftySix + Math.round(7.4 * fps); // ~73.4s ("Japan's")

  const calmIn = pop(frame, fCalmStart, fps);
  const surgeDraw = easeInOut(frame, fOctSurge, Math.round(4.4 * fps));
  const italyIn = pop(frame, fItalyCross, fps);
  const japanIn = pop(frame, fJapanContrast, fps);

  const headline = !isPhaseB
    ? frame >= fBasisPoints
      ? "Every 100 Basis Points Adds 1% to France's Borrowing Penalty"
      : frame >= fOatBund
      ? "The OAT–Bund Spread: France's Real-Time Trust Penalty"
      : frame >= fInflation
      ? "Inflation Ended a Decade of Near-Zero Borrowing"
      : "2012–2021: When 0% Rates Made Debt Feel Weightless"
    : frame >= fFiftySix
    ? "56% Foreign Ownership Leaves Paris Exposed to Global Moods"
    : frame >= fItalyCross
    ? "France's Borrowing Risk Blew Past Italy and Greece"
    : frame >= fFivePercent
    ? "October 2026: 10-Year OATs Hit 5.0% Yield & +157 bps Spread"
    : "2026: From Calm +55 bps to Full-Blown Spread Blowout";

  const subline = !isPhaseB
    ? frame >= fOatBund
      ? "Markets grade Paris every second by comparing French 10-year OAT yields against Germany's safe Bund"
      : "Near-zero ECB rates hid a mounting debt pile — until inflation forced central banks to hike"
    : frame >= fFiftySix
    ? "Unlike Japan's domestic savers, France relies on overseas investors who can walk away at any auction"
    : "In eight turbulent months, France's trust penalty nearly tripled and crossed Europe's traditional risk benchmarks";

  const yearPill = !isPhaseB
    ? frame >= fBasisPoints
      ? "100 bps = 1.00%"
      : frame >= fOatBund
      ? "OAT − BUND"
      : "2012–2021 · 0% ERA"
    : frame >= fFiftySix
    ? "56% FOREIGN HELD"
    : frame >= fFivePercent
    ? "5.0% · +157 bps"
    : "FEB → OCT 2026";

  // SVG Chart Geometry for 2026 Spread Blowout
  // X: 74 -> 778 (months Feb -> Oct), Y: 292 (0 bps) -> 36 (+180 bps)
  const yForBps = (bps: number) => 292 - (bps / 180) * 256;
  const chartPoints: Array<[number, number]> = [
    [78, yForBps(55)],   // Feb 2026: +55 bps
    [166, yForBps(58)],  // Mar
    [254, yForBps(64)],  // Apr
    [342, yForBps(76)],  // May
    [430, yForBps(89)],  // Jun
    [518, yForBps(106)], // Jul
    [606, yForBps(124)], // Aug
    [694, yForBps(141)], // Sep
    [774, yForBps(157)], // Oct 2026: +157 bps / 5.0% yield
  ];

  // Progress along polyline: starts at index 0..1 at Feb, sweeps to index 8 during surgeDraw
  const curveT = clamp01(0.14 * Math.max(0.4, calmIn) + 0.86 * surgeDraw);
  const segFloat = curveT * (chartPoints.length - 1);
  const fullSegs = Math.floor(segFloat);
  const segFrac = segFloat - fullSegs;
  const activePts: Array<[number, number]> = chartPoints.slice(0, fullSegs + 1);
  if (fullSegs < chartPoints.length - 1) {
    const [x0, y0] = chartPoints[fullSegs];
    const [x1, y1] = chartPoints[fullSegs + 1];
    activePts.push([x0 + (x1 - x0) * segFrac, y0 + (y1 - y0) * segFrac]);
  }
  const headPt = activePts[activePts.length - 1];
  const polylineStr = activePts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const areaStr = `78,292 ${polylineStr} ${headPt[0].toFixed(1)},292`;

  const yGreece = yForBps(84);
  const yItaly = yForBps(114);
  const currentBps = Math.round(55 + curveT * (157 - 55));

  return (
    <WideMarginalStage
      chapter="05 · HOW BOND MARKETS PRICED THE PANIC"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          <MetricCompareGrid
            minHeight={440}
            items={[
              {
                tag: "2012–2021 · THE ZERO-RATE ILLUSION",
                title: "The 0% Free Lunch",
                highlight: inflationIn > 0.2 ? "INFLATION → RATES HIKED" : "~0.0% BOND YIELDS",
                highlightStyle: "stat",
                body: "Near-zero interest rates made France's mounting debt pile feel almost weightless for a decade — until inflation roared back and central banks aggressively hiked rates.",
                footerPill:
                  inflationIn > 0.2
                    ? "CHEAP MONEY ENDED · REFINANCING TURNED COSTLY"
                    : "WEIGHTLESS DEBT WHILE ECB HELD RATES NEAR ZERO",
                tone: inflationIn > 0.2 ? "brass" : "forest",
                progress: Math.max(0.55, nearZeroIn),
              },
              {
                tag: "THE REAL-TIME TRUST PENALTY",
                title: "OAT–Bund Spread",
                highlight: basisIn > 0.2 ? "100 bps = 1.00% EXTRA COST" : "FRANCE 10Y − GERMANY 10Y",
                highlightStyle: "pill",
                body: "Subtract Germany's safe 10-year Bund yield from France's 10-year OAT yield. That gap — measured in basis points — is the extra risk premium markets charge Paris.",
                footerPill: "WIDER SPREAD = INVESTORS DEMAND HIGHER PAYOUT",
                tone: basisIn > 0.2 ? "danger" : "brass",
                progress: Math.max(0.32, oatBundIn),
              },
            ]}
          />

          {/* Pre-reserved bottom slot: idle hint -> PlainEnglishDecoder */}
          <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
            {oatBundIn < 0.8 && (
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
                  opacity: clamp01(1 - oatBundIn * 2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  HOW BOND VIGILANTES KEEP SCORE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  When rates rise, bondholders price fiscal risk in real time
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <PlainEnglishDecoder
                acronym="OAT–BUND SPREAD & BASIS POINTS"
                meaning="French 10Y bond yield minus Germany's safe benchmark. Measured in basis points (bps), where 100 bps = 1.00% extra annual interest penalty."
                tone={basisIn > 0.2 ? "danger" : "brass"}
                progress={oatBundIn}
                large
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 20, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Top Row: Left Animated SVG Blowout Chart + Right Foreign Ownership Block Slicer */}
          <div style={{ width: "100%", display: "flex", gap: 24, alignItems: "stretch" }}>
            {/* LEFT: 2026 Yield & Spread Blowout SVG Chart */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1.38,
                border: `3.5px solid ${fivePctIn > 0.2 ? C.oxblood : C.ink}`,
                padding: "24px 30px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                    2026 FRENCH 10-YEAR OAT BLOWOUT · SPREAD OVER GERMANY
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                    {fivePctIn > 0.2 ? "Oct 2026: 5.0% Yield · +157 bps" : `Live Spread: +${currentBps} bps`}
                  </div>
                </div>
                <div
                  style={{
                    padding: "10px 18px",
                    borderRadius: 12,
                    backgroundColor: fivePctIn > 0.2 ? C.oxblood : C.forest,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {fivePctIn > 0.2 ? "ABOVE ITALY & GREECE" : "FEB CALM · +55 bps"}
                </div>
              </div>

              <svg width="100%" height="340" viewBox="0 0 840 340" style={{ marginTop: 10, overflow: "visible" }}>
                {/* Subtle horizontal gridlines */}
                {[0, 50, 100, 150].map((bps) => {
                  const y = yForBps(bps);
                  return (
                    <g key={bps}>
                      <line x1="74" y1={y} x2="788" y2={y} stroke="rgba(20,20,20,0.10)" strokeWidth="1.5" />
                      <text
                        x="64"
                        y={y + 5}
                        textAnchor="end"
                        fontFamily={FONT_MONO}
                        fontSize="14"
                        fontWeight="800"
                        fill={C.muted}
                      >
                        +{bps}
                      </text>
                    </g>
                  );
                })}

                {/* Axes */}
                <line x1="74" y1="26" x2="74" y2="292" stroke={C.ink} strokeWidth="2.6" />
                <line x1="74" y1="292" x2="788" y2="292" stroke={C.ink} strokeWidth="2.6" />

                {/* X-axis Month Labels */}
                {["FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"].map((m, idx) => (
                  <text
                    key={m}
                    x={chartPoints[idx][0]}
                    y="320"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="14"
                    fontWeight="800"
                    fill={idx === 8 && fivePctIn > 0.2 ? C.oxblood : C.muted}
                  >
                    {m}
                  </text>
                ))}

                {/* Greece Dashed Reference Line */}
                <line
                  x1="74"
                  y1={yGreece}
                  x2="788"
                  y2={yGreece}
                  stroke={C.forest}
                  strokeWidth="2.4"
                  strokeDasharray="9 7"
                  opacity={italyIn > 0.15 ? 0.95 : 0.55}
                />
                <rect x="86" y={yGreece - 26} width="166" height="22" rx="6" fill={C.paperWarm} stroke={C.forest} strokeWidth="1.8" />
                <text x="169" y={yGreece - 11} textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.forest}>
                  GREECE REF · ~+84 bps
                </text>

                {/* Italy Dashed Reference Line */}
                <line
                  x1="74"
                  y1={yItaly}
                  x2="788"
                  y2={yItaly}
                  stroke={C.brass}
                  strokeWidth="2.6"
                  strokeDasharray="10 7"
                  opacity={italyIn > 0.15 ? 1 : 0.6}
                />
                <rect x="86" y={yItaly - 26} width="166" height="22" rx="6" fill={C.brassSoft} stroke={C.brass} strokeWidth="1.8" />
                <text x="169" y={yItaly - 11} textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.brass}>
                  ITALY REF · ~+114 bps
                </text>

                {/* Shaded fill beneath French spread curve */}
                <polygon points={areaStr} fill={fivePctIn > 0.2 ? "rgba(185,28,28,0.13)" : "rgba(217,119,6,0.12)"} />

                {/* Main French OAT-Bund Spread Line */}
                <polyline
                  points={polylineStr}
                  fill="none"
                  stroke={fivePctIn > 0.2 ? C.oxblood : C.ink}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Feb 2026 Start Marker */}
                <circle cx={chartPoints[0][0]} cy={chartPoints[0][1]} r="7" fill={C.forest} stroke={C.ink} strokeWidth="2.5" />
                <rect x="88" y={chartPoints[0][1] + 10} width="132" height="26" rx="7" fill={C.forest} stroke={C.ink} strokeWidth="2" />
                <text x="154" y={chartPoints[0][1] + 28} textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill="#FFFDF9">
                  FEB: +55 bps
                </text>

                {/* Moving Head Dot */}
                <circle cx={headPt[0]} cy={headPt[1]} r="14" fill="rgba(185,28,28,0.22)" />
                <circle cx={headPt[0]} cy={headPt[1]} r="8" fill={C.oxblood} stroke={C.ink} strokeWidth="2.6" />

                {/* Oct 2026 Blowout Callout Badge */}
                {fivePctIn > 0.1 && (
                  <g opacity={fivePctIn}>
                    <rect
                      x="468"
                      y="22"
                      width="268"
                      height="52"
                      rx="11"
                      fill={C.oxblood}
                      stroke={C.ink}
                      strokeWidth="2.6"
                    />
                    <text x="602" y="44" textAnchor="middle" fontFamily={FONT_MONO} fontSize="14" fontWeight="900" fill="#FFFDF9">
                      OCT 2026 PEAK
                    </text>
                    <text x="602" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
                      5.0% YIELD · +157 bps
                    </text>
                  </g>
                )}

                {/* Right-side Y-axis label */}
                <text x="802" y={yForBps(157) + 5} fontFamily={FONT_MONO} fontSize="14" fontWeight="900" fill={C.oxblood}>
                  5.0%
                </text>
                <text x="802" y={yForBps(55) + 5} fontFamily={FONT_MONO} fontSize="13" fontWeight="800" fill={C.muted}>
                  3.2%
                </text>
              </svg>
            </div>

            {/* RIGHT: Compact Foreign Ownership Block Slicer */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 0.92,
                border: `3.5px solid ${fiftySixIn > 0.2 ? C.oxblood : C.ink}`,
                padding: "24px 28px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
                    WHO HOLDS FRENCH DEBT?
                  </span>
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: 9,
                      backgroundColor: fiftySixIn > 0.2 ? C.oxblood : C.paperWarm,
                      color: fiftySixIn > 0.2 ? "#FFFDF9" : C.ink,
                      border: `2px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                    }}
                  >
                    FOREIGN HELD
                  </span>
                </div>

                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 900, color: C.ink, marginTop: 6, lineHeight: 1.06 }}>
                  56% Foreign Investors
                </div>

                {/* 10-Block Slicer (2 rows of 5 for clean wide legibility) */}
                <div
                  style={{
                    marginTop: 16,
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: 8,
                  }}
                >
                  {Array.from({ length: 10 }, (_, idx) => {
                    const isFullForeign = idx < 5;
                    const isSplit = idx === 5;
                    const lit = fiftySixIn > 0.15;
                    const bg = isFullForeign
                      ? lit
                        ? C.oxblood
                        : C.brass
                      : isSplit
                      ? `linear-gradient(90deg, ${lit ? C.oxblood : C.brass} 60%, ${C.forest} 60%)`
                      : C.forest;

                    return (
                      <div
                        key={idx}
                        style={{
                          height: 54,
                          borderRadius: 10,
                          background: bg,
                          border: `2.5px solid ${C.ink}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: FONT_MONO,
                          fontSize: 13,
                          fontWeight: 900,
                          color: "#FFFDF9",
                        }}
                      >
                        {isFullForeign ? "FOR 10%" : isSplit ? "6% / 4%" : "DOM 10%"}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                  }}
                >
                  <span style={{ color: C.oxblood }}>56% OVERSEAS BUYERS</span>
                  <span style={{ color: C.forest }}>44% DOMESTIC</span>
                </div>
              </div>

              {/* Short-term bills callout */}
              <div
                style={{
                  backgroundColor: C.oxbloodSoft,
                  border: `2.5px solid ${C.oxblood}`,
                  borderRadius: 14,
                  padding: "13px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: C.oxblood }}>
                    SHORT-TERM TREASURY BILLS
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: C.ink, marginTop: 2 }}>
                    Fast-maturing cash needs
                  </div>
                </div>
                <div
                  style={{
                    padding: "7px 14px",
                    borderRadius: 10,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 22,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  81% FOREIGN
                </div>
              </div>

              {/* Japan Contrast Box */}
              <div
                style={{
                  backgroundColor: japanIn > 0.2 ? C.forestSoft : C.paperWarm,
                  border: `2.5px solid ${japanIn > 0.2 ? C.forest : C.border}`,
                  borderRadius: 14,
                  padding: "13px 18px",
                  opacity: Math.max(0.55, japanIn),
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  VS. JAPAN&apos;S DOMESTIC SHIELD
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: C.ink, marginTop: 4, lineHeight: 1.32 }}>
                  Japan borrows mostly from its own banks &amp; savers. France must win foreign auctions every week.
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
            {fiftySixIn < 0.75 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px dashed ${C.border}`,
                  borderRadius: 18,
                  padding: "18px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - fiftySixIn * 2.2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  GLOBAL BOND VIGILANTES
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: C.ink }}>
                  When spreads surpass Italy &amp; Greece, foreign ownership turns into vulnerability
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERED"
                text="With 56% of debt held abroad, Paris cannot force domestic savers to buy — it must win global trust every week."
                tone="danger"
                progress={fiftySixIn}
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
// ACT 6: FrAct6InterestSnowball ("06 · THE €340 BILLION ROLLOVER SNOWBALL")
// Phase A: Visual Debt Rollover Conveyor (€220B Old -> €340B New 2027) + Mortgage HeroBannerCard
// Phase B: Bold r > g Snowball Equation Card + Animated Bar Race (€79B -> €91B Overtaking Education)
//          + Pre-reserved bottom swap slot (DEBT ROLLOVER & r > g decoder -> WhyItMatteredBar)
// ============================================================================
export const FrAct6InterestSnowball: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRollOver = trig(wordTimings, "roll it over", fps, 10.2, 0.25);
  const fHomeowner = trig(wordTimings, "homeowner", fps, 15.3, 0.25);
  const fThreeForty = trig(wordTimings, "three hundred and forty", fps, 25.8, 0.25);
  const fDebtSnowball = trig(wordTimings, "debt snowball", fps, 45.5, 0.25);
  const fRGreaterG = trig(wordTimings, "r greater than g", fps, 47.7, 0.25);
  const fSeventyNine = trig(wordTimings, "seventy-nine", fps, 62.7, 0.25);
  const fEducation = trig(wordTimings, "education", fps, 69.6, 0.25);

  const isPhaseB = frame >= fDebtSnowball;

  const rollIn = pop(frame, fRollOver, fps);
  const homeownerIn = pop(frame, fHomeowner, fps);
  const threeFortyIn = pop(frame, fThreeForty, fps);
  const phaseBIn = pop(frame, fDebtSnowball, fps, 136);
  const rGreaterGIn = pop(frame, fRGreaterG, fps);
  const seventyNineIn = pop(frame, fSeventyNine, fps);
  const educationIn = pop(frame, fEducation, fps);

  // Derived precise sub-beats anchored to real word timings
  const twoTwentyIn = pop(frame, fThreeForty + Math.round(3.5 * fps), fps); // ~29.3s ("two hundred and twenty")
  const halfPctIn = pop(frame, fRGreaterG + Math.round(5.4 * fps), fps); // ~53.1s ("half a percent")
  const ninetyOneIn = pop(frame, fSeventyNine + Math.round(3.4 * fps), fps); // ~66.1s ("ninety-one")

  const bar79W = easeInOut(frame, fSeventyNine, Math.round(1.1 * fps));
  const bar91W = easeInOut(frame, fSeventyNine + Math.round(3.3 * fps), Math.round(1.2 * fps));

  const headline = !isPhaseB
    ? frame >= fThreeForty
      ? "€340 Billion in 2027 Bonds — Repriced at Painful Rates"
      : frame >= fHomeowner
      ? "Like a 1% Mortgage Resetting to 5% Overnight"
      : "Governments Don't Pay Off Debt — They Roll It Over"
    : frame >= fEducation
    ? "At €91 Billion, Interest Overtakes National Education"
    : frame >= fSeventyNine
    ? "France's Interest Bill Jumps From €79B to €91B in One Year"
    : "The r > g Trap: When Interest Rates Outrun Growth";

  const subline = !isPhaseB
    ? "€220B in cheap pandemic bonds mature in 2027 — plus €120B in fresh deficit — all refinanced at 3.6%–5.0%"
    : frame >= fSeventyNine
    ? "Compounding interest devours the national budget before a single classroom or hospital gets funded"
    : "When borrowing cost (r) towers above real GDP growth (g), debt snowballs automatically";

  const yearPill = !isPhaseB
    ? frame >= fThreeForty
      ? "€340B IN 2027"
      : "ROLLOVER SHOCK"
    : frame >= fEducation
    ? "#1 BUDGET ITEM"
    : frame >= fSeventyNine
    ? "€79B → €91B"
    : "r > g SNOWBALL";

  return (
    <WideMarginalStage
      chapter="06 · THE €340 BILLION ROLLOVER SNOWBALL"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Visual Debt Rollover Conveyor */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.ink}`,
              padding: "28px 34px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                THE SOVEREIGN DEBT ROLLOVER CONVEYOR
              </span>
              <span
                style={{
                  padding: "8px 18px",
                  borderRadius: 11,
                  backgroundColor: threeFortyIn > 0.2 ? C.oxblood : C.forest,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                {threeFortyIn > 0.2 ? "2027 AUCTION: €340 BILLION" : "REFINANCING WAVE"}
              </span>
            </div>

            {/* 3-Step Horizontal Flow */}
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              {/* Step 1: Old Pandemic Bonds */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: C.forestSoft,
                  border: `3px solid ${C.forest}`,
                  borderRadius: 20,
                  padding: "24px 28px",
                  opacity: Math.max(0.55, rollIn),
                  transform: `translateY(${interpolate(Math.max(0.55, twoTwentyIn), [0.55, 1], [6, 0]).toFixed(1)}px)`,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  OLD PANDEMIC BONDS MATURING
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 900, color: C.ink, marginTop: 4, lineHeight: 1.02 }}>
                  €220B
                </div>
                <div
                  style={{
                    marginTop: 12,
                    display: "inline-block",
                    padding: "8px 16px",
                    borderRadius: 10,
                    backgroundColor: C.forest,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 900,
                  }}
                >
                  @ ~0.5% – 1.0% RATE
                </div>
                <div style={{ marginTop: 12, fontSize: 20, fontWeight: 600, color: C.muted, lineHeight: 1.35 }}>
                  Issued cheaply during the zero-rate decade — now coming due and needing immediate rollover.
                </div>
              </div>

              {/* Center FlowArrow */}
              <FlowArrow
                label="REFINANCED IN 2027"
                sublabel="+€120B NEW DEFICIT"
                tone={threeFortyIn > 0.2 ? "danger" : "brass"}
                progress={Math.max(0.45, rollIn)}
                width={238}
                large
              />

              {/* Step 2: New 2027 Issuance */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: threeFortyIn > 0.2 ? C.oxbloodSoft : C.paperWarm,
                  border: `3px solid ${threeFortyIn > 0.2 ? C.oxblood : C.ink}`,
                  borderRadius: 20,
                  padding: "24px 28px",
                  opacity: Math.max(0.38, threeFortyIn),
                  transform: `translateY(${interpolate(threeFortyIn, [0, 1], [14, 0]).toFixed(1)}px)`,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                  NEW 2027 BOND ISSUANCE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 900, color: C.ink, marginTop: 4, lineHeight: 1.02 }}>
                  €340B
                </div>
                <div
                  style={{
                    marginTop: 12,
                    display: "inline-block",
                    padding: "8px 16px",
                    borderRadius: 10,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 900,
                  }}
                >
                  @ ~3.6% – 5.0% RATE
                </div>
                <div style={{ marginTop: 12, fontSize: 20, fontWeight: 600, color: C.muted, lineHeight: 1.35 }}>
                  €220B rolled over plus €120B fresh deficit — locking in 4× to 5× higher interest payments.
                </div>
              </div>
            </div>

            {/* Bottom Equation Strip */}
            <div
              style={{
                backgroundColor: C.paperWarm,
                border: `2px solid ${C.border}`,
                borderRadius: 14,
                padding: "12px 22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              <span style={{ color: C.forest }}>€220B EXPIRING DEBT</span>
              <span style={{ color: C.muted }}>+</span>
              <span style={{ color: C.brass }}>€120B NEW 2027 DEFICIT</span>
              <span style={{ color: C.muted }}>=</span>
              <span style={{ color: C.oxblood }}>€340B TO SELL TO MARKETS IN ONE YEAR</span>
            </div>
          </div>

          <HeroBannerCard
            kicker="THE HOMEOWNER ANALOGY · RATE RESET SHOCK"
            headline="A 1% Mortgage Resetting to 5% — Scaled to €340B"
            idleHeadline="Like a Homeowner Forced to Refinance at 5× the Rate"
            badge="€340B IN ONE YEAR"
            idleBadge="RATE RESET"
            tone={threeFortyIn > 0.2 ? "danger" : "brass"}
            progress={homeownerIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 20, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Top 2-Column Row: r > g Snowball Equation + Interest Bill Bar Race */}
          <div style={{ width: "100%", display: "flex", gap: 26, alignItems: "stretch" }}>
            {/* LEFT: r > g Snowball Equation Card */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 0.96,
                border: `3.5px solid ${C.oxblood}`,
                padding: "26px 30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood, letterSpacing: "0.07em" }}>
                  THE DEBT SNOWBALL EQUATION
                </span>
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: 9,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                  }}
                >
                  AUTOPILOT GROWTH
                </span>
              </div>

              {/* Giant r > g Formula Box */}
              <div
                style={{
                  backgroundColor: C.paperWarm,
                  border: `3px solid ${C.ink}`,
                  borderRadius: 18,
                  padding: "16px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 28,
                  transform: `scale(${(0.92 + 0.08 * Math.max(0.3, rGreaterGIn)).toFixed(3)})`,
                }}
              >
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 88, fontWeight: 900, color: C.oxblood, lineHeight: 1 }}>
                  r
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: C.ink, lineHeight: 1 }}>
                  &gt;
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 88, fontWeight: 900, color: C.forest, lineHeight: 1 }}>
                  g
                </span>
              </div>

              {/* r vs g Side-by-Side Variable Tiles */}
              <div style={{ display: "flex", gap: 16 }}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: C.oxbloodSoft,
                    border: `2.5px solid ${C.oxblood}`,
                    borderRadius: 16,
                    padding: "16px 18px",
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.oxblood }}>
                    r · BORROWING RATE
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                    3.6%–5.0%
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: C.muted, marginTop: 4 }}>
                    Cost of rolling over new OATs
                  </div>
                </div>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: C.forestSoft,
                    border: `2.5px solid ${C.forest}`,
                    borderRadius: 16,
                    padding: "16px 18px",
                    opacity: Math.max(0.45, halfPctIn),
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.forest }}>
                    g · 2026 REAL GROWTH
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                    0.5%
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: C.muted, marginTop: 4 }}>
                    Sluggish real GDP expansion
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 13,
                  padding: "12px 18px",
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                  textAlign: "center",
                }}
              >
                DEBT COMPOUNDS AUTOMATICALLY WITHOUT A PRIMARY SURPLUS
              </div>
            </div>

            {/* RIGHT: Animated Horizontal Bar Race — Interest Bill Overtaking Education */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1.18,
                border: `3.5px solid ${educationIn > 0.2 ? C.oxblood : C.ink}`,
                padding: "26px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
                    FRENCH BUDGET CROWD-OUT · ANNUAL COST
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                    Interest Overtakes Education
                  </div>
                </div>
                <div
                  style={{
                    padding: "9px 16px",
                    borderRadius: 11,
                    backgroundColor: educationIn > 0.2 ? C.oxblood : C.brass,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {educationIn > 0.2 ? "#1 BUDGET ITEM" : "+€12B IN 1 YEAR"}
                </div>
              </div>

              {/* 3 Animated Horizontal Race Bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {/* Bar 1: 2026 Interest Bill */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, marginBottom: 6 }}>
                    <span style={{ color: C.ink }}>2026 DEBT INTEREST BILL</span>
                    <span style={{ color: C.brass }}>€79 BILLION</span>
                  </div>
                  <div style={{ width: "100%", height: 42, backgroundColor: C.paperWarm, borderRadius: 11, border: `2.5px solid ${C.ink}`, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${(14 + 65 * Math.max(0.25, bar79W)).toFixed(1)}%`,
                        height: "100%",
                        backgroundColor: C.brass,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        paddingRight: 14,
                        fontFamily: FONT_MONO,
                        fontSize: 17,
                        fontWeight: 900,
                        color: "#FFFDF9",
                      }}
                    >
                      €79B
                    </div>
                  </div>
                </div>

                {/* Bar 2: National Education Benchmark */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, marginBottom: 6 }}>
                    <span style={{ color: C.forest }}>NATIONAL EDUCATION (SCHOOLS &amp; TEACHERS)</span>
                    <span style={{ color: C.forest }}>~€88 BILLION</span>
                  </div>
                  <div style={{ width: "100%", height: 42, backgroundColor: C.paperWarm, borderRadius: 11, border: `2.5px solid ${C.ink}`, overflow: "hidden" }}>
                    <div
                      style={{
                        width: "88%",
                        height: "100%",
                        backgroundColor: C.forest,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        paddingRight: 14,
                        fontFamily: FONT_MONO,
                        fontSize: 17,
                        fontWeight: 900,
                        color: "#FFFDF9",
                      }}
                    >
                      FORMER #1 · ~€88B
                    </div>
                  </div>
                </div>

                {/* Bar 3: 2027 Interest Bill — Overtakes Education! */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, marginBottom: 6 }}>
                    <span style={{ color: C.oxblood }}>2027 DEBT INTEREST BILL (PROJECTED)</span>
                    <span style={{ color: C.oxblood }}>€91 BILLION</span>
                  </div>
                  <div style={{ width: "100%", height: 46, backgroundColor: C.paperWarm, borderRadius: 11, border: `3px solid ${ninetyOneIn > 0.2 ? C.oxblood : C.ink}`, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${(16 + 80 * Math.max(0.15, bar91W)).toFixed(1)}%`,
                        height: "100%",
                        backgroundColor: C.oxblood,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        paddingRight: 16,
                        fontFamily: FONT_MONO,
                        fontSize: 18,
                        fontWeight: 900,
                        color: "#FFFDF9",
                      }}
                    >
                      {educationIn > 0.2 ? "NEW #1 · €91B" : "€91B"}
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: C.paperWarm,
                  border: `2px solid ${C.border}`,
                  borderRadius: 13,
                  padding: "11px 18px",
                  fontSize: 19,
                  fontWeight: 700,
                  color: C.ink,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>Pure interest service — buys zero classrooms or hospitals</span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.oxblood }}>
                  +€12B / YR JUMP
                </span>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: DEBT ROLLOVER & r > g -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
            {educationIn < 0.72 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - educationIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="DEBT ROLLOVER & r > g"
                  meaning="Rolling maturing debt into higher rates. When borrowing cost (r) exceeds GDP growth (g), debt snowballs automatically without a surplus."
                  tone="brass"
                  progress={Math.max(0.45, rGreaterGIn)}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERED"
                text="At €91B a year, interest overtakes national education — crowding out schools, hospitals, and defense."
                tone="danger"
                progress={educationIn}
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
// ACT 7: FrAct7PoliticalParalysis ("07 · THE THREE-WAY PARLIAMENT TRAP")
// Phase A: June 2024 Snap Election Three-Bloc Deadlock (ThreePinGrid) + HeroBannerCard
// Phase B: Horizontal 3-Stage Prime Minister Revolving Door Timeline (Barnier -> Bayrou -> Lecornu)
//          + Pre-reserved bottom swap slot (ARTICLE 49.3 decoder -> WhyItMatteredBar)
// ============================================================================
export const FrAct7PoliticalParalysis: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThreeRival = trig(wordTimings, "three rival", fps, 17.6, 0.25);
  const fAnyTwo = trig(wordTimings, "any two", fps, 33.6, 0.25);
  const fDecember = trig(wordTimings, "December", fps, 41.0, 0.25);
  const fFortyNine = trig(wordTimings, "forty-nine", fps, 45.2, 0.25);
  const fBayrou = trig(wordTimings, "Bayrou", fps, 57.0, 0.25);
  const fLecornu = trig(wordTimings, "Lecornu", fps, 65.5, 0.25);
  const fFiftyFour = trig(wordTimings, "fifty-four", fps, 66.8, 0.25);

  const isPhaseB = frame >= fDecember;

  // Derived sub-beats for Left/Center/Far-Right & Barnier anchored to real timings
  const leftIn = pop(frame, fThreeRival + Math.round(2.5 * fps), fps); // ~20.1s ("Left")
  const centerIn = pop(frame, fThreeRival + Math.round(6.0 * fps), fps); // ~23.6s ("Center")
  const farRightIn = pop(frame, fThreeRival + Math.round(9.1 * fps), fps); // ~26.7s ("Far-Right")
  const anyTwoIn = pop(frame, fAnyTwo, fps);

  const phaseBIn = pop(frame, fDecember, fps, 136);
  const barnierIn = pop(frame, fDecember + Math.round(2.2 * fps), fps); // ~43.2s ("Barnier")
  const fortyNineIn = pop(frame, fFortyNine, fps);
  const bayrouIn = pop(frame, fBayrou, fps);
  const lecornuIn = pop(frame, fLecornu, fps);
  const fiftyFourIn = pop(frame, fFiftyFour, fps);

  const hideIdleSlot = Math.max(fortyNineIn, fiftyFourIn);

  const headline = !isPhaseB
    ? frame >= fAnyTwo
      ? "0 Blocs Can Govern — Yet Any 2 Can Fire the Prime Minister"
      : frame >= fThreeRival
      ? "Three Rival Blocs · Three Incompatible Fiscal Plans"
      : "June 2024: The Snap Election That Broke Parliament"
    : frame >= fLecornu
    ? "2026: Lecornu Pushes a €54B Squeeze as Elections Loom"
    : frame >= fBayrou
    ? "Sept 2025: Bayrou Proposed €44B Cuts — Fired in Weeks"
    : frame >= fFortyNine
    ? "Dec 2024: Barnier Invoked Article 49.3 — Immediately Ousted"
    : "The Matignon Revolving Door: Government After Government Falls";

  const subline = !isPhaseB
    ? "Macron's snap vote shattered the National Assembly into three rival minorities with mutual veto power"
    : frame >= fFiftyFour
    ? "Bond markets can price high debt — what terrifies them is a parliament mathematically incapable of passing a budget"
    : "Every Prime Minister who tries to shrink the deficit hits the exact same two-bloc no-confidence wall";

  const yearPill = !isPhaseB
    ? frame >= fAnyTwo
      ? "2-BLOC VETO"
      : "JUNE 2024 SPLIT"
    : frame >= fLecornu
    ? "€54B SQUEEZE · 2026"
    : frame >= fBayrou
    ? "SEPT 2025 · OUSTED"
    : "DEC 2024 · ART. 49.3";

  const pmStages = [
    {
      date: "DEC 2024",
      name: "Michel Barnier",
      action: "Used Article 49.3 to bypass parliament on the social security budget.",
      detail: "First PM toppled by no-confidence since 1962",
      stamp: "FIRED · NO-CONFIDENCE",
      tone: "danger" as const,
      progress: Math.max(0.55, barnierIn),
    },
    {
      date: "SEPT 2025",
      name: "François Bayrou",
      action: "Proposed €44B in spending cuts & freezes to rein in the soaring deficit.",
      detail: "Left & Far-Right united immediately to vote him out",
      stamp: "FIRED · NO-CONFIDENCE",
      tone: "danger" as const,
      progress: bayrouIn,
    },
    {
      date: "2026 · NOW",
      name: "Sébastien Lecornu",
      action: "Pushes a €54B 2027 fiscal squeeze while April 2027 presidential race looms.",
      detail: "Narrowest tightrope before the 2027 election cliff",
      stamp: "APRIL 2027 LOOMS",
      tone: "brass" as const,
      progress: lecornuIn,
    },
  ];

  return (
    <WideMarginalStage
      chapter="07 · THE THREE-WAY PARLIAMENT TRAP"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 24 }}>
          <ThreePinGrid
            cards={[
              {
                tag: "BLOC 01 · LEFT COALITION",
                title: "Left Bloc",
                desc: "Pushes wealth taxes and higher public spending — flatly rejects budget cuts and pension austerity.",
                stat: "WEALTH TAX · NO CUTS",
                tone: "danger",
                progress: Math.max(0.45, leftIn),
              },
              {
                tag: "BLOC 02 · MACRON CENTER",
                title: "Center Bloc",
                desc: "Defends pro-business tax stability and supply-side reforms — but lacks a working parliamentary majority.",
                stat: "NO WORKING MAJORITY",
                tone: "brass",
                progress: Math.max(0.45, centerIn),
              },
              {
                tag: "BLOC 03 · FAR-RIGHT",
                title: "Far-Right Bloc",
                desc: "Rejects austerity and household tax hikes — ready to join forces to topple any mainstream budget.",
                stat: "REJECTS AUSTERITY",
                tone: "ink",
                progress: Math.max(0.45, farRightIn),
              },
            ]}
          />

          <HeroBannerCard
            kicker="THE THREE-WAY ARITHMETIC TRAP · NATIONAL ASSEMBLY"
            headline="0 Blocs Can Govern Alone — Any 2 Can Topple the PM"
            idleHeadline="Three Rival Minorities · Zero Path to a Stable Budget"
            badge="MUTUAL VETO TRAP"
            idleBadge="HUNG PARLIAMENT"
            tone="danger"
            progress={anyTwoIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 20, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Bespoke Horizontal 3-Stage Prime Minister Revolving Door Timeline */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.ink}`,
              padding: "26px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                  PRIME MINISTER REVOLVING DOOR · HÔTEL DE MATIGNON
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  Three Prime Ministers, One Impossible Budget Math
                </div>
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                3 PMs IN 24 MONTHS
              </div>
            </div>

            {/* 3-Stage Horizontal Cards with FlowArrows */}
            <div style={{ display: "flex", alignItems: "stretch", gap: 14 }}>
              {pmStages.map((pm, idx) => {
                const p = clamp01(pm.progress);
                const accent = pm.tone === "danger" ? C.oxblood : C.brass;
                const soft = pm.tone === "danger" ? C.oxbloodSoft : C.brassSoft;

                return (
                  <React.Fragment key={pm.name}>
                    <div
                      style={{
                        flex: 1,
                        backgroundColor: p > 0.2 ? C.card : C.paperWarm,
                        border: `3px solid ${p > 0.2 ? accent : C.border}`,
                        borderRadius: 20,
                        padding: "22px 24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 14,
                        opacity: Math.max(0.28, p),
                        transform: `translateY(${interpolate(p, [0, 1], [14, 0]).toFixed(1)}px)`,
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span
                            style={{
                              padding: "5px 12px",
                              borderRadius: 8,
                              backgroundColor: soft,
                              border: `2px solid ${accent}`,
                              fontFamily: FONT_MONO,
                              fontSize: 15,
                              fontWeight: 900,
                              color: accent,
                            }}
                          >
                            {pm.date}
                          </span>
                          <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted }}>
                            STAGE 0{idx + 1}
                          </span>
                        </div>

                        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 12, lineHeight: 1.1 }}>
                          {pm.name}
                        </div>

                        <div style={{ marginTop: 10, fontSize: 20, fontWeight: 600, color: C.ink, lineHeight: 1.36 }}>
                          {pm.action}
                        </div>

                        <div style={{ marginTop: 8, fontSize: 17, fontWeight: 600, color: C.muted, lineHeight: 1.32 }}>
                          {pm.detail}
                        </div>
                      </div>

                      <div
                        style={{
                          padding: "11px 16px",
                          borderRadius: 11,
                          backgroundColor: accent,
                          color: "#FFFDF9",
                          border: `2.5px solid ${C.ink}`,
                          fontFamily: FONT_MONO,
                          fontSize: 17,
                          fontWeight: 900,
                          textAlign: "center",
                        }}
                      >
                        {pm.stamp}
                      </div>
                    </div>

                    {idx < 2 && (
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <FlowArrow
                          label={idx === 0 ? "OUSTED" : "OUSTED"}
                          tone="danger"
                          progress={idx === 0 ? Math.max(0.3, bayrouIn) : Math.max(0.2, lecornuIn)}
                          width={118}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Bottom Timeline Track Rail */}
            <div
              style={{
                backgroundColor: C.paperWarm,
                border: `2px solid ${C.border}`,
                borderRadius: 13,
                padding: "10px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
              }}
            >
              <span style={{ color: C.oxblood }}>● DEC 2024: ART. 49.3 → FALL</span>
              <span style={{ color: C.oxblood }}>● SEPT 2025: €44B CUTS → FALL</span>
              <span style={{ color: C.brass }}>● 2026: €54B SQUEEZE → APR 2027 ELECTION</span>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: hint -> ARTICLE 49.3 decoder -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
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
                  PARLIAMENTARY GRIDLOCK
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Without a majority, every budget becomes a survival vote
                </span>
              </div>
            )}

            {fiftyFourIn < 0.72 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - fiftyFourIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="ARTICLE 49.3"
                  meaning="A French constitutional rule letting the Prime Minister force a bill into law without a vote — unless a majority unites to fire the government."
                  tone="brass"
                  progress={fortyNineIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERED"
                text="Markets don't panic over high debt alone — they panic when parliament is mathematically unable to pass a budget."
                tone="danger"
                progress={fiftyFourIn}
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
// ACT 8: FrAct8RatingsGuillotine ("08 · THE CREDIT DOWNGRADE GUILLOTINE")
// Phase A: Sovereign Credit Rating Scoreboard (4 Agencies: Fitch, S&P, Scope, Moody's) + Puzzle Banner
// Phase B: MetricCompareGrid ("Second-Best Rating Buffer" vs "Regulatory Guillotine & Floor Effect")
//          + Pre-reserved bottom swap slot (BORROWING FLOOR decoder -> WhyItMatteredBar)
// ============================================================================
export const FrAct8RatingsGuillotine: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFitch = trig(wordTimings, "Fitch", fps, 8.3, 0.25);
  const fMoodys = trig(wordTimings, "Moody's", fps, 23.5, 0.25);
  const fBarelyFlinched = trig(wordTimings, "barely flinched", fps, 32.4, 0.25);
  const fSecondBest = trig(wordTimings, "second-best", fps, 37.7, 0.25);
  const fFortySix = trig(wordTimings, "forty-six", fps, 56.7, 0.25);
  const fGuillotine = trig(wordTimings, "guillotine", fps, 64.6, 0.25);
  const fBorrowingFloor = trig(wordTimings, "borrowing floor", fps, 69.5, 0.25);

  const isPhaseB = frame >= fSecondBest;

  const fitchIn = pop(frame, fFitch, fps);
  const spIn = pop(frame, fFitch + Math.round(6.5 * fps), fps); // ~14.8s ("S&P")
  const scopeIn = pop(frame, fFitch + Math.round(11.6 * fps), fps); // ~19.9s ("Scope")
  const moodysIn = pop(frame, fMoodys, fps);
  const barelyFlinchedIn = pop(frame, fBarelyFlinched, fps);

  const phaseBIn = pop(frame, fSecondBest, fps, 136);
  const shieldBrokeIn = pop(frame, fSecondBest + Math.round(12.7 * fps), fps); // ~50.4s ("broke")
  const fortySixIn = pop(frame, fFortySix, fps);
  const guillotineIn = pop(frame, fGuillotine, fps);
  const borrowingFloorIn = pop(frame, fBorrowingFloor, fps);
  const maisonIn = pop(frame, fBorrowingFloor + Math.round(9.5 * fps), fps); // ~79.0s ("Maison Lumière")

  const hideIdleSlot = Math.max(guillotineIn, borrowingFloorIn);

  const headline = !isPhaseB
    ? frame >= fBarelyFlinched
      ? "The Puzzle: Fitch Cut France Out of AA — Markets Barely Flinched"
      : frame >= fMoodys
      ? "Moody's Remains the Last Double-A Holdout — On Negative Watch"
      : "From AAA (2012) to Single-A: France's Credit Rating Slide"
    : frame >= fBorrowingFloor
    ? "The Borrowing Floor: When Paris Pays 5%, All of France Pays More"
    : frame >= fGuillotine
    ? "One More Cut Triggers the Regulatory Guillotine"
    : frame >= fFortySix
    ? "S&P's Cut Broke the Shield — Downgrading 46 Public Agencies"
    : "EU Bank Rules: The Second-Best Rating Buffer Explained";

  const subline = !isPhaseB
    ? "Three of four major credit agencies have already pushed France out of the elite Double-A club"
    : frame >= fBorrowingFloor
    ? "Sovereign bond yields set the floor for cities, home mortgages, and French firms like Maison Lumière"
    : "Why Fitch's first downgrade barely moved markets — and why S&P's follow-up cut changed everything";

  const yearPill = !isPhaseB
    ? frame >= fBarelyFlinched
      ? "WHY NO PANIC?"
      : "AAA → AA- → A+"
    : frame >= fBorrowingFloor
    ? "5% STATE FLOOR"
    : frame >= fGuillotine
    ? "FORCED SELLING RISK"
    : frame >= fFortySix
    ? "46 AGENCIES CUT"
    : "2 OF 3 AA BUFFER";

  const agencies = [
    {
      name: "FITCH RATINGS",
      trail: "AAA (2012) → AA- →",
      grade: "A+",
      outlook: "NEGATIVE OUTLOOK",
      note: "First major agency to drop France out of Double-A.",
      isSingleA: true,
      progress: Math.max(0.5, fitchIn),
    },
    {
      name: "S&P GLOBAL",
      trail: "AAA (2012) → AA- →",
      grade: "A+",
      outlook: "STABLE OUTLOOK",
      note: "Followed Fitch into Single-A — breaking the 2-of-3 AA shield.",
      isSingleA: true,
      progress: Math.max(0.32, spIn),
    },
    {
      name: "SCOPE RATINGS",
      trail: "AA → AA- →",
      grade: "A+",
      outlook: "STABLE OUTLOOK",
      note: "European agency confirmed the Single-A downgrade.",
      isSingleA: true,
      progress: Math.max(0.28, scopeIn),
    },
    {
      name: "MOODY'S",
      trail: "Aaa (2012) → Aa2 →",
      grade: "Aa3",
      outlook: "NEGATIVE OUTLOOK",
      note: "Last Double-A holdout — one notch above Single-A cliff.",
      isSingleA: false,
      progress: Math.max(0.26, moodysIn),
    },
  ];

  return (
    <WideMarginalStage
      chapter="08 · THE CREDIT DOWNGRADE GUILLOTINE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Sovereign Credit Rating Scoreboard */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.ink}`,
              padding: "26px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.muted, letterSpacing: "0.07em" }}>
                FRANCE SOVEREIGN CREDIT RATING SCOREBOARD · 2012 → 2026
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900 }}>
                <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: C.forestSoft, color: C.forest, border: `2px solid ${C.forest}` }}>
                  AAA (2012)
                </span>
                <span style={{ color: C.muted }}>→</span>
                <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: C.brassSoft, color: C.brass, border: `2px solid ${C.brass}` }}>
                  AA-
                </span>
                <span style={{ color: C.muted }}>→</span>
                <span style={{ padding: "5px 12px", borderRadius: 8, backgroundColor: C.oxblood, color: "#FFFDF9", border: `2px solid ${C.ink}` }}>
                  A+ (2026)
                </span>
              </div>
            </div>

            {/* 4 Agency Rating Cards */}
            <div style={{ display: "flex", gap: 20, alignItems: "stretch" }}>
              {agencies.map((ag) => {
                const p = clamp01(ag.progress);
                const accent = ag.isSingleA ? C.oxblood : C.brass;
                const soft = ag.isSingleA ? C.oxbloodSoft : C.brassSoft;

                return (
                  <div
                    key={ag.name}
                    style={{
                      flex: 1,
                      backgroundColor: C.paperWarm,
                      border: `3px solid ${p > 0.35 ? accent : C.border}`,
                      borderRadius: 20,
                      padding: "22px 22px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 12,
                      opacity: Math.max(0.28, p),
                      transform: `translateY(${interpolate(p, [0, 1], [14, 0]).toFixed(1)}px)`,
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.ink, letterSpacing: "0.06em" }}>
                        {ag.name}
                      </div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: C.muted, marginTop: 4 }}>
                        {ag.trail}
                      </div>

                      <div
                        style={{
                          marginTop: 14,
                          padding: "14px 16px",
                          borderRadius: 14,
                          backgroundColor: accent,
                          color: "#FFFDF9",
                          border: `3px solid ${C.ink}`,
                          fontFamily: FONT_MONO,
                          fontSize: 48,
                          fontWeight: 900,
                          textAlign: "center",
                          lineHeight: 1,
                        }}
                      >
                        {ag.grade}
                      </div>
                    </div>

                    <div>
                      <div
                        style={{
                          padding: "7px 12px",
                          borderRadius: 9,
                          backgroundColor: soft,
                          border: `2px solid ${accent}`,
                          fontFamily: FONT_MONO,
                          fontSize: 14,
                          fontWeight: 900,
                          color: accent,
                          textAlign: "center",
                        }}
                      >
                        {ag.outlook}
                      </div>
                      <div style={{ marginTop: 10, fontSize: 17, fontWeight: 600, color: C.muted, lineHeight: 1.32 }}>
                        {ag.note}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <HeroBannerCard
            kicker="THE BOND MARKET PUZZLE"
            headline="Fitch Cut France Out of AA — Markets Barely Flinched"
            idleHeadline="Three Agencies Cut to Single-A · Moody's on Negative Watch"
            badge="WHY NO PANIC?"
            idleBadge="2012 → 2026 SLIDE"
            tone="brass"
            progress={barelyFlinchedIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          <MetricCompareGrid
            minHeight={435}
            items={[
              {
                tag: "EU BANK CAPITAL RULE · 2 OF 3 AGENCIES",
                title: "Second-Best Buffer",
                highlight:
                  fortySixIn > 0.2
                    ? "46 PUBLIC AGENCIES CUT"
                    : shieldBrokeIn > 0.2
                    ? "S&P BROKE THE SHIELD"
                    : "2 OF 3 AA = SAFE TIER",
                highlightStyle: "pill",
                body: "EU banking rules kept French debt in the top tier while 2 of 3 major agencies stayed AA. S&P's cut broke that buffer — triggering instant downgrades across 46 French public agencies.",
                footerPill:
                  fortySixIn > 0.2
                    ? "46 FRENCH CITIES, RAIL & PUBLIC LENDERS DOWNGRADED"
                    : "FITCH ALONE COULDN'T TRIP BANK CAPITAL MANDATES",
                tone: shieldBrokeIn > 0.2 ? "danger" : "brass",
                progress: Math.max(0.55, phaseBIn),
              },
              {
                tag: "MANDATE CLIFF & REAL-ECONOMY FLOOR",
                title: "Guillotine & Floor",
                highlight:
                  borrowingFloorIn > 0.2
                    ? "5% FLOOR → EVERY LOAN UP"
                    : "MOODY'S CUT = FORCED SELLING",
                highlightStyle: "pill",
                body: "If Moody's cuts next, strict fund rules can force automatic selling. Meanwhile, 5% sovereign yields raise borrowing costs for cities, home mortgages, and firms like Maison Lumière.",
                footerPill:
                  maisonIn > 0.2
                    ? "MAISON LUMIÈRE & FAMILIES PAY THE PARIS PREMIUM"
                    : "STATE YIELDS SET THE FLOOR FOR THE WHOLE ECONOMY",
                tone: guillotineIn > 0.2 ? "danger" : "forest",
                progress: Math.max(0.35, Math.max(fortySixIn * 0.6, guillotineIn)),
              },
            ]}
          />

          {/* Pre-reserved bottom swap slot: hint -> BORROWING FLOOR decoder -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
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
                  WHY RATINGS MATTER IN PRACTICE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Sovereign downgrades ripple from Paris straight into everyday loans
                </span>
              </div>
            )}

            {borrowingFloorIn < 0.72 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - borrowingFloorIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="BORROWING FLOOR"
                  meaning="A nation's sovereign bond yield sets the baseline cost of credit — every city, mortgage, and business pays that rate plus a risk markup."
                  tone="brass"
                  progress={guillotineIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERED"
                text="Sovereign yields are the floor for the whole economy — when Paris pays 5%, every French business and family pays more."
                tone="danger"
                progress={borrowingFloorIn}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};
