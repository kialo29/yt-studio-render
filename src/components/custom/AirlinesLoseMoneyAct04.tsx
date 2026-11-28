import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArchivalPhotoCard,
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  PrimaryDocumentExcerpt,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/airlines-lose-money/media";

// ============================================================================
// ACT 0: Air0Hook — 3 Visual Shots:
//   Shot A: Delta 777 Polaroid + Physical Perforated Boarding Pass (Barcode)
//   Shot B: Vector Jetliner Profit Gauge Draining Red (-$6 / Seat)
//   Shot C: Centered Physical SEC Form 10-K ($8.2B Amex Marker Sweep)
// ============================================================================
export const Air0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSold = trig(wordTimings, "sold", fps, 8.6, 0.25);
  const fFour = trig(wordTimings, "four", fps, 13.0, 0.25);
  const fStrip = trig(wordTimings, "strip", fps, 21.1, 0.2);
  const fLose = trig(wordTimings, "lose", fps, 26.4, 0.25);
  const fTwentyFive = trig(wordTimings, "twenty-five", fps, 31.9, 0.2);
  const fBillion = trig(wordTimings, "billion", fps, 36.1, 0.28);
  const fAmex = trig(wordTimings, "American", fps, 43.8, 0.3);

  // SHOT A (0:00 -> 0:21): Taped Jet Photo + Physical Perforated Boarding Pass
  if (frame < fStrip) {
    const soldIn = appear(frame, fSold, 10);
    const fareIn = appear(frame, fFour, 11);

    return (
      <WideMarginalStage
        chapter="00 · SEAT 28B PARADOX"
        headline="180 Seats Sold Out — So Where Is the Profit?"
        yearPill="JFK → ORD"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 48, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/delta-air-lines-boeing-takeoff-2.jpg`}
            caption="DELTA BOEING 777 · FULL LOAD"
            credit="AERO ICARUS · CC BY-SA"
            width={800}
            height={530}
            tiltDeg={-1.5}
            stampText={soldIn > 0.1 ? "100% SOLD OUT" : undefined}
            stampTone="forest"
            progress={appear(frame, 0, 12)}
            durationFrames={fStrip}
          />

          {/* Authentic Physical Perforated Boarding Pass */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFDF8",
              border: `3.5px solid ${C.ink}`,
              borderRadius: 22,
              boxShadow: "12px 12px 0 rgba(20,20,20,0.13)",
              overflow: "hidden",
              transform: "rotate(1.1deg)",
            }}
          >
            <div style={{ backgroundColor: C.forest, color: "#FFFDF9", padding: "16px 32px", display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, letterSpacing: "0.09em" }}>
              <span>BOARDING PASS · MAIN CABIN</span>
              <span>ZONE 4</span>
            </div>

            <div style={{ padding: "30px 34px", display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: C.ink, lineHeight: 1 }}>JFK</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: C.muted, marginTop: 6 }}>NEW YORK</div>
                </div>

                <svg width="170" height="48" viewBox="0 0 170 48">
                  <line x1="8" y1="24" x2="146" y2="24" stroke={C.ink} strokeWidth="3.5" strokeDasharray="7 6" />
                  <path d="M 74 10 L 96 24 L 74 38 L 80 24 Z" fill={C.forest} />
                </svg>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: C.ink, lineHeight: 1 }}>ORD</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: C.muted, marginTop: 6 }}>CHICAGO</div>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 18, borderTop: `2.5px dashed ${C.border}` }}>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: C.muted }}>SEAT</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 36, fontWeight: 900, color: C.ink }}>28B</div>
                </div>
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: C.muted }}>LOAD</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 36, fontWeight: 900, color: C.forest }}>180/180</div>
                </div>
                <div style={{ textAlign: "right", opacity: fareIn }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: C.oxblood }}>FARE PAID</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 900, color: C.oxblood }}>$400</div>
                </div>
              </div>

              {/* Barcode strip */}
              <svg width="100%" height="44" viewBox="0 0 520 44">
                {Array.from({ length: 46 }).map((_, i) => (
                  <rect
                    key={i}
                    x={i * 11.2}
                    y="4"
                    width={i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 4.5}
                    height="36"
                    fill={C.ink}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B (0:21 -> 0:31.9): Open-Canvas Vector Aircraft Fuselage Draining into Red
  if (frame < fTwentyFive) {
    const inP = appear(frame, fStrip, 10);
    const loseP = appear(frame, fLose, 14);
    const gaugeX = interpolate(loseP, [0, 1], [1160, 420]);

    return (
      <WideMarginalStage
        chapter="00 · SEAT 28B PARADOX"
        headline="Strip Out the Side-Hustle — Flying Passengers Loses Money"
        yearPill="FLIGHT OPS P&L"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 22, opacity: inP }}>
          <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
            {/* Sleek aircraft fuselage silhouette */}
            <path
              d="M 180 250 L 310 110 L 385 110 L 350 230 L 1280 230 C 1410 230 1500 265 1520 295 C 1500 325 1410 345 1280 345 L 350 345 Z"
              fill="#FFFDF9"
              stroke={C.ink}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Wing */}
            <polygon
              points="690,295 880,295 620,465 535,465"
              fill={C.paperWarm}
              stroke={C.ink}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Cabin windows */}
            {Array.from({ length: 22 }).map((_, i) => (
              <rect
                key={i}
                x={415 + i * 38}
                y={266}
                width="18"
                height="26"
                rx="6"
                fill={loseP > 0.2 ? C.oxblood : C.forest}
              />
            ))}

            {/* Profit vs Loss Horizontal Meter below plane */}
            <line x1="240" y1="515" x2="1440" y2="515" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
            <line x1="840" y1="482" x2="840" y2="548" stroke={C.ink} strokeWidth="5" />
            <text x="840" y="574" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
              $0 BREAK-EVEN
            </text>
            <text x="1420" y="574" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
              +PROFIT
            </text>
            <text x="260" y="574" textAnchor="start" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>
              −OPERATING LOSS
            </text>

            {/* Sliding needle */}
            <g transform={`translate(${gaugeX.toFixed(1)}, 515)`}>
              <circle r="20" fill={loseP > 0.3 ? C.oxblood : C.forest} stroke="#FFFDF9" strokeWidth="5" />
              {loseP > 0.2 && (
                <g transform="translate(0, -64)" opacity={loseP}>
                  <rect x="-155" y="-36" width="310" height="56" rx="12" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
                  <text x="0" y="0" textAnchor="middle" fontFamily={FONT_MONO} fontSize="25" fontWeight="900" fill="#FFFDF9">
                    FLYING SEATS = RED
                  </text>
                </g>
              )}
            </g>
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT C (0:31.9 -> 0:45.5): Single Centered SEC Form 10-K Document Sheet
  const docIn = appear(frame, fTwentyFive, 11);
  const markerP = appear(frame, fBillion, 16);
  const amexIn = appear(frame, fAmex, 12);

  return (
    <WideMarginalStage
      chapter="00 · SEAT 28B PARADOX"
      headline="2025 SEC Filing: $8.2 Billion From One Credit Card Partner"
      yearPill="FY2025 FORM 10-K"
    >
      <div style={{ width: "100%", maxWidth: 1320, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <PrimaryDocumentExcerpt
          agency="U.S. SECURITIES & EXCHANGE COMMISSION · EDGAR ARCHIVE"
          formBadge="FORM 10-K"
          entity="Delta Air Lines, Inc. (NYSE: DAL)"
          filingDate="FULL YEAR 2025"
          sectionTitle="Loyalty & Co-Brand Card Cash Inflow"
          width={1260}
          progress={docIn}
          rows={[
            {
              label: "2025 Cash Paid to Delta",
              value: "$8.2 BILLION",
              highlight: true,
              highlightTone: "yellow",
              highlightProgress: markerP,
            },
            {
              label: "Single Wall Street Counterparty",
              value: amexIn > 0.05 ? "AMERICAN EXPRESS" : "1 CARD ISSUER",
              highlight: amexIn > 0.05,
              highlightTone: "forest",
              highlightProgress: amexIn,
            },
          ]}
          footnote="SOURCE: DELTA AIR LINES FY2025 FORM 10-K, ITEM 7"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: Air1SeatMath — Waterfall Staircase -> Photo + Vertical Zero-Line Plunge
// ============================================================================
export const Air1SeatMath: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFuel = trig(wordTimings, "ninety-eight", fps, 7.9, 0.25);
  const fCrew = trig(wordTimings, "sixteen", fps, 13.3, 0.25);
  const fLease = trig(wordTimings, "seventy-eight", fps, 28.9, 0.25);
  const fGates = trig(wordTimings, "ninety-six", fps, 35.3, 0.25);
  const fTwelve = trig(wordTimings, "twelve", fps, 37.9, 0.25);
  const fStorm = trig(wordTimings, "thunderstorm", fps, 40.7, 0.2);
  const fMinus = trig(wordTimings, "minus-six-dollar", fps, 52.2, 0.28);

  if (frame < fStorm) {
    const cols = [
      { label: "Ticket Fare", val: "$400", top: 400, bot: 0, color: C.forest, p: appear(frame, 2, 10) },
      { label: "Jet Fuel", val: "-$98", top: 400, bot: 302, color: C.brass, p: appear(frame, fFuel, 11) },
      { label: "Union Crew", val: "-$116", top: 302, bot: 186, color: C.brass, p: appear(frame, fCrew, 11) },
      { label: "Jet Leases", val: "-$78", top: 186, bot: 108, color: C.brass, p: appear(frame, fLease, 11) },
      { label: "Gates & Tax", val: "-$96", top: 108, bot: 12, color: C.oxblood, p: appear(frame, fGates, 11) },
      { label: "Left Over", val: "$12", top: 12, bot: 0, color: C.forest, p: appear(frame, fTwelve, 11) },
    ];
    const baseY = 555;
    const scaleY = 1.12;

    return (
      <WideMarginalStage
        chapter="01 · THE $400 SEAT LOSS"
        headline="Where a $400 Domestic Round-Trip Ticket Vanishes"
        yearPill="UNIT ECONOMICS"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", flexDirection: "column", gap: 14 }}>
          <svg width="1700" height="630" viewBox="0 0 1700 630" style={{ width: "100%", overflow: "visible" }}>
            <line x1="80" y1={baseY} x2="1620" y2={baseY} stroke={C.ink} strokeWidth="3.5" />
            <text x="80" y="42" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
              PER-SEAT REVENUE & REGULATED FLIGHT COSTS ($ USD)
            </text>

            {cols.map((c, idx) => {
              if (c.p <= 0.01) return null;
              const x = 110 + idx * 252;
              const fullH = Math.max(16, (c.top - c.bot) * scaleY);
              const h = fullH * c.p;
              const y = baseY - c.top * scaleY + (fullH - h);
              const prev = idx > 0 ? cols[idx - 1] : null;
              return (
                <g key={c.label} opacity={c.p}>
                  {prev && (
                    <line
                      x1={x - 68}
                      y1={baseY - c.top * scaleY}
                      x2={x}
                      y2={baseY - c.top * scaleY}
                      stroke={C.muted}
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />
                  )}
                  <rect x={x} y={y} width="184" height={h} rx="12" fill={c.color} stroke={C.ink} strokeWidth="3" />
                  <text x={x + 92} y={y - 16} textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill={c.color}>
                    {c.val}
                  </text>
                  <text x={x + 92} y={baseY + 42} textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.ink}>
                    {c.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <SourceCitationBar
            source="U.S. DOT FORM 41 SCHEDULE P-5.2 · AIRLINES FOR AMERICA"
            takeaway="97% GONE BEFORE A SINGLE DELAY"
            takeawayTone="brass"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Real Turbofan Photo + Open-Canvas Zero-Line Plunge Bar (Zero Prose Card!)
  const stormIn = appear(frame, fStorm, 12);
  const minusIn = appear(frame, fMinus, 14);
  const netVal = interpolate(minusIn, [0, 1], [12, -6]);
  const zeroY = 300;
  const barPxPerDollar = 11;

  return (
    <WideMarginalStage
      chapter="01 · THE $400 SEAT LOSS"
      headline="One Atlanta Storm Delay Flips the Flight Underwater"
      yearPill="-$6 LOSS LEADER"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 56, alignItems: "center" }}>
        <ArchivalPhotoCard
          src={`${MEDIA_DIR}/cfm56-engine-1.jpg`}
          caption="BOEING 737 CFM56 TURBOFAN"
          credit="IGNOTUS HOMO · CC BY 2.0"
          width={760}
          height={520}
          tiltDeg={-1.2}
          stampText={minusIn > 0.1 ? "-$6 / SEAT" : "CREW DELAY"}
          stampTone="danger"
          progress={stormIn}
          durationFrames={400}
        />

        {/* Pure Visual Zero-Line Profit/Loss Plunge Gauge */}
        <svg width="820" height="540" viewBox="0 0 820 540" style={{ flex: 1, overflow: "visible", opacity: stormIn }}>
          <text x="410" y="42" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted}>
            NET PROFIT PER SEAT ($ USD)
          </text>

          {/* $0 Break-even horizon */}
          <line x1="70" y1={zeroY} x2="750" y2={zeroY} stroke={C.ink} strokeWidth="4" />
          <text x="74" y={zeroY - 14} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            $0 BREAK-EVEN
          </text>

          {/* Pre-storm +$12 bar */}
          <rect x="170" y={zeroY - 12 * barPxPerDollar} width="160" height={12 * barPxPerDollar} rx="12" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x="250" y={zeroY - 12 * barPxPerDollar - 16} textAnchor="middle" fontFamily={FONT_MONO} fontSize="38" fontWeight="900" fill={C.forest}>
            +$12
          </text>
          <text x="250" y={zeroY + 42} textAnchor="middle" fontFamily={FONT_BODY} fontSize="23" fontWeight="800" fill={C.ink}>
            Sunny Day
          </text>

          {/* Downward -$18 storm arrow */}
          <g opacity={stormIn}>
            <path d="M 365 210 L 455 340" stroke={C.oxblood} strokeWidth="5" strokeDasharray="8 6" />
            <rect x="352" y="232" width="118" height="44" rx="10" fill={C.brass} stroke={C.ink} strokeWidth="2.5" />
            <text x="411" y="262" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
              −$18 STORM
            </text>
          </g>

          {/* Post-storm plunging bar (+$12 -> -$6 below zeroY) */}
          {netVal >= 0 ? (
            <rect x="490" y={zeroY - netVal * barPxPerDollar} width="180" height={Math.max(4, netVal * barPxPerDollar)} rx="12" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          ) : (
            <rect x="490" y={zeroY} width="180" height={Math.abs(netVal) * barPxPerDollar * 1.9} rx="12" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          )}

          <text
            x="580"
            y={netVal >= 0 ? zeroY - netVal * barPxPerDollar - 16 : zeroY + Math.abs(netVal) * barPxPerDollar * 1.9 + 48}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="46"
            fontWeight="900"
            fill={netVal >= 0 ? C.forest : C.oxblood}
          >
            {netVal >= 0 ? `+$${Math.round(netVal)}` : `-$${Math.abs(Math.round(netVal))}`}
          </text>
          <text x="580" y={zeroY - 18} textAnchor="middle" fontFamily={FONT_BODY} fontSize="23" fontWeight="800" fill={C.oxblood} opacity={minusIn}>
            Loss Leader
          </text>
        </svg>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: Air2PerishableTrap — 3 Pure Visual Shots (ZERO Prose Boxes!):
//   Shot A: Vector iPhone on Shelf vs 180-Seat Cabin Grid Evaporating at Gate Close
//   Shot B: Visual Fare-Sort Ladder (+$15 Bar Drops to Bottom)
//   Shot C: 1978 Deregulation Fallen-Airlines Bankruptcy Timeline
// ============================================================================
export const Air2PerishableTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fApple = trig(wordTimings, "Apple", fps, 10.2, 0.25);
  const fPush = trig(wordTimings, "pushes", fps, 18.3, 0.25);
  const fNinety = trig(wordTimings, "ninety", fps, 23.9, 0.25);
  const fExpedia = trig(wordTimings, "Expedia", fps, 30.8, 0.2);
  const fFifteen = trig(wordTimings, "fifteen", fps, 38.8, 0.25);
  const fDereg = trig(wordTimings, "Washington", fps, 46.2, 0.2);
  const fBankrupt = trig(wordTimings, "bankrupt", fps, 51.7, 0.25);

  // SHOT A (0:00 -> 0:30.8): iPhone Shelf vs 180-Seat Cabin Map Evaporating
  if (frame < fExpedia) {
    const appleIn = appear(frame, Math.min(8, fApple), 12);
    const pushP = appear(frame, fPush, 16);
    const lockIn = appear(frame, fNinety, 12);

    return (
      <WideMarginalStage
        chapter="02 · PERISHABLE SEATS"
        headline="Unsold Seats Evaporate to $0 the Second the Door Locks"
        yearPill="PERISHABLE INVENTORY"
      >
        <svg width="1680" height="620" viewBox="0 0 1680 620" style={{ width: "100%", overflow: "visible" }}>
          {/* LEFT: Illustrated iPhone on Retail Shelf */}
          <g opacity={appleIn}>
            <text x="330" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
              RETAIL PRODUCT · IPHONE
            </text>
            {/* Shelf plank */}
            <rect x="110" y="420" width="440" height="22" rx="8" fill={C.ink} />
            {/* iPhone silhouette */}
            <rect x="255" y="120" width="150" height="296" rx="28" fill="#FFFDF9" stroke={C.ink} strokeWidth="6" />
            <rect x="270" y="142" width="120" height="252" rx="16" fill={C.forestSoft} stroke={C.forest} strokeWidth="2.5" />
            <rect x="305" y="128" width="50" height="8" rx="4" fill={C.ink} />
            <text x="330" y="262" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill={C.forest}>
              $999
            </text>
            <text x="330" y="298" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.forest}>
              TUE → WED
            </text>
            <rect x="145" y="476" width="370" height="58" rx="14" fill={C.forest} stroke={C.ink} strokeWidth="3" />
            <text x="330" y="514" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
              100% VALUE KEPT OVERNIGHT
            </text>
          </g>

          {/* Divider */}
          <line x1="650" y1="60" x2="650" y2="540" stroke={C.border} strokeWidth="3" strokeDasharray="8 8" />

          {/* RIGHT: 180-Seat Boeing 737 Cabin Grid (30 cols x 6 rows) */}
          <g>
            <text x="1175" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>
              BOEING 737 CABIN · 30 UNSOLD SEATS AT PUSHBACK
            </text>
            <rect x="730" y="96" width="890" height="330" rx="42" fill="#FFFDF9" stroke={C.ink} strokeWidth="4.5" />

            {Array.from({ length: 30 }).map((_, col) =>
              Array.from({ length: 6 }).map((__, row) => {
                const idx = col * 6 + row;
                const isUnsold = idx >= 150;
                const x = 768 + col * 27.5;
                const y = 128 + row * 40 + (row >= 3 ? 28 : 0);
                const seatOpacity = isUnsold ? interpolate(pushP, [0, 1], [1, 0.12]) : 1;
                const seatFill = isUnsold ? (pushP > 0.05 ? C.oxblood : C.brass) : C.forest;
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={x}
                    y={y - (isUnsold ? pushP * 18 : 0)}
                    width="20"
                    height="28"
                    rx="5"
                    fill={seatFill}
                    opacity={seatOpacity}
                  />
                );
              })
            )}

            {pushP > 0.1 && (
              <g opacity={pushP}>
                <rect x="1310" y="195" width="275" height="62" rx="12" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
                <text x="1447" y="235" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
                  UNSOLD → $0 FOREVER
                </text>
              </g>
            )}

            {lockIn > 0.05 && (
              <g opacity={lockIn}>
                <rect x="815" y="476" width="720" height="58" rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
                <text x="1175" y="514" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                  90% OF FLIGHT COSTS STILL LOCKED IN
                </text>
              </g>
            )}
          </g>
        </svg>
      </WideMarginalStage>
    );
  }

  // SHOT B (0:30.8 -> 0:46.2): Animated Price-Sort Bar Drop (+$15 Drops to Bottom)
  if (frame < fDereg) {
    const expIn = appear(frame, fExpedia, 10);
    const hikeP = appear(frame, fFifteen, 16);

    const dropY = interpolate(hikeP, [0, 1], [0, 264]);
    const shiftUp = interpolate(hikeP, [0, 1], [0, -132]);

    return (
      <WideMarginalStage
        chapter="02 · PERISHABLE SEATS"
        headline="Hike Fares by $15 and Demand Evaporates to Rival Airlines"
        yearPill="SORT BY: LOWEST PRICE"
      >
        <svg width="1640" height="580" viewBox="0 0 1640 580" style={{ width: "100%", overflow: "visible", opacity: expIn }}>
          <text x="120" y="46" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            GOOGLE FLIGHTS / EXPEDIA · INSTANT $1 COMPARISON
          </text>

          {/* Row 1 (moves up when Airline A hikes) */}
          <g transform={`translate(120, ${(212 + shiftUp).toFixed(1)})`}>
            <rect width="1400" height="106" rx="18" fill="#FFFDF9" stroke={C.forest} strokeWidth="4" />
            <rect x="24" y="28" width="640" height="50" rx="10" fill={C.forestSoft} />
            <text x="48" y="62" fontFamily={FONT_BODY} fontSize="28" fontWeight="900" fill={C.forest}>
              United · 08:05 AM Nonstop
            </text>
            <text x="1040" y="62" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
              {hikeP > 0.3 ? "92% CLICKS →" : ""}
            </text>
            <text x="1356" y="68" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.ink}>
              $399
            </text>
          </g>

          {/* Row 2 */}
          <g transform={`translate(120, ${(344 + shiftUp).toFixed(1)})`}>
            <rect width="1400" height="106" rx="18" fill="#FFFDF9" stroke={C.ink} strokeWidth="3" />
            <text x="48" y="62" fontFamily={FONT_BODY} fontSize="28" fontWeight="800" fill={C.ink}>
              American · 08:15 AM Nonstop
            </text>
            <text x="1356" y="68" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.ink}>
              $400
            </text>
          </g>

          {/* Hiking Airline: starts at top ($398), hikes +$15 -> $413 and plunges to bottom! */}
          <g transform={`translate(120, ${(80 + dropY).toFixed(1)})`}>
            <rect
              width="1400"
              height="106"
              rx="18"
              fill={hikeP > 0.2 ? "#FEE2E2" : "#FFFDF9"}
              stroke={hikeP > 0.2 ? C.oxblood : C.ink}
              strokeWidth="4"
            />
            <text x="48" y="62" fontFamily={FONT_BODY} fontSize="28" fontWeight="900" fill={C.ink}>
              Carrier Raising Fare +$15
            </text>
            {hikeP > 0.2 && (
              <g opacity={hikeP}>
                <rect x="860" y="28" width="250" height="50" rx="999" fill={C.oxblood} />
                <text x="985" y="60" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                   TRAVELERS VANISH
                </text>
              </g>
            )}
            <text x="1356" y="68" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={hikeP > 0.2 ? C.oxblood : C.forest}>
              ${Math.round(interpolate(hikeP, [0, 1], [398, 413]))}
            </text>
          </g>
        </svg>
      </WideMarginalStage>
    );
  }

  // SHOT C (0:46.2 -> 0:55): Post-1978 Airline Deregulation Bankruptcy Timeline
  const deregIn = appear(frame, fDereg, 10);
  const bankIn = appear(frame, fBankrupt, 14);
  const fallen = [
    { yr: "1982", name: "Braniff", x: 380 },
    { yr: "1989", name: "Eastern", x: 730 },
    { yr: "1991", name: "Pan Am", x: 1080 },
    { yr: "2001", name: "TWA", x: 1430 },
  ];

  return (
    <WideMarginalStage
      chapter="02 · PERISHABLE SEATS"
      headline="After 1978 Deregulation, Fare Wars Wiped Out Icons"
      yearPill="1978 – 2001"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 20, opacity: deregIn }}>
        <svg width="1680" height="540" viewBox="0 0 1680 540" style={{ width: "100%", overflow: "visible" }}>
          <line x1="100" y1="300" x2="1580" y2="300" stroke={C.ink} strokeWidth="5" />

          {/* 1978 Start Node */}
          <circle cx="140" cy="300" r="18" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="140" y="356" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.forest}>
            1978 ACT
          </text>
          <text x="140" y="256" textAnchor="middle" fontFamily={FONT_BODY} fontSize="22" fontWeight="800" fill={C.ink}>
            Fares Deregulated
          </text>

          {fallen.map((f, idx) => {
            const p = clamp01(bankIn * 1.4 - idx * 0.14);
            return (
              <g key={f.name} opacity={Math.max(0.25, p)}>
                <line x1={f.x} y1="165" x2={f.x} y2="300" stroke={C.oxblood} strokeWidth="3.5" />
                <circle cx={f.x} cy="300" r="14" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="3" />
                <rect x={f.x - 115} y="92" width="230" height="94" rx="16" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="3.5" />
                <text x={f.x} y="136" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                  {f.name}
                </text>
                <text x={f.x} y="168" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                  BANKRUPT · {f.yr}
                </text>
              </g>
            );
          })}
        </svg>
        <SourceCitationBar
          source="AIRLINES FOR AMERICA U.S. BANKRUPTCY FILING REGISTER (200+ FILINGS SINCE 1978)"
          takeaway="FIGHTING OVER PENNIES PER MILE"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: Air3Accident1981 — 3 Visual Shots:
//   Shot A: 1981 Retro AA 737 Photo + 1981 Green-Phosphor SABRE Terminal Screen
//   Shot B: Visual 35x Height Comparison ($14 Tiny Block vs $500 Golden Column)
//   Shot C: Hub-and-Spoke Private Currency Mint (Banks, Hotels, Grocers)
// ============================================================================
export const Air3Accident1981: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fAadv = trig(wordTimings, "AAdvantage", fps, 6.7, 0.25);
  const f179 = trig(wordTimings, "seventy-nine", fps, 22.5, 0.25);
  const fFourteen = trig(wordTimings, "fourteen", fps, 27.4, 0.2);
  const fPrize = trig(wordTimings, "five-hundred-dollar", fps, 40.0, 0.25);
  const fGrocery = trig(wordTimings, "grocery", fps, 43.1, 0.2);
  const fMint = trig(wordTimings, "currency", fps, 58.0, 0.25);

  // SHOT A: 1981 Retro Photo + Authentic 1981 Green-Phosphor SABRE Mainframe CRT
  if (frame < fFourteen) {
    const aadvIn = appear(frame, fAadv, 12);
    const seatIn = appear(frame, f179, 12);
    const cursorOn = Math.floor(frame / 10) % 2 === 0;

    return (
      <WideMarginalStage
        chapter="03 · THE 1981 ACCIDENT"
        headline="May 1981: American Airlines Stumbles Onto a Goldmine"
        yearPill="MAY 1981"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 48, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/american-airlines-boeing-737-1.jpg`}
            caption="AMERICAN AIRLINES 737 · 1980s LIVERY"
            credit="AERO ICARUS · CC BY-SA"
            width={820}
            height={530}
            tiltDeg={-1.4}
            stampText={aadvIn > 0.1 ? "AADVANTAGE 1981" : undefined}
            stampTone="brass"
            progress={appear(frame, 0, 12)}
            durationFrames={fFourteen}
          />

          {/* 1981 Green-Phosphor SABRE CRT Mainframe Monitor */}
          <div
            style={{
              flex: 1,
              height: 480,
              backgroundColor: "#0D1912",
              border: `8px solid #2C302E`,
              borderRadius: 28,
              padding: "34px 38px",
              boxShadow: "14px 14px 0 rgba(20,20,20,0.16)",
              fontFamily: FONT_MONO,
              color: "#4ADE80",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: 18, color: "rgba(74,222,128,0.65)", borderBottom: "1.5px solid rgba(74,222,128,0.25)", paddingBottom: 12 }}>
                SABRE RESERVATION MAINFRAME · DFW-1981
              </div>
              <div style={{ marginTop: 22, fontSize: 24, lineHeight: 1.7 }}>
                <div>&gt; RUN PROGRAM: AADVANTAGE</div>
                {aadvIn > 0.1 && <div>&gt; SCAN UNSOLD CABIN INVENTORY...</div>}
                {seatIn > 0.1 && (
                  <div style={{ color: "#FACC15", fontWeight: 900, marginTop: 14 }}>
                    &gt; SEAT #179 ADDED COST = ~$0{cursorOn ? " █" : ""}
                  </div>
                )}
              </div>
            </div>

            <div style={{ fontSize: 18, color: "rgba(74,222,128,0.75)" }}>
              STATUS: FILLING EMPTY SEATS FOR FREE
            </div>
          </div>
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B (0:27.4 -> 0:43.1): Pure Visual 35x Bar Height Contrast ($14 vs $500)
  if (frame < fGrocery) {
    const p14 = appear(frame, fFourteen, 12);
    const p500 = appear(frame, fPrize, 16);

    return (
      <WideMarginalStage
        chapter="03 · THE 1981 ACCIDENT"
        headline="The 35× Arbitrage: $14 Airline Cost vs. $500 Perceived Prize"
        yearPill="EMPTY SEAT MAGIC"
      >
        <svg width="1640" height="600" viewBox="0 0 1640 600" style={{ width: "100%", overflow: "visible" }}>
          <line x1="200" y1="500" x2="1440" y2="500" stroke={C.ink} strokeWidth="4.5" />

          {/* $14 tiny marginal cost block */}
          <g opacity={p14}>
            <rect x="360" y={500 - 28} width="260" height="28" rx="8" fill={C.ink} />
            <text x="490" y="452" textAnchor="middle" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill={C.ink}>
              $14
            </text>
            <text x="490" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill={C.ink}>
              Airline Extra Cost
            </text>
            <text x="490" y="582" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="700" fill={C.muted}>
              FUEL WEIGHT + SODA + PRETZELS
            </text>
          </g>

          {/* $500 towering perceived prize column */}
          {p500 > 0.01 && (
            <g opacity={p500}>
              <rect
                x="980"
                y={500 - 390 * p500}
                width="280"
                height={390 * p500}
                rx="16"
                fill={C.brass}
                stroke={C.ink}
                strokeWidth="4"
              />
              <text x="1120" y={500 - 390 * p500 - 22} textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill={C.brass}>
                $500
              </text>
              <text x="1120" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill={C.ink}>
                Traveler Perceived Value
              </text>
              <text x="1120" y="582" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="700" fill={C.brass}>
                HAWAII AWARD TICKET (35× GAP)
              </text>
            </g>
          )}
        </svg>
      </WideMarginalStage>
    );
  }

  // SHOT C (0:43.1 -> 1:01.3): Hub-and-Spoke Private Currency Mint Diagram
  const hubIn = appear(frame, fGrocery, 12);
  const mintIn = appear(frame, fMint, 12);
  const buyers = [
    { label: "GROCERS", y: 120 },
    { label: "HOTEL CHAINS", y: 295 },
    { label: "WALL ST. BANKS", y: 470 },
  ];

  return (
    <WideMarginalStage
      chapter="03 · THE 1981 ACCIDENT"
      headline="Airlines Stumbled Onto a Legal Way to Print Digital Currency"
      yearPill="SELLING IN BULK"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 18, opacity: hubIn }}>
        <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
          {/* Central Airline Mint Circle */}
          <circle cx="430" cy="295" r="155" fill={C.forest} stroke={C.ink} strokeWidth="5" />
          <text x="430" y="275" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FACC15">
            AIRLINE DATABASE
          </text>
          <text x="430" y="322" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
            Miles Mint
          </text>

          {/* Outgoing Mile Streams + Incoming Cash Arrows to 3 Bulk Buyers */}
          {buyers.map((b, i) => (
            <g key={b.label}>
              <line x1="595" y1="295" x2="1080" y2={b.y} stroke={C.brass} strokeWidth="5" strokeDasharray="10 8" />
              <rect x="760" y={(295 + b.y) / 2 - 22} width="175" height="40" rx="999" fill="#FFFDF9" stroke={C.ink} strokeWidth="2.5" />
              <text x="847" y={(295 + b.y) / 2 + 5} textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.forest}>
                $$$ CASH IN ←
              </text>

              <rect x="1090" y={b.y - 48} width="380" height="96" rx="18" fill={i === 2 ? "#FEF3C7" : "#FFFDF9"} stroke={C.ink} strokeWidth="4" />
              <text x="1280" y={b.y + 10} textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill={C.ink}>
                {b.label}
              </text>
            </g>
          ))}

          {mintIn > 0.1 && (
            <g opacity={mintIn}>
              <rect x="250" y="482" width="360" height="54" rx="12" fill={C.brass} stroke={C.ink} strokeWidth="3" />
              <text x="430" y="517" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                MINTED FROM THIN AIR
              </text>
            </g>
          )}
        </svg>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: Air4AmexPipeline — 3 Visual Shots:
//   Shot A: Centered SEC Form 10-K ($8.2B -> $10B, ~2.0c/mile)
//   Shot B: Circular 3-Party Flywheel + 1% of U.S. GDP Ring
//   Shot C: Full-Stage Skyscraper Margin Bars (1.5% Jets vs 52%+ Miles)
// ============================================================================
export const Air4AmexPipeline: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTenK = trig(wordTimings, "Ten-K", fps, 8.8, 0.25);
  const fEight = trig(wordTimings, "eight", fps, 15.2, 0.25);
  const fTwoCents = trig(wordTimings, "two", fps, 23.9, 0.25);
  const fWealthy = trig(wordTimings, "wealthy", fps, 28.4, 0.2);
  const fGdp = trig(wordTimings, "GDP", fps, 44.4, 0.25);
  const fWhile = trig(wordTimings, "While", fps, 50.7, 0.2);
  const fFifty = trig(wordTimings, "fifty", fps, 60.5, 0.3);

  // SHOT A (0:00 -> 0:28.4): Centered SEC 10-K Document
  if (frame < fWealthy) {
    return (
      <WideMarginalStage
        chapter="04 · THE $8.2B AMEX LOOP"
        headline="Delta's Single Largest Customer on Earth Is American Express"
        yearPill="FY2025 FORM 10-K"
      >
        <PrimaryDocumentExcerpt
          agency="U.S. SECURITIES & EXCHANGE COMMISSION · WASHINGTON, D.C."
          formBadge="FY2025 10-K"
          entity="Delta Air Lines, Inc. — SkyMiles Program"
          filingDate="FILED FEB 2026"
          sectionTitle="Co-Brand Credit Card Remuneration"
          width={1260}
          progress={appear(frame, 0, 12)}
          rows={[
            {
              label: "2025 American Express Cash Wired to Delta",
              value: "$8.2 BILLION",
              note: "Guided toward $10.0 Billion/year",
              highlight: true,
              highlightTone: "yellow",
              highlightProgress: appear(frame, fEight, 16),
            },
            {
              label: "Wholesale Mile Price Paid by Bank",
              value: "~2.0¢ / MILE",
              highlight: frame >= fTwoCents,
              highlightTone: "forest",
              highlightProgress: appear(frame, fTwoCents, 14),
            },
          ]}
          verbatimQuote="Our most significant and valuable contract to sell miles relates to our co-brand credit card relationship with American Express."
          quoteHighlightProgress={appear(frame, fTenK, 18)}
        />
      </WideMarginalStage>
    );
  }

  // SHOT B (0:28.4 -> 0:50.7): Animated 3-Node Circular Flywheel + 1% US GDP Center Ring
  if (frame < fWhile) {
    const loopIn = appear(frame, fWealthy, 12);
    const gdpIn = appear(frame, fGdp, 14);

    return (
      <WideMarginalStage
        chapter="04 · THE $8.2B AMEX LOOP"
        headline="1% of Total U.S. GDP Is Swiped Across Delta Amex Cards"
        yearPill="CO-BRAND FLYWHEEL"
      >
        <svg width="1680" height="600" viewBox="0 0 1680 600" style={{ width: "100%", overflow: "visible", opacity: loopIn }}>
          {/* Connecting orbit circle */}
          <circle cx="840" cy="300" r="220" fill="none" stroke={C.ink} strokeWidth="4" strokeDasharray="12 10" />

          {/* Top Node: AMEX */}
          <rect x="650" y="24" width="380" height="96" rx="20" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="840" y="66" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
            WALL ST. ISSUER
          </text>
          <text x="840" y="98" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#FFFDF9">
            American Express
          </text>

          {/* Bottom-Left Node: DELTA */}
          <rect x="180" y="390" width="390" height="104" rx="20" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="375" y="434" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
            +$8.2B UPFRONT CASH
          </text>
          <text x="375" y="470" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            Delta SkyMiles
          </text>

          {/* Bottom-Right Node: CARDHOLDERS */}
          <rect x="1110" y="390" width="390" height="104" rx="20" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="1305" y="434" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.brass}>
            $40K–$50K / YR SPEND
          </text>
          <text x="1305" y="470" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill={C.ink}>
            Lounge Chasers
          </text>

          {/* Center 1% of US GDP Medallion */}
          {gdpIn > 0.01 && (
            <g opacity={gdpIn}>
              <circle cx="840" cy="300" r="118" fill={C.brass} stroke={C.ink} strokeWidth="5" />
              <text x="840" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill="#FFFDF9">
                1%
              </text>
              <text x="840" y="334" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#141414">
                OF U.S. GDP
              </text>
            </g>
          )}
        </svg>
      </WideMarginalStage>
    );
  }

  // SHOT C (0:50.7 -> 1:01.9): Full-Stage Operating Margin Skyscraper Bars
  const barIn = appear(frame, fWhile, 12);
  const fiftyP = appear(frame, fFifty, 16);

  return (
    <WideMarginalStage
      chapter="04 · THE $8.2B AMEX LOOP"
      headline="Break-Even Aluminum Jets vs. 52%+ Software-Like Point Margins"
      yearPill="OPERATING MARGIN"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 16, opacity: barIn }}>
        <svg width="1680" height="560" viewBox="0 0 1680 560" style={{ width: "100%", overflow: "visible" }}>
          <line x1="200" y1="470" x2="1480" y2="470" stroke={C.ink} strokeWidth="4.5" />

          {/* Left: Flying Jets ~1% sliver */}
          <rect x="380" y={470 - 18} width="300" height="18" rx="6" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="530" y="430" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={C.oxblood}>
            ~1%
          </text>
          <text x="530" y="520" textAnchor="middle" fontFamily={FONT_BODY} fontSize="28" fontWeight="800" fill={C.ink}>
            Flying Aluminum Jets
          </text>

          {/* Right: Selling Miles 52%+ Skyscraper */}
          <rect
            x="1000"
            y={470 - 380 * Math.max(0.18, fiftyP)}
            width="300"
            height={380 * Math.max(0.18, fiftyP)}
            rx="16"
            fill={C.forest}
            stroke={C.ink}
            strokeWidth="4"
          />
          <text
            x="1150"
            y={470 - 380 * Math.max(0.18, fiftyP) - 22}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="64"
            fontWeight="900"
            fill={C.forest}
          >
            {fiftyP > 0.1 ? "52%+" : "..."}
          </text>
          <text x="1150" y="520" textAnchor="middle" fontFamily={FONT_BODY} fontSize="28" fontWeight="800" fill={C.ink}>
            Selling Miles to Banks
          </text>
        </svg>
        <SourceCitationBar
          source="DELTA INVESTOR DAY · STIFEL & WALL STREET LOYALTY MARGIN ESTIMATES"
          takeaway="SOFTWARE MARGINS INSIDE AN AIRLINE"
          takeawayTone="forest"
        />
      </div>
    </WideMarginalStage>
  );
};
