import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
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
// ACT 5: OptAct5CallsVsPuts ("opt-5-calls-vs-puts")
// Phase A: Calls vs Puts side-by-side cheat sheet + Apex Solar summary strip
// Phase B: In-the-Money (ITM) vs Out-of-the-Money (OTM) + The Rule To Remember
// ============================================================================
export const OptAct5CallsVsPuts: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPut = trig(wordTimings, "put is the right", fps, 11.5, 0.25);
  const fSlang = trig(wordTimings, "trader slang", fps, 22.0, 0.28);
  const fItm = trig(wordTimings, "in-the-money simply", fps, 26.0, 0.25);
  const fOtm = trig(wordTimings, "out-of-the-money means", fps, 36.0, 0.25);
  const fRule = trig(wordTimings, "simplest rule", fps, 45.0, 0.28);

  const isPhaseB = frame >= fSlang;
  const putIn = pop(frame, fPut, fps);
  const slangIn = pop(frame, fSlang, fps, 138);
  const itmIn = pop(frame, fItm, fps);
  const otmIn = pop(frame, fOtm, fps);
  const ruleIn = pop(frame, fRule, fps);

  const headline = !isPhaseB
    ? "Calls vs Puts: The Side-by-Side Cheat Sheet"
    : frame >= fRule
    ? "Call Up, Put Down — Never Mix Them Up Again"
    : "In-the-Money vs Out-of-the-Money Explained";

  const subline = !isPhaseB
    ? "Two mirror-image contracts built on the exact same Apex Solar $100 strike"
    : frame >= fRule
    ? "Calls lock in your buying price for a rally · Puts lock in your selling price against a drop"
    : "Decoding the two pieces of trader slang for real cash value versus pure hope";

  const yearPill = !isPhaseB
    ? "CALLS VS PUTS"
    : frame >= fRule
    ? "THE GOLDEN RULE"
    : "ITM VS OTM";

  return (
    <WideMarginalStage
      chapter="05 · CALLS VS PUTS CHEAT SHEET"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 26 }}>
          <MetricCompareGrid
            minHeight={450}
            items={[
              {
                tag: "CALL OPTION",
                title: "RIGHT TO BUY",
                highlight: "PROFITS WHEN STOCK RISES",
                highlightStyle: "pill",
                body: "Analogy: Reservation lock · Breakeven = Strike + Premium ($105)",
                footerPill: "CALL UP · BET ON A RALLY",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "PUT OPTION",
                title: "RIGHT TO SELL",
                highlight: "PROFITS WHEN STOCK FALLS",
                highlightStyle: "pill",
                body: "Analogy: Car insurance · Breakeven = Strike − Premium ($95)",
                footerPill: "PUT DOWN · PROTECT AGAINST A DROP",
                tone: "danger",
                progress: Math.max(0.55, putIn),
              },
            ]}
          />

          {/* Bottom Apex Solar Contract Strip */}
          <div
            style={{
              width: "100%",
              backgroundColor: C.paperWarm,
              border: `3px solid ${C.ink}`,
              borderRadius: 18,
              padding: "20px 34px",
              boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span
                style={{
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: C.ink,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                APEX SOLAR EXAMPLE
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 23,
                  fontWeight: 900,
                  color: C.ink,
                  letterSpacing: "0.03em",
                }}
              >
                STRIKE $100 · TICKET $500
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  backgroundColor: C.forestSoft,
                  border: `2px solid ${C.forest}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.forest,
                  whiteSpace: "nowrap",
                }}
              >
                CALL BREAKEVEN $105
              </span>
              <span
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  backgroundColor: putIn > 0.15 ? C.oxbloodSoft : C.card,
                  border: `2px solid ${putIn > 0.15 ? C.oxblood : C.border}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: putIn > 0.15 ? C.oxblood : C.muted,
                  whiteSpace: "nowrap",
                }}
              >
                PUT BREAKEVEN $95
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 26, opacity: Math.max(0.25, slangIn) }}>
          <MetricCompareGrid
            minHeight={440}
            items={[
              {
                tag: "IN-THE-MONEY (ITM)",
                title: "HAS REAL CASH VALUE TODAY",
                highlight: "$10 INTRINSIC VALUE BUILT IN",
                highlightStyle: "pill",
                body: "$100 Call when Apex trades at $110 = $10 intrinsic value",
                footerPill: "EXERCISING TODAY PAYS REAL CASH",
                tone: "forest",
                progress: Math.max(0.55, itmIn),
              },
              {
                tag: "OUT-OF-THE-MONEY (OTM)",
                title: "PURE HOPE VALUE TODAY",
                highlight: "$0 INTRINSIC VALUE TODAY",
                highlightStyle: "pill",
                body: "$100 Call when Apex is $95 — expires at $0 unless stock climbs",
                footerPill: "EXERCISING TODAY WOULD LOSE MONEY",
                tone: "brass",
                progress: Math.max(0.45, otmIn),
              },
            ]}
          />

          {/* Pre-reserved bottom bar: ITM/OTM quick gauge fades seamlessly into WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 116, display: "flex", alignItems: "center" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: C.paperWarm,
                border: `3px solid ${C.ink}`,
                borderRadius: 18,
                padding: "20px 32px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.09)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                opacity: clamp01(1 - ruleIn * 2),
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: C.forest,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                PLAIN ENGLISH · ITM / OTM
              </span>
              <span style={{ flex: 1, fontSize: 23, fontWeight: 600, color: C.ink, lineHeight: 1.32 }}>
                In-the-Money already holds cash value right now; Out-of-the-Money is purely a bet that the stock crosses the strike in time.
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="THE RULE TO REMEMBER"
                text="Call up, Put down — Calls lock in your purchase price for a rally, while Puts lock in your selling price against a drop."
                tone="forest"
                progress={ruleIn}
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
// ACT 6: OptAct6Leverage ("opt-6-leverage")
// Head-to-head $500 Investment Race (Apex Solar @ $100/share):
//   Path 01: Buying Shares Directly ($500 = 5 shares)
//   Path 02: Buying One $100 Call ($500 controls 100 shares — 20x exposure)
// Bottom slot: LEVERAGE decoder swaps seamlessly into WhyItMatteredBar
// ============================================================================
export const OptAct6Leverage: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSurges = trig(wordTimings, "surges twenty percent", fps, 14.5, 0.25);
  const fPathTwo = trig(wordTimings, "path two", fps, 23.0, 0.25);
  const fThreeHundred = trig(wordTimings, "three hundred percent", fps, 33.5, 0.25);
  const fFlip = trig(wordTimings, "flip side", fps, 36.5, 0.26);
  const fZero = trig(wordTimings, "expires at zero", fps, 45.0, 0.25);
  const fWhy = trig(wordTimings, "double-edged sword", fps, 50.0, 0.28);

  const surgesIn = pop(frame, fSurges, fps);
  const pathTwoIn = pop(frame, fPathTwo, fps);
  const threeIn = pop(frame, fThreeHundred, fps, 165);
  const flipIn = pop(frame, fFlip, fps);
  const zeroIn = pop(frame, fZero, fps, 170);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "Leverage Multiplies Wins — And Wipes Out Misses"
      : frame >= fZero
      ? "Same −1% Dip: Shares Lose $5, Options Lose 100%"
      : frame >= fThreeHundred
      ? "Same +20% Rally: Shares +20% vs Call +300%"
      : "The $500 Race: Buying Shares vs Buying a Call";

  const subline =
    frame >= fFlip
      ? "Now flip the coin: what happens if Apex Solar dips just 1% to $99 at expiration?"
      : "Maya invests $500 in Apex Solar at $100/share — trace both paths side by side";

  const yearPill =
    frame >= fZero
      ? "−100% WIPEOUT"
      : frame >= fThreeHundred
      ? "+300% GAIN"
      : "$500 RACE · APEX $100";

  const rightCardBorder = frame >= fZero ? C.oxblood : frame >= fPathTwo ? C.brass : C.border;
  const liveTickerLabel =
    frame >= fFlip
      ? "APEX SOLAR: $99 (−1% DIP)"
      : frame >= fSurges
      ? "APEX SOLAR: $120 (+20% RALLY)"
      : "APEX SOLAR: $100 / SHARE";
  const liveTickerBg = frame >= fFlip ? C.oxblood : frame >= fSurges ? C.forest : C.ink;

  return (
    <WideMarginalStage
      chapter="06 · THE SUPERPOWER: LEVERAGE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 20 }}>
        {/* Compact race header strip */}
        <div
          style={{
            width: "100%",
            backgroundColor: C.card,
            border: `3px solid ${C.ink}`,
            borderRadius: 16,
            padding: "13px 30px",
            boxShadow: "7px 7px 0 rgba(20,20,20,0.09)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
              MAYA&apos;S CAPITAL: <span style={{ color: C.ink }}>$500</span>
            </span>
            <span style={{ color: C.border, fontWeight: 900 }}>|</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
              STARTING PRICE: <span style={{ color: C.ink }}>APEX SOLAR @ $100/SHARE</span>
            </span>
          </div>

          <div
            style={{
              padding: "8px 20px",
              borderRadius: 10,
              backgroundColor: liveTickerBg,
              color: "#FFFDF9",
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 900,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {liveTickerLabel}
          </div>
        </div>

        {/* Head-to-head 2-column race cards */}
        <div style={{ width: "100%", display: "flex", gap: 36, alignItems: "stretch" }}>
          {/* LEFT CARD: PATH 01 · BUYING SHARES DIRECTLY */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 1,
              border: `3.5px solid ${C.forest}`,
              padding: "28px 34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  PATH 01 · BUYING SHARES DIRECTLY
                </div>
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 9,
                    backgroundColor: C.forestSoft,
                    border: `2px solid ${C.forest}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: C.forest,
                    whiteSpace: "nowrap",
                  }}
                >
                  1× EXPOSURE
                </span>
              </div>

              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 900, color: C.ink, marginTop: 8, lineHeight: 1.1 }}>
                $500 = 5 SHARES
              </div>

              <div
                style={{
                  marginTop: 12,
                  padding: "10px 18px",
                  borderRadius: 11,
                  backgroundColor: C.forestSoft,
                  border: `2px solid ${C.forest}`,
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 900,
                  color: C.forest,
                }}
              >
                OWNS 5 SHARES OUTRIGHT · NO EXPIRATION DATE
              </div>
            </div>

            {/* Scenario A: +20% Rally */}
            <div
              style={{
                borderRadius: 16,
                padding: "18px 22px",
                backgroundColor: surgesIn > 0.1 ? C.forestSoft : C.paperWarm,
                border: `2.5px solid ${surgesIn > 0.1 ? C.forest : C.border}`,
                opacity: Math.max(0.45, surgesIn),
                transform: `translateY(${interpolate(surgesIn, [0, 1], [10, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: surgesIn > 0.1 ? C.forest : C.muted, letterSpacing: "0.07em" }}>
                SCENARIO A · STOCK RALLIES +20%
              </div>
              <div style={{ marginTop: 8, fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>
                +20% RALLY ($120) → $600{" "}
                <span style={{ color: C.forest }}>(+$100 · +20%)</span>
              </div>
              <div style={{ marginTop: 6, fontSize: 21, fontWeight: 600, color: C.muted }}>
                Respectable steady profit — 5 shares grow from $500 to $600.
              </div>
            </div>

            {/* Scenario B: -1% Dip */}
            <div
              style={{
                borderRadius: 16,
                padding: "18px 22px",
                backgroundColor: flipIn > 0.1 ? "rgba(185, 28, 28, 0.08)" : C.paperWarm,
                border: `2.5px solid ${flipIn > 0.1 ? C.muted : C.border}`,
                opacity: Math.max(0.35, flipIn),
                transform: `translateY(${interpolate(flipIn, [0, 1], [10, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: flipIn > 0.1 ? C.oxblood : C.muted, letterSpacing: "0.07em" }}>
                SCENARIO B · THE FLIP SIDE (−1% DIP)
              </div>
              <div style={{ marginTop: 8, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: C.ink, lineHeight: 1.28 }}>
                −1% DIP ($99) → $495{" "}
                <span style={{ color: C.muted }}>(−1% · STILL OWNS 5 SHARES)</span>
              </div>
              <div style={{ marginTop: 6, fontSize: 21, fontWeight: 600, color: C.muted }}>
                Down just $5 — can patiently hold shares for years to recover.
              </div>
            </div>
          </div>

          {/* RIGHT CARD: PATH 02 · BUYING ONE $100 CALL */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 1,
              border: `3.5px solid ${rightCardBorder}`,
              padding: "28px 34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
              opacity: Math.max(0.55, pathTwoIn),
              transform: `translateY(${interpolate(pathTwoIn, [0, 1], [12, 0]).toFixed(1)}px)`,
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 900,
                    color: frame >= fZero ? C.oxblood : C.brass,
                    letterSpacing: "0.06em",
                  }}
                >
                  PATH 02 · BUYING ONE $100 CALL
                </div>
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 9,
                    backgroundColor: pathTwoIn > 0.15 ? C.brass : C.brassSoft,
                    color: pathTwoIn > 0.15 ? "#FFFDF9" : C.brass,
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  20× LEVERAGE
                </span>
              </div>

              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 900, color: C.ink, marginTop: 8, lineHeight: 1.1 }}>
                $500 CONTROLS 100 SHARES
              </div>

              <div
                style={{
                  marginTop: 12,
                  padding: "10px 18px",
                  borderRadius: 11,
                  backgroundColor: pathTwoIn > 0.15 ? C.brass : C.brassSoft,
                  color: pathTwoIn > 0.15 ? "#FFFDF9" : C.brass,
                  border: `2.5px solid ${pathTwoIn > 0.15 ? C.ink : C.brass}`,
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 900,
                  transform: `scale(${interpolate(pathTwoIn, [0, 1], [0.97, 1]).toFixed(3)})`,
                }}
              >
                20× MORE SHARES CONTROLLED ($10,000 EXPOSURE)
              </div>
            </div>

            {/* Scenario A: +20% Rally -> +$1,500 (+300%!) */}
            <div
              style={{
                borderRadius: 16,
                padding: "18px 22px",
                backgroundColor: threeIn > 0.1 ? C.forest : C.paperWarm,
                color: threeIn > 0.1 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${threeIn > 0.1 ? C.ink : C.border}`,
                boxShadow: threeIn > 0.1 ? "6px 6px 0 rgba(20,20,20,0.16)" : "none",
                opacity: Math.max(0.42, threeIn),
                transform: `scale(${interpolate(threeIn, [0, 1], [0.96, 1]).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: threeIn > 0.1 ? "rgba(255,253,249,0.88)" : C.muted,
                  letterSpacing: "0.07em",
                }}
              >
                SCENARIO A · IDENTICAL +20% RALLY ($120)
              </div>
              <div style={{ marginTop: 8, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, color: threeIn > 0.1 ? "#FFFDF9" : C.ink }}>
                  +$1,500 PROFIT (+300%!)
                </span>
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: 8,
                    backgroundColor: threeIn > 0.1 ? "rgba(20,20,20,0.28)" : C.forestSoft,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                    color: threeIn > 0.1 ? "#FFFDF9" : C.forest,
                    whiteSpace: "nowrap",
                  }}
                >
                  VALUE: $2,000
                </span>
              </div>
              <div style={{ marginTop: 6, fontSize: 21, fontWeight: 600, color: threeIn > 0.1 ? "rgba(255,253,249,0.9)" : C.muted }}>
                $2,000 payout minus $500 ticket — 15× bigger percentage return.
              </div>
            </div>

            {/* Scenario B: -1% Dip -> $0 (-100% TOTAL WIPEOUT!) */}
            <div
              style={{
                borderRadius: 16,
                padding: "18px 22px",
                backgroundColor: zeroIn > 0.1 ? C.oxblood : C.paperWarm,
                color: zeroIn > 0.1 ? "#FFFDF9" : C.ink,
                border: `3px solid ${zeroIn > 0.1 ? C.ink : C.border}`,
                boxShadow: zeroIn > 0.1 ? "6px 6px 0 rgba(20,20,20,0.20)" : "none",
                opacity: Math.max(0.35, zeroIn),
                transform: `scale(${interpolate(zeroIn, [0, 1], [0.95, 1]).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: zeroIn > 0.1 ? "rgba(255,253,249,0.9)" : C.muted,
                  letterSpacing: "0.07em",
                }}
              >
                SCENARIO B · THE FLIP SIDE (−1% DIP AT EXPIRATION)
              </div>
              <div style={{ marginTop: 8, fontFamily: FONT_MONO, fontSize: 23, fontWeight: 900, color: zeroIn > 0.1 ? "#FFFDF9" : C.ink, lineHeight: 1.25 }}>
                −1% DIP ($99) → $0 (−100% TOTAL WIPEOUT!)
              </div>
              <div style={{ marginTop: 6, fontSize: 21, fontWeight: 600, color: zeroIn > 0.1 ? "rgba(255,253,249,0.92)" : C.muted }}>
                Contract expires worthless — entire $500 investment vanishes.
              </div>
            </div>
          </div>
        </div>

        {/* Pre-reserved bottom slot: LEVERAGE decoder swaps cleanly into WhyItMatteredBar */}
        <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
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
              acronym="LEVERAGE"
              meaning="Controlling $10,000 worth of stock (100 shares) with just $500 upfront — magnifying both gains AND losses."
              tone="brass"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY LEVERAGE IS DOUBLE-EDGED"
              text="Options multiply your wins when you nail direction and timing — yet unlike owning shares, even a tiny 1% dip can wipe out 100%."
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
// ACT 7: OptAct7TimeDecay ("opt-7-time-decay")
// Phase A: Custom Editorial SVG Melting Time-Decay (Theta) Curve + Ice Cube panel + THETA decoder
// Phase B: High IV (Hurricane Umbrella) vs IV Crush + WhyItMatteredBar
// ============================================================================
interface Pt {
  x: number;
  y: number;
}

function cubicPoint(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

// Smooth 3-segment concave Theta curve passing strictly through:
// 30 DAYS ($500) -> (68, 34), 15 DAYS ($340) -> (356, 88.4),
// 7 DAYS ($210) -> (509.6, 132.6), DAY 0 ($0) -> (644, 204)
function evalThetaCurve(uRaw: number): Pt {
  const u = clamp01(uRaw);
  const seg1End = 0.5; // 30d -> 15d
  const seg2End = 23 / 30; // 15d -> 7d

  if (u <= seg1End) {
    const t = u / seg1End;
    return cubicPoint(
      { x: 68, y: 34 },
      { x: 170, y: 48 },
      { x: 268, y: 66 },
      { x: 356, y: 88.4 },
      t
    );
  }
  if (u <= seg2End) {
    const t = (u - seg1End) / (seg2End - seg1End);
    return cubicPoint(
      { x: 356, y: 88.4 },
      { x: 418, y: 104 },
      { x: 468, y: 117 },
      { x: 509.6, y: 132.6 },
      t
    );
  }
  const t = (u - seg2End) / (1 - seg2End);
  return cubicPoint(
    { x: 509.6, y: 132.6 },
    { x: 566, y: 154 },
    { x: 624, y: 168 },
    { x: 644, y: 204 },
    t
  );
}

const FULL_THETA_PATH =
  "M 68 34 C 170 48, 268 66, 356 88.4 C 418 104, 468 117, 509.6 132.6 C 566 154, 624 168, 644 204";

export const OptAct7TimeDecay: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTheta = trig(wordTimings, "theta", fps, 8.5, 0.25);
  const fMelts = trig(wordTimings, "final week", fps, 20.5, 0.25);
  const fSecond = trig(wordTimings, "second is implied", fps, 29.0, 0.28);
  const fCrush = trig(wordTimings, "iv crush", fps, 43.0, 0.25);
  const fWhy = trig(wordTimings, "why does this matter", fps, 47.0, 0.28);

  const isPhaseB = frame >= fSecond;
  const thetaIn = pop(frame, fTheta, fps);
  const secondIn = pop(frame, fSecond, fps, 138);
  const crushIn = pop(frame, fCrush, fps);
  const whyIn = pop(frame, fWhy, fps);

  // Strictly monotonic trigger frames for safe interpolation
  const tTheta = Math.max(12, fTheta);
  const tMelts = Math.max(tTheta + 18, fMelts);
  const cliffProgress =
    frame >= fMelts
      ? interpolate(frame, [fMelts, fMelts + 36], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        })
      : 0;

  // Progress along curve u in [0, 1]: drifts to 7 DAYS (0.7667) by fMelts, then plunges on final week
  const preCliffU = interpolate(frame, [0, tTheta, tMelts], [0.16, 0.44, 23 / 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curveU = clamp01(preCliffU + cliffProgress * (1 - 23 / 30));

  // Sample active curve stroke & shaded fill area cleanly
  const sampleCount = 48;
  const sampledPts: Pt[] = [];
  for (let i = 0; i <= sampleCount; i++) {
    sampledPts.push(evalThetaCurve((curveU * i) / sampleCount));
  }
  const activeStrokeD = sampledPts
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
  const livePt = sampledPts[sampledPts.length - 1];
  const activeAreaD = `${activeStrokeD} L ${livePt.x.toFixed(1)} 204 L 68 204 Z`;

  // Derive live days left and option time value directly from livePt
  const daysLeft = Math.max(0, Math.round((1 - curveU) * 30));
  const liveValue = Math.max(0, Math.round(((204 - livePt.y) / 170) * 500));
  const inFinalWeek = curveU >= 23 / 30 - 0.01;
  const iceFraction = clamp01(liveValue / 500);
  const iceSize = interpolate(iceFraction, [0, 1], [18, 108]);
  const puddleRx = interpolate(iceFraction, [0, 1], [86, 30]);

  const headline = !isPhaseB
    ? frame >= fMelts
      ? "Final Week: Time Value Plunges Toward Zero"
      : "Silent Enemy #1: Theta (The Melting Ice Cube)"
    : frame >= fWhy
    ? "Buying Options Means Racing Time and Hype"
    : frame >= fCrush
    ? "IV Crush: When Option Prices Deflate Overnight"
    : "Silent Enemy #2: Implied Volatility (IV)";

  const subline = !isPhaseB
    ? "Every single morning an option loses time value — accelerating violently in its final week"
    : "Before big earnings news, options inflate like hurricane umbrellas — then deflate instantly";

  const yearPill = !isPhaseB
    ? frame >= fMelts
      ? "FINAL WEEK CLIFF"
      : "ENEMY #1 · THETA"
    : frame >= fCrush
    ? "IV CRUSH TRAP"
    : "ENEMY #2 · IMPLIED VOLATILITY";

  return (
    <WideMarginalStage
      chapter="07 · THE SILENT ENEMIES: TIME & IV"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Wide Custom Editorial Theta Decay Card */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${inFinalWeek ? C.oxblood : C.ink}`,
              padding: "24px 32px",
              display: "flex",
              alignItems: "stretch",
              gap: 28,
            }}
          >
            {/* Left: width=1120 Fixed Editorial SVG Time-Decay Curve (viewBox="0 0 760 245") */}
            <div style={{ width: 1120, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    APEX SOLAR $100 CALL · TIME VALUE VS DAYS TO EXPIRATION
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2, lineHeight: 1.1 }}>
                    Option Time Value Melts Non-Linearly Into Expiration
                  </div>
                </div>

                <div
                  style={{
                    padding: "9px 18px",
                    borderRadius: 11,
                    backgroundColor: inFinalWeek ? C.oxblood : C.brass,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {inFinalWeek ? "CLIFF ZONE · ACCELERATING!" : `DAY ${daysLeft} LEFT · $${liveValue}`}
                </div>
              </div>

              <svg
                width={1120}
                height={361}
                viewBox="0 0 760 245"
                style={{ width: 1120, height: 361, display: "block", overflow: "hidden" }}
              >
                {/* Plot background */}
                <rect x="68" y="20" width="576" height="184" rx="8" fill={C.paper} stroke={C.border} strokeWidth="1.5" />

                {/* Final-week cliff shaded danger zone (7 DAYS -> DAY 0) */}
                <rect
                  x="509.6"
                  y="20"
                  width="134.4"
                  height="184"
                  fill={inFinalWeek ? "rgba(185, 28, 28, 0.17)" : "rgba(185, 28, 28, 0.08)"}
                />
                <line x1="509.6" y1="20" x2="509.6" y2="204" stroke={C.oxblood} strokeWidth="2" strokeDasharray="6 5" />
                <text
                  x="577"
                  y="36"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="11"
                  fontWeight="900"
                  fill={C.oxblood}
                >
                  FINAL WEEK CLIFF
                </text>

                {/* Horizontal Y-axis reference gridlines */}
                <line x1="68" y1="34" x2="644" y2="34" stroke="rgba(20,20,20,0.10)" strokeWidth="1.2" strokeDasharray="5 5" />
                <line x1="68" y1="119" x2="644" y2="119" stroke="rgba(20,20,20,0.10)" strokeWidth="1.2" strokeDasharray="5 5" />
                <line x1="68" y1="204" x2="644" y2="204" stroke={C.ink} strokeWidth="2.4" />
                <line x1="68" y1="20" x2="68" y2="204" stroke={C.ink} strokeWidth="2.4" />

                {/* Y-axis dollar labels */}
                <text x="58" y="39" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>
                  $500
                </text>
                <text x="58" y="124" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="800" fill={C.muted}>
                  $250
                </text>
                <text x="58" y="209" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>
                  $0
                </text>

                {/* Pre-reserved dashed guide path */}
                <path
                  d={FULL_THETA_PATH}
                  fill="none"
                  stroke="rgba(20,20,20,0.22)"
                  strokeWidth="3"
                  strokeDasharray="7 6"
                />

                {/* Active filled area under melting curve */}
                <path
                  d={activeAreaD}
                  fill={inFinalWeek ? "rgba(185, 28, 28, 0.14)" : "rgba(217, 119, 6, 0.16)"}
                />

                {/* Active melting curve stroke */}
                <path
                  d={activeStrokeD}
                  fill="none"
                  stroke={inFinalWeek ? C.oxblood : C.brass}
                  strokeWidth="4.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Milestone 1: 30 DAYS ($500) */}
                <circle cx="68" cy="34" r="6" fill={C.forest} stroke={C.ink} strokeWidth="2.2" />
                <rect x="82" y="10" width="136" height="24" rx="6" fill={C.forest} stroke={C.ink} strokeWidth="1.8" />
                <text x="150" y="26" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#FFFDF9">
                  30 DAYS ($500)
                </text>

                {/* Milestone 2: 15 DAYS ($340) */}
                <circle
                  cx="356"
                  cy="88.4"
                  r="6"
                  fill={curveU >= 0.5 ? C.brass : C.paperWarm}
                  stroke={C.ink}
                  strokeWidth="2.2"
                />
                <rect
                  x="286"
                  y="48"
                  width="140"
                  height="24"
                  rx="6"
                  fill={curveU >= 0.5 ? C.brass : C.card}
                  stroke={C.ink}
                  strokeWidth="1.8"
                />
                <text
                  x="356"
                  y="64"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="11.5"
                  fontWeight="900"
                  fill={curveU >= 0.5 ? "#FFFDF9" : C.ink}
                >
                  15 DAYS ($340)
                </text>

                {/* Milestone 3: 7 DAYS ($210) */}
                <circle
                  cx="509.6"
                  cy="132.6"
                  r="6"
                  fill={inFinalWeek ? C.oxblood : C.paperWarm}
                  stroke={C.ink}
                  strokeWidth="2.2"
                />
                <rect
                  x="442"
                  y="94"
                  width="134"
                  height="24"
                  rx="6"
                  fill={inFinalWeek ? C.oxblood : C.card}
                  stroke={C.ink}
                  strokeWidth="1.8"
                />
                <text
                  x="509"
                  y="110"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="11.5"
                  fontWeight="900"
                  fill={inFinalWeek ? "#FFFDF9" : C.ink}
                >
                  7 DAYS ($210)
                </text>

                {/* Milestone 4: DAY 0 ($0) */}
                <circle
                  cx="644"
                  cy="204"
                  r="6.5"
                  fill={curveU >= 0.98 ? C.oxblood : C.card}
                  stroke={C.ink}
                  strokeWidth="2.2"
                />
                <rect
                  x="654"
                  y="186"
                  width="98"
                  height="26"
                  rx="6"
                  fill={curveU >= 0.98 ? C.oxblood : C.paperWarm}
                  stroke={C.ink}
                  strokeWidth="1.8"
                />
                <text
                  x="703"
                  y="203"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="11.5"
                  fontWeight="900"
                  fill={curveU >= 0.98 ? "#FFFDF9" : C.oxblood}
                >
                  DAY 0 ($0)
                </text>

                {/* Animated live tracker dot */}
                <circle
                  cx={livePt.x}
                  cy={livePt.y}
                  r="12"
                  fill={inFinalWeek ? "rgba(185, 28, 28, 0.24)" : "rgba(217, 119, 6, 0.26)"}
                />
                <circle
                  cx={livePt.x}
                  cy={livePt.y}
                  r="7"
                  fill={inFinalWeek ? C.oxblood : C.brass}
                  stroke={C.ink}
                  strokeWidth="2.4"
                />

                {/* X-axis tick labels */}
                <text x="68" y="229" textAnchor="start" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.ink}>
                  30 DAYS
                </text>
                <text x="356" y="229" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                  15 DAYS
                </text>
                <text x="510" y="229" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.oxblood}>
                  7 DAYS
                </text>
                <text x="644" y="229" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.oxblood}>
                  DAY 0
                </text>
              </svg>
            </div>

            {/* Right: Melting Ice Cube Visual Panel */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.paperWarm,
                border: `3px solid ${inFinalWeek ? C.oxblood : C.ink}`,
                borderRadius: 20,
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ width: "100%", textAlign: "center" }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: inFinalWeek ? C.oxblood : C.brass, letterSpacing: "0.08em" }}>
                  THE MELTING ICE CUBE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  {daysLeft === 0 ? "Expired: $0 Left" : `${daysLeft} Days Remaining`}
                </div>
              </div>

              {/* Clean crisp ink-drawn melting ice cube SVG (zero blur/filters) */}
              <svg width="240" height="170" viewBox="0 0 240 170" style={{ display: "block" }}>
                {/* Melt water puddle */}
                <ellipse
                  cx="120"
                  cy="146"
                  rx={puddleRx.toFixed(1)}
                  ry="14"
                  fill="rgba(56, 189, 248, 0.28)"
                  stroke={C.slate}
                  strokeWidth="2.2"
                />
                {/* Shrinking ice cube */}
                {iceSize > 20 && (
                  <g>
                    <rect
                      x={(120 - iceSize / 2).toFixed(1)}
                      y={(142 - iceSize).toFixed(1)}
                      width={iceSize.toFixed(1)}
                      height={iceSize.toFixed(1)}
                      rx="12"
                      fill="#E0F2FE"
                      stroke={C.ink}
                      strokeWidth="3.2"
                    />
                    {/* Crisp specular highlight bevel inside cube */}
                    <line
                      x1={(120 - iceSize / 2 + 12).toFixed(1)}
                      y1={(142 - iceSize + 14).toFixed(1)}
                      x2={(120 - iceSize / 2 + 12).toFixed(1)}
                      y2={(142 - iceSize * 0.45).toFixed(1)}
                      stroke="#FFFFFF"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </g>
                )}
                {/* Value readout pill on cube */}
                <rect x="66" y="10" width="108" height="28" rx="8" fill={inFinalWeek ? C.oxblood : C.forest} stroke={C.ink} strokeWidth="2.2" />
                <text x="120" y="29" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill="#FFFDF9">
                  VALUE: ${liveValue}
                </text>
              </svg>

              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.ink }}>
                  <span>30D → 7D:</span>
                  <span style={{ color: C.brass }}>−$290 (−58%)</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.ink }}>
                  <span>FINAL 7 DAYS:</span>
                  <span style={{ color: C.oxblood }}>−$210 → $0!</span>
                </div>
                <div
                  style={{
                    marginTop: 4,
                    padding: "10px 14px",
                    borderRadius: 11,
                    backgroundColor: inFinalWeek ? C.oxblood : C.ink,
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    textAlign: "center",
                    letterSpacing: "0.04em",
                  }}
                >
                  {inFinalWeek ? "FINAL WEEK MELTS FASTEST" : "TIME WORKS AGAINST BUYERS"}
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom slot for THETA PlainEnglishDecoder */}
          <div style={{ position: "relative", width: "100%", minHeight: 116, display: "flex", alignItems: "center" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: C.paperWarm,
                border: `3px solid ${C.border}`,
                borderRadius: 18,
                padding: "20px 32px",
                display: "flex",
                alignItems: "center",
                gap: 22,
                opacity: clamp01(1 - thetaIn * 2),
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: C.ink,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                SILENT ENEMY #1
              </span>
              <span style={{ fontSize: 23, fontWeight: 600, color: C.muted }}>
                Even when a stock sits completely still, an option contract quietly loses value every single day.
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <PlainEnglishDecoder
                acronym="THETA (TIME DECAY)"
                meaning="Like a melting ice cube: an option loses time value every single morning, accelerating violently in its final week."
                tone="brass"
                progress={thetaIn}
                large
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 26, opacity: Math.max(0.25, secondIn) }}>
          <MetricCompareGrid
            minHeight={440}
            items={[
              {
                tag: "BEFORE EARNINGS · HIGH IV",
                title: "HURRICANE UMBRELLA PRICING",
                highlight: "OPTION PRICES INFLATED",
                highlightStyle: "pill",
                body: "Everyone expects fireworks, so Implied Volatility (IV) drives premiums sky-high.",
                footerPill: "EXPENSIVE TICKET PRICE",
                tone: "brass",
                progress: Math.max(0.68, secondIn),
              },
              {
                tag: "AFTER EARNINGS · IV CRUSH",
                title: "UNCERTAINTY VANISHES",
                highlight: "PRICES DEFLATE INSTANTLY",
                highlightStyle: "pill",
                body: "Even if the stock moves your way, vanishing hype can crush your option's value overnight.",
                footerPill: "THE CLASSIC IV CRUSH TRAP",
                tone: "danger",
                progress: Math.max(0.45, crushIn),
              },
            ]}
          />

          {/* Pre-reserved bottom slot: IV decoder swaps smoothly into WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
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
                acronym="IMPLIED VOLATILITY (IV)"
                meaning="The market's forecast of how wildly a stock will swing — high hype inflates premiums before big announcements."
                tone="brass"
                progress={1}
                large
              />
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY BUYERS LOSE EVEN WHEN RIGHT"
                text="When you buy an option, you aren't just picking a good stock — you're racing a melting clock while paying inflated hype prices."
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
// ACT 8: OptAct8Sellers ("opt-8-sellers")
// Phase A: Option Buyer (Maya) vs Option Seller (Writer) + Writer decoder
// Phase B: Naked (Uncovered) Call −$20,000 Warning vs Covered Call + Asymmetry Bar
// ============================================================================
export const OptAct8Sellers: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCollects = trig(wordTimings, "collects that five hundred", fps, 10.0, 0.25);
  const fShock = trig(wordTimings, "rare shock", fps, 25.0, 0.28);
  const fTwenty = trig(wordTimings, "losing twenty thousand", fps, 41.0, 0.25);
  const fCovered = trig(wordTimings, "covered calls", fps, 47.5, 0.25);
  const fAsym = trig(wordTimings, "what does that asymmetry", fps, 53.0, 0.28);

  const isPhaseB = frame >= fShock;
  const collectsIn = pop(frame, fCollects, fps);
  const shockIn = pop(frame, fShock, fps, 138);
  const twentyIn = pop(frame, fTwenty, fps, 165);
  const coveredIn = pop(frame, fCovered, fps);
  const asymIn = pop(frame, fAsym, fps);

  const headline = !isPhaseB
    ? "Every Option Has a Buyer — And an Option Seller"
    : frame >= fAsym
    ? "Easy Pennies — Until One Freak Move Wipes You Out"
    : frame >= fCovered
    ? "Naked Call Wipeout vs Safe Covered Call"
    : frame >= fTwenty
    ? "$500 Max Reward — For a −$20,000 Loss"
    : "Easy Rent — Until a Rare Market Shock Hits";

  const subline = !isPhaseB
    ? "When Maya pays $500 upfront, someone on the other side collects that cash like an insurer"
    : "What happens to a $100 Call seller when Apex Solar unexpectedly triples to $300";

  const yearPill = !isPhaseB
    ? "BUYERS VS SELLERS"
    : frame >= fCovered
    ? "NAKED VS COVERED CALL"
    : "RARE SHOCK · TAIL RISK";

  return (
    <WideMarginalStage
      chapter="08 · BUYERS VS SELLERS"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 26 }}>
          <MetricCompareGrid
            minHeight={450}
            items={[
              {
                tag: "OPTION BUYER (MAYA)",
                title: "PAYS $500 PREMIUM",
                highlight: "RIGHT · CAPPED LOSS ($500)",
                highlightStyle: "pill",
                body: "Clock works against you, but worst-case loss is locked upfront while upside stays wide open.",
                footerPill: "BUYS INSURANCE / UPSIDE TICKET",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "OPTION SELLER (WRITER)",
                title: "COLLECTS $500 CASH UPFRONT",
                highlight: "OBLIGATION · CAPPED PROFIT",
                highlightStyle: "pill",
                body: "Acts like an insurance company — keeps the full $500 if the option expires worthless, with Theta on their side.",
                footerPill: "COLLECTS PREMIUM · CARRIES OBLIGATION",
                tone: "brass",
                progress: Math.max(0.48, collectsIn),
              },
            ]}
          />

          <PlainEnglishDecoder
            acronym="OPTION SELLER (WRITER)"
            meaning="Collects Maya's $500 ticket upfront — if Apex stays quiet and the contract expires worthless, the seller pockets all $500."
            tone="brass"
            progress={Math.max(0.55, collectsIn)}
            large
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 26, opacity: Math.max(0.25, shockIn) }}>
          <MetricCompareGrid
            minHeight={440}
            items={[
              {
                tag: "NAKED (UNCOVERED) CALL",
                title: "APEX TRIPLES: $100 → $300",
                highlight: "−$20,000 LOSS ON $500 TRADE",
                highlightStyle: "pill",
                body: "Forced to deliver $30,000 of stock for $10,000 — theoretically unlimited downside!",
                footerPill: "MAX GAIN: $500 · MAX LOSS: UNLIMITED",
                tone: "danger",
                progress: Math.max(0.55, twentyIn),
              },
              {
                tag: "COVERED CALL (SAFE STARTER)",
                title: "ALREADY OWNS 100 SHARES",
                highlight: "CAPPED RISK · STEADY INCOME",
                highlightStyle: "pill",
                body: "If stock surges, you simply hand over shares you already own at a profit plus keep the $500.",
                footerPill: "OWNED SHARES COVER THE OBLIGATION",
                tone: "forest",
                progress: Math.max(0.42, coveredIn),
              },
            ]}
          />

          {/* Pre-reserved bottom slot: naked-call math bar swaps cleanly into WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: C.paperWarm,
                border: `3px solid ${frame >= fTwenty ? C.oxblood : C.ink}`,
                borderRadius: 18,
                padding: "20px 32px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.09)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                opacity: clamp01(1 - asymIn * 2),
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                NAKED CALL MATH
              </span>
              <span style={{ flex: 1, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
                BUY 100 SHARES @ $300 ($30,000) − DELIVER @ $100 ($10,000) ={" "}
                <span style={{ color: C.oxblood }}>−$20,000 LOSS</span>
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT THAT ASYMMETRY MEANS"
                text="Selling options feels like collecting easy rent every month — until one freak market shock wipes out years of small wins if you aren't covered."
                tone="danger"
                progress={asymIn}
                large
              />
            </div>
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};
