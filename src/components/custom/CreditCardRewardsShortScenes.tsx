import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_MONO,
  MarginalSceneProps,
  ShortArchivalPhoto,
  ShortFilingExcerpt,
  ShortMarginalStage,
  appear,
  trig,
} from "./MarginalShortPrimitives";

const MEDIA_DIR = "projects/economics/credit-card-rewards-short/media";

// ============================================================================
// BEAT 1: ShortCcr1Hook — Supermarket Checkout Photo + Filing Excerpt
// ============================================================================
export const ShortCcr1Hook: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 230,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBank = trig(wordTimings, "bank", fps, 4.65, 0.2);
  const fCash = trig(wordTimings, "cash", fps, 8.0, 0.3);

  const filingIn = appear(frame, fBank, 10);
  const cashSweep = appear(frame, fCash, 12);

  return (
    <ShortMarginalStage
      badge="$100 GROCERY PARADOX"
      headline="Your Bank Isn't Paying for Rewards"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/supermarket-grocery-checkout-cashier-1.jpg`}
          caption="U.S. SUPERMARKET · $100 CART"
          credit="WALMART CORP · CC BY 2.0"
          height={445}
          tiltDeg={-1.1}
          stampText="SAME SHELF PRICE"
          stampTone="forest"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />

        {filingIn > 0.01 && (
          <ShortFilingExcerpt
            agency="CHECKOUT INCIDENCE · $100 GROCERY RUN"
            entity="Same Shelf Prices, Two Buyers"
            formBadge="NILSON 2025"
            progress={filingIn}
            rows={[
              {
                label: "Metal Card Tapper",
                value: "+$3.00 Travel Perks",
                highlight: true,
                highlightTone: "yellow",
                highlightProgress: filingIn,
              },
              {
                label: "Cash Buyer Behind You",
                value: "$0 Back (Pays Markup)",
                highlight: true,
                highlightTone: "danger",
                highlightProgress: cashSweep,
              },
            ]}
          />
        )}
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortCcr2Split — Open-Canvas Vertical Margin vs. Swipe Fee Bars
// ============================================================================
export const ShortCcr2Split: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwoFifty = trig(wordTimings, "two", fps, 3.07, 0.25);
  const fMargin = trig(wordTimings, "two-point-two-percent", fps, 7.6, 0.25);
  const fBake = trig(wordTimings, "bake", fps, 10.3, 0.25);

  const pSwipe = appear(frame, fTwoFifty, 12);
  const pGroc = appear(frame, fMargin, 12);
  const pBake = appear(frame, fBake, 12);

  return (
    <ShortMarginalStage
      badge="BEHIND THE REGISTER"
      headline="$2.50 Swipe Toll vs. 2.2% Grocer Profit"
      subline="$100 Grocery Cart Unit Economics"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1020" viewBox="0 0 942 1020" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <line x1="60" y1="690" x2="882" y2="690" stroke={C.ink} strokeWidth="5" />

        {/* Left Column: $2.50 / 2.5% Swipe Toll */}
        {pSwipe > 0.01 && (
          <g opacity={pSwipe}>
            <rect
              x="120"
              y={690 - 460 * pSwipe}
              width="290"
              height={460 * pSwipe}
              rx="20"
              fill={C.oxblood}
              stroke={C.ink}
              strokeWidth="4.5"
            />
            <text x="265" y={662 - 460 * pSwipe} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.oxblood}>
              $2.50
            </text>
            <text x="265" y="750" textAnchor="middle" fontFamily={FONT_BODY} fontSize="32" fontWeight="900" fill={C.ink}>
              Card Swipe Fee
            </text>
            <text x="265" y="792" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill={C.muted}>
              2-SECOND TAP (2.5%)
            </text>
          </g>
        )}

        {/* Right Column: $2.20 / 2.2% Supermarket Margin */}
        {pGroc > 0.01 && (
          <g opacity={pGroc}>
            <rect
              x="532"
              y={690 - 395 * pGroc}
              width="290"
              height={395 * pGroc}
              rx="20"
              fill={C.forest}
              stroke={C.ink}
              strokeWidth="4.5"
            />
            <text x="677" y={662 - 395 * pGroc} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.forest}>
              2.2%
            </text>
            <text x="677" y="750" textAnchor="middle" fontFamily={FONT_BODY} fontSize="32" fontWeight="900" fill={C.ink}>
              Grocer Profit
            </text>
            <text x="677" y="792" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill={C.muted}>
              FARMS · TRUCKS · STAFF
            </text>
          </g>
        )}

        {/* Bottom Consequence Banner */}
        {pBake > 0.02 && (
          <g opacity={pBake}>
            <rect x="96" y="852" width="750" height="96" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
            <text x="471" y="912" textAnchor="middle" fontFamily={FONT_MONO} fontSize="32" fontWeight="900" fill="#FACC15">
              +2.5% BAKED INTO EVERY STICKER
            </text>
          </g>
        )}
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortCcr3Twist — DARK STAGE: $20 Bill + $30B NBER & U.S. vs E.U. Cap
// ============================================================================
export const ShortCcr3Twist: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 360,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThirty = trig(wordTimings, "thirty", fps, 3.78, 0.25);
  const fEurope = trig(wordTimings, "Europe", fps, 8.97, 0.25);
  const fVanished = trig(wordTimings, "vanished", fps, 12.9, 0.25);

  const p30 = appear(frame, fThirty, 12);
  const pEu = appear(frame, fEurope, 12);
  const pVan = appear(frame, fVanished, 10);

  return (
    <ShortMarginalStage
      dark
      badge="NBER 2026 & EUROPE PROOF"
      headline="$30B/Yr Reverse Robin Hood"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/united-states-twenty-dollar-bill-2.jpg`}
          caption="U.S. $20 NOTE · SUBSIDIZES REWARDS"
          credit="U.S. TREASURY · PUBLIC DOMAIN"
          height={370}
          tiltDeg={1.0}
          stampText={p30 > 0.1 ? "$30B / YR TRANSFER" : "CASH SHOPPER"}
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />

        {/* Dark U.S. 2.5% vs E.U. 0.3% Cap Comparison */}
        <div
          style={{
            backgroundColor: "#1B201E",
            border: "3px solid rgba(247,243,234,0.24)",
            borderRadius: 22,
            padding: "26px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 900,
              color: "#FACC15",
              letterSpacing: "0.08em",
            }}
          >
            {pVan > 0.1 ? "0.30% CAP → FREE PERKS VANISHED" : "SWIPE FEE ON $100 CART: U.S. VS EUROPE"}
          </div>

          <div
            style={{
              height: 330,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              gap: 36,
              borderBottom: "3px solid rgba(247,243,234,0.25)",
            }}
          >
            {/* U.S. $2.50 */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.max(0.35, p30) }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 52, fontWeight: 900, color: "#F87171", marginBottom: 8 }}>
                $2.50
              </div>
              <div
                style={{
                  width: "100%",
                  height: Math.max(12, 225 * Math.max(0.45, p30)),
                  backgroundColor: "#DC2626",
                  borderRadius: "16px 16px 0 0",
                  border: "3px solid #FFFDF9",
                }}
              />
            </div>

            {/* Europe $0.30 Cap */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", opacity: pEu }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 52, fontWeight: 900, color: "#4ADE80", marginBottom: 8 }}>
                $0.30
              </div>
              <div
                style={{
                  width: "100%",
                  height: Math.max(10, 32 * pEu),
                  backgroundColor: "#4ADE80",
                  borderRadius: "12px 12px 0 0",
                  border: "3px solid #FFFDF9",
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-around", gap: 36, textAlign: "center" }}>
            <div style={{ flex: 1, fontSize: 24, fontWeight: 800, color: "#FCA5A5" }}>U.S. Uncapped</div>
            <div style={{ flex: 1, fontSize: 24, fontWeight: 800, color: "#4ADE80", opacity: pEu }}>E.U. 0.3% Cap</div>
          </div>
        </div>
      </div>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 4: ShortCcr4Loop — POS Terminal + $198B Hidden Tax -> Seamless Loop
// ============================================================================
export const ShortCcr4Loop: React.FC<MarginalSceneProps> = ({
  wordTimings,
  durationFrames = 235,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFund = trig(wordTimings, "fund", fps, 3.24, 0.25);
  const fTax = trig(wordTimings, "hidden", fps, 7.1, 0.25);

  const pCards = appear(frame, fFund, 11);
  const pTax = appear(frame, fTax, 10);

  return (
    <ShortMarginalStage
      badge="PRISONER'S DILEMMA"
      headline="A $198B Hidden Checkout Tax"
      wordTimings={wordTimings}
    >
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", gap: 20, opacity: Math.max(0.35, pCards) }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFDF9",
              border: `3.5px solid ${C.oxblood}`,
              borderRadius: 20,
              padding: "20px 18px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood }}>PAY CASH</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: C.ink, margin: "4px 0" }}>
              -$2.50
            </div>
            <div style={{ fontSize: 20, color: C.muted, fontWeight: 700 }}>Fund others' flights</div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: C.forest,
              border: `3.5px solid ${C.ink}`,
              borderRadius: 20,
              padding: "20px 18px",
              textAlign: "center",
              color: "#FFFDF9",
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: "#FACC15" }}>SWIPE CARD</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: "#FACC15", margin: "4px 0" }}>
              ~$0 NET
            </div>
            <div style={{ fontSize: 20, color: "rgba(255,253,249,0.88)", fontWeight: 700 }}>Claw markup back</div>
          </div>
        </div>

        <ShortArchivalPhoto
          src={`${MEDIA_DIR}/credit-card-terminal-1.jpg`}
          caption="NILSON 2025 · $198.2B SWIPE TOLL"
          credit="BASILE MORIN · CC BY-SA 4.0"
          height={450}
          tiltDeg={-1.0}
          stampText={pTax > 0.1 ? "$198B / YR TAX" : "BUILT INTO PRICES"}
          stampTone="danger"
          progress={appear(frame, 0, 10)}
          durationFrames={durationFrames}
        />
      </div>
    </ShortMarginalStage>
  );
};
