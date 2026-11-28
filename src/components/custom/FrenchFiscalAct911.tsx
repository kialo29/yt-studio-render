import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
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
// ACT 9: FrAct9EuroStraightjacket (80.42s)
// Phase A (0s -> TPI @ 55.1s): ThreePinGrid contrasting US, Japan, France +
//   HeroBannerCard ("Monetary Sovereignty: Bigger Debtors Face Less Panic Than Paris")
// Phase B (TPI @ 55.1s -> end): MetricCompareGrid (ECB TPI Bazooka 2022 vs
//   The Eligibility Catch-22 / EU Excessive Deficit Procedure / 250+ bps)
//   + Pre-reserved bottom swap slot (MONETARY SOVEREIGNTY & TPI -> WhyItMatteredBar)
// ============================================================================
export const FrAct9EuroStraightjacket: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fJapanDebt = trig(wordTimings, "two hundred and thirty", fps, 10.2, 0.25);
  const fSovereignty = trig(wordTimings, "monetary sovereignty", fps, 24.1, 0.25);
  const fFranc = trig(wordTimings, "retired the franc", fps, 38.0, 0.25);
  const fTpi = trig(wordTimings, "TPI", fps, 55.1, 0.25);
  const fCatch = trig(wordTimings, "brutal catch", fps, 61.7, 0.25);
  const fEdp = trig(wordTimings, "Excessive Deficit", fps, 69.0, 0.25);
  const fSpreads250 = trig(wordTimings, "two hundred and fifty", fps, 75.8, 0.25);

  const isPhaseB = frame >= fTpi;
  const japanIn = pop(frame, fJapanDebt, fps);
  const sovereigntyIn = pop(frame, fSovereignty, fps);
  const francIn = pop(frame, fFranc, fps);
  const phaseBIn = pop(frame, fTpi, fps, 136);
  const catchIn = pop(frame, fCatch, fps);
  const edpIn = pop(frame, fEdp, fps);
  const spreads250In = pop(frame, fSpreads250, fps);

  const headline = !isPhaseB
    ? frame >= fFranc
      ? "France Retired the Franc in 1999 — And Lost Its Printing Press"
      : frame >= fSovereignty
      ? "Monetary Sovereignty: Why Bigger Debtors Panic Less Than Paris"
      : "Why Do Markets Punish France at 119% Debt — Not Japan at 230%?"
    : frame >= fSpreads250
    ? "250+ bps: How Far Spreads May Climb Before Frankfurt Blinks"
    : frame >= fCatch
    ? "The TPI Catch-22: EU Rules Bar Rescue Until Pain Turns Severe"
    : "The ECB's TPI Bazooka: Built to Crush Bond-Market Panic";

  const subline = !isPhaseB
    ? frame >= fFranc
      ? "Inside a shared currency, Paris borrows in euros it cannot unilaterally create to defend its own bonds"
      : "The US and Japan carry heavier debt ratios — yet both command their own central bank and currency"
    : frame >= fEdp
    ? "TPI requires EU fiscal compliance — yet France has been in an EU Excessive Deficit Procedure since 2024"
    : "Frankfurt created the Transmission Protection Instrument in 2022, but political rules gatekeep the trigger";

  const yearPill = !isPhaseB
    ? frame >= fFranc
      ? "NO PRINTING PRESS"
      : frame >= fSovereignty
      ? "MONETARY SOVEREIGNTY"
      : "DEBT / GDP CONTRAST"
    : frame >= fSpreads250
    ? "250+ BPS THRESHOLD"
    : frame >= fEdp
    ? "EDP SINCE 2024"
    : "ECB TPI · 2022";

  const hideIdleSlot = Math.max(catchIn, spreads250In);

  return (
    <WideMarginalStage
      chapter="09 · THE EURO STRAIGHTJACKET"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 26 }}>
          <ThreePinGrid
            cards={[
              {
                tag: "UNITED STATES · OWN CURRENCY",
                title: "United States",
                desc: "Controls the Federal Reserve and borrows strictly in dollars it can always print to backstop Treasury markets.",
                stat: "120%+ DEBT / GDP",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "JAPAN · DOMESTIC FORTRESS",
                title: "Japan",
                desc: "Controls the Bank of Japan, backed by massive domestic savers and yen-denominated debt held at home.",
                stat: "230%+ DEBT / GDP",
                tone: "brass",
                progress: Math.max(0.32, japanIn),
              },
              {
                tag: "FRANCE · SHARED EURO",
                title: "France",
                desc: "Retired the franc in 1999 to share the euro — Paris cannot print money to fund deficits or cap yields.",
                stat: "119% DEBT / GDP",
                tone: "danger",
                progress: Math.max(0.32, francIn),
              },
            ]}
          />

          <HeroBannerCard
            kicker="MONETARY SOVEREIGNTY · WHY BIGGER DEBTORS FACE LESS IMMEDIATE BOND PANIC THAN PARIS"
            headline={
              francIn > 0.2
                ? "Shares the Euro — Cannot Print to Fund Paris"
                : "Bigger Debtors Face Less Immediate Bond Panic"
            }
            idleHeadline="Why Bigger Debtors Avoid Immediate Bond Panic"
            badge={francIn > 0.2 ? "FRANC RETIRED · 1999" : "OWN CENTRAL BANK = SHIELD"}
            idleBadge="MONETARY SOVEREIGNTY"
            tone={francIn > 0.2 ? "danger" : "brass"}
            progress={sovereigntyIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          <MetricCompareGrid
            minHeight={420}
            items={[
              {
                tag: "FRANKFURT'S CRISIS SHIELD · 2022",
                title: "The ECB's TPI Bazooka",
                highlight: "UNLIMITED BOND BUYING",
                highlightStyle: "pill",
                body: "The Transmission Protection Instrument was built to buy sovereign bonds directly and crush disorderly bond-market panic before contagion spreads across Europe.",
                footerPill: "TRANSMISSION PROTECTION INSTRUMENT · LAUNCHED 2022",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "THE ELIGIBILITY CATCH-22",
                title: "Rules Before Rescue",
                highlight:
                  spreads250In > 0.2
                    ? "250+ BPS BEFORE ECB BLINKS"
                    : edpIn > 0.2
                    ? "EU EXCESSIVE DEFICIT (2024)"
                    : "FISCAL COMPLIANCE REQUIRED",
                highlightStyle: "pill",
                body: "TPI officially requires EU fiscal compliance — yet France has been under an EU Excessive Deficit Procedure since 2024. Spreads may need to hit 250+ bps before Frankfurt intervenes.",
                footerPill:
                  spreads250In > 0.2
                    ? "SEVERE MARKET PAIN REQUIRED TO UNLOCK RESCUE"
                    : "INELIGIBLE ON PAPER UNDER EU DEFICIT RULES",
                tone: "danger",
                progress: Math.max(0.42, catchIn),
              },
            ]}
          />

          {/* Pre-reserved bottom swap slot: hint -> MONETARY SOVEREIGNTY & TPI decoder -> WhyItMatteredBar */}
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
                  THE EUROZONE STRAIGHTJACKET
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Frankfurt controls the printing press — but EU fiscal rules gatekeep the rescue button
                </span>
              </div>
            )}

            {spreads250In < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - spreads250In * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="MONETARY SOVEREIGNTY & TPI"
                  meaning="Controlling your own central bank lets you print to pay debt. Inside the Euro, France relies on the ECB's TPI shield — which demands fiscal compliance first."
                  tone="brass"
                  progress={catchIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERS"
                text="Inside a shared currency, France cannot print its way out — and the ECB's rescue shield only opens after severe market pain."
                tone="danger"
                progress={spreads250In}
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
// ACT 10: FrAct10TooBigToBail (69.55s)
// Phase A (0s -> frightening @ 45.4s): Why France Is NOT Greece — 4 Structural
//   Strengths (top SHADOW_CARD header + 2x2 stat grid lighting up in word sync
//   + HeroBannerCard below on 'FROGS' vs deep industrial & maturity buffers)
// Phase B (frightening @ 45.4s -> end): The Scale Reality Check (Left: Greece
//   2012 vs France 2026 10x larger; Right: Proportional horizontal bars comparing
//   ESM €430B vs France 2027 borrowing €340B — barely 15 months!)
//   + Pre-reserved bottom swap slot (TOO BIG TO BAIL -> WhyItMatteredBar)
// ============================================================================
export const FrAct10TooBigToBail: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFrogs = trig(wordTimings, "FROGS", fps, 7.3, 0.25);
  const fThreeTrillion = trig(wordTimings, "three-trillion-euro", fps, 25.0, 0.25);
  const fSavings = trig(wordTimings, "eighteen percent", fps, 33.1, 0.25);
  const fMaturity = trig(wordTimings, "eight and a half", fps, 36.6, 0.25);
  const fAuction = trig(wordTimings, "two and a half times", fps, 42.1, 0.25);
  const fFrightening = trig(wordTimings, "frightening", fps, 45.4, 0.25);
  const fTwentyPct = trig(wordTimings, "twenty percent", fps, 53.2, 0.25);
  const fEsm430 = trig(wordTimings, "four hundred and thirty", fps, 59.5, 0.25);
  const fTooBig = trig(wordTimings, "too big to fail", fps, 66.4, 0.25);

  const isPhaseB = frame >= fFrightening;
  const frogsIn = pop(frame, fFrogs, fps);
  const econIn = pop(frame, fThreeTrillion, fps);
  const savingsIn = pop(frame, fSavings, fps);
  const maturityIn = pop(frame, fMaturity, fps);
  const auctionIn = pop(frame, fAuction, fps);
  const phaseBIn = pop(frame, fFrightening, fps, 136);
  const twentyIn = pop(frame, fTwentyPct, fps);
  const esmIn = pop(frame, fEsm430, fps);
  const tooBigIn = pop(frame, fTooBig, fps);

  // Smooth horizontal bar fill progression for Phase B right card
  const barGrow = easeInOut(frame, fEsm430, Math.round(1.1 * fps));
  const esmBarPct = 35 + barGrow * 65; // climbs to 100% (€430B)
  const frBarPct = (35 + barGrow * 65) * (340 / 430); // proportional 79.1% (€340B)

  const headline = !isPhaseB
    ? frame >= fThreeTrillion
      ? "Why France Is NOT Greece: Four Deep Structural Buffers"
      : frame >= fFrogs
      ? "Markets Coined 'FROGS' — Yet France Is No Fragile Periphery"
      : "Is France Really the Next Greece? Look at Both Sides"
    : frame >= fTooBig
    ? "Too Big to Fail — And Far Too Big to Bail Out"
    : frame >= fEsm430
    ? "Europe's Entire €430B Rescue Fund Barely Covers 15 Months"
    : "The Frightening Side: France Is 10× Larger Than Greece";

  const subline = !isPhaseB
    ? "A €3 trillion industrial core, deep domestic savings, long debt maturities, and orderly weekly auctions prevent an overnight freeze"
    : frame >= fEsm430
    ? "The EU's ESM holds €430B in spare firepower — while France alone must borrow €340B in a single year (2027)"
    : "Greece was just 2% of the Eurozone economy; France is over 20% with €3.6 trillion in outstanding debt";

  const yearPill = !isPhaseB
    ? frame >= fAuction
      ? "4 DEEP BUFFERS"
      : frame >= fFrogs
      ? "NOT 'FROGS'"
      : "REASSURING SIDE"
    : frame >= fTooBig
    ? "TOO BIG TO BAIL"
    : frame >= fEsm430
    ? "15 MONTHS COVER"
    : "10× GREECE";

  const strengths: Array<{
    tag: string;
    stat: string;
    title: string;
    detail: string;
    tone: "forest" | "brass";
    progress: number;
  }> = [
    {
      tag: "01 · INDUSTRIAL SCALE",
      stat: "€3 TRILLION",
      title: "€3 Trillion Economy",
      detail: "Global leaders in aviation, nuclear power, luxury goods, and pharmaceuticals.",
      tone: "forest",
      progress: Math.max(0.36, econIn),
    },
    {
      tag: "02 · DOMESTIC WEALTH",
      stat: "~18% RATE",
      title: "~18% Household Savings Rate",
      detail: "Deep pool of domestic household wealth and life-insurance capital at home.",
      tone: "forest",
      progress: Math.max(0.36, savingsIn),
    },
    {
      tag: "03 · INTEREST BUFFER",
      stat: "8.5 YEARS",
      title: "8.5-Year Average Maturity",
      detail: "Long-dated bonds slow the pass-through of higher yields across the budget.",
      tone: "brass",
      progress: Math.max(0.36, maturityIn),
    },
    {
      tag: "04 · MARKET ACCESS",
      stat: "2.5×–3.5×",
      title: "2.5×–3.5× Bond Auction Demand",
      detail: "Weekly French Treasury auctions still attract orderly, oversubscribed bids.",
      tone: "forest",
      progress: Math.max(0.36, auctionIn),
    },
  ];

  const hideIdleSlot = Math.max(twentyIn, tooBigIn);

  return (
    <WideMarginalStage
      chapter="10 · WHY FRANCE IS NOT GREECE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 18 }}>
          {/* Top header strip */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.forest}`,
              backgroundColor: C.forestSoft,
              padding: "16px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: C.forest,
                letterSpacing: "0.08em",
              }}
            >
              THE REASSURING SIDE · NOT A FRAGILE PERIPHERY
            </span>
            <span
              style={{
                padding: "7px 18px",
                borderRadius: 10,
                backgroundColor: C.forest,
                color: "#FFFDF9",
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
              }}
            >
              4 STRUCTURAL STRENGTHS
            </span>
          </div>

          {/* 2x2 Structural Strengths Grid */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
            }}
          >
            {strengths.map((s) => {
              const accent = s.tone === "brass" ? C.brass : C.forest;
              const soft = s.tone === "brass" ? C.brassSoft : C.forestSoft;
              const active = s.progress > 0.5;
              return (
                <div
                  key={s.tag}
                  style={{
                    ...SHADOW_CARD,
                    border: `3.5px solid ${active ? accent : C.border}`,
                    backgroundColor: active ? C.card : C.paperWarm,
                    padding: "20px 28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: s.progress,
                    transform: `translateY(${interpolate(s.progress, [0.36, 1], [10, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }).toFixed(1)}px)`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        color: accent,
                        letterSpacing: "0.07em",
                      }}
                    >
                      {s.tag}
                    </span>
                    <span
                      style={{
                        padding: "6px 15px",
                        borderRadius: 10,
                        backgroundColor: active ? accent : soft,
                        color: active ? "#FFFDF9" : accent,
                        border: `2px solid ${active ? C.ink : accent}`,
                        fontFamily: FONT_MONO,
                        fontSize: 20,
                        fontWeight: 900,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {s.stat}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 32,
                      fontWeight: 900,
                      color: C.ink,
                      marginTop: 8,
                      lineHeight: 1.12,
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      color: C.muted,
                      fontWeight: 600,
                      marginTop: 6,
                      lineHeight: 1.35,
                    }}
                  >
                    {s.detail}
                  </div>
                </div>
              );
            })}
          </div>

          <HeroBannerCard
            kicker="MARKETS COINED 'FROGS' — YET FRANCE STILL HOLDS DEEP INDUSTRIAL & MATURITY BUFFERS"
            headline="Coined 'FROGS' — Yet Deep Buffers Hold"
            idleHeadline="Markets Coined 'FROGS' — Comparing Paris to Athens"
            badge="NO OVERNIGHT COLLAPSE"
            idleBadge="WALL STREET ACRONYM"
            tone={econIn > 0.2 ? "forest" : "brass"}
            progress={frogsIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          <div style={{ width: "100%", display: "flex", gap: 28, alignItems: "stretch" }}>
            {/* Left Card: Greece 2012 vs France 2026 */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1,
                border: `3.5px solid ${twentyIn > 0.2 ? C.oxblood : C.ink}`,
                padding: "30px 34px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    color: C.oxblood,
                    letterSpacing: "0.07em",
                  }}
                >
                  THE SCALE REALITY CHECK · 10× LARGER
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 40,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 6,
                    lineHeight: 1.1,
                  }}
                >
                  Greece 2012 vs. France 2026
                </div>
              </div>

              {/* Greece 2012 Box */}
              <div
                style={{
                  backgroundColor: C.paperWarm,
                  border: `2.5px solid ${C.border}`,
                  borderRadius: 16,
                  padding: "18px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted }}>
                    GREECE · 2012 CRISIS
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                    2% of Eurozone Economy
                  </div>
                </div>
                <div
                  style={{
                    padding: "10px 18px",
                    borderRadius: 12,
                    backgroundColor: C.slate,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  €350B DEBT
                </div>
              </div>

              {/* France 2026 Box */}
              <div
                style={{
                  backgroundColor: twentyIn > 0.2 ? C.oxbloodSoft : C.paperWarm,
                  border: `3.5px solid ${twentyIn > 0.2 ? C.oxblood : C.border}`,
                  borderRadius: 16,
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  opacity: Math.max(0.45, twentyIn),
                  transform: `translateY(${interpolate(twentyIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood }}>
                    FRANCE · 2026 CORE ENGINE · 10× LARGER
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                    21% of Eurozone Economy
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px 20px",
                    borderRadius: 12,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 26,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  €3.6T DEBT
                </div>
              </div>

              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: 12,
                  backgroundColor: C.paperWarm,
                  border: `2px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.ink,
                  textAlign: "center",
                }}
              >
                GREECE COULD BE CONTAINED · FRANCE IS THE CORE OF EUROPE
              </div>
            </div>

            {/* Right Card: Proportional Horizontal Bar Comparison (ESM €430B vs France €340B/yr) */}
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1.08,
                border: `3.5px solid ${esmIn > 0.2 ? C.oxblood : C.brass}`,
                padding: "30px 34px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 18,
                opacity: Math.max(0.55, esmIn),
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    color: C.brass,
                    letterSpacing: "0.07em",
                  }}
                >
                  FIREPOWER VS. FUNDING NEED · PROPORTIONAL SCALE
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 40,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 6,
                    lineHeight: 1.1,
                  }}
                >
                  Entire EU Fund Barely Covers 15 Months
                </div>
              </div>

              {/* Bar 1: ESM Spare Firepower */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest }}>
                    EU BAILOUT FUND (ESM SPARE FIREPOWER)
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: C.forest }}>
                    €430B
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 54,
                    backgroundColor: C.paperWarm,
                    border: `2.5px solid ${C.ink}`,
                    borderRadius: 12,
                    overflow: "hidden",
                    padding: 4,
                  }}
                >
                  <div
                    style={{
                      width: `${esmBarPct.toFixed(1)}%`,
                      height: "100%",
                      backgroundColor: C.forest,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      paddingRight: 16,
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 900,
                      color: "#FFFDF9",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                    }}
                  >
                    <span style={{ opacity: clamp01((esmBarPct - 55) / 20) }}>
                      100% OF EU RESCUE CAPACITY
                    </span>
                  </div>
                </div>
              </div>

              {/* Bar 2: France's Borrowing Needed in ONE Year (2027) */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood }}>
                    FRANCE BORROWING NEEDED IN ONE YEAR (2027)
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: C.oxblood }}>
                    €340B / YR
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 54,
                    backgroundColor: C.paperWarm,
                    border: `2.5px solid ${C.ink}`,
                    borderRadius: 12,
                    overflow: "hidden",
                    padding: 4,
                  }}
                >
                  <div
                    style={{
                      width: `${frBarPct.toFixed(1)}%`,
                      height: "100%",
                      backgroundColor: C.oxblood,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      paddingRight: 16,
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 900,
                      color: "#FFFDF9",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                    }}
                  >
                    <span style={{ opacity: clamp01((frBarPct - 45) / 18) }}>
                      79% DRAINED IN 12 MONTHS
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "14px 20px",
                  borderRadius: 14,
                  backgroundColor: C.oxbloodSoft,
                  border: `2.5px solid ${C.oxblood}`,
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  fontWeight: 900,
                  color: C.oxblood,
                  textAlign: "center",
                }}
              >
                €430B ÷ €340B/YR ≈ 15 MONTHS · TOO BIG TO BAIL OUT
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: hint -> TOO BIG TO BAIL decoder -> WhyItMatteredBar */}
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
                  SCALE REALITY CHECK
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Too strong to collapse overnight — yet too massive for any Eurozone bailout fund
                </span>
              </div>
            )}

            {tooBigIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - tooBigIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="TOO BIG TO BAIL"
                  meaning="When a country's annual borrowing needs are so huge that regional rescue funds cannot replace private bond markets."
                  tone="brass"
                  progress={twentyIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERS"
                text="France won't collapse overnight like Greece — but if it ever lost market access, Europe's rescue fund couldn't cover it."
                tone="danger"
                progress={tooBigIn}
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
// ACT 11: FrAct11FourExits (75.55s)
// Phase A (0s -> golden rule @ 52.1s): The Four Mathematical Doors Out — 2x2
//   Grid illuminating in word sync + compact April 2027 election status bar
// Phase B (golden rule @ 52.1s -> end): MetricCompareGrid (Door 3 Precedent:
//   Sweden & Canada 1990s · 3.5% GDP + Nov 2026 golden rule vs Door 4 Warning:
//   Wait for 6%–7% Yields) + Pre-reserved bottom swap slot
//   (FISCAL CONSOLIDATION -> WhyItMatteredBar)
// ============================================================================
export const FrAct11FourExits: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fApril = trig(wordTimings, "April", fps, 4.7, 0.25);
  const fDoor1 = trig(wordTimings, "Door one", fps, 10.4, 0.25);
  const fDoor2 = trig(wordTimings, "Door two", fps, 22.7, 0.25);
  const fDoor3 = trig(wordTimings, "Door three", fps, 38.0, 0.25);
  const fGoldenRule = trig(wordTimings, "golden rule", fps, 52.1, 0.25);
  const fSweden = trig(wordTimings, "Sweden", fps, 56.4, 0.25);
  const fDoor4 = trig(wordTimings, "door four", fps, 66.1, 0.25);

  const isPhaseB = frame >= fGoldenRule;
  const aprilIn = pop(frame, fApril, fps);
  const door1In = pop(frame, fDoor1, fps);
  const door2In = pop(frame, fDoor2, fps);
  const door3In = pop(frame, fDoor3, fps);
  const phaseBIn = pop(frame, fGoldenRule, fps, 136);
  const swedenIn = pop(frame, fSweden, fps);
  const door4In = pop(frame, fDoor4, fps);

  const headline = !isPhaseB
    ? frame >= fDoor3
      ? "Door 3: Keep Spending Growth Below GDP — The Only Math That Works"
      : frame >= fDoor2
      ? "Door 2: Tax Your Way Out — Already 44% of GDP (#2 in the OECD)"
      : frame >= fDoor1
      ? "Door 1: Grow Out of It — But 2026 Growth Crawls at ~0.5%"
      : "The Four Mathematical Doors Out of France's Debt Trap"
    : frame >= fDoor4
    ? "Door 3 Chosen by Voters — Or Door 4 Forced at 6%–7% Yields"
    : frame >= fSweden
    ? "The 1990s Precedent: Sweden & Canada Stabilized Without Ruin"
    : "Constitutional 'Golden Rule' & Multi-Year Spending Discipline";

  const subline = !isPhaseB
    ? "Ahead of the April 2027 presidential election, arithmetic leaves France only four possible exits"
    : frame >= fDoor4
    ? "Delay past April 2027 risks bond vigilantes forcing an emergency austerity budget overnight"
    : "Sustained 3.5% of GDP consolidation over several years rescued welfare states in Sweden and Canada";

  const yearPill = !isPhaseB
    ? frame >= fDoor3
      ? "DOOR 03 · DISCIPLINE"
      : frame >= fDoor2
      ? "DOOR 02 · 44% TAX"
      : frame >= fDoor1
      ? "DOOR 01 · 0.5% GDP"
      : "APRIL 2027"
    : frame >= fDoor4
    ? "6%–7% YIELD RISK"
    : frame >= fSweden
    ? "3.5% GDP PLAN"
    : "GOLDEN RULE · NOV 2026";

  const doors: Array<{
    tag: string;
    title: string;
    desc: string;
    hurdle: string;
    tone: "forest" | "brass" | "danger";
    progress: number;
  }> = [
    {
      tag: "DOOR 01 · GROW OUT OF IT",
      title: "Lift Growth Above Interest Rates",
      desc: "Outgrow borrowing costs so the debt ratio shrinks organically without painful cuts.",
      hurdle: "HURDLE: 2026 REAL GROWTH CRAWLING AT ~0.5%",
      tone: "forest",
      progress: Math.max(0.35, door1In),
    },
    {
      tag: "DOOR 02 · TAX YOUR WAY OUT",
      title: "Wealth & Corporate Levies",
      desc: "Impose new wealth and corporate taxes to narrow the annual fiscal deficit rapidly.",
      hurdle: "HURDLE: ALREADY 44% OF GDP (#2 OECD) · MOBILE EURO CAPITAL",
      tone: "brass",
      progress: Math.max(0.35, door2In),
    },
    {
      tag: "DOOR 03 · SPENDING DISCIPLINE",
      title: "Keep Spending Below GDP Growth",
      desc: "Curb automatic pension indexation and enforce binding multi-year spending limits.",
      hurdle: "VIABLE EXIT: STEADY MULTI-YEAR BUDGET CONTROL",
      tone: "forest",
      progress: Math.max(0.35, door3In),
    },
    {
      tag: "DOOR 04 · MARKET-FORCED SHOCK",
      title: "Wait for 6%–7% Bond Yields",
      desc: "Stall politically until bond vigilantes revolt and dictate emergency austerity overnight.",
      hurdle: "WARNING: DEFAULT PATH IF POLITICS STALLS",
      tone: "danger",
      progress: frame >= fDoor3 ? 0.62 : 0.35,
    },
  ];

  const hideIdleSlot = Math.max(swedenIn, door4In);

  return (
    <WideMarginalStage
      chapter="11 · THE FOUR WAYS OUT"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 20 }}>
          {/* Clean 2x2 Four Doors Grid */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
            }}
          >
            {doors.map((d) => {
              const accent =
                d.tone === "danger" ? C.oxblood : d.tone === "brass" ? C.brass : C.forest;
              const soft =
                d.tone === "danger" ? C.oxbloodSoft : d.tone === "brass" ? C.brassSoft : C.forestSoft;
              const active = d.progress > 0.55;
              return (
                <div
                  key={d.tag}
                  style={{
                    ...SHADOW_CARD,
                    border: `3.5px solid ${active ? accent : C.border}`,
                    backgroundColor: active ? C.card : C.paperWarm,
                    padding: "22px 28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 10,
                    opacity: d.progress,
                    transform: `translateY(${interpolate(d.progress, [0.35, 1], [10, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }).toFixed(1)}px)`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 17,
                        fontWeight: 900,
                        color: accent,
                        letterSpacing: "0.07em",
                      }}
                    >
                      {d.tag}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 32,
                        fontWeight: 900,
                        color: C.ink,
                        marginTop: 6,
                        lineHeight: 1.12,
                      }}
                    >
                      {d.title}
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        color: C.muted,
                        fontWeight: 600,
                        marginTop: 6,
                        lineHeight: 1.34,
                      }}
                    >
                      {d.desc}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 4,
                      padding: "10px 16px",
                      borderRadius: 11,
                      backgroundColor: soft,
                      border: `2px solid ${accent}`,
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 900,
                      color: accent,
                    }}
                  >
                    {d.hurdle}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact April 2027 Election Status Bar */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              backgroundColor: aprilIn > 0.2 ? C.ink : C.paperWarm,
              color: aprilIn > 0.2 ? "#FFFDF9" : C.muted,
              border: `3.5px solid ${C.ink}`,
              padding: "18px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              opacity: Math.max(0.5, aprilIn),
            }}
          >
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 10,
                backgroundColor: C.brass,
                color: "#FFFDF9",
                border: "2px solid rgba(255,253,249,0.45)",
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              APRIL 2027 ELECTION
            </span>
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 27,
                fontWeight: 800,
                textAlign: "center",
                flex: 1,
              }}
            >
              Ahead of the April 2027 Presidential Election — Every Candidate Must Pick a Door
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                color: aprilIn > 0.2 ? C.brassLight : C.muted,
                whiteSpace: "nowrap",
              }}
            >
              4 DOORS · 1 CHOICE
            </span>
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          <MetricCompareGrid
            minHeight={420}
            items={[
              {
                tag: "DOOR 03 PRECEDENT · 1990S",
                title: "Sweden & Canada",
                highlight: "3.5% OF GDP CONSOLIDATION",
                highlightStyle: "pill",
                body: "Sustained multi-year spending restraint paired with a constitutional 'golden rule' (floated Nov 2026) — stabilizing debt while rescuing the welfare state without destroying it.",
                footerPill: "CHOSEN BY VOTERS · PRESERVED SOCIAL MODEL",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "DOOR 04 WARNING · BOND VIGILANTES",
                title: "Wait for 6%–7% Yields",
                highlight: door4In > 0.2 ? "6%–7% EMERGENCY YIELDS" : "MARKET-FORCED AUSTERITY",
                highlightStyle: "pill",
                body: "If politics stalls past April 2027, bond investors eventually force an emergency austerity budget — slashing spending abruptly, the painful way.",
                footerPill: "FORCED BY MARKETS · NO TIME TO CHOOSE",
                tone: "danger",
                progress: Math.max(0.42, door4In),
              },
            ]}
          />

          {/* Pre-reserved bottom swap slot: hint -> FISCAL CONSOLIDATION decoder -> WhyItMatteredBar */}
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
                  THE 2027 CROSSROADS
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Multi-year fiscal discipline is unavoidable — only who controls the timeline remains
                </span>
              </div>
            )}

            {door4In < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - door4In * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="FISCAL CONSOLIDATION"
                  meaning="Gradually shrinking deficits by keeping government spending growth below economic growth for several years in a row."
                  tone="forest"
                  progress={swedenIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY IT MATTERS"
                text="Stabilizing France's debt takes ~3.5% of GDP in steady multi-year discipline — either chosen by voters or forced by markets."
                tone="brass"
                progress={door4In}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};
