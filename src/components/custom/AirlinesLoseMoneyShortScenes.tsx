import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  ShortArchivalPhoto,
  ShortFilingExcerpt,
  ShortMarginalStage,
  appear,
  clamp01,
  trig,
} from "./MarginalShortPrimitives";

const MEDIA_DIR = "projects/economics/airlines-lose-money/media";

// ============================================================================
// BEAT 1: ShortAir1Hook — Real Delta Takeoff Photo + FY2025 SEC 10-K ($8.2B Amex)
// ============================================================================
export const ShortAir1Hook: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 260,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDelta = trig(wordTimings, "Delta", fps, 4.2, 0.25);
  const fBillion = trig(wordTimings, "billion", fps, 5.8, 0.28);

  const filingIn = appear(frame, fDelta, 11);
  const markerSweep = appear(frame, fBillion, 16);

  return (
    <ShortMarginalStage
      badge="SEC 10-K PARADOX"
      headline="Flying Passengers Loses Money"
      wordTimings={wordTimings}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/delta-air-lines-boeing-takeoff-2.jpg`}
          caption="DELTA BOEING 777 · SOLD OUT"
          credit="AERO ICARUS · CC BY-SA"
          height={450}
          tiltDeg={-1.1}
          stampText="LOSS LEADER?"
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />

        {filingIn > 0.01 && (
          <ShortFilingExcerpt
            agency="U.S. SEC EDGAR · ANNUAL REPORT"
            entity="Delta Air Lines, Inc."
            formBadge="FY2025 10-K"
            progress={filingIn}
            rows={[
              {
                label: "Core Passenger Flying",
                value: "Break-Even / Red",
                highlight: true,
                highlightTone: "danger",
                highlightProgress: filingIn,
              },
              {
                label: "Paid by American Express",
                value: "$8.2 BILLION",
                highlight: true,
                highlightTone: "yellow",
                highlightProgress: markerSweep,
              },
            ]}
          />
        )}
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortAir2Seat — Pure Visual Vertical Waterfall Staircase ($400 -> -$6)
// ============================================================================
export const ShortAir2Seat: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTicket = trig(wordTimings, "four-hundred-dollar", fps, 0.5, 0.2);
  const fFuel = trig(wordTimings, "ninety-eight", fps, 2.4, 0.25);
  const fCrew = trig(wordTimings, "one-sixteen", fps, 4.5, 0.25);
  const fLease = trig(wordTimings, "seventy-eight", fps, 6.8, 0.25);
  const fGates = trig(wordTimings, "ninety-six", fps, 8.5, 0.25);
  const fDelay = trig(wordTimings, "delay", fps, 12.0, 0.25);

  const cols = [
    { label: "Fare", val: "$400", top: 400, bot: 0, color: C.forest, p: appear(frame, fTicket, 9) },
    { label: "Fuel", val: "-$98", top: 400, bot: 302, color: C.brass, p: appear(frame, fFuel, 10) },
    { label: "Crew", val: "-$116", top: 302, bot: 186, color: C.brass, p: appear(frame, fCrew, 10) },
    { label: "Leases", val: "-$78", top: 186, bot: 108, color: C.brass, p: appear(frame, fLease, 10) },
    { label: "Gates", val: "-$96", top: 108, bot: 12, color: C.oxblood, p: appear(frame, fGates, 10) },
  ];

  const redP = appear(frame, fDelay, 12);
  const zeroY = 760;
  const pxPerDollar = 1.52; // 400 * 1.52 = 608px

  return (
    <ShortMarginalStage
      badge="UNIT ECONOMICS"
      headline="Where Your $400 Ticket Goes"
      subline="Domestic Round-Trip Seat P&L"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1040" viewBox="0 0 942 1040" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* $0 Break-even horizon */}
        <line x1="20" y1={zeroY} x2="922" y2={zeroY} stroke={C.ink} strokeWidth="5" />
        <text x="26" y={zeroY + 40} fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
          $0 BREAK-EVEN LINE
        </text>

        {cols.map((c, idx) => {
          if (c.p <= 0.01) return null;
          const x = 32 + idx * 150;
          const fullH = Math.max(20, (c.top - c.bot) * pxPerDollar);
          const h = fullH * c.p;
          const y = zeroY - c.top * pxPerDollar + (fullH - h);
          return (
            <g key={c.label} opacity={c.p}>
              {idx > 0 && (
                <line
                  x1={x - 32}
                  y1={zeroY - c.top * pxPerDollar}
                  x2={x}
                  y2={zeroY - c.top * pxPerDollar}
                  stroke={C.muted}
                  strokeWidth="3"
                  strokeDasharray="6 5"
                />
              )}
              <rect x={x} y={y} width="118" height={h} rx="14" fill={c.color} stroke={C.ink} strokeWidth="3.5" />
              <text x={x + 59} y={y - 18} textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill={c.color}>
                {c.val}
              </text>
              <text x={x + 59} y={zeroY + 86} textAnchor="middle" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill={C.ink}>
                {c.label}
              </text>
            </g>
          );
        })}

        {/* Final 6th column plunging BELOW $0 break-even on weather delay! */}
        {redP > 0.01 && (
          <g opacity={redP}>
            <rect
              x={32 + 5 * 150}
              y={zeroY}
              width="126"
              height={132 * redP}
              rx="14"
              fill={C.oxblood}
              stroke={C.ink}
              strokeWidth="4"
            />
            <text
              x={32 + 5 * 150 + 63}
              y={zeroY - 18}
              textAnchor="middle"
              fontFamily={FONT_BODY}
              fontSize="24"
              fontWeight="900"
              fill={C.oxblood}
            >
              1 Delay
            </text>
            <rect
              x={540}
              y={zeroY + 148}
              width="374"
              height="88"
              rx="18"
              fill={C.oxblood}
              stroke={C.ink}
              strokeWidth="4"
            />
            <text x="727" y={zeroY + 205} textAnchor="middle" fontFamily={FONT_MONO} fontSize="38" fontWeight="900" fill="#FACC15">
              −$6 SEAT LOSS
            </text>
          </g>
        )}
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortAir3Twist — DARK STAGE: Mojave Grounding + $24B vs $10B Appraisal
// ============================================================================
export const ShortAir3Twist: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 320,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fValued = trig(wordTimings, "twenty-four", fps, 6.2, 0.28);
  const fStock = trig(wordTimings, "ten-billion-dollar", fps, 9.2, 0.28);

  const bar24 = appear(frame, fValued, 14);
  const bar10 = appear(frame, fStock, 14);

  return (
    <ShortMarginalStage
      dark
      badge="2020 SEC COLLATERAL SHOCK"
      headline="Worth Double the Entire Airline"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/mojave-airliner-storage-1.jpg`}
          caption="MOJAVE DESERT · SPRING 2020"
          credit="WIKIMEDIA · CC BY-SA 3.0"
          height={390}
          tiltDeg={1.1}
          stampText="90% GROUNDED"
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />

        {/* Side-by-side 2020 appraisal bars on dark obsidian */}
        <div
          style={{
            backgroundColor: "#1B201E",
            border: "3px solid rgba(247,243,234,0.24)",
            borderRadius: 22,
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 900,
              color: "rgba(247,243,234,0.72)",
              letterSpacing: "0.08em",
            }}
          >
            AMERICAN AIRLINES · 2020 SEC FILING APPRAISAL
          </div>

          <div
            style={{
              height: 360,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              gap: 36,
              paddingTop: 20,
              borderBottom: "3px solid rgba(247,243,234,0.25)",
            }}
          >
            {/* $24B Loyalty Spreadsheet */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: bar24,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#FACC15",
                  marginBottom: 10,
                }}
              >
                $24B
              </div>
              <div
                style={{
                  width: "100%",
                  height: Math.max(8, 235 * bar24),
                  backgroundColor: "#FACC15",
                  borderRadius: "16px 16px 0 0",
                  border: "3px solid #FFFDF9",
                }}
              />
            </div>

            {/* $10B Entire Airline Stock */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: bar10,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#F87171",
                  marginBottom: 10,
                }}
              >
                $10B
              </div>
              <div
                style={{
                  width: "100%",
                  height: Math.max(8, 98 * bar10),
                  backgroundColor: "#DC2626",
                  borderRadius: "16px 16px 0 0",
                  border: "3px solid #FFFDF9",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-around", gap: 36, textAlign: "center" }}>
            <div style={{ flex: 1, fontSize: 24, fontWeight: 800, color: "#FACC15", opacity: bar24 }}>
              AAdvantage Miles Unit
            </div>
            <div style={{ flex: 1, fontSize: 24, fontWeight: 800, color: "#FCA5A5", opacity: bar10 }}>
              Entire Airline Market Cap
            </div>
          </div>
        </div>
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 4: ShortAir4Loop — Bare-Metal 737 Billboard + 52% Margin -> Hard-Cut Loop
// ============================================================================
export const ShortAir4Loop: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 260,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fMargin = trig(wordTimings, "fifty-percent", fps, 1.4, 0.2);
  const fBillboard = trig(wordTimings, "billboards", fps, 5.0, 0.25);

  const marginIn = appear(frame, fMargin, 11);
  const planeIn = appear(frame, fBillboard, 11);

  return (
    <ShortMarginalStage
      badge="BANKS WITH WINGS"
      headline="300-Foot Flying Billboards"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
        {marginIn > 0.01 && (
          <div style={{ display: "flex", gap: 20, opacity: marginIn }}>
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFFDF9",
                border: `3.5px solid ${C.oxblood}`,
                borderRadius: 20,
                padding: "22px 20px",
                textAlign: "center",
                boxShadow: "6px 6px 0 rgba(20,20,20,0.12)",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: C.oxblood }}>
                FLYING PLANES
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                ~0%
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.muted, marginTop: 4 }}>
                Operating margin
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: C.forest,
                color: "#FFFDF9",
                border: `3.5px solid ${C.ink}`,
                borderRadius: 20,
                padding: "22px 20px",
                textAlign: "center",
                boxShadow: "6px 6px 0 rgba(20,20,20,0.18)",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 900, color: "#FACC15" }}>
                SELLING MILES
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 900, color: "#FFFDF9", marginTop: 8 }}>
                52%+
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "rgba(255,253,249,0.85)", marginTop: 4 }}>
                Software-like profit
              </div>
            </div>
          </div>
        )}

        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/american-airlines-boeing-737-2.jpg`}
          caption="BOEING 737-800 · ALUMINUM BILLBOARD"
          credit="J. MEDAU · CC BY 2.0"
          height={480}
          tiltDeg={-1.3}
          stampText="AD FOR A CARD"
          stampTone="forest"
          progress={planeIn > 0.01 ? planeIn : appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />
      </div>
    </ShortMarginalStage>
  );
};
