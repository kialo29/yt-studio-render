import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArchivalPhotoCard,
  C,
  DarkMarginalStage,
  EndScreenBingeBridge,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/airlines-lose-money/media";

// ============================================================================
// ACT 5: Air5CovidSecret — DARK STAGE (Zero Prose Cards!):
//   Shot A: Mojave Grounded Photo + Animated -90% Air Traffic Cliff Line Chart
//   Shot B: Visual Collateral Fork (Grounded Jets X REJECTED vs SkyMiles IP APPROVED)
// ============================================================================
export const Air5CovidSecret: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSpring = trig(wordTimings, "spring", fps, 12.8, 0.25);
  const fNinety = trig(wordTimings, "ninety", fps, 16.9, 0.25);
  const fMojave = trig(wordTimings, "Mojave", fps, 22.9, 0.25);
  const fBond = trig(wordTimings, "bondholders", fps, 38.0, 0.2);
  const fGrounded = trig(wordTimings, "grounded", fps, 44.4, 0.25);
  const fSub = trig(wordTimings, "subsidiary", fps, 53.2, 0.25);

  // SHOT A (0:00 -> 0:38): Mojave Photo + Animated -90% Traffic Cliff Curve
  if (frame < fBond) {
    const cliffP = appear(frame, fSpring, 22);
    const nIn = appear(frame, fNinety, 12);
    const clipW = interpolate(cliffP, [0, 1], [260, 740]);

    return (
      <DarkMarginalStage
        chapter="05 · THE 2020 EXPOSURE"
        headline="Spring 2020: U.S. Air Travel Plunges 90% Overnight"
        yearPill="SPRING 2020"
        variant="ink"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 48, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/mojave-airliner-storage-1.jpg`}
            caption="MOJAVE DESERT · PARKED AIRLINERS"
            credit="WIKIMEDIA · CC BY-SA 3.0"
            width={820}
            height={520}
            tiltDeg={-1.3}
            darkMat
            stampText={frame >= fMojave ? "FLEETS PARKED" : "HIDDEN BOOKS"}
            stampTone="danger"
            progress={appear(frame, 0, 12)}
            durationFrames={fBond}
          />

          {/* Pure FT-style Dark Cliff Chart */}
          <svg width="800" height="520" viewBox="0 0 800 520" style={{ flex: 1, overflow: "visible" }}>
            <defs>
              <clipPath id="covidCliffClip">
                <rect x="60" y="40" width={clipW} height="430" />
              </clipPath>
            </defs>

            <text x="80" y="52" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="rgba(247,243,234,0.7)">
              U.S. TSA DAILY PASSENGER VOLUME (%)
            </text>
            <line x1="80" y1="430" x2="740" y2="430" stroke="rgba(247,243,234,0.35)" strokeWidth="3" />
            <line x1="80" y1="120" x2="740" y2="120" stroke="rgba(247,243,234,0.14)" strokeWidth="2" strokeDasharray="6 6" />
            <text x="64" y="126" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="rgba(247,243,234,0.6)">
              100%
            </text>
            <text x="64" y="434" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="rgba(247,243,234,0.6)">
              0%
            </text>

            <g clipPath="url(#covidCliffClip)">
              <path
                d="M 80 124 L 220 118 L 360 122 L 450 120 L 510 398 L 720 392"
                fill="none"
                stroke="#EF4444"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <text x="120" y="468" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="rgba(247,243,234,0.65)">
              2018
            </text>
            <text x="340" y="468" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="rgba(247,243,234,0.65)">
              2019
            </text>
            <text x="510" y="468" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#F87171">
              MAR 2020
            </text>

            {nIn > 0.05 && (
              <g opacity={nIn}>
                <rect x="495" y="230" width="225" height="72" rx="14" fill="#DC2626" stroke="#FFFDF9" strokeWidth="3" />
                <text x="607" y="278" textAnchor="middle" fontFamily={FONT_MONO} fontSize="36" fontWeight="900" fill="#FFFDF9">
                  −90% DROP
                </text>
              </g>
            )}
          </svg>
        </div>
      </DarkMarginalStage>
    );
  }

  // SHOT B (0:38 -> 1:00.3): Visual Collateral Fork Schematic (Zero Prose Boxes!)
  const forkIn = appear(frame, fBond, 12);
  const rejIn = appear(frame, fGrounded, 12);
  const appIn = appear(frame, fSub, 14);

  return (
    <DarkMarginalStage
      chapter="05 · THE 2020 EXPOSURE"
      headline="Lenders Rejected Grounded Jets — And Backed the Points Database"
      yearPill="SEC FORM 8-K"
      variant="ink"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 18, opacity: forkIn }}>
        <svg width="1680" height="560" viewBox="0 0 1680 560" style={{ width: "100%", overflow: "visible" }}>
          {/* Left Source Node: Wall St. Bondholders */}
          <rect x="90" y="210" width="380" height="140" rx="22" fill="#1B201E" stroke="#F7F3EA" strokeWidth="3.5" />
          <text x="280" y="264" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
            RESCUE CAPITAL
          </text>
          <text x="280" y="308" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#F7F3EA">
            Wall St. Lenders
          </text>

          {/* Upper Branch -> Grounded Jets (REJECTED) */}
          <path d="M 470 250 C 640 250 680 140 880 140" fill="none" stroke="#EF4444" strokeWidth="5" strokeDasharray="10 8" />
          <g transform="translate(890, 65)">
            <rect width="660" height="150" rx="22" fill="rgba(220,38,38,0.12)" stroke="#EF4444" strokeWidth="3.5" />
            {/* Plane icon */}
            <path d="M 60 82 L 105 45 L 125 45 L 110 74 L 185 74 L 195 82 L 185 90 L 110 90 Z" fill="#F87171" />
            <text x="230" y="72" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#F7F3EA">
              800+ Grounded Jets
            </text>
            <text x="230" y="110" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill="#FCA5A5">
              IDLE ALUMINUM · ZERO CASHFLOW
            </text>
            {rejIn > 0.1 && (
              <g transform="translate(470, -18) rotate(5)" opacity={rejIn}>
                <rect width="205" height="54" rx="10" fill="#DC2626" stroke="#FFFDF9" strokeWidth="3" />
                <text x="102" y="35" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                  ✕ REJECTED
                </text>
              </g>
            )}
          </g>

          {/* Lower Branch -> Offshore Loyalty Subsidiary (APPROVED) */}
          <path d="M 470 310 C 640 310 680 420 880 420" fill="none" stroke="#FACC15" strokeWidth="6" />
          <g transform="translate(890, 345)" opacity={Math.max(0.25, appIn)}>
            <rect width="660" height="150" rx="22" fill="#0F3D2E" stroke="#FACC15" strokeWidth="4" />
            <circle cx="115" cy="75" r="42" fill="#FACC15" />
            <text x="115" y="87" textAnchor="middle" fontFamily={FONT_MONO} fontSize="36" fontWeight="900" fill="#141414">
              $
            </text>
            <text x="190" y="72" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
              SkyMiles IP & AAdvantage
            </text>
            <text x="190" y="110" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="#FACC15">
              OFFSHORE CAYMAN SPV · COLLATERAL
            </text>
            {appIn > 0.1 && (
              <g transform="translate(445, -18) rotate(-4)" opacity={appIn}>
                <rect width="230" height="54" rx="10" fill="#FACC15" stroke="#141414" strokeWidth="3" />
                <text x="115" y="35" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#141414">
                  ✓ LOANS BACKED
                </text>
              </g>
            )}
          </g>
        </svg>
        <SourceCitationBar
          dark
          source="SKYMILES IP LTD. SEC FORM 8-K (SEPT 2020) · AADVANTAGE LOYALTY IP LTD. FILING"
        />
      </div>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 6: Air6CollateralMath — DARK STAGE:
//   Shot A: Full-Stage 3-Bar 2020 SEC Valuation Chart ($24B vs $10B + $20B+ Delta)
//   Shot B: Visual Subtraction Equation ($10B - $24B = -$14B Planes)
// ============================================================================
export const Air6CollateralMath: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f24 = trig(wordTimings, "twenty-four", fps, 10.6, 0.25);
  const f10 = trig(wordTimings, "ten", fps, 17.8, 0.25);
  const f20 = trig(wordTimings, "twenty", fps, 28.5, 0.25);
  const fSub = trig(wordTimings, "Subtract", fps, 41.8, 0.2);
  const fZero = trig(wordTimings, "zero", fps, 51.4, 0.28);
  const fMkt = trig(wordTimings, "marketing", fps, 55.8, 0.28);

  if (frame < fSub) {
    const b24 = appear(frame, f24, 14);
    const b10 = appear(frame, f10, 14);
    const b20 = appear(frame, f20, 14);

    return (
      <DarkMarginalStage
        chapter="06 · WORTH MORE THAN PLANES"
        headline="2020 SEC Appraisals: Loyalty Spreadsheets Tower Over the Airlines"
        yearPill="SEPT 2020"
        variant="forest"
      >
        <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
          <line x1="140" y1="470" x2="1540" y2="470" stroke="rgba(247,243,234,0.35)" strokeWidth="4" />

          {/* Bar 1: AAdvantage $24B */}
          {b24 > 0.01 && (
            <g opacity={b24}>
              <rect x="240" y={470 - 360 * b24} width="260" height={360 * b24} rx="16" fill="#FACC15" stroke="#FFFDF9" strokeWidth="3.5" />
              <text x="370" y={470 - 360 * b24 - 20} textAnchor="middle" fontFamily={FONT_MONO} fontSize="62" fontWeight="900" fill="#FACC15">
                $24B
              </text>
              <text x="370" y="518" textAnchor="middle" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill="#FFFDF9">
                AAdvantage Miles
              </text>
              <text x="370" y="550" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="700" fill="#FACC15">
                APPRAISED VALUE
              </text>
            </g>
          )}

          {/* Bar 2: Entire American Stock $10B */}
          {b10 > 0.01 && (
            <g opacity={b10}>
              <rect x="710" y={470 - 150 * b10} width="260" height={150 * b10} rx="16" fill="#DC2626" stroke="#FFFDF9" strokeWidth="3.5" />
              <text x="840" y={470 - 150 * b10 - 20} textAnchor="middle" fontFamily={FONT_MONO} fontSize="62" fontWeight="900" fill="#F87171">
                $10B
              </text>
              <text x="840" y="518" textAnchor="middle" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill="#FFFDF9">
                Entire American Stock
              </text>
              <text x="840" y="550" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="700" fill="#FCA5A5">
                2020 MARKET CAP
              </text>
            </g>
          )}

          {/* Bar 3: Delta SkyMiles $20B+ */}
          {b20 > 0.01 && (
            <g opacity={b20}>
              <rect x="1180" y={470 - 305 * b20} width="260" height={305 * b20} rx="16" fill="#F59E0B" stroke="#FFFDF9" strokeWidth="3.5" />
              <text x="1310" y={470 - 305 * b20 - 20} textAnchor="middle" fontFamily={FONT_MONO} fontSize="62" fontWeight="900" fill="#FACC15">
                $20B+
              </text>
              <text x="1310" y="518" textAnchor="middle" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill="#FFFDF9">
                Delta SkyMiles IP
              </text>
              <text x="1310" y="550" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="700" fill="#FACC15">
                $9B DEBT BACKING
              </text>
            </g>
          )}
        </svg>
      </DarkMarginalStage>
    );
  }

  const subIn = appear(frame, fSub, 12);
  const zIn = appear(frame, fZero, 12);
  const mktIn = appear(frame, fMkt, 12);

  return (
    <DarkMarginalStage
      chapter="06 · WORTH MORE THAN PLANES"
      headline="Wall Street Valued the Planes at Less Than Zero"
      yearPill="IMPLIED VALUE"
      variant="ink"
    >
      <div style={{ width: "100%", maxWidth: 1640, display: "flex", flexDirection: "column", gap: 30, opacity: subIn }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, backgroundColor: "#1B201E", border: "3.5px solid rgba(247,243,234,0.26)", borderRadius: 24, padding: "48px 52px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: "rgba(247,243,234,0.7)" }}>AIRLINE MARKET CAP</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 76, fontWeight: 900, color: "#FFFDF9", marginTop: 8 }}>$10B</div>
          </div>

          <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: "#FACC15" }}>−</div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: "#FACC15" }}>MILES SPREADSHEET</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 76, fontWeight: 900, color: "#FACC15", marginTop: 8 }}>$24B</div>
          </div>

          <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: "#F87171" }}>=</div>

          <div style={{ textAlign: "center", padding: "20px 36px", borderRadius: 18, backgroundColor: zIn > 0.1 ? "#DC2626" : "rgba(220,38,38,0.2)", border: "3px solid #FFFDF9" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: "#FFFDF9" }}>JETS, HUBS & ROUTES</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 76, fontWeight: 900, color: "#FFFDF9", marginTop: 6 }}>
              {zIn > 0.1 ? "-$14B" : "..."}
            </div>
          </div>
        </div>

        {mktIn > 0.01 && (
          <div style={{ padding: "24px 40px", borderRadius: 18, backgroundColor: "#FACC15", color: "#141414", fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 900, textAlign: "center", opacity: mktIn }}>
            “The planes weren’t the business anymore — they were the marketing expense.”
          </div>
        )}
      </div>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 7: Air7CentralBank — 2 Pure Visual Shots (ZERO Textbook Slides / ZERO Ghosts!):
//   Shot A: Open-Canvas FT Dual-Line Mileage Inflation Graph (25,000 -> 62,000)
//   Shot B: Visual 3-Lever Control Switchboard (Fed vs Airline Mint)
// ============================================================================
export const Air7CentralBank: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHundred = trig(wordTimings, "hundred", fps, 12.3, 0.25);
  const fDynamic = trig(wordTimings, "dynamic", fps, 29.6, 0.25);
  const f25 = trig(wordTimings, "twenty-five", fps, 33.5, 0.25);
  const f62 = trig(wordTimings, "sixty-two", fps, 37.2, 0.25);
  const fUnlike = trig(wordTimings, "Unlike", fps, 41.6, 0.2);
  const fSoft = trig(wordTimings, "software", fps, 51.9, 0.25);

  // SHOT A (0:00 -> 0:41.6): True Open-Canvas Economist Dual-Line Inflation Graph
  if (frame < fUnlike) {
    const supplyDraw = appear(frame, Math.min(20, fHundred), 32);
    const base25In = appear(frame, f25, 12);
    const jump62P = appear(frame, f62, 18);
    const dynTag = appear(frame, fDynamic, 12);

    const supplyRightX = interpolate(supplyDraw, [0, 1], [180, 1520]);
    const priceRightX =
      jump62P > 0.01
        ? interpolate(jump62P, [0, 1], [980, 1520])
        : base25In > 0.01
        ? interpolate(base25In, [0, 1], [180, 980])
        : 180;

    return (
      <WideMarginalStage
        chapter="07 · PRIVATE CENTRAL BANKS"
        headline="Print Trillions of Miles Today — Hike Seat Prices Tomorrow"
        yearPill="DYNAMIC DEVALUATION"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", flexDirection: "column", gap: 14 }}>
          <svg width="1700" height="610" viewBox="0 0 1700 610" style={{ width: "100%", overflow: "visible" }}>
            <defs>
              <clipPath id="mileSupplyClip">
                <rect x="160" y="40" width={Math.max(0, supplyRightX - 160)} height="500" />
              </clipPath>
              <clipPath id="awardPriceClip">
                <rect x="160" y="40" width={Math.max(0, priceRightX - 160)} height="500" />
              </clipPath>
            </defs>

            {/* Legend */}
            <g transform="translate(180, 36)">
              <line x1="0" y1="12" x2="44" y2="12" stroke={C.forest} strokeWidth="7" strokeLinecap="round" />
              <text x="58" y="20" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.forest}>
                Miles Printed & Sold to Banks
              </text>
              {dynTag > 0.05 && (
                <g transform="translate(520, 0)" opacity={dynTag}>
                  <line x1="0" y1="12" x2="44" y2="12" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
                  <text x="58" y="20" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.oxblood}>
                    Miles Required for 1 Domestic Ticket
                  </text>
                </g>
              )}
            </g>

            {/* Axes & Hairlines */}
            <line x1="180" y1="500" x2="1520" y2="500" stroke={C.ink} strokeWidth="3.5" />
            <line x1="180" y1="360" x2="1520" y2="360" stroke={C.border} strokeWidth="2" strokeDasharray="6 6" />
            <line x1="180" y1="150" x2="1520" y2="150" stroke={C.border} strokeWidth="2" strokeDasharray="6 6" />

            {/* Curve 1: Unchecked Mile Supply Issued to Chase / Citi / Amex */}
            <g clipPath="url(#mileSupplyClip)">
              <path
                d="M 180 440 C 480 410, 760 320, 1040 230 C 1240 165, 1380 125, 1500 95"
                fill="none"
                stroke={C.forest}
                strokeWidth="8"
                strokeLinecap="round"
              />
            </g>

            {/* Curve 2: Award Ticket Price (Flat 25,000 -> Dynamic Spike to 62,000) */}
            {(base25In > 0.01 || jump62P > 0.01) && (
              <g clipPath="url(#awardPriceClip)">
                <path
                  d="M 180 360 L 960 360 L 1140 240 L 1320 190 L 1500 132"
                  fill="none"
                  stroke={C.oxblood}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* 25,000 Callout (strictly zero-ghost before f25!) */}
            {base25In > 0.05 && (
              <g opacity={base25In}>
                <circle cx="960" cy="360" r="11" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="3" />
                <rect x="760" y="382" width="240" height="54" rx="12" fill="#FFFDF9" stroke={C.ink} strokeWidth="3" />
                <text x="880" y="418" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill={C.ink}>
                  25,000 MILES
                </text>
              </g>
            )}

            {/* 62,000 Spike Callout */}
            {jump62P > 0.05 && (
              <g opacity={jump62P}>
                <circle cx="1500" cy="132" r="13" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="3.5" />
                <rect x="1220" y="62" width="310" height="62" rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
                <text x="1375" y="102" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
                  62,000 (+148%)
                </text>
              </g>
            )}

            <text x="180" y="546" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill={C.muted}>
              5 YEARS AGO (FIXED CHART)
            </text>
            <text x="1500" y="546" textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
              TODAY (DYNAMIC ALGO)
            </text>
          </svg>
          <SourceCitationBar
            source="U.S. DOT / CFPB AIRLINE REWARDS DEVALUATION INQUIRY (2024)"
            takeaway="INFLATE SEAT PRICES TO SHRINK MILE LIABILITIES"
            takeawayTone="danger"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B (0:41.6 -> 0:54.5): Visual 3-Lever Control Switchboard (Zero Bullet Lists!)
  const swIn = appear(frame, fUnlike, 12);
  const softIn = appear(frame, fSoft, 12);
  const levers = [
    { name: "1. PRINT CURRENCY", fed: true, air: true },
    { name: "2. REWRITE EXCHANGE RATE OVERNIGHT", fed: false, air: true },
    { name: "3. SET STORE & SEAT PRICES DIRECTLY", fed: false, air: true },
  ];

  return (
    <WideMarginalStage
      chapter="07 · PRIVATE CENTRAL BANKS"
      headline="More Power Over Their Currency Than the Federal Reserve"
      yearPill="ALL 3 LEVERS"
    >
      <div style={{ width: "100%", maxWidth: 1620, display: "flex", flexDirection: "column", gap: 22, opacity: swIn }}>
        {/* Header strip */}
        <div style={{ display: "flex", padding: "0 32px", fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900, color: C.muted }}>
          <div style={{ flex: 1.5 }}>MONETARY POWER LEVER</div>
          <div style={{ width: 280, textAlign: "center" }}>FEDERAL RESERVE</div>
          <div style={{ width: 280, textAlign: "center", color: C.forest }}>AIRLINE MINT</div>
        </div>

        {levers.map((lv) => (
          <div
            key={lv.name}
            style={{
              backgroundColor: "#FFFDF9",
              border: `3.5px solid ${C.ink}`,
              borderRadius: 20,
              padding: "24px 34px",
              boxShadow: "8px 8px 0 rgba(20,20,20,0.10)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <div style={{ flex: 1.5, fontFamily: FONT_MONO, fontSize: 26, fontWeight: 900, color: C.ink }}>
              {lv.name}
            </div>

            {/* Fed Toggle */}
            <div style={{ width: 280, display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  padding: "10px 26px",
                  borderRadius: 999,
                  backgroundColor: lv.fed ? C.forestSoft : "#FEE2E2",
                  border: `2.5px solid ${lv.fed ? C.forest : C.oxblood}`,
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 900,
                  color: lv.fed ? C.forest : C.oxblood,
                }}
              >
                {lv.fed ? "✓ YES" : "✕ BLOCKED"}
              </div>
            </div>

            {/* Airline Toggle */}
            <div style={{ width: 280, display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  padding: "10px 28px",
                  borderRadius: 999,
                  backgroundColor: C.forest,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 900,
                  color: "#FACC15",
                }}
              >
                ✓ UNCHECKED
              </div>
            </div>
          </div>
        ))}

        {softIn > 0.05 && (
          <div style={{ alignSelf: "center", marginTop: 6, padding: "14px 34px", borderRadius: 14, backgroundColor: C.brass, color: "#FFFDF9", border: `3px solid ${C.ink}`, fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, opacity: softIn }}>
            SHRINKS ITS OWN DEBT IN 1 SOFTWARE UPDATE
          </div>
        )}
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: Air8PayoffBridge — 3 Shots Locked to YouTube's Exact Final 19s Window:
//   Shot A (0:00 -> 29.5s): Bare-Metal 737 Photo + Sky-to-Ground Visual Loop
//   Shot B (29.5s -> 41.8s): Checkout Counter $20B+ Mystery Diagram
//   Shot C (41.8s -> 60.5s = FINAL 18.8s!): EndScreenBingeBridge (Exact 20s YT Window!)
// ============================================================================
export const Air8PayoffBridge: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBill = trig(wordTimings, "billboard", fps, 11.8, 0.25);
  const fSwipe = trig(wordTimings, "swiping", fps, 18.9, 0.25);
  const fQuestion = trig(wordTimings, "That", fps, 29.5, 0.2);
  const fTwentyB = trig(wordTimings, "twenty", fps, 36.2, 0.25);
  const fEndScreen = trig(wordTimings, "where", fps, 41.8, 0.1);

  // SHOT A (0:00 -> 29.5s): Bare-Metal 737 Photo + Sky-to-Ground Visual Diagram
  if (frame < fQuestion) {
    const billIn = appear(frame, fBill, 12);
    const swipeIn = appear(frame, fSwipe, 12);

    return (
      <WideMarginalStage
        chapter="08 · THE REAL BUSINESS"
        headline="A 300-Foot Aluminum Billboard Flying at 35,000 Feet"
        yearPill="SEAT 28B DECODED"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 48, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/american-airlines-boeing-737-2.jpg`}
            caption="BARE-METAL BOEING 737-800"
            credit="JOAO CARLOS MEDAU · CC BY 2.0"
            width={820}
            height={520}
            tiltDeg={-1.2}
            stampText={billIn > 0.1 ? "FLYING BILLBOARD" : undefined}
            stampTone="forest"
            progress={appear(frame, 0, 12)}
            durationFrames={fQuestion}
          />

          {/* 2-Tier Sky vs Ground Visual Schematic (Zero Prose Paragraphs!) */}
          <svg width="780" height="520" viewBox="0 0 780 520" style={{ flex: 1, overflow: "visible" }}>
            {/* Top Tier: 35,000 FT */}
            <rect x="40" y="46" width="700" height="165" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
            <text x="84" y="102" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
              IN THE SKY · 35,000 FT
            </text>
            <text x="84" y="156" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
              Break-Even Ad Campaign
            </text>

            {/* Downward Arrow */}
            <line x1="390" y1="216" x2="390" y2="296" stroke={C.forest} strokeWidth="6" />
            <polygon points="372,286 408,286 390,312" fill={C.forest} />

            {/* Bottom Tier: ON THE GROUND */}
            <g opacity={Math.max(0.25, swipeIn)}>
              <rect x="40" y="318" width="700" height="165" rx="22" fill={C.forest} stroke={C.ink} strokeWidth="4" />
              <text x="84" y="374" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
                ON THE GROUND · EVERYDAY SWIPES
              </text>
              <text x="84" y="428" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
                Billions in Bank Card Cash
              </text>
            </g>
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B (29.5s -> 41.8s): The $20B+ Checkout Question Diagram (bridges into final 19s!)
  if (frame < fEndScreen) {
    const qIn = appear(frame, fQuestion, 11);
    const tIn = appear(frame, fTwentyB, 12);

    return (
      <DarkMarginalStage
        chapter="08 · FOLLOW THE MONEY"
        headline="If Banks Pay Airlines $20B+ a Year... Who Pays the Banks?"
        yearPill="THE HIDDEN TAX"
        variant="ink"
      >
        <svg width="1640" height="520" viewBox="0 0 1640 520" style={{ width: "100%", overflow: "visible", opacity: qIn }}>
          {/* Left: Mystery Source (?) */}
          <rect x="120" y="160" width="380" height="200" rx="24" fill="#1B201E" stroke="#FACC15" strokeWidth="4" strokeDasharray="12 8" />
          <text x="310" y="268" textAnchor="middle" fontFamily={FONT_MONO} fontSize="92" fontWeight="900" fill="#FACC15">
            ?
          </text>
          <text x="310" y="328" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#F7F3EA">
            WHERE DOES IT COME FROM?
          </text>

          {/* Arrow 1 */}
          <line x1="510" y1="260" x2="640" y2="260" stroke="#FACC15" strokeWidth="6" />
          <polygon points="632,242 632,278 662,260" fill="#FACC15" />

          {/* Center: Wall St Banks */}
          <rect x="670" y="160" width="340" height="200" rx="24" fill="#1B201E" stroke="#F7F3EA" strokeWidth="3.5" />
          <text x="840" y="246" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#F7F3EA">
            Amex · Chase · Citi
          </text>
          <text x="840" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill="rgba(247,243,234,0.7)">
            CARD ISSUERS
          </text>

          {/* Arrow 2 ($20B+/yr) */}
          <line x1="1020" y1="260" x2="1150" y2="260" stroke="#4ADE80" strokeWidth="6" />
          <polygon points="1142,242 1142,278 1172,260" fill="#4ADE80" />
          {tIn > 0.05 && (
            <g opacity={tIn}>
              <rect x="1010" y="182" width="160" height="48" rx="10" fill="#FACC15" />
              <text x="1090" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#141414">
                $20B+ / YR
              </text>
            </g>
          )}

          {/* Right: Airlines */}
          <rect x="1180" y="160" width="340" height="200" rx="24" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="3.5" />
          <text x="1350" y="246" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
            U.S. Airlines
          </text>
          <text x="1350" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#4ADE80">
            FREE FLIGHTS & LOUNGES
          </text>
        </svg>
      </DarkMarginalStage>
    );
  }

  // SHOT C (41.8s -> 60.5s = FINAL 18.8 SECONDS): Exact YouTube Studio End-Screen Window!
  return (
    <EndScreenBingeBridge
      kicker="NEXT IN EVERYDAY HIDDEN ECONOMICS"
      headline="Hidden Inside Every Grocery Bag"
      bridgeQuestion="Cash shoppers pay a silent checkout markup to fund everyone else's airport lounges."
      nextEpisodeTitle="Who Actually Pays for 'Free' Credit Card Rewards?"
      nextEpisodeTag="EPISODE 02 · CLICK TO WATCH"
      dark
    />
  );
};
