import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArchivalPhotoCard,
  C,
  DarkMarginalStage,
  EndScreenBingeBridge,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/nationwide-99-mortgage/media";

// ============================================================================
// ACT 5: Nw5RemortgagePrison — 2 Pure Visual Shots:
//   Shot A: British Semi-Detached Photo + Open-Canvas 5-Year Lock-In Timeline Track
//   Shot B: Open-Canvas 2031 Remortgage LTV Cliff Chart (99.0% -> 93.8% -> 99.8% LTV)
// ============================================================================
export const Nw5RemortgagePrison: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEarly = trig(wordTimings, "early", fps, 16.5, 0.25);
  const fReach = trig(wordTimings, "Reach", fps, 22.8, 0.15);
  const fFivePct = trig(wordTimings, "five percent", fps, 27.5, 0.25);
  const fTrap = trig(wordTimings, "shutting", fps, 40.5, 0.25);

  if (frame < fReach) {
    const baseIn = appear(frame, 6, 12);
    const ercIn = appear(frame, fEarly, 12);

    return (
      <WideMarginalStage
        chapter="05 · THE 2031 REMORTGAGE CLIFF"
        headline="The 5-Year Fix Catch: Life Changes Trigger Early Exit Charges"
        yearPill="5-YEAR LOCK-IN"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/british-semi-detached-houses-3.jpg`}
            caption="EXISTING UK HOUSES · MANDATORY 5-YR FIX"
            credit="D H WRIGHT · CC BY 2.0"
            width={730}
            height={510}
            tiltDeg={-1.2}
            stampText={ercIn > 0.1 ? "EARLY EXIT PENALTY" : "STAY 5+ YEARS"}
            stampTone={ercIn > 0.1 ? "danger" : "forest"}
            progress={appear(frame, 0, 12)}
            durationFrames={fReach}
          />

          {/* Open-Canvas 5-Year Fixed Lock-In Track */}
          <svg width="890" height="510" viewBox="0 0 890 510" style={{ flex: 1, overflow: "visible" }}>
            <g opacity={baseIn}>
              <text x="40" y="54" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
                MANDATORY 5-YEAR FIXED SCHEDULE (2026 → 2031)
              </text>

              <line x1="80" y1="165" x2="810" y2="165" stroke={C.ink} strokeWidth="6" />

              {[
                { yr: "YR 1", sub: "2027", x: 80, locked: true },
                { yr: "YR 2", sub: "2028", x: 262, locked: true },
                { yr: "YR 3", sub: "2029", x: 445, locked: true },
                { yr: "YR 4", sub: "2030", x: 627, locked: true },
                { yr: "YR 5", sub: "2031", x: 810, locked: false },
              ].map((n) => (
                <g key={n.yr}>
                  <circle
                    cx={n.x}
                    cy="165"
                    r="26"
                    fill={n.locked && ercIn > 0.1 ? C.oxblood : C.forest}
                    stroke={C.ink}
                    strokeWidth="4"
                  />
                  <text x={n.x} y="122" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
                    {n.yr}
                  </text>
                  <text x={n.x} y="220" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.muted}>
                    {n.sub}
                  </text>
                </g>
              ))}
            </g>

            {/* Years 1–4 Forced Exit Penalty Zone */}
            {ercIn > 0.01 && (
              <g opacity={ercIn}>
                <path
                  d="M 80 245 L 80 272 L 627 272 L 627 245"
                  fill="none"
                  stroke={C.oxblood}
                  strokeWidth="5"
                />
                <line x1="353" y1="272" x2="353" y2="305" stroke={C.oxblood} strokeWidth="5" />

                <rect x="45" y="305" width="795" height="166" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="442" y="352" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  FORCED SALE IN YEARS 1–4 (BREAKUP · JOB MOVE · REDUNDANCY)
                </text>
                <text x="442" y="408" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
                  Early Repayment Charge + £4.5K Fees
                </text>
                <text x="442" y="446" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
                  1% DEPOSIT WIPED OUT INSTANTLY
                </text>
              </g>
            )}
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  const pDay1 = appear(frame, fReach, 11);
  const pTrim = appear(frame, Math.min(fReach + 12, fFivePct), 12);
  const pTrap = appear(frame, fTrap, 12);

  return (
    <WideMarginalStage
      chapter="05 · THE 2031 REMORTGAGE CLIFF"
      headline="Year 5 on a 35-Year Term: Only ~5% Paid Off Before Renewal"
      yearPill="2031 RENEWAL TEST"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="525" viewBox="0 0 1680 525" style={{ overflow: "visible" }}>
          <text x="110" y="46" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
            LOAN-TO-VALUE (LTV) RATIO AT 2031 REMORTGAGE CLIFF (35-YR TERM @ 5.99%)
          </text>

          <line x1="110" y1="435" x2="1570" y2="435" stroke={C.ink} strokeWidth="4" />

          {/* 95% LTV Standard Remortgage Ceiling */}
          <line x1="110" y1="190" x2="1570" y2="190" stroke={C.brass} strokeWidth="3.5" strokeDasharray="12 8" />
          <rect x="650" y="132" width="380" height="38" rx="8" fill="#FACC15" stroke={C.ink} strokeWidth="2.5" />
          <text x="840" y="157" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill={C.ink}>
            95% LTV MAINSTREAM REFI CEILING
          </text>

          {/* Col 1: Day 1 (99.0% LTV) */}
          <g opacity={pDay1}>
            <rect x="175" y={435 - 295 * pDay1} width="320" height={295 * pDay1} rx="16" fill={C.paperWarm} stroke={C.ink} strokeWidth="3.5" />
            <text x="335" y={410 - 295 * pDay1} textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill={C.ink}>
              99.0% LTV
            </text>
            <text x="335" y="474" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
              DAY 1 · 2026
            </text>
            <text x="335" y="500" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
              1% EQUITY CUSHION
            </text>
          </g>

          {/* Col 2: Year 5 Flat Prices (93.8% LTV — Safely Below 95% Ceiling, Only 5.2% Trimmed) */}
          {pTrim > 0.01 && (
            <g opacity={pTrim}>
              <rect x="680" y={435 - 215 * pTrim} width="320" height={215 * pTrim} rx="16" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
              <text x="840" y="302" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
                93.8% LTV
              </text>
              <text x="840" y="344" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#4ADE80">
                BARELY UNDER 95% LINE
              </text>
              <text x="840" y="474" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
                YR 5 · FLAT MARKET
              </text>
              <text x="840" y="500" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                ONLY 5.2% LOAN PAID OFF
              </text>
            </g>
          )}

          {/* Col 3: Year 5 + 6% Regional Price Dip (99.8% LTV — Mortgage Prisoner) */}
          {pTrap > 0.01 && (
            <g opacity={pTrap}>
              <rect x="1185" y={435 - 308 * pTrap} width="340" height={308 * pTrap} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
              <text x="1355" y={408 - 308 * pTrap} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.oxblood}>
                99.8% LTV
              </text>
              <rect x="1210" y="238" width="290" height="72" rx="12" fill="#141414" />
              <text x="1355" y="269" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FACC15">
                REFI SHUT · REVERT RATE
              </text>
              <text x="1355" y="295" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
                “MORTGAGE PRISONER”
              </text>
              <text x="1355" y="474" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
                YR 5 · -6% LOCAL DIP
              </text>
              <text x="1355" y="500" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                ZERO EQUITY AT RENEWAL
              </text>
            </g>
          )}
        </svg>

        <SourceCitationBar
          source="35-YEAR 5.99% AMORTIZATION SCHEDULE & SAVILLS REGIONAL OUTLOOK"
          takeaway="35-YEAR TERMS BUILD ALMOST NO EQUITY CUSHION IN THE FIRST 5 YEARS"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 6: Nw6NorthernRock — DarkMarginalStage Historical & Legal Warning:
//   2007 Northern Rock Queue Photo + Open-Canvas LTV & 12-Year UK Recourse Bars
// ============================================================================
export const Nw6NorthernRock: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTogether = trig(wordTimings, "Together", fps, 10.5, 0.25);
  const fTighter = trig(wordTimings, "tighter", fps, 19.2, 0.25);
  const fTwelve = trig(wordTimings, "twelve", fps, 42.0, 0.25);

  const photoIn = appear(frame, 0, 12);
  const nrIn = appear(frame, Math.min(20, fTogether), 12);
  const nwIn = appear(frame, fTighter, 12);
  const lawIn = appear(frame, fTwelve, 12);

  return (
    <DarkMarginalStage
      chapter="06 · NORTHERN ROCK & UK RECOURSE"
      headline="Tighter Than 2007's 125% Loans — Yet Bound by Full-Recourse UK Law"
      yearPill="UK LIMITATION ACT"
      variant="forest"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 46, alignItems: "center", flex: 1 }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/northern-rock-2.jpg`}
            caption="NORTHERN ROCK QUEUE · SEPT 2007"
            credit="DOMINIC ALVES · CC BY 2.0"
            width={730}
            height={495}
            tiltDeg={-1.2}
            darkMat
            stampText={lawIn > 0.1 ? "12-YR RECOURSE" : "125% 'TOGETHER'"}
            stampTone="danger"
            progress={photoIn}
            durationFrames={1150}
          />

          {/* Open-Canvas LTV Comparison + UK vs US Recourse Horizon */}
          <svg width="890" height="495" viewBox="0 0 890 495" style={{ flex: 1, overflow: "visible" }}>
            <text x="20" y="38" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
              PEAK LOAN-TO-VALUE (LTV) VS. 100% PROPERTY VALUE LINE
            </text>

            {/* 100% Property Value Vertical Dashed Line */}
            <line x1="590" y1="62" x2="590" y2="275" stroke="#FACC15" strokeWidth="3.5" strokeDasharray="10 7" />
            <text x="590" y="56" textAnchor="middle" fontFamily={FONT_MONO} fontSize="14" fontWeight="900" fill="#FACC15">
              100% HOME VALUE
            </text>

            {/* Bar 1: 2007 Northern Rock Together (125% LTV) */}
            {nrIn > 0.01 && (
              <g opacity={nrIn}>
                <text x="20" y="92" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FCA5A5">
                  2007 NORTHERN ROCK “TOGETHER” (UNSECURED TOP-UP)
                </text>
                <rect x="20" y="106" width={712 * nrIn} height="56" rx="12" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3" />
                <text x="748" y="144" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill="#FCA5A5">
                  125%
                </text>
              </g>
            )}

            {/* Bar 2: 2026 Nationwide Helping Hand (99% LTV) */}
            {nwIn > 0.01 && (
              <g opacity={nwIn}>
                <text x="20" y="198" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#4ADE80">
                  2026 NATIONWIDE HELPING HAND (PAYE · HOUSES ONLY)
                </text>
                <rect x="20" y="212" width={564 * nwIn} height="56" rx="12" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="3" />
                <text x="606" y="250" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill="#4ADE80">
                  99%
                </text>
              </g>
            )}

            {/* Bottom Section: Legal Liability Window (US Non-Recourse vs UK 12-Year Limitation Act) */}
            {lawIn > 0.01 && (
              <g opacity={lawIn}>
                <line x1="20" y1="306" x2="860" y2="306" stroke="rgba(247,243,234,0.22)" strokeWidth="2.5" />
                <text x="20" y="342" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  POST-REPOSSESSION SHORTFALL CHASE WINDOW
                </text>

                {/* US Non-Recourse */}
                <text x="20" y="384" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="rgba(247,243,234,0.78)">
                  US NON-RECOURSE (“JINGLE MAIL”):
                </text>
                <rect x="415" y="362" width="110" height="32" rx="8" fill="#162E26" stroke="#4ADE80" strokeWidth="2.5" />
                <text x="470" y="384" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#4ADE80">
                  0 YEARS
                </text>

                {/* UK Limitation Act 1980: 12 Years */}
                <rect x="20" y="414" width={835 * lawIn} height="68" rx="16" fill="#991B1B" stroke="#FCA5A5" strokeWidth="3.5" />
                <text x="48" y="456" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                  UK LIMITATION ACT 1980 · FULL PERSONAL RECOURSE
                </text>
                <text x="830" y="458" textAnchor="end" fontFamily={FONT_MONO} fontSize="36" fontWeight="900" fill="#FACC15">
                  12 YRS
                </text>
              </g>
            )}
          </svg>
        </div>

        <SourceCitationBar
          dark
          source="HOUSE OF COMMONS TREASURY COMMITTEE (2008) & UK LIMITATION ACT 1980"
          takeaway="NO 'JINGLE MAIL' IN BRITAIN: YOU CANNOT WALK AWAY FROM MORTGAGE SHORTFALLS"
          takeawayTone="danger"
        />
      </div>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 7: Nw7DemandInflation — Open-Canvas Supply Shortfall vs Credit-Price Loop
// ============================================================================
export const Nw7DemandInflation: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwoHundred = trig(wordTimings, "two hundred", fps, 8.2, 0.25);
  const fTarget = trig(wordTimings, "three-hundred-thousand", fps, 14.5, 0.25);
  const fLords = trig(wordTimings, "Lords", fps, 24.5, 0.25);
  const fBids = trig(wordTimings, "bids", fps, 38.0, 0.25);

  const p200 = appear(frame, Math.min(18, fTwoHundred), 12);
  const p300 = appear(frame, fTarget, 12);
  const pLords = appear(frame, fLords, 12);
  const pBids = appear(frame, fBids, 12);

  return (
    <WideMarginalStage
      chapter="07 · PUMPING DEMAND INTO SCARCITY"
      headline="£1B/Yr of 6× Credit Meets a 100,000-Home Annual Supply Deficit"
      yearPill="MACRO FEEDBACK LOOP"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 46, alignItems: "stretch", flex: 1, marginBottom: 16 }}>
          {/* Left: England Net Additions (~200K) vs 300K Target */}
          <svg width="800" height="510" viewBox="0 0 800 510" style={{ overflow: "visible" }}>
            <text x="40" y="48" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
              ENGLAND ANNUAL HOUSING SUPPLY (MHCLG 2025/26)
            </text>
            <line x1="50" y1="440" x2="750" y2="440" stroke={C.ink} strokeWidth="4" />

            {p200 > 0.01 && (
              <g opacity={p200}>
                <rect x="110" y={440 - 220 * p200} width="235" height={220 * p200} rx="16" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
                <text x="227" y={416 - 220 * p200} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.ink}>
                  ~200K
                </text>
                <text x="227" y="482" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                  BUILT (2025/26)
                </text>
              </g>
            )}

            {p300 > 0.01 && (
              <g opacity={p300}>
                <rect x="440" y={440 - 330 * p300} width="235" height={330 * p300} rx="16" fill="none" stroke={C.oxblood} strokeWidth="4" strokeDasharray="12 8" />
                <text x="557" y={416 - 330 * p300} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.oxblood}>
                  300K
                </text>
                <text x="557" y="482" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                  ANNUAL TARGET (-33%)
                </text>
              </g>
            )}
          </svg>

          {/* Right: Open-Canvas Demand-Into-Scarcity Price Escalator */}
          <svg width="860" height="510" viewBox="0 0 860 510" style={{ flex: 1, overflow: "visible" }}>
            <line x1="16" y1="68" x2="16" y2="480" stroke="rgba(20,20,20,0.14)" strokeWidth="2.5" />

            {/* Step 1: House of Lords Help to Buy Precedent */}
            {pLords > 0.01 && (
              <g opacity={pLords}>
                <text x="54" y="48" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
                  CREDIT DEMAND VS. FIXED SUPPLY ESCALATOR
                </text>

                <rect x="54" y="88" width="360" height="150" rx="20" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
                <text x="234" y="132" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.forest}>
                  HOUSE OF LORDS INQUIRY
                </text>
                <text x="234" y="180" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="900" fill={C.ink}>
                  Help to Buy Precedent
                </text>
                <text x="234" y="216" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.oxblood}>
                  PRICES ROSE MORE THAN SUBSIDY
                </text>

                <rect x="470" y="88" width="350" height="150" rx="20" fill={C.paperWarm} stroke={C.brass} strokeWidth="3.5" />
                <text x="645" y="132" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.brass}>
                  2026 DEMAND INJECTION
                </text>
                <text x="645" y="188" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill={C.ink}>
                  +£1B / YR
                </text>
                <text x="645" y="218" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.ink}>
                  6.0× SALARY BIDDING POWER
                </text>
              </g>
            )}

            {/* Step 2: Converging Escalator Into Higher Starter Asking Prices */}
            {pBids > 0.01 && (
              <g opacity={pBids}>
                <path
                  d="M 234 248 L 234 278 L 438 278 L 438 308 M 645 248 L 645 278 L 438 278"
                  fill="none"
                  stroke={C.oxblood}
                  strokeWidth="5"
                />
                <polygon points="424,302 452,302 438,322" fill={C.oxblood} />

                <rect x="54" y="326" width="766" height="150" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="437" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  FIXED STARTER STOCK + BIGGER LOANS
                </text>
                <text x="437" y="424" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill="#FFFDF9">
                  Starter Asking Prices Bid Up Again
                </text>
                <text x="437" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FACC15">
                  NEXT COHORT FORCED INTO 35-YR 99% DEBT JUST TO COMPETE
                </text>
              </g>
            )}
          </svg>
        </div>

        <SourceCitationBar
          source="MHCLG NET ADDITIONAL DWELLINGS (2025/26) & HOUSE OF LORDS HELP TO BUY INQUIRY"
          takeaway="EXPANDING CREDIT AGAINST FIXED HOUSING SUPPLY RAISES PRICES FOR EVERYONE NEXT"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: Nw8PayoffBridge — Safe Zone vs Trap Scorecard + Exact <20s EndScreenBingeBridge
