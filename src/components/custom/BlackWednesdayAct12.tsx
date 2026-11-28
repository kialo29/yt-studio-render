import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BankEdifice, C, FONT_DISPLAY, FONT_MONO, FlowArrow, HeroBannerCard,
  MarginalSceneProps, MetricCompareGrid, PlainEnglishDecoder,
  WideMarginalStage, WhyItMatteredBar, trig,
} from "./MarginalWidePrimitives";

const STAGE_COL: React.CSSProperties = { width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", alignItems: "center" };
const SHADOW_CARD: React.CSSProperties = { backgroundColor: C.card, borderRadius: 24, boxShadow: "10px 10px 0 rgba(20,20,20,0.11)" };

const SLOT: React.CSSProperties = { width: "100%", minHeight: 96 };

function pop(frame: number, start: number, fps: number, stiffness = 145): number {
  return frame >= start ? spring({ frame: frame - start, fps, config: { damping: 14, stiffness } }) : 0;
}

// ============================================================================
// ACT 1: BwAct1Paradox ("bw-1-paradox")
// Phase A: Quantum Fund +$1B vs Bank of England -£3.3B + Black Wednesday banner
// Phase B: 1990 ERM 2.95 DM target / 2.78 DM floor gauge + decoder + trap bar
// ============================================================================
export const BwAct1Paradox: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThreePointThree = trig(wordTimings, "three point three", fps, 5.5, 0.25);
  const fErm = trig(wordTimings, "in 1990", fps, 11.5, 0.28);
  const fFloor = trig(wordTimings, "two point seven eight", fps, 19.5, 0.25);
  const fTrap = trig(wordTimings, "what did that trap", fps, 24.5, 0.28);

  const isPhaseB = frame >= fErm;
  const threeIn = pop(frame, fThreePointThree, fps);
  const ermIn = pop(frame, fErm, fps, 135);
  const trapIn = pop(frame, fTrap, fps);
  const floorIn =
    frame >= fFloor
      ? interpolate(frame, [fFloor, fFloor + 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const headline = !isPhaseB
    ? "One Afternoon. $1 Billion Won. £3.3 Billion Burned."
    : frame >= fTrap
    ? "London Handed Interest-Rate Control to Frankfurt"
    : "1990: Britain Locked the Pound Inside the ERM";
  const subline = !isPhaseB
    ? "How one hedge fund manager outmuscled Britain's central bank"
    : frame >= fTrap
    ? "Holding an artificially high pound meant copying German monetary policy"
    : "A European currency peg pinned sterling near 2.95 German marks";

  const dotX = interpolate(floorIn, [0, 1], [340, 720]);
  const dotY = interpolate(floorIn, [0, 1], [118, 198]);

  return (
    <WideMarginalStage
      chapter="01 · THE $1 BILLION BET"
      yearPill={!isPhaseB ? "SEPT 16, 1992" : "1990 · ERM"}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 30 }}>
          <MetricCompareGrid
            minHeight={400}
            items={[
              {
                tag: "QUANTUM FUND (GEORGE SOROS)",
                title: "One Afternoon Windfall",
                highlight: "+$1B PROFIT IN 1 AFTERNOON",
                highlightStyle: "pill",
                body: "One hedge fund spotted an unsustainable currency peg and bet against the pound with laser precision.",
                footerPill: "PRIVATE CAPITAL · 1 TRADE · HISTORIC WIN",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "BANK OF ENGLAND",
                title: "Failed Currency Defense",
                highlight: "−£3.3B RESERVES BURNED",
                highlightStyle: "pill",
                body: "Britain's central bank spent billions in foreign reserves trying and failing to stop the sell-off.",
                footerPill: "CENTRAL BANK · OUTMUSCLED BY THE MARKET",
                tone: "danger",
                progress: Math.max(0.58, threeIn),
              },
            ]}
          />
          <HeroBannerCard
            kicker="SEPTEMBER 16, 1992 · BLACK WEDNESDAY"
            headline="+$1B Hedge Fund Win vs £3.3B Central Bank Loss"
            idleHeadline="+$1B Hedge Fund Win vs £3.3B Central Bank Loss"
            badge="PEG SHATTERED"
            idleBadge="1 AFTERNOON"
            tone="brass"
            progress={threeIn}
          />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 22, opacity: Math.max(0.2, ermIn) }}>
          <div style={{ ...SHADOW_CARD, width: "100%", border: `3.5px solid ${C.ink}`, padding: "26px 36px", display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                    STERLING TO DEUTSCHE MARK · ERM CORRIDOR
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                    £1 = 2.95 DM Target · 2.78 DM Hard Floor
                  </div>
                </div>
                <div style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: floorIn > 0.25 ? C.oxblood : C.forest, color: "#FFFDF9", border: `2.5px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, whiteSpace: "nowrap" }}>
                  {floorIn > 0.25 ? "FLOOR UNDER PRESSURE" : "±6% ALLOWED BAND"}
                </div>
              </div>

              <svg width="100%" height="260" viewBox="0 0 1060 260" style={{ overflow: "visible" }}>
                <rect x="64" y="34" width="676" height="168" rx="8" fill={C.forestSoft} />
                <rect x="64" y="202" width="676" height="46" rx="6" fill={floorIn > 0.1 ? "rgba(185,28,28,0.16)" : "rgba(185,28,28,0.08)"} />

                <line x1="64" y1="34" x2="740" y2="34" stroke={C.muted} strokeWidth="2" strokeDasharray="8 8" />
                <text x="54" y="40" textAnchor="end" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>3.13</text>
                <text x="756" y="40" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>3.13 DM CEILING (+6%)</text>

                <line x1="64" y1="118" x2="740" y2="118" stroke={C.forest} strokeWidth="4" />
                <text x="54" y="124" textAnchor="end" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.forest}>2.95</text>
                <rect x="752" y="99" width="302" height="36" rx="8" fill={C.forest} stroke={C.ink} strokeWidth="2.2" />
                <text x="903" y="123" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FFFDF9">£1 = 2.95 DM TARGET</text>

                <line x1="64" y1="202" x2="740" y2="202" stroke={C.oxblood} strokeWidth={floorIn > 0.1 ? 5 : 3.5} strokeDasharray="12 8" />
                <text x="54" y="208" textAnchor="end" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.oxblood}>2.78</text>
                <rect x="752" y="183" width="302" height="38" rx="8" fill={C.oxblood} stroke={C.ink} strokeWidth="2.4" />
                <text x="903" y="208" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill="#FFFDF9">2.78 DM FLOOR — MUST DEFEND</text>

                <path d={`M 90 118 L 340 118 Q 530 122 ${dotX.toFixed(1)} ${dotY.toFixed(1)}`} fill="none" stroke={floorIn > 0.35 ? C.oxblood : C.brass} strokeWidth="6" strokeLinecap="round" />
                <circle cx={dotX} cy={dotY} r="11" fill={floorIn > 0.35 ? C.oxblood : C.brass} stroke={C.ink} strokeWidth="3" />
                <text x="402" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill={C.oxblood}>
                  BREACH ZONE · BELOW 2.78 DM BREAKS BRITAIN&apos;S ERM PROMISE
                </text>
              </svg>
            </div>

            <div style={{ width: 380, flexShrink: 0, backgroundColor: C.paperWarm, border: `3px solid ${trapIn > 0.2 ? C.oxblood : C.ink}`, borderRadius: 20, padding: "18px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ width: 215, height: 190, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BankEdifice variant="local" name="BANK OF ENGLAND" pillText={trapIn > 0.2 ? "RATES SET IN FRANKFURT" : "DEFENDS 2.78 FLOOR"} pillTone={trapIn > 0.2 ? "danger" : "forest"} scale={0.76} />
              </div>
              <div style={{ width: "100%", padding: "12px 14px", borderRadius: 12, backgroundColor: trapIn > 0.2 ? C.oxblood : C.card, color: trapIn > 0.2 ? "#FFFDF9" : C.ink, border: `2.5px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, textAlign: "center" }}>
                {trapIn > 0.2 ? "LONDON LOST RATE CONTROL" : "1990: BRITAIN JOINS ERM"}
              </div>
            </div>
          </div>

          <PlainEnglishDecoder acronym="ERM" meaning="Exchange Rate Mechanism — a European promise to lock the British pound near 2.95 German marks, never letting it drop below 2.78." tone="forest" progress={ermIn} large />
          <div style={SLOT}>
            <WhyItMatteredBar tag="WHAT THAT TRAPPED BRITAIN INTO" text="To keep the pound artificially high, London handed control of British interest rates to Frankfurt." tone="danger" progress={trapIn} large />
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: BwAct2OneWayBet ("bw-2-one-way-bet")
// Phase A: Germany (Bundesbank boom/hikes) vs UK (recession/10% peg) + Peg Trap
// Phase B: 3-Step Short Selling Flow + SHORT SELLING decoder + Asymmetry bar
// ============================================================================
export const BwAct2OneWayBet: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBritain = trig(wordTimings, "recession-hit britain", fps, 7.5, 0.25);
  const fSoros = trig(wordTimings, "george soros", fps, 15.0, 0.28);
  const fShort = trig(wordTimings, "short selling", fps, 21.0, 0.26);
  const fSell = trig(wordTimings, "sell them for marks", fps, 23.8, 0.24);
  const fBuyBack = trig(wordTimings, "buying them back", fps, 26.2, 0.24);
  const fTenBillion = trig(wordTimings, "ten billion dollars", fps, 28.5, 0.24);
  const fWhy = trig(wordTimings, "why did that asymmetry", fps, 31.0, 0.28);

  const isPhaseB = frame >= fSoros;
  const britainIn = pop(frame, fBritain, fps);
  const sorosIn = pop(frame, fSoros, fps, 135);
  const shortIn = pop(frame, fShort, fps);
  const sellIn = pop(frame, fSell, fps);
  const buyBackIn = pop(frame, fBuyBack, fps);
  const tenIn = pop(frame, fTenBillion, fps, 155);
  const whyIn = pop(frame, fWhy, fps);

  const headline = !isPhaseB
    ? "Two Economies Collided — One Interest Rate"
    : frame >= fWhy
    ? "Heads Soros Wins a Fortune — Tails He Loses Pennies"
    : "Soros & Druckenmiller Spotted a $10B One-Way Bet";
  const subline = !isPhaseB
    ? "German reunification boomed while recession-hit Britain remained locked at 10%"
    : "How short selling turns a broken currency peg into an asymmetric windfall";

  const steps = [
    {
      kicker: "STEP 01 · BORROW",
      title: "1. BORROW £10B",
      badge: "BORROW POUNDS TODAY",
      body: "Quantum Fund borrows billions in sterling while the pound is still propped up near the peg.",
      footer: "DOWNSIDE: SMALL FEE ONLY",
      accent: C.forest,
      soft: C.forestSoft,
      progress: Math.max(0.7, sorosIn),
    },
    {
      kicker: "STEP 02 · CONVERT",
      title: "2. SELL FOR MARKS",
      badge: tenIn > 0.2 ? "$10B AGAINST STERLING" : "DUMP £ · BUY DM",
      body: "Immediately sell borrowed pounds for strong German marks, piling massive pressure on the 2.78 floor.",
      footer: tenIn > 0.2 ? "WAGER: $10 BILLION BET" : "EXCHANGE INTO MARKS",
      accent: tenIn > 0.2 ? C.oxblood : C.brass,
      soft: tenIn > 0.2 ? C.oxbloodSoft : C.brassSoft,
      progress: Math.max(0.42, sellIn),
    },
    {
      kicker: "STEP 03 · PROFIT",
      title: "3. BUY BACK CHEAPER",
      badge: "REPAY AFTER CRASH",
      body: "Once Britain snaps and sterling plunges, buy pounds back cheaply, repay the loan, and pocket the spread.",
      footer: "UPSIDE: +$1B FORTUNE",
      accent: C.oxblood,
      soft: C.oxbloodSoft,
      progress: Math.max(0.42, buyBackIn),
    },
  ];

  return (
    <WideMarginalStage
      chapter="02 · THE ONE-WAY TRADE"
      yearPill={!isPhaseB ? "1990–1992" : frame >= fTenBillion ? "$10B SHORT" : "SEPT 1992"}
      headline={headline}
      subline={subline}
    >
      {!isPhaseB ? (
        <div style={{ ...STAGE_COL, gap: 30 }}>
          <MetricCompareGrid
            minHeight={430}
            items={[
              {
                tag: "GERMANY · BUNDESBANK",
                title: "POST-REUNIFICATION BOOM",
                highlight: "HIKED RATES TO FIGHT INFLATION",
                highlightStyle: "pill",
                body: "Rebuilding East Germany triggered heavy spending and inflation risk — so Frankfurt pushed interest rates up sharply.",
                footerPill: "BOOMING ECONOMY · NEEDED TIGHT MONEY",
                tone: "forest",
                progress: 1,
              },
              {
                tag: "UK · BANK OF ENGLAND",
                title: "DEEP RECESSION",
                highlight: "STUCK AT 10% RATES TO HOLD PEG",
                highlightStyle: "pill",
                body: "Recession-hit Britain desperately needed rate cuts — yet had to hold rates at a painful 10% to keep sterling inside the ERM.",
                footerPill: "SHRINKING ECONOMY · TRAPPED BY THE PEG",
                tone: "danger",
                progress: Math.max(0.55, britainIn),
              },
            ]}
          />
          <PlainEnglishDecoder acronym="CURRENCY PEG TRAP" meaning="When two countries lock their exchange rate, the weaker economy must match the stronger economy's high interest rates — even during a deep recession." tone="brass" progress={1} large />
        </div>
      ) : (
        <div style={{ ...STAGE_COL, gap: 24, opacity: Math.max(0.2, sorosIn) }}>
          <div style={{ width: "100%", display: "flex", alignItems: "stretch", justifyContent: "space-between", gap: 14 }}>
            {steps.map((step, idx) => (
              <React.Fragment key={step.title}>
                <div style={{ ...SHADOW_CARD, flex: 1, minHeight: 350, border: `3.5px solid ${step.accent}`, borderRadius: 22, padding: "28px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: step.progress, transform: `translateY(${interpolate(step.progress, [0, 1], [14, 0]).toFixed(1)}px)` }}>
                  <div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: step.accent, letterSpacing: "0.07em" }}>{step.kicker}</div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 31, fontWeight: 900, color: C.ink, marginTop: 8, lineHeight: 1.12 }}>{step.title}</div>
                    <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 10, backgroundColor: step.soft, border: `2px solid ${step.accent}`, fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: step.accent }}>{step.badge}</div>
                    <div style={{ marginTop: 14, fontSize: 21, color: C.muted, fontWeight: 600, lineHeight: 1.38 }}>{step.body}</div>
                  </div>
                  <div style={{ marginTop: 18, padding: "12px 16px", borderRadius: 12, backgroundColor: step.accent, color: "#FFFDF9", border: `2px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, textAlign: "center" }}>
                    {step.footer}
                  </div>
                </div>
                {idx === 0 && (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <FlowArrow label="SELL £" sublabel="For Marks" tone="brass" progress={Math.max(0.45, sellIn)} width={175} large />
                  </div>
                )}
                {idx === 1 && (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <FlowArrow label="CRASH" sublabel="£ Drops" tone="danger" progress={Math.max(0.45, buyBackIn)} width={175} large />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div style={SLOT}>
            <PlainEnglishDecoder acronym="SHORT SELLING" meaning="Borrowing pounds today to sell them for German marks, then buying them back cheaper after a crash to pocket the profit." tone="forest" progress={shortIn} large />
          </div>
          <div style={SLOT}>
            <WhyItMatteredBar tag="WHY THE ASYMMETRY MATTERED" text="If Britain held the peg, Soros lost pennies in fees — if Britain blinked, he pocketed a billion-dollar fortune." tone="danger" progress={whyIn} large />
          </div>
        </div>
      )}
    </WideMarginalStage>
  );
};
