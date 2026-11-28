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

const MEDIA_DIR = "projects/economics/negative-equity-trap/media";

// ============================================================================
// ACT 0: Neg0Hook — 2 Pure Visual Shots:
//   Shot A: Ford 'Sign & Ride' Showroom Photo + Physical Trade-In Appraisal Slip
//   Shot B: Edmunds 2026 Primary Filing Excerpt (30.9% Underwater, -$7,183 Avg)
// ============================================================================
export const Neg0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwentySeven = trig(wordTimings, "twenty-seven", fps, 8.2, 0.25);
  const fThirtyFour = trig(wordTimings, "thirty-four", fps, 12.6, 0.25);
  const fSeven = trig(wordTimings, "seven", fps, 28.1, 0.25);
  const fEdmundsCut = trig(wordTimings, "Edmunds", fps, 31.9, 0.15);
  const fThirtyOne = trig(wordTimings, "thirty-one", fps, 35.0, 0.25);
  const fHighest = trig(wordTimings, "highest", fps, 41.5, 0.25);

  if (frame < fEdmundsCut) {
    const offerIn = appear(frame, fTwentySeven, 11);
    const payoffIn = appear(frame, fThirtyFour, 11);
    const checkIn = appear(frame, fSeven, 11);

    return (
      <WideMarginalStage
        chapter="00 · THE $7,183 TRADE-IN SHOCK"
        headline="Four Years of On-Time Payments — And You Still Owe $7,183 to Walk Away"
        yearPill="2026 TRADE-IN DESK"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/ford-dealership-cars-2.jpg`}
            caption="U.S. AUTO SHOWROOM · 'SIGN & RIDE'"
            credit="MICHEL CURI · CC BY 2.0"
            width={760}
            height={525}
            tiltDeg={-1.3}
            stampText={checkIn > 0.1 ? "-$7,183 SHORTFALL" : "4 YEARS PAID"}
            stampTone={checkIn > 0.1 ? "danger" : "forest"}
            progress={appear(frame, 0, 12)}
            durationFrames={fEdmundsCut}
          />

          {/* Tactile Dealership Trade-In Appraisal Slip */}
          <svg width="860" height="530" viewBox="0 0 860 530" style={{ flex: 1, overflow: "visible" }}>
            <rect x="16" y="16" width="828" height="498" rx="22" fill="#FFFDF8" stroke={C.ink} strokeWidth="3.5" />
            <rect x="16" y="16" width="828" height="78" rx="22" fill={C.ink} />
            <text x="52" y="64" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
              DEALER TRADE-IN APPRAISAL WORKSHEET · YR 4 CROSSOVER
            </text>

            {/* Line 1: Dealer Trade-In Offer */}
            {offerIn > 0.01 && (
              <g opacity={offerIn}>
                <rect x="48" y="122" width="764" height="106" rx="16" fill={C.forestSoft} stroke={C.forest} strokeWidth="3" />
                <text x="78" y="164" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
                  WHOLESALE TRADE-IN OFFER
                </text>
                <text x="78" y="206" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                  Current Market Value
                </text>
                <text x="780" y="196" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.forest}>
                  $27,000
                </text>
              </g>
            )}

            {/* Line 2: Lender Loan Payoff */}
            {payoffIn > 0.01 && (
              <g opacity={payoffIn}>
                <rect x="48" y="248" width="764" height="106" rx="16" fill={C.paperWarm} stroke={C.ink} strokeWidth="3" />
                <text x="78" y="290" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                  AUTO LENDER PAYOFF SCREEN
                </text>
                <text x="78" y="332" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                  Remaining Loan Balance
                </text>
                <text x="780" y="322" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.ink}>
                  $34,183
                </text>
              </g>
            )}

            {/* Line 3: Check Required Just to Hand Over Keys */}
            {checkIn > 0.01 && (
              <g opacity={checkIn}>
                <rect x="48" y="378" width="764" height="110" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
                <text x="78" y="422" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  CASHIER'S CHECK TO WALK AWAY EMPTY-HANDED
                </text>
                <text x="78" y="466" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
                  Negative Equity Gap
                </text>
                <text x="780" y="456" textAnchor="end" fontFamily={FONT_MONO} fontSize="52" fontWeight="900" fill="#FFFDF9">
                  -$7,183
                </text>
              </g>
            )}
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  const docIn = appear(frame, fEdmundsCut, 12);
  const sweep31 = appear(frame, fThirtyOne, 14);
  const sweepHigh = appear(frame, fHighest, 14);

  return (
    <WideMarginalStage
      chapter="00 · THE $7,183 TRADE-IN SHOCK"
      headline="2026 Surge: Nearly 1 in 3 Financed Car Trade-Ins Are Underwater"
      yearPill="EDMUNDS 2026"
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <PrimaryDocumentExcerpt
          agency="EDMUNDS AUTOMOTIVE INSIGHTS · U.S. DEALERSHIP TRANSACTION DATA"
          formBadge="Q1–Q3 2026"
          entity="New-Vehicle Trade-In Negative Equity Report"
          filingDate="2026 NATIONAL DATA"
          sectionTitle="Financed Trade-Ins With Negative Equity"
          width={1240}
          progress={docIn}
          rows={[
            {
              label: "Share of Financed Trade-Ins Underwater (Q1 2026 Peak)",
              value: "30.9% (NEARLY 1 IN 3)",
              highlight: true,
              highlightTone: "danger",
              highlightProgress: sweep31,
            },
            {
              label: "Average Amount Owed Above Vehicle Value",
              value: "-$7,183 RECORD",
              note: "Up ~$1,800 above pre-pandemic trade-in shortfalls",
              highlight: true,
              highlightTone: "yellow",
              highlightProgress: sweepHigh,
            },
            {
              label: "Average Age of Underwater Trade-In Vehicle",
              value: "4.3 YEARS",
            },
          ]}
          footnote="SOURCE: EDMUNDS Q1–Q3 2026 NEGATIVE EQUITY REPORTS · FINANCED NEW-VEHICLE TRADE-INS"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: Neg1ScissorsCurves — Open-Canvas FT Dual-Line Divergence Chart
// ============================================================================
export const Neg1ScissorsCurves: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fValue = trig(wordTimings, "value", fps, 8.2, 0.25);
  const fLoan = trig(wordTimings, "balance", fps, 19.5, 0.25);
  const fEightyFour = trig(wordTimings, "eighty-four", fps, 30.5, 0.25);
  const fZone = trig(wordTimings, "gaping", fps, 40.5, 0.5);

  const valIn = appear(frame, Math.min(20, fValue), 16);
  const loanIn = appear(frame, fLoan, 16);
  const zoneIn = appear(frame, Math.min(fEightyFour + 24, fZone), 16);

  // Coordinates: X from 150 (Yr 0) to 1530 (Yr 7), Y from 460 ($0) to 60 ($40k)
  // $40k = y 60, $30k = y 160, $20k = y 260, $10k = y 360, $0 = y 460
  const xPts = [150, 347, 544, 741, 938, 1135, 1332, 1530];
  const carY = [60, 148, 205, 255, 296, 330, 358, 382]; // $40k -> $31.2k -> $25.5k -> $20.5k -> $16.4k -> $13k -> $10.2k -> $7.8k
  const loanY = [60, 96, 138, 185, 238, 296, 368, 460]; // 84m @ ~8% APR: $40k -> $36.4k -> $32.2k -> $27.5k -> $22.2k -> $16.4k (cross Yr 5!) -> $9.2k -> $0

  const carPath = xPts.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${carY[i]}`).join(" ");
  const loanPath = xPts.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${loanY[i]}`).join(" ");
  const underwaterPoly = [
    ...xPts.slice(0, 6).map((x, i) => `${x},${loanY[i]}`),
    ...xPts
      .slice(0, 6)
      .reverse()
      .map((x, idx) => `${x},${carY[5 - idx]}`),
  ].join(" ");

  return (
    <WideMarginalStage
      chapter="01 · TWO CURVES CROSSING"
      headline="Steep Year-1 Depreciation vs. Flat 84-Month Loan Amortization"
      yearPill="$40,000 AUTO LOAN"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="535" viewBox="0 0 1680 535" style={{ overflow: "visible" }}>
          {/* Horizontal gridlines */}
          {[
            { y: 60, label: "$40K" },
            { y: 160, label: "$30K" },
            { y: 260, label: "$20K" },
            { y: 360, label: "$10K" },
            { y: 460, label: "$0" },
          ].map((g) => (
            <g key={g.label}>
              <line x1="150" y1={g.y} x2="1560" y2={g.y} stroke={ g.y === 460 ? C.ink : C.border } strokeWidth={ g.y === 460 ? 3.5 : 1.5 } strokeDasharray={ g.y === 460 ? undefined : "6 6" } />
              <text x="128" y={g.y + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
                {g.label}
              </text>
            </g>
          ))}

          {/* X-axis Year Labels */}
          {xPts.map((x, yr) => (
            <text key={yr} x={x} y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
              {yr === 0 ? "BUY" : `YR ${yr}`}
            </text>
          ))}

          {/* Shaded Red Underwater Zone (Years 0 to 5) */}
          {zoneIn > 0.01 && (
            <g opacity={zoneIn}>
              <polygon points={underwaterPoly} fill="rgba(185, 28, 28, 0.20)" />
              {/* Year 3 Caliper */}
              <line x1={xPts[3]} y1={loanY[3]} x2={xPts[3]} y2={carY[3]} stroke={C.oxblood} strokeWidth="4" strokeDasharray="6 4" />
              <rect x={xPts[3] - 145} y="102" width="290" height="54" rx="12" fill={C.oxblood} />
              <text x={xPts[3]} y="136" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
                UNDERWATER FOR 5 YEARS
              </text>
            </g>
          )}

          {/* Curve 1: Asset Market Value (Green) */}
          {valIn > 0.01 && (
            <g opacity={valIn}>
              <path d={carPath} fill="none" stroke={C.forest} strokeWidth="7" strokeLinecap="round" />
              {xPts.map((x, i) => (
                <circle key={`c-${i}`} cx={x} cy={carY[i]} r="7" fill={C.forest} />
              ))}
              <rect x="275" y="224" width="250" height="44" rx="10" fill={C.forest} />
              <text x="400" y="252" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
                CAR VALUE (-20% YR 1)
              </text>
            </g>
          )}

          {/* Curve 2: 84-Month Loan Balance (Oxblood/Ink) */}
          {loanIn > 0.01 && (
            <g opacity={loanIn}>
              <path d={loanPath} fill="none" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
              {xPts.map((x, i) => (
                <circle key={`l-${i}`} cx={x} cy={loanY[i]} r="7" fill={C.oxblood} />
              ))}
              <rect x="850" y="166" width="275" height="44" rx="10" fill={C.ink} />
              <text x="987" y="194" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FACC15">
                84-MO LOAN BALANCE
              </text>
            </g>
          )}
        </svg>

        <SourceCitationBar
          source="EDMUNDS DEPRECIATION CURVES & STANDARD 84-MONTH 7.9% APR AMORTIZATION SCHEDULE"
          takeaway="FRONT-LOADED INTEREST KEEPS DEBT ABOVE VALUE FOR 60 MONTHS"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: Neg284MonthIllusion — 2 Pure Visual Shots:
//   Shot A: Honda Cockpit Photo + Dealer 'Four-Square' Monthly Payment Box
//   Shot B: Open-Canvas FT Skyscraper Bars (90%+ on 72m+, 43% on 84m Loans)
// ============================================================================
export const Neg284MonthIllusion: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fMonthly = trig(wordTimings, "monthly", fps, 11.5, 0.25);
  const fEdmunds = trig(wordTimings, "Edmunds", fps, 18.2, 0.15);
  const fNinety = trig(wordTimings, "ninety", fps, 20.5, 0.25);
  const fFortyThree = trig(wordTimings, "forty-three", fps, 27.5, 0.25);
  const fWarranty = trig(wordTimings, "warranty", fps, 34.0, 0.25);

  if (frame < fEdmunds) {
    const boxIn = appear(frame, fMonthly, 11);

    return (
      <WideMarginalStage
        chapter="02 · THE 84-MONTH PAYMENT TRICK"
        headline="How Showrooms Hide a $48,000 Price Inside a 'Monthly Payment' Box"
        yearPill="DEALER 4-SQUARE"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/suv-car-dealership-parking-2.jpg`}
            caption="NEW CROSSOVER COCKPIT · $48,000 MSRP"
            credit="YONKERS HONDA · CC BY-SA 2.0"
            width={740}
            height={520}
            tiltDeg={-1.2}
            stampText="PAYMENT-FIRST PITCH"
            stampTone="brass"
            progress={appear(frame, 0, 12)}
            durationFrames={fEdmunds}
          />

          {/* Dealer Four-Square Finance Worksheet */}
          <svg width="880" height="520" viewBox="0 0 880 520" style={{ flex: 1, overflow: "visible" }}>
            <rect x="16" y="16" width="848" height="488" rx="22" fill="#FFFDF8" stroke={C.ink} strokeWidth="3.5" />
            <line x1="440" y1="16" x2="440" y2="504" stroke={C.ink} strokeWidth="3" />
            <line x1="16" y1="260" x2="864" y2="260" stroke={C.ink} strokeWidth="3" />

            {/* Quadrant 1: Vehicle Price (Ignored/Faded) */}
            <text x="48" y="64" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.muted}>
              1 · VEHICLE PRICE
            </text>
            <text x="48" y="156" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={C.muted} textDecoration="line-through">
              $48,000
            </text>
            <text x="48" y="204" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.muted}>
              + DEALER ADD-ONS
            </text>

            {/* Quadrant 2: Trade-In */}
            <text x="472" y="64" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.muted}>
              2 · TRADE-IN ALLOWANCE
            </text>
            <text x="472" y="156" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
              Blended Into Deal
            </text>

            {/* Quadrant 3: Down Payment */}
            <text x="48" y="308" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.muted}>
              3 · CASH DOWN
            </text>
            <text x="48" y="402" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill={C.oxblood}>
              $0 DOWN
            </text>

            {/* Quadrant 4: Monthly Payment (Revealed cleanly on spoken cue) */}
            {boxIn < 0.99 && (
              <text x="472" y="308" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.muted} opacity={1 - boxIn}>
                4 · MONTHLY PAYMENT BOX
              </text>
            )}
            {boxIn > 0.01 && (
              <g opacity={boxIn}>
                <rect x="454" y="274" width="396" height="216" rx="18" fill="#FEF2F2" stroke={C.oxblood} strokeWidth="4.5" />
                <text x="482" y="320" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                  4 · ONLY BOX THEY DISCUSS
                </text>
                <text x="482" y="392" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.ink}>
                  “$699 / Month?”
                </text>
                <rect x="482" y="418" width="340" height="46" rx="10" fill={C.oxblood} />
                <text x="652" y="448" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FFFDF9">
                  STRETCHED TO 72–84 MONTHS!
                </text>
              </g>
            )}
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  const p90 = appear(frame, Math.min(fEdmunds + 6, fNinety), 13);
  const p43 = appear(frame, fFortyThree, 13);
  const pWar = appear(frame, fWarranty, 13);

  return (
    <WideMarginalStage
      chapter="02 · THE 84-MONTH PAYMENT TRICK"
      headline="Over 90% of Underwater Auto Loans Run 6 to 7 Years"
      yearPill="EDMUNDS 2026"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="535" viewBox="0 0 1680 535" style={{ overflow: "visible" }}>
          <line x1="120" y1="455" x2="1560" y2="455" stroke={C.ink} strokeWidth="4" />

          {/* Bar 1: >90% on 72+ Month Loans */}
          {p90 > 0.01 && (
            <g opacity={p90}>
              <rect x="190" y={455 - 360 * p90} width="340" height={360 * p90} rx="20" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
              <text x="360" y={432 - 360 * p90} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.ink}>
                &gt;90%
              </text>
              <text x="360" y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
                72+ MONTH LOANS (6+ YRS)
              </text>
            </g>
          )}

          {/* Bar 2: 43% on 84-Month Loans */}
          {p43 > 0.01 && (
            <g opacity={p43}>
              <rect x="670" y={455 - 220 * p43} width="340" height={220 * p43} rx="20" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
              <text x="840" y={432 - 220 * p43} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.oxblood}>
                43%
              </text>
              <text x="840" y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
                84-MONTH LOANS (7 YRS!)
              </text>
            </g>
          )}

          {/* Bar 3: 3-Year Bumper-to-Bumper Warranty Comparison */}
          {pWar > 0.01 && (
            <g opacity={pWar}>
              <rect x="1150" y={455 - 125 * pWar} width="340" height={125 * pWar} rx="20" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
              <text x="1320" y={432 - 125 * pWar} textAnchor="middle" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill={C.forest}>
                36 MO
              </text>
              <text x="1320" y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
                TYPICAL BASIC WARRANTY
              </text>
            </g>
          )}
        </svg>

        <SourceCitationBar
          source="EDMUNDS Q1 2026 UNDERWATER TRADE-IN ANALYSIS · 7.9% AVERAGE APR"
          takeaway="4 YEARS OF PAYMENTS LEFT AFTER THE 3-YEAR WARRANTY EXPIRES"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: Neg3RolloverSnowball — DarkMarginalStage Twist: 119.3% LTV & 2x Repo
