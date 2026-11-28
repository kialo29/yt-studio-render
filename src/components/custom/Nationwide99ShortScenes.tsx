import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  ShortArchivalPhoto,
  ShortFilingExcerpt,
  ShortMarginalStage,
  appear,
  trig,
} from "./MarginalShortPrimitives";

const MEDIA_DIR = "projects/economics/nationwide-99-mortgage-short/media";

// ============================================================================
// BEAT 1: ShortNw1Hook — Nationwide Branch Photo + 25 Nov 2026 1% / 6x Filing
// ============================================================================
export const ShortNw1Hook: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 290,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDeposit = trig(wordTimings, "two thousand", fps, 5.2, 0.25);
  const fSix = trig(wordTimings, "six", fps, 9.2, 0.25);

  const filingIn = appear(frame, Math.min(28, fDeposit), 10);
  const sixSweep = appear(frame, fSix, 12);

  return (
    <ShortMarginalStage
      badge="NATIONWIDE · 25 NOV 2026"
      headline="£2,352 Deposit & 6× Salary Mortgage"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/nationwide-building-society-3.jpg`}
          caption="NATIONWIDE BUILDING SOCIETY · UK"
          credit="HAZELNICHOLSON · CC BY 2.0"
          height={445}
          tiltDeg={-1.1}
          objectPosition="center 14%"
          stampText={sixSweep > 0.1 ? "99% LTV · 6× PAY" : "1% DEPOSIT DEAL"}
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />

        {filingIn > 0.01 && (
          <ShortFilingExcerpt
            agency="NATIONWIDE BUILDING SOCIETY · LAUNCH TERMS"
            entity="Helping Hand 1% Deposit Loan"
            formBadge="NOV 2026"
            progress={filingIn}
            rows={[
              {
                label: "1% Deposit (£235K Home)",
                value: "£2,352 CASH",
                highlight: true,
                highlightTone: "yellow",
                highlightProgress: filingIn,
              },
              {
                label: "Max Income Multiple",
                value: "UP TO 6.0× PAY",
                highlight: true,
                highlightTone: "danger",
                highlightProgress: sixSweep,
              },
            ]}
          />
        )}
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortNw2Math — Open-Canvas Vertical 100:1 Wipeout Waterfall (-£9,204)
// ============================================================================
export const ShortNw2Math: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHundred = trig(wordTimings, "hundred", fps, 2.8, 0.25);
  const fFees = trig(wordTimings, "four thousand", fps, 4.8, 0.25);
  const fSavills = trig(wordTimings, "Savills", fps, 7.8, 0.25);
  const fNine = trig(wordTimings, "nine", fps, 10.6, 0.25);

  const pDep = appear(frame, Math.min(14, fHundred), 10);
  const pFee = appear(frame, fFees, 11);
  const pSav = appear(frame, fSavills, 11);
  const pHole = appear(frame, fNine, 11);

  return (
    <ShortMarginalStage
      badge="100-TO-1 LEVERAGE MATH"
      headline="£2,352 Buffer vs. -£9,204 Exit Hole"
      subline="£235,200 Average UK Starter House"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1010" viewBox="0 0 942 1010" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <line x1="70" y1="210" x2="880" y2="210" stroke={C.ink} strokeWidth="5" />
        <text x="52" y="218" textAnchor="end" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.ink}>
          £0
        </text>

        {/* Col 1: +£2,352 Deposit */}
        {pDep > 0.01 && (
          <g opacity={pDep}>
            <rect x="95" y={210 - 95 * pDep} width="220" height={95 * pDep} rx="16" fill={C.forest} stroke={C.ink} strokeWidth="4" />
            <text x="205" y={188 - 95 * pDep} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={C.forest}>
              +£2,352
            </text>
            <text x="205" y="264" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.ink}>
              1% DEPOSIT
            </text>
          </g>
        )}

        {/* Col 2: -£4,500 Selling Fees */}
        {pFee > 0.01 && (
          <g opacity={pFee}>
            <rect x="365" y="210" width="220" height={190 * pFee} rx="16" fill={C.brass} stroke={C.ink} strokeWidth="4" />
            <text x="475" y={456} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={C.brass}>
              -£4,500
            </text>
            <text x="475" y="496" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.ink}>
              SELLING FEES
            </text>
          </g>
        )}

        {/* Col 3: -£7,056 Savills -3% Forecast Dip */}
        {pSav > 0.01 && (
          <g opacity={pSav}>
            <rect x="635" y="210" width="220" height={310 * pSav} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
            <text x="745" y={576} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={C.oxblood}>
              -£7,056
            </text>
            <text x="745" y="616" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.ink}>
              SAVILLS -3% DIP
            </text>
          </g>
        )}

        {/* Bottom Verdict Card: -£9,204 Shortfall */}
        {pHole > 0.02 && (
          <g opacity={pHole}>
            <rect x="80" y="715" width="790" height="190" rx="26" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
            <text x="475" y="778" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FACC15">
              NET CASH REQUIRED JUST TO WALK AWAY
            </text>
            <text x="475" y="866" textAnchor="middle" fontFamily={FONT_MONO} fontSize="72" fontWeight="900" fill="#FFFDF9">
              -£9,204
            </text>
          </g>
        )}
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortNw3Twist — DARK STAGE: Houses vs Flats Bar Split + £1,708/Mo
// ============================================================================
export const ShortNw3Twist: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBanned = trig(wordTimings, "banned", fps, 2.2, 0.25);
  const fRate = trig(wordTimings, "five", fps, 7.5, 0.25);
  const fMonthly = trig(wordTimings, "seven hundred", fps, 10.6, 0.25);

  const pBan = appear(frame, Math.min(12, fBanned), 10);
  const pRate = appear(frame, fRate, 11);
  const pMon = appear(frame, fMonthly, 11);

  return (
    <ShortMarginalStage
      dark
      badge="FINE PRINT & CASH FLOW"
      headline="Flats Banned — & £1,708/Mo at 5.99%"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
        {/* Open-Canvas 5-Year UK Houses (+13%) vs London Flats (-6% BANNED) Split */}
        <svg width="942" height="440" viewBox="0 0 942 440" style={{ width: "100%", overflow: "visible", opacity: pBan }}>
          <text x="36" y="42" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
            5-YEAR UK PRICE CHANGE (WHICH? · FLATS &amp; NEW-BUILDS BANNED)
          </text>
          <line x1="70" y1="275" x2="880" y2="275" stroke="rgba(247,243,234,0.45)" strokeWidth="4" />
          <text x="52" y="284" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#F7F3EA">
            0%
          </text>

          {/* UK Houses +13% */}
          <rect x="130" y={275 - 165 * pBan} width="290" height={165 * pBan} rx="16" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="4" />
          <text x="275" y={250 - 165 * pBan} textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#4ADE80">
            +13.0%
          </text>
          <text x="275" y="324" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#4ADE80">
            UK HOUSES
          </text>
          <text x="275" y="354" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="rgba(247,243,234,0.75)">
            ELIGIBLE
          </text>

          {/* London Flats -6% (BANNED) */}
          <rect x="520" y="275" width="290" height={95 * pBan} rx="16" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="4" />
          <text x="665" y="418" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FCA5A5">
            -6.0%
          </text>
          <text x="665" y="248" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FCA5A5">
            LONDON FLATS (BANNED!)
          </text>
        </svg>

        {/* Bottom Meter: £300K (6x £50K) at 5.99% Over 35 Years */}
        {pRate > 0.01 && (
          <div
            style={{
              backgroundColor: "#1B201E",
              border: "4px solid #FACC15",
              borderRadius: 24,
              padding: "28px 34px",
              opacity: pRate,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: "#FACC15" }}>
              £300K LOAN (6× £50K) · 35 YRS @ 5.99%
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12 }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: "#FFFDF9" }}>
                Monthly Bill
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 60, fontWeight: 900, color: "#FACC15" }}>
                £1,708/mo
              </span>
            </div>

            {pMon > 0.02 && (
              <div style={{ marginTop: 20, opacity: pMon }}>
                <div style={{ height: 48, borderRadius: 12, overflow: "hidden", display: "flex", border: "3px solid #FFFDF9" }}>
                  <div style={{ width: "85%", backgroundColor: "#B91C1C", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: "#FFFDF9" }}>
                    85% PURE INTEREST (£87K)
                  </div>
                  <div style={{ width: "15%", backgroundColor: "#0F3D2E", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: "#4ADE80" }}>
                    15%
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 4: ShortNw4Loop — £1B Credit Into Shortage -> Seamless Loop Ending
// ============================================================================
export const ShortNw4Loop: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 295,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBillion = trig(wordTimings, "billion", fps, 1.2, 0.2);
  const fHigher = trig(wordTimings, "higher", fps, 8.8, 0.25);

  const pCred = appear(frame, Math.min(10, fBillion), 10);
  const pBid = appear(frame, fHigher, 10);

  return (
    <ShortMarginalStage
      badge="DEMAND WITHOUT SUPPLY"
      headline="£1B Credit Bids Starter Homes Higher"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", gap: 20, opacity: pCred }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFDF9",
              border: `4px solid ${C.ink}`,
              borderRadius: 22,
              padding: "22px 18px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted }}>
              CREDIT PUMP
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: C.oxblood, margin: "6px 0" }}>
              £1B / YR
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: C.ink }}>
              6× SALARY LOANS
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: C.forest,
              border: `4px solid ${C.ink}`,
              borderRadius: 22,
              padding: "22px 18px",
              textAlign: "center",
              color: "#FFFDF9",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: "#FACC15" }}>
              UK SUPPLY GAP
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: "#FFFDF9", margin: "6px 0" }}>
              -100K
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: "#4ADE80" }}>
              BELOW 300K TARGET
            </div>
          </div>
        </div>

        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/british-semi-detached-houses-3.jpg`}
          caption="EXISTING UK STARTER HOUSES · FIXED SUPPLY"
          credit="D H WRIGHT · CC BY 2.0"
          height={445}
          tiltDeg={-1.0}
          stampText={pBid > 0.1 ? "PRICES BID HIGHER" : "HELP-TO-BUY ECHO"}
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />
      </div>
    </ShortMarginalStage>
  );
};
