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
  trig,
} from "./MarginalWidePrimitives";

const MEDIA_DIR = "projects/economics/credit-card-rewards/media";

// ============================================================================
// ACT 0: Ccr0Hook — 2 Pure Visual Shots:
//   Shot A: Supermarket Checkout Photo + Thermal Receipt & Cash vs Metal Split
//   Shot B: Centered Nilson Report Primary Filing ($198.25B Swipe Fees)
// ============================================================================
export const Ccr0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fOne = trig(wordTimings, "one", fps, 8.4, 0.25);
  const fTwo = trig(wordTimings, "two", fps, 15.2, 0.25);
  const fThree = trig(wordTimings, "three", fps, 19.7, 0.25);
  const fYet = trig(wordTimings, "Yet", fps, 28.9, 0.2);
  const fNinetyEight = trig(wordTimings, "ninety-eight", fps, 34.3, 0.28);
  const fToll = trig(wordTimings, "toll", fps, 40.4, 0.25);

  if (frame < fYet) {
    const cashIn = appear(frame, fOne, 11);
    const metalIn = appear(frame, fTwo, 11);
    const ptsIn = appear(frame, fThree, 11);

    return (
      <WideMarginalStage
        chapter="00 · $100 CHECKOUT ILLUSION"
        headline="Same $100 Grocery Cart — Two Completely Different Deals"
        yearPill="U.S. CHECKOUT"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/supermarket-grocery-checkout-cashier-1.jpg`}
            caption="AMERICAN SUPERMARKET · $100 CART"
            credit="WALMART CORP · CC BY 2.0"
            width={760}
            height={525}
            tiltDeg={-1.3}
            stampText="SAME SHELF PRICE"
            stampTone="forest"
            progress={appear(frame, 0, 12)}
            durationFrames={fYet}
          />

          {/* Thermal Receipt Header + Visual Cash vs Metal Card Split */}
          <svg width="860" height="530" viewBox="0 0 860 530" style={{ flex: 1, overflow: "visible" }}>
            {/* Top Thermal Receipt Banner */}
            <rect x="20" y="16" width="820" height="106" rx="18" fill="#FFFDF8" stroke={C.ink} strokeWidth="3.5" />
            <text x="56" y="58" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
              GROCERY REGISTER RECEIPT · MILK · EGGS · BREAD
            </text>
            <text x="56" y="98" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.ink}>
              Cart Total Charged
            </text>
            <text x="804" y="96" textAnchor="end" fontFamily={FONT_MONO} fontSize="48" fontWeight="900" fill={C.ink}>
              $100.00
            </text>

            {/* Shopper 1: 5 x $20 Cash */}
            <g opacity={Math.max(0.18, cashIn)}>
              <rect x="20" y="152" width="394" height="352" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
              <text x="52" y="198" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
                SHOPPER 1 · PAPER CASH
              </text>
              {/* Stylized $20 Banknote Icon */}
              <rect x="52" y="222" width="330" height="122" rx="14" fill="#E8F0E8" stroke={C.forest} strokeWidth="3" />
              <circle cx="217" cy="283" r="34" fill="none" stroke={C.forest} strokeWidth="2.5" />
              <text x="72" y="262" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill={C.forest}>
                $20 × 5
              </text>
              <text x="362" y="324" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
                CASH
              </text>

              <line x1="52" y1="374" x2="382" y2="374" stroke={C.border} strokeWidth="2.5" strokeDasharray="6 6" />
              <text x="52" y="418" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.muted}>
                REWARDS EARNED
              </text>
              <text x="52" y="472" fontFamily={FONT_MONO} fontSize="52" fontWeight="900" fill={C.oxblood}>
                $0.00
              </text>
            </g>

            {/* Shopper 2: Heavy Metal Visa Infinite */}
            <g opacity={Math.max(0.18, metalIn)}>
              <rect x="446" y="152" width="394" height="352" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
              <text x="478" y="198" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
                SHOPPER 2 · METAL CARD
              </text>
              {/* Brushed Obsidian Metal Card Vector */}
              <rect x="478" y="222" width="330" height="122" rx="14" fill="#181C1B" stroke={C.ink} strokeWidth="3" />
              <rect x="504" y="256" width="44" height="32" rx="6" fill="#FACC15" />
              <text x="784" y="260" textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                INFINITE 3X
              </text>
              <text x="784" y="324" textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                VISA
              </text>

              <line x1="478" y1="374" x2="808" y2="374" stroke={C.border} strokeWidth="2.5" strokeDasharray="6 6" />
              <text x="478" y="418" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.forest}>
                POINTS & LOUNGE PERKS
              </text>
              <text
                x="478"
                y="472"
                fontFamily={FONT_MONO}
                fontSize="52"
                fontWeight="900"
                fill={C.forest}
                opacity={ptsIn > 0.05 ? ptsIn : 0.25}
              >
                +$3.00
              </text>
            </g>
          </svg>
        </div>
      </WideMarginalStage>
    );
  }

  const docIn = appear(frame, fYet, 12);
  const sweep198 = appear(frame, fNinetyEight, 16);
  const sweepToll = appear(frame, fToll, 16);

  return (
    <WideMarginalStage
      chapter="00 · $100 CHECKOUT ILLUSION"
      headline="2025 Record: $198.25 Billion in U.S. Card Swipe Fees"
      yearPill="NILSON REPORT"
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <PrimaryDocumentExcerpt
          agency="THE NILSON REPORT · MERCHANTS PAYMENTS COALITION"
          formBadge="FY2025 DATA"
          entity="U.S. Payment Card Industry Report"
          filingDate="FULL YEAR 2025"
          sectionTitle="Credit & Debit Card Merchant Swipe Fees"
          width={1220}
          progress={docIn}
          rows={[
            {
              label: "2025 Total U.S. Merchant Swipe Fees",
              value: "$198.25 BILLION",
              highlight: true,
              highlightTone: "yellow",
              highlightProgress: sweep198,
            },
            {
              label: "Hidden Cost Per U.S. Household",
              value: "~$1,200+ / YEAR",
              note: "Baked Into Retail & Grocery Shelf Prices",
              highlight: true,
              highlightTone: "danger",
              highlightProgress: sweepToll,
            },
          ]}
          footnote="SOURCE: THE NILSON REPORT (2026) · MERCHANTS PAYMENTS COALITION ANNUAL SWIPE FEE REPORT"
        />
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: Ccr1SwipeSplit — 2 Pure Open-Canvas Shots:
//   Shot A: $100 Tap Waterfall ($0.20 Processor, $0.15 Visa, $2.15 Bank -> $97.50 Grocer)
//   Shot B: Where the $2.50 Siphon Goes ($2.00 Rewards + $0.50 Bank Profit)
// ============================================================================
export const Ccr1SwipeSplit: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHundred = trig(wordTimings, "hundred-dollar", fps, 6.4, 0.25);
  const fTwenty = trig(wordTimings, "twenty", fps, 19.9, 0.25);
  const fFifteen = trig(wordTimings, "fifteen", fps, 23.6, 0.25);
  const fInterchange = trig(wordTimings, "giant", fps, 28.5, 0.25);
  const fFunds = trig(wordTimings, "funds", fps, 38.7, 0.2);
  const fProfit = trig(wordTimings, "thirty-five", fps, 43.4, 0.25);

  if (frame < fFunds) {
    const pTap = appear(frame, fHundred, 11);
    const pProc = appear(frame, fTwenty, 11);
    const pNet = appear(frame, fFifteen, 11);
    const pBank = appear(frame, fInterchange, 13);

    return (
      <WideMarginalStage
        chapter="01 · THE 2-SECOND SWIPE"
        headline="Behind the Beep: Where $2.50 Vanishes Off a $100 Cart"
        yearPill="PAYMENT ANATOMY"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", flexDirection: "column", gap: 14 }}>
          <svg width="1700" height="600" viewBox="0 0 1700 600" style={{ width: "100%", overflow: "visible" }}>
            <line x1="80" y1="505" x2="1620" y2="505" stroke={C.ink} strokeWidth="4" />

            {/* Col 1: $100 Tapped */}
            <g opacity={Math.max(0.2, pTap)}>
              <rect x="110" y="95" width="220" height="410" rx="16" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
              <text x="220" y="74" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill={C.forest}>
                $100.00
              </text>
              <text x="220" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.ink}>
                Card Tapped
              </text>
            </g>

            {/* Col 2: -$0.20 Terminal Processor */}
            {pProc > 0.01 && (
              <g opacity={pProc}>
                <line x1="330" y1="95" x2="410" y2="95" stroke={C.muted} strokeWidth="2.5" strokeDasharray="6 5" />
                <rect x="410" y="95" width="210" height="46" rx="12" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
                <text x="515" y="76" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill={C.brass}>
                  -$0.20
                </text>
                <text x="515" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.ink}>
                  Processor
                </text>
              </g>
            )}

            {/* Col 3: -$0.15 Visa / MC Rail */}
            {pNet > 0.01 && (
              <g opacity={pNet}>
                <line x1="620" y1="141" x2="700" y2="141" stroke={C.muted} strokeWidth="2.5" strokeDasharray="6 5" />
                <rect x="700" y="141" width="210" height="42" rx="12" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
                <text x="805" y="122" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill={C.brass}>
                  -$0.15
                </text>
                <text x="805" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.ink}>
                  Visa / MC Rail
                </text>
              </g>
            )}

            {/* Col 4: -$2.15 Issuing Bank Interchange (Giant Slice) */}
            {pBank > 0.01 && (
              <g opacity={pBank}>
                <line x1="910" y1="183" x2="990" y2="183" stroke={C.muted} strokeWidth="2.5" strokeDasharray="6 5" />
                <rect x="990" y="183" width="250" height={170 * pBank} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
                <text x="1115" y="164" textAnchor="middle" fontFamily={FONT_MONO} fontSize="36" fontWeight="900" fill={C.oxblood}>
                  -$2.15
                </text>
                <text x="1115" y="276" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
                  INTERCHANGE
                </text>
                <text x="1115" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.oxblood}>
                  Chase / Citi / CapOne
                </text>
              </g>
            )}

            {/* Col 5: $97.50 Net Left for Grocer */}
            {pBank > 0.4 && (
              <g opacity={appear(frame, fInterchange + 12, 12)}>
                <line x1="1240" y1="353" x2="1330" y2="353" stroke={C.muted} strokeWidth="2.5" strokeDasharray="6 5" />
                <rect x="1330" y="353" width="230" height="152" rx="16" fill="#E6EFEA" stroke={C.ink} strokeWidth="3.5" />
                <text x="1445" y="332" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill={C.ink}>
                  $97.50
                </text>
                <text x="1445" y="548" textAnchor="middle" fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={C.ink}>
                  Grocer Receives
                </text>
              </g>
            )}
          </svg>

          <SourceCitationBar
            source="FEDERAL RESERVE PAYMENT STUDY · MERCHANT ACQUIRING FEE SCHEDULE"
            takeaway="86% OF SWIPE FEE GOES TO CARDHOLDER'S BANK"
            takeawayTone="brass"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: How the Bank Splits the Grocer's $2.50
  const bIn = appear(frame, fFunds, 11);
  const profIn = appear(frame, fProfit, 12);

  return (
    <WideMarginalStage
      chapter="01 · THE 2-SECOND SWIPE"
      headline="Your 'Free' $2.00 Perk Comes Straight Out of the Grocer's Till"
      yearPill="BANK REBATE LOOP"
    >
      <div style={{ width: "100%", maxWidth: 1660, display: "flex", flexDirection: "column", gap: 22, opacity: bIn }}>
        <svg width="1660" height="560" viewBox="0 0 1660 560" style={{ width: "100%", overflow: "visible" }}>
          {/* Source Block: -$2.50 Siphoned From Supermarket */}
          <rect x="90" y="175" width="440" height="210" rx="24" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="310" y="242" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
            TAKEN FROM SUPERMARKET
          </text>
          <text x="310" y="324" textAnchor="middle" fontFamily={FONT_MONO} fontSize="72" fontWeight="900" fill="#FFFDF9">
            -$2.50
          </text>

          {/* Branching Pipes */}
          <path d="M 530 250 C 660 250, 700 145, 840 145" fill="none" stroke={C.forest} strokeWidth="7" />
          <polygon points="834,129 834,161 862,145" fill={C.forest} />

          <path
            d="M 530 310 C 660 310, 700 415, 840 415"
            fill="none"
            stroke={C.brass}
            strokeWidth="7"
            opacity={Math.max(0.25, profIn)}
          />
          <polygon points="834,399 834,431 862,415" fill={C.brass} opacity={Math.max(0.25, profIn)} />

          {/* Top Destination: $2.00 Cardholder Points */}
          <rect x="870" y="60" width="690" height="175" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="914" y="118" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
            REBATED TO CARDHOLDER AS 'FREE REWARDS'
          </text>
          <text x="914" y="184" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.ink}>
            Points & Cashback
          </text>
          <text x="1516" y="184" textAnchor="end" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={C.forest}>
            +$2.00
          </text>

          {/* Bottom Destination: +$0.35-$0.50 Net Spread */}
          <g opacity={Math.max(0.2, profIn)}>
            <rect x="870" y="325" width="690" height="175" rx="22" fill={C.forest} stroke={C.ink} strokeWidth="4" />
            <text x="914" y="383" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
              KEPT BY WALL ST. BANK & NETWORKS
            </text>
            <text x="914" y="449" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill="#FFFDF9">
              Risk-Free Net Spread
            </text>
            <text x="1516" y="449" textAnchor="end" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill="#FACC15">
              +$0.50
            </text>
          </g>
        </svg>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: Ccr2GroceryTrap — 2 Open-Canvas Shots:
//   Shot A: Kroger 2.2% Operating Margin vs 2.5%–3.0% 2-Second Card Tap
//   Shot B: Uniform +2.5% Grocery Sticker Price Inflation Gauge
// ============================================================================
export const Ccr2GroceryTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fKroger = trig(wordTimings, "Kroger,", fps, 11.6, 0.25);
  const fTwoTwo = trig(wordTimings, "barely", fps, 23.9, 0.25);
  const fExtract = trig(wordTimings, "extract", fps, 30.0, 0.25);
  const fBound = trig(wordTimings, "Bound", fps, 37.3, 0.2);
  const fRaise = trig(wordTimings, "raise", fps, 45.4, 0.25);

  if (frame < fBound) {
    const krogP = appear(frame, Math.min(fKroger, fTwoTwo), 14);
    const swipeP = appear(frame, fExtract, 14);

    return (
      <WideMarginalStage
        chapter="02 · THE 2.2% GROCERY TRAP"
        headline="Banks Make More Tapping the Milk in 2 Seconds Than Grocers Make Selling It"
        yearPill="KROGER 10-K"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 16 }}>
          <svg width="1680" height="590" viewBox="0 0 1680 590" style={{ width: "100%", overflow: "visible" }}>
            <line x1="180" y1="490" x2="1500" y2="490" stroke={C.ink} strokeWidth="4" />

            {/* Left Bar: Kroger Net Operating Margin (2.2%) */}
            <g opacity={Math.max(0.2, krogP)}>
              <rect
                x="330"
                y={490 - 270 * krogP}
                width="380"
                height={270 * krogP}
                rx="20"
                fill={C.forest}
                stroke={C.ink}
                strokeWidth="4"
              />
              <text x="520" y={468 - 270 * krogP} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.forest}>
                2.2%
              </text>
              <text x="520" y="538" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                Supermarket Margin
              </text>
              <text x="520" y="574" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
                FARMERS · TRUCKS · FRIDGES · CLERKS
              </text>
            </g>

            {/* Right Bar: Premium Rewards Swipe Fee (2.8%) */}
            {swipeP > 0.01 && (
              <g opacity={swipeP}>
                <rect
                  x="970"
                  y={490 - 355 * swipeP}
                  width="380"
                  height={355 * swipeP}
                  rx="20"
                  fill={C.oxblood}
                  stroke={C.ink}
                  strokeWidth="4"
                />
                <text x="1160" y={468 - 355 * swipeP} textAnchor="middle" fontFamily={FONT_MONO} fontSize="58" fontWeight="900" fill={C.oxblood}>
                  2.5%–3.0%
                </text>
                <text x="1160" y="538" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.oxblood}>
                  Rewards Card Swipe Fee
                </text>
                <text x="1160" y="574" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
                  2-SECOND DIGITAL TAP AT REGISTER
                </text>
              </g>
            )}
          </svg>

          <SourceCitationBar
            source="THE KROGER CO. FY2025 FORM 10-K · VISA / MASTERCARD PREMIUM INTERCHANGE TABLES"
            takeaway="CARD SWIPE FEE EXCEEDS GROCER PROFIT"
            takeawayTone="danger"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Uniform Shelf Price Hike Across Every Aisle
  const hikeP = appear(frame, fRaise, 16);
  const items = [
    { name: "1 Gallon Whole Milk", base: 3.90, hiked: 4.00 },
    { name: "1 Dozen Pasture Eggs", base: 4.88, hiked: 5.00 },
    { name: "Weekly Family Cart", base: 97.50, hiked: 100.00 },
  ];

  return (
    <WideMarginalStage
      chapter="02 · THE 2.2% GROCERY TRAP"
      headline="Grocers Bake the 2.5% Card Toll Straight Into Every Sticker Price"
      yearPill="UNIFORM PRICING"
    >
      <div style={{ width: "100%", maxWidth: 1580, display: "flex", flexDirection: "column", gap: 26 }}>
        <svg width="1580" height="540" viewBox="0 0 1580 540" style={{ width: "100%", overflow: "visible" }}>
          {items.map((it, i) => {
            const y = 44 + i * 162;
            const curVal = interpolate(hikeP, [0, 1], [it.base, it.hiked]);
            const extraW = interpolate(hikeP, [0, 1], [0, 145]);
            return (
              <g key={it.name} transform={`translate(60, ${y})`}>
                <rect x="0" y="0" width="1460" height="132" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
                <text x="44" y="78" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
                  {it.name}
                </text>

                {/* Base + Markup Bar (ends at x=1145, leaving 85px+ before $100.00) */}
                <rect x="515" y="42" width="495" height="48" rx="10" fill={C.forest} />
                {hikeP > 0.02 && (
                  <rect x="1000" y="42" width={Math.max(0, extraW)} height="48" rx="10" fill={C.oxblood} />
                )}

                <text
                  x="1416"
                  y="82"
                  textAnchor="end"
                  fontFamily={FONT_MONO}
                  fontSize="44"
                  fontWeight="900"
                  fill={hikeP > 0.3 ? C.oxblood : C.ink}
                >
                  ${curVal.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: Ccr3ReverseCompetition — 2 Visual Shots:
//   Shot A: 3-Step Card Escalator (Classic 1.5% -> Signature 2.1% -> Infinite 2.9%+)
//   Shot B: POS Terminal Photo + Honor-All-Cards Trap Lock
// ============================================================================
export const Ccr3ReverseCompetition: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHigher = trig(wordTimings, "higher.", fps, 11.0, 0.25);
  const fChase = trig(wordTimings, "Chase,", fps, 19.7, 0.25);
  const fClassic = trig(wordTimings, "Classic", fps, 33.6, 0.25);
  const fSig = trig(wordTimings, "Signature,", fps, 36.9, 0.25);
  const fInf = trig(wordTimings, "Infinite", fps, 40.0, 0.25);
  const fUnder = trig(wordTimings, "Under", fps, 46.2, 0.2);
  const fForced = trig(wordTimings, "forced", fps, 52.1, 0.25);

  if (frame < fUnder) {
    const p1 = appear(frame, Math.min(fHigher, fClassic), 12);
    const p2 = appear(frame, fSig, 12);
    const p3 = appear(frame, fInf, 13);
    const bankBanner = appear(frame, fChase, 12);

    const tiers = [
      { name: "Visa Classic", fee: "1.5%", sub: "1990s Standard Plastic", h: 170, color: C.forest, p: Math.max(0.35, p1) },
      { name: "Visa Signature", fee: "2.1%", sub: "2X Points Tier", h: 265, color: C.brass, p: p2 },
      { name: "Metal Visa Infinite", fee: "2.9%+", sub: "Chase Sapphire / VIP Lounge", h: 380, color: C.oxblood, p: p3 },
    ];

    return (
      <WideMarginalStage
        chapter="03 · BACKWARDS COMPETITION"
        headline="Networks Compete for Banks by Hiking Swipe Fees Upward"
        yearPill="REVERSE MARKET"
      >
        <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 14 }}>
          <svg width="1680" height="590" viewBox="0 0 1680 590" style={{ width: "100%", overflow: "visible" }}>
            {/* Top Callout Banner: Networks Woo Chase/CapOne/BofA */}
            {bankBanner > 0.05 && (
              <g opacity={bankBanner}>
                <rect x="260" y="18" width="1160" height="66" rx="33" fill="#FFFDF9" stroke={C.ink} strokeWidth="3" />
                <text x="840" y="60" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.ink}>
                  HIGHER MERCHANT FEE  →  BIGGER CUT FOR CHASE, CAPITAL ONE & CITI
                </text>
              </g>
            )}

            <line x1="160" y1="495" x2="1520" y2="495" stroke={C.ink} strokeWidth="4" />

            {tiers.map((t, idx) => {
              if (t.p <= 0.01) return null;
              const x = 230 + idx * 430;
              const bh = t.h * t.p;
              return (
                <g key={t.name} opacity={t.p}>
                  <rect x={x} y={495 - bh} width="340" height={bh} rx="18" fill={t.color} stroke={C.ink} strokeWidth="4" />
                  <text x={x + 170} y={472 - bh} textAnchor="middle" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill={t.color}>
                    {t.fee}
                  </text>
                  <text x={x + 170} y="538" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill={C.ink}>
                    {t.name}
                  </text>
                  <text x={x + 170} y="572" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.muted}>
                    {t.sub}
                  </text>
                </g>
              );
            })}
          </svg>

          <SourceCitationBar
            source="U.S. SENATE JUDICIARY CREDIT CARD COMPETITION HEARINGS · VISA INTERCHANGE SCHEDULE"
            takeaway="RIVAL NETWORKS BID FEES UPWARD, NOT DOWN"
            takeawayTone="danger"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Honor-All-Cards Rule Lock + Real POS Terminal Photo
  const lockIn = appear(frame, fForced, 12);

  return (
    <WideMarginalStage
      chapter="03 · BACKWARDS COMPETITION"
      headline="'Honor All Cards': Accept One Visa, Accept Every 3% Metal Card"
      yearPill="NETWORK LOCK-IN"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", gap: 48, alignItems: "center" }}>
        <ArchivalPhotoCard
          src={`${MEDIA_DIR}/credit-card-terminal-1.jpg`}
          caption="POINT-OF-SALE TERMINAL · VISA"
          credit="BASILE MORIN · CC BY-SA 4.0"
          width={700}
          height={520}
          tiltDeg={-1.4}
          stampText={lockIn > 0.1 ? "NO OPT-OUT" : undefined}
          stampTone="danger"
          progress={appear(frame, fUnder, 11)}
          durationFrames={300}
        />

        <svg width="880" height="520" viewBox="0 0 880 520" style={{ flex: 1, overflow: "visible" }}>
          {/* Step 1: Store Wants Basic Visa */}
          <rect x="30" y="48" width="820" height="158" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="72" y="102" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
            MERCHANT CONTRACT RULE #1
          </text>
          <text x="72" y="156" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.ink}>
            Accept Basic 1.5% Visa Cards
          </text>
          <rect x="668" y="96" width="144" height="54" rx="27" fill="#E6F3EC" stroke={C.forest} strokeWidth="3" />
          <text x="740" y="131" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
            ✓ YES
          </text>

          {/* Chain Link Connector */}
          <line x1="440" y1="206" x2="440" y2="306" stroke={C.oxblood} strokeWidth="7" />
          <polygon points="420,294 460,294 440,322" fill={C.oxblood} />
          <rect x="315" y="232" width="250" height="44" rx="22" fill={C.ink} />
          <text x="440" y="261" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
            HONOR-ALL-CARDS RULE
          </text>

          {/* Step 2: Forced to Accept 3% Metal Card */}
          <g opacity={Math.max(0.25, lockIn)}>
            <rect x="30" y="324" width="820" height="158" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
            <text x="72" y="378" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
              MANDATORY CONSEQUENCE
            </text>
            <text x="72" y="432" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill="#FFFDF9">
              Must Accept 3% Metal VIP Cards
            </text>
            <rect x="640" y="372" width="172" height="54" rx="27" fill="#141414" />
            <text x="726" y="407" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FACC15">
              FORCED
            </text>
          </g>
        </svg>
      </div>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: Ccr4RobinHood — 2 Shots:
//   Shot A: US $20 Treasury Bill Photo + NBER Working Paper #35067 ($30B/yr)
//   Shot B: Diverging Zero-Line Regressive Transfer Chart (-0.96% vs +$9B to $150K+)
// ============================================================================
export const Ccr4RobinHood: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fReverse = trig(wordTimings, "Reverse", fps, 11.1, 0.25);
  const fNber = trig(wordTimings, "NBER", fps, 25.5, 0.25);
  const fThirty = trig(wordTimings, "thirty", fps, 31.8, 0.28);
  const fNine = trig(wordTimings, "nine", fps, 40.0, 0.2);
  const fParent = trig(wordTimings, "parent", fps, 47.2, 0.25);

  if (frame < fNine) {
    const revStamp = appear(frame, fReverse, 11);
    const nberIn = appear(frame, fNber, 12);
    const sweep30 = appear(frame, fThirty, 16);

    return (
      <WideMarginalStage
        chapter="04 · REVERSE ROBIN HOOD"
        headline="Boston Fed & NBER: A $30 Billion Annual Cash-to-Card Subsidy"
        yearPill="NBER WP #35067"
      >
        <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 44, alignItems: "center" }}>
          <ArchivalPhotoCard
            src={`${MEDIA_DIR}/united-states-twenty-dollar-bill-2.jpg`}
            caption="U.S. $20 FEDERAL RESERVE NOTE"
            credit="U.S. TREASURY · PUBLIC DOMAIN"
            width={720}
            height={470}
            tiltDeg={-1.2}
            stampText={revStamp > 0.1 ? "PAYS THE MARKUP" : undefined}
            stampTone="danger"
            progress={appear(frame, 0, 12)}
            durationFrames={fNine}
          />

          <PrimaryDocumentExcerpt
            agency="NATIONAL BUREAU OF ECONOMIC RESEARCH · BOSTON FED"
            formBadge="APRIL 2026"
            entity="NBER Working Paper #35067"
            filingDate="U.S. RETAIL DATA"
            sectionTitle="Who Pays for Payments? Incidence & Transfers"
            width={910}
            progress={Math.max(0.25, nberIn)}
            rows={[
              {
                label: "Cash & Debit Markup Earned Back",
                value: "$0.00 (0%)",
                highlight: true,
                highlightTone: "danger",
                highlightProgress: revStamp,
              },
              {
                label: "Annual Cash/Debit → Rewards Transfer",
                value: "$30 BILLION / YR",
                note: "Egan, Matvos, Seru, Wang & Yao (2026)",
                highlight: true,
                highlightTone: "yellow",
                highlightProgress: sweep30,
              },
            ]}
            footnote="SOURCE: NBER WORKING PAPER 35067 (2026) · FEDERAL RESERVE BANK OF BOSTON PPDP 10-3"
          />
        </div>
      </WideMarginalStage>
    );
  }

  // SHOT B: Diverging Zero-Line Wealth Transfer Bar Chart
  const upIn = appear(frame, fNine, 14);
  const downIn = appear(frame, fParent, 14);
  const zeroY = 290;

  return (
    <WideMarginalStage
      chapter="04 · REVERSE ROBIN HOOD"
      headline="$9 Billion a Year Flows Upward to $150,000+ Households"
      yearPill="REGRESSIVE FLOW"
    >
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", gap: 14 }}>
        <svg width="1680" height="590" viewBox="0 0 1680 590" style={{ width: "100%", overflow: "visible" }}>
          {/* $0 Neutral Horizon */}
          <line x1="160" y1={zeroY} x2="1520" y2={zeroY} stroke={C.ink} strokeWidth="4.5" />
          <rect x="728" y={zeroY - 22} width="224" height="44" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="3" />
          <text x="840" y={zeroY + 7} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
            $0 NEUTRAL LINE
          </text>

          {/* Left: Cash & Lower-Income Households (Sinking Below $0) */}
          <g opacity={Math.max(0.35, downIn)}>
            <rect
              x="310"
              y={zeroY}
              width="400"
              height={210 * Math.max(0.55, downIn)}
              rx="18"
              fill={C.oxblood}
              stroke={C.ink}
              strokeWidth="4"
            />
            <text
              x="510"
              y={zeroY + 210 * Math.max(0.55, downIn) + 54}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="46"
              fontWeight="900"
              fill={C.oxblood}
            >
              -0.96% / YR
            </text>
            <text x="510" y={zeroY - 56} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
              Cash & Under-$150K Buyers
            </text>
            <text x="510" y={zeroY - 20} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
              PAY HIGHER GROCERY PRICES · $0 PERKS
            </text>
          </g>

          {/* Right: $150,000+ Premium Rewards Households (Rising Above $0) */}
          <g opacity={upIn}>
            <rect
              x="970"
              y={zeroY - 225 * upIn}
              width="400"
              height={225 * upIn}
              rx="18"
              fill={C.forest}
              stroke={C.ink}
              strokeWidth="4"
            />
            <text x="1170" y={zeroY - 225 * upIn - 24} textAnchor="middle" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill={C.forest}>
              +$9B / YR
            </text>
            <text x="1170" y={zeroY + 52} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
              $150,000+ Cardholders
            </text>
            <text x="1170" y={zeroY + 88} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.forest}>
              NET SUBSIDY INTO FLIGHTS & LOUNGES
            </text>
          </g>
        </svg>

        <SourceCitationBar
          source="NBER WORKING PAPER #35067 (APRIL 2026) · HOUSEHOLD INCOME INCIDENCE ESTIMATES"
          takeaway="EQUIVALENT TO A +16% SALES-TAX HIKE ON CASH SHOPPERS"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};
