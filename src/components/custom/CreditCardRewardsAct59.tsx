import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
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
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/credit-card-rewards/media";

// ============================================================================
// ACT 5 (DARK CANVAS): Ccr5EuropeExperiment — 2 Stark Contrast Shots:
//   Shot A: 8.3x Transatlantic Fee Tower ($2.50 U.S. vs $0.30 E.U. Cap)
//   Shot B: 2015 E.U. Rewards Cliff Curve (0.30% Cap -> Free Perks Vanished)
// ============================================================================
export const Ccr5EuropeExperiment: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFifteen = trig(wordTimings, "fifteen,", fps, 13.2, 0.25);
  const fThirty = trig(wordTimings, "thirty", fps, 22.6, 0.25);
  const fEight = trig(wordTimings, "eight", fps, 25.9, 0.25);
  const fAlmost = trig(wordTimings, "Almost", fps, 28.9, 0.2);
  const fEvap = trig(wordTimings, "evaporated.", fps, 37.6, 0.28);
  const fVanished = trig(wordTimings, "vanished.", fps, 48.6, 0.28);

  if (frame < fAlmost) {
    const usIn = appear(frame, 4, 14);
    const euIn = appear(frame, Math.min(fFifteen, fThirty), 14);
    const gapIn = appear(frame, fEight, 12);

    return (
      <DarkMarginalStage
        chapter="05 · THE 0.3% EUROPE PROOF"
        headline="2015 Natural Experiment: Europe Capped Credit Swipe Fees at 0.30%"
        yearPill="EU REG 2015/751"
        variant="ink"
      >
        <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
          <line x1="200" y1="475" x2="1480" y2="475" stroke="rgba(247,243,234,0.35)" strokeWidth="3.5" />

          {/* Left Tower: United States Uncapped ($2.50 on $100 Cart) */}
          <g opacity={usIn}>
            <rect
              x="340"
              y={475 - 350 * usIn}
              width="360"
              height={350 * usIn}
              rx="20"
              fill="#D93829"
              stroke="#141414"
              strokeWidth="4"
            />
            <text x="520" y={450 - 350 * usIn} textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill="#FF6B5B">
              $2.50
            </text>
            <text x="520" y="525" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#F7F3EA">
              United States ($100 Cart)
            </text>
            <text x="520" y="560" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="rgba(247,243,234,0.65)">
              UNCAPPED CREDIT INTERCHANGE (~2.5%)
            </text>
          </g>

          {/* Right Sliver: European Union Capped ($0.30 on $100 Cart) */}
          {euIn > 0.01 && (
            <g opacity={euIn}>
              <rect
                x="980"
                y={475 - 44 * euIn}
                width="360"
                height={44 * euIn}
                rx="12"
                fill="#4ADE80"
                stroke="#141414"
                strokeWidth="3.5"
              />
              <text x="1160" y={450 - 44 * euIn} textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill="#4ADE80">
                $0.30
              </text>
              <text x="1160" y="525" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#F7F3EA">
                European Union ($100 Cart)
              </text>
              <text x="1160" y="560" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="#4ADE80">
                HARD 0.30% LEGAL CAP SINCE 2015
              </text>
            </g>
          )}

          {/* 8.3x Gap Badge */}
          {gapIn > 0.05 && (
            <g opacity={gapIn}>
              <rect x="735" y="210" width="210" height="64" rx="32" fill="#FACC15" />
              <text x="840" y="251" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#141414">
                8.3× LOWER
              </text>
            </g>
          )}
        </svg>
      </DarkMarginalStage>
    );
  }

  // SHOT B: European Rewards Cliff Curve (Pre-2015 -> Post-2015 Evaporation)
  const cliffIn = appear(frame, fAlmost, 16);
  const evapTag = appear(frame, fEvap, 12);
  const punchTag = appear(frame, fVanished - 45, 14);
  const clipW = 1320 * cliffIn;

  return (
    <DarkMarginalStage
      chapter="05 · THE 0.3% EUROPE PROOF"
      headline="Cut the Merchant Swipe Toll — And 'Free' Rewards Vanish Overnight"
      yearPill="LONDON · PARIS · BERLIN"
      variant="ink"
    >
      <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="euCliffClip">
            <rect x="180" y="40" width={clipW} height="480" />
          </clipPath>
        </defs>

        <line x1="180" y1="465" x2="1500" y2="465" stroke="rgba(247,243,234,0.35)" strokeWidth="3.5" />
        {/* 2015 Regulation Vertical Line */}
        <line x1="760" y1="80" x2="760" y2="465" stroke="#FACC15" strokeWidth="3.5" strokeDasharray="10 8" />
        <rect x="630" y="48" width="260" height="46" rx="23" fill="#FACC15" />
        <text x="760" y="78" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#141414">
          DEC 2015 · 0.30% CAP
        </text>

        {/* Rewards Generosity Curve */}
        <g clipPath="url(#euCliffClip)">
          <path
            d="M 180 165 L 745 165 L 835 425 L 1500 432"
            fill="none"
            stroke="#FF5A4E"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <text x="185" y="138" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#F7F3EA">
          PRE-2015: 2% CASHBACK & BONUSES
        </text>

        {evapTag > 0.05 && (
          <g opacity={evapTag}>
            <rect x="930" y="325" width="540" height="70" rx="16" fill="#D93829" />
            <text x="1200" y="369" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
              100K BONUSES & 2% PERKS EVAPORATED
            </text>
          </g>
        )}

        {punchTag > 0.05 && (
          <g opacity={punchTag}>
            <rect x="440" y="505" width="800" height="58" rx="29" fill="#1E2422" stroke="#4ADE80" strokeWidth="3" />
            <text x="840" y="542" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#4ADE80">
              PROOF: MERCHANTS & SHOPPERS FUND 100% OF CARD REWARDS
            </text>
          </g>
        )}
      </svg>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 6 (DARK FOREST CANVAS): Ccr6VisaDuopoly — 2 Shots:
//   Shot A: Visa FY2025 SEC 10-K ($40B Net Revenue, 60% Margin, $0 Credit Risk)
//   Shot B: 4-Bar Operating Margin Skyscraper (Grocer 2.2% vs Apple 31.5% vs Visa 60%)
// ============================================================================
export const Ccr6VisaDuopoly: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fForty = trig(wordTimings, "forty", fps, 12.2, 0.25);
  const fSixty = trig(wordTimings, "sixty", fps, 19.5, 0.25);
  const fZero = trig(wordTimings, "zero", fps, 26.7, 0.25);
  const fCompare = trig(wordTimings, "Compare", fps, 37.1, 0.2);
  const fSuper = trig(wordTimings, "supermarket,", fps, 41.0, 0.25);
  const fRest = trig(wordTimings, "restaurant,", fps, 42.9, 0.25);
  const fApple = trig(wordTimings, "Apple", fps, 44.2, 0.25);

  if (frame < fCompare) {
    const revIn = appear(frame, fForty, 12);
    const marIn = appear(frame, fSixty, 12);
    const riskIn = appear(frame, fZero, 12);

    const cards = [
      { top: "FY2025 NET REVENUE", val: "$40.0B", sub: "329 BILLION TAPS PROCESSED", color: "#F7F3EA", p: Math.max(0.3, revIn) },
      { top: "OPERATING PROFIT MARGIN", val: "~60%", sub: "$20.1B GAAP NET INCOME", color: "#FACC15", p: marIn },
      { top: "BORROWER DEFAULT LOSSES", val: "$0", sub: "ISSUING BANKS EAT UNPAID BILLS", color: "#4ADE80", p: riskIn },
    ];

    return (
      <DarkMarginalStage
        chapter="06 · 60% TOLLBOOTH MARGINS"
        headline="Visa FY2025 Form 10-K: Pure Digital Tollbooth With Zero Credit Risk"
        yearPill="SEC FORM 10-K"
        variant="forest"
      >
        <svg width="1680" height="540" viewBox="0 0 1680 540" style={{ width: "100%", overflow: "visible" }}>
          {cards.map((c, i) => {
            if (c.p <= 0.01) return null;
            const x = 60 + i * 535;
            return (
              <g key={c.top} opacity={c.p}>
                <rect x={x} y="95" width="490" height="350" rx="26" fill="rgba(10, 28, 21, 0.85)" stroke={c.color} strokeWidth="3.5" />
                <text x={x + 245} y="162" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="rgba(247,243,234,0.72)">
                  {c.top}
                </text>
                <text x={x + 245} y="298" textAnchor="middle" fontFamily={FONT_MONO} fontSize="96" fontWeight="900" fill={c.color}>
                  {c.val}
                </text>
                <text x={x + 245} y="388" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="#F7F3EA">
                  {c.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </DarkMarginalStage>
    );
  }

  // SHOT B: 4-Bar Operating Margin Skyscraper Comparison
  const bars = [
    { name: "Supermarket", val: "2.2%", h: 24, color: "#FF6B5B", p: appear(frame, fSuper, 10) },
    { name: "Restaurants", val: "4.5%", h: 46, color: "#F59E0B", p: appear(frame, fRest, 10) },
    { name: "Apple Inc.", val: "31.5%", h: 205, color: "#93C5FD", p: appear(frame, fApple, 11) },
    { name: "Visa Network", val: "60.0%", h: 385, color: "#FACC15", p: appear(frame, fCompare, 13) },
  ];

  return (
    <DarkMarginalStage
      chapter="06 · 60% TOLLBOOTH MARGINS"
      headline="Operating Profit Margin: Physical Retail vs. Payment Tollbooths"
      yearPill="FY2025 10-K DATA"
      variant="forest"
    >
      <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
        <line x1="140" y1="480" x2="1540" y2="480" stroke="rgba(247,243,234,0.35)" strokeWidth="3.5" />

        {bars.map((b, idx) => {
          const p = Math.max(idx === 3 ? b.p : 0, b.p);
          if (p <= 0.01) return null;
          const x = 195 + idx * 340;
          const bh = Math.max(16, b.h * p);
          return (
            <g key={b.name} opacity={p}>
              <rect x={x} y={480 - bh} width="265" height={bh} rx="16" fill={b.color} stroke="#141414" strokeWidth="3.5" />
              <text x={x + 132} y={456 - bh} textAnchor="middle" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={b.color}>
                {b.val}
              </text>
              <text x={x + 132} y="534" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#F7F3EA">
                {b.name}
              </text>
            </g>
          );
        })}
      </svg>
    </DarkMarginalStage>
  );
};

// ============================================================================
// ACT 7: Ccr7DurbinTrap — 2 Open-Canvas Shots:
//   Shot A: 2011 Durbin Amendment Debit Cap (44¢ -> 24¢ Per Tap)
//   Shot B: "Water Around a Dam" Diversion (Free Checking Killed + Credit Boom)
// ============================================================================
export const Ccr7DurbinTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDurbin = trig(wordTimings, "Durbin", fps, 10.2, 0.25);
  const fFortyFour = trig(wordTimings, "forty-four", fps, 15.8, 0.25);
  const fTwentyFour = trig(wordTimings, "twenty-four", fps, 17.5, 0.25);
  const fBanks = trig(wordTimings, "Banks", fps, 20.0, 0.2);
  const fChecking = trig(wordTimings, "checking", fps, 26.1, 0.25);
  const fUncapped = trig(wordTimings, "uncapped", fps, 34.4, 0.25);
  const fNever = trig(wordTimings, "never", fps, 43.9, 0.25);

  if (frame < fBanks) {
    const pOld = appear(frame, Math.min(fDurbin, fFortyFour), 12);
    const pNew = appear(frame, fTwentyFour, 12);

    return (
      <WideMarginalStage
        chapter="07 · THE 2011 DEBIT WHACK-A-MOLE"
        headline="2011 Durbin Amendment: Congress Slashed Debit Swipe Fees in Half"
        yearPill="DODD-FRANK 2011"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 14 }}>
          <svg width="1680" height="590" viewBox="0 0 1680 590" style={{ width: "100%", overflow: "visible" }}>
            <line x1="220" y1="490" x2="1460" y2="490" stroke={C.ink} strokeWidth="4" />

            {/* Pre-2011 Debit Fee: 44¢ */}
            <g opacity={Math.max(0.3, pOld)}>
              <rect x="360" y={490 - 340 * Math.max(0.4, pOld)} width="340" height={340 * Math.max(0.4, pOld)} rx="18" fill={C.brass} stroke={C.ink} strokeWidth="4" />
              <text x="530" y={465 - 340 * Math.max(0.4, pOld)} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.brass}>
                44¢
              </text>
              <text x="530" y="542" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                Pre-2011 Debit Tap
              </text>
            </g>

            {/* Arrow */}
            {pNew > 0.05 && (
              <g opacity={pNew}>
                <line x1="745" y1="330" x2="925" y2="330" stroke={C.forest} strokeWidth="6" />
                <polygon points="917,312 917,348 945,330" fill={C.forest} />
                <rect x="760" y="262" width="160" height="46" rx="23" fill={C.forest} />
                <text x="840" y="293" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                  -45% CAP
                </text>
              </g>
            )}

            {/* Post-2011 Capped Debit Fee: 24¢ */}
            {pNew > 0.01 && (
              <g opacity={pNew}>
                <rect x="980" y={490 - 185 * pNew} width="340" height={185 * pNew} rx="18" fill={C.forest} stroke={C.ink} strokeWidth="4" />
                <text x="1150" y={465 - 185 * pNew} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.forest}>
                  24¢
                </text>
                <text x="1150" y="542" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                  Durbin Capped Debit
                </text>
              </g>
            )}
          </svg>

          <SourceCitationBar
            source="FEDERAL RESERVE REGULATION II (DURBIN AMENDMENT, OCT 2011) · $10B+ ASSET BANKS"
            takeaway="DEBIT CAPPED AT 21¢ + 0.05% — CREDIT CARDS LEFT UNCAPPED"
            takeawayTone="forest"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Water Flowing Around the Dam (2 Escape Channels + Price Sticky Stamp)
  const damIn = appear(frame, fBanks, 11);
  const chkIn = appear(frame, fChecking, 12);
  const crdIn = appear(frame, fUncapped, 12);
  const stkIn = appear(frame, fNever, 12);

  return (
    <WideMarginalStage
      chapter="07 · THE 2011 DEBIT WHACK-A-MOLE"
      headline="Cap One Pipe — And Banks Reroute Billions Into Uncapped Credit Cards"
      yearPill="UNINTENDED BACKFIRE"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 16, opacity: damIn }}>
        <svg width="1680" height="580" viewBox="0 0 1680 580" style={{ width: "100%", overflow: "visible" }}>
          {/* Left Source: Capped Debit Dam */}
          <rect x="80" y="185" width="410" height="175" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="285" y="248" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
            2011 CONGRESSIONAL DAM
          </text>
          <text x="285" y="308" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.ink}>
            Debit Revenue Blocked
          </text>

          {/* Top Reroute Pipe: Kill Free Checking */}
          <g opacity={Math.max(0.2, chkIn)}>
            <path d="M 490 245 C 630 245, 680 125, 830 125" fill="none" stroke={C.oxblood} strokeWidth="6" />
            <polygon points="824,109 824,141 852,125" fill={C.oxblood} />
            <rect x="860" y="45" width="730" height="158" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
            <text x="904" y="102" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
              BANK ESCAPE VALVE #1
            </text>
            <text x="904" y="160" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.ink}>
              Free Checking Accounts Eliminated
            </text>
          </g>

          {/* Bottom Reroute Pipe: Push Uncapped 3% Credit Cards */}
          <g opacity={Math.max(0.2, crdIn)}>
            <path d="M 490 300 C 630 300, 680 395, 830 395" fill="none" stroke={C.brass} strokeWidth="6" />
            <polygon points="824,379 824,411 852,395" fill={C.brass} />
            <rect x="860" y="315" width="730" height="158" rx="22" fill={C.forest} stroke={C.ink} strokeWidth="4" />
            <text x="904" y="372" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
              BANK ESCAPE VALVE #2
            </text>
            <text x="904" y="430" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill="#FFFDF9">
              Push Uncapped 3% Rewards Credit
            </text>
          </g>

          {/* Bottom Verdict Pill */}
          {stkIn > 0.05 && (
            <g opacity={stkIn}>
              <rect x="410" y="508" width="860" height="58" rx="29" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
              <text x="840" y="545" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                RICHMOND FED SURVEY: 77%+ OF RETAILERS NEVER CUT SHELF PRICES
              </text>
            </g>
          )}
        </svg>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 8: Ccr7CostcoRevolt — 2 Visual Shots:
//   Shot A: Costco Warehouse Photo + Firing Amex (-10% of All Amex Cards)
//   Shot B: Swipe Fee Bar Collapse (2.25% Retail -> 0.60% Amex -> ~0.1% Visa)
// ============================================================================
export const Ccr7CostcoRevolt: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fAmex = trig(wordTimings, "American", fps, 12.8, 0.25);
  const fFiring = trig(wordTimings, "firing", fps, 24.4, 0.25);
  const fVisa = trig(wordTimings, "Visa@31", fps, 31.1, 0.2);
  const fVisaSwitch = fVisa > 20 * fps ? fVisa : Math.round(31.0 * fps);
  const fSlash = trig(wordTimings, "slash", fps, 35.6, 0.25);

  if (frame < fVisaSwitch) {
    const amexIn = appear(frame, fAmex, 11);
    const fireIn = appear(frame, fFiring, 12);

    return (
      <WideMarginalStage
        chapter="08 · COSTCO'S CHECKOUT WAR"
        headline="2015: Costco Fired American Express Over Checkout Fees"
        yearPill="COSTCO STANDOFF"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 48, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/costco-wholesale-warehouse-store-1.jpg`}
            caption="COSTCO WHOLESALE · MEMBERS ONLY"
            credit="BASYKES · CC BY 2.0"
            width={760}
            height={520}
            tiltDeg={-1.3}
            stampText={fireIn > 0.1 ? "AMEX DROPPED" : "1 NETWORK ONLY"}
            stampTone={fireIn > 0.1 ? "danger" : "forest"}
            progress={appear(frame, 0, 12)}
            durationFrames={fVisaSwitch}
          />

          <svg width="840" height="520" viewBox="0 0 840 520" style={{ flex: 1, overflow: "visible" }}>
            {/* 1999–2015 Deal Card */}
            <g opacity={Math.max(0.25, amexIn)}>
              <rect x="20" y="52" width="800" height="180" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
              <text x="62" y="108" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
                1999–2015 EXCLUSIVE GATEKEEPER
              </text>
              <text x="62" y="168" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
                Amex Only · ~0.60% Fee
              </text>
              <text x="62" y="206" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
                VISA & MASTERCARD BANNED AT REGISTER
              </text>
            </g>

            {/* 2015 Firing Stamp Card */}
            {fireIn > 0.01 && (
              <g opacity={fireIn}>
                <rect x="20" y="282" width="800" height="190" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="62" y="340" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
                  FEB 2015 RENEWAL SHOWDOWN
                </text>
                <text x="62" y="402" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
                  Costco Walks Away Overnight
                </text>
                <text x="62" y="444" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
                  WIPED OUT ~10% OF ALL AMEX CARDS IN CIRCULATION
                </text>
              </g>
            )}
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Swipe Fee Collapse Bar Chart (2.25% -> 0.60% -> ~0.1% Near Zero)
  const slashP = appear(frame, fSlash, 14);
  const cols = [
    { name: "Typical U.S. Store", val: "2.25%", h: 360, color: C.oxblood, p: 1 },
    { name: "Old Costco Amex", val: "0.60%", h: 105, color: C.brass, p: 1 },
    { name: "Costco Citi / Visa", val: "~0.1%", h: 24, color: C.forest, p: Math.max(0.35, slashP) },
  ];

  return (
    <WideMarginalStage
      chapter="08 · COSTCO'S CHECKOUT WAR"
      headline="Citi & Visa Slashed Costco's Effective Swipe Fee Toward Zero"
      yearPill="NEAR-0% DEAL"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 14 }}>
        <svg width="1680" height="590" viewBox="0 0 1680 590" style={{ width: "100%", overflow: "visible" }}>
          <line x1="180" y1="490" x2="1500" y2="490" stroke={C.ink} strokeWidth="4" />
          {cols.map((c, i) => {
            const x = 230 + i * 430;
            const bh = Math.max(18, c.h * c.p);
            return (
              <g key={c.name} opacity={c.p}>
                <rect x={x} y={490 - bh} width="340" height={bh} rx="16" fill={c.color} stroke={C.ink} strokeWidth="4" />
                <text x={x + 170} y={466 - bh} textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={c.color}>
                  {c.val}
                </text>
                <text x={x + 170} y="542" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill={C.ink}>
                  {c.name}
                </text>
              </g>
            );
          })}
        </svg>

        <SourceCitationBar
          source="BLOOMBERG / INDUSTRY ESTIMATES · COSTCO-CITIGROUP-VISA CO-BRAND AGREEMENT (2016)"
          takeaway="ONLY MEMBERSHIP LEVERAGE BEAT THE SWIPE DUOPOLY"
          takeawayTone="forest"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 9: Ccr8PayoffBridge — 3 Shots + Exact <20s YouTube End-Screen Window:
//   Shot A: POS Terminal Photo + Prisoner's Dilemma Checkout Payoff Matrix
//   Shot B: Dark Mystery Hook ($1.50 Hot Dog + ~0% Margin -> $4.8B Profit?)
//   Shot C (Final 18.0s): EndScreenBingeBridge -> Ep. 3 (Costco)
// ============================================================================
export const Ccr8PayoffBridge: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwice = trig(wordTimings, "twice.", fps, 16.0, 0.25);
  const fTax = trig(wordTimings, "sales", fps, 24.0, 0.25);
  const fWhich = trig(wordTimings, "Which", fps, 28.4, 0.2);
  // "beat@32.65" out of 50.70s total = exact 18.05 seconds (< 20.0s YouTube Studio limit!)
  const fEndScreen = trig(wordTimings, "beat", fps, 32.65, 0.05);

  if (frame < fWhich) {
    const twiceIn = appear(frame, fTwice, 12);
    const taxIn = appear(frame, fTax, 12);

    return (
      <WideMarginalStage
        chapter="09 · THE INVISIBLE TAX"
        headline="The Checkout Prisoner's Dilemma: Refuse a Card, Pay Twice"
        yearPill="$198B HIDDEN TAX"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/credit-card-reader-1.jpg`}
            caption="U.S. REGISTER · BUILT-IN SWIPE TOLL"
            credit="JEEPERSMEDIA · CC BY 2.0"
            width={700}
            height={520}
            tiltDeg={-1.2}
            stampText={taxIn > 0.1 ? "$198B / YR TAX" : undefined}
            stampTone="danger"
            progress={appear(frame, 0, 12)}
            durationFrames={fWhich}
          />

          <svg width="880" height="520" viewBox="0 0 880 520" style={{ flex: 1, overflow: "visible" }}>
            {/* Option 1: Pay With Cash Out of Principle */}
            <rect x="20" y="42" width="840" height="196" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
            <text x="64" y="96" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
              OPTION A · PAY WITH CASH OR DEBIT
            </text>
            <text x="64" y="154" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
              Still Pay +$2.50 Shelf Markup
            </text>
            <text x="64" y="198" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
              EARN $0 BACK · FUND STRANGERS' LOUNGES
            </text>
            <text x="816" y="158" textAnchor="end" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill={C.oxblood}>
              -$2.50
            </text>

            {/* Option 2: Play the Rewards Game */}
            <g opacity={Math.max(0.3, twiceIn)}>
              <rect x="20" y="276" width="840" height="196" rx="22" fill={C.forest} stroke={C.ink} strokeWidth="4" />
              <text x="64" y="330" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
                OPTION B · SWIPE 2%–3% REWARDS CARD
              </text>
              <text x="64" y="388" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
                Claw Back Your Own Markup
              </text>
              <text x="64" y="432" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="#4ADE80">
                DEFENSIVE REBATE INSIDE A RIGGED CHECKOUT
              </text>
              <text x="816" y="392" textAnchor="end" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill="#FACC15">
                ~$0 NET
              </text>
            </g>
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B (28.4s -> 32.65s): Quick Dark Mystery Bridge Into Costco
  if (frame < fEndScreen) {
    const qIn = appear(frame, fWhich, 10);
    return (
      <DarkMarginalStage
        chapter="09 · NEXT MYSTERY"
        headline="How Does Costco Sell Almost Everything at ~0% Profit — And Make $4.8B?"
        yearPill="COSTCO PARADOX"
        variant="ink"
      >
        <svg width="1640" height="500" viewBox="0 0 1640 500" style={{ width: "100%", overflow: "visible", opacity: qIn }}>
          <rect x="110" y="150" width="420" height="200" rx="24" fill="#1B201E" stroke="#F7F3EA" strokeWidth="3.5" />
          <text x="320" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill="#FF6B5B">
            $1.50
          </text>
          <text x="320" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill="#F7F3EA">
            HOT DOG + RAZOR-THIN AISLES
          </text>

          <line x1="540" y1="250" x2="670" y2="250" stroke="#FACC15" strokeWidth="6" />
          <polygon points="662,232 662,268 692,250" fill="#FACC15" />

          <rect x="700" y="150" width="240" height="200" rx="24" fill="#1B201E" stroke="#FACC15" strokeWidth="4" strokeDasharray="12 8" />
          <text x="820" y="275" textAnchor="middle" fontFamily={FONT_MONO} fontSize="92" fontWeight="900" fill="#FACC15">
            ?
          </text>

          <line x1="950" y1="250" x2="1080" y2="250" stroke="#4ADE80" strokeWidth="6" />
          <polygon points="1072,232 1072,268 1102,250" fill="#4ADE80" />

          <rect x="1110" y="150" width="420" height="200" rx="24" fill="#0F3D2E" stroke="#4ADE80" strokeWidth="3.5" />
          <text x="1320" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill="#4ADE80">
            +$4.8B
          </text>
          <text x="1320" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            ANNUAL NET PROFIT
          </text>
        </svg>
      </DarkMarginalStage>
    );
  }

  // SHOT C (Final 18.0s < 20s): YouTube Studio Clickable End-Screen Window
  return (
    <EndScreenBingeBridge
      kicker="NEXT IN EVERYDAY HIDDEN ECONOMICS"
      headline="The Store That Refuses to Profit on Food"
      bridgeQuestion="Costco sells $1.50 hot dogs and razor-thin groceries — yet prints nearly $5 billion a year from one card."
      nextEpisodeTitle="How Costco Sells Groceries at ~0% Profit (And Makes $4.8B)"
      nextEpisodeTag="EPISODE 03 · CLICK TO WATCH"
      dark
    />
  );
};
