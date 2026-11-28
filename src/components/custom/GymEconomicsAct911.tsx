import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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

// ============================================================================
// ACT 9: GymAct9CancellationMaze ("gym-9-cancellation-maze")
// Phase A (0s -> fRegulators): SIGNING UP vs CANCELLING (Sludge) + SLUDGE decoder
// Phase B (fRegulators -> end): Click-to-Cancel Legal Battle Timeline + WhyItMatteredBar
// ============================================================================
export const GymAct9CancellationMaze: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSludge = trig(wordTimings, "sludge", fps, 8.2, 0.25);
  const fThreeMonths = trig(wordTimings, "three extra months", fps, 19.5, 0.25);
  const fRegulators = trig(wordTimings, "regulators tried", fps, 25.8, 0.28);
  const fCourt = trig(wordTimings, "july twenty twenty-five", fps, 35.5, 0.25);
  const fStateLaws = trig(wordTimings, "thirty state laws", fps, 43.2, 0.25);
  const fWhy = trig(wordTimings, "why do gyms fight", fps, 47.5, 0.28);

  const isPhaseB = frame >= fRegulators;
  const sludgeIn = pop(frame, fSludge, fps, 155);
  const threeMonthsIn = pop(frame, fThreeMonths, fps, 150);
  const regIn = pop(frame, fRegulators, fps, 138);
  const courtIn = pop(frame, fCourt, fps, 155);
  const stateIn = pop(frame, fStateLaws, fps, 148);
  const whyIn = pop(frame, fWhy, fps);

  const headline = !isPhaseB
    ? frame >= fSludge
      ? "Join in 60 Seconds — Cancelled by Deliberate Sludge"
      : "Why Signing Up Takes Seconds, Yet Quitting Feels Impossible"
    : frame >= fWhy
    ? "A 1% Drop in Churn Is Worth Tens of Millions"
    : frame >= fStateLaws
    ? "Federal Rule Struck Down — Leaving a 30-State Patchwork"
    : frame >= fCourt
    ? "July 2025: Federal Court Strikes Down Click-to-Cancel"
    : "Regulators Tried to Mandate One-Click Cancellation";

  const subline = !isPhaseB
    ? "Adding 15 minutes of awkward friction exploits procrastination into months of extra profit"
    : "Tracing the high-stakes legal war over federal auto-renewal cancellation rights";

  const yearPill = !isPhaseB
    ? frame >= fSludge
      ? "DELIBERATE SLUDGE"
      : "60 SEC VS CERTIFIED MAIL"
    : frame >= fStateLaws
    ? "30-STATE PATCHWORK"
    : frame >= fCourt
    ? "JULY 2025 · VACATED"
    : "2024 FTC RULE";

  const legalStages = [
    {
      tag: "2024 · FTC RULE PASSED",
      title: "CLICK-TO-CANCEL",
      body: "Federal Trade Commission mandated simple online exits as easy as signing up.",
      pill: "SIMPLE ONLINE EXITS REQUIRED",
      accent: C.forest,
      soft: C.forestSoft,
      solid: frame < fCourt,
      progress: Math.max(0.76, regIn),
    },
    {
      tag: "JULY 2025 · COURT STRIKES IT DOWN",
      title: "FEDERAL APPEALS COURT",
      body: "Industry groups sued — judges vacated the federal rule on procedural grounds.",
      pill: "VACATED ON PROCEDURAL GROUNDS",
      accent: C.oxblood,
      soft: C.oxbloodSoft,
      solid: frame >= fCourt && frame < fStateLaws,
      progress: Math.max(0.36, courtIn),
    },
    {
      tag: "TODAY · 30-STATE PATCHWORK",
      title: "STATE AUTO-RENEWAL LAWS",
      body: "Cancellation rights now depend on your state — strict online rules in some, paper hoops in others.",
      pill: "RULES VARY WILDLY BY STATE",
      accent: C.brass,
      soft: C.brassSoft,
      solid: frame >= fStateLaws,
      progress: Math.max(0.34, stateIn),
    },
  ];

  return (
    <WideMarginalStage
      chapter="09 · THE CANCELLATION MAZE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          <MetricCompareGrid
            minHeight={420}
            items={[
              {
                tag: "SIGNING UP · ZERO BARRIERS",
                title: "60 SECONDS ON YOUR PHONE",
                highlight: "1 TAP · ZERO FRICTION",
                highlightStyle: "pill",
                body: "Sleek mobile checkout and instant auto-billing turn a spark of motivation into a contract immediately.",
                footerPill: "INSTANT ENROLLMENT · AUTO-DRAFT ON",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "CANCELLING · DELIBERATE SLUDGE",
                title: "FRONT DESK OR CERTIFIED MAIL",
                highlight: "15 MIN HASSLE → 3 EXTRA MONTHS BILLED!",
                highlightStyle: "pill",
                body: "Awkward hoops exploit procrastination: wanting to quit in April turns into paying through July.",
                footerPill:
                  threeMonthsIn > 0.15
                    ? "APRIL → JULY DELAY · HUNDREDS OF MILLIONS"
                    : "ENGINEERED FRICTION · NOT BAD SOFTWARE",
                tone: "danger",
                progress: Math.max(0.48, sludgeIn),
              },
            ]}
          />

          {/* Pre-reserved bottom slot: intro strip swaps cleanly into SLUDGE decoder */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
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
                opacity: clamp01(1 - sludgeIn * 2),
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
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                ASYMMETRIC DESIGN
              </span>
              <span style={{ fontSize: 23, fontWeight: 600, color: C.muted, lineHeight: 1.32 }}>
                Every modern gym knows how to build one-tap web forms — making exits hard isn&apos;t broken software.
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <PlainEnglishDecoder
                acronym="SLUDGE"
                meaning="Deliberate administrative friction designed to slow you down from cancelling — turning procrastination into pure profit."
                tone="danger"
                progress={sludgeIn}
                large
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 24, opacity: Math.max(0.25, regIn) }}>
          {/* The Click-to-Cancel Legal Battle Timeline Card */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${frame >= fCourt && frame < fStateLaws ? C.oxblood : C.ink}`,
              padding: "28px 34px",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                  FEDERAL VS STATE BATTLE · AUTO-RENEWAL CANCELLATION RIGHTS
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: C.ink, marginTop: 4, lineHeight: 1.1 }}>
                  The Click-to-Cancel Legal Battle Timeline
                </div>
              </div>

              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 12,
                  backgroundColor:
                    frame >= fStateLaws ? C.brass : frame >= fCourt ? C.oxblood : C.forest,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.05em",
                  whiteSpace: "nowrap",
                }}
              >
                {frame >= fStateLaws
                  ? "CURRENT: 30-STATE PATCHWORK"
                  : frame >= fCourt
                  ? "JULY 2025: RULE VACATED"
                  : "2024: FTC RULE PASSED"}
              </div>
            </div>

            {/* 3-Stage Animated FlowArrow Timeline */}
            <div style={{ display: "flex", alignItems: "stretch", gap: 16 }}>
              {legalStages.map((stage, idx) => (
                <React.Fragment key={stage.tag}>
                  <div
                    style={{
                      flex: 1,
                      minHeight: 328,
                      borderRadius: 20,
                      padding: "24px 26px",
                      backgroundColor: stage.solid ? stage.accent : C.paperWarm,
                      border: `3px solid ${stage.solid ? C.ink : stage.accent}`,
                      boxShadow: stage.solid ? "8px 8px 0 rgba(20,20,20,0.16)" : "5px 5px 0 rgba(20,20,20,0.08)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      opacity: stage.progress,
                      transform: `translateY(${interpolate(stage.progress, [0, 1], [14, 0]).toFixed(1)}px)`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 16,
                          fontWeight: 900,
                          letterSpacing: "0.06em",
                          color: stage.solid ? "rgba(255,253,249,0.9)" : stage.accent,
                        }}
                      >
                        {stage.tag}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontSize: 32,
                          fontWeight: 900,
                          marginTop: 8,
                          lineHeight: 1.12,
                          color: stage.solid ? "#FFFDF9" : C.ink,
                        }}
                      >
                        {stage.title}
                      </div>
                      <div
                        style={{
                          marginTop: 12,
                          fontSize: 21,
                          fontWeight: 600,
                          lineHeight: 1.38,
                          color: stage.solid ? "rgba(255,253,249,0.93)" : C.muted,
                        }}
                      >
                        {stage.body}
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 16,
                        padding: "11px 14px",
                        borderRadius: 11,
                        backgroundColor: stage.solid ? "rgba(20,20,20,0.28)" : stage.soft,
                        border: `2px solid ${stage.solid ? "rgba(255,253,249,0.48)" : stage.accent}`,
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        color: stage.solid ? "#FFFDF9" : stage.accent,
                        textAlign: "center",
                        letterSpacing: "0.03em",
                      }}
                    >
                      {stage.pill}
                    </div>
                  </div>

                  {idx === 0 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow
                        label="INDUSTRY SUED"
                        sublabel="Court challenge"
                        tone="danger"
                        progress={Math.max(0.36, courtIn)}
                        width={162}
                        large
                      />
                    </div>
                  )}
                  {idx === 1 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow
                        label="FALLS BACK"
                        sublabel="No federal floor"
                        tone="brass"
                        progress={Math.max(0.36, stateIn)}
                        width={162}
                        large
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Pre-reserved single bottom swap slot (minHeight: 122) */}
          <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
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
                gap: 22,
                opacity: clamp01(1 - whyIn * 2),
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: C.brass,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                THE LEGAL STAKES
              </span>
              <span style={{ flex: 1, fontSize: 23, fontWeight: 600, color: C.ink, lineHeight: 1.32 }}>
                Without a uniform federal Click-to-Cancel rule, easy online exits remain a state-by-state lottery.
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY GYMS FIGHT TO KEEP QUITTING HARD"
                text="When margins rely on passive dues, even a 1% drop in monthly churn is worth tens of millions in near-pure profit."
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
// ACT 10: GymAct10PeakJanuary ("gym-10-peak-january")
// Phase A (0s -> fJanuary): 24-Hour Gym Congestion Curve (SVG 1020x320, viewBox 0 0 760 238)
//   + Right 2-card readout (IDLE FLOOR AT 2 PM vs 5:30 PM BOTTLENECK) + PEAK-LOAD PROBLEM decoder
// Phase B (fJanuary -> end): 12-Month January Resolution Cliff vs Flat Billing Line
//   (SVG 1020x320, viewBox 0 0 760 238) + NO $30 BENCH-PRESS SURGE card + WhyItMatteredBar
// ============================================================================

// 6 smooth segments across 5 AM -> 10 PM inside plot x:[72..730], y:[52..196]
// 100% occupancy => y = 52, 0% occupancy => y = 196 (144px vertical span)
const DAILY_SEGMENTS: Array<[Pt, Pt, Pt, Pt]> = [
  // Seg 0: 5 AM (18%) -> 6 AM morning bump (64%)
  [
    { x: 80, y: 170 },
    { x: 108, y: 168 },
    { x: 122, y: 104 },
    { x: 152, y: 104 },
  ],
  // Seg 1: 6 AM (64%) -> 10 AM lull (30%)
  [
    { x: 152, y: 104 },
    { x: 186, y: 104 },
    { x: 216, y: 148 },
    { x: 264, y: 153 },
  ],
  // Seg 2: 10 AM (30%) -> 2 PM Tuesday trough (20% = 80% IDLE!)
  [
    { x: 264, y: 153 },
    { x: 308, y: 158 },
    { x: 344, y: 167.2 },
    { x: 390, y: 167.2 },
  ],
  // Seg 3: 2 PM (20%) -> 5:30 PM Monday rush-hour peak (100%!)
  [
    { x: 390, y: 167.2 },
    { x: 454, y: 167.2 },
    { x: 498, y: 52 },
    { x: 556, y: 52 },
  ],
  // Seg 4: 5:30 PM (100%) -> 8 PM evening cooldown (52%)
  [
    { x: 556, y: 52 },
    { x: 594, y: 52 },
    { x: 616, y: 94 },
    { x: 646, y: 121 },
  ],
  // Seg 5: 8 PM (52%) -> 10 PM late night (14%)
  [
    { x: 646, y: 121 },
    { x: 674, y: 146 },
    { x: 694, y: 170 },
    { x: 720, y: 176 },
  ],
];

const FULL_DAILY_PATH =
  "M 80 170 C 108 168, 122 104, 152 104 C 186 104, 216 148, 264 153 C 308 158, 344 167.2, 390 167.2 C 454 167.2, 498 52, 556 52 C 594 52, 616 94, 646 121 C 674 146, 694 170, 720 176";

function evalDailyCurve(uRaw: number): Pt {
  const u = clamp01(uRaw);
  const scaled = u * DAILY_SEGMENTS.length;
  const idx = Math.min(DAILY_SEGMENTS.length - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const [p0, p1, p2, p3] = DAILY_SEGMENTS[idx];
  return cubicPoint(p0, p1, p2, p3, localT);
}

// 5 smooth segments across 12 months (JAN x=96 -> DEC x=706) inside plot x:[72..730], y:[52..196]
const ANNUAL_SEGMENTS: Array<[Pt, Pt, Pt, Pt]> = [
  // Seg 0: JAN peak (100%) -> Mid-Feb 6-week wave (88%)
  [
    { x: 96, y: 52 },
    { x: 122, y: 52 },
    { x: 148, y: 56 },
    { x: 166, y: 69 },
  ],
  // Seg 1: Mid-Feb (88%) -> MAR cliff bottom (40%)
  [
    { x: 166, y: 69 },
    { x: 190, y: 86 },
    { x: 198, y: 128 },
    { x: 224, y: 138 },
  ],
  // Seg 2: MAR (40%) -> JUL summer lull (28%)
  [
    { x: 224, y: 138 },
    { x: 274, y: 152 },
    { x: 356, y: 156 },
    { x: 428, y: 156 },
  ],
  // Seg 3: JUL (28%) -> SEP slight return (37%)
  [
    { x: 428, y: 156 },
    { x: 472, y: 156 },
    { x: 504, y: 143 },
    { x: 540, y: 143 },
  ],
  // Seg 4: SEP (37%) -> DEC year-end low (26%)
  [
    { x: 540, y: 143 },
    { x: 594, y: 143 },
    { x: 652, y: 157 },
    { x: 706, y: 159 },
  ],
];

const FULL_ANNUAL_PATH =
  "M 96 52 C 122 52, 148 56, 166 69 C 190 86, 198 128, 224 138 C 274 152, 356 156, 428 156 C 472 156, 504 143, 540 143 C 594 143, 652 157, 706 159";

function evalAnnualCurve(uRaw: number): Pt {
  const u = clamp01(uRaw);
  const scaled = u * ANNUAL_SEGMENTS.length;
  const idx = Math.min(ANNUAL_SEGMENTS.length - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const [p0, p1, p2, p3] = ANNUAL_SEGMENTS[idx];
  return cubicPoint(p0, p1, p2, p3, localT);
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export const GymAct10PeakJanuary: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPeakLoad = trig(wordTimings, "peak-load", fps, 4.5, 0.25);
  const fTwoPm = trig(wordTimings, "two o'clock", fps, 9.5, 0.25);
  const fFiveThirty = trig(wordTimings, "five-thirty", fps, 17.5, 0.25);
  const fJanuary = trig(wordTimings, "now zoom out", fps, 21.8, 0.28);
  const fSurgeWave = trig(wordTimings, "every january", fps, 24.0, 0.25);
  const fCliff = trig(wordTimings, "attendance cliff", fps, 31.0, 0.25);
  const fBilling = trig(wordTimings, "automatic billing", fps, 34.2, 0.25);
  const fUber = trig(wordTimings, "uber surge", fps, 38.2, 0.25);
  const fWhy = trig(wordTimings, "what does the peak-load", fps, 47.2, 0.28);

  const isPhaseB = frame >= fJanuary;
  const peakLoadIn = pop(frame, fPeakLoad, fps);
  const twoPmIn = pop(frame, fTwoPm, fps);
  const fiveThirtyIn = pop(frame, fFiveThirty, fps, 160);
  const janIn = pop(frame, fJanuary, fps, 138);
  const cliffIn = pop(frame, fCliff, fps, 155);
  const billingIn = pop(frame, fBilling, fps, 150);
  const uberIn = pop(frame, fUber, fps, 150);
  const whyIn = pop(frame, fWhy, fps);

  // --- Phase A: 24-Hour Congestion Curve progression ---
  const tTwo = Math.max(24, fTwoPm);
  const tFive = Math.max(tTwo + 28, fFiveThirty);
  const dailyPreRushU = interpolate(frame, [0, tTwo, tFive], [0.22, 0.5, 0.54], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rushDraw =
    frame >= fFiveThirty
      ? interpolate(frame, [fFiveThirty, fFiveThirty + 42], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const dailyU = clamp01(dailyPreRushU + rushDraw * (1 - 0.54));

  const dailySamples = 56;
  const dailyPts: Pt[] = [];
  for (let i = 0; i <= dailySamples; i++) {
    dailyPts.push(evalDailyCurve((dailyU * i) / dailySamples));
  }
  const dailyStrokeD = dailyPts
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
  const dailyLivePt = dailyPts[dailyPts.length - 1];
  const dailyAreaD = `${dailyStrokeD} L ${dailyLivePt.x.toFixed(1)} 196 L 80 196 Z`;
  const dailyLivePct = Math.max(0, Math.min(100, Math.round(((196 - dailyLivePt.y) / 144) * 100)));
  const inRushZone = frame >= fFiveThirty;

  // --- Phase B: 12-Month January Cliff vs Flat Billing progression ---
  const tSurge = Math.max(fJanuary + 6, fSurgeWave);
  const tCliff = Math.max(tSurge + 24, fCliff);
  const annualPreCliffU = interpolate(frame, [fJanuary, tSurge, tCliff], [0.06, 0.22, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const annualCliffDraw =
    frame >= fCliff
      ? interpolate(frame, [fCliff, fCliff + 44], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const annualU = clamp01(annualPreCliffU + annualCliffDraw * (1 - 0.28));

  const annualSamples = 56;
  const annualPts: Pt[] = [];
  for (let i = 0; i <= annualSamples; i++) {
    annualPts.push(evalAnnualCurve((annualU * i) / annualSamples));
  }
  const annualStrokeD = annualPts
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
  const annualLivePt = annualPts[annualPts.length - 1];
  const annualAreaD = `${annualStrokeD} L ${annualLivePt.x.toFixed(1)} 196 L 96 196 Z`;

  // Flat brass dashed billing line sweeps Jan -> Dec on fBilling
  const billingDraw =
    frame >= fBilling
      ? interpolate(frame, [fBilling, fBilling + 34], [0.22, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : interpolate(frame, [fJanuary, Math.max(fJanuary + 24, fBilling)], [0.14, 0.22], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const billingEndX = 96 + (706 - 96) * billingDraw;
  const billingEndY = 56 + 4 * billingDraw;

  // Shaded revenue-gap polygon between flat billing line and dropped Mar->Dec attendance
  const gapPts: Pt[] = [];
  for (let i = 0; i <= 36; i++) {
    const u = 0.22 + (0.78 * i) / 36;
    gapPts.push(evalAnnualCurve(u));
  }
  const gapTopEndX = 96 + (706 - 96) * billingDraw;
  const gapFiltered = gapPts.filter((p) => p.x <= gapTopEndX + 1);
  const billingGapPolyD =
    gapFiltered.length > 2
      ? `M ${gapFiltered[0].x.toFixed(1)} 57 L ${gapTopEndX.toFixed(1)} ${billingEndY.toFixed(1)} ` +
        gapFiltered
          .slice()
          .reverse()
          .map((pt) => `L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
          .join(" ") +
        " Z"
      : "";

  const headline = !isPhaseB
    ? frame >= fFiveThirty
      ? "80% Empty at 2 PM — 100% Jammed at 5:30 PM"
      : "The Peak-Load Problem: Rent Never Sleeps"
    : frame >= fWhy
    ? "Rush-Hour Crowding Is the Hidden Tax of Flat-Rate Dues"
    : frame >= fUber
    ? "Why Gyms Can't Use Uber Surge Pricing at 6 PM"
    : frame >= fBilling
    ? "Attendance Crashes in March — Auto-Billing Glides Straight On"
    : "The January Resolution Wave & March Attendance Cliff";

  const subline = !isPhaseB
    ? "Gyms pay 24/7 rent for square footage sized for a brief two-hour weekday bottleneck"
    : "Six chaotic weeks of packed parking lots give way to ten quiet months of steady monthly drafts";

  const yearPill = !isPhaseB
    ? frame >= fFiveThirty
      ? "5:30 PM BOTTLENECK"
      : "24-HOUR CURVE"
    : frame >= fUber
    ? "NO SURGE PRICING"
    : frame >= fBilling
    ? "FLAT BILLING LINE"
    : "12-MONTH CLIFF";

  return (
    <WideMarginalStage
      chapter="10 · PEAK LOAD & JANUARY"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Main Wide Card: 24-Hour Congestion Curve SVG + Right 2-Card Readout */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${inRushZone ? C.oxblood : C.ink}`,
              padding: "22px 30px",
              display: "flex",
              alignItems: "stretch",
              gap: 28,
            }}
          >
            {/* Left: width=1020, height=320, viewBox="0 0 760 238" Editorial SVG */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    TYPICAL WEEKDAY · FLOOR UTILIZATION ACROSS 24 HOURS
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 2, lineHeight: 1.1 }}>
                    24-Hour Gym Congestion Curve
                  </div>
                </div>

                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 11,
                    backgroundColor: inRushZone ? C.oxblood : twoPmIn > 0.15 ? C.brass : C.forest,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {inRushZone
                    ? "5:30 PM: 100% CAPACITY!"
                    : twoPmIn > 0.15
                    ? "2:00 PM: 80% IDLE FLOOR"
                    : `FLOOR LOAD: ${dailyLivePct}%`}
                </div>
              </div>

              <svg
                width={1020}
                height={320}
                viewBox="0 0 760 238"
                style={{ width: 1020, height: 320, display: "block", overflow: "hidden" }}
              >
                {/* Plot frame */}
                <rect x="72" y="18" width="658" height="178" rx="8" fill={C.paper} stroke={C.border} strokeWidth="1.5" />

                {/* Shaded Afternoon Idle Trough Zone (12 PM -> 3:30 PM) */}
                <rect
                  x="316"
                  y="18"
                  width="148"
                  height="178"
                  fill={twoPmIn > 0.1 ? "rgba(217, 119, 6, 0.13)" : "rgba(217, 119, 6, 0.06)"}
                />

                {/* Shaded Rush Hour Danger Zone (4:30 PM -> 7:00 PM) */}
                <rect
                  x="504"
                  y="18"
                  width="106"
                  height="178"
                  fill={inRushZone ? "rgba(185, 28, 28, 0.16)" : "rgba(185, 28, 28, 0.06)"}
                />

                {/* Horizontal Gridlines */}
                <line x1="72" y1="52" x2="730" y2="52" stroke="rgba(185,28,28,0.22)" strokeWidth="1.4" strokeDasharray="5 5" />
                <line x1="72" y1="124" x2="730" y2="124" stroke="rgba(20,20,20,0.10)" strokeWidth="1.2" strokeDasharray="5 5" />
                <line x1="72" y1="167.2" x2="730" y2="167.2" stroke="rgba(217,119,6,0.22)" strokeWidth="1.2" strokeDasharray="4 4" />

                {/* Axes */}
                <line x1="72" y1="18" x2="72" y2="196" stroke={C.ink} strokeWidth="2.4" />
                <line x1="72" y1="196" x2="730" y2="196" stroke={C.ink} strokeWidth="2.4" />

                {/* Y-axis labels */}
                <text x="62" y="56" textAnchor="end" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.oxblood}>
                  100%
                </text>
                <text x="62" y="128" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>
                  50%
                </text>
                <text x="62" y="171" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.brass}>
                  20%
                </text>
                <text x="62" y="200" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.ink}>
                  0%
                </text>

                {/* Pre-reserved dashed full curve guide */}
                <path
                  d={FULL_DAILY_PATH}
                  fill="none"
                  stroke="rgba(20,20,20,0.20)"
                  strokeWidth="2.6"
                  strokeDasharray="6 5"
                />

                {/* Shaded Area under active occupancy curve */}
                <path
                  d={dailyAreaD}
                  fill={inRushZone ? "rgba(185, 28, 28, 0.14)" : "rgba(217, 119, 6, 0.14)"}
                />

                {/* Active occupancy curve stroke */}
                <path
                  d={dailyStrokeD}
                  fill="none"
                  stroke={inRushZone ? C.oxblood : C.forest}
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Callout 1: 6 AM Morning Bump */}
                <line x1="152" y1="86" x2="152" y2="100" stroke={C.forest} strokeWidth="1.8" strokeDasharray="3 3" />
                <circle cx="152" cy="104" r="5.5" fill={C.forest} stroke={C.ink} strokeWidth="2" />
                <rect x="86" y="62" width="132" height="24" rx="6" fill={C.forest} stroke={C.ink} strokeWidth="1.7" />
                <text x="152" y="78" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="900" fill="#FFFDF9">
                  6 AM · MORNING BUMP
                </text>

                {/* Callout 2: 2 PM Tuesday Trough (80% IDLE) */}
                <g opacity={Math.max(0.45, twoPmIn)}>
                  <line x1="390" y1="134" x2="390" y2="162" stroke={C.brass} strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="390" cy="167.2" r="6" fill={C.brass} stroke={C.ink} strokeWidth="2.2" />
                  <rect
                    x="266"
                    y="108"
                    width="248"
                    height="26"
                    rx="6"
                    fill={twoPmIn > 0.15 ? C.brass : C.card}
                    stroke={C.ink}
                    strokeWidth="1.8"
                  />
                  <text
                    x="390"
                    y="125"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="10.5"
                    fontWeight="900"
                    fill={twoPmIn > 0.15 ? "#FFFDF9" : C.ink}
                  >
                    80% IDLE · FULL RENT STILL PAID
                  </text>
                </g>

                {/* Callout 3: 5:30 PM Monday Rush Hour Peak (100%!) */}
                <g opacity={Math.max(0.32, fiveThirtyIn)}>
                  <circle
                    cx="556"
                    cy="52"
                    r="6.5"
                    fill={inRushZone ? C.oxblood : C.paperWarm}
                    stroke={C.ink}
                    strokeWidth="2.2"
                  />
                  <rect
                    x="466"
                    y="20"
                    width="256"
                    height="24"
                    rx="6"
                    fill={inRushZone ? C.oxblood : C.card}
                    stroke={C.ink}
                    strokeWidth="1.8"
                  />
                  <text
                    x="594"
                    y="36"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="10.5"
                    fontWeight="900"
                    fill={inRushZone ? "#FFFDF9" : C.oxblood}
                  >
                    100% RUSH HOUR · SQUAT RACK QUEUES!
                  </text>
                </g>

                {/* Animated live dot */}
                <circle
                  cx={dailyLivePt.x}
                  cy={dailyLivePt.y}
                  r="11"
                  fill={inRushZone ? "rgba(185, 28, 28, 0.22)" : "rgba(15, 61, 46, 0.22)"}
                />
                <circle
                  cx={dailyLivePt.x}
                  cy={dailyLivePt.y}
                  r="6"
                  fill={inRushZone ? C.oxblood : C.forest}
                  stroke={C.ink}
                  strokeWidth="2.2"
                />

                {/* X-axis tick labels */}
                <text x="152" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill={C.forest}>
                  6 AM
                </text>
                <text x="264" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                  10 AM
                </text>
                <text x="390" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill={C.brass}>
                  2 PM TUESDAY
                </text>
                <text x="556" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill={C.oxblood}>
                  5:30 PM MONDAY
                </text>
                <text x="714" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                  10 PM
                </text>

                <text
                  x="401"
                  y="232"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="10.5"
                  fontWeight="800"
                  fill={C.muted}
                  letterSpacing="0.8"
                >
                  24-HOUR FLOOR OCCUPANCY (% OF BUILDING CAPACITY)
                </text>
              </svg>
            </div>

            {/* Right: 2-Card Readout (IDLE FLOOR AT 2 PM vs 5:30 PM BOTTLENECK) */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: twoPmIn > 0.15 ? C.brassSoft : C.paperWarm,
                  border: `3px solid ${twoPmIn > 0.15 ? C.brass : C.border}`,
                  borderRadius: 18,
                  padding: "18px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: Math.max(0.55, twoPmIn),
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.brass, letterSpacing: "0.06em" }}>
                  IDLE FLOOR AT 2 PM
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink, lineHeight: 1.05, marginTop: 4 }}>
                  80% EMPTY
                </div>
                <div style={{ fontSize: 20, fontWeight: 600, color: C.muted, lineHeight: 1.32, marginTop: 6 }}>
                  Treadmills sit silent all afternoon — yet 100% of rent, heating, and base payroll still burn.
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  backgroundColor: inRushZone ? C.oxblood : C.paperWarm,
                  color: inRushZone ? "#FFFDF9" : C.ink,
                  border: `3px solid ${inRushZone ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "18px 22px",
                  boxShadow: inRushZone ? "6px 6px 0 rgba(20,20,20,0.18)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: Math.max(0.45, fiveThirtyIn),
                  transform: `scale(${interpolate(fiveThirtyIn, [0, 1], [0.97, 1]).toFixed(3)})`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: inRushZone ? "rgba(255,253,249,0.9)" : C.oxblood,
                    letterSpacing: "0.06em",
                  }}
                >
                  5:30 PM BOTTLENECK
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 38,
                    fontWeight: 900,
                    color: inRushZone ? "#FFFDF9" : C.ink,
                    lineHeight: 1.05,
                    marginTop: 4,
                  }}
                >
                  RACK QUEUES
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: inRushZone ? "rgba(255,253,249,0.92)" : C.muted,
                    lineHeight: 1.32,
                    marginTop: 6,
                  }}
                >
                  Everyone finishes work at once — forcing clubs to size leases around a 2-hour rush.
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom slot: PEAK-LOAD PROBLEM decoder */}
          <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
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
                opacity: clamp01(1 - peakLoadIn * 2),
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
                PHYSICAL BOTTLENECK
              </span>
              <span style={{ fontSize: 23, fontWeight: 600, color: C.muted }}>
                Beyond contracts and fees, every gym battles extreme swings in hour-by-hour demand.
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <PlainEnglishDecoder
                acronym="PEAK-LOAD PROBLEM"
                meaning="Paying full fixed rent for a building sized for rush hour that sits 80% empty through the middle of the day."
                tone="brass"
                progress={peakLoadIn}
                large
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, janIn) }}>
          {/* Main Wide Card: 12-Month January Cliff vs Flat Billing SVG + No Surge Pricing Panel */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${frame >= fUber ? C.brass : C.ink}`,
              padding: "22px 30px",
              display: "flex",
              alignItems: "stretch",
              gap: 28,
            }}
          >
            {/* Left: width=1020, height=320, viewBox="0 0 760 238" Editorial SVG */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    FULL CALENDAR YEAR · REAL FLOOR VISITS VS AUTO-BILLED DUES
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 2, lineHeight: 1.1 }}>
                    January Resolution Cliff vs Flat Billing Line
                  </div>
                </div>

                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 11,
                    backgroundColor: frame >= fBilling ? C.brass : frame >= fCliff ? C.oxblood : C.forest,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {frame >= fBilling
                    ? "BILLING GLIDES THROUGH SUMMER"
                    : frame >= fCliff
                    ? "MARCH ATTENDANCE CLIFF!"
                    : "6-WEEK JANUARY SURGE"}
                </div>
              </div>

              <svg
                width={1020}
                height={320}
                viewBox="0 0 760 238"
                style={{ width: 1020, height: 320, display: "block", overflow: "hidden" }}
              >
                {/* Plot frame */}
                <rect x="72" y="18" width="658" height="178" rx="8" fill={C.paper} stroke={C.border} strokeWidth="1.5" />

                {/* Shaded January 6-Week Surge Band */}
                <rect x="84" y="18" width="96" height="178" fill="rgba(15, 61, 46, 0.09)" />

                {/* Horizontal Gridlines */}
                <line x1="72" y1="52" x2="730" y2="52" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" strokeDasharray="5 5" />
                <line x1="72" y1="124" x2="730" y2="124" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" strokeDasharray="5 5" />

                {/* Axes */}
                <line x1="72" y1="18" x2="72" y2="196" stroke={C.ink} strokeWidth="2.4" />
                <line x1="72" y1="196" x2="730" y2="196" stroke={C.ink} strokeWidth="2.4" />

                {/* Y-axis labels */}
                <text x="62" y="56" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.forest}>
                  PEAK
                </text>
                <text x="62" y="128" textAnchor="end" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill={C.muted}>
                  50%
                </text>
                <text x="62" y="200" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill={C.ink}>
                  0%
                </text>

                {/* Shaded Phantom Billing Gap between Flat Billing Line and Summer Attendance */}
                {billingGapPolyD && billingIn > 0.05 && (
                  <path
                    d={billingGapPolyD}
                    fill="rgba(217, 119, 6, 0.14)"
                    opacity={clamp01(billingIn)}
                  />
                )}

                {/* Subtle Gap Label in Summer */}
                {billingIn > 0.25 && (
                  <text
                    x="572"
                    y="108"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="11"
                    fontWeight="900"
                    fill={C.brass}
                    opacity={clamp01(billingIn)}
                  >
                    PAID DUES · EMPTY FLOOR
                  </text>
                )}

                {/* Pre-reserved dashed attendance guide */}
                <path
                  d={FULL_ANNUAL_PATH}
                  fill="none"
                  stroke="rgba(20,20,20,0.18)"
                  strokeWidth="2.4"
                  strokeDasharray="6 5"
                />

                {/* Attendance shaded area */}
                <path d={annualAreaD} fill="rgba(185, 28, 28, 0.10)" />

                {/* Attendance Curve (Oxblood drop from Jan surge) */}
                <path
                  d={annualStrokeD}
                  fill="none"
                  stroke={frame >= fCliff ? C.oxblood : C.forest}
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bold Horizontal Brass Dashed Auto-Billing Line straight across the top */}
                <line
                  x1="96"
                  y1="56"
                  x2={billingEndX.toFixed(1)}
                  y2={billingEndY.toFixed(1)}
                  stroke={C.brass}
                  strokeWidth="4.6"
                  strokeDasharray="11 7"
                  strokeLinecap="round"
                />
                <circle cx={billingEndX} cy={billingEndY} r="5.5" fill={C.brass} stroke={C.ink} strokeWidth="2" />

                {/* Callout 1: JANUARY SURGE */}
                <circle cx="96" cy="52" r="6" fill={C.forest} stroke={C.ink} strokeWidth="2.2" />
                <rect x="84" y="20" width="166" height="24" rx="6" fill={C.forest} stroke={C.ink} strokeWidth="1.8" />
                <text x="167" y="36" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="900" fill="#FFFDF9">
                  JANUARY SURGE (6 WKS)
                </text>

                {/* Callout 2: AUTO-BILLING GLIDES STRAIGHT THROUGH SUMMER */}
                <g opacity={Math.max(0.42, billingIn)}>
                  <rect
                    x="374"
                    y="20"
                    width="348"
                    height="24"
                    rx="6"
                    fill={billingIn > 0.15 ? C.brass : C.card}
                    stroke={C.ink}
                    strokeWidth="1.8"
                  />
                  <text
                    x="548"
                    y="36"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="10.5"
                    fontWeight="900"
                    fill={billingIn > 0.15 ? "#FFFDF9" : C.brass}
                  >
                    AUTO-BILLING GLIDES STRAIGHT THROUGH SUMMER
                  </text>
                </g>

                {/* Callout 3: MARCH ATTENDANCE CLIFF */}
                <g opacity={Math.max(0.35, cliffIn)}>
                  <line x1="224" y1="108" x2="204" y2="124" stroke={C.oxblood} strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="224" cy="138" r="6" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                  <rect
                    x="228"
                    y="92"
                    width="192"
                    height="24"
                    rx="6"
                    fill={cliffIn > 0.15 ? C.oxblood : C.card}
                    stroke={C.ink}
                    strokeWidth="1.8"
                  />
                  <text
                    x="324"
                    y="108"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="10.5"
                    fontWeight="900"
                    fill={cliffIn > 0.15 ? "#FFFDF9" : C.oxblood}
                  >
                    MARCH ATTENDANCE CLIFF!
                  </text>
                </g>

                {/* Animated live dot on attendance curve */}
                <circle cx={annualLivePt.x} cy={annualLivePt.y} r="6" fill={frame >= fCliff ? C.oxblood : C.forest} stroke={C.ink} strokeWidth="2.2" />

                {/* X-axis 12-month labels */}
                {MONTHS.map((m, idx) => {
                  const mx = 96 + (idx * (706 - 96)) / 11;
                  const fill =
                    idx === 0
                      ? C.forest
                      : idx === 2
                      ? C.oxblood
                      : idx >= 5 && idx <= 7
                      ? C.brass
                      : C.muted;
                  const weight = idx === 0 || idx === 2 || idx === 6 ? "900" : "800";
                  return (
                    <text
                      key={m}
                      x={mx.toFixed(1)}
                      y="214"
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize="11.5"
                      fontWeight={weight}
                      fill={fill}
                    >
                      {m}
                    </text>
                  );
                })}

                <text
                  x="401"
                  y="232"
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="10.5"
                  fontWeight="800"
                  fill={C.muted}
                  letterSpacing="0.8"
                >
                  12-MONTH ATTENDANCE DROP VS FLAT MONTHLY AUTO-BILLING
                </text>
              </svg>
            </div>

            {/* Right: Why Gyms Don't Use Uber Surge Pricing Card */}
            <div
              style={{
                flex: 1,
                backgroundColor: uberIn > 0.15 ? C.paperWarm : C.card,
                border: `3px solid ${uberIn > 0.15 ? C.oxblood : C.ink}`,
                borderRadius: 20,
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
                opacity: Math.max(0.5, uberIn),
                transform: `scale(${interpolate(uberIn, [0, 1], [0.97, 1]).toFixed(3)})`,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood, letterSpacing: "0.07em" }}>
                  WHY NO SURGE PRICING?
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 6, lineHeight: 1.08 }}>
                  NO $30 BENCH-PRESS SURGE
                </div>
              </div>

              <div
                style={{
                  backgroundColor: C.card,
                  border: `2px solid ${C.border}`,
                  borderRadius: 14,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900 }}>
                  <span style={{ color: C.muted }}>UBER / AIRLINES:</span>
                  <span style={{ color: C.forest }}>3× PEAK SURGE</span>
                </div>
                <div style={{ height: 1.5, backgroundColor: C.border }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900 }}>
                  <span style={{ color: C.muted }}>GYM MEMBERSHIPS:</span>
                  <span style={{ color: C.oxblood }}>FLAT RATE ONLY</span>
                </div>
              </div>

              <div style={{ fontSize: 20, fontWeight: 600, color: C.muted, lineHeight: 1.36 }}>
                Charging triple at 6 PM would clear squat-rack lines — but members despise feeling nickel-and-dimed.
              </div>

              <div
                style={{
                  padding: "11px 14px",
                  borderRadius: 11,
                  backgroundColor: uberIn > 0.15 ? C.oxblood : C.ink,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  textAlign: "center",
                  letterSpacing: "0.04em",
                }}
              >
                RESULT: RUSH QUEUES ARE THE HIDDEN TAX
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot (minHeight: 122) */}
          <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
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
                gap: 22,
                opacity: clamp01(1 - whyIn * 2),
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: C.brass,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                THE ANNUAL CYCLE
              </span>
              <span style={{ flex: 1, fontSize: 23, fontWeight: 600, color: C.ink, lineHeight: 1.32 }}>
                Six chaotic weeks of packed January parking lots fund ten quiet months of predictable automatic billing.
              </span>
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT PEAK-LOAD CONGESTION MEANS"
                text="Paying for space built for rush hour that sits empty all afternoon makes peak overcrowding the unavoidable hidden tax of flat-rate memberships."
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
// ACT 11: GymAct11GenZTwist ("gym-11-genz-twist")
// Top live telemetry strip: U.S. GYM MEMBERSHIPS: RECORD 75 MILLION · GEN Z ATTENDANCE: 4–6 DAYS / WEEK
// Full-width MetricCompareGrid (minHeight: 410): WHEN GHOST MEMBERS WAKE UP vs HOW CHAINS ARE RESPONDING
// Pre-reserved bottom swap slot (minHeight: 122): PRICING POWER SHIFT -> WhyItMatteredBar
// ============================================================================
export const GymAct11GenZTwist: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRecord = trig(wordTimings, "seventy-five million", fps, 11.5, 0.25);
  const fFourSix = trig(wordTimings, "four to six days", fps, 17.5, 0.25);
  const fGroans = trig(wordTimings, "oversell model groans", fps, 21.0, 0.25);
  const fResponse = trig(wordTimings, "in response", fps, 29.2, 0.25);
  const fPriceHike = trig(wordTimings, "twenty-six-year", fps, 38.0, 0.25);
  const fWhy = trig(wordTimings, "what does this twist", fps, 44.0, 0.28);

  const recordIn = pop(frame, fRecord, fps);
  const fourSixIn = pop(frame, fFourSix, fps, 155);
  const groansIn = pop(frame, fGroans, fps, 160);
  const responseIn = pop(frame, fResponse, fps, 148);
  const priceHikeIn = pop(frame, fPriceHike, fps, 160);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "The Cheap No-Show Era Meets a Generation That Shows Up"
      : frame >= fPriceHike
      ? "Planet Fitness Ends Its 26-Year $10 Tier → $15/mo"
      : frame >= fResponse
      ? "Chains Rip Out Cardio Rows for Heavy Squat Racks"
      : frame >= fGroans
      ? "When Ghost Members Wake Up, the Oversell Model Groans"
      : "The Gen Z Plot Twist: Members Actually Show Up";

  const subline =
    frame >= fResponse
      ? "Heavy lifters force clubs to redesign gym floors and flex pricing power"
      : "Social-media weightlifting culture turned the budget gym into a daily social hub";

  const yearPill =
    frame >= fPriceHike
      ? "2024 · $10 → $15 TIER"
      : frame >= fGroans
      ? "OVERSELL UNDER STRAIN"
      : frame >= fRecord
      ? "RECORD 75M MEMBERS"
      : "GEN Z PLOT TWIST";

  return (
    <WideMarginalStage
      chapter="11 · THE GEN Z PLOT TWIST"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 18 }}>
        {/* Top Live Telemetry Strip */}
        <div
          style={{
            width: "100%",
            backgroundColor: C.card,
            border: `3px solid ${frame >= fGroans ? C.oxblood : C.ink}`,
            borderRadius: 16,
            padding: "13px 28px",
            boxShadow: "7px 7px 0 rgba(20,20,20,0.09)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: C.muted,
                letterSpacing: "0.05em",
                opacity: Math.max(0.55, recordIn),
              }}
            >
              U.S. GYM MEMBERSHIPS:{" "}
              <span style={{ color: recordIn > 0.15 ? C.forest : C.ink }}>RECORD 75 MILLION</span>
            </span>
            <span style={{ color: C.border, fontWeight: 900 }}>·</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: C.muted,
                letterSpacing: "0.05em",
                opacity: Math.max(0.45, fourSixIn),
              }}
            >
              GEN Z ATTENDANCE:{" "}
              <span style={{ color: fourSixIn > 0.15 ? C.oxblood : C.ink }}>4–6 DAYS / WEEK</span>
            </span>
          </div>

          <div
            style={{
              padding: "7px 18px",
              borderRadius: 10,
              backgroundColor:
                frame >= fPriceHike
                  ? C.brass
                  : frame >= fFourSix
                  ? C.oxblood
                  : frame >= fRecord
                  ? C.forest
                  : C.ink,
              color: "#FFFDF9",
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 900,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {frame >= fPriceHike
              ? "PRICE TIERS RESETTING"
              : frame >= fFourSix
              ? "GHOST MEMBERS WOKE UP!"
              : "GYM AS SOCIAL HUB"}
          </div>
        </div>

        {/* Full-Width MetricCompareGrid (minHeight: 410) */}
        <MetricCompareGrid
          minHeight={410}
          items={[
            {
              tag: "WHEN GHOST MEMBERS WAKE UP",
              title: "THE OVERSELL MODEL GROANS",
              highlight: "20-MIN BARBELL QUEUES",
              highlightStyle: "pill",
              body: "Free-weight zones jam, machines wear out far faster, and loyal lifters quit over crowds.",
              footerPill: "HIGH ATTENDANCE BREAKS OVERSELL MATH",
              tone: "danger",
              progress: Math.max(0.48, groansIn),
            },
            {
              tag: "HOW CHAINS ARE RESPONDING",
              title: "FLOOR REDESIGN & PRICE HIKES",
              highlight: "CARDIO OUT → SQUAT RACKS IN",
              highlightStyle: "pill",
              body: "Dusty cardio out for heavy racks — Planet Fitness ended its 26-year $10 tier → $15/mo in 2024.",
              footerPill:
                priceHikeIn > 0.15
                  ? "PLANET FITNESS: $10 → $15/MO (+50%)"
                  : "PLATE-LOADED GEAR & HIGHER DUES",
              tone: frame >= fPriceHike ? "brass" : "forest",
              progress: Math.max(0.42, responseIn),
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
              acronym="PRICING POWER SHIFT"
              meaning="When active lifters replace no-shows, chains can no longer subsidize $10 dues — they must raise prices and expand real floor capacity."
              tone="brass"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHAT THIS TWIST MEANS FOR THE FUTURE"
              text="The era of dirt-cheap gyms funded by no-shows is colliding with a generation that actually uses what it buys."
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
