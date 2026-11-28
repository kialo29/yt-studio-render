import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArchivalPhotoCard,
  C,
  DarkMarginalStage,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  PrimaryDocumentExcerpt,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/nationwide-99-mortgage/media";

// ============================================================================
// ACT 0: Nw0Hook — 2 Pure Visual Shots:
//   Shot A: Nationwide Branch Photo + Open-Canvas Deposit Drop (£11,760 -> £2,352) & 6x Badge
//   Shot B: Nationwide 25 Nov 2026 Official Launch Excerpt (£1B/Yr, 5.99%)
// ============================================================================
export const Nw0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDeposit = trig(wordTimings, "two thousand", fps, 10.2, 0.25);
  const fNinetyNine = trig(wordTimings, "ninety-nine", fps, 17.5, 0.25);
  const fPledged = trig(wordTimings, "pledged", fps, 23.8, 0.2);
  const fFifteen = trig(wordTimings, "fifteen", fps, 30.2, 0.25);
  const fRate = trig(wordTimings, "interest", fps, 38.5, 0.35);

  if (frame < fPledged) {
    const baseIn = appear(frame, 4, 12);
    const depIn = appear(frame, fDeposit, 12);
    const ltvIn = appear(frame, fNinetyNine, 12);

    return (
      <WideMarginalStage
        chapter="00 · THE 1% & 6× LAUNCH"
        headline="25 Nov 2026: Nationwide's £2,352 Deposit & 6× Salary Mortgage"
        yearPill="NATIONWIDE UK"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/nationwide-building-society-3.jpg`}
            caption="NATIONWIDE BUILDING SOCIETY · UK"
            credit="HAZELNICHOLSON · CC BY 2.0"
            width={750}
            height={520}
            tiltDeg={-1.3}
            stampText={ltvIn > 0.1 ? "99% LTV · 6× PAY" : "25 NOV 2026"}
            stampTone={ltvIn > 0.1 ? "danger" : "forest"}
            progress={appear(frame, 0, 12)}
            durationFrames={fPledged}
          />

          {/* Open-Canvas FT Deposit Drop & 6x Salary Chart */}
          <svg width="870" height="520" viewBox="0 0 870 520" style={{ flex: 1, overflow: "visible" }}>
            <text x="40" y="46" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
              MINIMUM BUYER DEPOSIT ON £235,200 AVG UK STARTER HOME
            </text>

            <line x1="40" y1="430" x2="830" y2="430" stroke={C.ink} strokeWidth="4" />

            {/* Left Bar: Standard 5% Deposit (£11,760) */}
            <g opacity={baseIn}>
              <rect x="85" y={430 - 270 * baseIn} width="245" height={270 * baseIn} rx="16" fill={C.paperWarm} stroke={C.ink} strokeWidth="3.5" />
              <text x="207" y={404 - 270 * baseIn} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={C.ink}>
                £11,760
              </text>
              <text x="207" y="468" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                OLD 5% DEPOSIT
              </text>
              <text x="207" y="494" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                5 YRS 9 MOS SAVING
              </text>
            </g>

            {/* Right Bar: New 1% Deposit (£2,352 = -80%) */}
            {depIn > 0.01 && (
              <g opacity={depIn}>
                <line x1="358" y1="330" x2="462" y2="386" stroke={C.forest} strokeWidth="5" strokeDasharray="8 6" />
                <polygon points="456,372 474,392 446,396" fill={C.forest} />
                <text x="412" y="340" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
                  -80%
                </text>

                <rect x="500" y={430 - 58 * depIn} width="265" height={58 * depIn} rx="12" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
                <text x="632" y={346} textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={C.forest}>
                  £2,352
                </text>
                <text x="632" y="468" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
                  NEW 1% DEPOSIT
                </text>
                <text x="632" y="494" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                  15 MONTHS SAVING
                </text>
              </g>
            )}

            {/* Top-Right Leverage Callout Badge */}
            {ltvIn > 0.01 && (
              <g opacity={ltvIn}>
                <rect x="445" y="88" width="385" height="148" rx="20" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="637" y="132" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FACC15">
                  BORROWED FROM NATIONWIDE
                </text>
                <text x="637" y="194" textAnchor="middle" fontFamily={FONT_MONO} fontSize="46" fontWeight="900" fill="#FFFDF9">
                  99% · 6.0× PAY
                </text>
                <text x="637" y="220" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill="#FACC15">
                  100:1 LEVERAGE RATIO
                </text>
              </g>
            )}
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  const docIn = appear(frame, fPledged, 12);
  const sweep15 = appear(frame, fFifteen, 14);
  const sweepRate = appear(frame, fRate, 14);

  return (
    <WideMarginalStage
      chapter="00 · THE 1% & 6× LAUNCH"
      headline="£1 Billion a Year Pledged — At a 5.99% Five-Year Fixed Rate"
      yearPill="LAUNCH TERMS"
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <PrimaryDocumentExcerpt
          agency="NATIONWIDE BUILDING SOCIETY · SWINDON HQ PRESS RELEASE"
          formBadge="25 NOV 2026"
          entity="Helping Hand 1% Deposit Mortgage Specification"
          filingDate="UK FIRST-TIME BUYERS"
          sectionTitle="Headline Lending Pledge, Saving Horizon & Fixed Rate"
          width={1250}
          progress={docIn}
          rows={[
            {
              label: "Annual Lending Commitment (~5,000+ Extra Buyers/Yr)",
              value: "£1.0 BILLION / YR",
            },
            {
              label: "Time to Save Deposit (5% of Avg Monthly Net Pay)",
              value: "15 MOS (VS 5 YRS 9 MOS)",
              highlight: true,
              highlightTone: "yellow",
              highlightProgress: sweep15,
            },
            {
              label: "Mandatory Product Rate & Equity Cushion",
              value: "5.99% FIX · 1% BUFFER",
              note: "5-year fixed rate, £0 product fee, max loan £750,000",
              highlight: true,
              highlightTone: "danger",
              highlightProgress: sweepRate,
            },
          ]}
          footnote="SOURCE: NATIONWIDE BUILDING SOCIETY OFFICIAL LAUNCH RELEASE · 25 NOVEMBER 2026"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: Nw1WhyLaunched — 2 Pure Visual Shots:
//   Shot A: 37% 'Bank of Mum & Dad' vs 63% Solo Renters Split
//   Shot B: Bank of England Photo + Open-Canvas 6x+ Lender Surge Bar Chart (5 -> 20 Banks)
// ============================================================================
export const Nw1WhyLaunched: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThirtySeven = trig(wordTimings, "Thirty-seven", fps, 8.2, 0.25);
  const fSolo = trig(wordTimings, "solo", fps, 13.8, 0.25);
  const fAfter = trig(wordTimings, "After", fps, 18.8, 0.15);
  const fFifteen = trig(wordTimings, "fifteen", fps, 24.5, 0.25);
  const fBreach = trig(wordTimings, "breach", fps, 34.0, 0.25);
  const fQuad = trig(wordTimings, "quadrupled", fps, 41.5, 0.25);

  if (frame < fAfter) {
    const p37 = appear(frame, Math.min(18, fThirtySeven), 13);
    const p63 = appear(frame, fSolo, 13);

    return (
      <WideMarginalStage
        chapter="01 · TAKING OFF THE BRAKES"
        headline="37% of UK First-Time Buyers Rely on the 'Bank of Mum & Dad'"
        yearPill="ENGLISH HOUSING SURVEY"
      >
        <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <svg width="1680" height="520" viewBox="0 0 1680 520" style={{ overflow: "visible" }}>
            <text x="120" y="96" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
              SHARE OF UK FIRST-TIME BUYERS BY DEPOSIT SOURCE
            </text>

            {/* Segmented Horizontal Proportion Bar */}
            {p37 > 0.01 && (
              <g opacity={p37}>
                <rect x="120" y="135" width={530 * p37} height="150" rx="20" fill={C.brass} stroke={C.ink} strokeWidth="4" />
                <text x="385" y="218" textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill={C.ink}>
                  37%
                </text>
                <text x="385" y="336" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.ink}>
                  Gifted Family Deposit
                </text>
                <text x="385" y="376" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={C.brass}>
                  “BANK OF MUM &amp; DAD”
                </text>
              </g>
            )}

            {p63 > 0.01 && (
              <g opacity={p63}>
                <rect x="674" y="135" width={886 * p63} height="150" rx="20" fill={C.forest} stroke={C.ink} strokeWidth="4" />
                <text x="1117" y="218" textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill="#FFFDF9">
                  63%
                </text>
                <text x="1117" y="336" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.ink}>
                  Saving Alone While Paying Rent
                </text>
                <text x="1117" y="376" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={C.forest}>
                  5 YRS 9 MOS FOR A 5% DEPOSIT (9 YRS IN LONDON)
                </text>
              </g>
            )}
          </svg>

          <SourceCitationBar
            source="ENGLISH HOUSING SURVEY & NATIONWIDE HOUSE PRICE INDEX (Q3 2026)"
            takeaway="RISING RENTS SWALLOW DEPOSIT SAVINGS FOR BUYERS WITHOUT FAMILY WEALTH"
            takeawayTone="brass"
          />
        </div>
      </WideMarginalStage>
    );
  }

  const boeIn = appear(frame, fAfter, 12);
  const capIn = appear(frame, Math.min(fAfter + 10, fFifteen), 11);
  const waiverIn = appear(frame, fBreach, 11);
  const quadIn = appear(frame, fQuad, 12);

  return (
    <WideMarginalStage
      chapter="01 · TAKING OFF THE BRAKES"
      headline="July 2025: Regulators Relaxed the 15% High-Income-Multiple Cap"
      yearPill="BOE & PRA RULE SHIFT"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 44, alignItems: "center", flex: 1 }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/bank-of-england-threadneedle-street-2.jpg`}
            caption="BANK OF ENGLAND · LONDON"
            credit="IMAGES GEORGE REX · CC BY-SA 2.0"
            width={710}
            height={490}
            tiltDeg={-1.2}
            stampText={waiverIn > 0.1 ? "15% CAP RELAXED" : "2014 GUARDRAIL"}
            stampTone={waiverIn > 0.1 ? "danger" : "forest"}
            progress={boeIn}
            durationFrames={680}
          />

          {/* Open-Canvas FT UK 6x+ Salary Lender Surge Chart */}
          <svg width="890" height="495" viewBox="0 0 890 495" style={{ flex: 1, overflow: "visible" }}>
            <text x="40" y="42" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
              UK LENDERS OFFERING 6.0× SALARY MORTGAGES OR HIGHER
            </text>

            <line x1="40" y1="420" x2="850" y2="420" stroke={C.ink} strokeWidth="4" />

            {/* 2014 BoE 15% High-LTI Cap Dashed Guardrail + Pre-Waiver Bar */}
            {capIn > 0.01 && (
              <g opacity={capIn}>
                <line
                  x1="40"
                  y1="252"
                  x2="850"
                  y2="252"
                  stroke={waiverIn > 0.2 ? C.brass : C.forest}
                  strokeWidth="3.5"
                  strokeDasharray="12 8"
                />
                <rect x="52" y="198" width="388" height="38" rx="8" fill={C.forest} />
                <text x="246" y="223" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill="#FFFDF9">
                  2014 BOE CAP: ≤15% OF LOANS ≥4.5× PAY
                </text>

                <rect x="115" y={420 - 82 * capIn} width="220" height={82 * capIn} rx="14" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
                <text x="225" y={398 - 82 * capIn} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={C.forest}>
                  5 BANKS
                </text>
                <text x="225" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                  EARLY 2025
                </text>
                <text x="225" y="482" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                  STRICT 15% QUOTA
                </text>
              </g>
            )}

            {/* July 2025 PRA & FCA Waiver Badge */}
            {waiverIn > 0.01 && (
              <g opacity={waiverIn}>
                <rect x="368" y="324" width="164" height="66" rx="12" fill="#FACC15" stroke={C.ink} strokeWidth="3" />
                <text x="450" y="352" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill={C.ink}>
                  JULY 2025 PRA
                </text>
                <text x="450" y="376" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.oxblood}>
                  CAP WAIVED →
                </text>
              </g>
            )}

            {/* Late 2026: 20 UK Lenders at 6x+ (4x Surge) */}
            {quadIn > 0.01 && (
              <g opacity={quadIn}>
                <rect x="565" y={420 - 305 * quadIn} width="235" height={305 * quadIn} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="682" y={394 - 305 * quadIn} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.oxblood}>
                  20 BANKS
                </text>
                <rect x="597" y="160" width="170" height="44" rx="10" fill="#141414" />
                <text x="682" y="189" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
                  4.0× SURGE
                </text>
                <text x="682" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                  LATE 2026
                </text>
                <text x="682" y="482" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                  6.0× SALARY DEALS
                </text>
              </g>
            )}
          </svg>
        </div>

        <SourceCitationBar
          source="PRUDENTIAL REGULATION AUTHORITY (JULY 2025 LTI GUIDANCE) & UK MORTGAGE BROKER DATA (2026)"
          takeaway="LOOSENED REGULATOR CAPS UNLOCKED 6× INCOME LENDING ACROSS BRITAIN"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: Nw2HairTrigger — Open-Canvas FT 100:1 Leverage & Savills -3% Waterfall
