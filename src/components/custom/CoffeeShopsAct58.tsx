import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  MarginalSceneProps,
  MetricCompareGrid,
  PlainEnglishDecoder,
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

// ============================================================================
// ACT 5: CofAct5LaptopCampers ("act-5-laptop-campers")
// Phase A (0s -> fStarbucks): Full-width MetricCompareGrid (minHeight 420)
//   comparing THE 4-HOUR LAPTOP CAMPER vs QUICK 30-MIN TURNOVER
//   + pre-reserved PlainEnglishDecoder (SEAT TURNOVER, brass)
// Phase B (fStarbucks -> end): Starbucks' Identity Crisis & Pivot Card
//   joining 20-YEAR DRIFT (70%+ OFF-PREMISE) -> FlowArrow -> BACK TO STARBUCKS
//   + pre-reserved bottom swap slot revealing WhyItMatteredBar
// ============================================================================
export const CofAct5LaptopCampers: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCamperRate = trig(wordTimings, "one dollar and twenty-five", fps, 13.5, 0.25);
  const fVisitors = trig(wordTimings, "thirty-minute visitors", fps, 18.0, 0.25);
  const fStarbucks = trig(wordTimings, "reshaped starbucks", fps, 22.5, 0.28);
  const fSeventy = trig(wordTimings, "seventy percent", fps, 27.0, 0.25);
  const fNiccol = trig(wordTimings, "brian niccol", fps, 35.5, 0.25);
  const fSeats = trig(wordTimings, "twenty-five thousand seats", fps, 40.0, 0.25);
  const fWhy = trig(wordTimings, "what does this tension", fps, 44.5, 0.28);

  const isPhaseB = frame >= fStarbucks;

  const camperRateIn = pop(frame, fCamperRate, fps);
  const visitorsIn = pop(frame, fVisitors, fps, 156);
  const phaseBIn = pop(frame, fStarbucks, fps, 138);
  const seventyIn = pop(frame, fSeventy, fps);
  const niccolIn = pop(frame, fNiccol, fps, 152);
  const seatsIn = pop(frame, fSeats, fps, 156);
  const whyIn = pop(frame, fWhy, fps);

  const headline = !isPhaseB
    ? frame >= fVisitors
      ? "Quick 30-Min Visitors Earn 12×–16× More Per Seat"
      : frame >= fCamperRate
      ? "One $5 Latte Across 4 Hours = $1.25 / Seat-Hour"
      : "The Laptop Camper Headache: Rent per Chair"
    : frame >= fWhy
    ? "Warmth Justifies $6 — Lingering Laptops Cap Rent"
    : frame >= fNiccol
    ? "Back to Starbucks: Reclaiming the Third Place"
    : "Starbucks' Identity Crisis: 70%+ Off-Premise";

  const subline = !isPhaseB
    ? frame >= fVisitors
      ? "Seat turnover decides how much commercial real estate revenue every corner table can generate"
      : "Cozy Wi-Fi seating draws customers in — yet a four-hour Zoom session locks up prime square footage"
    : frame >= fWhy
    ? "Every sit-down cafe balances welcoming hospitality against the brutal arithmetic of rent per seat-hour"
    : "Two decades of mobile ordering and drive-thrus slowly turned a neighborhood living room into a pickup counter";

  const yearPill = !isPhaseB
    ? frame >= fVisitors
      ? "12×–16× TURNOVER GAP"
      : "$1.25 / SEAT-HR"
    : frame >= fWhy
    ? "THE CORE TENSION"
    : frame >= fNiccol
    ? "BACK TO STARBUCKS"
    : "70%+ OFF-PREMISE";

  const driftRows = [
    {
      label: "MOBILE APPS & DRIVE-THRUS",
      detail: "Crossed 70% of U.S. sales over two decades of convenience push",
      stat: "70%+ SALES",
      active: seventyIn > 0.1,
    },
    {
      label: "THIRD PLACE ERODED",
      detail: "Warm neighborhood living room turned into a stressed pickup counter",
      stat: "TRAFFIC SLIPPED",
      active: seventyIn > 0.1,
    },
  ];

  const pivotLevers = [
    {
      stat: "−30%",
      label: "MENU CLUTTER CUT",
      detail: "Simpler drinks, faster bar",
      active: niccolIn > 0.12,
    },
    {
      stat: "+25,000",
      label: "SEATS ADDED",
      detail: "Bringing warm rooms back",
      active: seatsIn > 0.12,
    },
    {
      stat: "CERAMIC",
      label: "MUGS RESTORED",
      detail: "Real sit-down cafe ritual",
      active: seatsIn > 0.12,
    },
    {
      stat: "4 MIN",
      label: "TARGET WAIT TIME",
      detail: "Protecting morning speed",
      active: seatsIn > 0.12,
    },
  ];

  return (
    <WideMarginalStage
      chapter="05 · LAPTOP CAMPERS & THIRD PLACE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Phase A: Full-width MetricCompareGrid (minHeight 420) */}
          <MetricCompareGrid
            minHeight={420}
            items={[
              {
                tag: "LINGERING REMOTE WORKER · 4 HOURS",
                title: "THE 4-HOUR LAPTOP CAMPER",
                highlight: "$5 LATTE ÷ 4 HOURS = $1.25 / HR",
                highlightStyle: "pill",
                body: "Buys one $5 latte, plugs into the wall, takes Zoom calls, and locks up prime square footage for half a shift.",
                footerPill: "PRIME CORNER TABLE + WI-FI + POWER",
                tone: "danger",
                progress: Math.max(0.88, camperRateIn),
              },
              {
                tag: "HIGH-VELOCITY SEATING · 30 MIN AVG",
                title: "QUICK 30-MIN TURNOVER",
                highlight: "$15–$20 / SEAT-HOUR",
                highlightStyle: "pill",
                body: "Short coffee catch-ups and rotating commuters let the exact same table earn twelve to sixteen times more rent every hour.",
                footerPill: "12×–16× HIGHER RENT PRODUCTIVITY",
                tone: "forest",
                progress: Math.max(0.34, visitorsIn),
              },
            ]}
          />

          {/* Pre-reserved bottom PlainEnglishDecoder (SEAT TURNOVER, brass) */}
          <div style={{ width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
            <PlainEnglishDecoder
              acronym="SEAT TURNOVER"
              meaning="How many paying customers rotate through a table each hour — lingering laptops quietly cap how much rent every chair can earn."
              tone="brass"
              progress={1}
              large
            />
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 18, opacity: Math.max(0.32, phaseBIn) }}>
          {/* Top Slim Context Banner */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              borderRadius: 18,
              backgroundColor: niccolIn > 0.15 ? C.forest : C.paperWarm,
              color: niccolIn > 0.15 ? "#FFFDF9" : C.ink,
              border: `3px solid ${C.ink}`,
              padding: "14px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  padding: "7px 15px",
                  borderRadius: 10,
                  backgroundColor: niccolIn > 0.15 ? "rgba(20,20,20,0.30)" : C.ink,
                  border: niccolIn > 0.15 ? "1.5px solid rgba(255,253,249,0.42)" : "none",
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  letterSpacing: "0.07em",
                  whiteSpace: "nowrap",
                }}
              >
                STARBUCKS IDENTITY CRISIS
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 900,
                  color: niccolIn > 0.15 ? "#FFFDF9" : C.ink,
                  letterSpacing: "0.03em",
                  whiteSpace: "nowrap",
                }}
              >
                PICKUP SPEED VS. THIRD PLACE HOSPITALITY
              </span>
            </div>

            <span
              style={{
                padding: "7px 16px",
                borderRadius: 10,
                backgroundColor: niccolIn > 0.15 ? C.brass : C.oxblood,
                color: "#FFFDF9",
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {niccolIn > 0.15 ? "CEO TURNAROUND PIVOT" : "20-YEAR OFF-PREMISE DRIFT"}
            </span>
          </div>

          {/* Two Bold Side-by-Side Cards Joined by FlowArrow */}
          <div style={{ width: "100%", display: "flex", alignItems: "stretch", gap: 16 }}>
            {/* LEFT CARD: 20-YEAR DRIFT · 70%+ OFF-PREMISE */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 0.96,
                minHeight: 388,
                border: `3.5px solid ${C.oxblood}`,
                padding: "22px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.oxblood,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  20-YEAR DRIFT · 70%+ OFF-PREMISE
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 34,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 6,
                    lineHeight: 1.1,
                  }}
                >
                  From Living Room to Pickup Counter
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {driftRows.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      borderRadius: 14,
                      padding: "14px 18px",
                      backgroundColor: row.active ? C.oxbloodSoft : C.paperWarm,
                      border: `2.5px solid ${row.active ? C.oxblood : C.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 14,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 16,
                          fontWeight: 900,
                          color: C.ink,
                          letterSpacing: "0.04em",
                        }}
                      >
                        {row.label}
                      </div>
                      <div style={{ fontSize: 19, fontWeight: 600, color: C.muted, marginTop: 4, lineHeight: 1.32 }}>
                        {row.detail}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "9px 14px",
                        borderRadius: 10,
                        backgroundColor: row.active ? C.oxblood : C.card,
                        color: row.active ? "#FFFDF9" : C.oxblood,
                        border: `2px solid ${row.active ? C.ink : C.oxblood}`,
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      {row.stat}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: 12,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                  textAlign: "center",
                  letterSpacing: "0.04em",
                }}
              >
                STRESSED COUNTER · LOST THIRD PLACE MAGIC
              </div>
            </div>

            {/* CENTER FLOW ARROW */}
            <div
              style={{
                width: 186,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <FlowArrow
                label="CEO PIVOT"
                sublabel="Traffic slipped"
                tone="forest"
                progress={Math.max(0.42, niccolIn)}
                width={186}
                large
              />
              <div
                style={{
                  padding: "8px 14px",
                  borderRadius: 10,
                  backgroundColor: niccolIn > 0.12 ? C.forestSoft : C.paperWarm,
                  border: `2px solid ${niccolIn > 0.12 ? C.forest : C.border}`,
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                  color: niccolIn > 0.12 ? C.forest : C.muted,
                  textAlign: "center",
                  letterSpacing: "0.05em",
                  opacity: Math.max(0.45, niccolIn),
                }}
              >
                RESET THE ROOM
              </div>
            </div>

            {/* RIGHT CARD: BACK TO STARBUCKS · BRIAN NICCOL */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1.08,
                minHeight: 388,
                border: `3.5px solid ${niccolIn > 0.12 ? C.forest : C.border}`,
                padding: "22px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
                opacity: Math.max(0.42, niccolIn),
                transform: `translateX(${interpolate(niccolIn, [0, 1], [16, 0]).toFixed(1)}px)`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.forest,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  BACK TO STARBUCKS · BRIAN NICCOL
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 34,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 6,
                    lineHeight: 1.1,
                  }}
                >
                  Four Levers to Rebuild Warmth &amp; Speed
                </div>
              </div>

              {/* 2x2 Turnaround Levers Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {pivotLevers.map((lever) => (
                  <div
                    key={lever.label}
                    style={{
                      borderRadius: 14,
                      padding: "13px 16px",
                      backgroundColor: lever.active ? C.forestSoft : C.paperWarm,
                      border: `2.5px solid ${lever.active ? C.forest : C.border}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 26,
                          fontWeight: 900,
                          color: lever.active ? C.forest : C.ink,
                        }}
                      >
                        {lever.stat}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 13.5,
                          fontWeight: 900,
                          color: C.ink,
                          letterSpacing: "0.04em",
                        }}
                      >
                        {lever.label}
                      </span>
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 600, color: C.muted }}>
                      {lever.detail}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: 12,
                  backgroundColor: niccolIn > 0.12 ? C.forest : C.paperWarm,
                  color: niccolIn > 0.12 ? "#FFFDF9" : C.muted,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                  textAlign: "center",
                  letterSpacing: "0.04em",
                }}
              >
                WARM HOSPITALITY + 4-MINUTE BAR DISCIPLINE
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot (minHeight 120) */}
          <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                opacity: clamp01(1 - whyIn * 2),
                pointerEvents: "none",
              }}
            >
              <PlainEnglishDecoder
                acronym="THE THIRD PLACE"
                meaning="A warm social space between home and work — inviting enough to justify a $6 cup without turning tables into free all-day offices."
                tone="brass"
                progress={1}
                large
              />
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT THIS TENSION MEANS"
                text="Warm atmosphere justifies a $6 price tag, yet lingering laptops silently cap how much rent every table can pay."
                tone="danger"
                progress={whyIn}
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
// ACT 6: CofAct6ColdModifiers ("act-6-cold-modifiers")
// Phase A (0s -> fJackpot): Custom Editorial SVG Cold-Drink Surge Chart
//   (width=1020, height=315, viewBox="0 0 760 236") showing 2013: 37% -> 2025: 78%
//   paired with right-side 2-card benefits stack (CURES THE 3 PM SLUMP | CHEAP ICE)
// Phase B (fJackpot -> end): The $1 Billion Modifier Stack Card
//   ($5.50 BASE ICED LATTE -> +$1.25 COLD FOAM / +$0.80 SYRUP / +$0.45+ EXTRA SHOT
//   -> $8.00 TICKET · $1B+/YR AT STARBUCKS!) + pre-reserved WhyItMatteredBar swap slot
// ============================================================================
export const CofAct6ColdModifiers: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f37 = trig(wordTimings, "thirty-seven percent", fps, 9.4, 0.25);
  const f78 = trig(wordTimings, "seventy-eight percent", fps, 14.0, 0.25);
  const fAfternoon = trig(wordTimings, "dead afternoon", fps, 22.6, 0.25);
  const fIce = trig(wordTimings, "fractions of a penny", fps, 29.4, 0.25);
  const fJackpot = trig(wordTimings, "true jackpot", fps, 33.5, 0.28);
  const fFoam = trig(wordTimings, "cold foam", fps, 36.6, 0.25);
  const fSyrup = trig(wordTimings, "eighty-cent syrups", fps, 37.8, 0.25);
  const fShot = trig(wordTimings, "extra shots", fps, 39.0, 0.25);
  const fEight = trig(wordTimings, "eight dollars", fps, 42.6, 0.25);
  const fBillion = trig(wordTimings, "one billion dollars", fps, 46.0, 0.25);
  const fWhy = trig(wordTimings, "why does this shift", fps, 48.0, 0.28);

  const isPhaseB = frame >= fJackpot;

  const bar37In = pop(frame, f37, fps, 140);
  const bar78In = pop(frame, f78, fps, 134);
  const afternoonIn = pop(frame, fAfternoon, fps, 150);
  const iceIn = pop(frame, fIce, fps, 152);

  const phaseBIn = pop(frame, fJackpot, fps, 138);
  const foamIn = pop(frame, fFoam, fps, 156);
  const syrupIn = pop(frame, fSyrup, fps, 156);
  const shotIn = pop(frame, fShot, fps, 156);
  const eightIn = pop(frame, fEight, fps, 158);
  const billionIn = pop(frame, fBillion, fps, 165);
  const whyIn = pop(frame, fWhy, fps);

  // SVG bar math inside viewBox="0 0 760 236"
  // Plot y: 18 (100%) to 192 (0%) -> 1.74px per percentage point
  const plotBottom = 192;
  const pxPerPct = 1.74;
  const pct2013 = interpolate(bar37In, [0, 1], [28, 37]);
  const pct2025 = interpolate(bar78In, [0, 1], [37, 78]);
  const h2013 = pct2013 * pxPerPct;
  const y2013 = plotBottom - h2013;
  const h2025 = pct2025 * pxPerPct;
  const y2025 = plotBottom - h2025;
  const y37Line = plotBottom - 37 * pxPerPct; // 127.62
  const y78Line = plotBottom - 78 * pxPerPct; // 56.28
  const surgeActive = bar78In > 0.22;

  const headline = !isPhaseB
    ? frame >= fIce
      ? "Ice Fills the Cup for Pennies & Skips Steaming"
      : frame >= fAfternoon
      ? "Iced Drinks Cure the Dead 3 PM Afternoon Slump"
      : frame >= f78
      ? "Starbucks Cold Share More Than Doubled: 37% → 78%"
      : "How Cold Drinks Unlocked Explosive New Margins"
    : frame >= fWhy
    ? "Plain Coffee Is a Commodity · Cold Modifiers Print Margin"
    : frame >= fBillion
    ? "Modifiers Alone Bring In Over $1 Billion / Year"
    : "The $1 Billion Jackpot: Cold Drink Customization";

  const subline = !isPhaseB
    ? frame >= f78
      ? "Cold beverages grew from 37% of Starbucks U.S. drink sales in 2013 to nearly 78% by 2025"
      : "When hot morning drip drops off after 10 a.m., giant chains turned iced drinks into an all-day profit engine"
    : frame >= fWhy
    ? "Foams, syrups, and extra shots cost pennies to pour while lifting a $5.50 iced latte to $8.00"
    : "Cold drinks invite effortless high-margin add-ons that hot black coffee rarely attracts";

  const yearPill = !isPhaseB
    ? frame >= f78
      ? "37% → 78% COLD"
      : "2013–2025 SURGE"
    : frame >= fBillion
    ? "$1B+/YR MODIFIERS"
    : frame >= fEight
    ? "$5.50 → $8.00 TICKET"
    : "CUSTOMIZATION JACKPOT";

  const modifierAddons = [
    {
      price: "+$1.25",
      name: "COLD FOAM",
      detail: "Whipped topper poured in seconds · costs pennies",
      tone: "brass" as const,
      progress: foamIn,
    },
    {
      price: "+$0.80",
      name: "FLAVORED SYRUP",
      detail: "2–3 pumps of vanilla, caramel, or brown sugar",
      tone: "brass" as const,
      progress: syrupIn,
    },
    {
      price: "+$0.45+",
      name: "EXTRA SHOT / ALT MILK",
      detail: "Stacked customization turning base espresso premium",
      tone: "forest" as const,
      progress: shotIn,
    },
  ];

  return (
    <WideMarginalStage
      chapter="06 · COLD DRINKS & $1B MODIFIERS"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 20 }}>
          {/* Phase A Main Card: Left SVG Cold-Drink Surge Chart + Right 2-Card Benefits Stack */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${surgeActive ? C.forest : C.ink}`,
              padding: "24px 30px",
              display: "flex",
              alignItems: "stretch",
              gap: 28,
            }}
          >
            {/* Left: width=1020, height=315, viewBox="0 0 760 236" Editorial SVG */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: C.muted,
                      letterSpacing: "0.08em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    STARBUCKS U.S. BEVERAGE SALES · COLD DRINK SHARE
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 32,
                      fontWeight: 900,
                      color: C.ink,
                      marginTop: 2,
                      lineHeight: 1.1,
                    }}
                  >
                    Cold Beverage Surge: 2013 vs. 2025
                  </div>
                </div>

                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 11,
                    backgroundColor: surgeActive ? C.forest : C.brass,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {surgeActive ? "37% → 78% · MORE THAN DOUBLED!" : "2013 BASELINE: 37% COLD"}
                </div>
              </div>

              <svg
                width={1020}
                height={315}
                viewBox="0 0 760 236"
                style={{ width: 1020, height: 315, display: "block", overflow: "hidden" }}
              >
                {/* Bounded plot background */}
                <rect x="72" y="18" width="664" height="174" rx="8" fill={C.paper} stroke={C.border} strokeWidth="1.5" />

                {/* Horizontal Gridlines (75%, 50%, 25%) */}
                <line x1="72" y1="61.5" x2="736" y2="61.5" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" strokeDasharray="5 5" />
                <line x1="72" y1="105" x2="736" y2="105" stroke="rgba(20,20,20,0.12)" strokeWidth="1.3" strokeDasharray="5 5" />
                <line x1="72" y1="148.5" x2="736" y2="148.5" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" strokeDasharray="5 5" />

                {/* Axes */}
                <line x1="72" y1="18" x2="72" y2="192" stroke={C.ink} strokeWidth="2.4" />
                <line x1="72" y1="192" x2="736" y2="192" stroke={C.ink} strokeWidth="2.4" />

                {/* Y-Axis Labels */}
                <text x="62" y="23" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.muted}>
                  100%
                </text>
                <text x="62" y="65.5" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.forest}>
                  75%
                </text>
                <text x="62" y="109" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                  50%
                </text>
                <text x="62" y="152.5" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                  25%
                </text>
                <text x="62" y="196" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.ink}>
                  0%
                </text>

                {/* Dashed 37% Baseline Benchmark Extending to Right Bracket */}
                <line
                  x1="72"
                  y1={y37Line.toFixed(1)}
                  x2="554"
                  y2={y37Line.toFixed(1)}
                  stroke={C.brass}
                  strokeWidth="1.8"
                  strokeDasharray="6 5"
                />

                {/* Pre-reserved Ghost Target Guide for 2025 Bar */}
                <rect
                  x="364"
                  y={y78Line.toFixed(1)}
                  width="166"
                  height={(plotBottom - y78Line).toFixed(1)}
                  rx="8"
                  fill="rgba(15, 61, 46, 0.05)"
                  stroke="rgba(15, 61, 46, 0.25)"
                  strokeWidth="1.8"
                  strokeDasharray="6 5"
                />

                {/* Bar 1: 2013 Cold Share (37%, Warm Amber) */}
                <rect
                  x="126"
                  y={y2013.toFixed(1)}
                  width="158"
                  height={h2013.toFixed(1)}
                  rx="8"
                  fill={C.brass}
                  stroke={C.ink}
                  strokeWidth="2.6"
                />
                {/* Opaque Value Plaque Above Bar 1 (generous width 166px) */}
                <rect
                  x="122"
                  y={(y2013 - 33).toFixed(1)}
                  width="166"
                  height="26"
                  rx="7"
                  fill={C.paperWarm}
                  stroke={C.brass}
                  strokeWidth="2"
                />
                <text
                  x="205"
                  y={(y2013 - 15.5).toFixed(1)}
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="13.5"
                  fontWeight="900"
                  fill={C.brass}
                >
                  2013: 37%
                </text>
                {/* Text inside Bar 1 */}
                <text x="205" y="156" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#FFFDF9">
                  HOT DOMINATED
                </text>
                <text x="205" y="174" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#FEF3C7">
                  63% HOT DRINKS
                </text>

                {/* Curved Rise Connector Arrow (2013 -> 2025) */}
                <g opacity={Math.max(0.28, bar78In)}>
                  <path
                    d="M 294 114 Q 326 70 352 68"
                    fill="none"
                    stroke={C.forest}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <polygon points="358,68 346,62 348,74" fill={C.forest} />
                </g>

                {/* Bar 2: 2025 Cold Share (78%, Forest/Emerald) */}
                <rect
                  x="364"
                  y={y2025.toFixed(1)}
                  width="166"
                  height={h2025.toFixed(1)}
                  rx="8"
                  fill={C.forest}
                  stroke={C.ink}
                  strokeWidth="2.6"
                />
                {/* Crisp white dashed 37% divider line inside Bar 2 */}
                {h2025 > 76 && (
                  <line
                    x1="366"
                    y1={y37Line.toFixed(1)}
                    x2="528"
                    y2={y37Line.toFixed(1)}
                    stroke="#FFFDF9"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                )}
                {/* Opaque Value Plaque Above Bar 2 (generous width 178px) */}
                <rect
                  x="358"
                  y={(y2025 - 33).toFixed(1)}
                  width="178"
                  height="26"
                  rx="7"
                  fill={surgeActive ? C.forest : C.card}
                  stroke={C.ink}
                  strokeWidth="2"
                />
                <text
                  x="447"
                  y={(y2025 - 15.5).toFixed(1)}
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="13.5"
                  fontWeight="900"
                  fill={surgeActive ? "#FFFDF9" : C.forest}
                >
                  {`2025: ${Math.round(pct2025)}% COLD`}
                </text>

                {/* Labels inside Bar 2 */}
                {bar78In > 0.55 && (
                  <g opacity={clamp01((bar78In - 0.55) * 2.5)}>
                    <text x="447" y="88" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill="#FEF3C7">
                      +41 PTS SURGE
                    </text>
                    <text x="447" y="106" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#FFFDF9">
                      ICED · COLD BREW
                    </text>
                  </g>
                )}
                <text x="447" y="162" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="rgba(255,253,249,0.86)">
                  37% ORIGINAL BASE
                </text>

                {/* Right Dimension Bracket + Generous Opaque Callout Plaque */}
                <g opacity={Math.max(0.24, bar78In)}>
                  <line x1="546" y1={y78Line.toFixed(1)} x2="546" y2={y37Line.toFixed(1)} stroke={C.forest} strokeWidth="2.6" />
                  <line x1="538" y1={y78Line.toFixed(1)} x2="554" y2={y78Line.toFixed(1)} stroke={C.forest} strokeWidth="2.6" />
                  <line x1="538" y1={y37Line.toFixed(1)} x2="554" y2={y37Line.toFixed(1)} stroke={C.forest} strokeWidth="2.6" />
                  <line x1="546" y1="92" x2="560" y2="92" stroke={C.forest} strokeWidth="2.4" />

                  <rect
                    x="560"
                    y="56"
                    width="166"
                    height="72"
                    rx="10"
                    fill={surgeActive ? C.forest : C.card}
                    stroke={C.ink}
                    strokeWidth="2.2"
                  />
                  <text
                    x="643"
                    y="78"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="11"
                    fontWeight="900"
                    fill={surgeActive ? "#FEF3C7" : C.muted}
                  >
                    12-YEAR JUMP
                  </text>
                  <text
                    x="643"
                    y="98"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="14"
                    fontWeight="900"
                    fill={surgeActive ? "#FFFDF9" : C.forest}
                  >
                    MORE THAN
                  </text>
                  <text
                    x="643"
                    y="116"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="14"
                    fontWeight="900"
                    fill={surgeActive ? "#FFFDF9" : C.forest}
                  >
                    DOUBLED!
                  </text>
                </g>

                {/* X-Axis Captions */}
                <text x="205" y="212" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.brass}>
                  2013 MIX
                </text>
                <text x="205" y="228" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.8" fontWeight="800" fill={C.muted}>
                  37% COLD BEVERAGES
                </text>

                <text x="447" y="212" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>
                  2025 MIX
                </text>
                <text x="447" y="228" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.8" fontWeight="800" fill={C.muted}>
                  NEARLY 4 IN 5 DRINKS COLD
                </text>
              </svg>
            </div>

            {/* Right: 2-Card Benefits Stack */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
              {/* Benefit Card 1: CURES THE 3 PM SLUMP */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: afternoonIn > 0.15 ? C.forestSoft : C.paperWarm,
                  border: `3px solid ${afternoonIn > 0.15 ? C.forest : C.border}`,
                  borderRadius: 20,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: Math.max(0.45, afternoonIn),
                  transform: `translateX(${interpolate(afternoonIn, [0, 1], [14, 0]).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: C.forest,
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    REASON 01 · AFTERNOON DEMAND
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 30,
                      fontWeight: 900,
                      color: C.ink,
                      marginTop: 6,
                      lineHeight: 1.12,
                    }}
                  >
                    CURES THE 3 PM SLUMP
                  </div>
                  <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
                    Younger customers crave iced treats at 3 p.m., monetizing quiet afternoon rent.
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    padding: "9px 14px",
                    borderRadius: 10,
                    backgroundColor: afternoonIn > 0.15 ? C.forest : C.card,
                    color: afternoonIn > 0.15 ? "#FFFDF9" : C.forest,
                    border: `2px solid ${afternoonIn > 0.15 ? C.ink : C.forest}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    textAlign: "center",
                  }}
                >
                  FILLS DEAD 2–5 PM HOURS
                </div>
              </div>

              {/* Benefit Card 2: CHEAP ICE · ZERO STEAMING TIME */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: iceIn > 0.15 ? C.brassSoft : C.paperWarm,
                  border: `3px solid ${iceIn > 0.15 ? C.brass : C.border}`,
                  borderRadius: 20,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: Math.max(0.42, iceIn),
                  transform: `translateX(${interpolate(iceIn, [0, 1], [14, 0]).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: C.brass,
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    REASON 02 · COST &amp; BAR SPEED
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 28,
                      fontWeight: 900,
                      color: C.ink,
                      marginTop: 6,
                      lineHeight: 1.12,
                    }}
                  >
                    CHEAP ICE · ZERO STEAMING TIME
                  </div>
                  <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
                    Ice fills cup volume for fractions of a penny and skips slow milk steaming.
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    padding: "9px 14px",
                    borderRadius: 10,
                    backgroundColor: iceIn > 0.15 ? C.brass : C.card,
                    color: iceIn > 0.15 ? "#FFFDF9" : C.brass,
                    border: `2px solid ${iceIn > 0.15 ? C.ink : C.brass}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    textAlign: "center",
                  }}
                >
                  PENNIES IN COST · FASTER BAR
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved Bottom Bar in Phase A */}
          <div style={{ width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
            <PlainEnglishDecoder
              acronym="DAYPART EXPANSION"
              meaning="Extending demand beyond the 7–10 a.m. rush into afternoon iced drinks — earning fresh revenue from rent and staff already on the clock."
              tone="forest"
              progress={1}
              large
            />
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 20, opacity: Math.max(0.32, phaseBIn) }}>
          {/* Phase B: The $1 Billion Modifier Stack Card */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${eightIn > 0.15 ? C.forest : C.ink}`,
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {/* Card Header Row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.forest,
                    letterSpacing: "0.07em",
                    whiteSpace: "nowrap",
                  }}
                >
                  REASON 03 · THE TRUE JACKPOT · COLD DRINK MODIFIERS
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 36,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 4,
                    lineHeight: 1.1,
                  }}
                >
                  The $1 Billion Modifier Stack
                </div>
              </div>

              <div
                style={{
                  padding: "11px 22px",
                  borderRadius: 12,
                  backgroundColor: billionIn > 0.15 ? C.brass : C.forest,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                  transform: `scale(${interpolate(billionIn, [0, 1], [0.95, 1.03]).toFixed(3)})`,
                }}
              >
                $1B+ / YR AT STARBUCKS!
              </div>
            </div>

            {/* Ticket-Builder Horizontal Flow: Base Drink -> Stacked Add-On Pills -> $8.00 Final Ticket */}
            <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 14 }}>
              {/* Left: $5.50 BASE ICED LATTE */}
              <div
                style={{
                  flex: 0.9,
                  minHeight: 254,
                  backgroundColor: C.paperWarm,
                  border: `3px solid ${C.ink}`,
                  borderRadius: 20,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: C.muted,
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    STARTING ORDER
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 48,
                      fontWeight: 900,
                      color: C.ink,
                      marginTop: 8,
                      lineHeight: 1.05,
                    }}
                  >
                    $5.50
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 27,
                      fontWeight: 900,
                      color: C.ink,
                      marginTop: 8,
                      lineHeight: 1.12,
                    }}
                  >
                    BASE ICED LATTE
                  </div>
                  <div style={{ fontSize: 18, color: C.muted, fontWeight: 600, marginTop: 8, lineHeight: 1.32 }}>
                    Standard iced espresso &amp; milk before customization.
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    padding: "9px 14px",
                    borderRadius: 10,
                    backgroundColor: C.card,
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.ink,
                    textAlign: "center",
                  }}
                >
                  COMMODITY ENTRY TICKET
                </div>
              </div>

              {/* Arrow 1 */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <FlowArrow
                  label="+ TOPPINGS"
                  sublabel="Pennies in cost"
                  tone="brass"
                  progress={Math.max(0.45, foamIn)}
                  width={150}
                  large
                />
              </div>

              {/* Center: Stacked Modifier Add-On Pills */}
              <div style={{ flex: 1.24, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 11 }}>
                {modifierAddons.map((mod) => {
                  const active = mod.progress > 0.12;
                  const accent = mod.tone === "forest" ? C.forest : C.brass;
                  const soft = mod.tone === "forest" ? C.forestSoft : C.brassSoft;
                  return (
                    <div
                      key={mod.name}
                      style={{
                        flex: 1,
                        borderRadius: 15,
                        padding: "12px 18px",
                        backgroundColor: active ? soft : C.paper,
                        border: `2.5px solid ${active ? accent : C.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 14,
                        opacity: Math.max(0.38, mod.progress),
                        transform: `translateY(${interpolate(mod.progress, [0, 1], [10, 0]).toFixed(1)}px)`,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 19,
                            fontWeight: 900,
                            color: C.ink,
                            letterSpacing: "0.03em",
                          }}
                        >
                          {mod.name}
                        </div>
                        <div style={{ fontSize: 17, fontWeight: 600, color: C.muted, marginTop: 2 }}>
                          {mod.detail}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "9px 15px",
                          borderRadius: 10,
                          backgroundColor: active ? accent : C.card,
                          color: active ? "#FFFDF9" : accent,
                          border: `2px solid ${active ? C.ink : accent}`,
                          fontFamily: FONT_MONO,
                          fontSize: 21,
                          fontWeight: 900,
                          whiteSpace: "nowrap",
                          flexShrink: 0,
                        }}
                      >
                        {mod.price}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Arrow 2 */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <FlowArrow
                  label="= TOTAL"
                  sublabel="+$2.50 lift"
                  tone="forest"
                  progress={Math.max(0.45, eightIn)}
                  width={150}
                  large
                />
              </div>

              {/* Right: $8.00 TICKET · $1B+/YR AT STARBUCKS! */}
              <div
                style={{
                  flex: 1.04,
                  minHeight: 254,
                  backgroundColor: eightIn > 0.15 ? C.forest : C.forestSoft,
                  color: eightIn > 0.15 ? "#FFFDF9" : C.ink,
                  border: `3.5px solid ${C.ink}`,
                  borderRadius: 20,
                  padding: "20px 24px",
                  boxShadow: eightIn > 0.15 ? "8px 8px 0 rgba(20,20,20,0.16)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: Math.max(0.42, eightIn),
                  transform: `translateY(${interpolate(eightIn, [0, 1], [12, 0]).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: eightIn > 0.15 ? "#FEF3C7" : C.forest,
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    CUSTOMIZED TICKET
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 50,
                      fontWeight: 900,
                      color: eightIn > 0.15 ? "#FFFDF9" : C.forest,
                      marginTop: 6,
                      lineHeight: 1.04,
                    }}
                  >
                    $8.00
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 26,
                      fontWeight: 900,
                      marginTop: 6,
                      lineHeight: 1.12,
                      color: eightIn > 0.15 ? "#FFFDF9" : C.ink,
                    }}
                  >
                    SOFTWARE-LIKE MARGIN
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      marginTop: 6,
                      lineHeight: 1.3,
                      color: eightIn > 0.15 ? "rgba(255,253,249,0.90)" : C.muted,
                    }}
                  >
                    +$2.50 in toppings costing mere pennies to pour.
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    padding: "10px 14px",
                    borderRadius: 10,
                    backgroundColor: billionIn > 0.15 ? C.brass : "rgba(20,20,20,0.28)",
                    color: "#FFFDF9",
                    border: `2px solid ${billionIn > 0.15 ? C.ink : "rgba(255,253,249,0.45)"}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16.5,
                    fontWeight: 900,
                    textAlign: "center",
                    whiteSpace: "nowrap",
                  }}
                >
                  $1B+/YR AT STARBUCKS!
                </div>
              </div>
            </div>

            {/* Bottom Summary Strip Inside Card */}
            <div
              style={{
                padding: "12px 22px",
                borderRadius: 12,
                backgroundColor: billionIn > 0.12 ? C.forestSoft : C.paperWarm,
                border: `2.5px solid ${billionIn > 0.12 ? C.forest : C.border}`,
                textAlign: "center",
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: billionIn > 0.12 ? C.forest : C.ink,
                letterSpacing: "0.04em",
              }}
            >
              $5.50 BASE + $1.25 FOAM + $0.80 SYRUP + $0.45+ EXTRA SHOT = $8.00 HIGH-MARGIN TICKET
            </div>
          </div>

          {/* Single Pre-Reserved Bottom Swap Slot (minHeight 120) */}
          <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                opacity: clamp01(1 - whyIn * 2),
                pointerEvents: "none",
              }}
            >
              <PlainEnglishDecoder
                acronym="MODIFIER MARGIN"
                meaning="Cold foams, syrups, and extra shots cost pennies in ingredients yet lift drink prices by $2.50+ with zero extra rent."
                tone="brass"
                progress={1}
                large
              />
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY THIS SHIFT MATTERS"
                text="Plain coffee is a commodity; customizable cold drinks manufacture software-like margins."
                tone="forest"
                progress={whyIn}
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
// ACT 7: CofAct7PastryTrap ("act-7-pastry-trap")
// Top comparison strip: ESPRESSO GROSS MARGIN: 78% vs FRESH CROISSANT: ~50% + EVENING WASTE
// Wide CopperCup Coffee Average Ticket Multiplier Card with animated FlowArrow steps:
//   Step 01 ($6.00 LATTE) -> Step 02 (+$4.50 CROISSANT) -> Step 03 ($10.50 TOTAL · +$2.25 PROFIT!)
// Single pre-reserved bottom swap slot (AVERAGE TICKET SIZE -> WHY THE PASTRY CASE MATTERS)
// ============================================================================
export const CofAct7PastryTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFifty = trig(wordTimings, "fifty percent", fps, 10.2, 0.25);
  const fTicket = trig(wordTimings, "average ticket size", fps, 18.9, 0.25);
  const fLatte = trig(wordTimings, "six-dollar latte", fps, 25.6, 0.25);
  const fCroissant = trig(wordTimings, "four-dollar-fifty", fps, 27.5, 0.25);
  const fJump = trig(wordTimings, "seventy-five percent", fps, 37.0, 0.25);
  const fWhy = trig(wordTimings, "why does the pastry case", fps, 44.5, 0.28);

  const fiftyIn = pop(frame, fFifty, fps, 148);
  const ticketIn = pop(frame, fTicket, fps, 145);
  const latteIn = pop(frame, fLatte, fps, 150);
  const croissantIn = pop(frame, fCroissant, fps, 154);
  const jumpIn = pop(frame, fJump, fps, 160);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "Lifting Ticket Size Is How a Cafe Doubles Net Profit"
      : frame >= fJump
      ? "One Croissant Jumps the Ticket +75% to $10.50"
      : frame >= fCroissant
      ? "5 Seconds With Tongs: Zero Extra Rent or Labor"
      : frame >= fTicket
      ? "CopperCup Coffee: The Average Ticket Multiplier"
      : "The Pastry Paradox: Lower Margins, Higher Profit";

  const subline =
    frame >= fWhy
      ? "Even with ~50% margins and evening waste, food add-ons drop pure incremental profit straight into the till"
      : "Why every profitable cafe pushes 50%-margin croissants beside 78%-margin espresso";

  const yearPill =
    frame >= fWhy
      ? "2× NET PROFIT LEVER"
      : frame >= fJump
      ? "+75% TICKET JUMP"
      : frame >= fCroissant
      ? "5 SEC WITH TONGS"
      : frame >= fFifty
      ? "78% VS ~50% MARGIN"
      : "PASTRY PARADOX";

  const steps = [
    {
      kicker: "STEP 01 · ALREADY AT REGISTER",
      title: "$6.00 LATTE",
      body: "Barista already greeted the customer, tapped the POS screen, and ran the card.",
      stat: "FIXED OVERHEAD COVERED",
      accent: C.forest,
      soft: C.forestSoft,
      solid: false,
      progress: Math.max(0.75, Math.max(ticketIn, latteIn)),
    },
    {
      kicker: "STEP 02 · 5 SECONDS WITH TONGS",
      title: "+$4.50 CROISSANT",
      body: "Dropped into a bag with zero extra corner rent, zero extra barista shift, and zero marketing.",
      stat: "$0 EXTRA RENT · $0 EXTRA SHIFT",
      accent: C.brass,
      soft: C.brassSoft,
      solid: false,
      progress: Math.max(0.4, croissantIn),
    },
    {
      kicker: "STEP 03 · +75% TICKET JUMP",
      title: "$10.50 TOTAL",
      body: "Same customer, same register swipe — adding pure incremental gross dollars right to the till.",
      stat: "+$2.25 PURE EXTRA GROSS PROFIT!",
      accent: C.forest,
      soft: C.forestSoft,
      solid: jumpIn > 0.15,
      progress: Math.max(0.38, jumpIn),
    },
  ];

  return (
    <WideMarginalStage
      chapter="07 · THE PASTRY & TICKET PLAY"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 16 }}>
        {/* Top Margin Paradox Comparison Strip */}
        <div style={{ width: "100%", display: "flex", alignItems: "stretch", gap: 16 }}>
          {/* Left: ESPRESSO GROSS MARGIN: 78% */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 0.96,
              borderRadius: 18,
              border: `3px solid ${C.forest}`,
              padding: "14px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                  color: C.forest,
                  letterSpacing: "0.07em",
                  whiteSpace: "nowrap",
                }}
              >
                COFFEE BENCHMARK
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  color: C.ink,
                  marginTop: 3,
                  whiteSpace: "nowrap",
                }}
              >
                ESPRESSO GROSS MARGIN: 78%
              </div>
            </div>
            <span
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: C.forest,
                color: "#FFFDF9",
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              78% MARGIN
            </span>
          </div>

          {/* Center VS Badge */}
          <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: C.ink,
                color: "#FFFDF9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
              }}
            >
              VS
            </div>
          </div>

          {/* Right: FRESH CROISSANT: ~50% + EVENING WASTE */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 1.14,
              borderRadius: 18,
              backgroundColor: fiftyIn > 0.12 ? C.brassSoft : C.card,
              border: `3px solid ${fiftyIn > 0.12 ? C.brass : C.border}`,
              padding: "14px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              opacity: Math.max(0.45, fiftyIn),
              transform: `translateX(${interpolate(fiftyIn, [0, 1], [14, 0]).toFixed(1)}px)`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                  color: C.oxblood,
                  letterSpacing: "0.07em",
                  whiteSpace: "nowrap",
                }}
              >
                GLASS PASTRY CASE PARADOX
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  color: C.ink,
                  marginTop: 3,
                  whiteSpace: "nowrap",
                }}
              >
                FRESH CROISSANT: ~50% + EVENING WASTE
              </div>
            </div>
            <span
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: fiftyIn > 0.12 ? C.oxblood : C.paperWarm,
                color: fiftyIn > 0.12 ? "#FFFDF9" : C.oxblood,
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              UNSOLD → BIN
            </span>
          </div>
        </div>

        {/* Wide CopperCup Coffee Average Ticket Multiplier Card */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            border: `3.5px solid ${jumpIn > 0.15 ? C.forest : C.ink}`,
            padding: "22px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Card Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.forest,
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                COPPERCUP COFFEE · AVERAGE TICKET MULTIPLIER
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 34,
                  fontWeight: 900,
                  color: C.ink,
                  marginTop: 3,
                  lineHeight: 1.1,
                }}
              >
                How One 5-Second Food Add-On Supercharges Cash Profit
              </div>
            </div>

            <div
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                backgroundColor: jumpIn > 0.15 ? C.forest : C.paperWarm,
                color: jumpIn > 0.15 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {jumpIn > 0.15 ? "$6.00 → $10.50 (+75%)" : "$6.00 BASE SWIPE"}
            </div>
          </div>

          {/* 3-Step Flow Row with Animated FlowArrows */}
          <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 12 }}>
            {steps.map((step, idx) => (
              <React.Fragment key={step.kicker}>
                <div
                  style={{
                    flex: 1,
                    minHeight: 236,
                    backgroundColor: step.solid ? C.forest : C.paperWarm,
                    color: step.solid ? "#FFFDF9" : C.ink,
                    border: `3px solid ${step.solid ? C.ink : step.accent}`,
                    borderRadius: 20,
                    padding: "18px 22px",
                    boxShadow: step.solid ? "7px 7px 0 rgba(20,20,20,0.16)" : "none",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: step.progress,
                    transform: `translateY(${interpolate(step.progress, [0, 1], [12, 0]).toFixed(1)}px)`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 15,
                        fontWeight: 900,
                        color: step.solid ? "#FEF3C7" : step.accent,
                        letterSpacing: "0.06em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {step.kicker}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 36,
                        fontWeight: 900,
                        marginTop: 8,
                        lineHeight: 1.1,
                        color: step.solid ? "#FFFDF9" : C.ink,
                      }}
                    >
                      {step.title}
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        fontSize: 19,
                        fontWeight: 600,
                        lineHeight: 1.34,
                        color: step.solid ? "rgba(255,253,249,0.92)" : C.muted,
                      }}
                    >
                      {step.body}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 14,
                      padding: "10px 14px",
                      borderRadius: 10,
                      backgroundColor: step.solid ? C.brass : step.soft,
                      border: `2px solid ${step.solid ? C.ink : step.accent}`,
                      fontFamily: FONT_MONO,
                      fontSize: 17.5,
                      fontWeight: 900,
                      color: step.solid ? "#FFFDF9" : step.accent,
                      textAlign: "center",
                    }}
                  >
                    {step.stat}
                  </div>
                </div>

                {idx === 0 && (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <FlowArrow
                      label="+ $4.50"
                      sublabel="5 sec tongs"
                      tone="brass"
                      progress={Math.max(0.45, croissantIn)}
                      width={148}
                      large
                    />
                  </div>
                )}
                {idx === 1 && (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <FlowArrow
                      label="+75% LIFT"
                      sublabel="Same swipe"
                      tone="forest"
                      progress={Math.max(0.45, jumpIn)}
                      width={148}
                      large
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Card Footer Strip */}
          <div
            style={{
              padding: "11px 22px",
              borderRadius: 12,
              backgroundColor: jumpIn > 0.15 ? C.forestSoft : C.paperWarm,
              border: `2.5px solid ${jumpIn > 0.15 ? C.forest : C.border}`,
              textAlign: "center",
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 900,
              color: jumpIn > 0.15 ? C.forest : C.ink,
              letterSpacing: "0.04em",
            }}
          >
            LOWER % MARGIN ON PAPER · +$2.25 PURE EXTRA GROSS DOLLARS RIGHT TO THE TILL
          </div>
        </div>

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight 120) */}
        <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              opacity: clamp01(1 - whyIn * 2),
              pointerEvents: "none",
            }}
          >
            <PlainEnglishDecoder
              acronym="AVERAGE TICKET SIZE"
              meaning="Average dollar spend per customer checkout — pairing a $4.50 croissant with a $6 latte spreads rent and wages across a 75% bigger order."
              tone="brass"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THE PASTRY CASE MATTERS"
              text="Even with lower percentage margins and daily waste, lifting average ticket size is the fastest way a cafe doubles its net profit."
              tone="forest"
              progress={whyIn}
              large
            />
          </div>
        </div>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: CofAct8BeanShock ("act-8-bean-shock")
// Custom Editorial SVG 2020-2026 Arabica Commodity Shock Chart
//   (width=1020, height=320, viewBox="0 0 760 238")
// Paired right-side CopperCup 45¢ Profit Wipeout Card:
//   - BEAN COST PER CUP: 40¢ -> 75¢ (+35¢)
//   - COPPERCUP NET PROFIT: 45¢ -> 10¢ (-78% PROFIT WIPED OUT!)
// Single pre-reserved bottom swap slot (MARGIN CUSHION -> WHY THIS COMMODITY SQUEEZE MATTERS)
// ============================================================================
interface CurvePt {
  x: number;
  y: number;
  price: number;
}

// Y mapping inside viewBox="0 0 760 238":
// Plot rect y=18 ($5.00/lb) to y=194 ($0.00/lb) -> 35.2px per $1.00/lb
const ARABICA_PTS: CurvePt[] = [
  { x: 104, y: 141.2, price: 1.5 }, // 2020 (~$1.50/lb)
  { x: 204, y: 128.9, price: 1.85 }, // 2021
  { x: 304, y: 114.8, price: 2.25 }, // 2022
  { x: 404, y: 120.1, price: 2.1 }, // 2023 (~$2.10/lb)
  { x: 486, y: 93.7, price: 2.85 }, // 2024 drought climb
  { x: 564, y: 41.9, price: 4.32 }, // Early 2025 all-time record ($4.30+/lb)
  { x: 634, y: 72.6, price: 3.45 }, // Late 2025
  { x: 702, y: 88.4, price: 3.0 }, // 2026 (~$3.00/lb)
];

const FULL_ARABICA_PATH = ARABICA_PTS.map(
  (pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
).join(" ");

function buildPartialCurve(pts: CurvePt[], uRaw: number, baselineY: number): {
  strokeD: string;
  areaD: string;
  livePt: CurvePt;
} {
  const maxU = pts.length - 1;
  const u = Math.max(0.01, Math.min(maxU, uRaw));
  const segIdx = Math.min(maxU - 1, Math.floor(u));
  const frac = u - segIdx;
  const a = pts[segIdx];
  const b = pts[segIdx + 1];
  const livePt: CurvePt = {
    x: a.x + (b.x - a.x) * frac,
    y: a.y + (b.y - a.y) * frac,
    price: a.price + (b.price - a.price) * frac,
  };

  const sampled: CurvePt[] = [];
  for (let i = 0; i <= segIdx; i++) {
    sampled.push(pts[i]);
  }
  sampled.push(livePt);

  const strokeD = sampled
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const first = sampled[0];
  const areaD = `${strokeD} L ${livePt.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;

  return { strokeD, areaD, livePt };
}

export const CofAct8BeanShock: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBrazil = trig(wordTimings, "brazil and vietnam", fps, 5.6, 0.25);
  const fPeak = trig(wordTimings, "four dollars and thirty cents", fps, 10.5, 0.28);
  const fEase = trig(wordTimings, "three dollars", fps, 18.5, 0.25);
  const fBeanCost = trig(wordTimings, "forty cents", fps, 26.8, 0.25);
  const fNetProfit = trig(wordTimings, "forty-five cents", fps, 33.5, 0.25);
  const fVanish = trig(wordTimings, "vanishes", fps, 40.5, 0.25);
  const fWhy = trig(wordTimings, "why does this commodity", fps, 42.6, 0.28);

  const brazilIn = pop(frame, fBrazil, fps, 130);
  const peakIn = pop(frame, fPeak, fps, 128);
  const easeIn = pop(frame, fEase, fps, 136);
  const beanCostIn = pop(frame, fBeanCost, fps, 152);
  const netProfitIn = pop(frame, fNetProfit, fps, 156);
  const vanishIn = pop(frame, fVanish, fps, 165);
  const whyIn = pop(frame, fWhy, fps);

  // Smooth curve progress u in [0.5, 7.0] synchronized with narration beats
  const uCurve =
    0.55 +
    interpolate(brazilIn, [0, 1], [0, 2.55]) +
    interpolate(peakIn, [0, 1], [0, 1.9]) +
    interpolate(easeIn, [0, 1], [0, 2.0]);

  const { strokeD, areaD, livePt } = buildPartialCurve(ARABICA_PTS, uCurve, 194);

  const spikeActive = peakIn > 0.25;
  const easeActive = easeIn > 0.25;
  const profitHit = netProfitIn > 0.14;
  const vanishHit = vanishIn > 0.12;

  const headline =
    frame >= fWhy
      ? "At 7% Net Margin, Tiny Cost Shocks Leave Zero Cushion"
      : frame >= fNetProfit
      ? "A 35¢ Bean Jump Wipes Out 78% of CopperCup's Profit"
      : frame >= fBeanCost
      ? "Sounds Tiny Per Cup: Beans Rise From 40¢ to 75¢"
      : frame >= fPeak
      ? "Early 2025 Shock: Arabica Hits $4.30+/lb Record"
      : "The Arabica Bean Shock: When Weather Hits the Coffee Belt";

  const subline =
    frame >= fWhy
      ? "Droughts in Brazil and Vietnam show why thin cafe net margins force unpopular menu price hikes"
      : "Global ICE Arabica futures doubled after coffee-belt droughts — hitting CopperCup's razor-thin 45¢ profit";

  const yearPill =
    frame >= fNetProfit
      ? "−78% PROFIT WIPED OUT"
      : frame >= fBeanCost
      ? "40¢ → 75¢ BEANS/CUP"
      : frame >= fEase
      ? "~$3.00/LB IN 2026"
      : frame >= fPeak
      ? "$4.30+/LB RECORD!"
      : "2020–2026 FUTURES";

  return (
    <WideMarginalStage
      chapter="08 · THE ARABICA BEAN SHOCK"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 20 }}>
        {/* Main Editorial Split Card: Left 1020x320 SVG Chart + Right CopperCup 45¢ Profit Wipeout Card */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            border: `3.5px solid ${profitHit ? C.oxblood : spikeActive ? C.oxblood : C.ink}`,
            padding: "24px 30px",
            display: "flex",
            alignItems: "stretch",
            gap: 28,
          }}
        >
          {/* Left: width=1020, height=320, viewBox="0 0 760 238" Editorial SVG */}
          <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: C.muted,
                    letterSpacing: "0.08em",
                    whiteSpace: "nowrap",
                  }}
                >
                  ICE ARABICA COFFEE FUTURES · 2020–2026 (USD / LB)
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 2,
                    lineHeight: 1.1,
                  }}
                >
                  The 2025 Arabica Commodity Spike
                </div>
              </div>

              <div
                style={{
                  padding: "8px 18px",
                  borderRadius: 11,
                  backgroundColor: spikeActive ? C.oxblood : C.forest,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                {easeActive
                  ? "PEAK $4.30+ → ~$3.00 (2026)"
                  : spikeActive
                  ? "2025 RECORD: $4.30+/LB!"
                  : `FUTURES: $${livePt.price.toFixed(2)}/LB`}
              </div>
            </div>

            <svg
              width={1020}
              height={320}
              viewBox="0 0 760 238"
              style={{ width: 1020, height: 320, display: "block", overflow: "hidden" }}
            >
              {/* Bounded Plot Frame */}
              <rect x="72" y="18" width="664" height="176" rx="8" fill={C.paper} stroke={C.border} strokeWidth="1.5" />

              {/* Shaded Drought Shock Zone (2024 -> 2025 Peak) */}
              <rect
                x="486"
                y="18"
                width="124"
                height="176"
                fill={spikeActive ? "rgba(185, 28, 28, 0.14)" : "rgba(185, 28, 28, 0.05)"}
              />

              {/* Horizontal Gridlines ($4, $3, $2, $1) */}
              <line x1="72" y1="53.2" x2="736" y2="53.2" stroke="rgba(185,28,28,0.22)" strokeWidth="1.3" strokeDasharray="5 5" />
              <line x1="72" y1="88.4" x2="736" y2="88.4" stroke="rgba(217,119,6,0.22)" strokeWidth="1.2" strokeDasharray="5 5" />
              <line x1="72" y1="123.6" x2="736" y2="123.6" stroke="rgba(20,20,20,0.10)" strokeWidth="1.2" strokeDasharray="5 5" />
              <line x1="72" y1="158.8" x2="736" y2="158.8" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" strokeDasharray="5 5" />

              {/* Axes */}
              <line x1="72" y1="18" x2="72" y2="194" stroke={C.ink} strokeWidth="2.4" />
              <line x1="72" y1="194" x2="736" y2="194" stroke={C.ink} strokeWidth="2.4" />

              {/* Y-Axis Labels */}
              <text x="62" y="23" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.muted}>
                $5.00
              </text>
              <text x="62" y="57.2" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.oxblood}>
                $4.00
              </text>
              <text x="62" y="92.4" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.brass}>
                $3.00
              </text>
              <text x="62" y="127.6" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                $2.00
              </text>
              <text x="62" y="162.8" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                $1.00
              </text>
              <text x="62" y="198" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.ink}>
                $0
              </text>

              {/* Pre-reserved Full Dashed Guide Curve */}
              <path
                d={FULL_ARABICA_PATH}
                fill="none"
                stroke="rgba(20,20,20,0.18)"
                strokeWidth="2.4"
                strokeDasharray="6 5"
              />

              {/* Shaded Area Under Animated Curve */}
              <path
                d={areaD}
                fill={spikeActive ? "rgba(185, 28, 28, 0.14)" : "rgba(15, 61, 46, 0.12)"}
              />

              {/* Active Arabica Futures Stroke */}
              <path
                d={strokeD}
                fill="none"
                stroke={spikeActive ? C.oxblood : C.forest}
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Callout 1: 2020 Baseline (~$1.50/lb) — opaque plaque below curve */}
              <circle cx="104" cy="141.2" r="5.5" fill={C.forest} stroke={C.ink} strokeWidth="2" />
              <line x1="104" y1="147" x2="104" y2="156" stroke={C.forest} strokeWidth="1.8" strokeDasharray="3 3" />
              <rect x="82" y="156" width="142" height="27" rx="7" fill={C.card} stroke={C.forest} strokeWidth="1.8" />
              <text x="153" y="173.5" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="900" fill={C.forest}>
                ~$1.50/LB (2020)
              </text>

              {/* Callout 2: 2023 Pre-Shock (~$2.10/lb) — opaque plaque below curve */}
              <g opacity={Math.max(0.45, brazilIn)}>
                <circle cx="404" cy="120.1" r="5.5" fill={C.brass} stroke={C.ink} strokeWidth="2" />
                <line x1="404" y1="126" x2="404" y2="140" stroke={C.brass} strokeWidth="1.8" strokeDasharray="3 3" />
                <rect x="330" y="140" width="148" height="27" rx="7" fill={C.paperWarm} stroke={C.brass} strokeWidth="1.8" />
                <text x="404" y="157.5" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="900" fill={C.brass}>
                  ~$2.10/LB (2023)
                </text>
              </g>

              {/* Callout 3: Early 2025 All-Time Record ($4.30+/lb, Highest Since 1977!) */}
              <g opacity={Math.max(0.32, peakIn)}>
                <line
                  x1="486"
                  y1="42"
                  x2="557"
                  y2="42"
                  stroke={C.oxblood}
                  strokeWidth="2.2"
                  strokeDasharray="4 3"
                />
                <circle
                  cx="564"
                  cy="41.9"
                  r="6.5"
                  fill={spikeActive ? C.oxblood : "#FBEAEA"}
                  stroke={C.ink}
                  strokeWidth="2.2"
                />
                <rect
                  x="150"
                  y="24"
                  width="336"
                  height="48"
                  rx="9"
                  fill={spikeActive ? C.oxblood : "#FBEAEA"}
                  stroke={C.ink}
                  strokeWidth="2.1"
                />
                <text
                  x="318"
                  y="44"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="12"
                  fontWeight="900"
                  fill={spikeActive ? "#FFFDF9" : C.oxblood}
                >
                  EARLY 2025 RECORD: $4.30+/LB
                </text>
                <text
                  x="318"
                  y="62"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="10.8"
                  fontWeight="800"
                  fill={spikeActive ? "#FEF3C7" : C.oxblood}
                >
                  HIGHEST SINCE 1977!
                </text>
              </g>

              {/* Callout 4: 2026 Easing (~$3.00/lb) — generous opaque plaque below right end */}
              <g opacity={Math.max(0.32, easeIn)}>
                <line x1="702" y1="95" x2="702" y2="114" stroke={C.brass} strokeWidth="2" strokeDasharray="3 3" />
                <circle
                  cx="702"
                  cy="88.4"
                  r="5.8"
                  fill={easeActive ? C.brass : C.paperWarm}
                  stroke={C.ink}
                  strokeWidth="2.2"
                />
                <rect
                  x="558"
                  y="114"
                  width="168"
                  height="38"
                  rx="8"
                  fill={easeActive ? C.brass : C.paperWarm}
                  stroke={C.ink}
                  strokeWidth="2"
                />
                <text
                  x="642"
                  y="130"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="11.2"
                  fontWeight="900"
                  fill={easeActive ? "#FFFDF9" : C.ink}
                >
                  ~$3.00/LB (2026)
                </text>
                <text
                  x="642"
                  y="145"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="9.8"
                  fontWeight="800"
                  fill={easeActive ? "#FEF3C7" : C.muted}
                >
                  STILL 2× 2020 LEVEL
                </text>
              </g>

              {/* Animated Live Dot */}
              <circle
                cx={livePt.x.toFixed(1)}
                cy={livePt.y.toFixed(1)}
                r="11"
                fill={spikeActive ? "rgba(185, 28, 28, 0.24)" : "rgba(15, 61, 46, 0.22)"}
              />
              <circle
                cx={livePt.x.toFixed(1)}
                cy={livePt.y.toFixed(1)}
                r="6"
                fill={spikeActive ? C.oxblood : C.forest}
                stroke={C.ink}
                strokeWidth="2.2"
              />

              {/* X-Axis Year Labels */}
              <text x="104" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill={C.forest}>
                2020
              </text>
              <text x="204" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                2021
              </text>
              <text x="304" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                2022
              </text>
              <text x="404" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill={C.brass}>
                2023
              </text>
              <text x="486" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                2024
              </text>
              <text x="564" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.oxblood}>
                2025
              </text>
              <text x="702" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill={C.brass}>
                2026
              </text>

              <text
                x="404"
                y="231"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="10.2"
                fontWeight="800"
                letterSpacing="0.06em"
                fill={C.muted}
              >
                DROUGHTS IN BRAZIL &amp; VIETNAM DOUBLED GLOBAL GREEN COFFEE COSTS
              </text>
            </svg>
          </div>

          {/* Right: CopperCup 45¢ Profit Wipeout Card Stack */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
            {/* Top Context Strip */}
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: C.ink,
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: "0.06em",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              COPPERCUP $6 LATTE · PROFIT WIPEOUT
            </div>

            {/* Card 1: BEAN COST PER CUP (40¢ -> 75¢ (+35¢)) */}
            <div
              style={{
                backgroundColor: beanCostIn > 0.14 ? C.brassSoft : C.paperWarm,
                border: `3px solid ${beanCostIn > 0.14 ? C.brass : C.border}`,
                borderRadius: 18,
                padding: "16px 22px",
                opacity: Math.max(0.45, beanCostIn),
                transform: `translateX(${interpolate(beanCostIn, [0, 1], [14, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.brass,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                BEAN COST PER CUP
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 6 }}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 34,
                    fontWeight: 900,
                    color: C.ink,
                    lineHeight: 1.05,
                  }}
                >
                  40¢ → 75¢
                </div>
                <span
                  style={{
                    padding: "6px 13px",
                    borderRadius: 9,
                    backgroundColor: beanCostIn > 0.14 ? C.brass : C.card,
                    color: beanCostIn > 0.14 ? "#FFFDF9" : C.brass,
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  +35¢
                </span>
              </div>
              <div style={{ fontSize: 18, color: C.muted, fontWeight: 600, marginTop: 6, lineHeight: 1.3 }}>
                Sounds tiny per cup — just 35¢ more inside a $6 oat latte.
              </div>
            </div>

            {/* Card 2: COPPERCUP NET PROFIT (45¢ -> 10¢ · -78% PROFIT WIPED OUT!) */}
            <div
              style={{
                flex: 1,
                backgroundColor: profitHit ? C.oxblood : "#FBEAEA",
                color: profitHit ? "#FFFDF9" : C.ink,
                border: `3.5px solid ${profitHit ? C.ink : C.oxblood}`,
                borderRadius: 18,
                padding: "18px 22px",
                boxShadow: profitHit ? "7px 7px 0 rgba(20,20,20,0.18)" : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 10,
                opacity: Math.max(0.42, netProfitIn),
                transform: `translateY(${interpolate(netProfitIn, [0, 1], [12, 0]).toFixed(1)}px)`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: profitHit ? "#FEF3C7" : C.oxblood,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  COPPERCUP NET PROFIT
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 42,
                    fontWeight: 900,
                    color: profitHit ? "#FFFDF9" : C.oxblood,
                    marginTop: 4,
                    lineHeight: 1.05,
                  }}
                >
                  45¢ → 10¢
                </div>
              </div>

              {/* Visual 45¢ -> 10¢ Depletion Bar */}
              <div
                style={{
                  width: "100%",
                  height: 22,
                  borderRadius: 8,
                  backgroundColor: profitHit ? "rgba(20,20,20,0.34)" : "rgba(185,28,28,0.15)",
                  border: `2px solid ${profitHit ? "rgba(255,253,249,0.55)" : C.oxblood}`,
                  overflow: "hidden",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    width: `${interpolate(netProfitIn, [0, 1], [100, 22.2]).toFixed(1)}%`,
                    height: "100%",
                    backgroundColor: profitHit ? "#FEF3C7" : C.forest,
                  }}
                />
              </div>

              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  backgroundColor: vanishHit ? C.ink : profitHit ? "rgba(20,20,20,0.28)" : C.oxblood,
                  color: vanishHit ? "#FEF3C7" : "#FFFDF9",
                  border: `2px solid ${vanishHit ? "#FEF3C7" : "rgba(255,253,249,0.45)"}`,
                  fontFamily: FONT_MONO,
                  fontSize: 17.5,
                  fontWeight: 900,
                  textAlign: "center",
                  letterSpacing: "0.03em",
                  transform: `scale(${interpolate(vanishIn, [0, 1], [0.97, 1.02]).toFixed(3)})`,
                }}
              >
                −78% PROFIT WIPED OUT!
              </div>
            </div>
          </div>
        </div>

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight 120) */}
        <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              opacity: clamp01(1 - whyIn * 2),
              pointerEvents: "none",
            }}
          >
            <PlainEnglishDecoder
              acronym="MARGIN CUSHION"
              meaning="The thin gap between costs and menu price — at 7% net margin, absorbing a 35¢ bean spike destroys nearly four-fifths of profit overnight."
              tone="brass"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THIS COMMODITY SQUEEZE MATTERS"
              text="When net margins sit at 7%, tiny shocks in beans, dairy, or wages leave zero cushion — forcing unpopular price hikes just to survive."
              tone="danger"
              progress={whyIn}
              large
            />
          </div>
        </div>
      </div>
    </WideMarginalStage>
  );
};
