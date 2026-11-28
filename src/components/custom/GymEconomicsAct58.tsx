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
// ACT 5: GymAct5Barbell ("act-5-barbell")
// Top Custom Editorial SVG Gym Barbell Graphic Strip + Full-Width ThreePinGrid
// (Planet Fitness | 24 Hour Fitness | Equinox & Life Time)
// + Pre-reserved bottom swap slot (BARBELL MARKET -> WHAT THE BARBELL MEANS)
// ============================================================================
export const GymAct5Barbell: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBarbell = trig(wordTimings, "into a barbell", fps, 7.2, 0.25);
  const fLeft = trig(wordTimings, "fifteen dollars", fps, 13.5, 0.25);
  const fRight = trig(wordTimings, "on the right", fps, 25.0, 0.25);
  const fMiddle = trig(wordTimings, "stuck in the middle", fps, 40.5, 0.25);
  const fWhy = trig(wordTimings, "what does the barbell", fps, 51.5, 0.28);

  const barbellIn = pop(frame, fBarbell, fps, 140);
  const leftIn = pop(frame, fLeft, fps);
  const rightIn = pop(frame, fRight, fps);
  const middleIn = pop(frame, fMiddle, fps, 160);
  const whyIn = pop(frame, fWhy, fps);

  const leftActive = leftIn > 0.12;
  const rightActive = rightIn > 0.12;
  const middleActive = middleIn > 0.12;

  // Barbell center sags progressively as both ends load up and cracks hard on "stuck in the middle"
  const sagPx =
    interpolate(barbellIn, [0, 1], [3, 6]) +
    interpolate(leftIn, [0, 1], [0, 3]) +
    interpolate(rightIn, [0, 1], [0, 3]) +
    interpolate(middleIn, [0, 1], [0, 11]);
  const midShaftY = 54 + sagPx;
  const crackY = 54 + sagPx * 0.52;
  const midPillY = 23 + sagPx * 0.35;

  const headline =
    frame >= fWhy
      ? "Win at Either Extreme — Or Get Crushed in the Middle"
      : frame >= fMiddle
      ? "Stuck in the Middle: Average Gyms Get Crushed"
      : frame >= fRight
      ? "Right Weight: Luxury Clubs & Boutiques Boom"
      : frame >= fLeft
      ? "Left Weight: High-Volume, Low-Price Giants"
      : "The Barbell Shakeout: Fitness Split in Two";

  const subline =
    frame >= fWhy
      ? "Budget scale and luxury prestige capture the profits while classic mid-tier clubs shrink"
      : "Over the past decade, gym industry margins polarized to the two heavy ends of the price spectrum";

  const yearPill =
    frame >= fWhy
      ? "BARBELL SHAKEOUT"
      : frame >= fMiddle
      ? "MIDDLE CRUSHED"
      : frame >= fRight
      ? "$200–$400 LUXURY"
      : frame >= fLeft
      ? "$15 BUDGET HVLP"
      : "MARKET STRUCTURE";

  return (
    <WideMarginalStage
      chapter="05 · THE BARBELL SHAKEOUT"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 15 }}>
        {/* Custom Editorial SVG Gym Barbell Graphic Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 20,
            border: `3.5px solid ${middleActive ? C.oxblood : C.ink}`,
            padding: "10px 24px",
          }}
        >
          <svg
            width={1626}
            height={108}
            viewBox="0 0 1626 108"
            style={{ width: "100%", height: 108, display: "block", overflow: "hidden" }}
          >
            {/* Horizontal hairline grid accent behind barbell */}
            <line
              x1="150"
              y1="54"
              x2="1476"
              y2="54"
              stroke="rgba(20,20,20,0.12)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            {/* Connecting Barbell Shaft (bends under heavy ends & cracks in oxblood center) */}
            <path
              d={`M 148 54 Q 813 ${midShaftY.toFixed(1)} 1478 54`}
              fill="none"
              stroke={C.ink}
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d={`M 148 54 Q 813 ${midShaftY.toFixed(1)} 1478 54`}
              fill="none"
              stroke={middleActive ? C.oxblood : "#94A3B8"}
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            {/* Knurled bar grip hash marks near inner sleeves */}
            {[524, 536, 548, 560, 1066, 1078, 1090, 1102].map((kx) => (
              <line
                key={kx}
                x1={kx}
                y1={49 + sagPx * 0.28}
                x2={kx}
                y2={59 + sagPx * 0.28}
                stroke={C.ink}
                strokeWidth="2"
                opacity="0.55"
              />
            ))}

            {/* LEFT HEAVY WEIGHT PLATES (HVLP BUDGET · $15/MO) */}
            <g>
              {/* Outer bar sleeve cap */}
              <rect x="12" y="46" width="22" height="16" rx="4" fill="#94A3B8" stroke={C.ink} strokeWidth="2.6" />
              {/* Heavy Plate 1 (outermost) */}
              <rect
                x="34"
                y="10"
                width="34"
                height="88"
                rx="8"
                fill={leftActive ? C.forest : C.ink}
                stroke={C.ink}
                strokeWidth="3"
              />
              <line x1="45" y1="22" x2="45" y2="86" stroke="rgba(255,253,249,0.28)" strokeWidth="2.5" strokeLinecap="round" />
              {/* Heavy Plate 2 */}
              <rect
                x="72"
                y="16"
                width="30"
                height="76"
                rx="7"
                fill={leftActive ? C.forestLight : "#2E2E2E"}
                stroke={C.ink}
                strokeWidth="3"
              />
              {/* Heavy Plate 3 */}
              <rect
                x="106"
                y="26"
                width="22"
                height="56"
                rx="6"
                fill={leftActive ? C.forest : C.slate}
                stroke={C.ink}
                strokeWidth="2.8"
              />
              {/* Collar Clamp */}
              <rect x="131" y="38" width="16" height="32" rx="4" fill={C.paperWarm} stroke={C.ink} strokeWidth="2.6" />

              {/* Left Weight Label Plaque */}
              <rect
                x="162"
                y="24"
                width="344"
                height="60"
                rx="13"
                fill={leftActive ? C.forest : C.paperWarm}
                stroke={C.ink}
                strokeWidth="3"
              />
              <text
                x="334"
                y="49"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="17"
                fontWeight="900"
                letterSpacing="0.05em"
                fill={leftActive ? "#FFFDF9" : C.forest}
              >
                HVLP BUDGET · $15/MO
              </text>
              <text
                x="334"
                y="72"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="13.5"
                fontWeight="800"
                letterSpacing="0.06em"
                fill={leftActive ? "rgba(255,253,249,0.88)" : C.muted}
              >
                HEAVY SCALE · 6,500+ / CLUB
              </text>
            </g>

            {/* RIGHT HEAVY WEIGHT PLATES (LUXURY & BOUTIQUE · $200–$400/MO) */}
            <g>
              {/* Right Weight Label Plaque */}
              <rect
                x="1120"
                y="24"
                width="344"
                height="60"
                rx="13"
                fill={rightActive ? C.brass : C.paperWarm}
                stroke={C.ink}
                strokeWidth="3"
              />
              <text
                x="1292"
                y="49"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="17"
                fontWeight="900"
                letterSpacing="0.04em"
                fill={rightActive ? "#FFFDF9" : C.brass}
              >
                LUXURY &amp; BOUTIQUE
              </text>
              <text
                x="1292"
                y="72"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="13.5"
                fontWeight="800"
                letterSpacing="0.06em"
                fill={rightActive ? "rgba(255,253,249,0.92)" : C.muted}
              >
                $200–$400/MO · HIGH MARGIN
              </text>

              {/* Collar Clamp */}
              <rect x="1479" y="38" width="16" height="32" rx="4" fill={C.paperWarm} stroke={C.ink} strokeWidth="2.6" />
              {/* Heavy Plate 3 */}
              <rect
                x="1498"
                y="26"
                width="22"
                height="56"
                rx="6"
                fill={rightActive ? C.brass : C.slate}
                stroke={C.ink}
                strokeWidth="2.8"
              />
              {/* Heavy Plate 2 */}
              <rect
                x="1524"
                y="16"
                width="30"
                height="76"
                rx="7"
                fill={rightActive ? C.brassLight : "#2E2E2E"}
                stroke={C.ink}
                strokeWidth="3"
              />
              {/* Heavy Plate 1 (outermost) */}
              <rect
                x="1558"
                y="10"
                width="34"
                height="88"
                rx="8"
                fill={rightActive ? C.brass : C.ink}
                stroke={C.ink}
                strokeWidth="3"
              />
              <line x1="1581" y1="22" x2="1581" y2="86" stroke="rgba(255,253,249,0.32)" strokeWidth="2.5" strokeLinecap="round" />
              {/* Outer bar sleeve cap */}
              <rect x="1592" y="46" width="22" height="16" rx="4" fill="#94A3B8" stroke={C.ink} strokeWidth="2.6" />
            </g>

            {/* CRUSHED / CRACKED OXBLOOD CENTER ZONE */}
            <g>
              {/* Jagged fracture lightning lines flanking the center bar */}
              <path
                d={`M 594 ${(crackY - 14).toFixed(1)} L 604 ${(crackY - 3).toFixed(1)} L 592 ${(crackY + 6).toFixed(1)} L 606 ${(crackY + 18).toFixed(1)}`}
                fill="none"
                stroke={C.oxblood}
                strokeWidth={middleActive ? "3.8" : "2.4"}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={middleActive ? 1 : 0.48}
              />
              <path
                d={`M 1032 ${(crackY - 14).toFixed(1)} L 1022 ${(crackY - 3).toFixed(1)} L 1034 ${(crackY + 6).toFixed(1)} L 1020 ${(crackY + 18).toFixed(1)}`}
                fill="none"
                stroke={C.oxblood}
                strokeWidth={middleActive ? "3.8" : "2.4"}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={middleActive ? 1 : 0.48}
              />

              {/* Center Sagging Oxblood Warning Plaque */}
              <rect
                x="622"
                y={midPillY.toFixed(1)}
                width="382"
                height="58"
                rx="13"
                fill={middleActive ? C.oxblood : "#FBEAEA"}
                stroke={middleActive ? C.ink : C.oxblood}
                strokeWidth="3"
              />
              <text
                x="813"
                y={(midPillY + 25).toFixed(1)}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="17"
                fontWeight="900"
                letterSpacing="0.05em"
                fill={middleActive ? "#FFFDF9" : C.oxblood}
              >
                CRUSHED MIDDLE · $40–$80/MO
              </text>
              <text
                x="813"
                y={(midPillY + 46).toFixed(1)}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="13"
                fontWeight="800"
                letterSpacing="0.06em"
                fill={middleActive ? "rgba(255,253,249,0.90)" : C.oxblood}
              >
                SQUEEZED FROM BOTH ENDS · CRACKING
              </text>
            </g>
          </svg>
        </div>

        {/* Full-Width ThreePinGrid (Pre-Reserved 3 Cards) */}
        <ThreePinGrid
          cards={[
            {
              tag: "LEFT WEIGHT · BUDGET HVLP",
              title: "Planet Fitness",
              desc: "Now $15/mo after 26 yrs at $10. Lean staffing, no pools or saunas, 6,500+ members/club — cheap enough to forget.",
              stat: "$15/MO · 6,500+ / CLUB",
              tone: "forest",
              progress: leftIn,
            },
            {
              tag: "SQUEEZED MIDDLE · DANGER ZONE",
              title: "24 Hour Fitness",
              desc: "Mid-tier chains ($40–$80/mo) hit 2020 bankruptcy and shrank by half — too pricey to ignore, too basic for luxury loyalty.",
              stat: "$40–$80/MO · 2020 BANKRUPT",
              tone: "danger",
              progress: middleIn,
            },
            {
              tag: "RIGHT WEIGHT · LUXURY & BOUTIQUE",
              title: "Equinox & Life Time",
              desc: "High-prestige clubs ($200–$400/mo) charge country-club dues — Life Time earns $2.6B/yr from just 179 clubs.",
              stat: "$200–$400/MO · $2.6B/YR",
              tone: "brass",
              progress: rightIn,
            },
          ]}
        />

        {/* Single Pre-Reserved Bottom Swap Slot: BARBELL MARKET -> WHAT THE BARBELL MEANS */}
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
              acronym="BARBELL MARKET"
              meaning="An industry where profits migrate to the ultra-cheap scale extreme and the ultra-luxury extreme — crushing average mid-tier competitors."
              tone="brass"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHAT THE BARBELL MEANS"
              text="You either win by being cheap enough to forget or prestigious enough to obsess over — average gyms in the middle get crushed."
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
// ACT 6: GymAct6LuxuryFlip ("act-6-luxury-flip")
// Phase A (0s -> fBoutique): Full-width MetricCompareGrid (Budget HVLP vs Luxury Club)
//   + Pre-reserved bottom PlainEnglishDecoder (CUSTOMER LIFETIME VALUE (CLV))
// Phase B (fBoutique -> end): Boutique Studio Unit Math Card with animated FlowArrows
//   + Pre-reserved bottom swap slot revealing WhyItMatteredBar
// ============================================================================
export const GymAct6LuxuryFlip: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFlip = trig(wordTimings, "flip the incentive", fps, 13.5, 0.25);
  const fClv = trig(wordTimings, "customer lifetime value", fps, 24.0, 0.25);
  const fBoutique = trig(wordTimings, "look at boutique studios", fps, 30.5, 0.28);
  const fStep2 = trig(wordTimings, "thirty-five dollars", fps, 36.5, 0.25);
  const fStep3 = trig(wordTimings, "one thousand and fifty", fps, 39.0, 0.25);
  const fSqFt = trig(wordTimings, "explosive revenue", fps, 46.5, 0.25);
  const fWhy = trig(wordTimings, "why does this flip", fps, 50.0, 0.28);

  const isPhaseB = frame >= fBoutique;

  const flipIn = pop(frame, fFlip, fps);
  const clvIn = pop(frame, fClv, fps);
  const boutiqueIn = pop(frame, fBoutique, fps, 138);
  const step2In = pop(frame, fStep2, fps);
  const step3In = pop(frame, fStep3, fps, 160);
  const sqFtIn = pop(frame, fSqFt, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline = !isPhaseB
    ? frame >= fFlip
      ? "Luxury Flips the Incentive: Habit Drives the Margin"
      : "Nobody Forgets a $250 Monthly Gym Charge"
    : frame >= fWhy
    ? "Budget Wins on No-Shows · Luxury Wins on Habits"
    : "Boutique Studio Math: $1,050 in a Single Hour";

  const subline = !isPhaseB
    ? frame >= fFlip
      ? "Instead of hoping you stay on the sofa, top luxury clubs earn 20–30% margins by getting you in 4×/week"
      : "Budget chains rely on silent ghost members — luxury clubs play the exact opposite economic game"
    : frame >= fWhy
    ? "Two opposite incentives competing for the same fitness wallet: passive neglect versus active addiction"
    : "Spinning, Pilates, and bootcamp turn one compact room into explosive revenue per square foot";

  const yearPill = !isPhaseB
    ? frame >= fFlip
      ? "THE INCENTIVE FLIP"
      : "$15 VS $250/MO"
    : frame >= fWhy
    ? "HABIT ECONOMICS"
    : "BOUTIQUE UNIT MATH";

  const boutiqueSteps = [
    {
      kicker: "STEP 01 · SMALL FOOTPRINT",
      title: "1 COMPACT ROOM",
      stat: "30 SPOTS",
      body: "Tight studio layout — zero giant weight floors, pools, or wasted afternoon square footage.",
      accent: C.brass,
      soft: C.brassSoft,
      solid: false,
      progress: 1,
    },
    {
      kicker: "STEP 02 · COACHED CLASS",
      title: "$35 PER CLASS",
      stat: "1 INSTRUCTOR",
      body: "High-energy spinning, Pilates, or bootcamp builds tribe, routine, and repeat bookings.",
      accent: C.ink,
      soft: C.paperWarm,
      solid: false,
      progress: Math.max(0.48, step2In),
    },
    {
      kicker: "STEP 03 · HOURLY GROSS",
      title: "$1,050 / SINGLE HOUR",
      stat: "30 × $35 = $1,050",
      body: "Small real estate multiplied across packed daily sessions yields explosive $/sq ft.",
      accent: C.forest,
      soft: C.forestSoft,
      solid: step3In > 0.15,
      progress: Math.max(0.45, step3In),
    },
  ];

  return (
    <WideMarginalStage
      chapter="06 · HOW LUXURY FLIPS THE MATH"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 24 }}>
          {/* Phase A: Full-width MetricCompareGrid (minHeight 430) */}
          <MetricCompareGrid
            minHeight={430}
            items={[
              {
                tag: "BUDGET HVLP · $15/MO",
                title: "WANTS YOU TO STAY HOME",
                highlight: "GHOST MEMBERS = MARGIN",
                highlightStyle: "pill",
                body: "Low $15 price avoids cancellation pain — business model relies on low attendance and quiet auto-billing.",
                footerPill: "PROFITS WHEN YOU FORGET TO SHOW UP",
                tone: "brass",
                progress: 1,
              },
              {
                tag: "LUXURY CLUB · $250/MO",
                title: "WANTS YOU THERE 4×/WEEK",
                highlight: "HABIT = 20–30% MARGINS",
                highlightStyle: "pill",
                body: "Sticky tribe & weekly routine drive 10–15× monthly revenue and years of customer lifetime value (CLV).",
                footerPill: "PROFITS ONLY WHEN YOU STAY HOOKED",
                tone: "forest",
                progress: Math.max(0.45, flipIn),
              },
            ]}
          />

          {/* Pre-reserved bottom PlainEnglishDecoder (CUSTOMER LIFETIME VALUE) */}
          <div style={{ width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
            <PlainEnglishDecoder
              acronym="CUSTOMER LIFETIME VALUE (CLV)"
              meaning="Total cash one loyal member pays before quitting — at $250/mo, keeping a regular hooked for years multiplies CLV 10–15× over budget dues."
              tone={clvIn > 0.1 ? "forest" : "brass"}
              progress={Math.max(0.78, clvIn)}
              large
            />
          </div>
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.28, boutiqueIn) }}>
          {/* Phase B: Boutique Studio Unit Math Card */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${step3In > 0.15 ? C.forest : C.ink}`,
              padding: "24px 34px",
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
                    letterSpacing: "0.08em",
                  }}
                >
                  BOUTIQUE STUDIO UNIT MATH · SPINNING · PILATES · BOOTCAMP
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
                  How One Compact Studio Prints $1,050 Every Hour
                </div>
              </div>

              <div
                style={{
                  padding: "11px 22px",
                  borderRadius: 12,
                  backgroundColor: step3In > 0.15 ? C.forest : C.paperWarm,
                  color: step3In > 0.15 ? "#FFFDF9" : C.ink,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                30 SPOTS × $35 = $1,050 / HR
              </div>
            </div>

            {/* 3-Step Animated FlowRow with FlowArrows */}
            <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 12 }}>
              {boutiqueSteps.map((step, idx) => (
                <React.Fragment key={step.kicker}>
                  <div
                    style={{
                      flex: 1,
                      minHeight: 248,
                      backgroundColor: step.solid ? C.forest : C.paperWarm,
                      color: step.solid ? "#FFFDF9" : C.ink,
                      border: `3px solid ${step.solid ? C.ink : step.accent}`,
                      borderRadius: 20,
                      padding: "20px 24px",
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
                          color: step.solid ? "rgba(255,253,249,0.88)" : step.accent,
                          letterSpacing: "0.07em",
                        }}
                      >
                        {step.kicker}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_DISPLAY,
                          fontSize: 33,
                          fontWeight: 900,
                          marginTop: 8,
                          lineHeight: 1.12,
                          color: step.solid ? "#FFFDF9" : C.ink,
                        }}
                      >
                        {step.title}
                      </div>
                      <div
                        style={{
                          marginTop: 10,
                          fontSize: 20,
                          fontWeight: 600,
                          lineHeight: 1.35,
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
                        backgroundColor: step.solid ? "rgba(20,20,20,0.28)" : step.soft,
                        border: `2px solid ${step.solid ? "rgba(255,253,249,0.45)" : step.accent}`,
                        fontFamily: FONT_MONO,
                        fontSize: 19,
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
                        label="× $35"
                        sublabel="Per class"
                        tone="brass"
                        progress={Math.max(0.45, step2In)}
                        width={154}
                        large
                      />
                    </div>
                  )}
                  {idx === 1 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow
                        label="= GROSS"
                        sublabel="1 hour"
                        tone="forest"
                        progress={Math.max(0.45, step3In)}
                        width={154}
                        large
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Unit Economics Punchline Footer Strip */}
            <div
              style={{
                padding: "13px 24px",
                borderRadius: 13,
                backgroundColor: sqFtIn > 0.12 ? C.forestSoft : C.paperWarm,
                border: `2.5px solid ${sqFtIn > 0.12 ? C.forest : C.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 900,
                  color: sqFtIn > 0.12 ? C.forest : C.ink,
                  letterSpacing: "0.04em",
                  textAlign: "center",
                }}
              >
                1 INSTRUCTOR · ZERO HUGE WEIGHT FLOORS · EXPLOSIVE $/SQ FT
              </span>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: Revenue/Sq Ft decoder -> WhyItMatteredBar */}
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
                acronym="REVENUE PER SQ FT"
                meaning="How much cash each square foot of rent generates — boutiques beat sprawling gyms by packing $1,050/hr into one tiny room."
                tone="forest"
                progress={1}
                large
              />
            </div>

            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY THIS INCENTIVE FLIP MATTERS"
                text="Budget gyms profit when you stay home, while luxury clubs and boutiques only survive by keeping you hooked on showing up."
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
// ACT 7: GymAct7HiddenProfits ("act-7-hidden-profits")
// Top telemetry header strip + Full-width ThreePinGrid (Annual Fee | Tier Upgrades | Ancillaries)
// + Pre-reserved bottom swap slot (ANCILLARY REVENUE -> WHY THESE QUIET ENGINES MATTER)
// ============================================================================
export const GymAct7HiddenProfits: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEng1 = trig(wordTimings, "annual maintenance", fps, 9.5, 0.25);
  const fEng2 = trig(wordTimings, "tier upgrades", fps, 24.5, 0.25);
  const fEng3 = trig(wordTimings, "in-club ancillaries", fps, 37.5, 0.25);
  const fWhy = trig(wordTimings, "why do these quiet", fps, 46.5, 0.28);

  const eng1In = pop(frame, fEng1, fps);
  const eng2In = pop(frame, fEng2, fps);
  const eng3In = pop(frame, fEng3, fps);
  const whyIn = pop(frame, fWhy, fps);

  const activeCount = (frame >= fEng1 ? 1 : 0) + (frame >= fEng2 ? 1 : 0) + (frame >= fEng3 ? 1 : 0);

  const headline =
    frame >= fWhy
      ? "The Cheap Window Price Is Just the Front Door"
      : frame >= fEng3
      ? "Engine #3: Spas, Cafes & Training = 30%+ of Revenue"
      : frame >= fEng2
      ? "Engine #2: $10 Tier Upsell Boosts Revenue +65%"
      : frame >= fEng1
      ? "Engine #1: One $49 Annual Fee = $318.5K Pure Cash"
      : "The 3 Hidden Profit Engines Behind Gym Margins";

  const subline =
    frame >= fWhy
      ? "Annual fees, tier upgrades, and training packages are what turn a lease into a cash machine"
      : "Even at thriving clubs, base monthly dues often only cover rent and utilities — real profit hides below";

  const yearPill =
    frame >= fWhy
      ? "3 PROFIT ENGINES"
      : frame >= fEng3
      ? "30%+ ANCILLARIES"
      : frame >= fEng2
      ? "+65% UPSELL"
      : frame >= fEng1
      ? "+$318.5K ANNUAL FEE"
      : "FORENSIC P&L";

  return (
    <WideMarginalStage
      chapter="07 · THE HIDDEN PROFIT ENGINES"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 18 }}>
        {/* Top Telemetry Header Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            border: `3px solid ${activeCount === 3 ? C.forest : C.ink}`,
            padding: "16px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 10,
                backgroundColor: C.ink,
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: "0.07em",
                whiteSpace: "nowrap",
              }}
            >
              CLUB P&amp;L REALITY
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 21,
                fontWeight: 900,
                color: C.ink,
                letterSpacing: "0.03em",
              }}
            >
              HEADLINE MONTHLY DUES PAY THE LEASE · THE REAL MARGIN HIDES BELOW
            </span>
          </div>

          <span
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: activeCount === 3 ? C.forest : activeCount > 0 ? C.brass : C.paperWarm,
              color: activeCount > 0 ? "#FFFDF9" : C.muted,
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 900,
              letterSpacing: "0.05em",
              whiteSpace: "nowrap",
            }}
          >
            {activeCount === 0 ? "3 QUIET LINES" : `${activeCount} / 3 ENGINES LIT`}
          </span>
        </div>

        {/* Full-Width ThreePinGrid (Pre-Reserved 3 Cards) */}
        <ThreePinGrid
          cards={[
            {
              tag: "ENGINE 01 · ONCE A YEAR",
              title: "Annual Maintenance Fee",
              desc: "An overlooked $49 charge billed once a year to every member — drops near-pure annual cash straight to profit.",
              stat: "$49 × 6,500 = $318,500",
              tone: "forest",
              progress: eng1In,
            },
            {
              tag: "ENGINE 02 · TIER UPGRADES",
              title: "Premium Card Upsell",
              desc: "Massage chairs, tanning, and guest passes cost pennies to serve while lifting revenue per member by +65%.",
              stat: "$15 → $25/MO (+65% REV)",
              tone: "brass",
              progress: eng2In,
            },
            {
              tag: "ENGINE 03 · IN-CLUB EXTRAS",
              title: "Ancillary Services",
              desc: "Personal training, spas, childcare, and cafes power high-margin add-on sales at premier clubs like Life Time.",
              stat: "30%+ OF REVENUE",
              tone: "danger",
              progress: eng3In,
            },
          ]}
        />

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight 122) */}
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
              acronym="ANCILLARY REVENUE"
              meaning="High-margin add-on income outside the advertised monthly rate — annual fees, card upgrades, personal training, spas, and cafes."
              tone="forest"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THESE QUIET ENGINES MATTER"
              text="The cheap sign on the window is just the front door — annual fees, tier upgrades, and training packages turn a lease into a cash machine."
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
// ACT 8: GymAct8FranchiseSecret ("act-8-franchise-secret")
// Top banner strip + Wide Franchise Cash & Risk Flow Card (Franchisees vs Corporate HQ
// joined by animated FlowArrow) + Pre-reserved bottom swap slot (minHeight 122)
// ============================================================================
export const GymAct8FranchiseSecret: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNinety = trig(wordTimings, "over ninety percent", fps, 8.0, 0.25);
  const fRisk = trig(wordTimings, "buildout capital", fps, 15.5, 0.25);
  const fUpfront = trig(wordTimings, "upfront franchise fees", fps, 24.5, 0.25);
  const fRoyalty = trig(wordTimings, "seven percent royalty", fps, 27.5, 0.25);
  const fEquip = trig(wordTimings, "mandatory equipment", fps, 36.0, 0.25);
  const fWhy = trig(wordTimings, "why is franchising", fps, 45.5, 0.28);

  const ninetyIn = pop(frame, fNinety, fps);
  const riskIn = pop(frame, fRisk, fps);
  const upfrontIn = pop(frame, fUpfront, fps);
  const royaltyIn = pop(frame, fRoyalty, fps, 158);
  const equipIn = pop(frame, fEquip, fps, 162);
  const whyIn = pop(frame, fWhy, fps);

  const bannerActive = ninetyIn > 0.1;

  const headline =
    frame >= fWhy
      ? "Franchisees Hold the Risk · HQ Collects the Cash"
      : frame >= fEquip
      ? "The Sleeper Profit Engine: Mandatory Equipment Sales"
      : frame >= fRoyalty
      ? "Corporate Takes 7% Off Every Monthly Draft"
      : frame >= fNinety
      ? "Planet Fitness Barely Owns Its Own Gyms"
      : "The Franchise Machine: Who Carries the Risk?";

  const subline =
    frame >= fWhy
      ? "Selling the brand, collecting royalties, and supplying machines creates scalable high-margin cash flow"
      : "Giant chains offload multimillion-dollar buildouts and 10-year leases onto independent local operators";

  const yearPill =
    frame >= fWhy
      ? "ASSET-LIGHT HACK"
      : frame >= fEquip
      ? "5–9 YR GEAR REFRESH"
      : frame >= fRoyalty
      ? "7% MONTHLY ROYALTY"
      : frame >= fNinety
      ? "90%+ FRANCHISED"
      : "CORPORATE TWIST";

  const riskRows = [
    {
      label: "BUILDOUT CAPITAL",
      detail: "Funds construction, HVAC & full club build",
      stat: "$1.3M – $5.4M",
      accent: C.oxblood,
      active: riskIn > 0.1,
    },
    {
      label: "COMMERCIAL LEASES",
      detail: "Signs long-term landlord obligations",
      stat: "10-YEAR LEASES",
      accent: C.brass,
      active: riskIn > 0.1,
    },
    {
      label: "LOCAL OPERATIONS",
      detail: "Carries club payroll, repairs & daily upkeep",
      stat: "LOCAL RISK",
      accent: C.oxblood,
      active: riskIn > 0.1,
    },
  ];

  const hqStreams = [
    {
      num: "01",
      title: "UPFRONT FRANCHISE FEES",
      detail: "Paid to corporate before a single club door opens",
      badge: "DAY-1 CASH",
      accent: C.forest,
      soft: C.forestSoft,
      solid: false,
      progress: upfrontIn,
    },
    {
      num: "02",
      title: "7% MONTHLY ROYALTY + AD FEES",
      detail: "Steady automatic cut off every member's monthly draft",
      badge: "7% RECURRING",
      accent: C.forest,
      soft: C.forestSoft,
      solid: royaltyIn > 0.15,
      progress: royaltyIn,
    },
    {
      num: "03",
      title: "MANDATORY EQUIPMENT SALES",
      detail: "Franchisees buy branded gear from HQ on a refresh cycle",
      badge: "5–9 YR REFRESH!",
      accent: C.brass,
      soft: C.brassSoft,
      solid: equipIn > 0.15,
      progress: equipIn,
    },
  ];

  return (
    <WideMarginalStage
      chapter="08 · THE FRANCHISE MACHINE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 18 }}>
        {/* Top Banner Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            backgroundColor: bannerActive ? C.forest : C.paperWarm,
            color: bannerActive ? "#FFFDF9" : C.ink,
            border: `3px solid ${C.ink}`,
            padding: "16px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            transform: `translateY(${interpolate(ninetyIn, [0, 1], [6, 0]).toFixed(1)}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                padding: "8px 16px",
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
              CORPORATE TWIST
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                color: bannerActive ? "#FFFDF9" : C.ink,
                letterSpacing: "0.03em",
              }}
            >
              PLANET FITNESS · ~2,700+ CLUBS · OVER 90% OWNED BY FRANCHISEES
            </span>
          </div>

          <span
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              backgroundColor: bannerActive ? C.brass : C.card,
              color: bannerActive ? "#FFFDF9" : C.muted,
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 900,
              whiteSpace: "nowrap",
            }}
          >
            &lt;10% CORP-OWNED
          </span>
        </div>

        {/* Wide Franchise Cash & Risk Flow Card (Left Franchisees -> FlowArrow -> Right Corporate HQ) */}
        <div style={{ width: "100%", display: "flex", alignItems: "stretch", gap: 18 }}>
          {/* LEFT CARD: INDEPENDENT FRANCHISEES · CARRY THE RISK */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 0.94,
              border: `3.5px solid ${C.oxblood}`,
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              opacity: Math.max(0.62, ninetyIn),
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
                }}
              >
                INDEPENDENT FRANCHISEES · CARRY THE RISK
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
                Capital-Heavy Local Burden
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {riskRows.map((row) => (
                <div
                  key={row.label}
                  style={{
                    borderRadius: 14,
                    padding: "13px 18px",
                    backgroundColor: row.active ? C.paperWarm : C.paper,
                    border: `2.5px solid ${row.active ? row.accent : C.border}`,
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
                    <div style={{ fontSize: 18, fontWeight: 600, color: C.muted, marginTop: 2 }}>
                      {row.detail}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: 10,
                      backgroundColor: row.active ? row.accent : C.card,
                      color: row.active ? "#FFFDF9" : row.accent,
                      border: `2px solid ${row.active ? C.ink : row.accent}`,
                      fontFamily: FONT_MONO,
                      fontSize: 17,
                      fontWeight: 900,
                      whiteSpace: "nowrap",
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
                backgroundColor: C.oxbloodSoft,
                border: `2.5px solid ${C.oxblood}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                color: C.oxblood,
                textAlign: "center",
                letterSpacing: "0.04em",
              }}
            >
              REAL-ESTATE DEBT STAYS ON FRANCHISEES
            </div>
          </div>

          {/* CENTER ANIMATED FLOW ARROW CONNECTOR */}
          <div
            style={{
              width: 196,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <FlowArrow
              label="CASH FLOWS UP"
              sublabel="3 Asset-Light Streams"
              tone="forest"
              progress={Math.max(0.45, upfrontIn)}
              width={196}
              large
            />
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: C.oxbloodSoft,
                border: `2px solid ${C.oxblood}`,
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 900,
                color: C.oxblood,
                textAlign: "center",
                letterSpacing: "0.05em",
                opacity: Math.max(0.45, riskIn),
              }}
            >
              RISK STAYS LOCAL
            </div>
          </div>

          {/* RIGHT CARD: CORPORATE HQ · ASSET-LIGHT CASH MACHINE */}
          <div
            style={{
              ...SHADOW_CARD,
              flex: 1.12,
              border: `3.5px solid ${C.forest}`,
              padding: "24px 28px",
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
                  color: C.forest,
                  letterSpacing: "0.06em",
                }}
              >
                CORPORATE HQ · ASSET-LIGHT CASH MACHINE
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
                Collects 3 Low-Risk Cash Streams
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {hqStreams.map((stream) => {
                const p = Math.max(0.35, stream.progress);
                const bg = stream.solid ? stream.accent : stream.progress > 0.1 ? stream.soft : C.paper;
                const borderCol = stream.solid ? C.ink : stream.progress > 0.1 ? stream.accent : C.border;
                return (
                  <div
                    key={stream.num}
                    style={{
                      borderRadius: 14,
                      padding: "13px 18px",
                      backgroundColor: bg,
                      color: stream.solid ? "#FFFDF9" : C.ink,
                      border: `2.5px solid ${borderCol}`,
                      boxShadow: stream.solid ? "5px 5px 0 rgba(20,20,20,0.14)" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 14,
                      opacity: p,
                      transform: `translateX(${interpolate(clamp01(stream.progress), [0, 1], [14, 0]).toFixed(1)}px)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 10,
                          backgroundColor: stream.solid ? "rgba(20,20,20,0.28)" : stream.accent,
                          color: "#FFFDF9",
                          border: `2px solid ${stream.solid ? "rgba(255,253,249,0.45)" : C.ink}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: FONT_MONO,
                          fontSize: 16,
                          fontWeight: 900,
                          flexShrink: 0,
                        }}
                      >
                        {stream.num}
                      </span>
                      <div>
                        <div
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 17,
                            fontWeight: 900,
                            color: stream.solid ? "#FFFDF9" : C.ink,
                            letterSpacing: "0.03em",
                          }}
                        >
                          {stream.title}
                        </div>
                        <div
                          style={{
                            fontSize: 17,
                            fontWeight: 600,
                            color: stream.solid ? "rgba(255,253,249,0.92)" : C.muted,
                            marginTop: 2,
                          }}
                        >
                          {stream.detail}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: "8px 14px",
                        borderRadius: 10,
                        backgroundColor: stream.solid ? "rgba(20,20,20,0.28)" : C.card,
                        color: stream.solid ? "#FFFDF9" : stream.accent,
                        border: `2px solid ${stream.solid ? "rgba(255,253,249,0.48)" : stream.accent}`,
                        fontFamily: FONT_MONO,
                        fontSize: 16,
                        fontWeight: 900,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {stream.badge}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "12px 18px",
                borderRadius: 12,
                backgroundColor: C.forest,
                color: "#FFFDF9",
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                textAlign: "center",
                letterSpacing: "0.04em",
              }}
            >
              HIGH-MARGIN, SCALABLE CORPORATE CASH FLOW
            </div>
          </div>
        </div>

        {/* Single Pre-Reserved Bottom Swap Slot (minHeight 122) */}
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
              acronym="ASSET-LIGHT FRANCHISING"
              meaning="Offloading multimillion-dollar gym buildouts and 10-year leases to franchisees while corporate collects royalties and equipment sales."
              tone="forest"
              progress={1}
              large
            />
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY FRANCHISING IS THE ULTIMATE HACK"
              text="Running one club is capital-heavy and risky, whereas selling the brand, collecting 7% royalties, and supplying machines builds scalable cash flow."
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