// ============================================================================
export const Nw2HairTrigger: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDeposit = trig(wordTimings, "benchmark", fps, 7.5, 0.25);
  const fFees = trig(wordTimings, "four thousand", fps, 14.2, 0.25);
  const fLloyds = trig(wordTimings, "Lloyds", fps, 24.5, 0.25);
  const fSavills = trig(wordTimings, "Savills", fps, 34.5, 0.25);

  const pDep = appear(frame, Math.min(18, fDeposit), 12);
  const pFee = appear(frame, fFees, 12);
  const pMkt = appear(frame, fLloyds, 12);
  const pSav = appear(frame, fSavills, 13);

  return (
    <WideMarginalStage
      chapter="02 · 100-TO-1 LEVERAGE"
      headline="1% Deposit (£2,352) vs. Selling Fees & Savills' Forecast 3% Dip"
      yearPill="£235,200 UK HOME"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="530" viewBox="0 0 1680 530" style={{ overflow: "visible" }}>
          {/* Zero Equity Line */}
          <line x1="110" y1="155" x2="1570" y2="155" stroke={C.ink} strokeWidth="4" />
          <text x="92" y="162" textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
            £0
          </text>

          {/* Col 1: +£2,352 1% Deposit */}
          {pDep > 0.01 && (
            <g opacity={pDep}>
              <rect x="155" y={155 - 52 * pDep} width="290" height={52 * pDep} rx="12" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
              <text x="300" y={136 - 52 * pDep} textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill={C.forest}>
                +£2,352
              </text>
              <text x="300" y="202" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
                1% BUYER DEPOSIT
              </text>
              <text x="300" y="230" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.muted}>
                100:1 LEVERAGE
              </text>
            </g>
          )}

          {/* Col 2: -£4,500 Estate Agent & Legal Fees */}
          {pFee > 0.01 && (
            <g opacity={pFee}>
              <rect x="520" y="155" width="290" height={100 * pFee} rx="12" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
              <text x="665" y={298} textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill={C.brass}>
                -£4,500
              </text>
              <text x="665" y="334" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
                AGENT + LEGAL FEES
              </text>
              <text x="665" y="362" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.oxblood}>
                UNDERWATER DAY ONE!
              </text>
            </g>
          )}

          {/* Col 3: -£7,056 Savills -3% Forecast Slide (with Lloyds/BoE Context Pill) */}
          {pMkt > 0.01 && (
            <g opacity={pMkt}>
              <rect x="885" y="80" width="290" height="54" rx="12" fill={C.ink} />
              <text x="1030" y="114" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FACC15">
                LLOYDS -1.2% · BOE 4.0%
              </text>
            </g>
          )}

          {pSav > 0.01 && (
            <g opacity={pSav}>
              <rect x="885" y="155" width="290" height={160 * pSav} rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
              <text x="1030" y={358} textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill={C.oxblood}>
                -£7,056
              </text>
              <text x="1030" y="394" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
                SAVILLS -3% UK DIP
              </text>

              {/* Col 4: Net Exit Hole (-£9,204) */}
              <rect x="1250" y="155" width="290" height={240 * pSav} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
              <text x="1395" y="290" textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill="#FFFDF9">
                -£9,204
              </text>
              <text x="1395" y="440" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
                NET SHORTFALL TO SELL
              </text>
              <text x="1395" y="468" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.muted}>
                DEPOSIT WIPED OUT 3× OVER
              </text>
            </g>
          )}
        </svg>

        <SourceCitationBar
          source="LLOYDS HPI (OCT 2026) · BANK OF ENGLAND (5 NOV 2026) · SAVILLS UK RESIDENTIAL FORECAST (2027)"
          takeaway="SELLING COSTS ALONE EXCEED YOUR ENTIRE 1% DEPOSIT ON DAY ONE"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: Nw3MonthlySqueeze — Dual Open-Canvas FT Charts:
