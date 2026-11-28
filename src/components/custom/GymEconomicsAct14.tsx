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
// ACT 1: GymAct1Paradox ("act-1-paradox")
// Phase A: 6,500 Members vs 300 Legal Capacity + Airlines/Restaurants vs Gyms Banner
// Phase B: 60% Sleeping Members vs 40% Active Regulars BlockSlicerCard + Subsidy Readout + Swap Slot
// ============================================================================
export const GymAct1Paradox: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThreeHundred = trig(wordTimings, "three hundred", fps, 6.8, 0.25);
  const fAirline = trig(wordTimings, "airline oversells", fps, 12.2, 0.25);
  const fTwoThousand = trig(wordTimings, "two thousand percent", fps, 22.8, 0.25);
  const fSecret = trig(wordTimings, "the secret is", fps, 27.5, 0.28);
  const fSixty = trig(wordTimings, "sixty percent", fps, 29.8, 0.25);
  const fRarest = trig(wordTimings, "rarest businesses", fps, 36.8, 0.25);
  const fMeans = trig(wordTimings, "what does that mean", fps, 46.5, 0.28);

  const isPhaseB = frame >= fSecret;
  const capIn = pop(frame, fThreeHundred, fps);
  const airlineIn = pop(frame, fAirline, fps);
  const twoThousandIn = pop(frame, fTwoThousand, fps);
  const phaseBIn = pop(frame, fSecret, fps, 136);
  const sixtyIn = pop(frame, fSixty, fps);
  const rarestIn = pop(frame, fRarest, fps);
  const meansIn = pop(frame, fMeans, fps);

  const headline = !isPhaseB
    ? frame >= fTwoThousand
      ? "2,000% Overbooked — Yet Half Empty on Tuesday"
      : "6,500 Memberships for a 300-Person Building"
    : frame >= fMeans
    ? "Sleeping Members Subsidize the Cheap Price for Regulars"
    : frame >= fRarest
    ? "The Best Customer Pays Every Month and Never Shows Up"
    : "The Secret: 60% Never Visit Even Once in 30 Days";

  const subline = !isPhaseB
    ? "How can a single budget gym sell 21× its legal floor capacity without descending into chaos?"
    : frame >= fMeans
    ? "Silent members on their sofas quietly fund the weights, racks, and low dues for active lifters"
    : "Six out of ten paying subscribers stay home — turning oversubscription into the entire business model";

  const yearPill = !isPhaseB
    ? frame >= fTwoThousand
      ? "2,000% OVERBOOKED"
      : "21× CAPACITY"
    : frame >= fMeans
    ? "QUIET SUBSIDY"
    : "60% SLEEPING";

  const hideIdleSlot = Math.max(rarestIn, meansIn);

  const memberBlocks = Array.from({ length: 10 }, (_, idx) => {
    const isSleeping = idx < 6;
    if (isSleeping) {
      return {
        label: "SLEEP 10%",
        bg: sixtyIn > 0.2 ? C.brass : C.paperWarm,
        textColor: sixtyIn > 0.2 ? "#FFFDF9" : C.muted,
        borderColor: C.ink,
      };
    }
    return {
      label: "ACTIVE 10%",
      bg: C.forest,
      textColor: "#FFFDF9",
      borderColor: C.ink,
    };
  });

  return (
    <WideMarginalStage
      chapter="01 · THE 21× OVERSELL PARADOX"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 26 }}>
          <MetricCompareGrid
            minHeight={430}
            items={[
              {
                tag: "MEMBERSHIPS SOLD PER CLUB",
                title: "6,500 Members",
                highlight: "21× PHYSICAL CAPACITY",
                highlightStyle: "stat",
                body: "A single budget gym routinely sells over six thousand five hundred monthly memberships on one neighborhood floor.",
                footerPill: "MONTHLY DUES · BILLING EVERY 30 DAYS",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "BUILDING LEGAL CAPACITY",
                title: "300 People Max",
                highlight: "2,000%+ OVERBOOKED",
                highlightStyle: "stat",
                body: "Fire code caps the building at just 300 bodies at once — yet big-box clubs still feel half-empty on Tuesday afternoon.",
                footerPill: "21.6× MORE MEMBERS THAN FLOOR SPOTS",
                tone: "danger",
                progress: Math.max(0.55, capIn),
              },
            ]}
          />

          <HeroBannerCard
            kicker="AIRLINES: 5% OVERBOOKED → CHAOS   ·   RESTAURANTS: 20% → WALKOUTS"
            headline={
              twoThousandIn > 0.2
                ? "Big-Box Gyms: 2,000% Overbooked → Half Empty"
                : "Airlines Chaos at 5% · Restaurants Walkouts at 20%"
            }
            idleHeadline="Airlines Chaos at 5% · Restaurants Walkouts at 20%"
            badge={twoThousandIn > 0.2 ? "2,000% → HALF EMPTY" : "5%–20% = MELTDOWN"}
            idleBadge="5%–20% = MELTDOWN"
            tone={twoThousandIn > 0.2 ? "forest" : "brass"}
            progress={airlineIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 20, opacity: Math.max(0.25, phaseBIn) }}>
          <BlockSlicerCard
            title="30-DAY ATTENDANCE SPLIT · EVERY 10 PAYING MEMBERS"
            headline="60% Sleeping Members Fund 40% Active Regulars"
            rightBadge="60% NEVER VISIT IN 30 DAYS"
            rightTone="brass"
            blockHeight={82}
            blocks={memberBlocks}
            footer={
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                <span style={{ color: C.brass }}>
                  6 BLOCKS (60%) · SLEEPING MEMBERS · NEVER VISIT IN 30 DAYS
                </span>
                <span style={{ color: C.forest }}>
                  4 BLOCKS (40%) · ACTIVE REGULARS · LIFTING WEIGHTS
                </span>
              </div>
            }
          />

          {/* Side-by-Side Subsidy Readout */}
          <div style={{ width: "100%", display: "flex", alignItems: "stretch", gap: 20 }}>
            <div
              style={{
                ...SHADOW_CARD,
                flex: 1,
                border: `3.5px solid ${sixtyIn > 0.2 ? C.brass : C.ink}`,
                backgroundColor: sixtyIn > 0.2 ? C.brassSoft : C.card,
                padding: "20px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.brass, letterSpacing: "0.07em" }}>
                  60% · SLEEPING MEMBERS
                </span>
                <span
                  style={{
                    padding: "5px 14px",
                    borderRadius: 9,
                    backgroundColor: C.brass,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                  }}
                >
                  ZERO FLOOR WEAR
                </span>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                Pay Every Month From the Sofa
              </div>
              <div style={{ fontSize: 21, color: C.muted, fontWeight: 600, marginTop: 6, lineHeight: 1.34 }}>
                The rarest customer on Earth: billed every 30 days while taking up zero treadmills or squat racks.
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center" }}>
              <FlowArrow
                label="SUBSIDIZE"
                sublabel="cheap monthly price"
                tone="brass"
                progress={Math.max(0.45, sixtyIn)}
                width={204}
                large
              />
            </div>

            <div
              style={{
                ...SHADOW_CARD,
                flex: 1,
                border: `3.5px solid ${C.forest}`,
                backgroundColor: C.forestSoft,
                padding: "20px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.forest, letterSpacing: "0.07em" }}>
                  40% · ACTIVE REGULARS
                </span>
                <span
                  style={{
                    padding: "5px 14px",
                    borderRadius: 9,
                    backgroundColor: C.forest,
                    color: "#FFFDF9",
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                  }}
                >
                  BARGAIN DUES
                </span>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                Lift Weights at a Subsidized Rate
              </div>
              <div style={{ fontSize: 21, color: C.muted, fontWeight: 600, marginTop: 6, lineHeight: 1.34 }}>
                Regulars get full commercial gear and open space far below true cost — paid for by no-shows.
              </div>
            </div>
          </div>

          {/* Single pre-reserved bottom swap slot: hint -> OVERSUBSCRIPTION decoder -> WhyItMatteredBar */}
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
                  THE BUDGET GYM PARADOX
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Selling 21× physical capacity only works when 60% of members stay home
                </span>
              </div>
            )}

            {meansIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  opacity: clamp01(1 - meansIn * 2.2),
                  zIndex: 1,
                }}
              >
                <PlainEnglishDecoder
                  acronym="OVERSUBSCRIPTION"
                  meaning="Selling far more memberships than a building can hold — relying on most paying customers never showing up."
                  tone="brass"
                  progress={rarestIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT THAT MEANS"
                text="Those silent sleeping members on their sofas are quietly subsidizing the cheap monthly price for the regulars who actually lift the weights."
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
// ACT 2: GymAct2FixedCosts ("act-2-fixed-costs")
// IronOak Gym Storefront Header Strip + ThreePinGrid (Capex, Monthly Fixed, Empty-Room Trap)
// + Single pre-reserved bottom swap slot: FIXED COSTS decoder -> WhyItMatteredBar
// ============================================================================
export const GymAct2FixedCosts: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fIronOak = trig(wordTimings, "ironoak gym", fps, 2.5, 0.25);
  const fCapex = trig(wordTimings, "one point five", fps, 11.2, 0.25);
  const fSeventy = trig(wordTimings, "seventy percent", fps, 21.8, 0.25);
  const fFixedCosts = trig(wordTimings, "fixed costs", fps, 24.0, 0.25);
  const fTrap = trig(wordTimings, "here is the trap", fps, 31.2, 0.25);
  const fWhy = trig(wordTimings, "why does this cost", fps, 41.0, 0.28);

  const ironOakIn = pop(frame, fIronOak, fps);
  const capexIn = pop(frame, fCapex, fps);
  const seventyIn = pop(frame, fSeventy, fps);
  const fixedCostsIn = pop(frame, fFixedCosts, fps);
  const trapIn = pop(frame, fTrap, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "Drop-Ins Can't Pay a $40,000 Monthly Fixed Bill"
      : frame >= fTrap
      ? "The Trap: $40,000 Is Due Whether 500 Visit or Zero"
      : frame >= fSeventy
      ? "70% of Monthly Operating Bills Are Locked Fixed Costs"
      : "Meet IronOak Gym: Giant Upfront Check, Heavy Fixed Bills";

  const subline =
    frame >= fWhy
      ? "Because costs stay locked on the 1st of every month, gyms desperately rely on recurring subscriptions"
      : "Before selling a single membership, a neighborhood club writes millions in buildout and equipment checks";

  const yearPill =
    frame >= fTrap
      ? "DUE ON THE 1ST"
      : frame >= fSeventy
      ? "70% FIXED COSTS"
      : "IRONOAK GYM";

  const hideIdleSlot = Math.max(fixedCostsIn, whyIn);

  return (
    <WideMarginalStage
      chapter="02 · THE FIXED-COST TRAP"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 22 }}>
        {/* IronOak Gym Live Storefront Header Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            padding: "14px 28px",
            border: `3px solid ${trapIn > 0.2 ? C.oxblood : ironOakIn > 0.2 ? C.forest : C.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="58" height="54" viewBox="0 0 58 54" style={{ flexShrink: 0 }}>
              <rect
                x="4"
                y="8"
                width="50"
                height="40"
                rx="8"
                fill={C.forest}
                stroke={C.ink}
                strokeWidth="3"
              />
              {/* Crisp dumbbell icon */}
              <rect x="11" y="20" width="6" height="16" rx="2" fill={C.brassLight} stroke={C.ink} strokeWidth="2" />
              <rect x="41" y="20" width="6" height="16" rx="2" fill={C.brassLight} stroke={C.ink} strokeWidth="2" />
              <rect x="17" y="25" width="24" height="6" rx="2" fill="#FFFDF9" stroke={C.ink} strokeWidth="2" />
            </svg>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                IRONOAK GYM · NEW NEIGHBORHOOD CLUB
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                Real Bills Behind Opening the Doors
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: 12,
                backgroundColor: capexIn > 0.2 ? C.brass : C.paperWarm,
                color: capexIn > 0.2 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              $1.5M–$3.0M UPFRONT BUILDOUT
            </div>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: 12,
                backgroundColor: C.paperWarm,
                color: C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              TREADMILLS: $5K–$12K EACH
            </div>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: 12,
                backgroundColor: seventyIn > 0.2 ? C.oxblood : C.paperWarm,
                color: seventyIn > 0.2 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              70% FIXED COSTS
            </div>
          </div>
        </div>

        {/* Full-Width 3-Card Cost Breakdown Grid */}
        <ThreePinGrid
          cards={[
            {
              tag: "UPFRONT CAPEX",
              title: "Buildout & Gear",
              desc: "Lease buildout, commercial plumbing & HVAC, plus heavy-duty treadmills and weight racks costing $5K–$12K each.",
              stat: "$1.5M – $3.0M",
              tone: "brass",
              progress: capexIn,
            },
            {
              tag: "70% OF MONTHLY BILLS",
              title: "Monthly Fixed Costs",
              desc: "Rent, base payroll, cleaning, utilities, insurance, and equipment loans — repeating every single month.",
              stat: "$40,000 / MONTH",
              tone: "forest",
              progress: seventyIn,
            },
            {
              tag: "THE EMPTY-ROOM TRAP",
              title: "Zero-Visitor Reality",
              desc: "That $40,000 bill arrives on the 1st whether 500 people work out all day or zero walk through the front door.",
              stat: "DUE ON THE 1ST",
              tone: "danger",
              progress: trapIn,
            },
          ]}
        />

        {/* Single pre-reserved bottom swap slot: hint -> FIXED COSTS decoder -> WhyItMatteredBar */}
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
              <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                IRONOAK GYM LEDGER · MONTH 01
              </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                Millions upfront + $40,000 in monthly fixed bills before member #1 signs up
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
                acronym="FIXED COSTS"
                meaning="Bills like rent, base payroll, insurance, utilities, and equipment loans that stay locked whether 500 members visit or zero."
                tone="brass"
                progress={fixedCostsIn}
                large
              />
            </div>
          )}

          <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THIS COST STRUCTURE MATTERS"
              text="A gym can't survive on casual drop-ins — it desperately needs predictable monthly subscriptions just to pay the landlord."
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
// ACT 3: GymAct3OperatingLeverage ("act-3-operating-leverage")
// Phase A: IronOak Unit Economics + Members #1-#1,000 vs Break-Even Wall + OPERATING LEVERAGE decoder
// Phase B: Custom Editorial SVG Break-Even & Operating Leverage Chart + 3-Card Ledger + Takeaway
// ============================================================================
export const GymAct3OperatingLeverage: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fMembersOne = trig(wordTimings, "members one through", fps, 10.5, 0.25);
  const fBreakevenWall = trig(wordTimings, "break-even wall", fps, 19.2, 0.25);
  const fNowSign = trig(wordTimings, "now sign up", fps, 21.5, 0.28);
  const fThreeDollars = trig(wordTimings, "three dollars", fps, 31.2, 0.25);
  const fNinety = trig(wordTimings, "ninety percent", fps, 33.4, 0.25);
  const fCutsBoth = trig(wordTimings, "cuts both ways", fps, 43.2, 0.25);
  const fMeans = trig(wordTimings, "what does that mean", fps, 49.8, 0.28);

  const isPhaseB = frame >= fNowSign;
  const membersOneIn = pop(frame, fMembersOne, fps);
  const wallIn = pop(frame, fBreakevenWall, fps);
  const phaseBIn = pop(frame, fNowSign, fps, 136);
  const chartDraw = easeInOut(frame, fNowSign, 30);
  const threeIn = pop(frame, fThreeDollars, fps);
  const ninetyIn = pop(frame, fNinety, fps);
  const cutsBothIn = pop(frame, fCutsBoth, fps);
  const meansIn = pop(frame, fMeans, fps);

  const headline = !isPhaseB
    ? frame >= fBreakevenWall
      ? "1,000 Members Is the Break-Even Wall ($0 Profit)"
      : "Operating Leverage: First 1,000 Members Only Pay the Bills"
    : frame >= fMeans
    ? "Past Break-Even, Passive Members Feel Like Printing Money"
    : frame >= fCutsBoth
    ? "Leverage Cuts Both Ways: −25% Members → Losses"
    : "Past 1,000 Members, Over 90% Drops Straight Into Profit";

  const subline = !isPhaseB
    ? "At $40/month against a $40,000 fixed bill, every dollar up to member #1,000 feeds rent, staff, and power"
    : frame >= fCutsBoth
    ? "High fixed costs supercharge profits on the way up — and crush margins just as fast in a downturn"
    : "Each extra member costs only ~$3/month in water and wear, turning the next 1,000 into +$37,000/month";

  const yearPill = !isPhaseB
    ? "BREAK-EVEN: 1,000"
    : frame >= fCutsBoth
    ? "DOWNSIDE RISK"
    : "90%+ MARGIN";

  // SVG Break-Even & Operating Leverage Coordinates (viewBox 0 0 760 250)
  // X-Axis (Members): 0 -> 104, 500 -> 248, 750 -> 320, 1000 -> 392, 1500 -> 536, 2000 -> 680
  // Y-Axis (Profit/Mo): +$40K -> 32, +$37K -> 38.3, $0 -> 116, -$20K -> 158, -$40K -> 200
  const lossSegEndX = interpolate(chartDraw, [0, 0.48], [104, 392], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lossSegEndY = interpolate(chartDraw, [0, 0.48], [200, 116], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const profitProgress = clamp01((chartDraw - 0.45) / 0.55);
  const profitSegEndX = interpolate(profitProgress, [0, 1], [392, 680], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const profitSegEndY = interpolate(profitProgress, [0, 1], [116, 38.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <WideMarginalStage
      chapter="03 · OPERATING LEVERAGE"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* IronOak Unit-Economics Header Strip */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3px solid ${wallIn > 0.2 ? C.oxblood : C.ink}`,
              borderRadius: 18,
              padding: "16px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                IRONOAK GYM · MONTHLY UNIT ECONOMICS
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 31, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                Fixed Monthly Bills vs. $40 Subscriptions
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: C.forestSoft,
                  border: `2.5px solid ${C.forest}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.forest,
                }}
              >
                $40/MO DUES
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: C.brassSoft,
                  border: `2.5px solid ${C.brass}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.brass,
                }}
              >
                $40,000/MO FIXED BILL
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: wallIn > 0.2 ? C.oxblood : C.ink,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                BREAK-EVEN = 1,000 MEMBERS
              </div>
            </div>
          </div>

          <MetricCompareGrid
            minHeight={390}
            items={[
              {
                tag: "MEMBERS #1 → #1,000",
                title: "$40,000 Rev → $0 Profit",
                highlight: "1,000 × $40 = $40,000",
                highlightStyle: "pill",
                body: "The first thousand subscribers bring in $40,000 a month — and every single dollar feeds the landlord, staff, and electricity.",
                footerPill: "100% CONSUMED BY FIXED OVERHEAD",
                tone: "brass",
                progress: Math.max(0.55, membersOneIn),
              },
              {
                tag: "THE BREAK-EVEN WALL",
                title: "1,000 Members Needed",
                highlight: "ZERO PROFIT UNTIL #1,001",
                highlightStyle: "pill",
                body: "IronOak must recruit and retain a full thousand paying members just to stand still — before earning one dollar of profit.",
                footerPill: "BELOW 1,000 MEMBERS = MONTHLY LOSSES",
                tone: "danger",
                progress: Math.max(0.45, wallIn),
              },
            ]}
          />

          <PlainEnglishDecoder
            acronym="OPERATING LEVERAGE"
            meaning="High fixed costs + tiny variable cost per extra customer: hard to reach break-even, then explosive profit margins once you cross the wall."
            tone="forest"
            progress={1}
            large
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Main Break-Even & Operating Leverage Chart + Right 3-Card Ledger */}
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
            {/* Left: Fixed-Aspect Editorial SVG Break-Even & Operating Leverage Chart */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    IRONOAK GYM · $40/MO DUES · $40K FIXED BILL · $3/MO MARGINAL COST
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                    Break-Even &amp; Operating Leverage Curve
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 10,
                    backgroundColor: cutsBothIn > 0.2 ? C.oxblood : ninetyIn > 0.2 ? C.forest : C.brass,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                  }}
                >
                  {cutsBothIn > 0.2
                    ? "CUTS BOTH WAYS"
                    : ninetyIn > 0.2
                    ? "90%+ MARGIN PAST 1,000"
                    : "BREAK-EVEN: 1,000"}
                </div>
              </div>

              <svg width="1020" height="336" viewBox="0 0 760 250">
                {/* Horizontal Gridlines */}
                <line x1="92" y1="38.3" x2="704" y2="38.3" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />
                <line x1="92" y1="74" x2="704" y2="74" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="92" y1="158" x2="704" y2="158" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="92" y1="200" x2="704" y2="200" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />

                {/* Shaded Red Loss Zone (0 -> 1,000) & Green Profit Zone (1,000 -> 2,000) */}
                <polygon
                  points="104,116 392,116 104,200"
                  fill="rgba(185, 28, 28, 0.12)"
                  opacity={clamp01(chartDraw * 2)}
                />
                <polygon
                  points="392,116 680,116 680,38.3"
                  fill="rgba(15, 61, 46, 0.14)"
                  opacity={profitProgress}
                />

                {/* Axes & Dashed Zero Break-Even Line */}
                <line x1="92" y1="20" x2="92" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="92" y1="212" x2="704" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="92" y1="116" x2="704" y2="116" stroke={C.ink} strokeWidth="2" strokeDasharray="6 5" />

                {/* Vertical Break-Even Wall Guide (1,000 Members at x=392) */}
                <line x1="392" y1="24" x2="392" y2="212" stroke={C.brass} strokeWidth="2" strokeDasharray="5 5" />

                {/* Y-Axis Labels */}
                <text x="84" y="42" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>+$37K</text>
                <text x="84" y="78" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>+$20K</text>
                <text x="84" y="120" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>$0</text>
                <text x="84" y="162" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>−$20K</text>
                <text x="84" y="204" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>−$40K</text>

                {/* X-Axis Ticks & Labels */}
                <line x1="104" y1="212" x2="104" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="104" y="231" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.oxblood}>0 MEMBERS</text>

                <line x1="392" y1="212" x2="392" y2="218" stroke={C.brass} strokeWidth="2.5" />
                <text x="392" y="231" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.brass}>1,000 BREAK-EVEN</text>

                <line x1="680" y1="212" x2="680" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="680" y="231" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill={C.forest}>2,000 MEMBERS</text>

                <text x="248" y="246" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted} letterSpacing="0.8">
                  LOSS ZONE (UNDER 1,000)
                </text>
                <text x="536" y="246" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.forest} letterSpacing="0.8">
                  PROFIT ENGINE (90%+ INCREMENTAL MARGIN)
                </text>

                {/* Red Loss Segment (0 -> 1,000) */}
                <line
                  x1="104"
                  y1="200"
                  x2={lossSegEndX.toFixed(1)}
                  y2={lossSegEndY.toFixed(1)}
                  stroke={C.oxblood}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />

                {/* Green Profit Segment (1,000 -> 2,000) */}
                {profitProgress > 0.01 && (
                  <line
                    x1="392"
                    y1="116"
                    x2={profitSegEndX.toFixed(1)}
                    y2={profitSegEndY.toFixed(1)}
                    stroke={C.forest}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                )}

                {/* 0 Members Fixed Loss Callout (top-left clear space) */}
                <g opacity={clamp01(chartDraw * 2)}>
                  <line x1="112" y1="46" x2="104" y2="192" stroke={C.oxblood} strokeWidth="2" strokeDasharray="4 4" />
                  <rect x="102" y="14" width="186" height="32" rx="8" fill={C.oxblood} stroke={C.ink} strokeWidth="2" />
                  <text x="195" y="35" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="900" fill="#FFFDF9">
                    0 MEMBERS: −$40K LOSS
                  </text>
                  <circle cx="104" cy="200" r="6.5" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                </g>

                {/* 1,000 Break-Even Amber Node & Callout */}
                {chartDraw > 0.44 && (
                  <g opacity={clamp01((chartDraw - 0.44) * 3)}>
                    <line x1="392" y1="84" x2="392" y2="108" stroke={C.brass} strokeWidth="2.2" strokeDasharray="4 3" />
                    <rect x="296" y="54" width="194" height="30" rx="8" fill={C.brass} stroke={C.ink} strokeWidth="2.2" />
                    <text x="393" y="74" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                      1,000 BREAK-EVEN ($0)
                    </text>
                    <circle cx="392" cy="116" r="8" fill={C.brass} stroke={C.ink} strokeWidth="2.4" />
                  </g>
                )}

                {/* 2,000 Members Profit Peak Callout (+$37K/mo · 90%+ Margin) */}
                {profitProgress > 0.82 && (
                  <g opacity={clamp01((profitProgress - 0.82) * 5.5)}>
                    <line x1="660" y1="28" x2="672" y2="37" stroke={C.forest} strokeWidth="2.2" />
                    <rect
                      x="434"
                      y="10"
                      width="226"
                      height="32"
                      rx="8"
                      fill={ninetyIn > 0.2 ? C.forest : C.card}
                      stroke={C.ink}
                      strokeWidth="2.2"
                    />
                    <text
                      x="547"
                      y="31"
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize="12"
                      fontWeight="900"
                      fill={ninetyIn > 0.2 ? "#FFFDF9" : C.forest}
                    >
                      2,000 → +$37K/MO (90%+ MARGIN)
                    </text>
                    <circle cx="680" cy="38.3" r={ninetyIn > 0.2 ? 8.5 : 7} fill={C.forest} stroke={C.ink} strokeWidth="2.4" />
                  </g>
                )}

                {/* Downside Warning Node & Callout (triggered on "cuts both ways") */}
                {cutsBothIn > 0.02 && (
                  <g opacity={cutsBothIn}>
                    <circle cx="320" cy="137" r={12 + (1 - cutsBothIn) * 8} fill="rgba(185,28,28,0.22)" />
                    <circle cx="320" cy="137" r="7.5" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="2.5" />
                    <line x1="328" y1="140" x2="444" y2="164" stroke={C.oxblood} strokeWidth="2.4" />
                    <rect x="444" y="140" width="248" height="46" rx="10" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                    <text x="568" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                      DOWNSIDE: −25% MEMBERS
                    </text>
                    <text x="568" y="177" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill="#FEF3C7">
                      PROFITS COLLAPSE INTO LOSSES!
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Right Sidebar: 3-Card Operating Leverage Ledger */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div
                style={{
                  backgroundColor: threeIn > 0.2 ? C.forestSoft : C.paperWarm,
                  border: `3px solid ${threeIn > 0.2 ? C.forest : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.45, threeIn),
                  transform: `translateY(${interpolate(threeIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  EXTRA COST PER MEMBER
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  $3 / mo Marginal Cost
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  Just a splash of shower water and light machine wear per extra signup.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: ninetyIn > 0.2 ? C.forest : C.paperWarm,
                  color: ninetyIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${ninetyIn > 0.2 ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.42, ninetyIn),
                  transform: `translateY(${interpolate(ninetyIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: ninetyIn > 0.2 ? "#FEF3C7" : C.forest,
                    letterSpacing: "0.06em",
                  }}
                >
                  NEXT 1,000 MEMBERS (#1,001 → #2,000)
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, marginTop: 4 }}>
                  +$37K / mo on Next 1,000
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    marginTop: 4,
                    lineHeight: 1.32,
                    color: ninetyIn > 0.2 ? "rgba(255,253,249,0.92)" : C.muted,
                  }}
                >
                  Over 90% of every dollar past break-even drops straight to profit!
                </div>
              </div>

              <div
                style={{
                  backgroundColor: cutsBothIn > 0.2 ? C.oxblood : C.paperWarm,
                  color: cutsBothIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${cutsBothIn > 0.2 ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.38, cutsBothIn),
                  transform: `translateY(${interpolate(cutsBothIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: cutsBothIn > 0.2 ? "#FEF3C7" : C.oxblood,
                    letterSpacing: "0.06em",
                  }}
                >
                  DOWNSIDE WARNING · CUTS BOTH WAYS
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, marginTop: 4 }}>
                  −25% Members → Losses
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    marginTop: 4,
                    lineHeight: 1.32,
                    color: cutsBothIn > 0.2 ? "rgba(255,253,249,0.92)" : C.muted,
                  }}
                >
                  Lose a quarter of members in a downturn and fixed bills crush profits.
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom swap slot: Leverage rule -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
            {meansIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 18,
                  padding: "20px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - meansIn * 2.2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest, letterSpacing: "0.07em" }}>
                  OPERATING LEVERAGE MATH
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  $40 dues − $3 marginal cost = $37 pure margin on every member past #1,000
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT OPERATING LEVERAGE MEANS"
                text="Past break-even, adding passive members feels like printing money — but losing members sends profits crashing back into losses just as fast."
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
// ACT 4: GymAct4Psychology ("act-4-psychology")
// Phase A: DellaVigna & Malmendier (2006) Custom Editorial SVG Bar Comparison + Callout Stat Stack
// Phase B: Overconfidence Bias vs Status-Quo Inertia (+17% Retention Twist) + WhyItMatteredBar
// ============================================================================
export const GymAct4Psychology: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFlat = trig(wordTimings, "flat monthly contract", fps, 11.2, 0.25);
  const fTenDollar = trig(wordTimings, "ten-dollar", fps, 20.8, 0.25);
  const fEighty = trig(wordTimings, "eighty percent", fps, 24.4, 0.25);
  const fWilder = trig(wordTimings, "even wilder", fps, 28.0, 0.28);
  const fSeventeenPct = trig(wordTimings, "seventeen percent", fps, 31.8, 0.25);
  const fOverconfidence = trig(wordTimings, "overconfidence bias", fps, 40.0, 0.25);
  const fInertia = trig(wordTimings, "status-quo inertia", fps, 44.2, 0.25);
  const fWhy = trig(wordTimings, "why does this psychology", fps, 47.8, 0.28);

  const isPhaseB = frame >= fWilder;
  const passBarGrow = easeInOut(frame, 4, 24);
  const flatBarGrow = easeInOut(frame, fFlat, 26);
  const tenIn = pop(frame, fTenDollar, fps);
  const eightyIn = pop(frame, fEighty, fps);
  const phaseBIn = pop(frame, fWilder, fps, 136);
  const seventeenIn = pop(frame, fSeventeenPct, fps);
  const overconfIn = pop(frame, fOverconfidence, fps);
  const inertiaIn = pop(frame, fInertia, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline = !isPhaseB
    ? frame >= fEighty
      ? "80% Would Have Saved Money Paying Per Visit"
      : "Paying $17+ Per Visit Right Next to a $10 Pass"
    : frame >= fWhy
    ? "Gyms Sell Hope — Priced on Intention vs. Reality"
    : frame >= fOverconfidence
    ? "Two Behavioral Traps Keep Auto-Billing Rolling"
    : "The 17% Twist: Flexible Monthly Outlasts Annual Plans";

  const subline = !isPhaseB
    ? "DellaVigna & Malmendier (2006 · American Economic Review) tracked 7,752 gym members over 3 years"
    : frame >= fWhy
    ? "Overconfidence gets you through the front door; status-quo inertia keeps your card charging"
    : "Auto-renewing monthly members were 17% more likely to stay enrolled past Year 1 than expiring annual plans";

  const yearPill = !isPhaseB
    ? frame >= fEighty
      ? "80% OVERPAID"
      : "BERKELEY STUDY · 2006"
    : frame >= fOverconfidence
    ? "2 BEHAVIORAL TRAPS"
    : "+17% RETENTION TWIST";

  // SVG Bar Comparison Coordinates (viewBox 0 0 760 238)
  // Baseline y = 196 ($0), Top y = 26 ($20) -> 8.5px per dollar
  // Pay-Per-Visit $10 -> height = 85px (y = 111)
  // Flat Monthly $17+ (17.2) -> height = 146px (y = 50)
  const passHeight = 85 * Math.max(0.25, passBarGrow);
  const passY = 196 - passHeight;
  const flatHeight = 146 * Math.max(0.18, flatBarGrow);
  const flatY = 196 - flatHeight;
  const gapBadgeOpacity = clamp01(Math.max(flatBarGrow > 0.7 ? (flatBarGrow - 0.7) * 3.3 : 0, tenIn));

  return (
    <WideMarginalStage
      chapter="04 · PAYING NOT TO GO"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Main DellaVigna & Malmendier Study Card + Right Callout Stat Stack */}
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
            {/* Left: Custom Editorial SVG Cost-Per-Visit Bar Comparison */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
                    DELLAVIGNA &amp; MALMENDIER (2006) · AMERICAN ECONOMIC REVIEW · 7,752 MEMBERS
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                    Pay-Per-Visit Pass vs. Flat Monthly Contract
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 10,
                    backgroundColor: flatBarGrow > 0.5 ? C.oxblood : C.forest,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {flatBarGrow > 0.5 ? "+70% OVERPAYMENT" : "$10 BENCHMARK"}
                </div>
              </div>

              <svg width="1020" height="320" viewBox="0 0 760 238">
                {/* Horizontal Gridlines ($20, $15, $10, $5) */}
                <line x1="82" y1="26" x2="736" y2="26" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />
                <line x1="82" y1="68.5" x2="736" y2="68.5" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="82" y1="153.5" x2="736" y2="153.5" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />

                {/* Axes */}
                <line x1="82" y1="18" x2="82" y2="196" stroke={C.ink} strokeWidth="2.2" />
                <line x1="82" y1="196" x2="736" y2="196" stroke={C.ink} strokeWidth="2.2" />

                {/* Dashed $10 Pay-Per-Visit Benchmark Line */}
                <line x1="82" y1="111" x2="564" y2="111" stroke={C.forest} strokeWidth="2" strokeDasharray="6 5" />

                {/* Y-Axis Labels */}
                <text x="74" y="30" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.muted}>$20</text>
                <text x="74" y="72.5" textAnchor="end" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="800" fill={C.muted}>$15</text>
                <text x="74" y="115" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>$10</text>
                <text x="74" y="157.5" textAnchor="end" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="800" fill={C.muted}>$5</text>
                <text x="74" y="200" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>$0</text>

                {/* Bar 1: Pay-Per-Visit Pass ($10 / Visit, Forest) */}
                <rect
                  x="140"
                  y={passY.toFixed(1)}
                  width="160"
                  height={passHeight.toFixed(1)}
                  rx="8"
                  fill={C.forest}
                  stroke={C.ink}
                  strokeWidth="2.6"
                />
                {passBarGrow > 0.55 && (
                  <g opacity={clamp01((passBarGrow - 0.55) * 2.5)}>
                    <text x="220" y="99" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.forest}>
                      $10 / VISIT
                    </text>
                    <text x="220" y="150" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                      10-VISIT PASS
                    </text>
                    <text x="220" y="168" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="rgba(255,253,249,0.88)">
                      SAT RIGHT NEXT TO IT
                    </text>
                  </g>
                )}

                {/* Bar 2: Flat Monthly Contract ($70+/mo ÷ 4.3 visits = $17+ / Visit, Oxblood) */}
                <rect
                  x="382"
                  y={flatY.toFixed(1)}
                  width="168"
                  height={flatHeight.toFixed(1)}
                  rx="8"
                  fill={C.oxblood}
                  stroke={C.ink}
                  strokeWidth="2.6"
                />
                {/* Crisp white divider at $10 level inside Bar 2 to show overpayment slice */}
                {flatHeight > 92 && (
                  <line
                    x1="384"
                    y1="111"
                    x2="548"
                    y2="111"
                    stroke="#FFFDF9"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                )}
                {flatBarGrow > 0.65 && (
                  <g opacity={clamp01((flatBarGrow - 0.65) * 3)}>
                    <text x="466" y="39" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                      $17+ / VISIT
                    </text>
                    <text x="466" y="76" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FEF3C7">
                      +$7+ OVERPAID
                    </text>
                    <text x="466" y="94" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FFFDF9">
                      EVERY SINGLE TRIP
                    </text>
                    <text x="466" y="148" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="900" fill="#FFFDF9">
                      $70+/MO ÷ 4.3 VISITS
                    </text>
                    <text x="466" y="166" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="rgba(255,253,249,0.86)">
                      FLAT CONTRACT
                    </text>
                  </g>
                )}

                {/* Right Dimension Bracket + 70% Overpayment Callout */}
                {gapBadgeOpacity > 0.02 && (
                  <g opacity={gapBadgeOpacity}>
                    <line x1="564" y1="50" x2="564" y2="111" stroke={C.oxblood} strokeWidth="2.6" />
                    <line x1="556" y1="50" x2="572" y2="50" stroke={C.oxblood} strokeWidth="2.6" />
                    <line x1="556" y1="111" x2="572" y2="111" stroke={C.oxblood} strokeWidth="2.6" />
                    <line x1="564" y1="80" x2="578" y2="80" stroke={C.oxblood} strokeWidth="2.4" />
                    <rect x="578" y="50" width="172" height="60" rx="10" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                    <text x="664" y="75" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13.5" fontWeight="900" fill="#FFFDF9">
                      70% OVERPAYMENT!
                    </text>
                    <text x="664" y="95" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FEF3C7">
                      SAME GYM · SAME FLOOR
                    </text>
                  </g>
                )}

                {/* X-Axis Bar Captions */}
                <text x="220" y="216" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>
                  PAY-PER-VISIT PASS
                </text>
                <text x="220" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                  $10 / VISIT BENCHMARK
                </text>

                <text x="466" y="216" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>
                  FLAT MONTHLY CONTRACT
                </text>
                <text x="466" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill={C.muted}>
                  $70+/MO ÷ 4.3 VISITS = $17+
                </text>
              </svg>
            </div>

            {/* Right Callout Stat Stack */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div
                style={{
                  backgroundColor: C.paperWarm,
                  border: `3px solid ${C.ink}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  LANDMARK FIELD STUDY
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  7,752 Members · 3 Years
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  UC Berkeley economists tracked real swipe-card visits and contracts.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: flatBarGrow > 0.3 ? C.brassSoft : C.paperWarm,
                  border: `3px solid ${flatBarGrow > 0.3 ? C.brass : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.45, flatBarGrow),
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.brass, letterSpacing: "0.06em" }}>
                  ACTUAL ATTENDANCE RATE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  4.3 Visits / Mo Avg
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  Paying $70+/month for barely one visit a week = $17+ per workout.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: eightyIn > 0.2 ? C.oxblood : C.paperWarm,
                  color: eightyIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${eightyIn > 0.2 ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.38, eightyIn),
                  transform: `translateY(${interpolate(eightyIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: eightyIn > 0.2 ? "#FEF3C7" : C.oxblood,
                    letterSpacing: "0.06em",
                  }}
                >
                  THE IRRATIONALITY GAP
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, marginTop: 4 }}>
                  80% Would Save Paying Per Visit
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    marginTop: 4,
                    lineHeight: 1.32,
                    color: eightyIn > 0.2 ? "rgba(255,253,249,0.92)" : C.muted,
                  }}
                >
                  Four in five monthly subscribers chose the costlier plan!
                </div>
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="PAYING NOT TO GO"
            meaning="Smart adults repeatedly pick flat monthly contracts over cheaper $10 day passes — paying 70% extra for workouts they never take."
            tone="danger"
            progress={1}
            large
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          {/* 17% Retention Twist Top Strip */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              borderRadius: 18,
              padding: "15px 30px",
              border: `3px solid ${seventeenIn > 0.2 ? C.oxblood : C.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood, letterSpacing: "0.08em" }}>
                THE 17% RETENTION TWIST · MONTHLY AUTO-RENEW VS. EXPIRING ANNUAL
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                &ldquo;Flexible&rdquo; Auto-Renewing Plans Outlast Annual Contracts
              </div>
            </div>
            <div
              style={{
                padding: "11px 22px",
                borderRadius: 12,
                backgroundColor: seventeenIn > 0.2 ? C.oxblood : C.paperWarm,
                color: seventeenIn > 0.2 ? "#FFFDF9" : C.ink,
                border: `2.5px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              +17% MORE LIKELY PAST YEAR 1
            </div>
          </div>

          {/* Two Behavioral Traps Comparison Grid */}
          <MetricCompareGrid
            minHeight={380}
            items={[
              {
                tag: "BEHAVIORAL TRAP 01 · AT SIGNUP",
                title: "Overconfidence Bias",
                highlight: "“FUTURE ME IS AN ATHLETE”",
                highlightStyle: "pill",
                body: "At the front desk, we picture our future self training four days a week — massively overestimating our willpower when choosing a plan.",
                footerPill: "WE PAY FOR WHO WE HOPE TO BECOME",
                tone: "brass",
                progress: Math.max(0.45, overconfIn),
              },
              {
                tag: "BEHAVIORAL TRAP 02 · EVERY MONTH AFTER",
                title: "Status-Quo Inertia",
                highlight: "+17% MORE LIKELY PAST YEAR 1",
                highlightStyle: "pill",
                body: "Auto-billing rolls on silently when you do nothing — making flexible monthly plans outlast annual contracts that stop automatically.",
                footerPill: "AUTO-BILLING MONETIZES PROCRASTINATION",
                tone: "danger",
                progress: Math.max(0.45, Math.max(seventeenIn * 0.65, inertiaIn)),
              },
            ]}
          />

          {/* Single pre-reserved bottom swap slot -> WhyItMatteredBar */}
          <div style={{ position: "relative", width: "100%", minHeight: 122, display: "flex", alignItems: "center" }}>
            {whyIn < 0.7 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: C.paperWarm,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 18,
                  padding: "20px 32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: clamp01(1 - whyIn * 2.2),
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood, letterSpacing: "0.07em" }}>
                  THE BEHAVIORAL FORMULA
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Overconfidence gets you to sign up · Status-quo inertia keeps your card billing
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY THIS PSYCHOLOGY MATTERS"
                text="Gyms don't just sell weights — they sell hope, priced around the gap between intention and reality."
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