// ============================================================================
export const Nw8PayoffBridge: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStretch = trig(wordTimings, "Stretch", fps, 15.0, 0.25);
  const fSpeaking = trig(wordTimings, "Speaking", fps, 24.5, 0.15);
  const fHow = trig(wordTimings, "how", fps, 29.0, 0.15);

  if (frame < fSpeaking) {
    const safeIn = appear(frame, 4, 12);
    const trapIn = appear(frame, fStretch, 12);

    return (
      <WideMarginalStage
        chapter="08 · LIFELINE VS. TRAP"
        headline="When Nationwide's 99% Deal Works — And When It Becomes a Cage"
        yearPill="BUYER FILTER"
      >
        <svg width="1680" height="495" viewBox="0 0 1680 495" style={{ width: "100%", overflow: "visible" }}>
          {/* Left Column: Narrow Safe Zone */}
          <g opacity={safeIn}>
            <rect x="50" y="36" width="750" height="425" rx="26" fill={C.forest} stroke={C.ink} strokeWidth="4" />
            <text x="96" y="94" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
              ✓ NARROW SAFE ZONE (GENUINE LIFELINE)
            </text>

            <rect x="96" y="128" width="315" height="136" rx="16" fill="#0B2E22" stroke="#4ADE80" strokeWidth="3" />
            <text x="253" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
              7–10+ YRS
            </text>
            <text x="253" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#4ADE80">
              STAYING PUT HORIZON
            </text>

            <rect x="438" y="128" width="315" height="136" rx="16" fill="#0B2E22" stroke="#4ADE80" strokeWidth="3" />
            <text x="595" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
              £10K+
            </text>
            <text x="595" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#4ADE80">
              CASH BUFFER KEPT BACK
            </text>

            <text x="425" y="336" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
              Secure PAYE + Affordable Region
            </text>
            <text x="425" y="388" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#4ADE80">
              BEATS DEAD RENT WHILE INFLATION ERODES DEBT
            </text>
          </g>

          {/* Right Column: High-Risk Trap Zone */}
          {trapIn > 0.01 && (
            <g opacity={trapIn}>
              <rect x="880" y="36" width="750" height="425" rx="26" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
              <text x="926" y="94" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
                ✕ THE 100× LEVERAGE TRAP (DEBT CAGE)
              </text>

              <rect x="926" y="128" width="315" height="136" rx="16" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3" />
              <text x="1083" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
                MAX 6.0×
              </text>
              <text x="1083" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#FACC15">
                49% TAKE-HOME SQUEEZE
              </text>

              <rect x="1268" y="128" width="315" height="136" rx="16" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3" />
              <text x="1425" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
                £0 LEFT
              </text>
              <text x="1425" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#FACC15">
                SUB-5-YEAR HORIZON
              </text>

              <text x="1255" y="336" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
                Small Price Dip or Forced Move
              </text>
              <text x="1255" y="388" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                LOCKED IN NEGATIVE EQUITY + 12-YR UK RECOURSE
              </text>
            </g>
          )}
        </svg>
      </WideMarginalStage>
    );
  }

  if (frame < fHow) {
    const qIn = appear(frame, fSpeaking, 10);
    return (
      <DarkMarginalStage
        chapter="08 · NEXT INVESTIGATION"
        headline="What Actually Happens When Millions Fall Into Negative Equity?"
        yearPill="UNDERWATER TRAP"
        variant="ink"
      >
        <svg width="1640" height="480" viewBox="0 0 1640 480" style={{ width: "100%", overflow: "visible", opacity: qIn }}>
          <rect x="110" y="140" width="440" height="200" rx="24" fill="#1B201E" stroke="#FACC15" strokeWidth="3.5" />
          <text x="330" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill="#FACC15">
            99% LTV
          </text>
          <text x="330" y="288" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            ZERO EQUITY CUSHION
          </text>

          <line x1="560" y1="240" x2="680" y2="240" stroke="#FACC15" strokeWidth="6" />
          <polygon points="672,222 672,258 702,240" fill="#FACC15" />

          <rect x="710" y="140" width="220" height="200" rx="24" fill="#1B201E" stroke="#FCA5A5" strokeWidth="4" strokeDasharray="12 8" />
          <text x="820" y="268" textAnchor="middle" fontFamily={FONT_MONO} fontSize="92" fontWeight="900" fill="#FCA5A5">
            ?
          </text>

          <line x1="940" y1="240" x2="1060" y2="240" stroke="#F87171" strokeWidth="6" />
          <polygon points="1052,222 1052,258 1082,240" fill="#F87171" />

          <rect x="1090" y="140" width="440" height="200" rx="24" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3.5" />
          <text x="1310" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill="#FFFDF9">
            TRAPPED
          </text>
          <text x="1310" y="288" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
            HOMES &amp; 84-MO CAR LOANS
          </text>
        </svg>
      </DarkMarginalStage>
    );
  }

  return (
    <EndScreenBingeBridge
      kicker="DEEP DIVE · NEGATIVE EQUITY"
      headline="Locked Inside Your Own Debt"
      bridgeQuestion="From 1990s Britain and 2008 subprime homes to 1 in 3 car trade-ins today — see how negative equity traps millions."
      nextEpisodeTitle="Trapped Underwater: How Negative Equity Locks Millions Into Debt"
      nextEpisodeTag="WATCH NEXT · CLICK ABOVE"
      dark
    />
  );
};