// ============================================================================
export const Neg3RolloverSnowball: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRoll = trig(wordTimings, "roll", fps, 8.5, 0.25);
  const fLtv = trig(wordTimings, "hundred", fps, 19.5, 0.3);
  const fFinanced = trig(wordTimings, "fifty-seven", fps, 27.5, 0.25);
  const fMonthly = trig(wordTimings, "nine", fps, 31.8, 0.25);
  const fDouble = trig(wordTimings, "double", fps, 38.5, 0.25);

  const rollIn = appear(frame, Math.min(18, fRoll), 12);
  const ltvIn = appear(frame, fLtv, 12);
  const finIn = appear(frame, fFinanced, 11);
  const monIn = appear(frame, fMonthly, 11);
  const dblIn = appear(frame, fDouble, 11);

  return (
    <DarkMarginalStage
      chapter="03 · THE 119% LTV ROLLOVER TRAP"
      headline="Rolling Dead-Car Debt Into Your Next Loan Doubles Repossessions"
      yearPill="CFPB & EDMUNDS"
      variant="ink"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 40, alignItems: "stretch", flex: 1, marginBottom: 18 }}>
          {/* Left: Day-One 119.3% LTV Stack Schematic */}
          <svg width="780" height="510" viewBox="0 0 780 510" style={{ overflow: "visible", opacity: rollIn }}>
            <rect x="16" y="14" width="748" height="482" rx="24" fill="#1A1F1D" stroke="rgba(247,243,234,0.22)" strokeWidth="3" />
            <text x="52" y="62" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
              CFPB AUTO FINANCE PILOT · DAY-ONE LOAN-TO-VALUE
            </text>

            {/* 100% Car Value Line */}
            <line x1="60" y1="215" x2="720" y2="215" stroke="#34D399" strokeWidth="3.5" strokeDasharray="10 6" />
            <text x="716" y="198" textAnchor="end" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#34D399">
              100% NEW CAR VALUE
            </text>

            {/* Base New Car Block */}
            <rect x="110" y="215" width="320" height="235" rx="14" fill="#0F3D2E" stroke="#34D399" strokeWidth="3" />
            <text x="270" y="328" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#FFFDF9">
              New Vehicle
            </text>
            <text x="270" y="368" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill="#34D399">
              100.0% VALUE
            </text>

            {/* Stacked Old Car Debt Block (+19.3% Over-Loan!) */}
            {ltvIn > 0.01 && (
              <g opacity={ltvIn}>
                <rect x="110" y="96" width="320" height="115" rx="14" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="3.5" />
                <text x="270" y="148" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  OLD DEAD CAR DEBT
                </text>
                <text x="270" y="186" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill="#FFFDF9">
                  119.3% LTV
                </text>
              </g>
            )}
          </svg>

          {/* Right: 3 Stark Impact Numbers (Zero Ghosting — Appear on Spoken Cue) */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
            {finIn > 0.01 && (
              <div
                style={{
                  backgroundColor: "#1A1F1D",
                  border: "3px solid #F59E0B",
                  borderRadius: 20,
                  padding: "22px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: finIn,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: "#FACC15" }}>
                    AVERAGE ROLLOVER LOAN FINANCED (Q3 2026)
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: "#F7F3EA", marginTop: 4 }}>
                    New Car + Old Underwater Balance
                  </div>
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: "#FACC15" }}>
                  $57,235
                </div>
              </div>
            )}

            {monIn > 0.01 && (
              <div
                style={{
                  backgroundColor: "#1A1F1D",
                  border: "3px solid #F59E0B",
                  borderRadius: 20,
                  padding: "22px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: monIn,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: "#FACC15" }}>
                    RECORD MONTHLY PAYMENT (+$16,270 INTEREST)
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 30, fontWeight: 900, color: "#F7F3EA", marginTop: 4 }}>
                    +$167/mo Above Industry Average
                  </div>
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: "#FFFDF9" }}>
                  $944/mo
                </div>
              </div>
            )}

            {dblIn > 0.01 && (
              <div
                style={{
                  backgroundColor: "#7F1D1D",
                  border: "3.5px solid #FCA5A5",
                  borderRadius: 20,
                  padding: "24px 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: dblIn,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: "#FACC15" }}>
                    CFPB 2-YEAR REPOSSESSION AUDIT
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 900, color: "#FFFDF9", marginTop: 4 }}>
                    Assigned to Repo Truck Within 24 Months
                  </div>
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 900, color: "#FACC15" }}>
                  &gt;2.0×
                </div>
              </div>
            )}
          </div>
        </div>

        <SourceCitationBar
          dark
          source="CFPB NEGATIVE EQUITY IN AUTO LENDING REPORT · EDMUNDS Q2–Q3 2026"
          takeaway="PAYING 7.9% INTEREST ON A CAR YOU NO LONGER EVEN OWN"
          takeawayTone="danger"
        />
      </div>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 4: Neg4Housing2009 — 2 Pure Visual Shots:
