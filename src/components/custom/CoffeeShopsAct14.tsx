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
// ACT 1: CofAct1Paradox ("act-1-paradox")
// Full-width MetricCompareGrid ($1.30 Ingredients / 78% Gross vs 45¢ Kept / 5%–10% Net)
// + Pre-reserved bottom HeroBannerCard ($4.25 Missing) -> WhyItMatteredBar swap slot
// ============================================================================
export const CofAct1Paradox: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fIngredientTotal = trig(wordTimings, "one dollar and thirty", fps, 15.0, 0.25);
  const fSeventyEight = trig(wordTimings, "seventy-eight", fps, 18.2, 0.25);
  const fParadox = trig(wordTimings, "here is the paradox", fps, 22.8, 0.25);
  const fNetFortyFive = trig(wordTimings, "pocketing forty-five", fps, 27.6, 0.25);
  const fHalfClose = trig(wordTimings, "half of new cafes", fps, 30.8, 0.25);
  const fMissing = trig(wordTimings, "four dollars and twenty-five", fps, 34.8, 0.25);
  const fMeans = trig(wordTimings, "what does this paradox", fps, 38.6, 0.28);

  const ingredientIn = pop(frame, fIngredientTotal, fps);
  const seventyEightIn = pop(frame, fSeventyEight, fps);
  const paradoxIn = pop(frame, fParadox, fps);
  const netFortyFiveIn = pop(frame, fNetFortyFive, fps);
  const halfCloseIn = pop(frame, fHalfClose, fps);
  const missingIn = pop(frame, fMissing, fps);
  const meansIn = pop(frame, fMeans, fps);

  const headline =
    frame >= fMeans
      ? "You Aren't Buying Beans — You're Renting the Corner"
      : frame >= fMissing
      ? "Where Did the Other $4.25 Per Cup Vanish?"
      : frame >= fParadox
      ? "The Paradox: Only 45¢ Net Profit Kept Per Cup"
      : frame >= fSeventyEight
      ? "78% Gross Margin — Higher Than Most Software"
      : "$1.30 of Ingredients Inside a $6.00 Latte";

  const subline =
    frame >= fMeans
      ? "Every $6 latte pays for a prime street corner, commercial machines, and a skilled barista's time by the minute"
      : frame >= fParadox
      ? "Independent cafes boast software-like drink margins yet keep barely 5%–10% net profit — and half struggle within 5 years"
      : "$0.45 espresso beans · $0.55 steamed milk · $0.30 cup, lid & sleeve inside a $6.00 specialty drink";

  const yearPill =
    frame >= fMeans
      ? "RENTING THE CORNER"
      : frame >= fMissing
      ? "MISSING $4.25"
      : frame >= fParadox
      ? "5%–10% NET MARGIN"
      : frame >= fSeventyEight
      ? "78% GROSS MARGIN"
      : "$6.00 LATTE";

  const netActive = Math.max(paradoxIn, netFortyFiveIn);

  return (
    <WideMarginalStage
      chapter="01 · THE $6 LATTE PARADOX"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 24 }}>
        <MetricCompareGrid
          minHeight={420}
          items={[
            {
              tag: "DIRECT CUP INGREDIENTS",
              title: "$1.30 / $6.00 LATTE",
              highlight: seventyEightIn > 0.2 ? "78% GROSS MARGIN!" : "$1.30 IN THE CUP",
              highlightStyle: "stat",
              body: "$0.45 espresso beans · $0.55 steamed milk · $0.30 cup, lid & sleeve — higher gross margin than most software companies.",
              footerPill:
                seventyEightIn > 0.2
                  ? "$1.30 COST · $4.70 LEFT BEFORE OVERHEAD"
                  : ingredientIn > 0.2
                  ? "TOTAL DIRECT COST: $1.30 PER CUP"
                  : "$0.45 BEANS · $0.55 MILK · $0.30 CUP & LID",
              tone: "forest",
              progress: 1,
            },
            {
              tag: "ACTUAL NET PROFIT KEPT",
              title: "45¢ / $6.00 LATTE",
              highlight: "5%–10% NET MARGIN",
              highlightStyle: "stat",
              body: "The average independent coffee shop pockets barely forty-five cents per drink — half of new cafes struggle or close within 5 years.",
              footerPill:
                halfCloseIn > 0.2
                  ? "HALF OF NEW CAFES STRUGGLE OR CLOSE IN 5 YRS"
                  : netFortyFiveIn > 0.2
                  ? "BARELY 45¢ POCKETED ON A $6.00 DRINK"
                  : "WHERE DID THE OTHER $4.25 VANISH?",
              tone: "danger",
              progress: Math.max(0.42, netActive),
            },
          ]}
        />

        {/* Pre-reserved bottom swap slot: HeroBannerCard -> WhyItMatteredBar */}
        <div style={{ position: "relative", width: "100%", display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: "100%",
              opacity: clamp01(1 - meansIn * 2.2),
            }}
          >
            <HeroBannerCard
              kicker="THE MISSING $4.25 PER CUP"
              headline="Where Did Four Dollars & Twenty-Five Cents Vanish?"
              idleHeadline="Where Did Four Dollars & Twenty-Five Cents Vanish?"
              badge="78% GROSS → 7% NET"
              idleBadge="78% GROSS → 7% NET"
              tone="brass"
              progress={missingIn}
            />
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              zIndex: 2,
            }}
          >
            <WhyItMatteredBar
              tag="WHAT THIS PARADOX MEANS"
              text="When you buy a $6 latte, you aren't really paying for roasted beans and steamed milk — you're renting a prime street corner, commercial machines, and a barista's time."
              tone="forest"
              progress={meansIn}
              large
            />
          </div>
        </div>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: CofAct2CupMath ("act-2-cup-math")