//   Left: 5-Year Fixed Rate Penalty Staircase (4.92% -> 5.24% -> 5.99%)
//   Right: £300K Loan 5-Year Cash-Flow Stacked Column (85% Interest vs 15% Debt Paid)
// ============================================================================
export const Nw3MonthlySqueeze: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRate = trig(wordTimings, "ninety-nine", fps, 4.2, 0.25);
  const fCouple = trig(wordTimings, "couple", fps, 19.5, 0.25);
  const fMonthly = trig(wordTimings, "seven hundred", fps, 28.5, 0.25);
  const fInterest = trig(wordTimings, "eighty-seven", fps, 40.5, 0.25);

  const rateIn = appear(frame, Math.min(18, fRate), 12);
  const cplIn = appear(frame, fCouple, 12);
  const monIn = appear(frame, fMonthly, 12);
  const intIn = appear(frame, fInterest, 14);

  return (
    <WideMarginalStage
      chapter="03 · THE £87,000 INTEREST BILL"
      headline="£300K at 5.99% Over 35 Years: £1,708/Mo — 85% Goes to Interest"
      yearPill="£50K JOINT INCOME · 6×"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 46, alignItems: "stretch", flex: 1, marginBottom: 16 }}>
          {/* Left 47%: 5-Year Fixed Rate Penalty Staircase by Deposit Size */}
          <svg width="780" height="510" viewBox="0 0 780 510" style={{ overflow: "visible", opacity: rateIn }}>
            <text x="30" y="44" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
              UK 5-YEAR FIXED RATES BY DEPOSIT TIER (NOV 2026)
            </text>
            <line x1="30" y1="440" x2="745" y2="440" stroke={C.ink} strokeWidth="4" />

            {[
              { lbl: "20% DEPOSIT", sub: "80% LTV BEST", val: "4.92%", h: 210, x: 65, col: C.forest },
              { lbl: "10% DEPOSIT", sub: "NATIONWIDE 90%", val: "5.24%", h: 265, x: 300, col: C.brass },
              { lbl: "1% DEPOSIT", sub: "NATIONWIDE 99%", val: "5.99%", h: 350, x: 535, col: C.oxblood },
            ].map((b) => (
              <g key={b.lbl}>
                <rect x={b.x} y={440 - b.h} width="175" height={b.h} rx="16" fill={b.col} stroke={C.ink} strokeWidth="3.5" />
                <text x={b.x + 87} y={418 - b.h} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={b.col}>
                  {b.val}
                </text>
                <text x={b.x + 87} y="478" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                  {b.lbl}
                </text>
                <text x={b.x + 87} y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                  {b.sub}
                </text>
              </g>
            ))}
          </svg>

          {/* Right 53%: Open-Canvas 5-Year Cash-Flow & Stacked Column Chart */}
          <svg width="880" height="510" viewBox="0 0 880 510" style={{ flex: 1, overflow: "visible" }}>
            <line x1="20" y1="68" x2="20" y2="480" stroke="rgba(20,20,20,0.14)" strokeWidth="2.5" />

            {cplIn > 0.01 && (
              <g opacity={cplIn}>
                <text x="58" y="44" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
                  6× £50K JOINT PAY · 35-YR AMORTIZATION
                </text>
                <text x="58" y="138" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill={C.ink}>
                  £300,000
                </text>
                <text x="58" y="172" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
                  MAX LOAN ON £50K FLOOR
                </text>
              </g>
            )}

            {monIn > 0.01 && (
              <g opacity={monIn}>
                <line x1="58" y1="214" x2="410" y2="214" stroke="rgba(20,20,20,0.18)" strokeWidth="2" />
                <text x="58" y="256" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.oxblood}>
                  MONTHLY BILL AT 5.99%
                </text>
                <text x="58" y="322" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill={C.oxblood}>
                  £1,708/mo
                </text>
                {/* 49% of Combined Net Take-Home Pay Meter */}
                <rect x="58" y="346" width="340" height="30" rx="8" fill="rgba(20,20,20,0.1)" stroke={C.ink} strokeWidth="2.5" />
                <rect x="58" y="346" width={167 * monIn} height="30" rx="8" fill={C.oxblood} />
                <text x="58" y="404" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.ink}>
                  ~49% OF COMBINED NET PAY
                </text>
              </g>
            )}

            {/* Towering 5-Year Stacked Column (£102,480 Paid = 85% Interest vs 15% Principal) */}
            {intIn > 0.01 && (
              <g opacity={intIn}>
                <line x1="465" y1="440" x2="855" y2="440" stroke={C.ink} strokeWidth="4" />

                {/* Top 85%: £86,900 Pure Interest */}
                <rect
                  x="505"
                  y={440 - 350 * intIn}
                  width="310"
                  height={297 * intIn}
                  rx="16"
                  fill={C.oxblood}
                  stroke={C.ink}
                  strokeWidth="4"
                />
                <text x="660" y="192" textAnchor="middle" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill="#FFFDF9">
                  £86,900
                </text>
                <text x="660" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
                  85% PURE INTEREST
                </text>

                {/* Bottom 15%: £15,580 Principal Trimmed */}
                <rect
                  x="505"
                  y={440 - 53 * intIn}
                  width="310"
                  height={53 * intIn}
                  rx="8"
                  fill={C.forest}
                  stroke={C.ink}
                  strokeWidth="3.5"
                />
                <text x="660" y="421" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FFFDF9">
                  15% DEBT PAID (£15.6K)
                </text>

                <text x="660" y="478" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                  YEARS 1–5 PAID: £102,480
                </text>
              </g>
            )}
          </svg>
        </div>

        <SourceCitationBar
          source="NATIONWIDE INTERMEDIARY PRODUCT GUIDE & WHICH? RATE BENCHMARKS (25 NOV 2026)"
          takeaway="ONLY £15,580 OF £102,480 PAID IN YEARS 1–5 REDUCES YOUR DEBT"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: Nw4FlatsBanTwist — DarkMarginalStage Twist (2 Shots):