//   Shot A: Row of 3 California Century 21 'For Sale' Signs + 0% Down Wipeout
//   Shot B: Open-Canvas CoreLogic 2009 Underwater Share by State (Nevada 61%)
// ============================================================================
export const Neg4Housing2009: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThirty = trig(wordTimings, "thirty", fps, 14.5, 0.25);
  const fCoreLogic = trig(wordTimings, "CoreLogic", fps, 18.2, 0.15);
  const fEleven = trig(wordTimings, "eleven", fps, 20.5, 0.25);
  const fNevada = trig(wordTimings, "Nevada", fps, 29.0, 0.25);

  if (frame < fCoreLogic) {
    const dropIn = appear(frame, fThirty, 12);

    return (
      <WideMarginalStage
        chapter="04 · 11 MILLION HOMES UNDERWATER"
        headline="When Negative Equity Hit Housing: 2006–2009 Subprime Crash"
        yearPill="2009 HOUSING CRASH"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/house-for-sale-sign-lawn-3.jpg`}
            caption="CALIFORNIA SUBURBS · 3 FOR-SALE SIGNS"
            credit="TOM CASWELL · CC BY 2.0"
            width={780}
            height={525}
            tiltDeg={-1.2}
            stampText="2008 SUBPRIME BUST"
            stampTone="danger"
            progress={appear(frame, 0, 12)}
            durationFrames={fCoreLogic}
          />

          <svg width="840" height="520" viewBox="0 0 840 520" style={{ flex: 1, overflow: "visible" }}>
            <rect x="16" y="24" width="808" height="205" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
            <text x="52" y="74" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
              2006 BUBBLE ORIGINATION
            </text>
            <text x="52" y="136" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
              0% Down Subprime Loans
            </text>
            <text x="52" y="186" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.brass}>
              100% LOAN-TO-VALUE AT CLOSING
            </text>

            {dropIn > 0.01 && (
              <g opacity={dropIn}>
                <rect x="16" y="264" width="808" height="225" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="52" y="316" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                  2006–2009 S&P CASE-SHILLER COLLAPSE
                </text>
                <text x="52" y="384" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill="#FFFDF9">
                  -30% HOME PRICES
                </text>
                <text x="52" y="444" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#FFFDF9">
                  Zero Equity Cushion → Instant Underwater Trap
                </text>
              </g>
            )}
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  const usIn = appear(frame, Math.min(fCoreLogic + 6, fEleven), 13);
  const nvIn = appear(frame, fNevada, 13);

  const states = [
    { name: "NEVADA", pct: 61, note: "61% OF ALL MORTGAGED HOMES!", w: 960, color: C.oxblood, p: nvIn },
    { name: "ARIZONA", pct: 51, note: "51% UNDERWATER", w: 802, color: C.oxblood, p: nvIn },
    { name: "FLORIDA", pct: 48, note: "48% UNDERWATER", w: 755, color: C.brass, p: nvIn },
    { name: "U.S. TOTAL", pct: 26, note: "~11 MILLION HOMES (1 IN 4)", w: 410, color: C.forest, p: usIn },
  ];

  return (
    <WideMarginalStage
      chapter="04 · 11 MILLION HOMES UNDERWATER"
      headline="Peak 2009: 26% of U.S. Mortgages — And 61% in Nevada — Underwater"
      yearPill="CORELOGIC DATA"
    >
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="530" viewBox="0 0 1680 530" style={{ overflow: "visible" }}>
          {states.map((st, idx) => {
            const y = 38 + idx * 122;
            if (st.p <= 0.01) return null;
            return (
              <g key={st.name} opacity={st.p}>
                <text x="230" y={y + 52} textAnchor="end" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.ink}>
                  {st.name}
                </text>
                <rect x="260" y={y + 6} width={st.w * st.p} height="72" rx="14" fill={st.color} stroke={C.ink} strokeWidth="3" />
                <text
                  x={284 + st.w * st.p}
                  y={y + 53}
                  fontFamily={FONT_MONO}
                  fontSize="32"
                  fontWeight="900"
                  fill={st.color === C.forest ? C.forest : C.oxblood}
                >
                  {st.note}
                </text>
              </g>
            );
          })}
        </svg>

        <SourceCitationBar
          source="CORELOGIC & BROOKINGS INSTITUTION · SHARE OF MORTGAGED PROPERTIES IN NEGATIVE EQUITY"
          takeaway="MORE THAN 1 IN 4 AMERICAN MORTGAGE BORROWERS TRAPPED UNDERWATER"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};
