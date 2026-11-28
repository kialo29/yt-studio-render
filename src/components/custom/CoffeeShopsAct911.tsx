import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  MarginalSceneProps,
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

// ============================================================================
// ACT 9: CofAct9StarbucksBank ("act-9-starbucks-bank")
// Top corporate banner strip (35M active U.S. Rewards members · ~60% of sales)
// + Wide Prepaid Float & Breakage Cash Engine Card joined via animated FlowArrow
// + Single pre-reserved bottom swap slot (minHeight: 122):
//   PlainEnglishDecoder (BREAKAGE & FLOAT, brass) -> WhyItMatteredBar (forest)
// ============================================================================
export const CofAct9StarbucksBank: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFloatAmt = trig(wordTimings, "one point seven", fps, 11.0, 0.25);
  const fRewards = trig(wordTimings, "thirty-five million", fps, 16.8, 0.25);
  const fZeroPct = trig(wordTimings, "zero percent", fps, 24.0, 0.25);
  const fFreeFloat = trig(wordTimings, "interest-free float", fps, 27.5, 0.25);
  const fBreakage = trig(wordTimings, "breakage", fps, 34.5, 0.25);
  const fTwoTwentyTwo = trig(wordTimings, "two hundred and twenty-two million", fps, 42.5, 0.25);
  const fWhy = trig(wordTimings, "what does this hidden", fps, 48.5, 0.28);

  const floatAmtIn = pop(frame, fFloatAmt, fps);
  const rewardsIn = pop(frame, fRewards, fps, 152);
  const zeroPctIn = pop(frame, fZeroPct, fps, 160);
  const freeFloatIn = pop(frame, fFreeFloat, fps, 150);
  const breakageIn = pop(frame, fBreakage, fps, 155);
  const twoTwentyTwoIn = pop(frame, fTwoTwentyTwo, fps, 160);
  const whyIn = pop(frame, fWhy, fps);

  const bannerActive = rewardsIn > 0.1;
  const zeroActive = zeroPctIn > 0.15;
  const breakageActive = breakageIn > 0.12;
  const windfallActive = twoTwentyTwoIn > 0.15;

  const headline =
    frame >= fWhy
      ? "Scale Chains Run on Billions in Free Capital"
      : frame >= fTwoTwentyTwo
      ? "Annual Breakage: ~$222M in Near-Pure Profit"
      : frame >= fBreakage
      ? "Lost Cards & App Leftovers Become Pure Profit"
      : frame >= fZeroPct
      ? "A Giant Prepaid Engine Paying 0% Interest"
      : frame >= fFloatAmt
      ? "$1.8B Loaded in Unspent Gift Cards & App Stars"
      : "The Wildest Corporate Finance Secret in Coffee";

  const subline =
    frame >= fBreakage
      ? "Unspent gift cards in drawers and leftover app balances drop straight to the bottom line"
      : "Per SEC filings, Starbucks holds billions in customer cash before pouring a single latte";

  const yearPill =
    frame >= fTwoTwentyTwo
      ? "~$222M / YR BREAKAGE"
      : frame >= fZeroPct
      ? "0% INTEREST FLOAT"
      : frame >= fRewards
      ? "35M REWARDS MEMBERS"
      : frame >= fFloatAmt
      ? "$1.7B–$1.8B FLOAT"
      : "SEC FILINGS";

  const rightAccent = windfallActive ? C.forest : breakageActive ? C.oxblood : C.brass;
  const rightSoft = windfallActive ? C.forestSoft : breakageActive ? C.oxbloodSoft : C.brassSoft;

  return (
    <WideMarginalStage
      chapter={'09 · THE STARBUCKS "BANK"'}
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 18 }}>
        {/* Top Corporate Banner Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            backgroundColor: bannerActive ? C.forest : C.paperWarm,
            color: bannerActive ? "#FFFDF9" : C.ink,
            border: `3px solid ${C.ink}`,
            padding: "14px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            transform: `translateY(${interpolate(rewardsIn, [0, 1], [5, 0]).toFixed(1)}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 10,
                backgroundColor: bannerActive ? "rgba(20,20,20,0.30)" : C.ink,
                border: bannerActive ? "1.5px solid rgba(255,253,249,0.42)" : "none",
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: "0.07em",
                whiteSpace: "nowrap",
              }}
            >
              PREPAID ENGINE
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 900,
                color: bannerActive ? "#FFFDF9" : C.ink,
                letterSpacing: "0.03em",
                whiteSpace: "nowrap",
              }}
            >
              STARBUCKS SEC FILINGS · 35M ACTIVE U.S. REWARDS MEMBERS · ~60% OF STORE SALES
            </span>
          </div>

          <span
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: bannerActive ? C.brass : C.card,
              color: bannerActive ? "#FFFDF9" : C.muted,
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {bannerActive ? "~60% APP-DRIVEN" : "LOYALTY SCALE"}
          </span>
        </div>

        {/* Wide Prepaid Float & Breakage Cash Engine Card (Left Card -> FlowArrow -> Right Card) */}
        <div style={{ width: "100%", display: "flex", alignItems: "stretch", gap: 18 }}>
          {/* LEFT CARD: PREPAID APP & GIFT CARD FLOAT (forest) */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 1,
              minHeight: 432,
              border: `3.5px solid ${C.forest}`,
              padding: "24px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              opacity: Math.max(0.72, floatAmtIn),
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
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
                  PREPAID APP &amp; GIFT CARD FLOAT
                </div>
                <span
                  style={{
                    padding: "7px 16px",
                    borderRadius: 10,
                    backgroundColor: C.forestSoft,
                    border: `2px solid ${C.forest}`,
                    color: C.forest,
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                  }}
                >
                  STORED VALUE
                </span>
              </div>

              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 56,
                  fontWeight: 900,
                  color: C.ink,
                  marginTop: 10,
                  lineHeight: 1.05,
                }}
              >
                $1.7B – $1.8B
              </div>
              <div style={{ fontSize: 21, fontWeight: 600, color: C.muted, marginTop: 8, lineHeight: 1.35 }}>
                Loaded in unspent gift cards &amp; loyalty Stars — customer cash sitting in Starbucks&apos; vault.
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <div
                style={{
                  borderRadius: 14,
                  padding: "13px 18px",
                  backgroundColor: zeroActive ? C.forest : C.paperWarm,
                  color: zeroActive ? "#FFFDF9" : C.ink,
                  border: `2.5px solid ${zeroActive ? C.ink : C.forest}`,
                  boxShadow: zeroActive ? "5px 5px 0 rgba(20,20,20,0.14)" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                  transform: `scale(${interpolate(zeroPctIn, [0, 1], [0.98, 1]).toFixed(3)})`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 900,
                      color: zeroActive ? "#FFFDF9" : C.ink,
                      letterSpacing: "0.04em",
                    }}
                  >
                    UNLIKE A TRADITIONAL BANK
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: zeroActive ? "rgba(255,253,249,0.92)" : C.muted,
                      marginTop: 2,
                    }}
                  >
                    Customers earn no yield on prepaid balances
                  </div>
                </div>
                <span
                  style={{
                    padding: "9px 18px",
                    borderRadius: 10,
                    backgroundColor: zeroActive ? "rgba(20,20,20,0.28)" : C.card,
                    border: `2px solid ${zeroActive ? "rgba(255,253,249,0.48)" : C.forest}`,
                    color: zeroActive ? "#FFFDF9" : C.forest,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  0% INTEREST PAID
                </span>
              </div>

              <div
                style={{
                  borderRadius: 14,
                  padding: "13px 18px",
                  backgroundColor: freeFloatIn > 0.15 ? C.forestSoft : C.paper,
                  border: `2.5px solid ${freeFloatIn > 0.15 ? C.forest : C.border}`,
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
                    INTEREST-FREE WORKING CAPITAL
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: C.muted, marginTop: 2 }}>
                    Funds stores &amp; inventory before pouring a single latte
                  </div>
                </div>
                <span
                  style={{
                    padding: "9px 18px",
                    borderRadius: 10,
                    backgroundColor: freeFloatIn > 0.15 ? C.forest : C.card,
                    border: `2px solid ${freeFloatIn > 0.15 ? C.ink : C.forest}`,
                    color: freeFloatIn > 0.15 ? "#FFFDF9" : C.forest,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  FREE FLOAT
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "12px 20px",
                borderRadius: 12,
                backgroundColor: zeroActive ? C.forest : C.forestSoft,
                color: zeroActive ? "#FFFDF9" : C.forest,
                border: `2.5px solid ${zeroActive ? C.ink : C.forest}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                textAlign: "center",
                letterSpacing: "0.04em",
              }}
            >
              0% INTEREST · CASH COLLECTED BEFORE POURING 1 LATTE
            </div>
          </div>

          {/* CENTER ANIMATED FLOW ARROW CONNECTOR */}
          <div
            style={{
              width: 214,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <FlowArrow
              label="NEVER REDEEMED"
              sublabel="Lost & leftover coins"
              tone={breakageActive ? "danger" : "brass"}
              progress={Math.max(0.42, breakageIn)}
              width={214}
              large
            />
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 10,
                backgroundColor: breakageActive ? C.oxbloodSoft : C.brassSoft,
                border: `2px solid ${breakageActive ? C.oxblood : C.brass}`,
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 900,
                color: breakageActive ? C.oxblood : C.brass,
                textAlign: "center",
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                opacity: Math.max(0.48, breakageIn),
              }}
            >
              FLOAT → PURE PROFIT
            </div>
          </div>

          {/* RIGHT CARD: ANNUAL BREAKAGE WINDFALL (brass -> danger/forest highlight) */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 1,
              minHeight: 432,
              border: `3.5px solid ${rightAccent}`,
              padding: "24px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              opacity: Math.max(0.45, breakageIn),
              transform: `translateY(${interpolate(breakageIn, [0, 1], [14, 0]).toFixed(1)}px)`,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: rightAccent,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  ANNUAL BREAKAGE WINDFALL
                </div>
                <span
                  style={{
                    padding: "7px 16px",
                    borderRadius: 10,
                    backgroundColor: rightSoft,
                    border: `2px solid ${rightAccent}`,
                    color: rightAccent,
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                  }}
                >
                  EVERY YEAR
                </span>
              </div>

              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 56,
                  fontWeight: 900,
                  color: windfallActive ? C.forest : breakageActive ? C.oxblood : C.ink,
                  marginTop: 10,
                  lineHeight: 1.05,
                }}
              >
                ~$222M / YEAR
              </div>
              <div style={{ fontSize: 21, fontWeight: 600, color: C.muted, marginTop: 8, lineHeight: 1.35 }}>
                Booked straight into revenue when prepaid cards &amp; tiny app balances go unspent forever.
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <div
                style={{
                  borderRadius: 14,
                  padding: "13px 18px",
                  backgroundColor: breakageActive ? C.oxbloodSoft : C.paperWarm,
                  border: `2.5px solid ${breakageActive ? C.oxblood : C.border}`,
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
                    FORGOTTEN GIFT CARDS
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: C.muted, marginTop: 2 }}>
                    Cards lost in desk drawers &amp; never redeemed
                  </div>
                </div>
                <span
                  style={{
                    padding: "9px 18px",
                    borderRadius: 10,
                    backgroundColor: breakageActive ? C.oxblood : C.card,
                    border: `2px solid ${breakageActive ? C.ink : C.brass}`,
                    color: breakageActive ? "#FFFDF9" : C.brass,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  LOST IN DRAWERS
                </span>
              </div>

              <div
                style={{
                  borderRadius: 14,
                  padding: "13px 18px",
                  backgroundColor: windfallActive ? C.forestSoft : C.paper,
                  border: `2.5px solid ${windfallActive ? C.forest : C.border}`,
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
                    LEFTOVER APP BALANCES
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: C.muted, marginTop: 2 }}>
                    Stranded pennies with zero beans or barista labor
                  </div>
                </div>
                <span
                  style={{
                    padding: "9px 18px",
                    borderRadius: 10,
                    backgroundColor: windfallActive ? C.forest : C.card,
                    border: `2px solid ${windfallActive ? C.ink : C.brass}`,
                    color: windfallActive ? "#FFFDF9" : C.brass,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  ZERO INPUT COST
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "12px 20px",
                borderRadius: 12,
                backgroundColor: windfallActive ? C.forest : breakageActive ? C.oxblood : C.brassSoft,
                color: windfallActive || breakageActive ? "#FFFDF9" : C.brass,
                border: `2.5px solid ${windfallActive || breakageActive ? C.ink : C.brass}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                textAlign: "center",
                letterSpacing: "0.04em",
              }}
            >
              NEAR-100% PURE PROFIT FOR SHAREHOLDERS
            </div>
          </div>
        </div>

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight: 122) */}
        <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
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
              acronym="BREAKAGE & FLOAT"
              meaning="Float is prepaid customer cash Starbucks uses at 0% interest before pouring drinks; breakage is unredeemed cards and tiny leftover app balances booked straight as profit."
              tone="brass"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHAT THIS HIDDEN ENGINE MEANS"
              text="Scale chains beat local cafes not just on bulk bean discounts — they operate on billions in interest-free prepaid customer capital."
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
// ACT 10: CofAct10DriveThruBoxes ("act-10-drive-thru-boxes")
// Top live comparison strip: 7 BREW 510 SQ FT · $5,000+ / SQ FT · RENT <3%
// + Full-width ThreePinGrid comparing the 3 Cafe Blueprints
// + Single pre-reserved bottom swap slot (minHeight: 122):
//   PlainEnglishDecoder (SALES PER SQUARE FOOT, forest) -> WhyItMatteredBar (forest)
// ============================================================================
export const CofAct10DriveThruBoxes: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fIndie = trig(wordTimings, "independent sit-down", fps, 7.5, 0.25);
  const fSbux = trig(wordTimings, "full starbucks", fps, 14.5, 0.25);
  const fSevenBrew = trig(wordTimings, "seven brew", fps, 22.0, 0.25);
  const fBox510 = trig(wordTimings, "five-hundred-and-ten-square-foot", fps, 25.0, 0.25);
  const fFiveK = trig(wordTimings, "five thousand", fps, 38.0, 0.25);
  const fUnder3 = trig(wordTimings, "under three percent", fps, 43.0, 0.25);
  const fWhy = trig(wordTimings, "what does this revolution", fps, 46.5, 0.28);

  const indieIn = pop(frame, fIndie, fps);
  const sbuxIn = pop(frame, fSbux, fps);
  const sevenBrewIn = pop(frame, fSevenBrew, fps, 155);
  const box510In = pop(frame, fBox510, fps, 155);
  const fiveKIn = pop(frame, fFiveK, fps, 160);
  const under3In = pop(frame, fUnder3, fps, 155);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "No Dining Room Turns a Cafe Into a Drink Factory"
      : frame >= fFiveK
      ? "$5,000+ / Sq Ft — Double a Standalone Chick-fil-A"
      : frame >= fBox510
      ? "The 510-Sq-Ft Box: $2.0M–$2.6M+ Per Stand"
      : frame >= fSevenBrew
      ? "Dutch Bros & 7 Brew: Zero Seats, Double Lanes"
      : "How Drive-Thru Boxes Rewrote Cafe Real Estate";

  const subline =
    frame >= fBox510
      ? "Zero indoor tables, zero laptop campers, tablet runners, and double car lanes slash rent below 3% of sales"
      : "Comparing three physical coffee shop footprints side by side on annual sales and real-estate efficiency";

  const yearPill =
    frame >= fUnder3
      ? "RENT <3% OF SALES"
      : frame >= fFiveK
      ? "$5,000+ / SQ FT"
      : frame >= fBox510
      ? "510 SQ FT BOX"
      : frame >= fSevenBrew
      ? "DRIVE-THRU DISRUPTOR"
      : "3 CAFE BLUEPRINTS";

  return (
    <WideMarginalStage
      chapter="10 · THE 510-SQ-FT REVOLUTION"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 18 }}>
        {/* Top Live Comparison Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            border: `3px solid ${frame >= fFiveK ? C.oxblood : frame >= fBox510 ? C.forest : C.ink}`,
            padding: "14px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: box510In > 0.15 ? C.forest : C.muted,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                opacity: Math.max(0.55, box510In),
              }}
            >
              7 BREW: 510 SQ FT MODULAR BOX
            </span>
            <span style={{ color: C.border, fontWeight: 900 }}>·</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: fiveKIn > 0.15 ? C.oxblood : C.muted,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                opacity: Math.max(0.5, fiveKIn),
              }}
            >
              $5,000+ SALES / SQ FT
            </span>
            <span style={{ color: C.border, fontWeight: 900 }}>·</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: under3In > 0.15 ? C.forest : C.muted,
                letterSpacing: "0.04em",
                whiteSpace: "nowrap",
                opacity: Math.max(0.5, under3In),
              }}
            >
              RENT UNDER 3% OF SALES
            </span>
          </div>

          <span
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor:
                frame >= fUnder3
                  ? C.forest
                  : frame >= fFiveK
                  ? C.oxblood
                  : frame >= fBox510
                  ? C.brass
                  : C.ink,
              color: "#FFFDF9",
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {frame >= fUnder3
              ? "RENT <3% OF SALES"
              : frame >= fFiveK
              ? "2× CHICK-FIL-A $/SQ FT"
              : frame >= fBox510
              ? "ZERO INDOOR SEATS"
              : "BLUEPRINT COMPARISON"}
          </span>
        </div>

        {/* Full-Width ThreePinGrid Comparing the 3 Cafe Blueprints */}
        <ThreePinGrid
          cards={[
            {
              tag: "TRADITIONAL INDIE CAFE",
              title: "1,800 Sq Ft Sit-Down",
              desc: "Full dining room, Wi-Fi tables, and laptop campers — high rent ratio spreads modest volume thin across prime street footage.",
              stat: "$500K–$800K / YR",
              tone: "brass",
              progress: Math.max(0.32, indieIn),
            },
            {
              tag: "CLASSIC CHAIN FORMAT",
              title: "Starbucks Store",
              desc: "~1,800 sq ft full-format store blending indoor lobby seating, mobile pickup shelves, and a high-volume drive-thru mix.",
              stat: "$1.8M–$1.9M / YR",
              tone: "forest",
              progress: Math.max(0.30, sbuxIn),
            },
            {
              tag: "DRIVE-THRU FACTORY",
              title: "Dutch Bros & 7 Brew",
              desc: "510 sq ft box, double car lanes, tablet runners & custom energy drinks — over $5,000/sq ft, 2× Chick-fil-A $/sq ft!",
              stat: "$2.0M–$2.6M+ / YR",
              tone: frame >= fFiveK ? "danger" : "forest",
              progress: Math.max(0.28, sevenBrewIn),
            },
          ]}
        />

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight: 122) */}
        <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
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
              acronym="SALES PER SQUARE FOOT"
              meaning="Annual store revenue divided by leased floor space — cutting indoor seats lets 7 Brew clear $5,000+/sq ft and keep rent under 3% of sales."
              tone="forest"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHAT THIS REVOLUTION MEANS"
              text="Stripping out dining rooms, Wi-Fi tables, and laptop campers turns a slow neighborhood cafe into a high-speed beverage factory."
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
// ACT 11: CofAct11IndieSurvival ("act-11-indie-survival")
// Top banner strip: STOP FIGHTING CHAINS ON SPEED · PULL FOUR HIGH-MARGIN INDIE LEVERS
// + Crisp 2x2 Full-Width Indie Survival Grid (4 equal-height cards across 1680px)
// + Single pre-reserved bottom swap slot (minHeight: 118) revealing WhyItMatteredBar
// ============================================================================
export const CofAct11IndieSurvival: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLevers = trig(wordTimings, "four smart levers", fps, 11.5, 0.25);
  const fVert = trig(wordTimings, "vertical integration", fps, 13.5, 0.25);
  const fWholesale = trig(wordTimings, "wholesale", fps, 22.0, 0.25);
  const fSpace = trig(wordTimings, "space stacking", fps, 29.5, 0.25);
  const fLocal = trig(wordTimings, "local belonging", fps, 39.5, 0.25);
  const fWhy = trig(wordTimings, "what does this playbook", fps, 44.5, 0.28);

  const leversIn = pop(frame, fLevers, fps);
  const vertIn = pop(frame, fVert, fps, 152);
  const wholesaleIn = pop(frame, fWholesale, fps, 152);
  const spaceIn = pop(frame, fSpace, fps, 158);
  const localIn = pop(frame, fLocal, fps, 152);
  const whyIn = pop(frame, fWhy, fps);

  const activeCount =
    (frame >= fVert ? 1 : 0) +
    (frame >= fWholesale ? 1 : 0) +
    (frame >= fSpace ? 1 : 0) +
    (frame >= fLocal ? 1 : 0);

  const headline =
    frame >= fWhy
      ? "Win by Roasting, Stacking & Working Past Noon"
      : frame >= fLocal
      ? "Lever 4: Genuine Craft a Drive-Thru Can't Copy"
      : frame >= fSpace
      ? "Lever 3: Space Stacking Makes One Lease Work 2×"
      : frame >= fWholesale
      ? "Lever 2: Lock In Wholesale & Home Subscriptions"
      : frame >= fVert
      ? "Lever 1: Roast & Sell Retail Bags at 60% Margin"
      : "How Independent Coffee Shops Actually Thrive";

  const subline =
    frame >= fWhy
      ? "An indie shop loses racing chains on convenience — it thrives on retail beans, recurring accounts & full-day rent"
      : "Against $1.8B app floats and 510-sq-ft boxes, winning indies pull four high-margin economic levers";

  const yearPill =
    frame >= fWhy
      ? "4-LEVER PLAYBOOK"
      : frame >= fLocal
      ? "LEVER 4 · LOCAL MOAT"
      : frame >= fSpace
      ? "LEVER 3 · 2 SHIFTS / DAY"
      : frame >= fWholesale
      ? "LEVER 2 · RECURRING"
      : frame >= fVert
      ? "LEVER 1 · 60% MARGIN"
      : "INDIE SURVIVAL";

  const levers = [
    {
      num: "01",
      eyebrow: "VERTICAL INTEGRATION",
      title: "Roast & Sell Retail Bags",
      pill: "60% MARGIN · ZERO BARISTA PREP TIME",
      body: "Roast house beans and sell whole-bean bags off the shelf — capturing 60% retail margins without tying up the espresso bar.",
      accent: C.forest,
      soft: C.forestSoft,
      active: frame >= fVert,
      progress: vertIn,
    },
    {
      num: "02",
      eyebrow: "RECURRING CASH FLOW",
      title: "Wholesale & Subscriptions",
      pill: "PREDICTABLE MONTHLY REVENUE",
      body: "Supply local offices, bakeries, restaurants, and home coffee deliveries for steady recurring cash beyond walk-in foot traffic.",
      accent: C.brass,
      soft: C.brassSoft,
      active: frame >= fWholesale,
      progress: wholesaleIn,
    },
    {
      num: "03",
      eyebrow: "SPACE STACKING",
      title: "Make Rent Work 2 Shifts",
      pill: "MORNING ESPRESSO → EVENING WINE BAR",
      body: "Flip that costly morning espresso room into an afternoon bakery and evening wine or cocktail bar so one lease earns past noon!",
      accent: frame >= fWhy ? C.forest : C.oxblood,
      soft: frame >= fWhy ? C.forestSoft : C.oxbloodSoft,
      active: frame >= fSpace,
      progress: spaceIn,
    },
    {
      num: "04",
      eyebrow: "TRUE LOCAL MOAT",
      title: "Craft & Community",
      pill: "PARKING-LOT WINDOWS CAN'T COPY",
      body: "Deliver genuine roast craft, human warmth, and local belonging that an automated drive-thru car lane can never replicate.",
      accent: C.forest,
      soft: C.forestSoft,
      active: frame >= fLocal,
      progress: localIn,
    },
  ];

  const allLit = activeCount === 4;

  return (
    <WideMarginalStage
      chapter="11 · HOW INDIE CAFES WIN"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 16 }}>
        {/* Top Banner Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            backgroundColor: allLit ? C.forest : C.paperWarm,
            color: allLit ? "#FFFDF9" : C.ink,
            border: `3px solid ${C.ink}`,
            padding: "13px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            transform: `translateY(${interpolate(leversIn, [0, 1], [4, 0]).toFixed(1)}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 10,
                backgroundColor: allLit ? "rgba(20,20,20,0.30)" : C.ink,
                border: allLit ? "1.5px solid rgba(255,253,249,0.42)" : "none",
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: "0.07em",
                whiteSpace: "nowrap",
              }}
            >
              INDIE PLAYBOOK
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 900,
                color: allLit ? "#FFFDF9" : C.ink,
                letterSpacing: "0.03em",
                whiteSpace: "nowrap",
              }}
            >
              STOP FIGHTING CHAINS ON SPEED · PULL FOUR HIGH-MARGIN INDIE LEVERS
            </span>
          </div>

          <span
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: allLit ? C.brass : activeCount > 0 ? C.forest : C.card,
              color: activeCount > 0 ? "#FFFDF9" : C.muted,
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 16,
              fontWeight: 900,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {activeCount === 0 ? "4 SMART LEVERS" : `${activeCount} / 4 LEVERS LIT`}
          </span>
        </div>

        {/* Crisp 2x2 Full-Width Indie Survival Grid (4 bold equal-height cards) */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          {levers.map((lever) => {
            const p = clamp01(lever.progress);
            const lit = lever.active && p > 0.08;
            return (
              <div
                key={lever.num}
                style={{
                  ...SHADOW_CARD,
                  minHeight: 214,
                  borderRadius: 22,
                  border: `3.5px solid ${lit ? lever.accent : C.border}`,
                  boxShadow: lit ? "9px 9px 0 rgba(20,20,20,0.11)" : "none",
                  padding: "22px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 10,
                  opacity: Math.max(0.32, p),
                  transform: `translateY(${interpolate(p, [0, 1], [14, 0]).toFixed(1)}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        backgroundColor: lit ? lever.accent : C.paperWarm,
                        color: lit ? "#FFFDF9" : C.muted,
                        border: `2px solid ${lit ? C.ink : C.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      {lever.num}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        color: lit ? lever.accent : C.muted,
                        letterSpacing: "0.06em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {lever.eyebrow}
                    </span>
                  </div>

                  <span
                    style={{
                      padding: "7px 16px",
                      borderRadius: 10,
                      backgroundColor: lit ? lever.accent : lever.soft,
                      color: lit ? "#FFFDF9" : lever.accent,
                      border: `2px solid ${lit ? C.ink : lever.accent}`,
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      letterSpacing: "0.03em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {lever.pill}
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 36,
                      fontWeight: 900,
                      color: C.ink,
                      lineHeight: 1.1,
                    }}
                  >
                    {lever.title}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 21,
                      fontWeight: 600,
                      color: C.muted,
                      lineHeight: 1.36,
                    }}
                  >
                    {lever.body}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight: 118) revealing WhyItMatteredBar */}
        <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: C.paperWarm,
              border: `3px solid ${frame >= fSpace ? C.forest : C.ink}`,
              borderRadius: 18,
              padding: "20px 30px",
              boxShadow: "7px 7px 0 rgba(20,20,20,0.09)",
              display: "flex",
              alignItems: "center",
              gap: 22,
              opacity: clamp01(1 - whyIn * 2),
              pointerEvents: "none",
            }}
          >
            <span
              style={{
                padding: "9px 18px",
                borderRadius: 10,
                backgroundColor: frame >= fSpace ? C.oxblood : C.forest,
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {frame >= fSpace ? "PLAIN ENGLISH · SPACE STACKING" : "THE INDIE ADVANTAGE"}
            </span>
            <span style={{ flex: 1, fontSize: 23, fontWeight: 600, color: C.ink, lineHeight: 1.32 }}>
              {frame >= fSpace
                ? "Running morning espresso, afternoon pastry, and evening wine or cocktail service under one lease so rent works two shifts a day."
                : "Independent cafes beat billion-dollar chains by stacking high-margin retail beans, recurring wholesale, full-day space, and human craft."}
            </span>
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHAT THIS PLAYBOOK MEANS"
              text="An indie cafe loses when it fights chains on convenience — it wins by roasting beans, stacking revenue streams, and making its rent work past noon."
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
