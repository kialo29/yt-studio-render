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
  PrimaryDocumentExcerpt,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/negative-equity-trap/media";

// ============================================================================
// ACT 5: Neg5HousingLock — 2 Pure Visual Shots:
//   Shot A: NBER WP #14310 (Wharton & NY Fed) Primary Document Excerpt (-62% Walk-Away)
//   Shot B: Suburban For-Sale Photo + $80,000 Closing-Table Waterfall (-30% to -47% Mobility)
// ============================================================================
export const Neg5HousingLock: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSixtyTwo = trig(wordTimings, "sixty-two", fps, 12.3, 0.25);
  const fLock = trig(wordTimings, "Housing", fps, 20.1, 0.25);
  const fSuppose = trig(wordTimings, "Suppose", fps, 21.7, 0.15);
  const fSalePrice = trig(wordTimings, "twenty", fps, 26.8, 0.25);
  const fCheck = trig(wordTimings, "eighty-thousand-dollar", fps, 35.0, 0.25);
  const fMobility = trig(wordTimings, "mobility", fps, 43.7, 0.25);

  if (frame < fSuppose) {
    const docIn = appear(frame, 0, 12);
    const sweep62 = appear(frame, fSixtyTwo, 14);
    const sweepLock = appear(frame, fLock, 14);

    return (
      <WideMarginalStage
        chapter="05 · WHARTON'S 'HOUSING LOCK'"
        headline="Most Underwater Owners Didn't Default — They Got Frozen in Place"
        yearPill="NBER WP #14310"
      >
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <PrimaryDocumentExcerpt
            agency="NATIONAL BUREAU OF ECONOMIC RESEARCH · WHARTON & FEDERAL RESERVE"
            formBadge="NBER #14310"
            entity="Housing Equity and Household Mobility (Ferreira, Gyourko & Tracy)"
            filingDate="EMPIRICAL PANEL STUDY"
            sectionTitle="Strategic Default Threshold vs. Geographic Paralysis"
            width={1260}
            progress={docIn}
            rows={[
              {
                label: "Typical Underwater Family Response",
                value: "KEPT PAYING MORTGAGE",
              },
              {
                label: "Median Walk-Away Equity Threshold (Fed FEDS Study)",
                value: "-62% NEGATIVE EQUITY",
                note: "Families rarely strategically defaulted on moderate shortfalls",
                highlight: true,
                highlightTone: "yellow",
                highlightProgress: sweep62,
              },
              {
                label: "Documented Labor-Market Paralysis",
                value: "“HOUSING LOCK”",
                highlight: true,
                highlightTone: "danger",
                highlightProgress: sweepLock,
              },
            ]}
            footnote="SOURCES: FEDERAL RESERVE BOARD FEDS 2010-35 · FERREIRA, GYOURKO & TRACY (WHARTON / NY FED)"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Suburban Ranch Photo + $80,000 Closing-Table Waterfall SVG
  const photoIn = appear(frame, fSuppose, 12);
  const saleIn = appear(frame, fSalePrice, 11);
  const checkIn = appear(frame, fCheck, 12);
  const mobIn = appear(frame, fMobility, 12);

  return (
    <WideMarginalStage
      chapter="05 · WHARTON'S 'HOUSING LOCK'"
      headline="The $80,000 Cashier's Check Required Just to Sell and Move for a Job"
      yearPill="-30% TO -47% MOBILITY"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 44, alignItems: "center", flex: 1 }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/house-for-sale-sign-lawn-1.jpg`}
            caption="SUBURBAN HOME · TRAPPED SELLER"
            credit="DANIEL MOYLE · CC BY 2.0"
            width={720}
            height={495}
            tiltDeg={-1.2}
            stampText={mobIn > 0.1 ? "-47% MOBILITY" : "HOUSING LOCK"}
            stampTone="danger"
            progress={photoIn}
            durationFrames={650}
          />

          <svg width="920" height="495" viewBox="0 0 920 495" style={{ flex: 1, overflow: "visible" }}>
            {/* Step 1: Mortgage Payoff Owed */}
            <rect x="16" y="20" width="888" height="122" rx="18" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
            <text x="48" y="64" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.muted}>
              1 · BANK MORTGAGE PAYOFF BALANCE
            </text>
            <text x="48" y="114" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.ink}>
              Loan Due at Closing
            </text>
            <text x="868" y="106" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.ink}>
              $380,000
            </text>

            {/* Step 2: Net Sale Proceeds ($320k - $20k Fees) */}
            {saleIn > 0.01 && (
              <g opacity={saleIn}>
                <rect x="16" y="164" width="888" height="128" rx="18" fill={C.paperWarm} stroke={C.ink} strokeWidth="3.5" />
                <text x="48" y="208" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.brass}>
                  2 · MARKET SALE ($320K) MINUS REALTOR FEES ($20K)
                </text>
                <text x="48" y="260" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.ink}>
                  Net Cash From Buyer
                </text>
                <text x="868" y="252" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.forest}>
                  $300,000
                </text>
              </g>
            )}

            {/* Step 3: $80,000 Cashier's Check Required to Move */}
            {checkIn > 0.01 && (
              <g opacity={checkIn}>
                <rect x="16" y="314" width="888" height="156" rx="20" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="48" y="360" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  3 · CASHIER'S CHECK SELLER MUST BRING TO CLOSING
                </text>
                <text x="48" y="416" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
                  Cash Required Just to Sell
                </text>
                <text x="868" y="414" textAnchor="end" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill="#FFFDF9">
                  -$80,000
                </text>
                {mobIn > 0.05 && (
                  <text x="48" y="452" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15" opacity={mobIn}>
                    WHARTON / NY FED: HOUSEHOLD MOBILITY SLASHED 30%–47%
                  </text>
                )}
              </g>
            )}
          </svg>
        </div>

        <SourceCitationBar
          source="FERREIRA, GYOURKO & TRACY · NBER WORKING PAPER #14310 (2 DECADES OF AMERICAN HOUSING SURVEY DATA)"
          takeaway="NEGATIVE EQUITY LOCKS WORKERS OUT OF BETTER JOBS"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 6: Neg6JingleMailTwist — DarkMarginalStage Legal Contract Switch:
//   Shot A: U.S. Non-Recourse 'Jingle Mail' Envelope + Richmond Fed Default Bars
//   Shot B: 1990s Britain Terraced Street Photo + 12-Year Full-Recourse Debt Chase
// ============================================================================
export const Neg6JingleMailTwist: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEnvelope = trig(wordTimings, "jingle", fps, 18.1, 0.3);
  const fThirty = trig(wordTimings, "thirty", fps, 25.8, 0.25);
  const fTwice = trig(wordTimings, "twice", fps, 28.4, 0.25);
  const fCross = trig(wordTimings, "Cross", fps, 31.7, 0.15);
  const fRepo = trig(wordTimings, "repossessed", fps, 40.5, 0.25);
  const fAuction = trig(wordTimings, "auctioned", fps, 41.9, 0.25);
  const fTwelve = trig(wordTimings, "twelve", fps, 44.6, 0.25);

  if (frame < fCross) {
    const envIn = appear(frame, Math.min(20, fEnvelope), 12);
    const jingleStamp = appear(frame, fEnvelope, 10);
    const p30 = appear(frame, fThirty, 12);
    const p2x = appear(frame, fTwice, 12);

    return (
      <DarkMarginalStage
        chapter="06 · JINGLE MAIL VS. FULL RECOURSE"
        headline="U.S. Non-Recourse States: Mail the Keys and Walk Away Debt-Free"
        yearPill="RICHMOND FED STUDY"
        variant="forest"
      >
        <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ display: "flex", gap: 46, alignItems: "center", flex: 1 }}>
            {/* Left: Physical 'Jingle Mail' Manila Envelope + Brass House Keys */}
            <svg width="780" height="490" viewBox="0 0 780 490" style={{ overflow: "visible", opacity: envIn }}>
              <rect x="24" y="48" width="732" height="400" rx="22" fill="#F3E5AB" stroke="#141414" strokeWidth="4" />
              <path d="M 28 54 L 390 256 L 752 54" fill="none" stroke="#141414" strokeWidth="3.5" />
              <rect x="56" y="88" width="352" height="44" rx="8" fill="#141414" />
              <text x="232" y="117" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                ~12 U.S. NON-RECOURSE STATES
              </text>

              {/* Brass Key Vector */}
              <circle cx="220" cy="318" r="44" fill="#D97706" stroke="#141414" strokeWidth="4" />
              <circle cx="220" cy="318" r="16" fill="#F3E5AB" stroke="#141414" strokeWidth="3.5" />
              <rect x="261" y="306" width="136" height="24" rx="6" fill="#D97706" stroke="#141414" strokeWidth="4" />
              <rect x="348" y="330" width="18" height="22" fill="#D97706" stroke="#141414" strokeWidth="3.5" />
              <rect x="376" y="330" width="18" height="28" fill="#D97706" stroke="#141414" strokeWidth="3.5" />

              <text x="434" y="314" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#141414">
                CA · AZ · WA · OR
              </text>
              <text x="434" y="356" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#0F3D2E">
                CLAIM STOPS AT DOOR
              </text>

              {jingleStamp > 0.05 && (
                <g opacity={jingleStamp} transform="translate(460, 120) rotate(-6)">
                  <rect x="0" y="0" width="256" height="62" rx="10" fill="#B91C1C" stroke="#141414" strokeWidth="3.5" />
                  <text x="128" y="40" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
                    “JINGLE MAIL”
                  </text>
                </g>
              )}
            </svg>

            {/* Right: Richmond Fed Strategic Default Multiplier Bars */}
            <svg width="860" height="490" viewBox="0 0 860 490" style={{ flex: 1, overflow: "visible" }}>
              <line x1="60" y1="415" x2="810" y2="415" stroke="rgba(247,243,234,0.4)" strokeWidth="3.5" />

              {/* Baseline Recourse State */}
              <rect x="100" y="255" width="190" height="160" rx="14" fill="rgba(247,243,234,0.22)" stroke="#F7F3EA" strokeWidth="3" />
              <text x="195" y="234" textAnchor="middle" fontFamily={FONT_MONO} fontSize="38" fontWeight="900" fill="#F7F3EA">
                1.0×
              </text>
              <text x="195" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#F7F3EA">
                RECOURSE BASE
              </text>

              {/* +30% All Non-Recourse */}
              {p30 > 0.01 && (
                <g opacity={p30}>
                  <rect x="340" y={415 - 220 * p30} width="190" height={220 * p30} rx="14" fill="#D97706" stroke="#FFFDF9" strokeWidth="3" />
                  <text x="435" y={392 - 220 * p30} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill="#FACC15">
                    +30%
                  </text>
                  <text x="435" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                    NON-RECOURSE
                  </text>
                </g>
              )}

              {/* 2.0x on $500k+ Homes */}
              {p2x > 0.01 && (
                <g opacity={p2x}>
                  <rect x="580" y={415 - 325 * p2x} width="190" height={325 * p2x} rx="14" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="3.5" />
                  <text x="675" y={392 - 325 * p2x} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill="#FFFDF9">
                    2.0×
                  </text>
                  <text x="675" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FCA5A5">
                    $500K+ HOMES
                  </text>
                </g>
              )}
            </svg>
          </div>

          <SourceCitationBar
            dark
            source="FEDERAL RESERVE BANK OF RICHMOND · GHENT & KUDLYAK RECOURSE DEFAULT STUDY"
            takeaway="NON-RECOURSE LAW LETS BORROWERS PUT CRASH LOSSES BACK ON THE BANK"
            takeawayTone="brass"
          />
        </div>
      </DarkMarginalStage>
    );
  }

  // SHOT B: 1990s Britain (1.8M Underwater Homes + 12-Year Full-Recourse Pursuit)
  const ukPhotoIn = appear(frame, fCross, 11);
  const pRepo = appear(frame, fRepo, 10);
  const pAuc = appear(frame, fAuction, 10);
  const p12 = appear(frame, fTwelve, 11);

  return (
    <DarkMarginalStage
      chapter="06 · JINGLE MAIL VS. FULL RECOURSE"
      headline="1990s Britain: 1.8M Underwater Homes — Chased Up to 12 Years After Repo"
      yearPill="UK FULL RECOURSE"
      variant="ink"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 46, alignItems: "center", flex: 1 }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/london-terraced-houses-street-1.jpg`}
            caption="1990s BRITAIN · 1.8M HOMES UNDERWATER"
            credit="STEVE CADMAN · CC BY-SA 2.0"
            width={740}
            height={500}
            tiltDeg={-1.2}
            darkMat
            stampText={p12 > 0.1 ? "12-YR DEBT CHASE" : "FULL RECOURSE"}
            stampTone="danger"
            progress={ukPhotoIn}
            durationFrames={450}
          />

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
            {pRepo > 0.01 && (
              <div
                style={{
                  backgroundColor: "#1B201E",
                  border: "3px solid rgba(247,243,234,0.28)",
                  borderRadius: 18,
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: pRepo,
                }}
              >
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: "#F7F3EA" }}>
                  1 · House Repossessed
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: "#FACC15" }}>
                  KEYS SEIZED
                </span>
              </div>
            )}

            {pAuc > 0.01 && (
              <div
                style={{
                  backgroundColor: "#1B201E",
                  border: "3px solid #D97706",
                  borderRadius: 18,
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: pAuc,
                }}
              >
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: "#F7F3EA" }}>
                  2 · Forced Fire-Sale Auction
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: "#FACC15" }}>
                  DEFICIENCY DEFICIT
                </span>
              </div>
            )}

            {p12 > 0.01 && (
              <div
                style={{
                  backgroundColor: "#7F1D1D",
                  border: "3.5px solid #FCA5A5",
                  borderRadius: 20,
                  padding: "26px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: p12,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: "#FACC15" }}>
                    UK LIMITATION ACT · PERSONAL LIABILITY
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: "#FFFDF9", marginTop: 4 }}>
                    3 · Chased for Unpaid Shortfall
                  </div>
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 52, fontWeight: 900, color: "#FACC15" }}>
                  12 YRS
                </div>
              </div>
            )}
          </div>
        </div>

        <SourceCitationBar
          dark
          source="BANK OF ENGLAND ARCHIVES & UK LIMITATION ACT 1980 · EARLY-1990s NEGATIVE EQUITY CRISIS"
          takeaway="LOSING THE HOUSE DID NOT ERASE THE MORTGAGE DEBT"
          takeawayTone="danger"
        />
      </div>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 7: Neg7MacroScars — Open-Canvas FT / Vox Leverage Multiplier Dive Chart