// CopperCup Coffee Telemetry Strip + 5-Bucket $6.00 Latte Slicer Card (Stacked Bar + 5 Mini-Cards)
// + Pre-reserved bottom swap slot: GROSS MARGIN vs NET MARGIN decoder -> WhyItMatteredBar
// ============================================================================
export const CofAct2CupMath: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCopperCup = trig(wordTimings, "coppercup", fps, 3.4, 0.25);
  const fIngredients = trig(wordTimings, "direct ingredients", fps, 11.8, 0.25);
  const fLabor = trig(wordTimings, "barista wages", fps, 21.8, 0.25);
  const fRent = trig(wordTimings, "prime corner rent", fps, 26.8, 0.25);
  const fFees = trig(wordTimings, "credit card processing", fps, 34.4, 0.25);
  const fFortyFive = trig(wordTimings, "forty-five cents", fps, 41.4, 0.25);
  const fWhy = trig(wordTimings, "why does this breakdown", fps, 45.8, 0.28);

  const copperIn = pop(frame, fCopperCup, fps);
  const ingIn = pop(frame, fIngredients, fps);
  const laborIn = pop(frame, fLabor, fps);
  const rentIn = pop(frame, fRent, fps);
  const feesIn = pop(frame, fFees, fps);
  const fortyFiveIn = pop(frame, fFortyFive, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "One Pricey Drink Never Makes a Cafe Rich — Volume Does"
      : frame >= fFortyFive
      ? "Bucket 5: Only 45¢ of Net Profit Left Out of $6.00"
      : frame >= fFees
      ? "Cards, Waste, Loans & Rent Devour the Middle"
      : frame >= fLabor
      ? "The Biggest Hidden Cost: $2.10 (35%) Goes to Labor"
      : "Step Behind the Counter at CopperCup Coffee";

  const subline =
    frame >= fWhy
      ? "A neighborhood cafe survives only by pouring hundreds of cups a day to spread heavy rent and payroll thin"
      : "Slicing one $6.00 flagship oat latte into all five exact cost buckets — down to the last penny";

  const yearPill =
    frame >= fFortyFive
      ? "45¢ NET (7.5%)"
      : frame >= fLabor
      ? "35% LABOR COST"
      : "COPPERCUP COFFEE";

  const buckets = [
    {
      id: "b1",
      eyebrow: "BUCKET 1 · 22%",
      dollars: "$1.30",
      pct: "22%",
      barLabel: "$1.30",
      barSub: "22% CUP",
      title: "Ingredients",
      detail: "Beans, milk, cup & lid",
      flex: 130,
      accent: C.forest,
      soft: C.forestSoft,
      progress: Math.max(0.55, ingIn),
      lit: ingIn > 0.2,
      highlightBadge: undefined as string | undefined,
    },
    {
      id: "b2",
      eyebrow: "BUCKET 2 · 35%",
      dollars: "$2.10",
      pct: "35%",
      barLabel: "$2.10 · LABOR",
      barSub: "35% · BIGGEST COST",
      title: "Barista Labor",
      detail: "Wages, payroll tax & training",
      flex: 210,
      accent: C.oxblood,
      soft: C.oxbloodSoft,
      progress: Math.max(0.42, laborIn),
      lit: laborIn > 0.2,
      highlightBadge: undefined as string | undefined,
    },
    {
      id: "b3",
      eyebrow: "BUCKET 3 · 14%",
      dollars: "$0.85",
      pct: "14%",
      barLabel: "$0.85",
      barSub: "14% RENT",
      title: "Corner Rent & Power",
      detail: "Prime street lease & boilers",
      flex: 85,
      accent: C.brass,
      soft: C.brassSoft,
      progress: Math.max(0.42, rentIn),
      lit: rentIn > 0.2,
      highlightBadge: undefined as string | undefined,
    },
    {
      id: "b4",
      eyebrow: "BUCKET 4 · 22%",
      dollars: "$1.30",
      pct: "22%",
      barLabel: "$1.30",
      barSub: "22% FEES",
      title: "Fees, Waste & Loans",
      detail: "Cards, insurance, equipment",
      flex: 130,
      accent: C.slate,
      soft: C.paperWarm,
      progress: Math.max(0.42, feesIn),
      lit: feesIn > 0.2,
      highlightBadge: undefined as string | undefined,
    },
    {
      id: "b5",
      eyebrow: "BUCKET 5 · 7.5%",
      dollars: "45¢",
      pct: "7.5%",
      barLabel: "45¢",
      barSub: "7.5%",
      title: "Net Profit Kept",
      detail: "What the owner actually keeps",
      flex: 45,
      accent: C.forestLight,
      soft: C.forestSoft,
      progress: Math.max(0.42, fortyFiveIn),
      lit: fortyFiveIn > 0.2,
      highlightBadge: "ONLY 45¢ LEFT!",
    },
  ];

  const hideIdleSlot = Math.max(feesIn, whyIn);

  return (
    <WideMarginalStage
      chapter="02 · ANATOMY OF A $6 CUP"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 18 }}>
        {/* CopperCup Coffee Live Storefront Telemetry Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            padding: "13px 26px",
            border: `3px solid ${fortyFiveIn > 0.2 ? C.forestLight : copperIn > 0.2 ? C.forest : C.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
            {/* Crisp Inline SVG Coffee Cup Emblem (zero blur/filter) */}
            <svg width="56" height="52" viewBox="0 0 56 52" style={{ flexShrink: 0 }}>
              <rect
                x="4"
                y="6"
                width="48"
                height="40"
                rx="8"
                fill={C.forest}
                stroke={C.ink}
                strokeWidth="2.8"
              />
              {/* Takeaway coffee cup with brass sleeve */}
              <polygon
                points="17,18 39,18 36,40 20,40"
                fill="#FFFDF9"
                stroke={C.ink}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <polygon
                points="18.2,26 37.8,26 36.8,34 19.2,34"
                fill={C.brassLight}
                stroke={C.ink}
                strokeWidth="1.8"
              />
              <rect
                x="15"
                y="13"
                width="26"
                height="5"
                rx="2"
                fill="#FFFDF9"
                stroke={C.ink}
                strokeWidth="2.2"
              />
            </svg>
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
                COPPERCUP COFFEE · NEIGHBORHOOD CAFE
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                Tracing Every Penny of One Flagship Cup
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 11, flexShrink: 0 }}>
            <div
              style={{
                padding: "9px 15px",
                borderRadius: 11,
                backgroundColor: C.paperWarm,
                color: C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              FLAGSHIP: $6.00 OAT LATTE
            </div>
            <div
              style={{
                padding: "9px 15px",
                borderRadius: 11,
                backgroundColor: laborIn > 0.2 ? C.brass : C.paperWarm,
                color: laborIn > 0.2 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              5 COST BUCKETS
            </div>
            <div
              style={{
                padding: "9px 15px",
                borderRadius: 11,
                backgroundColor: fortyFiveIn > 0.2 ? C.forestLight : C.paperWarm,
                color: fortyFiveIn > 0.2 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              NET KEPT: 45¢ (7.5%)
            </div>
          </div>
        </div>

        {/* 5-Bucket $6.00 Latte Slicer Card */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            border: `3.5px solid ${C.ink}`,
            padding: "24px 32px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Card Header */}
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
                $6.00 OAT LATTE · PROPORTIONAL UNIT-ECONOMICS SLICER
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 33, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                Where Every Dollar of Your $6.00 Latte Goes
              </div>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                backgroundColor: fortyFiveIn > 0.2 ? C.forestLight : laborIn > 0.2 ? C.oxblood : C.forest,
                color: "#FFFDF9",
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {fortyFiveIn > 0.2
                ? "ONLY 45¢ NET LEFT (7.5%)"
                : laborIn > 0.2
                ? "LABOR = 35% (#1 COST)"
                : "$6.00 = 5 BUCKETS"}
            </div>
          </div>

          {/* 5-Segment Proportional Horizontal Stacked Dollar Bar */}
          <div style={{ display: "flex", gap: 8, height: 84, width: "100%" }}>
            {buckets.map((b) => (
              <div
                key={b.id}
                style={{
                  flex: b.flex,
                  borderRadius: 12,
                  backgroundColor: b.lit ? b.accent : C.paperWarm,
                  border: `2.5px solid ${b.lit ? C.ink : C.border}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: b.lit ? "#FFFDF9" : C.muted,
                  opacity: Math.max(0.5, b.progress),
                  padding: "4px 6px",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: b.flex < 60 ? 21 : 23,
                    fontWeight: 900,
                    lineHeight: 1.1,
                    whiteSpace: "nowrap",
                  }}
                >
                  {b.barLabel}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 800,
                    marginTop: 4,
                    opacity: b.lit ? 0.92 : 0.78,
                    whiteSpace: "nowrap",
                  }}
                >
                  {b.barSub}
                </div>
              </div>
            ))}
          </div>

          {/* 5 Labeled Mini-Cards Underneath */}
          <div style={{ display: "flex", gap: 14, width: "100%", alignItems: "stretch" }}>
            {buckets.map((b) => {
              const isNetFinal = b.id === "b5" && b.lit;
              return (
                <div
                  key={b.id + "-card"}
                  style={{
                    flex: 1,
                    backgroundColor: isNetFinal ? C.forestLight : b.lit ? b.soft : C.paperWarm,
                    border: `3px solid ${b.lit ? (isNetFinal ? C.ink : b.accent) : C.border}`,
                    borderRadius: 16,
                    padding: "16px 18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 196,
                    opacity: Math.max(0.4, b.progress),
                    transform: `translateY(${interpolate(b.progress, [0, 1], [12, 0]).toFixed(1)}px)`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 14,
                        fontWeight: 900,
                        color: isNetFinal ? "#FEF3C7" : b.accent,
                        letterSpacing: "0.06em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {b.eyebrow}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 34,
                        fontWeight: 900,
                        color: isNetFinal ? "#FFFDF9" : C.ink,
                        marginTop: 6,
                        lineHeight: 1.05,
                      }}
                    >
                      {b.dollars}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 22,
                        fontWeight: 900,
                        color: isNetFinal ? "#FFFDF9" : C.ink,
                        marginTop: 6,
                        lineHeight: 1.15,
                      }}
                    >
                      {b.title}
                    </div>
                  </div>

                  {b.highlightBadge ? (
                    <div
                      style={{
                        marginTop: 10,
                        padding: "7px 10px",
                        borderRadius: 9,
                        backgroundColor: isNetFinal ? "#FFFDF9" : C.card,
                        color: C.forestLight,
                        border: `2px solid ${C.ink}`,
                        fontFamily: FONT_MONO,
                        fontSize: 15,
                        fontWeight: 900,
                        textAlign: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {b.highlightBadge}
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: 10,
                        fontSize: 17,
                        fontWeight: 600,
                        color: C.muted,
                        lineHeight: 1.32,
                      }}
                    >
                      {b.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Single pre-reserved bottom swap slot: hint -> GROSS MARGIN vs NET MARGIN decoder -> WhyItMatteredBar */}
        <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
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
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                  color: C.muted,
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                COPPERCUP UNIT LEDGER
              </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: C.ink }}>
                $1.30 cup + $2.10 labor + $0.85 rent + $1.30 fees = $5.55 in costs before keeping 45¢
              </span>
            </div>
          )}

          {whyIn < 0.7 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                opacity: clamp01(1 - whyIn * 2.2),
                zIndex: 1,
              }}
            >
              <PlainEnglishDecoder
                acronym="GROSS MARGIN vs NET MARGIN"
                meaning="Gross margin ($4.70 / 78%) only subtracts cup ingredients. Net margin (45¢ / 7.5%) is what's left after labor, corner rent, fees, waste & loans."
                tone="brass"
                progress={feesIn}
                large
              />
            </div>
          )}

          <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THIS BREAKDOWN MATTERS"
              text="A cafe never gets rich from one pricey drink — it survives only by selling hundreds of cups a day to spread heavy rent and payroll thin."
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

// ============================================================================
// ACT 3: CofAct3StartupTrap ("act-3-startup-trap")
// Phase A (0s -> fSince): Startup CapEx Strip + Upfront Check vs Daily Overhead MetricCompareGrid + Decoder
// Phase B (fSince -> end): Editorial SVG Daily Cup Break-Even Curve (0 -> 235 -> 350 cups) + 3-Card Ledger + Swap Slot
// ============================================================================
export const CofAct3StartupTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEspresso = trig(wordTimings, "twenty-thousand-dollar", fps, 12.2, 0.25);
  const fFixedOverhead = trig(wordTimings, "fixed daily overhead", fps, 15.8, 0.25);
  const fElevenHundred = trig(wordTimings, "eleven hundred", fps, 20.2, 0.25);
  const fSince = trig(wordTimings, "since each six-dollar", fps, 24.4, 0.28);
  const fFourSeventy = trig(wordTimings, "four dollars and seventy", fps, 26.0, 0.25);
  const fTwoThirtyFive = trig(wordTimings, "two hundred and thirty-five", fps, 30.0, 0.25);
  const fThirtySix = trig(wordTimings, "thirty-six", fps, 38.2, 0.25);
  const fMeans = trig(wordTimings, "what does this break-even", fps, 41.2, 0.28);
  const fTwoHundred = trig(wordTimings, "two hundred cups", fps, 45.6, 0.25);
  const fThreeFifty = trig(wordTimings, "three hundred and fifty", fps, 48.6, 0.25);

  const isPhaseB = frame >= fSince;
  const espressoIn = pop(frame, fEspresso, fps);
  const fixedIn = pop(frame, fFixedOverhead, fps);
  const elevenIn = pop(frame, fElevenHundred, fps);
  const phaseBIn = pop(frame, fSince, fps, 136);
  const chartDraw = easeInOut(frame, fSince, 34);
  const fourSeventyIn = pop(frame, fFourSeventy, fps);
  const twoThirtyFiveIn = pop(frame, fTwoThirtyFive, fps);
  const thirtySixIn = pop(frame, fThirtySix, fps);
  const meansIn = pop(frame, fMeans, fps);
  const twoHundredIn = pop(frame, fTwoHundred, fps);
  const threeFiftyIn = pop(frame, fThreeFifty, fps);

  const headline = !isPhaseB
    ? frame >= fElevenHundred
      ? "$1,100 in Fixed Daily Overhead — Rain or Shine"
      : "Up to $450K Spent Before Pulling Espresso Shot #1"
    : frame >= fThreeFifty
    ? "200 Cups Bleed Cash — 350 Cups Thrive (+$540/Day)"
    : frame >= fTwoHundred
    ? "Sell Only 200 Cups and CopperCup Loses −$160/Day"
    : frame >= fThirtySix
    ? "Real Owner Profit Starts on Cup #236!"
    : "The Break-Even Wall: 235 Cups Every Day Just for $0";

  const subline = !isPhaseB
    ? "Commercial plumbing, grease traps, fridges, and $20K espresso gear lock in giant debt before opening morning"
    : frame >= fMeans
    ? "In the exact same room with the exact same lease, daily cup volume separates bleeding cash from thriving"
    : "Each $6 latte contributes $4.70 after ingredients — requiring 235 cups/day to cover $1,100 fixed overhead";

  const yearPill = !isPhaseB
    ? frame >= fElevenHundred
      ? "$1,100 / DAY FIXED"
      : "$200K–$450K CAPEX"
    : frame >= fThreeFifty
    ? "350 CUPS → +$540/DAY"
    : frame >= fTwoHundred
    ? "200 CUPS = −$160"
    : "BREAK-EVEN: 235 CUPS";

  // SVG Daily Cup Break-Even Curve Coordinates (viewBox 0 0 760 250)
  // X-Axis (Cups/Day): 0 -> 96, 200 -> 439, 235 -> 499, 350 -> 696  (600px / 350 cups = 1.7143 px/cup)
  // Y-Axis (Profit/Day): +$540 -> 58, $0 -> 106, -$160 -> 120, -$500 -> 150.5, -$1,100 -> 204 (0.08909 px/$1)
  const lossSegEndX = interpolate(chartDraw, [0, 0.56], [96, 499], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lossSegEndY = interpolate(chartDraw, [0, 0.56], [204, 106], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const profitProgress = clamp01((chartDraw - 0.52) / 0.48);
  const profitSegEndX = interpolate(profitProgress, [0, 1], [499, 696], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const profitSegEndY = interpolate(profitProgress, [0, 1], [106, 58], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <WideMarginalStage
      chapter="03 · BUILDOUT & BREAK-EVEN"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* CopperCup Startup CapEx Strip */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3px solid ${elevenIn > 0.2 ? C.oxblood : C.ink}`,
              borderRadius: 18,
              padding: "15px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.brass,
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                COPPERCUP COFFEE · STARTUP CAPITAL &amp; DAILY FLOOR
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                The Check You Write Before Selling Cup #1
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 11, flexShrink: 0 }}>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 11,
                  backgroundColor: C.brassSoft,
                  border: `2.5px solid ${C.brass}`,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  color: C.brass,
                  whiteSpace: "nowrap",
                }}
              >
                $200K–$450K UPFRONT BUILDOUT
              </div>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 11,
                  backgroundColor: espressoIn > 0.2 ? C.forest : C.paperWarm,
                  color: espressoIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                $20K COMMERCIAL ESPRESSO MACHINE
              </div>
            </div>
          </div>

          <MetricCompareGrid
            minHeight={390}
            items={[
              {
                tag: "UPFRONT CHECK BEFORE CUP #1",
                title: "$200K – $450K",
                highlight: "$20K ESPRESSO MACHINE + GRINDERS",
                highlightStyle: "pill",
                body: "Buildout, commercial plumbing, grease traps, walk-in fridges, precision grinders, and a $20,000 espresso machine before day one.",
                footerPill: "SUNKEN CAPITAL BEFORE SHOT #1 IS PULLED",
                tone: "brass",
                progress: 1,
              },
              {
                tag: "FIXED DAILY OVERHEAD",
                title: "$1,100 / EVERY DAY",
                highlight: "DUE DAILY · RAIN OR SHINE",
                highlightStyle: "pill",
                body: "Prime corner rent, base barista shifts, boiler utilities, and equipment loan payments hit every single morning whether lines form or not.",
                footerPill: "MUST BE PAID BEFORE THE OWNER KEEPS $1",
                tone: "danger",
                progress: Math.max(0.45, Math.max(fixedIn * 0.7, elevenIn)),
              },
            ]}
          />

          <PlainEnglishDecoder
            acronym="DAILY FIXED OVERHEAD"
            meaning="Locked bills — rent, base shifts, utilities, and loan payments — that cost CopperCup $1,100 every single day even if zero customers walk in."
            tone="brass"
            progress={1}
            large
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Main Break-Even Curve SVG Card + Right 3-Card Ledger */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${C.ink}`,
              padding: "24px 34px",
              display: "flex",
              alignItems: "stretch",
              gap: 28,
            }}
          >
            {/* Left: Custom Editorial SVG Daily Cup Break-Even Curve */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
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
                    COPPERCUP COFFEE · $6 LATTE · $4.70 GROSS PROFIT/CUP · $1,100 FIXED/DAY
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                    Daily Cup Break-Even Curve
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 10,
                    backgroundColor:
                      threeFiftyIn > 0.2
                        ? C.forest
                        : twoHundredIn > 0.2
                        ? C.oxblood
                        : thirtySixIn > 0.2
                        ? C.forest
                        : C.brass,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {threeFiftyIn > 0.2
                    ? "350 CUPS: +$540/DAY!"
                    : twoHundredIn > 0.2
                    ? "200 CUPS: −$160 LOSS"
                    : thirtySixIn > 0.2
                    ? "PROFIT STARTS AT #236"
                    : "BREAK-EVEN: 235 CUPS"}
                </div>
              </div>

              <svg width="1020" height="336" viewBox="0 0 760 250">
                {/* Horizontal Gridlines */}
                <line x1="88" y1="58" x2="732" y2="58" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />
                <line x1="88" y1="150.5" x2="732" y2="150.5" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="88" y1="204" x2="732" y2="204" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />

                {/* Shaded Red Loss Zone (0 -> 235) & Green Profit Zone (235 -> 350) */}
                <polygon
                  points="96,106 499,106 96,204"
                  fill="rgba(185, 28, 28, 0.12)"
                  opacity={clamp01(chartDraw * 2)}
                />
                <polygon
                  points="499,106 696,106 696,58"
                  fill="rgba(15, 61, 46, 0.15)"
                  opacity={profitProgress}
                />

                {/* Axes & Dashed Zero Break-Even Line */}
                <line x1="88" y1="22" x2="88" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="88" y1="212" x2="732" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="88" y1="106" x2="732" y2="106" stroke={C.ink} strokeWidth="2" strokeDasharray="6 5" />

                {/* Vertical Break-Even Wall Guide (235 Cups at x=499) */}
                <line x1="499" y1="36" x2="499" y2="212" stroke={C.brass} strokeWidth="2" strokeDasharray="5 5" />

                {/* Y-Axis Labels */}
                <text x="80" y="62" textAnchor="end" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.forest}>
                  +$540
                </text>
                <text x="80" y="110" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>
                  $0
                </text>
                <text x="80" y="154.5" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                  −$500
                </text>
                <text x="80" y="208" textAnchor="end" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.oxblood}>
                  −$1,100
                </text>

                {/* X-Axis Ticks & Labels */}
                <line x1="96" y1="212" x2="96" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="96" y="231" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.oxblood}>
                  0 CUPS
                </text>

                <line x1="499" y1="212" x2="499" y2="218" stroke={C.brass} strokeWidth="2.5" />
                <text x="499" y="231" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.brass}>
                  235 BREAK-EVEN
                </text>

                <line x1="696" y1="212" x2="696" y2="218" stroke={C.forest} strokeWidth="2.2" />
                <text x="696" y="231" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.forest}>
                  350 CUPS
                </text>

                <text x="297" y="246" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.8" fontWeight="800" fill={C.muted} letterSpacing="0.7">
                  LOSS ZONE (CUPS 1–235 PAY LANDLORD &amp; STAFF)
                </text>
                <text x="598" y="246" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.8" fontWeight="800" fill={C.forest} letterSpacing="0.7">
                  OWNER PROFIT (236+)
                </text>

                {/* Red Loss Segment (0 -> 235) */}
                <line
                  x1="96"
                  y1="204"
                  x2={lossSegEndX.toFixed(1)}
                  y2={lossSegEndY.toFixed(1)}
                  stroke={C.oxblood}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />

                {/* Green Profit Segment (235 -> 350) */}
                {profitProgress > 0.01 && (
                  <line
                    x1="499"
                    y1="106"
                    x2={profitSegEndX.toFixed(1)}
                    y2={profitSegEndY.toFixed(1)}
                    stroke={C.forest}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                )}

                {/* 0 Cups Fixed Loss Callout (opaque plaque, generous padding) */}
                <g opacity={clamp01(chartDraw * 2)}>
                  <line x1="112" y1="46" x2="96" y2="196" stroke={C.oxblood} strokeWidth="2" strokeDasharray="4 4" />
                  <rect x="104" y="14" width="198" height="32" rx="8" fill={C.oxblood} stroke={C.ink} strokeWidth="2" />
                  <text x="203" y="34.5" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#FFFDF9">
                    0 CUPS: −$1,100 LOSS
                  </text>
                  <circle cx="96" cy="204" r="6.5" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                </g>

                {/* 235 Cups Break-Even Amber Node & Callout */}
                {chartDraw > 0.5 && (
                  <g opacity={clamp01((chartDraw - 0.5) * 3.5)}>
                    <line x1="499" y1="80" x2="499" y2="98" stroke={C.brass} strokeWidth="2.2" strokeDasharray="4 3" />
                    <rect x="318" y="48" width="218" height="32" rx="8" fill={C.brass} stroke={C.ink} strokeWidth="2.2" />
                    <text x="427" y="68.5" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#FFFDF9">
                      235 CUPS BREAK-EVEN ($0)
                    </text>
                    <circle cx="499" cy="106" r="8" fill={C.brass} stroke={C.ink} strokeWidth="2.4" />
                  </g>
                )}

                {/* 350 Cups Profit Peak Callout (+$540/DAY PROFIT!) */}
                {profitProgress > 0.8 && (
                  <g opacity={clamp01((profitProgress - 0.8) * 5)}>
                    <line x1="696" y1="40" x2="696" y2="50" stroke={C.forest} strokeWidth="2.2" />
                    <rect
                      x="486"
                      y="8"
                      width="256"
                      height="32"
                      rx="8"
                      fill={threeFiftyIn > 0.2 || thirtySixIn > 0.2 ? C.forest : C.card}
                      stroke={C.ink}
                      strokeWidth="2.2"
                    />
                    <text
                      x="614"
                      y="28.5"
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize="12"
                      fontWeight="900"
                      fill={threeFiftyIn > 0.2 || thirtySixIn > 0.2 ? "#FFFDF9" : C.forest}
                    >
                      350 CUPS: +$540/DAY PROFIT!
                    </text>
                    <circle
                      cx="696"
                      cy="58"
                      r={threeFiftyIn > 0.2 ? 8.5 : 7}
                      fill={C.forest}
                      stroke={C.ink}
                      strokeWidth="2.4"
                    />
                  </g>
                )}

                {/* 200 Cups Bleeding Cash Callout (triggered on "two hundred cups", opaque plaque over dashed guide) */}
                {twoHundredIn > 0.02 && (
                  <g opacity={twoHundredIn}>
                    <circle cx="439" cy="120" r={12 + (1 - twoHundredIn) * 8} fill="rgba(185,28,28,0.22)" />
                    <circle cx="439" cy="120" r="7.5" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="2.5" />
                    <line x1="446" y1="124" x2="480" y2="154" stroke={C.oxblood} strokeWidth="2.4" />
                    <rect x="480" y="132" width="260" height="48" rx="10" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                    <text x="610" y="152" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                      200 CUPS = −$160 / DAY
                    </text>
                    <text x="610" y="170" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.2" fontWeight="800" fill="#FEF3C7">
                      BLEEDING CASH EVERY DAY!
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Right Sidebar: 3-Card Break-Even Ledger */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div
                style={{
                  backgroundColor: fourSeventyIn > 0.2 ? C.forestSoft : C.paperWarm,
                  border: `3px solid ${fourSeventyIn > 0.2 ? C.forest : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.45, fourSeventyIn),
                  transform: `translateY(${interpolate(fourSeventyIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: C.forest,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  CONTRIBUTION PER LATTE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  $4.70 Gross Profit / Cup
                </div>
                <div style={{ fontSize: 18.5, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  $6.00 drink minus $1.30 direct ingredients goes toward fixed bills.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: twoThirtyFiveIn > 0.2 ? C.brass : C.paperWarm,
                  color: twoThirtyFiveIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${twoThirtyFiveIn > 0.2 ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.42, twoThirtyFiveIn),
                  transform: `translateY(${interpolate(twoThirtyFiveIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: twoThirtyFiveIn > 0.2 ? "#FEF3C7" : C.brass,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  THE DAILY SURVIVAL LINE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, marginTop: 4 }}>
                  235 Cups = Break-Even Wall
                </div>
                <div
                  style={{
                    fontSize: 18.5,
                    fontWeight: 600,
                    marginTop: 4,
                    lineHeight: 1.32,
                    color: twoThirtyFiveIn > 0.2 ? "rgba(255,253,249,0.93)" : C.muted,
                  }}
                >
                  Cups #1–#235 only pay rent &amp; staff; profit begins on cup #236!
                </div>
              </div>

              <div
                style={{
                  backgroundColor:
                    threeFiftyIn > 0.2 ? C.forest : twoHundredIn > 0.2 ? C.oxblood : C.paperWarm,
                  color: threeFiftyIn > 0.2 || twoHundredIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${threeFiftyIn > 0.2 || twoHundredIn > 0.2 ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.38, Math.max(twoHundredIn, threeFiftyIn)),
                  transform: `translateY(${interpolate(Math.max(twoHundredIn, threeFiftyIn), [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: threeFiftyIn > 0.2 || twoHundredIn > 0.2 ? "#FEF3C7" : C.oxblood,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  RUTHLESS VOLUME GAME
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, marginTop: 4 }}>
                  200 Cups Bleed vs 350 Thrive
                </div>
                <div
                  style={{
                    fontSize: 18.5,
                    fontWeight: 600,
                    marginTop: 4,
                    lineHeight: 1.32,
                    color: threeFiftyIn > 0.2 || twoHundredIn > 0.2 ? "rgba(255,253,249,0.93)" : C.muted,
                  }}
                >
                  200 cups loses −$160/day; 350 in the same room nets +$540/day!
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: Break-Even Formula -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
            {meansIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 18,
                  padding: "18px 30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - meansIn * 2.2),
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    color: C.forest,
                    letterSpacing: "0.07em",
                    whiteSpace: "nowrap",
                  }}
                >
                  DAILY BREAK-EVEN MATH
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  $1,100 daily fixed overhead ÷ $4.70 gross profit/cup = 235 cups just to hit $0
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT THE BREAK-EVEN WALL MEANS"
                text="Coffee shops are a ruthless volume game — sell 200 cups and you bleed cash; sell 350 in the exact same room and you thrive."
                tone="forest"
                progress={meansIn}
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
// ACT 4: CofAct4MorningCliff ("act-4-morning-cliff")
// Editorial SVG 12-Hour Cafe Revenue & Bottleneck Curve + Right-Side 2-Card Throughput Comparison
// + Single pre-reserved bottom swap slot: THROUGHPUT decoder -> WhyItMatteredBar
// ============================================================================
export const CofAct4MorningCliff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFiftyFive = trig(wordTimings, "fifty-five to sixty", fps, 9.2, 0.25);
  const fSevenTen = trig(wordTimings, "seven and ten", fps, 14.2, 0.25);
  const fDeadZone = trig(wordTimings, "two to five", fps, 18.2, 0.25);
  const fThroughput = trig(wordTimings, "throughput", fps, 27.8, 0.25);
  const fNinety = trig(wordTimings, "ninety seconds", fps, 33.8, 0.25);
  const fLineDoubles = trig(wordTimings, "line doubles", fps, 37.8, 0.25);
  const fWhy = trig(wordTimings, "why does the morning cliff", fps, 45.2, 0.28);

  const curveDraw = easeInOut(frame, 4, 34);
  const rushIn = pop(frame, fFiftyFive, fps);
  const sevenTenIn = pop(frame, fSevenTen, fps);
  const deadZoneIn = pop(frame, fDeadZone, fps);
  const throughputIn = pop(frame, fThroughput, fps);
  const ninetyIn = pop(frame, fNinety, fps);
  const lineDoublesIn = pop(frame, fLineDoubles, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "In the Morning Rush, Speed Is Survival"
      : frame >= fNinety
      ? "90 Seconds Per Latte Doubles the Line — Commuters Walk"
      : frame >= fThroughput
      ? "Throughput Is King When Half Your Sales Hit in 3 Hours"
      : frame >= fDeadZone
      ? "2 PM–5 PM Dead Zone: Empty Room, Full Rent Burning"
      : "55%–60% of Daily Revenue Crashes Into 7 AM–10 AM";

  const subline =
    frame >= fWhy
      ? "Every extra second per cup turns away paying commuters while silent afternoon hours drain your margin"
      : frame >= fNinety
      ? "Slow bar bottlenecks at 8:15 AM push hurried commuters past the glass — evaporating highest-margin sales forever"
      : "Selling 350 cups sounds easy across 12 hours until you see how lopsided human caffeine demand really is";

  const yearPill =
    frame >= fNinety
      ? "90s = WALKOUTS"
      : frame >= fThroughput
      ? "THROUGHPUT IS KING"
      : frame >= fDeadZone
      ? "2–5 PM DEAD ZONE"
      : "55–60% IN 3 HRS";

  // SVG 12-Hour Revenue Curve Coordinates (viewBox 0 0 760 238)
  // X-Axis (6 AM -> 6 PM, 52px per hour):
  //   6AM=84, 7AM=136, 8AM=188, 9AM=240, 10AM=292, 11AM=344, 12PM=396,
  //   1PM=448, 2PM=500, 3PM=552, 4PM=604, 5PM=656, 6PM=708
  // Y-Axis ($0/hr -> y=196, $450/hr -> y=48):
  //   6AM:166, 7AM:84, 8AM:51, 9AM:74, 10AM:135, 11AM:148, 12PM:145,
  //   1PM:158, 2PM:176, 3PM:180, 4PM:179, 5PM:174, 6PM:182
  // Fixed Cost Burn (~$92/hr): y=166
  const curvePath =
    "M 84 166 C 106 160, 118 112, 136 84 C 154 58, 170 51, 188 51 C 208 51, 224 58, 240 74 C 258 92, 274 122, 292 135 C 310 146, 326 148, 344 148 C 362 148, 378 145, 396 145 C 414 145, 430 151, 448 158 C 466 165, 482 173, 500 176 C 518 179, 534 180, 552 180 C 570 180, 586 180, 604 179 C 622 178, 638 174, 656 174 C 674 174, 690 179, 708 182";
  const areaPath = `${curvePath} L 708 196 L 84 196 Z`;

  const clipWidth = interpolate(curveDraw, [0, 1], [0, 640], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rushHighlight = Math.max(rushIn, sevenTenIn);
  const bottleneckActive = Math.max(ninetyIn, lineDoublesIn);
  const hideIdleSlot = Math.max(throughputIn, whyIn);

  return (
    <WideMarginalStage
      chapter="04 · THE 3-HOUR MORNING CLIFF"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 22 }}>
        {/* Main Chart Card + Right-Side 2-Card Throughput Comparison */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            border: `3.5px solid ${C.ink}`,
            padding: "24px 34px",
            display: "flex",
            alignItems: "stretch",
            gap: 28,
          }}
        >
          {/* Left: Custom Editorial SVG 12-Hour Cafe Revenue & Bottleneck Curve */}
          <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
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
                  COPPERCUP 12-HOUR DEMAND CURVE · 6 AM – 6 PM HOURLY REVENUE VS. FIXED BURN
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                  The 3-Hour Morning Rush Cliff
                </div>
              </div>
              <div
                style={{
                  padding: "8px 18px",
                  borderRadius: 10,
                  backgroundColor:
                    bottleneckActive > 0.2 ? C.oxblood : deadZoneIn > 0.2 ? C.brass : C.forest,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                {bottleneckActive > 0.2
                  ? "8:15 AM BOTTLENECK!"
                  : deadZoneIn > 0.2
                  ? "2–5 PM RENT BURN"
                  : "55–60% IN 7–10 AM"}
              </div>
            </div>

            <svg width="1020" height="320" viewBox="0 0 760 238">
              <defs>
                <clipPath id="cof4-curve-clip">
                  <rect x="82" y="0" width={clipWidth.toFixed(1)} height="238" />
                </clipPath>
              </defs>

              {/* Horizontal Gridlines ($450, $300, $150) */}
              <line x1="84" y1="48" x2="736" y2="48" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
              <line x1="84" y1="97" x2="736" y2="97" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
              <line x1="84" y1="146" x2="736" y2="146" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />

              {/* Highlight Band 1: 7 AM – 10 AM Morning Rush (x=136..292) */}
              <rect
                x="136"
                y="22"
                width="156"
                height="174"
                fill={bottleneckActive > 0.2 ? "rgba(185, 28, 28, 0.13)" : "rgba(15, 61, 46, 0.13)"}
                opacity={Math.max(0.45, rushHighlight)}
              />
              <line x1="136" y1="22" x2="136" y2="196" stroke={bottleneckActive > 0.2 ? C.oxblood : C.forest} strokeWidth="1.8" strokeDasharray="5 4" />
              <line x1="292" y1="22" x2="292" y2="196" stroke={bottleneckActive > 0.2 ? C.oxblood : C.forest} strokeWidth="1.8" strokeDasharray="5 4" />

              {/* Highlight Band 2: 2 PM – 5 PM Dead Zone (x=500..656) */}
              <rect
                x="500"
                y="128"
                width="156"
                height="68"
                fill="rgba(217, 119, 6, 0.18)"
                opacity={Math.max(0.22, deadZoneIn)}
              />
              <line x1="500" y1="128" x2="500" y2="196" stroke={C.brass} strokeWidth="1.8" strokeDasharray="5 4" opacity={Math.max(0.3, deadZoneIn)} />
              <line x1="656" y1="128" x2="656" y2="196" stroke={C.brass} strokeWidth="1.8" strokeDasharray="5 4" opacity={Math.max(0.3, deadZoneIn)} />

              {/* Animated Curve Area & Stroke */}
              <g clipPath="url(#cof4-curve-clip)">
                <path d={areaPath} fill="rgba(15, 61, 46, 0.14)" />
                <path
                  d={curvePath}
                  fill="none"
                  stroke={bottleneckActive > 0.2 ? C.oxblood : C.forest}
                  strokeWidth="4.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Dashed Fixed Hourly Cost Burn Line (~$92/hr at y=166) */}
              <line x1="84" y1="166" x2="736" y2="166" stroke={C.oxblood} strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
              {/* Opaque pill on curve-free mid section */}
              <rect x="312" y="170" width="166" height="20" rx="5" fill={C.card} stroke={C.oxblood} strokeWidth="1.6" />
              <text x="395" y="183.5" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="900" fill={C.oxblood}>
                FIXED BURN (~$92/HR)
              </text>

              {/* Axes */}
              <line x1="84" y1="18" x2="84" y2="196" stroke={C.ink} strokeWidth="2.2" />
              <line x1="84" y1="196" x2="736" y2="196" stroke={C.ink} strokeWidth="2.2" />

              {/* Y-Axis Labels */}
              <text x="76" y="52" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.forest}>
                $450/hr
              </text>
              <text x="76" y="101" textAnchor="end" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill={C.muted}>
                $300/hr
              </text>
              <text x="76" y="150" textAnchor="end" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill={C.muted}>
                $150/hr
              </text>
              <text x="76" y="200" textAnchor="end" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.ink}>
                $0
              </text>

              {/* X-Axis Ticks & Labels */}
              {[
                { x: 84, label: "6 AM", color: C.muted, bold: false },
                { x: 136, label: "7 AM", color: bottleneckActive > 0.2 ? C.oxblood : C.forest, bold: true },
                { x: 292, label: "10 AM", color: bottleneckActive > 0.2 ? C.oxblood : C.forest, bold: true },
                { x: 396, label: "12 PM", color: C.muted, bold: false },
                { x: 500, label: "2 PM", color: C.brass, bold: true },
                { x: 656, label: "5 PM", color: C.brass, bold: true },
                { x: 708, label: "6 PM", color: C.muted, bold: false },
              ].map((tick) => (
                <g key={tick.label}>
                  <line x1={tick.x} y1="196" x2={tick.x} y2="202" stroke={C.ink} strokeWidth="2" />
                  <text
                    x={tick.x}
                    y="215"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="12"
                    fontWeight={tick.bold ? "900" : "800"}
                    fill={tick.color}
                  >
                    {tick.label}
                  </text>
                </g>
              ))}

              {/* Zone Captions */}
              <text
                x="214"
                y="232"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="11"
                fontWeight="900"
                fill={bottleneckActive > 0.2 ? C.oxblood : C.forest}
                letterSpacing="0.7"
              >
                7–10 AM MORNING RUSH
              </text>
              <text
                x="578"
                y="232"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="11"
                fontWeight="900"
                fill={C.brass}
                letterSpacing="0.7"
              >
                2–5 PM DEAD ZONE
              </text>

              {/* Callout 1: Morning Rush Peak (7 AM–10 AM, opaque plaque with generous horizontal padding) */}
              {curveDraw > 0.28 && (
                <g opacity={clamp01((curveDraw - 0.28) * 3.2)}>
                  <circle
                    cx="188"
                    cy="51"
                    r={bottleneckActive > 0.2 ? 9 : 7.5}
                    fill={bottleneckActive > 0.2 ? C.oxblood : C.forest}
                    stroke="#FFFDF9"
                    strokeWidth="2.4"
                  />
                  <line
                    x1="196"
                    y1="50"
                    x2="310"
                    y2="36"
                    stroke={bottleneckActive > 0.2 ? C.oxblood : C.forest}
                    strokeWidth="2.4"
                  />
                  <rect
                    x="310"
                    y="12"
                    width="304"
                    height="48"
                    rx="10"
                    fill={bottleneckActive > 0.2 ? C.oxblood : C.forest}
                    stroke={C.ink}
                    strokeWidth="2.2"
                  />
                  <text
                    x="462"
                    y="32"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="12.5"
                    fontWeight="900"
                    fill="#FFFDF9"
                  >
                    {bottleneckActive > 0.2
                      ? "8:15 AM BOTTLENECK · LINE DOUBLES!"
                      : "7 AM–10 AM MORNING RUSH"}
                  </text>
                  <text
                    x="462"
                    y="50"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="11.5"
                    fontWeight="800"
                    fill="#FEF3C7"
                  >
                    {bottleneckActive > 0.2
                      ? "COMMUTERS WALK PAST · SALES LOST!"
                      : "55%–60% OF ENTIRE DAILY SALES!"}
                  </text>
                </g>
              )}

              {/* Callout 2: Afternoon Dead Zone (triggered on "two to five", opaque plaque above trough) */}
              {deadZoneIn > 0.02 && (
                <g opacity={deadZoneIn}>
                  <line x1="578" y1="126" x2="578" y2="174" stroke={C.brass} strokeWidth="2.2" strokeDasharray="4 3" />
                  <circle cx="578" cy="180" r="7" fill={C.brass} stroke={C.ink} strokeWidth="2.2" />
                  <rect x="448" y="76" width="292" height="48" rx="10" fill={C.brass} stroke={C.ink} strokeWidth="2.2" />
                  <text x="594" y="96" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                    2 PM–5 PM DEAD ZONE
                  </text>
                  <text x="594" y="114" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill="#FEF3C7">
                    FULL RENT &amp; WAGES STILL BURNING!
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Right Sidebar: 2-Card Throughput Comparison */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
            {/* Card 1: 45 SEC / LATTE -> LINE MOVES (Forest) */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.forestSoft,
                border: `3px solid ${C.forest}`,
                borderRadius: 18,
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
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: C.forest,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  FAST BAR WORKFLOW · TARGET
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 6, lineHeight: 1.14 }}>
                  45 SEC / LATTE → LINE MOVES
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
                  Crisp espresso workflow clears the 8:15 AM rush and locks in high-margin commuter cups.
                </div>
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: "9px 14px",
                  borderRadius: 10,
                  backgroundColor: C.forest,
                  color: "#FFFDF9",
                  border: `2px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                CAPTURES PEAK RUSH PROFIT
              </div>
            </div>

            {/* Card 2: 90 SEC / LATTE -> COMMUTERS WALK PAST! (Danger, triggered on "ninety seconds") */}
            <div
              style={{
                flex: 1,
                backgroundColor: bottleneckActive > 0.2 ? C.oxblood : C.paperWarm,
                color: bottleneckActive > 0.2 ? "#FFFDF9" : C.ink,
                border: `3px solid ${bottleneckActive > 0.2 ? C.ink : C.border}`,
                borderRadius: 18,
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: Math.max(0.42, bottleneckActive),
                transform: `translateY(${interpolate(bottleneckActive, [0, 1], [12, 0]).toFixed(1)}px)`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14.5,
                    fontWeight: 900,
                    color: bottleneckActive > 0.2 ? "#FEF3C7" : C.oxblood,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  8:15 AM BOTTLENECK · DANGER
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, marginTop: 6, lineHeight: 1.14 }}>
                  90 SEC / LATTE → COMMUTERS WALK PAST!
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    marginTop: 8,
                    lineHeight: 1.35,
                    color: bottleneckActive > 0.2 ? "rgba(255,253,249,0.93)" : C.muted,
                  }}
                >
                  Queue length doubles, commuters glance through the window, and revenue evaporates forever.
                </div>
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: "9px 14px",
                  borderRadius: 10,
                  backgroundColor: bottleneckActive > 0.2 ? "rgba(20,20,20,0.28)" : C.card,
                  color: bottleneckActive > 0.2 ? "#FEF3C7" : C.oxblood,
                  border: `2px solid ${bottleneckActive > 0.2 ? "rgba(255,253,249,0.5)" : C.oxblood}`,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                LINE DOUBLES · HIGHEST-MARGIN SALES LOST
              </div>
            </div>
          </div>
        </div>

        {/* Single pre-reserved bottom swap slot: hint -> THROUGHPUT decoder -> WhyItMatteredBar */}
        <div style={{ position: "relative", width: "100%", minHeight: 120, display: "flex", alignItems: "center" }}>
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
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                  color: C.muted,
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                THE 12-HOUR REVENUE CLIFF
              </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 800, color: C.ink }}>
                55%–60% of sales jam into 7–10 AM while rent &amp; wages burn straight through 5 PM
              </span>
            </div>
          )}

          {whyIn < 0.7 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                opacity: clamp01(1 - whyIn * 2.2),
                zIndex: 1,
              }}
            >
              <PlainEnglishDecoder
                acronym="THROUGHPUT"
                meaning="How many drinks your espresso bar can push out per hour — the king operational metric when 60% of sales arrive in 180 minutes."
                tone="brass"
                progress={throughputIn}
                large
              />
            </div>
          )}

          <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THE MORNING CLIFF MATTERS"
              text="During the morning rush, speed is survival — every extra second per cup turns away paying commuters while empty afternoon hours eat your profit."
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