//   Shot A: London Flats Photo + Why Nationwide Banned Flats & New-Builds (-6% London)
//   Shot B: Surveyor Down-Valuation Trap (£2,500 Deposit Triples to £7,450!)
// ============================================================================
export const Nw4FlatsBanTwist: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHouses = trig(wordTimings, "thirteen", fps, 14.5, 0.25);
  const fLondon = trig(wordTimings, "London", fps, 19.5, 0.25);
  const fWorse = trig(wordTimings, "Worse", fps, 27.5, 0.15);
  const fValuer = trig(wordTimings, "valuer", fps, 36.2, 0.25);
  const fTriples = trig(wordTimings, "triples", fps, 42.5, 0.25);

  if (frame < fWorse) {
    const photoIn = appear(frame, 0, 12);
    const pHse = appear(frame, fHouses, 12);
    const pLon = appear(frame, fLondon, 12);

    return (
      <DarkMarginalStage
        chapter="04 · WHY FLATS ARE BANNED"
        headline="Nationwide's Quiet Confession: All Flats & New-Builds Are Excluded"
        yearPill="ELIGIBILITY FINE PRINT"
        variant="ink"
      >
        <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ display: "flex", gap: 46, alignItems: "center", flex: 1 }}>
            <ArchivalPhotoCard
              src={`${MEDIA_DIR}/london-apartment-blocks-2.jpg`}
              caption="UK FLATS & NEW-BUILDS · BANNED ON 99%"
              credit="SONEWFANGLED · CC BY 2.0"
              width={720}
              height={495}
              tiltDeg={-1.2}
              darkMat
              stampText="FLATS BANNED"
              stampTone="danger"
              progress={photoIn}
              durationFrames={fWorse}
            />

            <svg width="900" height="495" viewBox="0 0 900 495" style={{ flex: 1, overflow: "visible" }}>
              <text x="40" y="54" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                5-YEAR UK PRICE CHANGE BY PROPERTY TYPE (WHICH? · 2021–2026)
              </text>
              <line x1="60" y1="330" x2="850" y2="330" stroke="rgba(247,243,234,0.45)" strokeWidth="3.5" />
              <text x="44" y="337" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#F7F3EA">
                0%
              </text>

              {/* UK Houses +13% */}
              {pHse > 0.01 && (
                <g opacity={pHse}>
                  <rect x="105" y={330 - 205 * pHse} width="200" height={205 * pHse} rx="14" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="3.5" />
                  <text x="205" y={308 - 205 * pHse} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill="#4ADE80">
                    +13.0%
                  </text>
                  <text x="205" y="376" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#4ADE80">
                    UK HOUSES
                  </text>
                  <text x="205" y="402" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill="rgba(247,243,234,0.7)">
                    ELIGIBLE
                  </text>
                </g>
              )}

              {/* UK Flats +0.6% */}
              {pHse > 0.01 && (
                <g opacity={pHse}>
                  <rect x="365" y={330 - 14 * pHse} width="200" height={14 * pHse} rx="6" fill="#D97706" stroke="#FACC15" strokeWidth="3" />
                  <text x="465" y={298} textAnchor="middle" fontFamily={FONT_MONO} fontSize="38" fontWeight="900" fill="#FACC15">
                    +0.6%
                  </text>
                  <text x="465" y="376" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                    UK FLATS
                  </text>
                  <text x="465" y="402" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill="#FCA5A5">
                    BANNED!
                  </text>
                </g>
              )}

              {/* London Flats -6.0% */}
              {pLon > 0.01 && (
                <g opacity={pLon}>
                  <rect x="625" y="330" width="200" height={105 * pLon} rx="14" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="3.5" />
                  <text x="725" y={476} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill="#FCA5A5">
                    -6.0%
                  </text>
                  <text x="725" y="306" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FCA5A5">
                    LONDON FLATS
                  </text>
                </g>
              )}
            </svg>
          </div>

          <SourceCitationBar
            dark
            source="WHICH? UK PROPERTY ANALYSIS & NATIONWIDE HELPING HAND CRITERIA (NOV 2026)"
            takeaway="EVEN NATIONWIDE WON'T RISK 99% LTV ON URBAN FLATS OR NEW-BUILDS"
            takeawayTone="danger"
          />
        </div>
      </DarkMarginalStage>
    );
  }

  // SHOT B: The Surveyor Down-Valuation Trap (£250k -> £245k = Deposit Triples to £7,450!)
  const baseIn = appear(frame, fWorse, 11);
  const valIn = appear(frame, fValuer, 12);
  const tripIn = appear(frame, fTriples, 12);

  return (
    <DarkMarginalStage
      chapter="04 · THE SURVEYOR CATCH"
      headline="A 2% Down-Valuation Triples Your Required Cash Deposit Overnight"
      yearPill="VALUATION SHORTFALL"
      variant="ink"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="500" viewBox="0 0 1680 500" style={{ overflow: "visible", opacity: baseIn }}>
          {/* Step 1: Buyer Offer */}
          <rect x="60" y="95" width="460" height="310" rx="24" fill="#1B201E" stroke="rgba(247,243,234,0.3)" strokeWidth="3.5" />
          <text x="100" y="152" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#4ADE80">
            1 · AGREED PURCHASE PRICE
          </text>
          <text x="100" y="232" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill="#FFFDF9">
            £250,000
          </text>
          <text x="100" y="302" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#F7F3EA">
            Planned 1% Deposit:
          </text>
          <text x="100" y="362" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#4ADE80">
            £2,500 CASH
          </text>

          {/* Step 2: Bank Surveyor -2% Valuation */}
          {valIn > 0.01 && (
            <g opacity={valIn}>
              <line x1="532" y1="250" x2="598" y2="250" stroke="#FACC15" strokeWidth="6" />
              <rect x="610" y="95" width="460" height="310" rx="24" fill="#1B201E" stroke="#D97706" strokeWidth="3.5" />
              <text x="650" y="152" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                2 · SURVEYOR VALUATION (-2%)
              </text>
              <text x="650" y="232" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill="#FACC15">
                £245,000
              </text>
              <text x="650" y="302" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#F7F3EA">
                99% Max Loan Capped:
              </text>
              <text x="650" y="362" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
                £242,550
              </text>
            </g>
          )}

          {/* Step 3: Cash Gap Triples to £7,450 */}
          {tripIn > 0.01 && (
            <g opacity={tripIn}>
              <line x1="1082" y1="250" x2="1148" y2="250" stroke="#FCA5A5" strokeWidth="6" />
              <rect x="1160" y="95" width="460" height="310" rx="24" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="4" />
              <text x="1200" y="152" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                3 · CASH NEEDED AT EXCHANGE
              </text>
              <text x="1200" y="238" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill="#FFFDF9">
                £7,450
              </text>
              <rect x="1200" y="284" width="380" height="58" rx="12" fill="#141414" />
              <text x="1390" y="321" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FACC15">
                3.0× BIGGER DEPOSIT!
              </text>
            </g>
          )}
        </svg>

        <SourceCitationBar
          dark
          source="UK MORTGAGE BROKER UNDERWRITING GUIDE · 99% LTV VALUATION RULES"
          takeaway="LENDERS CALCULATE 99% ON SURVEY VALUE, NOT YOUR OFFER PRICE"
          takeawayTone="danger"
        />
      </div>
    </DarkMarginalStage>
  );
};
