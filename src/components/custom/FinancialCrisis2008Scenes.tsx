import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BankEdifice,
  C,
  CdoTrancheTower,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  GfcSceneProps,
  MapleStreetHome,
  MarginalStage,
  PlainEnglishDecoder,
  WhyItMatteredBar,
  clamp01,
  trig,
} from "./FinancialCrisis2008Primitives";

// ============================================================================
// ACT 1: GfcAct1Paradox ("gfc-1-paradox")
// The $11 Trillion Paradox -> Meet Sam at 142 Maple St -> Global 2008 Freeze
// ============================================================================
export const GfcAct1Paradox: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTitan = trig(wordTimings, "wall street giant", fps, 5.2, 0.25);
  const fEleven = trig(wordTimings, "eleven trillion", fps, 7.6, 0.25);
  const fSam = trig(wordTimings, "meet sam", fps, 16.5, 0.28);
  const fLocalBank = trig(wordTimings, "local bank vault", fps, 25.0, 0.25);
  const fContained = trig(wordTimings, "safely contained", fps, 32.0, 0.28);
  const fSept2008 = trig(wordTimings, "september 2008", fps, 36.0, 0.28);
  const fHubs = trig(wordTimings, "new york", fps, 42.0, 0.25);
  const fLondon = trig(wordTimings, "london", fps, 43.0, 0.22);
  const fTokyo = trig(wordTimings, "tokyo", fps, 44.0, 0.22);
  const fPlunge = trig(wordTimings, "halting factory", fps, 46.5, 0.25);
  const fChanged = trig(wordTimings, "what had changed", fps, 51.0, 0.28);

  const phase: "paradox" | "oldworld" | "contagion" =
    frame >= fSept2008 ? "contagion" : frame >= fSam ? "oldworld" : "paradox";

  const headline =
    phase === "contagion"
      ? frame >= fChanged
        ? "Suburban Homes Were Wired Into Global Finance"
        : "September 2008: One Street Freezes the World"
      : phase === "oldworld"
      ? frame >= fContained
        ? "In the Old World, One Default Stayed on One Street"
        : "Meet Sam — 142 Maple Street ($300,000 Home)"
      : frame >= fEleven
      ? "How Did Suburban Mortgages Erase $11 Trillion?"
      : "The $11 Trillion Paradox of 2008";

  const subline =
    phase === "contagion"
      ? "When Maple Street defaulted, credit froze from New York to London to Tokyo"
      : phase === "oldworld"
      ? "For decades, a home loan stayed quietly inside one local bank vault"
      : "A 158-year-old Wall Street giant collapsed in a single autumn";

  const titanIn =
    frame >= fTitan
      ? spring({ frame: frame - fTitan, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const elevenIn =
    frame >= fEleven
      ? spring({ frame: frame - fEleven, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const samIn =
    frame >= fSam
      ? spring({ frame: frame - fSam, fps, config: { damping: 15, stiffness: 125 } })
      : 0;
  const bankIn =
    frame >= fLocalBank
      ? spring({ frame: frame - fLocalBank, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const contIn =
    frame >= fContained
      ? spring({ frame: frame - fContained, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const septIn =
    frame >= fSept2008
      ? spring({ frame: frame - fSept2008, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const nyIn =
    frame >= fHubs
      ? spring({ frame: frame - fHubs, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const lonIn =
    frame >= fLondon
      ? spring({ frame: frame - fLondon, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const tokIn =
    frame >= fTokyo
      ? spring({ frame: frame - fTokyo, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const plungeIn =
    frame >= fPlunge
      ? spring({ frame: frame - fPlunge, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const changedIn =
    frame >= fChanged
      ? spring({ frame: frame - fChanged, fps, config: { damping: 15, stiffness: 140 } })
      : 0;

  return (
    <MarginalStage
      chapter="01 · THE $11 TRILLION PARADOX"
      yearPill={phase === "contagion" ? "SEPT 2008" : phase === "oldworld" ? "THE OLD MODEL" : "AUTUMN 2008"}
      headline={headline}
      subline={subline}
    >
      {phase === "paradox" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1260,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 34,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 18,
                padding: "30px 28px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                  color: C.forest,
                  letterSpacing: "0.1em",
                  marginBottom: 10,
                }}
              >
                THE SPARK
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 34,
                  fontWeight: 800,
                  color: C.ink,
                }}
              >
                Missed House Payments
              </div>
              <div style={{ marginTop: 8, fontSize: 19, color: C.muted, fontWeight: 500 }}>
                Ordinary American suburbs
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${titanIn > 0.2 ? C.oxblood : C.border}`,
                borderRadius: 18,
                padding: "30px 28px",
                boxShadow: "7px 7px 0 rgba(185,28,28,0.12)",
                textAlign: "center",
                opacity: titanIn,
                transform: `translateY(${interpolate(titanIn, [0, 1], [22, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                  color: C.oxblood,
                  letterSpacing: "0.1em",
                  marginBottom: 10,
                }}
              >
                TOPPLED OVERNIGHT
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 34,
                  fontWeight: 800,
                  color: C.ink,
                }}
              >
                158-Year-Old Giant
              </div>
              <div style={{ marginTop: 8, fontSize: 19, color: C.muted, fontWeight: 500 }}>
                Lehman Brothers · Founded 1850
              </div>
            </div>
          </div>

          {elevenIn > 0.01 && (
            <div
              style={{
                width: "100%",
                maxWidth: 960,
                backgroundColor: C.oxblood,
                color: "#FFFDF9",
                border: `3px solid ${C.ink}`,
                borderRadius: 20,
                padding: "30px 44px",
                boxShadow: "9px 9px 0 rgba(20,20,20,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                opacity: elevenIn,
                transform: `scale(${interpolate(elevenIn, [0, 1], [0.92, 1]).toFixed(3)})`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    opacity: 0.88,
                  }}
                >
                  GLOBAL WEALTH ERASED · AUTUMN 2008
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 64,
                    fontWeight: 900,
                    lineHeight: 1.05,
                    marginTop: 4,
                  }}
                >
                  $11,000,000,000,000
                </div>
              </div>
              <div
                style={{
                  padding: "12px 22px",
                  borderRadius: 12,
                  backgroundColor: "rgba(20,20,20,0.28)",
                  border: "2px solid rgba(255,253,249,0.4)",
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  whiteSpace: "nowrap",
                }}
              >
                −$11 TRILLION
              </div>
            </div>
          )}
        </div>
      )}

      {phase === "oldworld" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
            }}
          >
            <div style={{ opacity: samIn, transform: `scale(${(0.92 + samIn * 0.08).toFixed(3)})` }}>
              <MapleStreetHome
                primaryPill="$300,000 HOME"
                secondaryPill="142 MAPLE ST"
                secondaryTone="forest"
                mood={contIn > 0.2 ? "worried" : "happy"}
                scale={1.04}
              />
            </div>

            <FlowArrow
              label="30-YEAR MORTGAGE"
              sublabel="Held in local vault"
              tone="forest"
              progress={bankIn}
              width={250}
            />

            <div style={{ opacity: bankIn, transform: `translateX(${interpolate(bankIn, [0, 1], [32, 0]).toFixed(1)}px)` }}>
              <BankEdifice
                variant="local"
                name="HARBORVIEW BANK"
                pillText={contIn > 0.2 ? "1 LOCAL LOSS ONLY" : "LOCAL BANK VAULT"}
                pillTone={contIn > 0.2 ? "brass" : "forest"}
                scale={1.04}
              />
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHAT THAT MEANT"
            text="In the old system, if Sam defaulted, one local bank took one local loss — keeping suburban risk safely contained on one street."
            tone="forest"
            progress={contIn}
          />
        </div>
      )}

      {phase === "contagion" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1360,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
              opacity: septIn,
            }}
          >
            <MapleStreetHome
              primaryPill="MAPLE ST DEFAULTS"
              secondaryPill="SEPT 2008"
              secondaryTone="danger"
              mood="shocked"
              underwater
              scale={0.92}
            />

            <FlowArrow
              label="GLOBAL SHOCKWAVE"
              sublabel="Credit freeze"
              tone="danger"
              progress={nyIn}
              width={205}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 13, width: 410 }}>
              {[
                { city: "NEW YORK", detail: "Wall Street interbank freeze", p: nyIn },
                { city: "LONDON", detail: "City of London liquidity crunch", p: lonIn },
                { city: "TOKYO", detail: "Asian export & credit halt", p: tokIn },
              ].map((hub) => (
                <div
                  key={hub.city}
                  style={{
                    backgroundColor: C.card,
                    border: `2.5px solid ${C.oxblood}`,
                    borderRadius: 14,
                    padding: "13px 20px",
                    boxShadow: "5px 5px 0 rgba(185,28,28,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: hub.p,
                    transform: `translateX(${interpolate(hub.p, [0, 1], [28, 0]).toFixed(1)}px)`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 19,
                        fontWeight: 900,
                        color: C.oxblood,
                      }}
                    >
                      {hub.city}
                    </div>
                    <div style={{ fontSize: 15, color: C.muted, fontWeight: 600 }}>
                      {hub.detail}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "5px 12px",
                      borderRadius: 8,
                      backgroundColor: C.oxblood,
                      color: "#FFFDF9",
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                    }}
                  >
                    FROZEN
                  </div>
                </div>
              ))}
            </div>
          </div>

          {plungeIn > 0.01 && frame < fChanged && (
            <div
              style={{
                display: "flex",
                gap: 18,
                width: "100%",
                maxWidth: 1140,
                opacity: plungeIn,
              }}
            >
              {[
                "BANKS STOPPED LENDING",
                "FACTORY CREDIT HALTED",
                "RETIREMENT SAVINGS WIPED",
              ].map((txt) => (
                <div
                  key={txt}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "13px 16px",
                    borderRadius: 12,
                    backgroundColor: C.paperWarm,
                    border: `2px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: C.ink,
                  }}
                >
                  {txt}
                </div>
              ))}
            </div>
          )}

          <WhyItMatteredBar
            tag="WHAT HAD CHANGED?"
            text="The safety wall was gone — Wall Street had wired ordinary suburban homes straight into the core of the global financial system."
            tone="danger"
            progress={changedIn}
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 2: GfcAct2CheapMoney ("gfc-2-cheap-money")
// Fed cuts 6.5% -> 1% + What That Meant -> Securitisation + Why It Mattered
// ============================================================================
export const GfcAct2CheapMoney: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSlashed = trig(wordTimings, "slashed interest", fps, 6.0, 0.25);
  const fOnePct = trig(wordTimings, "just one percent", fps, 10.0, 0.25);
  const fRateWhy = trig(wordTimings, "what did that mean", fps, 12.2, 0.26);
  const fTrillions = trig(wordTimings, "poured trillions", fps, 19.5, 0.28);
  const fRewired = trig(wordTimings, "rewired", fps, 24.0, 0.28);
  const fHarborview = trig(wordTimings, "harborview bank", fps, 28.0, 0.26);
  const fSecur = trig(wordTimings, "called securitisation", fps, 36.0, 0.28);
  const fMeridian = trig(wordTimings, "meridian capital", fps, 42.0, 0.28);
  const fSecurWhy = trig(wordTimings, "why did that matter", fps, 47.0, 0.28);

  const isAssemblyPhase = frame >= fRewired;

  const rateDropT =
    frame >= fSlashed
      ? interpolate(frame, [fSlashed, Math.max(fSlashed + 18, fOnePct + 8)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const currentRate = 6.5 - 5.5 * rateDropT;
  const rateWhyIn =
    frame >= fRateWhy
      ? spring({ frame: frame - fRateWhy, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const trillionsIn =
    frame >= fTrillions
      ? spring({ frame: frame - fTrillions, fps, config: { damping: 14, stiffness: 135 } })
      : 0;

  const harbIn =
    frame >= fHarborview
      ? spring({ frame: frame - fHarborview, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const securIn =
    frame >= fSecur
      ? spring({ frame: frame - fSecur, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const merIn =
    frame >= fMeridian
      ? spring({ frame: frame - fMeridian, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const securWhyIn =
    frame >= fSecurWhy
      ? spring({ frame: frame - fSecurWhy, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline = !isAssemblyPhase
    ? frame >= fRateWhy
      ? "1% Rates Forced Global Investors to Chase Housing Yield"
      : frame >= fSlashed
      ? "The Federal Reserve Slashed Rates From 6.5% to 1%"
      : "Step 1: The Cheap Money Engine (2001–2004)"
    : frame >= fSecurWhy
    ? "Paid Per Loan Sold — Rewarding Volume Over Safety"
    : frame >= fMeridian
    ? "Securitisation: Sell the Loan Next Week for Instant Cash"
    : frame >= fSecur
    ? "The New Assembly Line: Securitisation"
    : "Banks Rewired the Entire Mortgage Assembly Line";

  const subline = !isAssemblyPhase
    ? "When safe government bonds paid ~1%, global money flooded into US real estate"
    : "Compare the 30-year local vault model with Wall Street's originate-to-distribute machine";

  const chartPts = [
    { yr: "2000", r: 6.5 },
    { yr: "2001", r: 3.8 },
    { yr: "2002", r: 1.7 },
    { yr: "2003", r: 1.1 },
    { yr: "2004", r: 1.0 },
  ];

  return (
    <MarginalStage
      chapter="02 · THE CHEAP MONEY ENGINE"
      yearPill={!isAssemblyPhase ? "2001–2004" : "SECURITISATION"}
      headline={headline}
      subline={subline}
    >
      {!isAssemblyPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: 36,
            }}
          >
            <BankEdifice
              variant="fed"
              name="FEDERAL RESERVE"
              pillText={`FED FUNDS RATE: ${currentRate.toFixed(1)}%`}
              pillTone={rateDropT > 0.7 ? "brass" : "forest"}
              scale={1.0}
            />

            <div
              style={{
                width: 710,
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 20,
                padding: "24px 32px",
                boxShadow: "8px 8px 0 rgba(20,20,20,0.10)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: C.muted,
                    letterSpacing: "0.08em",
                  }}
                >
                  US FEDERAL FUNDS TARGET RATE
                </span>
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 40,
                    fontWeight: 900,
                    color: rateDropT > 0.7 ? C.brass : C.forest,
                  }}
                >
                  {currentRate.toFixed(1)}%
                </span>
              </div>

              <svg width="646" height="205" viewBox="0 0 646 205">
                {[0, 2, 4, 6].map((val) => {
                  const y = 175 - (val / 7) * 152;
                  return (
                    <g key={val}>
                      <line x1="42" y1={y} x2="626" y2={y} stroke="rgba(20,20,20,0.10)" strokeWidth="1.5" />
                      <text x="32" y={y + 5} textAnchor="end" fontFamily={FONT_MONO} fontSize="13" fontWeight="700" fill={C.muted}>
                        {val}%
                      </text>
                    </g>
                  );
                })}
                {chartPts.map((pt, idx) => {
                  const x = 80 + idx * 124;
                  const reveal = idx === 0 ? 1 : clamp01(rateDropT * 4 - (idx - 1) * 0.75);
                  const h = (pt.r / 7) * 152 * reveal;
                  const y = 175 - h;
                  const isLow = pt.r <= 1.2;
                  return (
                    <g key={pt.yr}>
                      <rect
                        x={x}
                        y={y}
                        width="66"
                        height={Math.max(0, h)}
                        rx="6"
                        fill={isLow ? C.brass : C.forest}
                        stroke={C.ink}
                        strokeWidth="2.4"
                        opacity={reveal > 0.02 ? 1 : 0}
                      />
                      {reveal > 0.6 && (
                        <text
                          x={x + 33}
                          y={y - 9}
                          textAnchor="middle"
                          fontFamily={FONT_MONO}
                          fontSize="15"
                          fontWeight="900"
                          fill={isLow ? C.brass : C.ink}
                        >
                          {pt.r.toFixed(1)}%
                        </text>
                      )}
                      <text
                        x={x + 33}
                        y="198"
                        textAnchor="middle"
                        fontFamily={FONT_MONO}
                        fontSize="14"
                        fontWeight="800"
                        fill={C.muted}
                      >
                        {pt.yr}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHAT THAT MEANT"
            text={
              trillionsIn > 0.2
                ? "Safe government bonds paid ~1% — so global investors grew desperate for higher returns and poured trillions into American mortgages."
                : "Safe government bonds suddenly paid almost nothing — pushing investors worldwide to hunt for higher-yielding assets."
            }
            tone="brass"
            progress={rateWhyIn}
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1380,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
            }}
          >
            <MapleStreetHome
              primaryPill="SAM'S $300K LOAN"
              secondaryPill="142 MAPLE ST"
              secondaryTone="forest"
              mood="happy"
              scale={0.86}
            />

            <FlowArrow
              label="MORTGAGE"
              sublabel={securIn > 0.2 ? "Originates loan" : "30-yr hold"}
              tone="forest"
              progress={Math.max(0.4, harbIn)}
              width={165}
            />

            <div style={{ opacity: Math.max(0.25, harbIn) }}>
              <BankEdifice
                variant="local"
                name="HARBORVIEW BANK"
                pillText={
                  securWhyIn > 0.2
                    ? "PAID PER LOAN SOLD"
                    : merIn > 0.2
                    ? "SELLS RISK IN 7 DAYS"
                    : "CHECKS INCOME ✓"
                }
                pillTone={securWhyIn > 0.2 ? "danger" : merIn > 0.2 ? "brass" : "forest"}
                scale={0.92}
              />
            </div>

            {merIn > 0.02 && (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <FlowArrow
                    label="SOLD IN 7 DAYS"
                    tone="brass"
                    progress={merIn}
                    width={185}
                  />
                  <FlowArrow
                    label="INSTANT CASH"
                    direction="left"
                    tone="forest"
                    progress={merIn}
                    width={185}
                  />
                </div>

                <div
                  style={{
                    opacity: merIn,
                    transform: `translateX(${interpolate(merIn, [0, 1], [28, 0]).toFixed(1)}px)`,
                  }}
                >
                  <BankEdifice
                    variant="wallstreet"
                    name="MERIDIAN CAPITAL"
                    pillText="WALL STREET PACKAGER"
                    pillTone="brass"
                    scale={0.92}
                  />
                </div>
              </>
            )}
          </div>

          {frame < fSecurWhy ? (
            <PlainEnglishDecoder
              acronym="SECURITISATION"
              meaning="Instead of keeping Sam's mortgage for 30 years, the local lender sells it to Wall Street within days — collecting instant cash while passing default risk onward."
              tone="forest"
              progress={securIn}
            />
          ) : (
            <WhyItMatteredBar
              tag="WHY IT MATTERED"
              text="Harborview got paid per loan sold, not per loan repaid — creating an incentive to push maximum volume over borrower safety."
              tone="danger"
              progress={securWhyIn}
            />
          )}
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 3: GfcAct3Subprime ("gfc-3-subprime")
// Subprime + NINJA + 20% -> 2/28 ARM Shock + Explicit 'What That Really Meant'
// ============================================================================
export const GfcAct3Subprime: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSubprime = trig(wordTimings, "subprime mortgages", fps, 8.0, 0.26);
  const fNinja = trig(wordTimings, "ninja loans", fps, 16.5, 0.26);
  const fNoInc = trig(wordTimings, "no income", fps, 18.2, 0.22);
  const fNoJob = trig(wordTimings, "no job", fps, 19.3, 0.22);
  const fNoAst = trig(wordTimings, "no assets", fps, 20.3, 0.22);
  const fTwenty = trig(wordTimings, "twenty percent", fps, 24.0, 0.26);
  const fArm = trig(wordTimings, "two-twenty-eight", fps, 31.0, 0.30);
  const fTeaser = trig(wordTimings, "one thousand four", fps, 39.0, 0.26);
  const fReset = trig(wordTimings, "automatically reset", fps, 45.0, 0.26);
  const fRefi = trig(wordTimings, "brokers promised", fps, 52.0, 0.26);
  const fArmWhy = trig(wordTimings, "what that really meant", fps, 56.5, 0.28);

  const isArmPhase = frame >= fArm;

  const subIn = frame >= fSubprime ? spring({ frame: frame - fSubprime, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const ninjaIn = frame >= fNinja ? spring({ frame: frame - fNinja, fps, config: { damping: 14, stiffness: 145 } }) : 0;
  const incIn = frame >= fNoInc ? spring({ frame: frame - fNoInc, fps, config: { damping: 14, stiffness: 160 } }) : 0;
  const jobIn = frame >= fNoJob ? spring({ frame: frame - fNoJob, fps, config: { damping: 14, stiffness: 160 } }) : 0;
  const astIn = frame >= fNoAst ? spring({ frame: frame - fNoAst, fps, config: { damping: 14, stiffness: 160 } }) : 0;
  const twentyIn = frame >= fTwenty ? spring({ frame: frame - fTwenty, fps, config: { damping: 14, stiffness: 140 } }) : 0;

  const armIn = frame >= fArm ? spring({ frame: frame - fArm, fps, config: { damping: 15, stiffness: 135 } }) : 0;
  const teaserT =
    frame >= fTeaser
      ? interpolate(frame, [fTeaser, fTeaser + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const resetT =
    frame >= fReset
      ? interpolate(frame, [fReset, fReset + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const refiIn = frame >= fRefi ? spring({ frame: frame - fRefi, fps, config: { damping: 14, stiffness: 145 } }) : 0;
  const armWhyIn = frame >= fArmWhy ? spring({ frame: frame - fArmWhy, fps, config: { damping: 14, stiffness: 145 } }) : 0;

  const displayBill = Math.round(1400 + 950 * resetT);

  const headline = !isArmPhase
    ? frame >= fTwenty
      ? "By 2006, Over 20% of New US Mortgages Were Subprime"
      : frame >= fNinja
      ? "Standards Fell So Low They Invented 'NINJA' Loans"
      : "Running Out of Safe Borrowers: Enter Subprime"
    : frame >= fArmWhy
    ? "Millions Held Loans Engineered to Explode If Prices Stalled"
    : frame >= fReset
    ? "Year 3 Automatic Reset: Sam's Bill Jumps to $2,350/mo"
    : "The 2/28 ARM: A Gentle Two-Year Teaser Rate";

  const subline = !isArmPhase
    ? "Wall Street wanted endless loans to package — so underwriting collapsed"
    : "Adjustable-Rate Mortgages hid the true monthly cost behind a 2-year teaser";

  return (
    <MarginalStage
      chapter="03 · THE SUBPRIME MACHINE"
      yearPill={!isArmPhase ? "2004–2006" : "2/28 ARM"}
      headline={headline}
      subline={subline}
    >
      {!isArmPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <PlainEnglishDecoder
            acronym="SUBPRIME"
            meaning="Mortgages issued to borrowers with thin savings, bruised credit scores, or unverified income — carrying a much higher risk of default."
            tone="brass"
            progress={Math.max(0.25, subIn)}
          />

          {ninjaIn > 0.01 && (
            <div
              style={{
                width: "100%",
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 18,
                padding: "26px 34px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                opacity: ninjaIn,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.oxblood,
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                NICKNAMED &ldquo;N.I.N.J.A. LOANS&rdquo;
              </div>
              <div style={{ display: "flex", gap: 18 }}>
                {[
                  { tag: "NI", title: "No Income", sub: "No payslips verified", p: incIn },
                  { tag: "NJ", title: "No Job", sub: "Employment unchecked", p: jobIn },
                  { tag: "NA", title: "No Assets", sub: "Zero cash deposit", p: astIn },
                ].map((chip) => (
                  <div
                    key={chip.tag}
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "16px 20px",
                      borderRadius: 12,
                      backgroundColor: C.oxbloodSoft,
                      border: `2px solid ${C.oxblood}`,
                      opacity: Math.max(0.15, chip.p),
                      transform: `scale(${(0.92 + chip.p * 0.08).toFixed(3)})`,
                    }}
                  >
                    <div
                      style={{
                        padding: "8px 14px",
                        borderRadius: 8,
                        backgroundColor: C.oxblood,
                        color: "#FFFDF9",
                        fontFamily: FONT_MONO,
                        fontSize: 22,
                        fontWeight: 900,
                      }}
                    >
                      {chip.tag}
                    </div>
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>{chip.title}</div>
                      <div style={{ fontSize: 15, color: C.muted, fontWeight: 600 }}>{chip.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {twentyIn > 0.01 && (
            <div
              style={{
                width: "100%",
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 18,
                padding: "24px 34px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                opacity: twentyIn,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 900,
                  marginBottom: 14,
                }}
              >
                <span style={{ color: C.ink }}>2006 NEW US MORTGAGES (10 × 10% BLOCKS)</span>
                <span style={{ color: C.oxblood }}>OVER 20% SUBPRIME</span>
              </div>
              <div style={{ display: "flex", gap: 8, height: 54 }}>
                {Array.from({ length: 10 }, (_, i) => {
                  const isSub = i < 2;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        borderRadius: 8,
                        backgroundColor: isSub ? C.oxblood : C.paperWarm,
                        border: `2px solid ${C.ink}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 14,
                        fontWeight: 900,
                        color: isSub ? "#FFFDF9" : C.muted,
                      }}
                    >
                      {isSub ? "SUB" : "10%"}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1340,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            opacity: armIn,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 54,
            }}
          >
            <MapleStreetHome
              primaryPill={`$${displayBill.toLocaleString()} / MO`}
              secondaryPill={resetT > 0.35 ? "YEAR 3 RESET!" : "YRS 1–2 TEASER"}
              secondaryTone={resetT > 0.35 ? "danger" : "forest"}
              mood={resetT > 0.35 ? "worried" : "happy"}
              roofBadge="+$950 / MONTH"
              roofBadgeTone="danger"
              roofBadgeProgress={resetT}
              scale={1.0}
            />

            <div
              style={{
                width: 650,
                backgroundColor: C.card,
                border: `2.5px solid ${resetT > 0.35 ? C.oxblood : C.ink}`,
                borderRadius: 20,
                padding: "28px 34px",
                boxShadow: "8px 8px 0 rgba(20,20,20,0.10)",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.muted,
                  letterSpacing: "0.08em",
                  marginBottom: 20,
                }}
              >
                2/28 ADJUSTABLE-RATE MORTGAGE (ARM)
              </div>

              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 800,
                    marginBottom: 8,
                  }}
                >
                  <span>YEARS 1–2 · TEASER RATE</span>
                  <span style={{ color: C.forest }}>$1,400 / mo</span>
                </div>
                <div
                  style={{
                    height: 42,
                    backgroundColor: C.paperWarm,
                    borderRadius: 10,
                    border: `2px solid ${C.ink}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${(59 * Math.max(0.1, teaserT)).toFixed(1)}%`,
                      height: "100%",
                      backgroundColor: C.forest,
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 14,
                      color: "#FFFDF9",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                    }}
                  >
                    AFFORDABLE AT SIGNING
                  </div>
                </div>
              </div>

              <div style={{ opacity: resetT > 0.02 ? 1 : 0.2 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    fontWeight: 900,
                    marginBottom: 8,
                  }}
                >
                  <span>YEAR 3 · AUTOMATIC RESET</span>
                  <span style={{ color: C.oxblood }}>$2,350 / mo (+68%)</span>
                </div>
                <div
                  style={{
                    height: 46,
                    backgroundColor: C.paperWarm,
                    borderRadius: 10,
                    border: `2px solid ${C.ink}`,
                    overflow: "hidden",
                    display: "flex",
                  }}
                >
                  <div
                    style={{
                      width: `${(59 * resetT).toFixed(1)}%`,
                      height: "100%",
                      backgroundColor: C.forest,
                    }}
                  />
                  <div
                    style={{
                      width: `${(41 * resetT).toFixed(1)}%`,
                      height: "100%",
                      backgroundColor: C.oxblood,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFDF9",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {resetT > 0.5 ? "+$950 SHOCK" : ""}
                  </div>
                </div>
              </div>

              {refiIn > 0.01 && (
                <div
                  style={{
                    marginTop: 18,
                    padding: "13px 18px",
                    borderRadius: 12,
                    backgroundColor: C.brassSoft,
                    border: `2px dashed ${C.brass}`,
                    fontFamily: FONT_BODY,
                    fontSize: 18,
                    fontWeight: 700,
                    color: C.ink,
                    opacity: refiIn,
                  }}
                >
                  Broker pitch: &ldquo;Don&apos;t worry — <strong>house prices always rise</strong>, so you&apos;ll just refinance!&rdquo;
                </div>
              )}
            </div>
          </div>

          {frame < fArmWhy ? (
            <PlainEnglishDecoder
              acronym="2/28 ARM"
              meaning="A 30-year mortgage with a low teaser rate for 2 years that automatically jumps to a much higher floating rate for the remaining 28 years."
              tone={resetT > 0.35 ? "danger" : "forest"}
              progress={armIn}
            />
          ) : (
            <WhyItMatteredBar
              tag="WHAT THAT REALLY MEANT"
              text="Millions of families held ticking-clock loans engineered to explode the instant house prices stopped climbing."
              tone="danger"
              progress={armWhyIn}
            />
          )}
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 4: GfcAct4CdoAlchemy ("gfc-4-cdo-alchemy")
// MBS -> 10-Block CDO -> EXPANDED CDO-Squared (Rejected BBB -> New AAA) + Takeaway
// ============================================================================
export const GfcAct4CdoAlchemy: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fMbs = trig(wordTimings, "mortgage-backed", fps, 7.5, 0.25);
  const fTen = trig(wordTimings, "ten-block tower", fps, 12.5, 0.28);
  const fTripleA = trig(wordTimings, "stamped them triple-a", fps, 22.0, 0.26);
  const fMezz = trig(wordTimings, "middle blocks", fps, 27.0, 0.26);
  const fPaidBy = trig(wordTimings, "rating agencies were paid", fps, 33.0, 0.25);
  const fNation = trig(wordTimings, "never fall nationwide", fps, 38.0, 0.25);
  const fNobody = trig(wordTimings, "nobody wanted", fps, 42.5, 0.28);
  const fSwept = trig(wordTimings, "swept rejected", fps, 46.5, 0.28);
  const fCdoSq = trig(wordTimings, "cdo squared", fps, 51.0, 0.28);
  const fJunk = trig(wordTimings, "pure junk", fps, 56.5, 0.25);
  const fMean = trig(wordTimings, "what did that mean", fps, 60.0, 0.28);

  const phase: "pipeline" | "tower" | "cdosquared" =
    frame >= fNobody ? "cdosquared" : frame >= fTen ? "tower" : "pipeline";

  const mbsIn = frame >= fMbs ? spring({ frame: frame - fMbs, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const towerBuild =
    frame >= fTen
      ? interpolate(frame, [fTen, fTen + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const aaaIn = frame >= fTripleA ? spring({ frame: frame - fTripleA, fps, config: { damping: 13, stiffness: 155 } }) : 0;
  const paidIn = frame >= fPaidBy ? spring({ frame: frame - fPaidBy, fps, config: { damping: 15, stiffness: 140 } }) : 0;
  const natIn = frame >= fNation ? spring({ frame: frame - fNation, fps, config: { damping: 15, stiffness: 140 } }) : 0;
  const nobodyIn = frame >= fNobody ? spring({ frame: frame - fNobody, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const sweptIn = frame >= fSwept ? spring({ frame: frame - fSwept, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const sqTowerBuild =
    frame >= fCdoSq
      ? interpolate(frame, [fCdoSq, fCdoSq + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const junkIn = frame >= fJunk ? spring({ frame: frame - fJunk, fps, config: { damping: 13, stiffness: 155 } }) : 0;
  const meanIn = frame >= fMean ? spring({ frame: frame - fMean, fps, config: { damping: 14, stiffness: 145 } }) : 0;

  const headline =
    phase === "cdosquared"
      ? frame >= fMean
        ? "Pension Funds Quietly Loaded Up on Disguised Subprime Debt"
        : frame >= fCdoSq
        ? "CDO-Squared: 70% of Rejected BBB Junk Re-Stamped AAA"
        : "The Problem: Nobody Wanted the Risky Leftover BBB Slices"
      : phase === "tower"
      ? frame >= fPaidBy
        ? "Two Fatal Flaws Inside the AAA Stamp"
        : frame >= fTripleA
        ? "Top 7 Blocks Stamped AAA — 'As Safe as US Treasuries'"
        : "The 10-Block CDO Waterfall (Who Gets Paid First)"
      : "Financial Alchemy: Bundling Risky Loans Into MBS & CDOs";

  const subline =
    phase === "cdosquared"
      ? "Wall Street collected rejected triple-B slabs from dozens of CDOs — and ran the slicing trick a second time"
      : phase === "tower"
      ? "Monthly house payments flow into the top Senior blocks first; losses hit the bottom Equity block first"
      : "Meridian Capital pooled thousands of mortgages into one tradeable bond";

  return (
    <MarginalStage
      chapter="04 · THE ALCHEMY OF CDOs"
      yearPill={phase === "cdosquared" ? "CDO-SQUARED (CDO²)" : "MBS → CDO"}
      headline={headline}
      subline={subline}
    >
      {phase === "pipeline" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1220,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 30,
            }}
          >
            <div
              style={{
                width: 340,
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 18,
                padding: "30px 26px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.muted }}>
                RAW INPUT
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, marginTop: 8 }}>
                5,000 Mortgages
              </div>
              <div style={{ marginTop: 10, fontSize: 18, color: C.muted, fontWeight: 600 }}>
                Sam&apos;s loan + thousands of subprime borrowers
              </div>
            </div>

            <FlowArrow label="POOLED TOGETHER" tone="forest" progress={mbsIn} width={210} />

            <div
              style={{
                width: 340,
                backgroundColor: C.card,
                border: `2.5px solid ${C.forest}`,
                borderRadius: 18,
                padding: "30px 26px",
                boxShadow: "7px 7px 0 rgba(15,61,46,0.12)",
                textAlign: "center",
                opacity: mbsIn,
                transform: `translateY(${interpolate(mbsIn, [0, 1], [18, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.forest }}>
                STEP 1 · BUNDLE
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, marginTop: 8, color: C.forest }}>
                MBS
              </div>
              <div style={{ marginTop: 10, fontSize: 18, color: C.muted, fontWeight: 600 }}>
                Mortgage-Backed Security
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="MBS"
            meaning="Mortgage-Backed Security: thousands of monthly home-loan payments pooled into one tradeable bond sold to global investors."
            tone="forest"
            progress={mbsIn}
          />
        </div>
      )}

      {phase === "tower" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1340,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 44,
          }}
        >
          <CdoTrancheTower
            title="10-BLOCK CDO WATERFALL"
            revealProgress={towerBuild}
            showBrackets={frame >= fMezz ? 1 : aaaIn}
          />

          <div style={{ width: 520, display: "flex", flexDirection: "column", gap: 20 }}>
            {aaaIn > 0.02 && (
              <div
                style={{
                  backgroundColor: C.card,
                  border: `3px solid ${C.forest}`,
                  borderRadius: 18,
                  padding: "24px 28px",
                  boxShadow: "7px 7px 0 rgba(15,61,46,0.12)",
                  opacity: aaaIn,
                  transform: `scale(${interpolate(aaaIn, [0, 1], [0.92, 1]).toFixed(3)})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest }}>
                    CREDIT RATING STAMP
                  </span>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 8,
                      backgroundColor: C.forest,
                      color: "#FFFDF9",
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    AAA
                  </span>
                </div>
                <div style={{ marginTop: 10, fontSize: 19, fontWeight: 600, color: C.ink, lineHeight: 1.35 }}>
                  Top 70% rated <strong>as safe as US Treasury bonds</strong> — eligible for cautious global pension funds.
                </div>
              </div>
            )}

            {paidIn > 0.02 && (
              <div
                style={{
                  backgroundColor: C.card,
                  border: `3px solid ${C.oxblood}`,
                  borderRadius: 18,
                  padding: "24px 28px",
                  boxShadow: "7px 7px 0 rgba(185,28,28,0.12)",
                  opacity: paidIn,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: C.oxblood,
                    letterSpacing: "0.08em",
                    marginBottom: 14,
                  }}
                >
                  TWO FATAL FLAWS HIDDEN INSIDE
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      backgroundColor: C.oxbloodSoft,
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood }}>
                      1 · ISSUER-PAYS CONFLICT
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 600, color: C.ink, marginTop: 4 }}>
                      Rating agencies were paid by the very banks issuing the bonds.
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 10,
                      backgroundColor: C.oxbloodSoft,
                      opacity: Math.max(0.2, natIn),
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood }}>
                      2 · CORRELATION BLINDNESS
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 600, color: C.ink, marginTop: 4 }}>
                      Models assumed housing could never fall nationwide at once.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === "cdosquared" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1340,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            opacity: nobodyIn,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {/* Left: 3 Original CDOs showing REJECTED BBB slices */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.ink }}>
                DOZENS OF ORIGINAL CDOs
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                {["CDO #1", "CDO #2", "CDO #3"].map((name) => (
                  <div
                    key={name}
                    style={{
                      width: 118,
                      padding: 10,
                      borderRadius: 12,
                      backgroundColor: C.card,
                      border: `2px solid ${C.ink}`,
                      boxShadow: "4px 4px 0 rgba(20,20,20,0.08)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 5,
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 900, color: C.muted, textAlign: "center" }}>
                      {name}
                    </div>
                    <div
                      style={{
                        height: 86,
                        borderRadius: 6,
                        backgroundColor: C.forestSoft,
                        border: `1.5px dashed ${C.forest}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        fontWeight: 800,
                        color: C.forest,
                        opacity: 0.55,
                      }}
                    >
                      AAA SOLD
                    </div>
                    <div
                      style={{
                        height: 44,
                        borderRadius: 6,
                        backgroundColor: C.brass,
                        border: `2.5px solid ${C.oxblood}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 12,
                        fontWeight: 900,
                        color: "#FFFDF9",
                      }}
                    >
                      LEFTOVER BBB
                    </div>
                    <div
                      style={{
                        height: 22,
                        borderRadius: 5,
                        backgroundColor: C.paperWarm,
                        border: `1.5px solid ${C.border}`,
                        opacity: 0.5,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: C.brassSoft,
                  border: `2px solid ${C.brass}`,
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 900,
                  color: C.ink,
                }}
              >
                NOBODY WANTED RISKY BBB SLICES
              </div>
            </div>

            <FlowArrow
              label="SWEEP INTO 2ND TOWER"
              sublabel="Re-slice pure BBB junk"
              tone="danger"
              progress={sweptIn}
              width={215}
            />

            <div style={{ opacity: Math.max(0.12, sqTowerBuild) }}>
              <CdoTrancheTower
                title="CDO-SQUARED (CDO²)"
                revealProgress={Math.max(0.1, sqTowerBuild)}
                compact
                showBrackets={sqTowerBuild > 0.6 ? 1 : 0}
                badgeText={junkIn > 0.2 ? "70% PURE JUNK → STAMPED AAA!" : undefined}
              />
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHAT THAT MEANT"
            text="Cautious pension funds & banks worldwide — legally barred from risky bets — quietly loaded up on ticking subprime debt disguised as AAA."
            tone="danger"
            progress={meanIn}
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 5: GfcAct5CdsLeverage ("gfc-5-cds-leverage")
// Dynamite #1 (CDS + AIG + WHY IT MATTERED) -> Dynamite #2 (30:1 + COMBINED IMPACT)
// ============================================================================
export const GfcAct5CdsLeverage: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCds = trig(wordTimings, "credit default swap", fps, 8.0, 0.26);
  const fSpec = trig(wordTimings, "dozens of speculators", fps, 15.0, 0.26);
  const fTenPay = trig(wordTimings, "ten payouts", fps, 21.0, 0.26);
  const fAig = trig(wordTimings, "insurer aig", fps, 23.0, 0.26);
  const fCdsWhy = trig(wordTimings, "why did that matter", fps, 31.5, 0.28);
  const fLev = trig(wordTimings, "second, wall street", fps, 42.0, 0.26);
  const fTwentyNine = trig(wordTimings, "twenty-nine blocks", fps, 46.5, 0.26);
  const fDrop = trig(wordTimings, "three-point-three", fps, 53.0, 0.26);
  const fWipes = trig(wordTimings, "wiped out", fps, 56.5, 0.26);
  const fCombined = trig(wordTimings, "combined, those two", fps, 59.5, 0.28);

  const isLeveragePhase = frame >= fLev;

  const cdsIn = frame >= fCds ? spring({ frame: frame - fCds, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const specIn = frame >= fSpec ? spring({ frame: frame - fSpec, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const tenIn = frame >= fTenPay ? spring({ frame: frame - fTenPay, fps, config: { damping: 13, stiffness: 150 } }) : 0;
  const aigIn = frame >= fAig ? spring({ frame: frame - fAig, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const cdsWhyIn = frame >= fCdsWhy ? spring({ frame: frame - fCdsWhy, fps, config: { damping: 14, stiffness: 145 } }) : 0;

  const levIn = frame >= fLev ? spring({ frame: frame - fLev, fps, config: { damping: 14, stiffness: 135 } }) : 0;
  const stackT =
    frame >= fTwentyNine
      ? interpolate(frame, [fTwentyNine, fTwentyNine + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const dropT =
    frame >= fDrop
      ? interpolate(frame, [fDrop, fDrop + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const wipeT =
    frame >= fWipes
      ? interpolate(frame, [fWipes, fWipes + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const combIn = frame >= fCombined ? spring({ frame: frame - fCombined, fps, config: { damping: 14, stiffness: 145 } }) : 0;

  const headline = !isLeveragePhase
    ? frame >= fCdsWhy
      ? "Why CDS Mattered: A $1B Housing Dip Triggered $10B in Claims"
      : frame >= fAig
      ? "AIG Wrote $440B in Swaps With Almost Zero Cash Reserves"
      : frame >= fSpec
      ? "Unregulated Swaps Turned One Fire Into Ten Payouts"
      : "Dynamite #1: Credit Default Swaps (CDS)"
    : frame >= fCombined
    ? "Combined Impact: Zero Margin for Error Across All of Banking"
    : frame >= fWipes
    ? "At 30-to-1 Leverage, a 3.3% Dip Wipes Out the Entire Bank"
    : "Dynamite #2: Wall Street's 30-to-1 Leverage Tower";

  const subline = !isLeveragePhase
    ? "Side bets let dozens of speculators insure the exact same mortgage bundle"
    : "29 blocks of borrowed money balanced on 1 thin slab of bank equity";

  return (
    <MarginalStage
      chapter="05 · SIDE BETS & 30-TO-1 LEVERAGE"
      yearPill={!isLeveragePhase ? "CDS · AIG" : "30:1 LEVERAGE"}
      headline={headline}
      subline={subline}
    >
      {!isLeveragePhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1340,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: 28,
            }}
          >
            <MapleStreetHome
              primaryPill="1 MORTGAGE POOL"
              secondaryPill={tenIn > 0.2 ? "1 FIRE → 10× PAYOUTS" : "INSURED BY CDS"}
              secondaryTone={tenIn > 0.2 ? "danger" : "brass"}
              mood={tenIn > 0.2 ? "worried" : "happy"}
              scale={0.92}
            />

            {specIn > 0.02 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  opacity: specIn,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 900,
                    color: C.oxblood,
                    marginBottom: 4,
                  }}
                >
                  MULTIPLE SIDE BETS ON 1 BOND
                </div>
                {Array.from({ length: 6 }, (_, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: 246,
                      padding: "7px 14px",
                      borderRadius: 8,
                      backgroundColor: idx === 0 ? C.brass : C.oxbloodSoft,
                      border: `2px solid ${idx === 0 ? C.ink : C.oxblood}`,
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                      color: idx === 0 ? "#FFFDF9" : C.oxblood,
                      display: "flex",
                      justifyContent: "space-between",
                      transform: `translateX(${idx % 2 === 0 ? -4 : 4}px)`,
                    }}
                  >
                    <span>CDS POLICY #{idx + 1}</span>
                    <span>{idx === 0 ? "OWNER" : "SPECULATOR"}</span>
                  </div>
                ))}
              </div>
            )}

            {aigIn > 0.02 && (
              <div
                style={{
                  width: 440,
                  backgroundColor: C.card,
                  border: `3px solid ${C.oxblood}`,
                  borderRadius: 18,
                  padding: "24px 28px",
                  boxShadow: "7px 7px 0 rgba(185,28,28,0.14)",
                  opacity: aigIn,
                  transform: `translateX(${interpolate(aigIn, [0, 1], [28, 0]).toFixed(1)}px)`,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.oxblood }}>
                  INSURANCE GIANT · AIG
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 50,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 4,
                  }}
                >
                  $440 Billion
                </div>
                <div style={{ fontSize: 18, color: C.muted, fontWeight: 600, marginBottom: 14 }}>
                  In CDS guarantees sold with almost zero cash reserves
                </div>

                <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: C.muted, marginBottom: 6 }}>
                  EXPOSURE VS CASH RESERVE
                </div>
                <div style={{ height: 24, backgroundColor: C.oxblood, borderRadius: 6, border: `2px solid ${C.ink}`, overflow: "hidden" }}>
                  <div style={{ width: "6%", height: "100%", backgroundColor: C.forest }} />
                </div>
              </div>
            )}
          </div>

          {frame < fCdsWhy ? (
            <PlainEnglishDecoder
              acronym="CDS"
              meaning="Credit Default Swap: fire insurance on a bond — except unregulated markets let speculators insure a mortgage bundle they did not even own."
              tone={tenIn > 0.2 ? "danger" : "brass"}
              progress={Math.max(0.25, cdsIn)}
            />
          ) : (
            <WhyItMatteredBar
              tag="WHY IT MATTERED"
              text="A $1 billion housing loss no longer cost $1 billion — multiplied by swaps, it triggered $10 billion in panic payouts, turning a dip into a systemic crash."
              tone="danger"
              progress={cdsWhyIn}
            />
          )}
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1300,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 38,
            opacity: levIn,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: 44,
            }}
          >
            {/* Left: 30-Block Leverage Tower with clean top & bottom clearance */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.ink,
                  marginBottom: 28,
                }}
              >
                30-TO-1 BANK BALANCE SHEET
              </div>

              <div
                style={{
                  position: "relative",
                  transform: `rotate(${(wipeT * 7.5).toFixed(2)}deg)`,
                  transformOrigin: "bottom center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  padding: 12,
                  backgroundColor: C.card,
                  border: `2.5px solid ${wipeT > 0.2 ? C.oxblood : C.ink}`,
                  borderRadius: 16,
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 56px)",
                    gap: 4,
                  }}
                >
                  {Array.from({ length: 29 }, (_, idx) => {
                    const vis = clamp01(stackT * 30 - idx * 0.8);
                    return (
                      <div
                        key={idx}
                        style={{
                          height: 28,
                          borderRadius: 5,
                          backgroundColor: wipeT > 0.35 ? "#FCA5A5" : C.brassSoft,
                          border: `2px solid ${wipeT > 0.35 ? C.oxblood : C.brass}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: FONT_MONO,
                          fontSize: 11,
                          fontWeight: 900,
                          color: wipeT > 0.35 ? C.oxblood : C.ink,
                          opacity: Math.max(0.12, vis),
                        }}
                      >
                        DEBT
                      </div>
                    );
                  })}
                  <div
                    style={{
                      height: 28,
                      borderRadius: 5,
                      border: `2px dashed ${C.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 11,
                      fontWeight: 800,
                      color: C.muted,
                    }}
                  >
                    29×
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 7,
                    width: 296,
                    height: 40,
                    borderRadius: 8,
                    backgroundColor: dropT > 0.35 ? C.oxblood : C.forest,
                    border: `2.5px solid ${C.ink}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                    color: "#FFFDF9",
                    opacity: 1 - wipeT * 0.45,
                  }}
                >
                  {dropT > 0.35 ? "EQUITY WIPED OUT (0%)" : "1 BLOCK BANK EQUITY (3.3%)"}
                </div>
              </div>
            </div>

            {/* Right: Math Card */}
            <div style={{ width: 540, display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: C.card,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 18,
                  padding: "24px 28px",
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                  HOW 30:1 LEVERAGE BREAKS A BANK
                </div>
                <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 11, fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Borrowed Debt</span>
                    <span style={{ color: C.brass }}>$96.70</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Bank&apos;s Own Equity</span>
                    <span style={{ color: C.forest }}>$3.30</span>
                  </div>
                  <div style={{ borderTop: `2px solid ${C.border}`, paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
                    <span>Total Assets Held</span>
                    <span>$100.00</span>
                  </div>
                </div>
              </div>

              {dropT > 0.02 && (
                <div
                  style={{
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `3px solid ${C.ink}`,
                    borderRadius: 18,
                    padding: "20px 28px",
                    boxShadow: "8px 8px 0 rgba(20,20,20,0.16)",
                    opacity: dropT,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, opacity: 0.9 }}>
                    JUST A −3.3% ASSET DROP
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, marginTop: 4 }}>
                    $100 → $96.70 = INSOLVENT
                  </div>
                </div>
              )}
            </div>
          </div>

          <WhyItMatteredBar
            tag="COMBINED IMPACT"
            text="Swaps + 30-to-1 leverage left banking with zero margin for error — if just one major player stumbled, its unpaid bets pulled everyone down."
            tone="danger"
            progress={combIn}
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 6: GfcAct6MapleCrack ("gfc-6-maple-crack")
// 5.25% -> Sam Underwater -> 4 States -> CDO + CDO² Collapse + Why Total Panic
// ============================================================================
export const GfcAct6MapleCrack: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRates = trig(wordTimings, "lifted rates", fps, 3.0, 0.25);
  const fMaple = trig(wordTimings, "on maple street", fps, 12.5, 0.28);
  const fFell = trig(wordTimings, "home fell", fps, 17.5, 0.25);
  const fUnderwater = trig(wordTimings, "underwater", fps, 23.5, 0.28);
  const fSpiked = trig(wordTimings, "defaults spiked", fps, 25.5, 0.25);
  const fFl = trig(wordTimings, "florida", fps, 28.0, 0.22);
  const fNv = trig(wordTimings, "nevada", fps, 28.8, 0.22);
  const fCa = trig(wordTimings, "california", fps, 29.6, 0.22);
  const fOh = trig(wordTimings, "ohio", fps, 30.4, 0.22);
  const fWaterfall = trig(wordTimings, "watch the ten-block", fps, 34.5, 0.26);
  const fEqGone = trig(wordTimings, "equity vanishes", fps, 39.0, 0.25);
  const fMezzGone = trig(wordTimings, "triple-b burns", fps, 40.8, 0.25);
  const fAaaHit = trig(wordTimings, "sacred triple-a", fps, 44.5, 0.28);
  const fCdo2Wipe = trig(wordTimings, "cdo-squared towers", fps, 48.0, 0.26);
  const fPanic = trig(wordTimings, "why did this spark", fps, 51.5, 0.28);

  const phase: "underwater" | "states" | "collapse" =
    frame >= fWaterfall ? "collapse" : frame >= fSpiked ? "states" : "underwater";

  const rateClimbT =
    frame >= fRates
      ? interpolate(frame, [fRates, fRates + 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const fedRate = 1.0 + 4.25 * rateClimbT;

  const fellT =
    frame >= fFell
      ? interpolate(frame, [fFell, fFell + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const homeVal = Math.round(300 - 80 * fellT);
  const uwIn =
    frame >= fUnderwater
      ? spring({ frame: frame - fUnderwater, fps, config: { damping: 13, stiffness: 150 } })
      : 0;

  let lossBlocks = 0;
  if (frame >= fAaaHit) {
    lossBlocks = interpolate(frame, [fAaaHit, fAaaHit + 34], [3, 6.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  } else if (frame >= fMezzGone) {
    lossBlocks = interpolate(frame, [fMezzGone, fMezzGone + 20], [1, 3], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  } else if (frame >= fEqGone) {
    lossBlocks = interpolate(frame, [fEqGone, fEqGone + 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  }
  const panicIn = frame >= fPanic ? spring({ frame: frame - fPanic, fps, config: { damping: 14, stiffness: 145 } }) : 0;

  const headline =
    phase === "collapse"
      ? frame >= fPanic
        ? "Why Panic Exploded: Nobody Knew Which Bank Was Insolvent"
        : frame >= fAaaHit
        ? "Losses Tear Into Sacred AAA Blocks — CDO² Wipes Out"
        : "The 10-Block CDO Waterfall Collapses From the Bottom Up"
      : phase === "states"
      ? "Defaults Spiked Nationwide at Once — Shattering Every Model"
      : frame >= fUnderwater
      ? "Home Worth $220K · Mortgage $300K: Sam Is Underwater"
      : "2006: Fed Rates Hit 5.25% and the Boom Reverses";

  const subline =
    phase === "collapse"
      ? "Equity vanishes first, BBB burns away, AAA cracks red, and CDO-squared hits zero"
      : phase === "states"
      ? "The rating agencies' core assumption — local housing markets stay independent — failed"
      : "Teaser loans reset upward at the exact moment home values dropped";

  return (
    <MarginalStage
      chapter="06 · THE CRACK ON MAPLE STREET"
      yearPill={phase === "collapse" ? "CDO COLLAPSE" : "2006–2007"}
      headline={headline}
      subline={subline}
    >
      {phase === "underwater" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 44,
          }}
        >
          <MapleStreetHome
            primaryPill={`HOME VALUE: $${homeVal}K`}
            secondaryPill={frame >= fMaple ? "BILL: $2,350 / MO" : `FED RATE: ${fedRate.toFixed(2)}%`}
            secondaryTone={fellT > 0.3 ? "danger" : "brass"}
            mood={fellT > 0.2 ? "shocked" : frame >= fMaple ? "worried" : "happy"}
            underwater={fellT > 0.35}
            roofBadge="UNDERWATER (−$80K)"
            roofBadgeTone="danger"
            roofBadgeProgress={uwIn}
            scale={1.06}
          />

          <div
            style={{
              width: 620,
              backgroundColor: C.card,
              border: `2.5px solid ${fellT > 0.3 ? C.oxblood : C.ink}`,
              borderRadius: 20,
              padding: "30px 34px",
              boxShadow: "8px 8px 0 rgba(20,20,20,0.10)",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 20px",
                borderRadius: 12,
                backgroundColor: C.paperWarm,
                border: `2px solid ${C.ink}`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.ink }}>
                FED FUNDS RATE (MID-2006)
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: C.oxblood }}>
                1.00% → {fedRate.toFixed(2)}%
              </span>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 800, marginBottom: 6 }}>
                <span>MORTGAGE OWED TO BANK</span>
                <span>$300,000</span>
              </div>
              <div style={{ height: 38, backgroundColor: C.ink, borderRadius: 8 }} />
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, marginBottom: 6 }}>
                <span>142 MAPLE ST MARKET VALUE</span>
                <span style={{ color: fellT > 0.2 ? C.oxblood : C.forest }}>${homeVal},000</span>
              </div>
              <div style={{ height: 38, backgroundColor: C.paperWarm, borderRadius: 8, border: `2px solid ${C.ink}`, overflow: "hidden" }}>
                <div
                  style={{
                    width: `${((homeVal / 300) * 100).toFixed(1)}%`,
                    height: "100%",
                    backgroundColor: fellT > 0.2 ? C.oxblood : C.forest,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 14,
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                  }}
                >
                  {fellT > 0.5 ? "REFINANCING IMPOSSIBLE" : "EQUITY INTACT"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === "states" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1180,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, width: "100%" }}>
            {[
              { name: "FLORIDA", sub: "Coastal condo & suburb defaults", f: fFl },
              { name: "NEVADA", sub: "Las Vegas foreclosure epicenter", f: fNv },
              { name: "CALIFORNIA", sub: "Inland Empire price plunge", f: fCa },
              { name: "OHIO", sub: "Midwest subprime wave", f: fOh },
            ].map((st) => {
              const p =
                frame >= st.f
                  ? spring({ frame: frame - st.f, fps, config: { damping: 14, stiffness: 155 } })
                  : 0;
              return (
                <div
                  key={st.name}
                  style={{
                    backgroundColor: C.card,
                    border: `3px solid ${p > 0.2 ? C.oxblood : C.border}`,
                    borderRadius: 18,
                    padding: "24px 30px",
                    boxShadow: "7px 7px 0 rgba(185,28,28,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: Math.max(0.15, p),
                    transform: `scale(${(0.93 + p * 0.07).toFixed(3)})`,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: C.ink }}>
                      {st.name}
                    </div>
                    <div style={{ fontSize: 18, color: C.muted, fontWeight: 600, marginTop: 4 }}>
                      {st.sub}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "8px 16px",
                      borderRadius: 10,
                      backgroundColor: C.oxblood,
                      color: "#FFFDF9",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                    }}
                  >
                    DEFAULT SPIKE
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: "16px 32px",
              borderRadius: 14,
              backgroundColor: C.oxblood,
              color: "#FFFDF9",
              border: `2.5px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 900,
              letterSpacing: "0.05em",
            }}
          >
            CORE RATING ASSUMPTION SHATTERED: ALL MARKETS FELL TOGETHER
          </div>
        </div>
      )}

      {phase === "collapse" && (
        <div
          style={{
            width: "100%",
            maxWidth: 1300,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
              gap: 38,
            }}
          >
            <CdoTrancheTower
              title="CDO LOSSES CLIMBING UPWARD"
              compact
              revealProgress={1}
              showBrackets={1}
              lossBlocks={lossBlocks}
            />

            <div style={{ width: 520, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { step: "STEP 1", label: "Equity (10%) Vanishes", active: frame >= fEqGone },
                { step: "STEP 2", label: "BBB Mezzanine (20%) Burns Out", active: frame >= fMezzGone },
                { step: "STEP 3", label: "Sacred AAA Senior Blocks Crack Red", active: frame >= fAaaHit },
                { step: "STEP 4", label: "CDO-Squared (CDO²) Wipes Out 100%", active: frame >= fCdo2Wipe },
              ].map((row) => (
                <div
                  key={row.step}
                  style={{
                    padding: "16px 22px",
                    borderRadius: 14,
                    backgroundColor: row.active ? C.oxbloodSoft : C.card,
                    border: `2.5px solid ${row.active ? C.oxblood : C.border}`,
                    opacity: row.active ? 1 : 0.3,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      padding: "5px 11px",
                      borderRadius: 8,
                      backgroundColor: row.active ? C.oxblood : C.paperWarm,
                      color: row.active ? "#FFFDF9" : C.muted,
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.step}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.ink }}>{row.label}</div>
                </div>
              ))}
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHY THIS SPARKED PANIC"
            text="Once AAA stamps became worthless, nobody knew what any bank's balance sheet was truly worth — or which giant was secretly insolvent."
            tone="danger"
            progress={panicIn}
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 7: GfcAct7SeptemberFreeze ("gfc-7-september-freeze")
// 5-Domino Cascade -> Interbank Freeze + Why Ordinary Towns Felt It Within Days
// ============================================================================
export const GfcAct7SeptemberFreeze: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNorthern = trig(wordTimings, "northern rock", fps, 6.0, 0.25);
  const fBear = trig(wordTimings, "march 2008", fps, 8.5, 0.25);
  const fFannie = trig(wordTimings, "september seventh", fps, 15.0, 0.26);
  const fLehman = trig(wordTimings, "september fifteenth", fps, 20.0, 0.26);
  const fBuck = trig(wordTimings, "broke the buck", fps, 32.5, 0.26);
  const fAigLoan = trig(wordTimings, "eighty-five", fps, 36.5, 0.26);
  const fFreeze = trig(wordTimings, "suddenly, banks", fps, 41.0, 0.26);
  const fWhyTown = trig(wordTimings, "ordinary town", fps, 46.5, 0.28);
  const fPayroll = trig(wordTimings, "friday payroll", fps, 53.5, 0.25);

  const isFreezePhase = frame >= fFreeze;

  const dominoes = [
    {
      date: "SEPT 2007",
      title: "Northern Rock",
      stat: "UK Bank Run",
      detail: "1st British run in 140 yrs",
      f: fNorthern,
      major: false,
    },
    {
      date: "MAR 2008",
      title: "Bear Stearns",
      stat: "Fire Sale",
      detail: "Rescued over 1 weekend",
      f: fBear,
      major: false,
    },
    {
      date: "SEPT 7",
      title: "Fannie & Freddie",
      stat: "Seized",
      detail: "US govt conservatorship",
      f: fFannie,
      major: false,
    },
    {
      date: "SEPT 15",
      title: "Lehman Brothers",
      stat: "$639B",
      detail: "Largest US bankruptcy",
      f: fLehman,
      major: true,
    },
    {
      date: "SEPT 16",
      title: "Money Funds & AIG",
      stat: frame >= fAigLoan ? "$85B Loan" : "$0.97",
      detail: frame >= fAigLoan ? "Broke buck + AIG rescue" : "Reserve Primary broke buck",
      f: fBuck,
      major: true,
    },
  ];

  const freezeIn = frame >= fFreeze ? spring({ frame: frame - fFreeze, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const whyTownIn = frame >= fWhyTown ? spring({ frame: frame - fWhyTown, fps, config: { damping: 14, stiffness: 145 } }) : 0;
  const payIn = frame >= fPayroll ? spring({ frame: frame - fPayroll, fps, config: { damping: 14, stiffness: 150 } }) : 0;

  const headline = isFreezePhase
    ? frame >= fWhyTown
      ? "Why a Wall Street Freeze Threatened Every Ordinary Town"
      : "Suddenly, Banks Refused to Lend to Each Other at Any Price"
    : frame >= fBuck
    ? "Sept 16: Money Funds Break the Buck & AIG Needs $85B"
    : frame >= fLehman
    ? "Sept 15, 2008: Lehman Brothers Files $639B Bankruptcy"
    : "The Dominoes Fall: From Northern Rock to September 2008";

  const subline = isFreezePhase
    ? "Everyday businesses depend on short-term bank credit every week just to make Friday payroll"
    : "Once nobody knew who held toxic AAA bonds, Wall Street trust vanished";

  return (
    <MarginalStage
      chapter="07 · THE WEEK WALL STREET FROZE"
      yearPill="SEPT 2008"
      headline={headline}
      subline={subline}
    >
      {!isFreezePhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1440,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "stretch",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            {dominoes.map((d, idx) => {
              const revealed = frame >= d.f;
              const p = revealed
                ? spring({ frame: frame - d.f, fps, config: { damping: 14, stiffness: 145 } })
                : 0;
              const isLatest =
                revealed && (idx === dominoes.length - 1 || frame < dominoes[idx + 1].f);

              return (
                <div
                  key={d.title}
                  style={{
                    flex: d.major ? 1.18 : 1,
                    backgroundColor: d.major && revealed ? C.oxblood : C.card,
                    color: d.major && revealed ? "#FFFDF9" : C.ink,
                    border: `3px solid ${revealed ? (d.major ? C.ink : C.oxblood) : C.border}`,
                    borderRadius: 18,
                    padding: "24px 20px",
                    boxShadow: isLatest
                      ? "8px 8px 0 rgba(20,20,20,0.18)"
                      : "4px 4px 0 rgba(20,20,20,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: revealed ? (isLatest ? 1 : 0.82) : 0.14,
                    transform: `translateY(${revealed ? (isLatest ? -10 : 0) : 20}px) rotate(${
                      revealed && !isLatest ? -2.5 : 0
                    }deg) scale(${(0.95 + p * 0.05).toFixed(3)})`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 900,
                        letterSpacing: "0.08em",
                        color: d.major && revealed ? "rgba(255,253,249,0.85)" : C.oxblood,
                      }}
                    >
                      {d.date}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 26,
                        fontWeight: 900,
                        marginTop: 8,
                        lineHeight: 1.15,
                      }}
                    >
                      {d.title}
                    </div>
                  </div>

                  <div style={{ marginTop: 22 }}>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: d.major ? 34 : 26,
                        fontWeight: 900,
                        color: d.major && revealed ? "#FEF3C7" : C.oxblood,
                      }}
                    >
                      {d.stat}
                    </div>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        marginTop: 6,
                        opacity: d.major && revealed ? 0.92 : 0.78,
                      }}
                    >
                      {d.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              width: "100%",
              height: 10,
              borderRadius: 999,
              backgroundColor: C.paperWarm,
              border: `1.5px solid ${C.border}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${clamp01((frame - fNorthern) / Math.max(1, fAigLoan - fNorthern)) * 100}%`,
                height: "100%",
                backgroundColor: C.oxblood,
              }}
            />
          </div>
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            opacity: freezeIn,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
            }}
          >
            <BankEdifice variant="wallstreet" name="WALL ST BANK A" pillText="HOARDING CASH" pillTone="danger" cracked scale={0.9} />

            <div
              style={{
                padding: "18px 26px",
                borderRadius: 16,
                backgroundColor: C.oxblood,
                color: "#FFFDF9",
                border: `3px solid ${C.ink}`,
                boxShadow: "7px 7px 0 rgba(20,20,20,0.16)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900 }}>✕ FROZEN</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, marginTop: 4, opacity: 0.92 }}>
                INTERBANK LENDING HALTED
              </div>
            </div>

            <BankEdifice variant="wallstreet" name="WALL ST BANK B" pillText="ZERO TRUST" pillTone="danger" cracked scale={0.9} />
          </div>

          <div style={{ display: "flex", gap: 20, width: "100%", maxWidth: 1140 }}>
            {[
              { title: "WEEKLY INVENTORY", sub: "Suppliers stopped shipping on credit", p: Math.max(whyTownIn, payIn) },
              { title: "FRIDAY PAYROLL", sub: "Employers couldn't borrow to pay wages", p: payIn },
              { title: "REAL ECONOMY", sub: "Factories & local shops stalled within days", p: payIn },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  flex: 1,
                  backgroundColor: C.card,
                  border: `2.5px solid ${C.oxblood}`,
                  borderRadius: 14,
                  padding: "16px 20px",
                  boxShadow: "5px 5px 0 rgba(185,28,28,0.10)",
                  textAlign: "center",
                  opacity: Math.max(0.18, item.p),
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: C.ink, marginTop: 5 }}>
                  {item.sub}
                </div>
              </div>
            ))}
          </div>

          <WhyItMatteredBar
            tag="WHY IT HIT MAIN STREET"
            text="When banks stop lending to each other, everyday companies lose the short-term credit needed for Friday paychecks — stopping the real economy in days."
            tone="danger"
            progress={whyTownIn}
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 8: GfcAct8RescueCost ("gfc-8-rescue-cost")
// TARP ($700B) + QE (0% & $0.9T -> $4.5T) -> Wall St vs Main St + Lasting Implication
// ============================================================================
export const GfcAct8RescueCost: React.FC<GfcSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTarp = trig(wordTimings, "congress passed tarp", fps, 5.5, 0.28);
  const fQe = trig(wordTimings, "slashed rates", fps, 16.0, 0.26);
  const fExpand = trig(wordTimings, "expanding its balance", fps, 24.0, 0.26);
  const fSurvived = trig(wordTimings, "financial plumbing", fps, 31.0, 0.26);
  const fMain = trig(wordTimings, "yet main street", fps, 36.5, 0.26);
  const fJobs = trig(wordTimings, "eight point seven", fps, 39.5, 0.25);
  const fHomes = trig(wordTimings, "ten million families", fps, 42.5, 0.25);
  const fEurope = trig(wordTimings, "european sovereign", fps, 46.5, 0.25);
  const fLasting = trig(wordTimings, "lasting implication", fps, 50.5, 0.28);

  const isAftermathPhase = frame >= fSurvived;

  const tarpIn = frame >= fTarp ? spring({ frame: frame - fTarp, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const qeIn = frame >= fQe ? spring({ frame: frame - fQe, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const expandT =
    frame >= fExpand
      ? interpolate(frame, [fExpand, fExpand + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const fedBal = 0.9 + 3.6 * expandT;

  const survIn = frame >= fSurvived ? spring({ frame: frame - fSurvived, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const mainIn = frame >= fMain ? spring({ frame: frame - fMain, fps, config: { damping: 14, stiffness: 140 } }) : 0;
  const lastIn = frame >= fLasting ? spring({ frame: frame - fLasting, fps, config: { damping: 14, stiffness: 145 } }) : 0;

  const headline = isAftermathPhase
    ? frame >= fLasting
      ? "Depression Prevented — Yet Public Trust Fractured for a Generation"
      : frame >= fMain
      ? "Wall Street Repaid Its Loans — Main Street Paid the Price"
      : "The Financial Plumbing Survived"
    : frame >= fExpand
    ? "Quantitative Easing Grew the Fed's Balance Sheet 5×"
    : "Pulling the Emergency Brake: TARP & Quantitative Easing";

  const subline = isAftermathPhase
    ? "The banking rescue worked in months; the human and political scar lasted decades"
    : "Governments & central banks stepped in to stop ATMs and payrolls from failing";

  return (
    <MarginalStage
      chapter="08 · THE $700B RESCUE & THE REAL COST"
      yearPill={isAftermathPhase ? "THE AFTERMATH" : "2008–2014"}
      headline={headline}
      subline={subline}
    >
      {!isAftermathPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", gap: 30, width: "100%", alignItems: "stretch" }}>
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `3px solid ${C.forest}`,
                borderRadius: 20,
                padding: "30px 34px",
                boxShadow: "8px 8px 0 rgba(15,61,46,0.12)",
                opacity: Math.max(0.25, tarpIn),
                transform: `translateY(${interpolate(tarpIn, [0, 1], [18, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                US CONGRESS · OCT 2008
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                $700 Billion
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: C.brass, marginTop: 4 }}>
                TARP · BANK RECAPITALISATION
              </div>
              <div style={{ marginTop: 16, fontSize: 19, color: C.muted, fontWeight: 600, lineHeight: 1.4 }}>
                Emergency Treasury capital injected directly into major banks so deposits, ATMs, and paychecks stayed flowing.
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `3px solid ${C.brass}`,
                borderRadius: 20,
                padding: "30px 34px",
                boxShadow: "8px 8px 0 rgba(217,119,6,0.14)",
                opacity: Math.max(0.12, qeIn),
                transform: `translateY(${interpolate(qeIn, [0, 1], [18, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.brass }}>
                  FEDERAL RESERVE · QE
                </span>
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: 8,
                    backgroundColor: C.forest,
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 900,
                  }}
                >
                  RATES → 0.0%
                </span>
              </div>

              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                ${fedBal.toFixed(1)} Trillion
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: C.muted, marginBottom: 16 }}>
                FED BALANCE SHEET ($0.9T → $4.5T)
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 88, flexShrink: 0, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: C.muted }}>
                    PRE-2008
                  </span>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: "20%", height: 28, borderRadius: 6, backgroundColor: C.forest, border: `2px solid ${C.ink}` }} />
                    <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, whiteSpace: "nowrap" }}>$0.9T</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 88, flexShrink: 0, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: C.brass }}>
                    POST-QE
                  </span>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                      style={{
                        width: `${(20 + 66 * expandT).toFixed(1)}%`,
                        height: 32,
                        borderRadius: 6,
                        backgroundColor: C.brass,
                        border: `2px solid ${C.ink}`,
                      }}
                    />
                    <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.brass, whiteSpace: "nowrap" }}>
                      ${fedBal.toFixed(1)}T
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym={qeIn > 0.3 ? "QE" : "TARP"}
            meaning={
              qeIn > 0.3
                ? "Quantitative Easing: the central bank creates new digital reserves to buy trillions in bonds, pushing long-term borrowing costs down."
                : "Troubled Asset Relief Program: a $700 billion government lifeline used to buy preferred shares in struggling banks and prevent total collapse."
            }
            tone={qeIn > 0.3 ? "brass" : "forest"}
            progress={Math.max(tarpIn, qeIn)}
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            opacity: survIn,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "stretch",
              gap: 32,
            }}
          >
            <div
              style={{
                flex: 0.9,
                backgroundColor: C.card,
                border: `3px solid ${C.forest}`,
                borderRadius: 20,
                padding: "26px 30px",
                boxShadow: "8px 8px 0 rgba(15,61,46,0.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                  WALL STREET OUTCOME
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                  Plumbing Saved
                </div>
                <div style={{ marginTop: 12, fontSize: 19, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
                  Credit markets reopened within months — and most major banks repaid their TARP rescue loans with interest.
                </div>
              </div>

              <div
                style={{
                  marginTop: 20,
                  padding: "12px 18px",
                  borderRadius: 12,
                  backgroundColor: C.forestSoft,
                  border: `2px solid ${C.forest}`,
                  fontFamily: FONT_MONO,
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.forest,
                }}
              >
                ✓ BANK BAILOUT LOANS REPAID
              </div>
            </div>

            <div
              style={{
                flex: 1.25,
                backgroundColor: C.card,
                border: `3px solid ${C.oxblood}`,
                borderRadius: 20,
                padding: "26px 30px",
                boxShadow: "8px 8px 0 rgba(185,28,28,0.14)",
                opacity: Math.max(0.12, mainIn),
                transform: `translateX(${interpolate(mainIn, [0, 1], [24, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood, letterSpacing: "0.08em", marginBottom: 14 }}>
                MAIN STREET &amp; GLOBAL TOLL
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { stat: "8.7 MILLION", desc: "American jobs vanished", f: fJobs },
                  { stat: "~10 MILLION", desc: "Families lost their homes", f: fHomes },
                  { stat: "EUROZONE", desc: "Shockwave ignited European debt crisis", f: fEurope },
                ].map((row) => {
                  const p =
                    frame >= row.f
                      ? spring({ frame: frame - row.f, fps, config: { damping: 14, stiffness: 155 } })
                      : 0;
                  return (
                    <div
                      key={row.stat}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        padding: "13px 18px",
                        borderRadius: 12,
                        backgroundColor: C.oxbloodSoft,
                        border: `2px solid ${C.oxblood}`,
                        opacity: Math.max(0.14, p),
                        transform: `translateX(${interpolate(p, [0, 1], [16, 0]).toFixed(1)}px)`,
                      }}
                    >
                      <div
                        style={{
                          minWidth: 175,
                          fontFamily: FONT_MONO,
                          fontSize: 20,
                          fontWeight: 900,
                          color: C.oxblood,
                        }}
                      >
                        {row.stat}
                      </div>
                      <div style={{ fontSize: 19, fontWeight: 700, color: C.ink }}>
                        {row.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <WhyItMatteredBar
            tag="THE LASTING IMPLICATION"
            text="Saving the banks prevented a second Great Depression — but rescuing Wall Street while families absorbed the wreckage fractured public trust for a generation."
            tone="danger"
            progress={lastIn}
          />
        </div>
      )}
    </MarginalStage>
  );
};
