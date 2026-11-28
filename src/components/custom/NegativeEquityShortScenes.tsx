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

const MEDIA_DIR = "projects/economics/negative-equity-trap-short/media";

// ============================================================================
// BEAT 1: ShortNeg1Hook — Ford Showroom Photo + Edmunds 2026 Filing Excerpt
// ============================================================================
export const ShortNeg1Hook: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 256,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fShock = trig(wordTimings, "shock", fps, 4.8, 0.25);
  const fSeven = trig(wordTimings, "seven", fps, 6.5, 0.25);

  const filingIn = appear(frame, Math.min(24, fShock), 10);
  const gapSweep = appear(frame, fSeven, 12);

  return (
    <ShortMarginalStage
      badge="EDMUNDS 2026 DATA"
      headline="Nearly 1 in 3 Car Trade-Ins Are Underwater"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/ford-dealership-cars-2.jpg`}
          caption="U.S. AUTO SHOWROOM · TRADE-IN DESK"
          credit="MICHEL CURI · CC BY 2.0"
          height={445}
          tiltDeg={-1.1}
          stampText={gapSweep > 0.1 ? "-$7,183 SHORTFALL" : "30.9% UNDERWATER"}
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />

        {filingIn > 0.01 && (
          <ShortFilingExcerpt
            agency="EDMUNDS · 2026 U.S. DEALERSHIP REPORT"
            entity="Financed New-Car Trade-Ins"
            formBadge="Q1–Q3 2026"
            progress={filingIn}
            rows={[
              {
                label: "Share Underwater",
                value: "30.9% (1 IN 3)",
                highlight: true,
                highlightTone: "yellow",
                highlightProgress: filingIn,
              },
              {
                label: "Avg Owed Above Value",
                value: "-$7,183 RECORD",
                highlight: true,
                highlightTone: "danger",
                highlightProgress: gapSweep,
              },
            ]}
          />
        )}
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortNeg2Curves — Open-Canvas Vertical Scissors Divergence Graph
// ============================================================================
export const ShortNeg2Curves: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEightyFour = trig(wordTimings, "eighty-four", fps, 3.2, 0.25);
  const fBalance = trig(wordTimings, "balance", fps, 6.3, 0.25);
  const fTwenty = trig(wordTimings, "twenty", fps, 8.4, 0.25);

  const pTerm = appear(frame, Math.min(16, fEightyFour), 11);
  const pLoan = appear(frame, fBalance, 12);
  const pDrop = appear(frame, fTwenty, 12);

  return (
    <ShortMarginalStage
      badge="THE 84-MONTH ILLUSION"
      headline="Flat 7-Year Loan vs. -20% Year-1 Plunge"
      subline="$40,000 Financed Vehicle Trajectory"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1010" viewBox="0 0 942 1010" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Grid */}
        {[
          { y: 120, lbl: "$40K" },
          { y: 310, lbl: "$30K" },
          { y: 500, lbl: "$20K" },
          { y: 690, lbl: "$10K" },
          { y: 820, lbl: "$0" },
        ].map((g) => (
          <g key={g.lbl}>
            <line x1="115" y1={g.y} x2="900" y2={g.y} stroke={g.y === 820 ? C.ink : C.border} strokeWidth={g.y === 820 ? 4.5 : 2} strokeDasharray={g.y === 820 ? undefined : "6 6"} />
            <text x="98" y={g.y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.muted}>
              {g.lbl}
            </text>
          </g>
        ))}

        {/* X Labels */}
        {[
          { x: 135, t: "BUY" },
          { x: 285, t: "YR 1" },
          { x: 435, t: "YR 3" },
          { x: 660, t: "YR 5" },
          { x: 880, t: "YR 7" },
        ].map((pt) => (
          <text key={pt.t} x={pt.x} y="872" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.ink}>
            {pt.t}
          </text>
        ))}

        {/* Red Underwater Gap Polygon */}
        {pDrop > 0.02 && (
          <polygon
            points="135,120 285,188 435,345 660,555 435,490 285,295"
            fill="rgba(185, 28, 28, 0.24)"
            opacity={pDrop}
          />
        )}

        {/* Top 84-Month Loan Curve */}
        {pTerm > 0.01 && (
          <g opacity={Math.max(pTerm, pLoan)}>
            <path d="M 135 120 L 285 188 L 435 345 L 660 555 L 880 820" fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" />
            <rect x="330" y="155" width="380" height="58" rx="14" fill={C.ink} />
            <text x="520" y="193" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FACC15">
              72–84 MO LOAN BALANCE
            </text>
          </g>
        )}

        {/* Steep Car Value Drop Curve */}
        {pDrop > 0.01 && (
          <g opacity={pDrop}>
            <path d="M 135 120 L 285 295 L 435 490 L 660 555 L 880 680" fill="none" stroke={C.forest} strokeWidth="9" strokeLinecap="round" />
            <rect x="150" y="525" width="370" height="60" rx="14" fill={C.forest} />
            <text x="335" y="563" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
              CAR VALUE (-20% YR 1)
            </text>
          </g>
        )}

        {/* Bottom Takeaway Pill */}
        {pDrop > 0.05 && (
          <g opacity={pDrop}>
            <rect x="90" y="915" width="762" height="80" rx="20" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
            <text x="471" y="965" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
              UNDERWATER FOR THE FIRST 5 YEARS
            </text>
          </g>
        )}
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortNeg3Twist — DARK STAGE: 119% LTV Rollover & 2x Repossession
// ============================================================================
export const ShortNeg3Twist: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRoll = trig(wordTimings, "roll", fps, 3.2, 0.25);
  const fNineteen = trig(wordTimings, "nineteen", fps, 8.8, 0.3);
  const fDouble = trig(wordTimings, "doubling", fps, 12.1, 0.25);

  const pRoll = appear(frame, Math.min(14, fRoll), 11);
  const pLtv = appear(frame, fNineteen, 12);
  const pRepo = appear(frame, fDouble, 11);

  return (
    <ShortMarginalStage
      dark
      badge="CFPB AUTO AUDIT"
      headline="119% Day-One LTV Doubles Repo Risk"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Stacked LTV Bar Tower */}
        <svg width="942" height="630" viewBox="0 0 942 630" style={{ width: "100%", overflow: "visible", opacity: pRoll }}>
          <rect x="20" y="16" width="902" height="594" rx="26" fill="#1B201E" stroke="rgba(247,243,234,0.25)" strokeWidth="3.5" />
          <text x="64" y="72" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FACC15">
            ROLLOVER LOAN STACK AT CLOSING
          </text>

          {/* 100% Value Dashed Line */}
          <line x1="70" y1="268" x2="872" y2="268" stroke="#4ADE80" strokeWidth="4" strokeDasharray="12 8" />
          <text x="864" y="246" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#4ADE80">
            100% NEW CAR VALUE
          </text>

          {/* New Car Value Block */}
          <rect x="130" y="268" width="430" height="295" rx="18" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="3.5" />
          <text x="345" y="405" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
            New Vehicle
          </text>
          <text x="345" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#4ADE80">
            100% COLLATERAL
          </text>

          {/* Rolled-Over Dead Car Debt */}
          {pLtv > 0.01 && (
            <g opacity={pLtv}>
              <rect x="130" y="106" width="430" height="156" rx="18" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="4" />
              <text x="345" y="166" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FACC15">
                + OLD DEAD CAR DEBT
              </text>
              <text x="345" y="228" textAnchor="middle" fontFamily={FONT_MONO} fontSize="52" fontWeight="900" fill="#FFFDF9">
                119.3% LTV
              </text>
            </g>
          )}
        </svg>

        {/* CFPB 2x Repossession Stamp Banner */}
        {pRepo > 0.01 && (
          <div
            style={{
              backgroundColor: "#7F1D1D",
              border: "4px solid #FCA5A5",
              borderRadius: 24,
              padding: "28px 34px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: pRepo,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: "#FACC15" }}>
                CFPB 24-MONTH AUDIT
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 900, color: "#FFFDF9", marginTop: 4 }}>
                Repossession Rate
              </div>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: "#FACC15" }}>
              &gt;2.0×
            </div>
          </div>
        )}
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 4: ShortNeg4Loop — $57,235 / $944/mo Receipt + Seamless Loop Ending
// ============================================================================
export const ShortNeg4Loop: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 274,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFiftySeven = trig(wordTimings, "fifty-seven", fps, 2.3, 0.25);
  const fNine = trig(wordTimings, "nine", fps, 4.3, 0.25);
  const fDrive = trig(wordTimings, "interest", fps, 7.1, 0.25);

  const p57 = appear(frame, Math.min(12, fFiftySeven), 10);
  const p944 = appear(frame, fNine, 10);
  const pGhost = appear(frame, fDrive, 10);

  return (
    <ShortMarginalStage
      badge="THE ROLLOVER TREADMILL"
      headline="$944/Mo — For a Car Already Gone"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", gap: 20 }}>
          {p57 > 0.01 && (
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFFDF9",
                border: `4px solid ${C.ink}`,
                borderRadius: 22,
                padding: "24px 20px",
                textAlign: "center",
                opacity: p57,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted }}>
                AVG FINANCED
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 50, fontWeight: 900, color: C.ink, margin: "8px 0" }}>
                $57,235
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: C.oxblood }}>
                NEW + OLD LOAN
              </div>
            </div>
          )}

          {p944 > 0.01 && (
            <div
              style={{
                flex: 1,
                backgroundColor: C.oxblood,
                border: `4px solid ${C.ink}`,
                borderRadius: 22,
                padding: "24px 20px",
                textAlign: "center",
                color: "#FFFDF9",
                opacity: p944,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: "#FACC15" }}>
                MONTHLY NOTE
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 50, fontWeight: 900, color: "#FFFDF9", margin: "8px 0" }}>
                $944/mo
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: "#FACC15" }}>
                7.9% INTEREST
              </div>
            </div>
          )}
        </div>

        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/house-for-sale-sign-lawn-3.jpg`}
          caption="SAME LEVERAGE TRAP · CARS & HOMES"
          credit="TOM CASWELL · CC BY 2.0"
          height={445}
          tiltDeg={-1.0}
          stampText={pGhost > 0.1 ? "PAYING FOR GHOST CAR" : "DEBT SNOWBALL"}
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />
      </div>
    </ShortMarginalStage>
  );
};
