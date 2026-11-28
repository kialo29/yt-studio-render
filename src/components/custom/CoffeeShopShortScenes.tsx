import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  ShortMarginalStage,
  clamp01,
  shortPop,
  trig,
} from "./MarginalShortPrimitives";

// ============================================================================
// BEAT 1: ShortCof1Hook — Giant Illustrated $6 Latte Cup -> Tiny 45¢ Coin
// Zero tables, zero reading walls: one unmistakable visual contrast.
// ============================================================================
export const ShortCof1Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fIngredients = trig(wordTimings, "one-thirty", fps, 1.5, 0.18);
  const fProfit = trig(wordTimings, "forty-five cents", fps, 5.1, 0.2);
  const fPromise = trig(wordTimings, "next forty-five", fps, 6.9, 0.2);

  const cupIn = shortPop(frame, 0, fps, 150);
  const ingIn = shortPop(frame, fIngredients, fps, 160);
  const profitIn = shortPop(frame, fProfit, fps, 165);
  const promiseIn = shortPop(frame, fPromise, fps, 160);

  // Gentle alive steam wave
  const wave1 = Math.sin(frame * 0.14) * 8;
  const wave2 = Math.cos(frame * 0.12 + 1.2) * 8;

  // Liquid reveal: upper 78% fades to hollow "?" zone when "$1.30" hits
  const upperFillOpacity = interpolate(clamp01(ingIn), [0, 1], [1, 0.12]);
  const cutReveal = clamp01(ingIn);

  return (
    <ShortMarginalStage
      badge="THE $6 LATTE PARADOX"
      headline="Where Does Your $6 Latte Go?"
      wordTimings={wordTimings}
    >
      <svg
        width="942"
        height="1080"
        viewBox="0 0 942 1080"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <defs>
          {/* Tapered cup body clip path */}
          <clipPath id="shortLatteCupClip">
            <polygon points="175,155 525,155 472,665 228,665" />
          </clipPath>
        </defs>

        {/* Subtle editorial halo behind cup */}
        <circle
          cx="350"
          cy="415"
          r="275"
          fill="#EDE6D6"
          opacity={0.75 * clamp01(cupIn)}
        />

        {/* Animated Steam Wisps above lid */}
        <g opacity={0.65 * clamp01(cupIn)}>
          <path
            d={`M ${265 + wave1 * 0.5} 88 Q ${248 - wave1} 54 ${272 + wave2 * 0.6} 22`}
            fill="none"
            stroke={C.brass}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={`M ${350 - wave2 * 0.5} 82 Q ${368 + wave1} 46 ${346 - wave1 * 0.5} 12`}
            fill="none"
            stroke={C.forest}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={`M ${435 + wave2 * 0.5} 88 Q ${418 - wave2} 54 ${442 + wave1 * 0.6} 22`}
            fill="none"
            stroke={C.brass}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>

        {/* GIANT ILLUSTRATED $6 LATTE CUP */}
        <g
          transform={`translate(0, ${interpolate(clamp01(cupIn), [0, 1], [30, 0]).toFixed(1)})`}
          opacity={Math.max(0.2, clamp01(cupIn))}
        >
          {/* Ground shadow */}
          <ellipse cx="350" cy="680" rx="145" ry="18" fill="rgba(20,20,20,0.14)" />

          {/* Cup paper background */}
          <polygon
            points="175,155 525,155 472,665 228,665"
            fill="#FFFDF9"
            stroke={C.ink}
            strokeWidth="7"
            strokeLinejoin="round"
          />

          {/* Clipped interior fills */}
          <g clipPath="url(#shortLatteCupClip)">
            {/* Full latte fill that ghosts out to reveal how empty the cost is */}
            <rect
              x="160"
              y="155"
              width="380"
              height="398"
              fill="#DFC49D"
              opacity={upperFillOpacity}
            />
            {/* Subtle diagonal hatch lines in the hollow 78% mystery space */}
            {cutReveal > 0.05 && (
              <g opacity={0.28 * cutReveal}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <line
                    key={i}
                    x1={140 + i * 52}
                    y1={140}
                    x2={40 + i * 52}
                    y2={560}
                    stroke={C.brass}
                    strokeWidth="3"
                  />
                ))}
              </g>
            )}

            {/* Bottom 22% Actual Ingredients ($1.30) — y: 553..665 (112px of 510px = 22%) */}
            <rect
              x="160"
              y={interpolate(cutReveal, [0, 1], [665, 553])}
              width="380"
              height={interpolate(cutReveal, [0, 1], [0, 118])}
              fill={C.forest}
            />
            {/* Crisp cut line at 22% mark */}
            {cutReveal > 0.05 && (
              <line
                x1="160"
                y1="553"
                x2="540"
                y2="553"
                stroke={C.ink}
                strokeWidth="5"
                strokeDasharray="12 8"
                opacity={cutReveal}
              />
            )}
          </g>

          {/* Bold Sleeve on Cup with huge "$6" */}
          <polygon
            points="192,298 508,298 492,456 208,456"
            fill={C.brass}
            stroke={C.ink}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <text
            x="350"
            y="412"
            textAnchor="middle"
            fontFamily={FONT_DISPLAY}
            fontSize="118"
            fontWeight="900"
            fill={C.ink}
          >
            $6
          </text>

          {/* Re-stroke cup body edge cleanly over fills */}
          <polygon
            points="175,155 525,155 472,665 228,665"
            fill="none"
            stroke={C.ink}
            strokeWidth="7"
            strokeLinejoin="round"
          />

          {/* Bold Takeaway Lid */}
          <rect
            x="154"
            y="122"
            width="392"
            height="36"
            rx="12"
            fill="#FFFDF9"
            stroke={C.ink}
            strokeWidth="7"
          />
          <path
            d="M 184 122 L 204 94 L 496 94 L 516 122 Z"
            fill="#F7F3EA"
            stroke={C.ink}
            strokeWidth="7"
            strokeLinejoin="round"
          />
        </g>

        {/* RIGHT-SIDE CALLOUTS (Minimal words, huge numbers, clean leader brackets) */}
        {/* Upper 78% Mystery Bracket */}
        <g
          opacity={cutReveal}
          transform={`translate(${interpolate(cutReveal, [0, 1], [24, 0]).toFixed(1)}, 0)`}
        >
          <path
            d="M 548 165 L 580 165 L 580 542 L 548 542"
            fill="none"
            stroke={C.brass}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="580" y1="354" x2="616" y2="354" stroke={C.brass} strokeWidth="5" strokeLinecap="round" />
          <text
            x="634"
            y="344"
            fontFamily={FONT_DISPLAY}
            fontSize="72"
            fontWeight="900"
            fill={C.brass}
          >
            $4.70 ?
          </text>
          <text
            x="636"
            y="388"
            fontFamily={FONT_MONO}
            fontSize="24"
            fontWeight="900"
            fill={C.muted}
            letterSpacing="0.06em"
          >
            WHERE DOES IT GO?
          </text>
        </g>

        {/* Lower 22% Ingredients Callout */}
        <g
          opacity={cutReveal}
          transform={`translate(${interpolate(cutReveal, [0, 1], [24, 0]).toFixed(1)}, 0)`}
        >
          <line
            x1="504"
            y1="610"
            x2="616"
            y2="610"
            stroke={C.forest}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="504" cy="610" r="8" fill={C.forest} stroke={C.ink} strokeWidth="3" />
          <text
            x="634"
            y="604"
            fontFamily={FONT_DISPLAY}
            fontSize="74"
            fontWeight="900"
            fill={C.forest}
          >
            $1.30
          </text>
          <text
            x="636"
            y="646"
            fontFamily={FONT_MONO}
            fontSize="24"
            fontWeight="900"
            fill={C.forest}
            letterSpacing="0.06em"
          >
            BEANS · MILK · CUP
          </text>
        </g>

        {/* DRAMATIC DROP ARROW -> TINY 45¢ COIN CONTRAST */}
        <g opacity={clamp01(profitIn)}>
          <line
            x1="350"
            y1="700"
            x2="350"
            y2={interpolate(clamp01(profitIn), [0, 1], [705, 766])}
            stroke={C.oxblood}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 332 750 L 350 772 L 368 750"
            fill="none"
            stroke={C.oxblood}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Single Gleaming Coin + Giant 45¢ Visual Payoff */}
        <g
          opacity={Math.max(0.08, clamp01(profitIn))}
          transform={`translate(0, ${interpolate(clamp01(profitIn), [0, 1], [32, 0]).toFixed(1)})`}
        >
          {/* Coin silhouette (dramatically small vs giant $6 cup!) */}
          <circle
            cx="265"
            cy="875"
            r="72"
            fill={C.oxblood}
            stroke={C.ink}
            strokeWidth="6"
          />
          <circle
            cx="265"
            cy="875"
            r="56"
            fill="none"
            stroke="rgba(255,253,249,0.55)"
            strokeWidth="3.5"
            strokeDasharray="8 6"
          />
          <text
            x="265"
            y="898"
            textAnchor="middle"
            fontFamily={FONT_DISPLAY}
            fontSize="74"
            fontWeight="900"
            fill="#FFFDF9"
          >
            ¢
          </text>

          {/* Huge stark readout beside coin */}
          <text
            x="375"
            y="882"
            fontFamily={FONT_DISPLAY}
            fontSize="112"
            fontWeight="900"
            fill={C.oxblood}
          >
            45¢
          </text>
          <text
            x="380"
            y="928"
            fontFamily={FONT_MONO}
            fontSize="27"
            fontWeight="900"
            fill={C.ink}
            letterSpacing="0.08em"
          >
            PROFIT THE CAFE KEEPS
          </text>
        </g>

        {/* Clean Minimal Promise Pill */}
        <g
          opacity={clamp01(promiseIn)}
          transform={`translate(0, ${interpolate(clamp01(promiseIn), [0, 1], [18, 0]).toFixed(1)})`}
        >
          <rect
            x="176"
            y="988"
            width="590"
            height="72"
            rx="36"
            fill={C.ink}
            stroke={C.brass}
            strokeWidth="4"
          />
          <text
            x="456"
            y="1034"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="26"
            fontWeight="900"
            fill="#FEF3C7"
            letterSpacing="0.08em"
          >
            45-SECOND BREAKDOWN
          </text>
          <path
            d="M 692 1016 L 706 1030 L 720 1016"
            fill="none"
            stroke={C.brass}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortCof2Waterfall — Animated Waterfall Staircase Graph ($6 -> 45¢)
