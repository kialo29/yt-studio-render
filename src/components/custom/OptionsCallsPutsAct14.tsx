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
// ACT 1: OptAct1Hook ("act-1-what-is-an-option")
// Phase A: Paradox hook (Trader A +$1,500 vs Trader B -$200 on the same rising stock)
// Phase B: House reservation analogy ($100K house, $500 fee, 30 days) + OPTION decoder
// ============================================================================
export const OptAct1Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTriples = trig(wordTimings, "triples their money", fps, 4.0, 0.25);
  const fLoses = trig(wordTimings, "loses cash", fps, 5.8, 0.25);
  const fImagine = trig(wordTimings, "imagine you spot", fps, 15.0, 0.28);
  const fDeposit = trig(wordTimings, "non-refundable", fps, 19.5, 0.25);
  const fLock = trig(wordTimings, "lock in that price", fps, 22.0, 0.25);
  const fJumps = trig(wordTimings, "jumps to one hundred", fps, 26.0, 0.25);
  const fRoof = trig(wordTimings, "roof collapses", fps, 33.5, 0.25);
  const fRight = trig(wordTimings, "that is an option", fps, 39.5, 0.25);
  const fMeans = trig(wordTimings, "what does that mean", fps, 47.0, 0.28);

  const isPhaseB = frame >= fImagine;
  const triplesIn = pop(frame, fTriples, fps);
  const losesIn = pop(frame, fLoses, fps);
  const imagineIn = pop(frame, fImagine, fps, 136);
  const depositIn = pop(frame, fDeposit, fps);
  const lockIn = pop(frame, fLock, fps);
  const jumpsIn = pop(frame, fJumps, fps);
  const roofIn = pop(frame, fRoof, fps);
  const rightIn = pop(frame, fRight, fps);
  const meansIn = pop(frame, fMeans, fps);

  const headline = !isPhaseB
    ? "Same Stock Went Up — One Tripled, One Lost"
    : frame >= fMeans
    ? "Capped Downside Upfront. Open Upside Before Expiration."
    : frame >= fRight
    ? "An Option Is a Right — Never an Obligation"
    : "Think of an Option Like a House Reservation";

  const subline = !isPhaseB
    ? "Two traders both bet on the same $100 stock — yet walked away with opposite results"
    : frame >= fMeans
    ? "Your worst-case loss is fixed at the deposit while upside stays open until the deadline"
    : "Pay a small non-refundable deposit today to lock in a fixed price for 30 days";

  const yearPill = !isPhaseB
    ? "THE PARADOX"
    : frame >= fRight
    ? "RIGHT ≠ OBLIGATION"
    : "HOUSE ANALOGY";

  const hideIdleSlot = Math.max(rightIn, meansIn);

  return (
    <WideMarginalStage
      chapter="01 · WHAT IS AN OPTION?"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 28 }}>
          <MetricCompareGrid
            minHeight={390}
            items={[
              {
                tag: "TRADER A · STOCK WENT UP",
                title: "Tripled Their Money",
                highlight: "+$1,500 (+300%)",
                highlightStyle: "stat",
                body: "Risked $500 on a $100 stock option — the stock rallied past the target and turned a small ticket into a 3× gain.",
                footerPill: "SAME $100 STOCK · BIG WIN",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "TRADER B · SAME STOCK WENT UP",
                title: "Still Lost Cash",
                highlight: "−$200 LOSS",
                highlightStyle: "stat",
                body: "Bet on the exact same rising stock — yet walked away in the red because the move did not climb far enough.",
                footerPill: "STOCK WENT UP · STILL LOST MONEY",
                tone: "danger",
                progress: Math.max(0.58, Math.max(triplesIn * 0.72, losesIn)),
              },
            ]}
          />
          <HeroBannerCard
            kicker="SAME $100 STOCK · SAME DAY"
            headline="How Can One Triple Their Money While Another Loses?"
            idleHeadline="How Can One Triple Their Money While Another Loses?"
            badge="STOCK OPTIONS EXPLAINED"
            idleBadge="STOCK OPTIONS EXPLAINED"
            tone="brass"
            progress={triplesIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, imagineIn) }}>
          {/* Everyday House Reservation Terms Strip */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3px solid ${C.ink}`,
              borderRadius: 20,
              padding: "16px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <svg width="64" height="58" viewBox="0 0 64 58" style={{ flexShrink: 0 }}>
                <polygon
                  points="4,28 32,6 60,28"
                  fill={C.forest}
                  stroke={C.ink}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <rect
                  x="12"
                  y="27"
                  width="40"
                  height="26"
                  rx="3"
                  fill={C.paperWarm}
                  stroke={C.ink}
                  strokeWidth="3"
                />
                <rect
                  x="26"
                  y="35"
                  width="12"
                  height="18"
                  rx="2"
                  fill={C.brass}
                  stroke={C.ink}
                  strokeWidth="2.4"
                />
              </svg>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                  EVERYDAY ANALOGY · HOUSE RESERVATION CONTRACT
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                  Lock In a $100,000 Price Tag With a $500 Deposit
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: C.paperWarm,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.ink,
                }}
              >
                PRICE: $100K
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: depositIn > 0.2 ? C.brass : C.paperWarm,
                  color: depositIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                DEPOSIT: $500
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: lockIn > 0.2 ? C.forest : C.paperWarm,
                  color: lockIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                LOCK: 30 DAYS
              </div>
            </div>
          </div>

          {/* Top 2-Card House Outcome Grid */}
          <MetricCompareGrid
            minHeight={390}
            items={[
              {
                tag: "OUTCOME A · NEW TRAIN STATION ANNOUNCED",
                title: "House Jumps to $130K",
                highlight: "BUY AT $100K · PROFIT +$29.5K",
                highlightStyle: "pill",
                body: "You use your reservation to buy the $130K house at your locked-in $100K price — netting $29,500 after the $500 fee.",
                footerPill: "UPSIDE OPEN · YOU CHOOSE TO BUY",
                tone: "forest",
                progress: Math.max(0.32, jumpsIn),
              },
              {
                tag: "OUTCOME B · DISASTER HITS",
                title: "Roof Collapses",
                highlight: "WALK AWAY · MAX LOSS $500 FEE",
                highlightStyle: "pill",
                body: "Nobody forces you to buy a damaged home — you simply walk away and lose only your $500 deposit.",
                footerPill: "DOWNSIDE CAPPED · NEVER AN OBLIGATION",
                tone: "brass",
                progress: Math.max(0.32, roofIn),
              },
            ]}
          />

          {/* Single pre-reserved bottom slot: swaps cleanly from hint -> PlainEnglishDecoder -> WhyItMatteredBar */}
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
                  RESERVATION CONTRACT RULE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  $500 reserves your price for 30 days — you decide whether to buy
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
                  acronym="OPTION"
                  meaning="The RIGHT — never the obligation — to buy or sell at a locked-in price before a deadline."
                  tone="forest"
                  progress={rightIn}
                  large
                />
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT THAT MEANS"
                text="An option caps your worst-case loss upfront while keeping your upside open — as long as the move happens before the clock runs out."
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
// ACT 2: OptAct2BuildingBlocks ("act-2-building-blocks")
// Maya & Apex Solar ($100/share) + ThreePinGrid (Strike, Premium, Expiration)
// + Single pre-reserved bottom slot swapping 100-Share Trap -> Why 3 Numbers Matter
// ============================================================================
export const OptAct2BuildingBlocks: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStrike = trig(wordTimings, "strike price", fps, 11.5, 0.25);
  const fPremium = trig(wordTimings, "premium", fps, 19.5, 0.25);
  const fTrap = trig(wordTimings, "classic beginner trap", fps, 25.0, 0.25);
  const fExp = trig(wordTimings, "expiration date", fps, 35.5, 0.25);
  const fWhy = trig(wordTimings, "why do those three", fps, 44.0, 0.28);

  const strikeIn = pop(frame, fStrike, fps);
  const premiumIn = pop(frame, fPremium, fps);
  const trapIn = pop(frame, fTrap, fps);
  const expIn = pop(frame, fExp, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline =
    frame >= fWhy
      ? "Direction, Distance, and Timing — All Three Must Align"
      : frame >= fExp
      ? "Every Option Contract Boils Down to 3 Numbers"
      : frame >= fTrap
      ? "Watch Out: 1 Option Contract = 100 Shares"
      : "Meet Maya & Apex Solar: The 3 Building Blocks";

  const subline =
    frame >= fWhy
      ? "Strike price, upfront premium, and expiration date decide every profit or loss"
      : "Apex Solar trades at $100 a share — every stock option contract prints these 3 terms";

  const yearPill =
    frame >= fExp
      ? "30-DAY CLOCK"
      : frame >= fTrap
      ? "1 CONTRACT = 100 SH"
      : "APEX SOLAR · $100";

  const telemetry = [
    {
      label: "INVESTOR",
      value: "MAYA",
      color: C.ink,
      highlightBg: false,
    },
    {
      label: "STOCK TODAY",
      value: "APEX SOLAR · $100",
      color: C.forest,
      highlightBg: false,
    },
    {
      label: "CONTRACT MULTIPLIER",
      value: "1 CONTRACT = 100 SHARES",
      color: frame >= fTrap ? "#FFFDF9" : C.ink,
      highlightBg: frame >= fTrap,
      bg: C.brass,
    },
    {
      label: "REAL TICKET COST",
      value: frame >= fPremium ? "$5 × 100 = $500" : "STRIKE · FEE · CLOCK",
      color: frame >= fPremium ? C.brass : C.muted,
      highlightBg: false,
    },
  ];

  const hideIdleSlot = Math.max(trapIn, whyIn);

  return (
    <WideMarginalStage
      chapter="02 · THE 3 BUILDING BLOCKS"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      <div style={{ ...STAGE_COL, gap: 22 }}>
        {/* Maya & Apex Solar Live Contract Telemetry Strip */}
        <div
          style={{
            ...SHADOW_CARD,
            width: "100%",
            borderRadius: 18,
            padding: "14px 30px",
            border: `3px solid ${frame >= fTrap ? C.brass : C.ink}`,
            display: "flex",
            alignItems: "center",
          }}
        >
          {telemetry.map((m, idx) => (
            <div
              key={m.label}
              style={{
                flex: idx === 0 ? 0.65 : idx === 2 ? 1.35 : 1,
                borderLeft: idx === 0 ? "none" : `2px solid ${C.border}`,
                paddingLeft: idx === 0 ? 0 : 24,
                paddingRight: idx === telemetry.length - 1 ? 0 : 16,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                {m.label}
              </div>
              <div style={{ marginTop: 4, minHeight: 40, display: "flex", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 25,
                    fontWeight: 900,
                    color: m.color,
                    backgroundColor: m.highlightBg ? m.bg : "transparent",
                    padding: m.highlightBg ? "4px 14px" : 0,
                    borderRadius: m.highlightBg ? 10 : 0,
                    border: m.highlightBg ? `2px solid ${C.ink}` : "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {m.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Building Blocks Grid (pre-reserved silhouettes lighting up smoothly) */}
        <ThreePinGrid
          cards={[
            {
              tag: "BLOCK 01 · LOCKED PRICE",
              title: "Strike Price",
              desc: "The exact buy or sell price locked into the contract — here, $100 per share on Apex Solar.",
              stat: "STRIKE: $100",
              tone: "forest",
              progress: strikeIn,
            },
            {
              tag: "BLOCK 02 · UPFRONT TICKET",
              title: "Premium",
              desc: "Non-refundable fee ($5/share) — watch out: 1 contract = 100 shares, so $5 × 100 = $500 total!",
              stat: "$5 × 100 = $500",
              tone: "brass",
              progress: premiumIn,
            },
            {
              tag: "BLOCK 03 · HARD DEADLINE",
              title: "Expiration Date",
              desc: "The clock runs out after 30 days — if the move hasn't happened by then, the contract vanishes.",
              stat: "EXPIRES: 30 DAYS",
              tone: "danger",
              progress: expIn,
            },
          ]}
        />

        {/* Pre-reserved bottom slot: 100-Share Trap decoder swaps cleanly into WhyItMatteredBar */}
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
                STANDARD OPTION CONTRACT BLUEPRINT
              </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                Strike Price + Premium (× 100 Shares) + Expiration Date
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
                acronym="1 CONTRACT = 100 SHARES"
                meaning="A '$5' option never costs $5 — every standard US stock option controls 100 shares ($5 × 100 = $500 upfront)."
                tone="brass"
                progress={trapIn}
                large
              />
            </div>
          )}

          <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY THOSE 3 NUMBERS MATTER"
              text="Buying an option isn't just picking up or down — you must get direction, distance past the strike, AND timing right before expiration."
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
// ACT 3: OptAct3Calls ("act-3-calls")
// Phase A: Maya's $100 Call ($500 ticket) + Outcome 1 Rally Math (+$1,500 / +300%) + CALL decoder
// Phase B: Custom Editorial SVG Call Payoff Hockey-Stick Chart + Outcome 2 & 3 ($103 surprise) + takeaway
// ============================================================================
export const OptAct3Calls: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTicket = trig(wordTimings, "pays five hundred", fps, 8.5, 0.25);
  const fOutcomeOne = trig(wordTimings, "outcome one", fps, 15.0, 0.25);
  const fProfit = trig(wordTimings, "fifteen-hundred-dollar", fps, 24.5, 0.25);
  const fOutcomeTwo = trig(wordTimings, "outcome two", fps, 29.0, 0.28);
  const fSurprise = trig(wordTimings, "outcome three", fps, 40.5, 0.26);
  const fBreakeven = trig(wordTimings, "one hundred and five", fps, 47.0, 0.25);
  const fMeans = trig(wordTimings, "what does that mean", fps, 52.0, 0.28);

  const isPhaseB = frame >= fOutcomeTwo;
  const ticketIn = pop(frame, fTicket, fps);
  const outcomeOneIn = pop(frame, fOutcomeOne, fps);
  const step2In = pop(frame, fOutcomeOne + Math.round(fps * 1.4), fps);
  const profitIn = pop(frame, fProfit, fps);
  const phaseBIn = pop(frame, fOutcomeTwo, fps, 136);
  const chartDraw = easeInOut(frame, fOutcomeTwo, 28);
  const surpriseIn = pop(frame, fSurprise, fps);
  const breakevenIn = pop(frame, fBreakeven, fps);
  const meansIn = pop(frame, fMeans, fps);

  const headline = !isPhaseB
    ? frame >= fOutcomeOne
      ? "Outcome 1: Apex Rallies to $120 → +$1,500 (+300%)"
      : "Call Option: The Right to Buy at a Locked Price"
    : frame >= fMeans
    ? "Calls Must Climb Past Breakeven ($105) to Win"
    : frame >= fSurprise
    ? "The $103 Surprise: Stock Went Up, Maya Still Lost $200"
    : "Call Payoff Chart: Floor at −$500, Upside Open Above $105";

  const subline = !isPhaseB
    ? "Maya pays $500 for one Apex Solar $100 Call expiring in 30 days"
    : frame >= fSurprise
    ? "Why $100 strike + $5 premium = $105 breakeven solves our opening paradox"
    : "Outcome 2 crashes to $70 — Maya walks away and loses only her $500 ticket";

  const yearPill = !isPhaseB
    ? "CALL · RIGHT TO BUY"
    : frame >= fSurprise
    ? "BREAKEVEN: $105"
    : "MAX LOSS: −$500";

  // SVG Call Payoff Hockey-Stick coordinates (viewBox 0 0 760 250)
  // Linear X: $70 -> 96, $100 -> 444, $103 -> 479, $105 -> 502, $120 -> 676
  // Linear Y: +$1,500 -> 30, $0 -> 150, -$200 -> 166, -$500 -> 190
  const floorEndX = interpolate(chartDraw, [0, 0.52], [96, 444], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const riseProgress = clamp01((chartDraw - 0.48) / 0.52);
  const redSlopeEndX = interpolate(riseProgress, [0, 0.28], [444, 502], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redSlopeEndY = interpolate(riseProgress, [0, 0.28], [190, 150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const greenEndX = interpolate(riseProgress, [0.26, 1], [502, 676], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const greenEndY = interpolate(riseProgress, [0.26, 1], [150, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const callSteps = [
    {
      kicker: "STEP 01 · EXERCISE CALL",
      title: "BUY 100 SHARES @ $100",
      pill: "$10,000 LOCKED COST",
      body: "Maya uses her Call contract to buy 100 Apex Solar shares at the $100 strike.",
      accent: C.forest,
      soft: C.forestSoft,
      solid: false,
      progress: Math.max(0.42, outcomeOneIn),
    },
    {
      kicker: "STEP 02 · SELL AT MARKET",
      title: "SELL @ $120",
      pill: "+$2,000 GROSS GAIN",
      body: "She immediately sells those 100 shares at $120 for $12,000 — banking $2,000 gross.",
      accent: C.brass,
      soft: C.brassSoft,
      solid: false,
      progress: Math.max(0.42, step2In),
    },
    {
      kicker: "STEP 03 · SUBTRACT $500 TICKET",
      title: "+$1,500 (+300%)",
      pill: "+$2,000 − $500 TICKET",
      body: "After subtracting her $500 upfront premium, Maya pockets +$1,500 — tripling her cash!",
      accent: C.forest,
      soft: C.forestSoft,
      solid: profitIn > 0.2,
      progress: Math.max(0.42, Math.max(step2In * 0.7, profitIn)),
    },
  ];

  return (
    <WideMarginalStage
      chapter="03 · CALL OPTIONS EXPLAINED"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Maya's Apex Solar $100 Call Ticket Banner */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3px solid ${ticketIn > 0.2 ? C.forest : C.ink}`,
              borderRadius: 18,
              padding: "16px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                MAYA&apos;S CONTRACT · BULLISH BET
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                Apex Solar $100 Call · 30-Day Expiration
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: C.forestSoft, border: `2.5px solid ${C.forest}`, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.forest }}>
                STRIKE: $100
              </div>
              <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: ticketIn > 0.2 ? C.brass : C.paperWarm, color: ticketIn > 0.2 ? "#FFFDF9" : C.ink, border: `2.5px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900 }}>
                TICKET: $500 ($5 × 100)
              </div>
              <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: C.forest, color: "#FFFDF9", border: `2.5px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900 }}>
                RIGHT TO BUY ↑
              </div>
            </div>
          </div>

          {/* Outcome 1 Big Step-by-Step Math Card */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${outcomeOneIn > 0.2 ? C.forest : C.ink}`,
              padding: "26px 34px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                  OUTCOME 01 · APEX SOLAR RALLIES FROM $100 → $120
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                  Step-by-Step Call Payoff Arithmetic
                </div>
              </div>
              <div
                style={{
                  padding: "12px 24px",
                  borderRadius: 14,
                  backgroundColor: profitIn > 0.2 ? C.forest : C.paperWarm,
                  color: profitIn > 0.2 ? "#FFFDF9" : C.muted,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 23,
                  fontWeight: 900,
                }}
              >
                +$2,000 − $500 = +$1,500 (+300%)
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 12 }}>
              {callSteps.map((step, idx) => (
                <React.Fragment key={step.kicker}>
                  <div
                    style={{
                      flex: 1,
                      minHeight: 274,
                      backgroundColor: step.solid ? C.forest : C.paperWarm,
                      color: step.solid ? "#FFFDF9" : C.ink,
                      border: `3px solid ${step.solid ? C.ink : step.accent}`,
                      borderRadius: 20,
                      padding: "22px 24px",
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
                          fontSize: 32,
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
                          marginTop: 12,
                          fontSize: 21,
                          fontWeight: 600,
                          lineHeight: 1.36,
                          color: step.solid ? "rgba(255,253,249,0.92)" : C.muted,
                        }}
                      >
                        {step.body}
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        padding: "10px 14px",
                        borderRadius: 10,
                        backgroundColor: step.solid ? "rgba(20,20,20,0.28)" : step.soft,
                        border: `2px solid ${step.solid ? "rgba(255,253,249,0.45)" : step.accent}`,
                        fontFamily: FONT_MONO,
                        fontSize: 18,
                        fontWeight: 900,
                        color: step.solid ? "#FFFDF9" : step.accent,
                        textAlign: "center",
                      }}
                    >
                      {step.pill}
                    </div>
                  </div>
                  {idx === 0 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow label="SELL @ $120" sublabel="+$20 / share" tone="forest" progress={Math.max(0.42, step2In)} width={166} large />
                    </div>
                  )}
                  {idx === 1 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow label="MINUS FEE" sublabel="−$500 ticket" tone="ink" progress={Math.max(0.42, profitIn)} width={166} large />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="CALL OPTION"
            meaning="The right to BUY 100 shares at the locked-in strike price — used when you expect the stock to rise."
            tone="forest"
            progress={1}
            large
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Main Payoff Hockey-Stick Card + Right Outcome Telemetry */}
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
            {/* Left: Fixed-Aspect Editorial SVG Call Payoff Chart */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    APEX SOLAR $100 CALL · $500 PREMIUM · NET PROFIT / LOSS AT EXPIRATION
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                    Call Option Payoff Hockey-Stick
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 10,
                    backgroundColor: breakevenIn > 0.2 ? C.brass : C.oxblood,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                  }}
                >
                  {breakevenIn > 0.2 ? "BREAKEVEN: $105" : "MAX LOSS: −$500"}
                </div>
              </div>

              <svg width="1020" height="336" viewBox="0 0 760 250">
                {/* Subtle horizontal gridlines */}
                <line x1="90" y1="30" x2="695" y2="30" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />
                <line x1="90" y1="70" x2="695" y2="70" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="90" y1="110" x2="695" y2="110" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="90" y1="190" x2="695" y2="190" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />

                {/* Shaded Loss & Profit Zones */}
                <polygon
                  points="96,150 502,150 444,190 96,190"
                  fill="rgba(185, 28, 28, 0.11)"
                  opacity={chartDraw}
                />
                <polygon
                  points="502,150 676,150 676,30"
                  fill="rgba(15, 61, 46, 0.13)"
                  opacity={riseProgress}
                />

                {/* Axes & Zero Breakeven Line */}
                <line x1="90" y1="22" x2="90" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="90" y1="212" x2="695" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="90" y1="150" x2="695" y2="150" stroke={C.ink} strokeWidth="2" strokeDasharray="6 5" />

                {/* Vertical Strike Guide ($100 at x=444) */}
                <line x1="444" y1="24" x2="444" y2="212" stroke={C.muted} strokeWidth="1.8" strokeDasharray="5 5" />

                {/* Y-Axis Labels */}
                <text x="82" y="34" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>+$1,500</text>
                <text x="82" y="114" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>+$500</text>
                <text x="82" y="154" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>$0</text>
                <text x="82" y="194" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>−$500</text>

                {/* X-Axis Ticks & Labels */}
                <line x1="96" y1="212" x2="96" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="96" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>$70 CRASH</text>

                <line x1="444" y1="212" x2="444" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="444" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>$100 STRIKE</text>

                <line x1="502" y1="212" x2="502" y2="218" stroke={C.brass} strokeWidth="2.5" />

                <line x1="676" y1="212" x2="676" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="676" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>$120 RALLY</text>

                <text x="270" y="245" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill={C.muted} letterSpacing="0.8">
                  APEX SOLAR STOCK PRICE AT EXPIRATION
                </text>

                {/* Payoff Hockey-Stick Curve: Flat Red Floor ($70-$100) + Red Climb ($100-$105) + Green Profit ($105-$120) */}
                <line
                  x1="96"
                  y1="190"
                  x2={floorEndX.toFixed(1)}
                  y2="190"
                  stroke={C.oxblood}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                {riseProgress > 0.01 && (
                  <line
                    x1="444"
                    y1="190"
                    x2={redSlopeEndX.toFixed(1)}
                    y2={redSlopeEndY.toFixed(1)}
                    stroke={C.oxblood}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                )}
                {riseProgress > 0.26 && (
                  <line
                    x1="502"
                    y1="150"
                    x2={greenEndX.toFixed(1)}
                    y2={greenEndY.toFixed(1)}
                    stroke={C.forest}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Flat Floor Callout ($70-$100 Max Loss -$500) */}
                <g opacity={clamp01(chartDraw * 1.6)}>
                  <line x1="234" y1="138" x2="234" y2="184" stroke={C.oxblood} strokeWidth="2" strokeDasharray="4 4" />
                  <rect x="108" y="106" width="252" height="32" rx="8" fill={C.oxblood} stroke={C.ink} strokeWidth="2" />
                  <text x="234" y="127" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                    FLAT FLOOR: MAX LOSS −$500
                  </text>
                  <circle cx="96" cy="190" r="6.5" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                  <circle cx="444" cy="190" r="6" fill={C.card} stroke={C.ink} strokeWidth="2.5" />
                </g>

                {/* $105 Breakeven Dot & Callout */}
                {riseProgress > 0.3 && (
                  <g opacity={clamp01((riseProgress - 0.3) * 2.5)}>
                    <line x1="496" y1="98" x2="502" y2="142" stroke={C.brass} strokeWidth="2.2" strokeDasharray="4 3" />
                    <rect
                      x="378"
                      y="68"
                      width="174"
                      height="30"
                      rx="8"
                      fill={breakevenIn > 0.2 ? C.brass : C.card}
                      stroke={C.ink}
                      strokeWidth="2.2"
                    />
                    <text
                      x="465"
                      y="88"
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize="12.5"
                      fontWeight="900"
                      fill={breakevenIn > 0.2 ? "#FFFDF9" : C.ink}
                    >
                      $105 BREAKEVEN ($0)
                    </text>
                    <circle
                      cx="502"
                      cy="150"
                      r={breakevenIn > 0.2 ? 8 : 6.5}
                      fill={C.brass}
                      stroke={C.ink}
                      strokeWidth="2.4"
                    />
                  </g>
                )}

                {/* $120 Rally Peak Callout (+$1,500) */}
                {riseProgress > 0.85 && (
                  <g opacity={clamp01((riseProgress - 0.85) * 6.5)}>
                    <line x1="660" y1="28" x2="669" y2="30" stroke={C.forest} strokeWidth="2.2" />
                    <rect x="484" y="12" width="176" height="32" rx="8" fill={C.forest} stroke={C.ink} strokeWidth="2" />
                    <text x="572" y="33" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                      $120 → +$1,500 (+300%)
                    </text>
                    <circle cx="676" cy="30" r="7" fill={C.forest} stroke={C.ink} strokeWidth="2.4" />
                  </g>
                )}

                {/* Outcome 3 Surprise Dot: $103 -> -$200 LOSS */}
                {surpriseIn > 0.02 && (
                  <g opacity={surpriseIn}>
                    <circle cx="479" cy="166" r={11 + (1 - surpriseIn) * 8} fill="rgba(185,28,28,0.22)" />
                    <circle cx="479" cy="166" r="7.5" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="2.5" />
                    <line x1="487" y1="168" x2="526" y2="185" stroke={C.oxblood} strokeWidth="2.4" />
                    <rect x="526" y="168" width="222" height="34" rx="9" fill={C.oxblood} stroke={C.ink} strokeWidth="2.2" />
                    <text x="637" y="190" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill="#FFFDF9">
                      $103 STOCK → −$200 LOSS!
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Right Sidebar: 3 Outcomes Summary Ledger */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div
                style={{
                  backgroundColor: C.oxbloodSoft,
                  border: `3px solid ${C.oxblood}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                  OUTCOME 02 · CRASH TO $70
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  Walk Away: −$500 Max Loss
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  Refuse to pay $100 for a $70 stock — contract expires worthless.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: surpriseIn > 0.2 ? C.oxblood : C.paperWarm,
                  color: surpriseIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${surpriseIn > 0.2 ? C.ink : C.border}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  opacity: Math.max(0.38, surpriseIn),
                  transform: `translateY(${interpolate(surpriseIn, [0, 1], [10, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: surpriseIn > 0.2 ? "#FEF3C7" : C.oxblood,
                    letterSpacing: "0.06em",
                  }}
                >
                  OUTCOME 03 · THE $103 SURPRISE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, marginTop: 4 }}>
                  Stock Rose +$3 → Still −$200
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    marginTop: 4,
                    lineHeight: 1.32,
                    color: surpriseIn > 0.2 ? "rgba(255,253,249,0.92)" : C.muted,
                  }}
                >
                  +$300 intrinsic value minus $500 ticket = −$200 net loss!
                </div>
              </div>

              <div
                style={{
                  backgroundColor: breakevenIn > 0.2 ? C.brassSoft : C.paperWarm,
                  border: `3px solid ${breakevenIn > 0.2 ? C.brass : C.ink}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.brass, letterSpacing: "0.06em" }}>
                  CALL BREAKEVEN FORMULA
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                  $100 STRIKE + $5 FEE = $105
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom slot: Breakeven note swaps into WhyItMatteredBar */}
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
                  CALL PAYOFF RULE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Max loss stays flat at −$500 · Profit starts only above $105 breakeven
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHAT THAT MEANS FOR CALLS"
                text="Being right that a stock goes up isn't enough — it must climb past your breakeven ($100 strike + $5 premium = $105) before expiration."
                tone="danger"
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
// ACT 4: OptAct4Puts ("act-4-puts")
// Phase A: Car Insurance Analogy + Maya's $100 Put ($500 ticket) + Outcome 1 Crash Windfall (+$2,500)
// Phase B: Custom Editorial SVG Put Payoff Chart ($70 peak -> $95 breakeven -> -$500 floor) + Hedging takeaway
// ============================================================================
export const OptAct4Puts: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fInsurance = trig(wordTimings, "car insurance", fps, 5.5, 0.25);
  const fOutcomeOne = trig(wordTimings, "outcome one", fps, 19.5, 0.25);
  const fProfit = trig(wordTimings, "twenty-five-hundred-dollar", fps, 28.0, 0.25);
  const fOutcomeTwo = trig(wordTimings, "outcome two", fps, 32.0, 0.28);
  const fNinetyFive = trig(wordTimings, "ninety-five", fps, 42.5, 0.25);
  const fWhy = trig(wordTimings, "why do puts matter", fps, 48.0, 0.28);

  const isPhaseB = frame >= fOutcomeTwo;
  const insuranceIn = pop(frame, fInsurance, fps);
  const outcomeOneIn = pop(frame, fOutcomeOne, fps);
  const step2In = pop(frame, fOutcomeOne + Math.round(fps * 1.4), fps);
  const profitIn = pop(frame, fProfit, fps);
  const phaseBIn = pop(frame, fOutcomeTwo, fps, 136);
  const chartDraw = easeInOut(frame, fOutcomeTwo, 28);
  const ninetyFiveIn = pop(frame, fNinetyFive, fps);
  const whyIn = pop(frame, fWhy, fps);

  const headline = !isPhaseB
    ? frame >= fOutcomeOne
      ? "Outcome 1: Apex Plunges to $70 → +$2,500 (+500%)"
      : "Put Option: Car Insurance for Your Stocks"
    : frame >= fWhy
    ? "Pension Funds Use Puts Like Portfolio Seatbelts"
    : frame >= fNinetyFive
    ? "Put Breakeven: $100 Strike − $5 Premium = $95"
    : "Put Payoff Chart: Profit on Crashes, Capped Loss on Rallies";

  const subline = !isPhaseB
    ? "Maya pays $500 for one Apex Solar $100 Put — locking in a guaranteed $100 selling price"
    : frame >= fWhy
    ? "In real finance, Puts protect portfolios against sudden crashes — not just speculation"
    : "Outcome 2 rallies to $120 — Maya lets the insurance expire unused and loses only $500";

  const yearPill = !isPhaseB
    ? "PUT · RIGHT TO SELL"
    : frame >= fWhy
    ? "PORTFOLIO HEDGE"
    : frame >= fNinetyFive
    ? "BREAKEVEN: $95"
    : "MAX LOSS: −$500";

  // SVG Put Payoff Mirror Hockey-Stick coordinates (viewBox 0 0 760 250)
  // Linear X: $70 -> 96, $95 -> 386, $100 -> 444, $120 -> 676
  // Linear Y: +$2,500 -> 30, +$1,500 -> 84, $0 -> 165, -$500 -> 192
  const greenSegEndX = interpolate(chartDraw, [0, 0.5], [96, 386], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const greenSegEndY = interpolate(chartDraw, [0, 0.5], [30, 165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tailProgress = clamp01((chartDraw - 0.46) / 0.54);
  const redDropEndX = interpolate(tailProgress, [0, 0.25], [386, 444], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const redDropEndY = interpolate(tailProgress, [0, 0.25], [165, 192], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floorRightX = interpolate(tailProgress, [0.22, 1], [444, 676], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const putSteps = [
    {
      kicker: "STEP 01 · CRASH HITS",
      title: "APEX PLUNGES TO $70",
      pill: "BUY 100 CHEAP SHARES @ $70",
      body: "Bad news slams Apex Solar down 30%. Maya buys 100 cheap shares at $70 ($7,000).",
      accent: C.oxblood,
      soft: C.oxbloodSoft,
      solid: false,
      progress: Math.max(0.42, outcomeOneIn),
    },
    {
      kicker: "STEP 02 · EXERCISE PUT",
      title: "FORCE SALE AT $100 STRIKE",
      pill: "+$3,000 GROSS GAIN",
      body: "Her Put forces the seller to pay $100 per share ($10,000) — just like an insurance payout.",
      accent: C.brass,
      soft: C.brassSoft,
      solid: false,
      progress: Math.max(0.42, step2In),
    },
    {
      kicker: "STEP 03 · SUBTRACT $500 FEE",
      title: "+$2,500 (+500%)",
      pill: "+$3,000 − $500 = +$2,500",
      body: "Subtracting her $500 upfront premium leaves +$2,500 net profit — a 500% return!",
      accent: C.forest,
      soft: C.forestSoft,
      solid: profitIn > 0.2,
      progress: Math.max(0.42, Math.max(step2In * 0.7, profitIn)),
    },
  ];

  return (
    <WideMarginalStage
      chapter="04 · PUT OPTIONS EXPLAINED"
      yearPill={yearPill}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 22 }}>
          {/* Car Insurance Analogy + Maya's $100 Put Ticket Banner */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3px solid ${insuranceIn > 0.2 ? C.oxblood : C.ink}`,
              borderRadius: 18,
              padding: "16px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <svg width="58" height="58" viewBox="0 0 58 58" style={{ flexShrink: 0 }}>
                <path
                  d="M 29 5 L 50 13 V 28 C 50 42 40 50 29 54 C 18 50 8 42 8 28 V 13 Z"
                  fill={insuranceIn > 0.2 ? C.oxblood : C.forest}
                  stroke={C.ink}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M 20 29 L 27 36 L 39 22"
                  fill="none"
                  stroke="#FFFDF9"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood, letterSpacing: "0.08em" }}>
                  CAR INSURANCE ANALOGY · MAYA&apos;S $100 PUT
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 31, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                  Pay $500 Upfront — Collect Full $100 Value If It Crashes
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
              <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: C.oxbloodSoft, border: `2.5px solid ${C.oxblood}`, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.oxblood }}>
                STRIKE: $100
              </div>
              <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: C.brass, color: "#FFFDF9", border: `2.5px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900 }}>
                TICKET: $500
              </div>
              <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: C.oxblood, color: "#FFFDF9", border: `2.5px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900 }}>
                RIGHT TO SELL ↓
              </div>
            </div>
          </div>

          {/* Outcome 1 Crash Windfall Step-by-Step Card */}
          <div
            style={{
              ...SHADOW_CARD,
              width: "100%",
              border: `3.5px solid ${outcomeOneIn > 0.2 ? C.forest : C.ink}`,
              padding: "26px 34px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.oxblood, letterSpacing: "0.08em" }}>
                  OUTCOME 01 · BAD NEWS HITS — APEX SOLAR CRASHES $100 → $70
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                  Crash Windfall: Turning a Plunge Into Profit
                </div>
              </div>
              <div
                style={{
                  padding: "12px 24px",
                  borderRadius: 14,
                  backgroundColor: profitIn > 0.2 ? C.forest : C.paperWarm,
                  color: profitIn > 0.2 ? "#FFFDF9" : C.muted,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 23,
                  fontWeight: 900,
                }}
              >
                +$3,000 − $500 = +$2,500 (+500%)
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 12 }}>
              {putSteps.map((step, idx) => (
                <React.Fragment key={step.kicker}>
                  <div
                    style={{
                      flex: 1,
                      minHeight: 274,
                      backgroundColor: step.solid ? C.forest : C.paperWarm,
                      color: step.solid ? "#FFFDF9" : C.ink,
                      border: `3px solid ${step.solid ? C.ink : step.accent}`,
                      borderRadius: 20,
                      padding: "22px 24px",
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
                          fontSize: 32,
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
                          marginTop: 12,
                          fontSize: 21,
                          fontWeight: 600,
                          lineHeight: 1.36,
                          color: step.solid ? "rgba(255,253,249,0.92)" : C.muted,
                        }}
                      >
                        {step.body}
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        padding: "10px 14px",
                        borderRadius: 10,
                        backgroundColor: step.solid ? "rgba(20,20,20,0.28)" : step.soft,
                        border: `2px solid ${step.solid ? "rgba(255,253,249,0.45)" : step.accent}`,
                        fontFamily: FONT_MONO,
                        fontSize: 18,
                        fontWeight: 900,
                        color: step.solid ? "#FFFDF9" : step.accent,
                        textAlign: "center",
                      }}
                    >
                      {step.pill}
                    </div>
                  </div>
                  {idx === 0 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow label="SELL @ $100" sublabel="+$30 / share" tone="brass" progress={Math.max(0.42, step2In)} width={166} large />
                    </div>
                  )}
                  {idx === 1 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <FlowArrow label="MINUS FEE" sublabel="−$500 ticket" tone="ink" progress={Math.max(0.42, profitIn)} width={166} large />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="PUT OPTION"
            meaning="The right to SELL 100 shares at the locked-in strike price — works like insurance when you expect a drop."
            tone="danger"
            progress={1}
            large
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.25, phaseBIn) }}>
          {/* Main Mirror Payoff Chart Card + Right Outcome Summary */}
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
            {/* Left: Fixed-Aspect Editorial SVG Put Payoff Chart */}
            <div style={{ width: 1020, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    APEX SOLAR $100 PUT · $500 PREMIUM · NET PROFIT / LOSS AT EXPIRATION
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                    Put Option Payoff Chart (Mirror Image)
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 10,
                    backgroundColor: ninetyFiveIn > 0.2 ? C.brass : C.forest,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                  }}
                >
                  {ninetyFiveIn > 0.2 ? "BREAKEVEN: $95" : "INSURANCE FLOOR: −$500"}
                </div>
              </div>

              <svg width="1020" height="336" viewBox="0 0 760 250">
                {/* Horizontal Gridlines */}
                <line x1="90" y1="30" x2="695" y2="30" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />
                <line x1="90" y1="84" x2="695" y2="84" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="90" y1="138" x2="695" y2="138" stroke="rgba(20,20,20,0.08)" strokeWidth="1.2" />
                <line x1="90" y1="192" x2="695" y2="192" stroke="rgba(20,20,20,0.09)" strokeWidth="1.2" />

                {/* Shaded Profit (Left) & Loss (Right) Zones */}
                <polygon
                  points="96,165 96,30 386,165"
                  fill="rgba(15, 61, 46, 0.13)"
                  opacity={chartDraw}
                />
                <polygon
                  points="386,165 676,165 676,192 444,192"
                  fill="rgba(185, 28, 28, 0.12)"
                  opacity={tailProgress}
                />

                {/* Axes & Zero Line */}
                <line x1="90" y1="22" x2="90" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="90" y1="212" x2="695" y2="212" stroke={C.ink} strokeWidth="2.2" />
                <line x1="90" y1="165" x2="695" y2="165" stroke={C.ink} strokeWidth="2" strokeDasharray="6 5" />

                {/* Vertical Strike Guide ($100 at x=444) */}
                <line x1="444" y1="24" x2="444" y2="212" stroke={C.muted} strokeWidth="1.8" strokeDasharray="5 5" />

                {/* Y-Axis Labels */}
                <text x="82" y="34" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>+$2,500</text>
                <text x="82" y="88" textAnchor="end" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill={C.muted}>+$1,500</text>
                <text x="82" y="169" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>$0</text>
                <text x="82" y="196" textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>−$500</text>

                {/* X-Axis Ticks & Labels */}
                <line x1="96" y1="212" x2="96" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="96" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.forest}>$70 CRASH</text>

                <line x1="386" y1="212" x2="386" y2="218" stroke={C.brass} strokeWidth="2.5" />

                <line x1="444" y1="212" x2="444" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="444" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.ink}>$100 STRIKE</text>

                <line x1="676" y1="212" x2="676" y2="218" stroke={C.ink} strokeWidth="2" />
                <text x="676" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={C.oxblood}>$120 RALLY</text>

                <text x="265" y="245" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill={C.muted} letterSpacing="0.8">
                  APEX SOLAR STOCK PRICE AT EXPIRATION
                </text>

                {/* Put Payoff Polyline: Green Peak ($70 -> $95) + Red Dip ($95 -> $100) + Flat Red Floor ($100 -> $120) */}
                <line
                  x1="96"
                  y1="30"
                  x2={greenSegEndX.toFixed(1)}
                  y2={greenSegEndY.toFixed(1)}
                  stroke={C.forest}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                {tailProgress > 0.01 && (
                  <line
                    x1="386"
                    y1="165"
                    x2={redDropEndX.toFixed(1)}
                    y2={redDropEndY.toFixed(1)}
                    stroke={C.oxblood}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                )}
                {tailProgress > 0.22 && (
                  <line
                    x1="444"
                    y1="192"
                    x2={floorRightX.toFixed(1)}
                    y2="192"
                    stroke={C.oxblood}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                )}

                {/* $70 Crash Peak Callout (+$2,500) */}
                <g opacity={clamp01(chartDraw * 1.8)}>
                  <line x1="104" y1="30" x2="136" y2="28" stroke={C.forest} strokeWidth="2.2" />
                  <rect x="136" y="12" width="204" height="32" rx="8" fill={C.forest} stroke={C.ink} strokeWidth="2" />
                  <text x="238" y="33" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                    $70 CRASH → +$2,500 (+500%)
                  </text>
                  <circle cx="96" cy="30" r="7.5" fill={C.forest} stroke={C.ink} strokeWidth="2.4" />
                </g>

                {/* $95 Breakeven Dot & Callout (pulses cleanly on fNinetyFive) */}
                {chartDraw > 0.48 && (
                  <g opacity={clamp01((chartDraw - 0.48) * 3)}>
                    {ninetyFiveIn > 0.05 && (
                      <circle cx="386" cy="165" r={12 + (1 - ninetyFiveIn) * 8} fill="rgba(217,119,6,0.24)" />
                    )}
                    <line x1="386" y1="114" x2="386" y2="156" stroke={C.brass} strokeWidth="2.2" strokeDasharray="4 3" />
                    <rect
                      x="300"
                      y="82"
                      width="182"
                      height="32"
                      rx="8"
                      fill={ninetyFiveIn > 0.2 ? C.brass : C.card}
                      stroke={C.ink}
                      strokeWidth="2.2"
                    />
                    <text
                      x="391"
                      y="103"
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize="12.5"
                      fontWeight="900"
                      fill={ninetyFiveIn > 0.2 ? "#FFFDF9" : C.ink}
                    >
                      $95 BREAKEVEN ($0)
                    </text>
                    <circle
                      cx="386"
                      cy="165"
                      r={ninetyFiveIn > 0.2 ? 8 : 6.5}
                      fill={C.brass}
                      stroke={C.ink}
                      strokeWidth="2.4"
                    />
                  </g>
                )}

                {/* Flat Floor Callout ($100-$120 Max Loss -$500) */}
                {tailProgress > 0.5 && (
                  <g opacity={clamp01((tailProgress - 0.5) * 2.4)}>
                    <line x1="624" y1="142" x2="624" y2="186" stroke={C.oxblood} strokeWidth="2" strokeDasharray="4 4" />
                    <rect x="502" y="108" width="246" height="34" rx="8" fill={C.oxblood} stroke={C.ink} strokeWidth="2" />
                    <text x="625" y="130" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
                      FLAT FLOOR: MAX LOSS −$500
                    </text>
                    <circle cx="444" cy="192" r="6" fill={C.card} stroke={C.ink} strokeWidth="2.4" />
                    <circle cx="676" cy="192" r="7" fill={C.oxblood} stroke={C.ink} strokeWidth="2.4" />
                  </g>
                )}
              </svg>
            </div>

            {/* Right Sidebar: Put Outcomes & Breakeven Summary */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
              <div
                style={{
                  backgroundColor: C.forestSoft,
                  border: `3px solid ${C.forest}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  OUTCOME 01 · CRASH TO $70
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  Crash Windfall: +$2,500
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  Buy @ $70, force sale @ $100 strike, minus $500 ticket (+500%).
                </div>
              </div>

              <div
                style={{
                  backgroundColor: C.oxbloodSoft,
                  border: `3px solid ${C.oxblood}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                  OUTCOME 02 · RALLY TO $120
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                  Unused Insurance: −$500
                </div>
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 600, marginTop: 4, lineHeight: 1.32 }}>
                  Nobody sells a $120 stock for $100 — Put expires, capped at $500 loss.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: ninetyFiveIn > 0.2 ? C.brass : C.paperWarm,
                  color: ninetyFiveIn > 0.2 ? "#FFFDF9" : C.ink,
                  border: `3px solid ${ninetyFiveIn > 0.2 ? C.ink : C.brass}`,
                  borderRadius: 18,
                  padding: "16px 22px",
                  transform: `translateY(${interpolate(ninetyFiveIn, [0, 1], [6, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: ninetyFiveIn > 0.2 ? "#FEF3C7" : C.brass,
                    letterSpacing: "0.06em",
                  }}
                >
                  PUT BREAKEVEN FORMULA
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, marginTop: 6 }}>
                  $100 STRIKE − $5 FEE = $95
                </div>
              </div>
            </div>
          </div>

          {/* Pre-reserved bottom slot: Breakeven note swaps into WhyItMatteredBar */}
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
                  PUT PAYOFF RULE
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 25, fontWeight: 800, color: C.ink }}>
                  Profit grows below $95 breakeven · Loss stays capped at −$500 above $100
                </span>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
              <WhyItMatteredBar
                tag="WHY PUTS MATTER IN REAL FINANCE"
                text="Most pros don't buy Puts just to gamble on crashes — pension funds and investors use them like seatbelts to protect portfolios during storms."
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