// ============================================================================
export const Neg7MacroScars: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStocks = trig(wordTimings, "stocks", fps, 8.9, 0.25);
  const fHome = trig(wordTimings, "home", fps, 17.6, 0.25);
  const fFourHundred = trig(wordTimings, "four-hundred-percent", fps, 25.1, 0.3);
  const fRefi = trig(wordTimings, "refinance", fps, 34.5, 0.25);
  const fFreeze = trig(wordTimings, "freezes", fps, 42.4, 0.25);

  const stkIn = appear(frame, Math.min(18, fStocks), 12);
  const homeIn = appear(frame, fHome, 12);
  const wipeIn = appear(frame, fFourHundred, 14);
  const refiIn = appear(frame, fRefi, 12);
  const frzIn = appear(frame, fFreeze, 12);

  return (
    <WideMarginalStage
      chapter="07 · BALANCE-SHEET RECESSION"
      headline="Why a 20% Housing Drop Hits 20× Harder Than a 20% Stock Crash"
      yearPill="MIAN & SUFI"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 44, alignItems: "stretch", flex: 1, marginBottom: 16 }}>
          {/* Left 58%: Zero-Baseline Downward Equity Plunge Chart (-20% vs -400%) */}
          <svg width="980" height="515" viewBox="0 0 980 515" style={{ overflow: "visible" }}>
            {/* Zero Baseline near top */}
            <line x1="90" y1="92" x2="930" y2="92" stroke={C.ink} strokeWidth="4" />
            <text x="72" y="99" textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
              0%
            </text>
            <line x1="90" y1="276" x2="930" y2="276" stroke={C.border} strokeWidth="1.5" strokeDasharray="6 6" />
            <text x="72" y="283" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
              -200%
            </text>
            <line x1="90" y1="460" x2="930" y2="460" stroke={C.border} strokeWidth="1.5" strokeDasharray="6 6" />
            <text x="72" y="467" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
              -400%
            </text>

            {/* Column 1: -20% Stock Market Drop (Unleveraged) */}
            {stkIn > 0.01 && (
              <g opacity={stkIn}>
                <text x="290" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
                  -20% STOCK CRASH
                </text>
                <rect x="155" y="92" width="270" height={42 * stkIn} rx="10" fill={C.forest} stroke={C.ink} strokeWidth="3" />
                <text x="290" y={178} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.forest}>
                  -20%
                </text>
                <text x="290" y={214} textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.muted}>
                  TOP 10% WEALTH · NO LEVERAGE
                </text>
              </g>
            )}

            {/* Column 2: -20% Home Drop on 5% Down = -400% Equity Wipeout */}
            {homeIn > 0.01 && (
              <g opacity={homeIn}>
                <text x="695" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
                  -20% HOME DROP (5% DOWN)
                </text>
                <rect
                  x="560"
                  y="92"
                  width="270"
                  height={wipeIn > 0.01 ? 92 + 276 * wipeIn : 92 * homeIn}
                  rx="16"
                  fill={C.oxblood}
                  stroke={C.ink}
                  strokeWidth="3.5"
                />
                {wipeIn > 0.05 && (
                  <g opacity={wipeIn}>
                    <text x="695" y="302" textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill="#FFFDF9">
                      -400%
                    </text>
                    <text x="695" y="344" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                      20× LEVERAGE WIPEOUT
                    </text>
                  </g>
                )}
              </g>
            )}
          </svg>

          {/* Right 42%: Two Macro Transmission Channels (Zero Prose Paragraphs) */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, justifyContent: "center" }}>
            {refiIn > 0.01 && (
              <div
                style={{
                  backgroundColor: "#FFFDF9",
                  border: `3.5px solid ${C.ink}`,
                  borderRadius: 20,
                  padding: "26px 30px",
                  boxShadow: "10px 10px 0 rgba(20,20,20,0.12)",
                  opacity: refiIn,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.brass }}>
                  MACRO FREEZE #1 · MONETARY BLOCKAGE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                  Refinance Gate Locked Shut
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: C.muted, marginTop: 8 }}>
                  FED RATE CUTS CAN'T REACH UNDERWATER LOANS
                </div>
              </div>
            )}

            {frzIn > 0.01 && (
              <div
                style={{
                  backgroundColor: C.oxblood,
                  border: `3.5px solid ${C.ink}`,
                  borderRadius: 20,
                  padding: "26px 30px",
                  boxShadow: "10px 10px 0 rgba(20,20,20,0.15)",
                  opacity: frzIn,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: "#FACC15" }}>
                  MACRO FREEZE #2 · ZIP-CODE DEMAND SHOCK
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: "#FFFDF9", marginTop: 6 }}>
                  Local Spending Collapses
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: "rgba(255,253,249,0.88)", marginTop: 8 }}>
                  BALANCE-SHEET RECESSION ACROSS LEVERAGED CITIES
                </div>
              </div>
            )}
          </div>
        </div>

        <SourceCitationBar
          source="ATIF MIAN & AMIR SUFI · HOUSE OF DEBT (PRINCETON & UNIVERSITY OF CHICAGO)"
          takeaway="LEVERAGED HOUSING LOSSES CRUSH CONSUMER SPENDING FAR HARDER THAN STOCKS"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: Neg8PayoffBridge — 2 Shots + Exact <20s YouTube End-Screen Window:
//   Shot A (0 -> 22.4s): Easy Credit Risk-Shift & 20% Cushion vs 84-Month Trap
//   Shot B (22.4s -> 27.3s): Dark Mystery Hook (1 Salary Bought Parents' House)
//   Shot C (27.3s -> ~38.3s = ~11.0s < 20s): EndScreenBingeBridge
// ============================================================================
export const Neg8PayoffBridge: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwenty = trig(wordTimings, "twenty", fps, 13.8, 0.25);
  const fShorting = trig(wordTimings, "shorting", fps, 19.9, 0.25);
  const fSpeaking = trig(wordTimings, "Speaking", fps, 22.6, 0.15);
  const fWhy = trig(wordTimings, "why", fps, 27.5, 0.15);

  if (frame < fSpeaking) {
    const ruleIn = appear(frame, fTwenty, 12);
    const shortIn = appear(frame, fShorting, 11);

    return (
      <WideMarginalStage
        chapter="08 · THE PARACHUTE RULE"
        headline="Easy Monthly Credit Shifts All Future Price Risk Onto Your Back"
        yearPill="EQUITY CUSHION"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", flexDirection: "column", gap: 28, justifyContent: "center" }}>
          <div style={{ display: "flex", gap: 38, alignItems: "stretch" }}>
            {/* Left: Trap Contract (<20% Down / 84m Note) */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFFDF9",
                border: `4px solid ${C.oxblood}`,
                borderRadius: 24,
                padding: "34px 38px",
                boxShadow: "10px 10px 0 rgba(20,20,20,0.12)",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.oxblood }}>
                MONTHLY-PAYMENT ILLUSION
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                0%–5% Down · 72–84 Months
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: C.oxblood, marginTop: 18 }}>
                ZERO DEPRECIATION BUFFER → TRAPPED DAY ONE
              </div>
            </div>

            {/* Right: Equity Cushion Parachute */}
            {ruleIn > 0.01 && (
              <div
                style={{
                  flex: 1,
                  backgroundColor: C.forest,
                  border: `4px solid ${C.ink}`,
                  borderRadius: 24,
                  padding: "34px 38px",
                  boxShadow: "10px 10px 0 rgba(20,20,20,0.16)",
                  opacity: ruleIn,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: "#FACC15" }}>
                  THE EXIT PARACHUTE
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 900, color: "#FFFDF9", marginTop: 10 }}>
                  20%+ Down · ≤48-Month Car Loan
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: "#4ADE80", marginTop: 18 }}>
                  EQUITY STAYS ABOVE DEBT → WALK AWAY FREE
                </div>
              </div>
            )}
          </div>

          {shortIn > 0.05 && (
            <div
              style={{
                backgroundColor: C.ink,
                border: `3.5px solid ${C.brass}`,
                borderRadius: 20,
                padding: "22px 36px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: shortIn,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: "#FACC15" }}>
                VERDICT · TINY DOWN PAYMENT + LONG LOAN
              </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 34, fontWeight: 900, color: "#FFFDF9" }}>
                Shorting Depreciation Without a Parachute
              </span>
            </div>
          )}
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B (22.45s -> 27.35s): Dark Mystery Hook Into Parents' House Episode
  if (frame < fWhy) {
    const qIn = appear(frame, fSpeaking, 10);
    return (
      <DarkMarginalStage
        chapter="08 · NEXT INVESTIGATION"
        headline="1985 vs. Today: How Did 1 Salary Buy a House That 2 Can't Afford?"
        yearPill="HOUSING PARADOX"
        variant="ink"
      >
        <svg width="1640" height="480" viewBox="0 0 1640 480" style={{ width: "100%", overflow: "visible", opacity: qIn }}>
          <rect x="110" y="140" width="440" height="200" rx="24" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="3.5" />
          <text x="330" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill="#4ADE80">
            1 SALARY
          </text>
          <text x="330" y="288" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            BOUGHT FAMILY HOME (1985)
          </text>

          <line x1="560" y1="240" x2="680" y2="240" stroke="#FACC15" strokeWidth="6" />
          <polygon points="672,222 672,258 702,240" fill="#FACC15" />

          <rect x="710" y="140" width="220" height="200" rx="24" fill="#1B201E" stroke="#FACC15" strokeWidth="4" strokeDasharray="12 8" />
          <text x="820" y="268" textAnchor="middle" fontFamily={FONT_MONO} fontSize="92" fontWeight="900" fill="#FACC15">
            ?
          </text>

          <line x1="940" y1="240" x2="1060" y2="240" stroke="#F87171" strokeWidth="6" />
          <polygon points="1052,222 1052,258 1082,240" fill="#F87171" />

          <rect x="1090" y="140" width="440" height="200" rx="24" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3.5" />
          <text x="1310" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill="#FACC15">
            2 SALARIES
          </text>
          <text x="1310" y="288" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            PRICED OUT TODAY
          </text>
        </svg>
      </DarkMarginalStage>
    );
  }

  // SHOT C (Final ~11.0s < 20.0s): YouTube Studio Clickable End-Screen Window
  return (
    <EndScreenBingeBridge
      kicker="NEXT IN EVERYDAY HIDDEN ECONOMICS"
      headline="The Two-Income Bidding Trap"
      bridgeQuestion="Why did dual-income households and falling mortgage rates blow up house prices instead of making life easier?"
      nextEpisodeTitle="Why 1 Salary Bought Your Parents' House (And 2 Can't Today)"
      nextEpisodeTag="UP NEXT · CLICK TO WATCH"
      dark
    />
  );
};