// Pure Economist / Vox visual height storytelling. Zero tables!
// ============================================================================
export const ShortCof2Waterfall: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStart = trig(wordTimings, "six dollars", fps, 0.2, 0.15);
  const fCup = trig(wordTimings, "one-thirty", fps, 1.8, 0.2);
  const fLabor = trig(wordTimings, "two dollars", fps, 6.2, 0.22);
  const fRent = trig(wordTimings, "eighty-five", fps, 11.4, 0.22);
  const fFees = trig(wordTimings, "card fees", fps, 14.0, 0.22);
  const fProfit = trig(wordTimings, "forty-five cents", fps, 19.2, 0.22);

  const startIn = shortPop(frame, fStart, fps, 160);
  const cupIn = shortPop(frame, fCup, fps, 155);
  const laborIn = shortPop(frame, fLabor, fps, 155);
  const rentIn = shortPop(frame, fRent, fps, 155);
  const feesIn = shortPop(frame, fFees, fps, 155);
  const profitIn = shortPop(frame, fProfit, fps, 160);

  // Chart coordinate system: baseline $0 at y=855, $6 at y=165 -> 115px per dollar
  const baseY = 855;
  const pxPerDollar = 115;
  const yOf = (dollars: number) => baseY - dollars * pxPerDollar;

  // Live remaining dollar balance & single concise active spotlight caption
  let remaining = "$6.00";
  let remainingColor: string = C.ink;
  let activeCaption = "Start at the $6.00 menu price";
  let activeTone: string = C.ink;

  if (frame >= fProfit) {
    remaining = "45¢";
    remainingColor = C.forest;
    activeCaption = "Owner keeps literally 45¢ (7.5%)";
    activeTone = C.forest;
  } else if (frame >= fFees) {
    remaining = "$0.45";
    remainingColor = C.slate;
    activeCaption = "Card fees, waste & $20K machine loans";
    activeTone = C.slate;
  } else if (frame >= fRent) {
    remaining = "$1.75";
    remainingColor = C.brass;
    activeCaption = "Prime street corner rent & power";
    activeTone = C.brass;
  } else if (frame >= fLabor) {
    remaining = "$2.60";
    remainingColor = C.oxblood;
    activeCaption = "#1 Cost: Barista wages & payroll taxes";
    activeTone = C.oxblood;
  } else if (frame >= fCup) {
    remaining = "$4.70";
    remainingColor = C.forest;
    activeCaption = "Beans, milk & takeaway cup";
    activeTone = C.forest;
  }

  // Column x positions (6 bars across x=106..918, width=110, gap=28)
  const colW = 110;
  const cols = [106, 244, 382, 520, 658, 796];

  // Animated heights
  const hStart = 6.0 * pxPerDollar * clamp01(startIn);
  const hCup = 1.3 * pxPerDollar * clamp01(cupIn);
  const hLabor = 2.1 * pxPerDollar * clamp01(laborIn);
  const hRent = 0.85 * pxPerDollar * clamp01(rentIn);
  const hFees = 1.3 * pxPerDollar * clamp01(feesIn);
  const hProfit = 0.45 * pxPerDollar * clamp01(profitIn);

  return (
    <ShortMarginalStage
      badge="LIVE $6.00 BREAKDOWN"
      headline="Where Every Dollar Goes"
      wordTimings={wordTimings}
    >
      <svg
        width="942"
        height="1080"
        viewBox="0 0 942 1080"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        {/* Clean Live Counter Header (no heavy box!) */}
        <text
          x="104"
          y="58"
          fontFamily={FONT_MONO}
          fontSize="24"
          fontWeight="900"
          fill={C.muted}
          letterSpacing="0.08em"
        >
          LEFT FROM $6.00
        </text>
        <text
          x="908"
          y="72"
          textAnchor="end"
          fontFamily={FONT_DISPLAY}
          fontSize="82"
          fontWeight="900"
          fill={remainingColor}
        >
          {remaining}
        </text>
        <line x1="104" y1="96" x2="912" y2="96" stroke="rgba(20,20,20,0.14)" strokeWidth="3" />

        {/* Horizontal Y-Axis Gridlines ($0, $2, $4, $6) */}
        {[0, 2, 4, 6].map((val) => {
          const y = yOf(val);
          return (
            <g key={val}>
              <line
                x1="88"
                y1={y}
                x2="922"
                y2={y}
                stroke={val === 0 ? C.ink : "rgba(20,20,20,0.16)"}
                strokeWidth={val === 0 ? 5 : 2.5}
                strokeDasharray={val === 0 ? undefined : "10 8"}
              />
              <text
                x="72"
                y={y + 9}
                textAnchor="end"
                fontFamily={FONT_MONO}
                fontSize="26"
                fontWeight="900"
                fill={val === 0 ? C.ink : C.muted}
              >
                ${val}
              </text>
            </g>
          );
        })}

        {/* WATERFALL STEP CONNECTOR DASHED LINES */}
        {cupIn > 0.1 && (
          <line
            x1={cols[0] + colW}
            y1={yOf(6.0)}
            x2={cols[1]}
            y2={yOf(6.0)}
            stroke={C.ink}
            strokeWidth="3"
            strokeDasharray="6 6"
            opacity={clamp01(cupIn)}
          />
        )}
        {laborIn > 0.1 && (
          <line
            x1={cols[1] + colW}
            y1={yOf(4.7)}
            x2={cols[2]}
            y2={yOf(4.7)}
            stroke={C.ink}
            strokeWidth="3"
            strokeDasharray="6 6"
            opacity={clamp01(laborIn)}
          />
        )}
        {rentIn > 0.1 && (
          <line
            x1={cols[2] + colW}
            y1={yOf(2.6)}
            x2={cols[3]}
            y2={yOf(2.6)}
            stroke={C.ink}
            strokeWidth="3"
            strokeDasharray="6 6"
            opacity={clamp01(rentIn)}
          />
        )}
        {feesIn > 0.1 && (
          <line
            x1={cols[3] + colW}
            y1={yOf(1.75)}
            x2={cols[4]}
            y2={yOf(1.75)}
            stroke={C.ink}
            strokeWidth="3"
            strokeDasharray="6 6"
            opacity={clamp01(feesIn)}
          />
        )}
        {profitIn > 0.1 && (
          <line
            x1={cols[4] + colW}
            y1={yOf(0.45)}
            x2={cols[5]}
            y2={yOf(0.45)}
            stroke={C.forest}
            strokeWidth="3.5"
            strokeDasharray="6 6"
            opacity={clamp01(profitIn)}
          />
        )}

        {/* COL 0: $6.00 STARTING TOWER */}
        <g>
          <rect
            x={cols[0]}
            y={baseY - hStart}
            width={colW}
            height={hStart}
            rx="14"
            fill={C.ink}
            stroke={C.ink}
            strokeWidth="4"
          />
          <text
            x={cols[0] + colW / 2}
            y={yOf(6.0) - 18}
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="30"
            fontWeight="900"
            fill={C.ink}
            opacity={clamp01(startIn)}
          >
            $6.00
          </text>
          <text
            x={cols[0] + colW / 2}
            y={baseY + 42}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="25"
            fontWeight="800"
            fill={C.ink}
          >
            Price
          </text>
        </g>

        {/* COL 1: -$1.30 BEANS, MILK & CUP */}
        <g>
          {cupIn > 0.02 && (
            <rect
              x={cols[1]}
              y={yOf(6.0)}
              width={colW}
              height={Math.max(4, hCup)}
              rx="14"
              fill={C.forest}
              stroke={C.ink}
              strokeWidth="4"
              opacity={clamp01(cupIn)}
            />
          )}
          {cupIn > 0.25 && (
            <text
              x={cols[1] + colW / 2}
              y={yOf(6.0) + hCup / 2 + 9}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="23"
              fontWeight="900"
              fill="#FFFDF9"
            >
              −$1.30
            </text>
          )}
          <text
            x={cols[1] + colW / 2}
            y={baseY + 42}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="25"
            fontWeight="800"
            fill={C.forest}
            opacity={Math.max(0.28, clamp01(cupIn))}
          >
            Cup
          </text>
        </g>

        {/* COL 2: -$2.10 BARISTA STAFF (BIGGEST DROP!) */}
        <g>
          {laborIn > 0.02 && (
            <rect
              x={cols[2]}
              y={yOf(4.7)}
              width={colW}
              height={Math.max(4, hLabor)}
              rx="14"
              fill={C.oxblood}
              stroke={C.ink}
              strokeWidth="4.5"
              opacity={clamp01(laborIn)}
            />
          )}
          {laborIn > 0.25 && (
            <>
              <rect
                x={cols[2] + 13}
                y={yOf(4.7) + 26}
                width={colW - 26}
                height="34"
                rx="17"
                fill="rgba(20,20,20,0.34)"
              />
              <text
                x={cols[2] + colW / 2}
                y={yOf(4.7) + 49}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="18"
                fontWeight="900"
                fill="#FEF3C7"
              >
                #1 COST
              </text>
              <text
                x={cols[2] + colW / 2}
                y={yOf(4.7) + hLabor * 0.62}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="24"
                fontWeight="900"
                fill="#FFFDF9"
              >
                −$2.10
              </text>
            </>
          )}
          <text
            x={cols[2] + colW / 2}
            y={baseY + 42}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="25"
            fontWeight="900"
            fill={C.oxblood}
            opacity={Math.max(0.28, clamp01(laborIn))}
          >
            Staff
          </text>
        </g>

        {/* COL 3: -$0.85 RENT & POWER */}
        <g>
          {rentIn > 0.02 && (
            <rect
              x={cols[3]}
              y={yOf(2.6)}
              width={colW}
              height={Math.max(4, hRent)}
              rx="14"
              fill={C.brass}
              stroke={C.ink}
              strokeWidth="4"
              opacity={clamp01(rentIn)}
            />
          )}
          {rentIn > 0.25 && (
            <text
              x={cols[3] + colW / 2}
              y={yOf(2.6) + hRent / 2 + 9}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="23"
              fontWeight="900"
              fill="#FFFDF9"
            >
              −$0.85
            </text>
          )}
          <text
            x={cols[3] + colW / 2}
            y={baseY + 42}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="25"
            fontWeight="800"
            fill={C.brass}
            opacity={Math.max(0.28, clamp01(rentIn))}
          >
            Rent
          </text>
        </g>

        {/* COL 4: -$1.30 CARD FEES, WASTE & GEAR */}
        <g>
          {feesIn > 0.02 && (
            <rect
              x={cols[4]}
              y={yOf(1.75)}
              width={colW}
              height={Math.max(4, hFees)}
              rx="14"
              fill={C.slate}
              stroke={C.ink}
              strokeWidth="4"
              opacity={clamp01(feesIn)}
            />
          )}
          {feesIn > 0.25 && (
            <text
              x={cols[4] + colW / 2}
              y={yOf(1.75) + hFees / 2 + 9}
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="23"
              fontWeight="900"
              fill="#FFFDF9"
            >
              −$1.30
            </text>
          )}
          <text
            x={cols[4] + colW / 2}
            y={baseY + 42}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="25"
            fontWeight="800"
            fill={C.slate}
            opacity={Math.max(0.28, clamp01(feesIn))}
          >
            Fees+
          </text>
        </g>

        {/* COL 5: TINY 45¢ PROFIT SLIVER + BOLD CALLOUT ARROW */}
        <g>
          {profitIn > 0.02 && (
            <rect
              x={cols[5]}
              y={baseY - hProfit}
              width={colW}
              height={Math.max(4, hProfit)}
              rx="12"
              fill={C.forestLight}
              stroke={C.ink}
              strokeWidth="4.5"
              opacity={clamp01(profitIn)}
            />
          )}
          {profitIn > 0.25 && (
            <g transform={`translate(0, ${interpolate(clamp01(profitIn), [0, 1], [-18, 0]).toFixed(1)})`}>
              <text
                x={cols[5] + colW / 2}
                y={yOf(0.45) - 96}
                textAnchor="middle"
                fontFamily={FONT_DISPLAY}
                fontSize="66"
                fontWeight="900"
                fill={C.forest}
              >
                45¢
              </text>
              <line
                x1={cols[5] + colW / 2}
                y1={yOf(0.45) - 74}
                x2={cols[5] + colW / 2}
                y2={yOf(0.45) - 18}
                stroke={C.forest}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d={`M ${cols[5] + colW / 2 - 14} ${yOf(0.45) - 32} L ${cols[5] + colW / 2} ${yOf(0.45) - 14} L ${cols[5] + colW / 2 + 14} ${yOf(0.45) - 32}`}
                fill="none"
                stroke={C.forest}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
          <text
            x={cols[5] + colW / 2}
            y={baseY + 42}
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="25"
            fontWeight="900"
            fill={C.forest}
            opacity={Math.max(0.28, clamp01(profitIn))}
          >
            Kept
          </text>
        </g>

        {/* Single Dynamic Active-Slice Legend Pill at Bottom */}
        <g>
          <rect
            x="92"
            y="956"
            width="820"
            height="84"
            rx="20"
            fill={activeTone}
            stroke={C.ink}
            strokeWidth="4"
          />
          <text
            x="502"
            y="1009"
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="31"
            fontWeight="800"
            fill="#FFFDF9"
          >
            {activeCaption}
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortCof3Twist — Morning Rush Curve + 2× Add-On Bar Chart
// Two pure, effortless charts: rush-hour mountain + doubling profit bars.
// ============================================================================
export const ShortCof3Twist: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCups = trig(wordTimings, "two hundred", fps, 2.2, 0.22);
  const fRush = trig(wordTimings, "three-hour", fps, 6.2, 0.22);
  const fHack = trig(wordTimings, "cold foam", fps, 9.6, 0.22);
  const fDouble = trig(wordTimings, "doubling", fps, 13.0, 0.22);

  const cupsIn = shortPop(frame, fCups, fps, 150);
  const rushIn = shortPop(frame, fRush, fps, 155);
  const hackIn = shortPop(frame, fHack, fps, 155);
  const doubleIn = shortPop(frame, fDouble, fps, 160);

  // Area curve animation (progressive reveal left to right)
  const curveReveal = clamp01(shortPop(frame, 4, fps, 90));
  const curveClipW = interpolate(curveReveal, [0, 1], [0, 860]);

  // Bar heights in lower comparison chart (full height once hackIn starts, no stubby ghost pills!)
  const baseBarH = 122 * clamp01(hackIn);
  const boostedTotalH = (122 + 138 * clamp01(doubleIn)) * clamp01(hackIn);

  return (
    <ShortMarginalStage
      badge="THE REAL PROFIT HACK"
      headline="Why Cafes Push $1 Cold Foam"
      wordTimings={wordTimings}
    >
      <svg
        width="942"
        height="1080"
        viewBox="0 0 942 1080"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        <defs>
          <clipPath id="rushCurveReveal">
            <rect x="70" y="60" width={curveClipW} height="420" />
          </clipPath>
          <clipPath id="rushPeakBand">
            <rect x="82" y="60" width="318" height="410" />
          </clipPath>
        </defs>

        {/* ============================================================ */}
        {/* TOP GRAPH: DAILY FOOT-TRAFFIC MOUNTAIN CURVE (7 AM – 6 PM)   */}
        {/* ============================================================ */}
        <text
          x="74"
          y="46"
          fontFamily={FONT_MONO}
          fontSize="23"
          fontWeight="900"
          fill={C.muted}
          letterSpacing="0.08em"
        >
          DAILY CAFE TRAFFIC
        </text>
        <g opacity={clamp01(rushIn)}>
          <rect x="598" y="14" width="310" height="44" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
          <text
            x="753"
            y="43"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="20"
            fontWeight="900"
            fill="#FFFDF9"
            letterSpacing="0.06em"
          >
            7–10 AM MORNING RUSH
          </text>
        </g>

        {/* Subtle profit zone tint above break-even line */}
        <rect
          x="74"
          y="96"
          width="834"
          height="146"
          fill="#E7F0EC"
          opacity={0.75 * clamp01(cupsIn)}
          rx="12"
        />

        {/* Animated Smooth Traffic Curve */}
        <g clipPath="url(#rushCurveReveal)">
          {/* Quiet afternoon fill */}
          <path
            d="M 82 440 C 130 436, 155 122, 232 122 C 308 122, 336 336, 428 360 C 520 384, 650 374, 745 398 C 810 414, 862 426, 902 436 L 902 444 L 82 444 Z"
            fill="#E5DFD2"
          />
          {/* Highlighted 7-10 AM Rush Peak Fill */}
          <path
            d="M 82 440 C 130 436, 155 122, 232 122 C 308 122, 336 336, 428 360 L 428 444 L 82 444 Z"
            fill={rushIn > 0.15 ? "#E9B3AD" : "#E5DFD2"}
            clipPath="url(#rushPeakBand)"
          />
          {/* Bold ink stroke along top of curve */}
          <path
            d="M 82 440 C 130 436, 155 122, 232 122 C 308 122, 336 336, 428 360 C 520 384, 650 374, 745 398 C 810 414, 862 426, 902 436"
            fill="none"
            stroke={C.ink}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>

        {/* Dashed Break-Even Wall (235 Cups/Day) */}
        <g opacity={clamp01(cupsIn)}>
          <line
            x1="74"
            y1="242"
            x2={interpolate(clamp01(cupsIn), [0, 1], [74, 908])}
            y2="242"
            stroke={C.oxblood}
            strokeWidth="5"
            strokeDasharray="14 10"
          />
          {/* Crisp floating pill on the right side of the break-even line */}
          <rect
            x="536"
            y="206"
            width="368"
            height="58"
            rx="14"
            fill="#FFFDF9"
            stroke={C.oxblood}
            strokeWidth="4"
          />
          <text
            x="720"
            y="245"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="26"
            fontWeight="900"
            fill={C.oxblood}
          >
            235 CUPS · BREAK-EVEN
          </text>
          <text
            x="896"
            y="132"
            textAnchor="end"
            fontFamily={FONT_MONO}
            fontSize="21"
            fontWeight="900"
            fill={C.forest}
            letterSpacing="0.06em"
          >
            ↑ PROFIT ZONE
          </text>
        </g>

        {/* Quiet afternoon annotation */}
        <text
          x="675"
          y="348"
          textAnchor="middle"
          fontFamily={FONT_BODY}
          fontSize="24"
          fontWeight="700"
          fill={C.muted}
          opacity={curveReveal}
        >
          Quiet afternoon
        </text>

        {/* Baseline & X-Axis Time Labels */}
        <line x1="74" y1="444" x2="908" y2="444" stroke={C.ink} strokeWidth="5" />
        {[
          { x: 96, label: "7 AM" },
          { x: 256, label: "9 AM" },
          { x: 422, label: "11 AM" },
          { x: 650, label: "2 PM" },
          { x: 882, label: "6 PM" },
        ].map((tick) => (
          <text
            key={tick.label}
            x={tick.x}
            y="482"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="23"
            fontWeight="900"
            fill={tick.label === "7 AM" || tick.label === "9 AM" ? C.oxblood : C.muted}
          >
            {tick.label}
          </text>
        ))}

        {/* Clean editorial divider */}
        <line x1="74" y1="532" x2="908" y2="532" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" />

        {/* ============================================================ */}
        {/* BOTTOM GRAPH: SIMPLE BAR CHART JUMP (LATTE vs + ADD-ONS)     */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.18, clamp01(hackIn))}>
          <text
            x="74"
            y="584"
            fontFamily={FONT_MONO}
            fontSize="23"
            fontWeight="900"
            fill={C.forest}
            letterSpacing="0.08em"
          >
            PROFIT PER CUSTOMER
          </text>
          <text
            x="908"
            y="584"
            textAnchor="end"
            fontFamily={FONT_MONO}
            fontSize="22"
            fontWeight="900"
            fill={C.muted}
          >
            ZERO EXTRA STAFF
          </text>

          {/* Bar Chart Baseline */}
          <line x1="94" y1="952" x2="888" y2="952" stroke={C.ink} strokeWidth="5" />

          {/* LEFT BAR: LATTE ONLY (45¢) */}
          {hackIn > 0.04 && (
            <rect
              x="164"
              y={952 - baseBarH}
              width="210"
              height={baseBarH}
              rx="18"
              fill={C.slate}
              stroke={C.ink}
              strokeWidth="4.5"
            />
          )}
          <text
            x="269"
            y={952 - Math.max(122, baseBarH) - 22}
            textAnchor="middle"
            fontFamily={FONT_DISPLAY}
            fontSize="58"
            fontWeight="900"
            fill={C.slate}
            opacity={clamp01(hackIn)}
          >
            45¢
          </text>
          <text
            x="269"
            y="1002"
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="30"
            fontWeight="900"
            fill={C.ink}
          >
            Latte Only
          </text>
          <text
            x="269"
            y="1038"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="22"
            fontWeight="800"
            fill={C.muted}
          >
            $6.00 ORDER
          </text>

          {/* RIGHT BAR: + COLD FOAM & CROISSANT (2× PROFIT!) */}
          {hackIn > 0.04 && (
            <rect
              x="548"
              y={952 - boostedTotalH}
              width="236"
              height={boostedTotalH}
              rx="18"
              fill={C.forest}
              stroke={C.ink}
              strokeWidth="5"
            />
          )}
          {/* Top gleaming brass boost portion */}
          {doubleIn > 0.08 && (
            <rect
              x="548"
              y={952 - boostedTotalH}
              width="236"
              height={Math.max(0, boostedTotalH - baseBarH)}
              rx="18"
              fill={C.brass}
              stroke={C.ink}
              strokeWidth="5"
            />
          )}

          {/* Crisp 2-line label centered with generous padding inside orange boost block */}
          {doubleIn > 0.25 && (
            <>
              <text
                x="666"
                y={952 - boostedTotalH + 58}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="24"
                fontWeight="900"
                fill={C.ink}
              >
                + FOAM
              </text>
              <text
                x="666"
                y={952 - boostedTotalH + 92}
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="24"
                fontWeight="900"
                fill={C.ink}
              >
                &amp; PASTRY
              </text>
            </>
          )}

          {/* Huge "2×" Jump Badge above right bar */}
          <g
            opacity={clamp01(doubleIn)}
            transform={`translate(0, ${interpolate(clamp01(doubleIn), [0, 1], [16, 0]).toFixed(1)})`}
          >
            <text
              x="666"
              y={952 - boostedTotalH - 22}
              textAnchor="middle"
              fontFamily={FONT_DISPLAY}
              fontSize="74"
              fontWeight="900"
              fill={C.forest}
            >
              2× PROFIT
            </text>
          </g>

          {/* Sweeping Growth Arrow connecting Left Bar -> Right Bar */}
          <g opacity={clamp01(doubleIn)}>
            <path
              d="M 388 830 Q 464 725 528 710"
              fill="none"
              stroke={C.brass}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M 504 694 L 534 710 L 512 734"
              fill="none"
              stroke={C.brass}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <text
            x="666"
            y="1002"
            textAnchor="middle"
            fontFamily={FONT_BODY}
            fontSize="30"
            fontWeight="900"
            fill={C.forest}
          >
            + Add-Ons
          </text>
          <text
            x="666"
            y="1038"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="22"
            fontWeight="800"
            fill={C.brass}
          >
            +$1.25 FOAM · +$4.50 PASTRY
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 4: ShortCof4Closer — 3 Iconic Custom Editorial Illustrations + Follow
// Visual-first dark-ink bento: Storefront, $20K Machine, Barista Stopwatch.
// ============================================================================
export const ShortCof4Closer: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCorner = trig(wordTimings, "prime corner", fps, 3.2, 0.22);
  const fMachine = trig(wordTimings, "twenty-thousand-dollar", fps, 4.6, 0.22);
  const fTime = trig(wordTimings, "barista's time", fps, 6.2, 0.22);
  const fFollow = trig(wordTimings, "follow", fps, 7.6, 0.22);

  const cornerIn = shortPop(frame, fCorner, fps, 155);
  const machineIn = shortPop(frame, fMachine, fps, 155);
  const timeIn = shortPop(frame, fTime, fps, 155);
  const followIn = shortPop(frame, fFollow, fps, 160);

  // Subtle ticking stopwatch hand once timeIn activates
  const handAngle = -90 + interpolate(clamp01(timeIn), [0, 1], [0, 120]) + (frame - fTime) * 2.2;
  const rad = (handAngle * Math.PI) / 180;
  const handX = 160 + Math.cos(rad) * 44;
  const handY = 678 + Math.sin(rad) * 44;

  return (
    <ShortMarginalStage
      badge="THE REAL TAKEAWAY"
      headline="You Aren't Buying Beans."
      dark
      wordTimings={wordTimings}
    >
      <svg
        width="942"
        height="1080"
        viewBox="0 0 942 1080"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      >
        {/* Minimal visual lead-in */}
        <text
          x="12"
          y="46"
          fontFamily={FONT_BODY}
          fontSize="34"
          fontWeight="700"
          fill="rgba(247,243,234,0.84)"
        >
          Your $6 latte is really renting three things:
        </text>

        {/* ============================================================ */}
        {/* TILE 1 (Top-Left): ILLUSTRATED CORNER CAFE STOREFRONT        */}
        {/* ============================================================ */}
        <g
          opacity={Math.max(0.24, clamp01(cornerIn))}
          transform={`translate(0, ${interpolate(clamp01(cornerIn), [0, 1], [22, 0]).toFixed(1)})`}
        >
          <rect
            x="4"
            y="88"
            width="450"
            height="412"
            rx="28"
            fill={cornerIn > 0.15 ? C.paper : "rgba(247,243,234,0.08)"}
            stroke={cornerIn > 0.15 ? C.brass : "rgba(247,243,234,0.22)"}
            strokeWidth="4.5"
          />
          {/* Illustrated Storefront Icon (centered around x=229, y=235) */}
          <g transform="translate(119, 128)">
            {/* Building facade */}
            <rect x="26" y="76" width="168" height="122" rx="10" fill={C.forest} stroke={C.ink} strokeWidth="5" />
            {/* Warm glowing cafe window */}
            <rect x="48" y="106" width="76" height="62" rx="8" fill="#FEF3C7" stroke={C.ink} strokeWidth="4.5" />
            {/* Door */}
            <rect x="138" y="106" width="40" height="92" rx="6" fill={C.brass} stroke={C.ink} strokeWidth="4.5" />
            <circle cx="149" cy="154" r="4" fill={C.ink} />
            {/* Striped Cafe Awning */}
            <path d="M 14 78 L 28 36 L 192 36 L 206 78 Z" fill={C.oxblood} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
            <rect x="52" y="38" width="24" height="38" fill="#FFFDF9" />
            <rect x="100" y="38" width="24" height="38" fill="#FFFDF9" />
            <rect x="148" y="38" width="24" height="38" fill="#FFFDF9" />
            <path d="M 14 78 L 28 36 L 192 36 L 206 78 Z" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
            {/* Sidewalk line */}
            <line x1="6" y1="198" x2="214" y2="198" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          </g>
          <text
            x="229"
            y="404"
            textAnchor="middle"
            fontFamily={FONT_DISPLAY}
            fontSize="40"
            fontWeight="900"
            fill={cornerIn > 0.15 ? C.ink : "rgba(247,243,234,0.45)"}
          >
            Prime Corner
          </text>
          <text
            x="229"
            y="448"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="22"
            fontWeight="900"
            fill={cornerIn > 0.15 ? C.forest : "rgba(247,243,234,0.35)"}
            letterSpacing="0.08em"
          >
            HIGH-TRAFFIC LEASE
          </text>
        </g>

        {/* ============================================================ */}
        {/* TILE 2 (Top-Right): ILLUSTRATED $20K ESPRESSO MACHINE        */}
        {/* ============================================================ */}
        <g
          opacity={Math.max(0.24, clamp01(machineIn))}
          transform={`translate(0, ${interpolate(clamp01(machineIn), [0, 1], [22, 0]).toFixed(1)})`}
        >
          <rect
            x="486"
            y="88"
            width="450"
            height="412"
            rx="28"
            fill={machineIn > 0.15 ? C.paper : "rgba(247,243,234,0.08)"}
            stroke={machineIn > 0.15 ? C.brass : "rgba(247,243,234,0.22)"}
            strokeWidth="4.5"
          />
          {/* Illustrated Chrome Espresso Machine (centered around x=711) */}
          <g transform="translate(596, 128)">
            {/* Drip tray base */}
            <rect x="20" y="168" width="190" height="28" rx="8" fill={C.ink} />
            {/* Machine back body */}
            <rect x="28" y="46" width="174" height="124" rx="14" fill={C.slate} stroke={C.ink} strokeWidth="5" />
            {/* Top cup warmer rail */}
            <rect x="38" y="28" width="154" height="20" rx="6" fill={C.brass} stroke={C.ink} strokeWidth="4.5" />
            {/* Upper steel head */}
            <rect x="28" y="48" width="174" height="54" rx="10" fill="#E8E4DA" stroke={C.ink} strokeWidth="5" />
            {/* Pressure gauge dial */}
            <circle cx="115" cy="75" r="18" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
            <line x1="115" y1="75" x2="125" y2="66" stroke={C.oxblood} strokeWidth="4" strokeLinecap="round" />
            {/* Twin portafilter handles */}
            <rect x="52" y="102" width="32" height="16" rx="4" fill={C.ink} />
            <line x1="68" y1="118" x2="68" y2="146" stroke={C.brass} strokeWidth="6" strokeLinecap="round" />
            <rect x="146" y="102" width="32" height="16" rx="4" fill={C.ink} />
            <line x1="162" y1="118" x2="162" y2="146" stroke={C.brass} strokeWidth="6" strokeLinecap="round" />
            {/* Little espresso cups underneath */}
            <rect x="55" y="144" width="26" height="24" rx="4" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
            <rect x="149" y="144" width="26" height="24" rx="4" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
          </g>
          <text
            x="711"
            y="404"
            textAnchor="middle"
            fontFamily={FONT_DISPLAY}
            fontSize="40"
            fontWeight="900"
            fill={machineIn > 0.15 ? C.ink : "rgba(247,243,234,0.45)"}
          >
            $20K Machine
          </text>
          <text
            x="711"
            y="448"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="22"
            fontWeight="900"
            fill={machineIn > 0.15 ? C.oxblood : "rgba(247,243,234,0.35)"}
            letterSpacing="0.08em"
          >
            COMMERCIAL GEAR
          </text>
        </g>

        {/* ============================================================ */}
        {/* TILE 3 (Wide Middle): ILLUSTRATED BARISTA STOPWATCH          */}
        {/* ============================================================ */}
        <g
          opacity={Math.max(0.24, clamp01(timeIn))}
          transform={`translate(0, ${interpolate(clamp01(timeIn), [0, 1], [22, 0]).toFixed(1)})`}
        >
          <rect
            x="4"
            y="534"
            width="932"
            height="276"
            rx="28"
            fill={timeIn > 0.15 ? C.paper : "rgba(247,243,234,0.08)"}
            stroke={timeIn > 0.15 ? C.brass : "rgba(247,243,234,0.22)"}
            strokeWidth="4.5"
          />

          {/* Illustrated Animated Stopwatch */}
          <rect x="140" y="576" width="40" height="18" rx="6" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <line x1="160" y1="594" x2="160" y2="608" stroke={C.ink} strokeWidth="6" />
          <circle cx="160" cy="678" r="74" fill="#FFFDF9" stroke={C.ink} strokeWidth="6" />
          {/* 60-second highlight wedge */}
          <path
            d="M 160 678 L 160 618 A 60 60 0 0 1 212 708 Z"
            fill="#E7F0EC"
          />
          <circle cx="160" cy="678" r="60" fill="none" stroke={C.forest} strokeWidth="4" strokeDasharray="6 10" />
          {/* Live sweeping hand */}
          <line
            x1="160"
            y1="678"
            x2={timeIn > 0.15 ? handX : 160}
            y2={timeIn > 0.15 ? handY : 634}
            stroke={C.oxblood}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="160" cy="678" r="9" fill={C.ink} />

          {/* Clean bold title beside stopwatch */}
          <text
            x="284"
            y="668"
            fontFamily={FONT_DISPLAY}
            fontSize="56"
            fontWeight="900"
            fill={timeIn > 0.15 ? C.ink : "rgba(247,243,234,0.45)"}
          >
            Barista&apos;s Time
          </text>
          <text
            x="286"
            y="718"
            fontFamily={FONT_MONO}
            fontSize="26"
            fontWeight="900"
            fill={timeIn > 0.15 ? C.forest : "rgba(247,243,234,0.35)"}
            letterSpacing="0.08em"
          >
            SKILLED POUR · UNDER 60 SECONDS
          </text>
        </g>

        {/* ============================================================ */}
        {/* BOTTOM BRAND FOLLOW STAMP                                    */}
        {/* ============================================================ */}
        <g
          opacity={Math.max(0.32, clamp01(followIn))}
          transform={`translate(0, ${interpolate(clamp01(followIn), [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect
            x="4"
            y="848"
            width="932"
            height="196"
            rx="28"
            fill={followIn > 0.15 ? C.brass : "rgba(217,119,6,0.22)"}
            stroke={C.brass}
            strokeWidth="4.5"
          />
          <text
            x="48"
            y="914"
            fontFamily={FONT_MONO}
            fontSize="24"
            fontWeight="900"
            fill={followIn > 0.15 ? C.ink : "#FEF3C7"}
            letterSpacing="0.1em"
          >
            FOLLOW FOR HIDDEN MONEY MATH
          </text>
          <text
            x="46"
            y="992"
            fontFamily={FONT_DISPLAY}
            fontSize="68"
            fontWeight="900"
            fill={followIn > 0.15 ? C.ink : "#FFFDF9"}
          >
            MARGINAL.
          </text>
          <rect x="652" y="906" width="244" height="80" rx="40" fill={C.ink} />
          <text
            x="774"
            y="956"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="28"
            fontWeight="900"
            fill="#FFFDF9"
            letterSpacing="0.06em"
          >
            + FOLLOW
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};
