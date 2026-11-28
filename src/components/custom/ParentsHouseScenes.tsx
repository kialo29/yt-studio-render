import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  WideMarginalStage,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

function pop(frame: number, start: number, fps: number, stiffness = 145): number {
  if (frame < start) return 0;
  return spring({ frame: frame - start, fps, config: { damping: 15, stiffness } });
}

const BottomTakeaway: React.FC<{
  text: string;
  tone?: string;
  progress: number;
  y?: number;
}> = ({ text, tone = C.ink, progress, y = 696 }) => {
  const p = clamp01(progress);
  return (
    <g
      opacity={Math.max(0.2, p)}
      transform={`translate(0, ${interpolate(p, [0, 1], [14, 0]).toFixed(1)})`}
    >
      <rect
        x="110"
        y={y}
        width="1540"
        height="72"
        rx="18"
        fill={p > 0.15 ? tone : "#E7E1D4"}
        stroke={C.ink}
        strokeWidth="3.5"
      />
      <text
        x="880"
        y={y + 46}
        textAnchor="middle"
        fontFamily={FONT_BODY}
        fontSize="27"
        fontWeight="800"
        fill={p > 0.15 ? "#FFFDF9" : C.muted}
      >
        {text}
      </text>
    </g>
  );
};

/**
 * Iconic British red-brick Victorian terraced house vector icon.
 * Natural bounding box: 200 × 176 (origin top-left).
 */
const BrickHouse: React.FC<{
  x: number;
  y: number;
  scale?: number;
  wallColor?: string;
  roofColor?: string;
}> = ({ x, y, scale = 1, wallColor = C.oxblood, roofColor = C.ink }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Chimneys */}
    <rect x="34" y="6" width="22" height="38" rx="3" fill={wallColor} stroke={C.ink} strokeWidth="4" />
    <rect x="144" y="6" width="22" height="38" rx="3" fill={wallColor} stroke={C.ink} strokeWidth="4" />
    <rect x="30" y="2" width="30" height="8" rx="2" fill={C.ink} />
    <rect x="140" y="2" width="30" height="8" rx="2" fill={C.ink} />
    {/* Pitched roof */}
    <polygon points="8,72 100,14 192,72" fill={roofColor} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
    {/* Brick facade */}
    <rect x="22" y="72" width="156" height="100" rx="4" fill={wallColor} stroke={C.ink} strokeWidth="4.5" />
    {/* Subtle horizontal brick course lines */}
    <line x1="24" y1="96" x2="176" y2="96" stroke="rgba(20,20,20,0.22)" strokeWidth="2" />
    <line x1="24" y1="122" x2="176" y2="122" stroke="rgba(20,20,20,0.22)" strokeWidth="2" />
    <line x1="24" y1="148" x2="176" y2="148" stroke="rgba(20,20,20,0.22)" strokeWidth="2" />
    {/* Upper windows */}
    <rect x="42" y="84" width="30" height="28" rx="3" fill="#FEF3C7" stroke={C.ink} strokeWidth="3.5" />
    <line x1="57" y1="84" x2="57" y2="112" stroke={C.ink} strokeWidth="2.5" />
    <rect x="128" y="84" width="30" height="28" rx="3" fill="#FEF3C7" stroke={C.ink} strokeWidth="3.5" />
    <line x1="143" y1="84" x2="143" y2="112" stroke={C.ink} strokeWidth="2.5" />
    {/* Bay window (left) */}
    <rect x="38" y="126" width="40" height="32" rx="3" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
    <line x1="58" y1="126" x2="58" y2="158" stroke={C.ink} strokeWidth="2.5" />
    {/* Front door (right) */}
    <rect x="116" y="122" width="38" height="50" rx="4" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
    <circle cx="144" cy="149" r="3.5" fill={C.brassLight} />
    {/* Base sill */}
    <rect x="14" y="168" width="172" height="8" rx="3" fill={C.ink} />
  </g>
);

/** Clean dark-ink person silhouette holding a brass key. Origin bottom-center (0, 0). */
const PersonSilhouette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  reachUp?: boolean;
  tone?: string;
}> = ({ x, y, scale = 1, reachUp = false, tone = C.ink }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Legs */}
    <line x1="-10" y1="-44" x2="-15" y2="0" stroke={tone} strokeWidth="10" strokeLinecap="round" />
    <line x1="10" y1="-44" x2="15" y2="0" stroke={tone} strokeWidth="10" strokeLinecap="round" />
    {/* Torso */}
    <rect x="-17" y="-92" width="34" height="52" rx="12" fill={tone} />
    {/* Head */}
    <circle cx="0" cy="-112" r="16" fill={tone} />
    {/* Arms */}
    {reachUp ? (
      <>
        <line x1="-15" y1="-82" x2="-34" y2="-118" stroke={tone} strokeWidth="8.5" strokeLinecap="round" />
        <line x1="15" y1="-82" x2="34" y2="-122" stroke={tone} strokeWidth="8.5" strokeLinecap="round" />
        {/* Brass key held aloft */}
        <circle cx="38" cy="-136" r="8" fill="none" stroke={C.brass} strokeWidth="4.5" />
        <line x1="38" y1="-128" x2="38" y2="-112" stroke={C.brass} strokeWidth="4.5" strokeLinecap="round" />
      </>
    ) : (
      <>
        <line x1="-15" y1="-82" x2="-28" y2="-48" stroke={tone} strokeWidth="8.5" strokeLinecap="round" />
        <line x1="15" y1="-82" x2="36" y2="-66" stroke={tone} strokeWidth="8.5" strokeLinecap="round" />
        {/* Brass key */}
        <circle cx="46" cy="-66" r="8" fill="none" stroke={C.brass} strokeWidth="4.5" />
        <line x1="54" y1="-66" x2="68" y2="-66" stroke={C.brass} strokeWidth="4.5" strokeLinecap="round" />
      </>
    )}
  </g>
);

// ============================================================================
// ACT 0: House0Hook — 1985 3× Salary Stack (1 Wage) vs Today 9× Stack (2 Wages)
// ============================================================================
export const House0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fThree = trig(wordTimings, "three", fps, 2.8, 0.22);
  const fNine = trig(wordTimings, "nine", fps, 6.8, 0.22);
  const fTwo = trig(wordTimings, "two", fps, 8.6, 0.2);
  const fDoubled = trig(wordTimings, "doubled", fps, 14.2, 0.25);

  const oldIn = clamp01(pop(frame, Math.max(0, fThree - 8), fps, 150));
  const nineIn = clamp01(pop(frame, fNine, fps, 135));
  const twoIn = clamp01(pop(frame, fTwo, fps, 150));
  const twistIn = clamp01(pop(frame, fDoubled, fps, 145));

  const baseY = 594;
  // 3 green blocks (each 46px tall, 4px gap) -> total 146px -> top at y = 448
  const greenBlocks = [0, 1, 2];
  // 9 crimson blocks (each 38px tall, 4px gap) -> total 374px -> top at y = 220
  const redBlocks = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <WideMarginalStage
      chapter="00 · 3× TO 9× SALARY"
      headline="Why Your Parents Bought a House on One Salary"
      yearPill="1985 vs TODAY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: 1985 — 3× ONE PERSON'S SALARY                          */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.25, oldIn)}>
          <text x="366" y="70" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            1985 · AVERAGE UK HOME
          </text>
          <line x1="94" y1={baseY} x2="640" y2={baseY} stroke={C.ink} strokeWidth="5" />

          {/* 1 Person holding brass key */}
          <PersonSilhouette x={162} y={baseY - 4} scale={0.95} tone={C.forest} />
          <text x="162" y={baseY + 42} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            1 SALARY
          </text>

          {/* 3 Green Salary Blocks */}
          {greenBlocks.map((i) => {
            const by = baseY - (i + 1) * 48 + 2;
            const bp = clamp01(pop(frame, Math.max(0, fThree - 6 + i * 3), fps, 160));
            return (
              <g key={i} opacity={Math.max(0.25, bp)} transform={`translate(0, ${interpolate(bp, [0, 1], [16, 0]).toFixed(1)})`}>
                <rect x="256" y={by} width="236" height="42" rx="9" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
                <text x="374" y={by + 28} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FEF3C7">
                  SALARY YEAR {i + 1}
                </text>
              </g>
            );
          })}

          {/* Brick House sitting comfortably on top */}
          <g transform={`translate(0, ${interpolate(oldIn, [0, 1], [-18, 0]).toFixed(1)})`}>
            <BrickHouse x={274} y={266} scale={1.0} />
          </g>

          {/* Giant 3× Callout */}
          <text x="564" y="514" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="900" fill={C.forest}>
            3×
          </text>
          <text x="564" y="546" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
            INCOME
          </text>
          <rect x="242" y="612" width="266" height="44" rx="22" fill="#E7F0EC" stroke={C.forest} strokeWidth="3" />
          <text x="375" y="641" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
            1 WAGE · AFFORDABLE
          </text>
        </g>

        {/* ============================================================ */}
        {/* CENTER: SWEEPING 3× -> 9× JUMP ARROW                         */}
        {/* ============================================================ */}
        <g opacity={nineIn}>
          <path d="M 678 396 L 876 396" stroke={C.brass} strokeWidth="10" strokeLinecap="round" />
          <path d="M 852 370 L 886 396 L 852 422" fill="none" stroke={C.brass} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="694" y="308" width="166" height="54" rx="27" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="777" y="344" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
            3× → 9×
          </text>
        </g>

        {/* ============================================================ */}
        {/* RIGHT: TODAY — 9× TOWER + 2 FULL-TIME WAGES LOCKED OUT       */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.2, nineIn)}>
          <text x="1310" y="42" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
            TODAY · EXACT SAME BRICK HOUSE
          </text>
          <line x1="946" y1={baseY} x2="1674" y2={baseY} stroke={C.ink} strokeWidth="5" />

          {/* 9 Stacked Crimson Salary Blocks */}
          {redBlocks.map((i) => {
            const by = baseY - (i + 1) * 41 + 2;
            const bp = clamp01(pop(frame, fNine + i * 2, fps, 175));
            return (
              <g key={i} opacity={bp} transform={`translate(0, ${interpolate(bp, [0, 1], [14, 0]).toFixed(1)})`}>
                <rect x="1136" y={by} width="246" height="35" rx="8" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
                <text x="1259" y={by + 24} textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
                  YEAR {i + 1} SALARY
                </text>
              </g>
            );
          })}

          {/* Same Brick House hoisted sky-high on top of 9th block (y = 225) */}
          <g opacity={nineIn} transform={`translate(0, ${interpolate(nineIn, [0, 1], [32, 0]).toFixed(1)})`}>
            <BrickHouse x={1172} y={70} scale={0.86} />
          </g>

          {/* Two silhouettes on ground reaching up */}
          <g opacity={Math.max(0.2, twoIn)}>
            <PersonSilhouette x={1026} y={baseY - 4} scale={0.92} reachUp tone={C.ink} />
            <PersonSilhouette x={1488} y={baseY - 4} scale={0.92} reachUp tone={C.ink} />
            <text x="1026" y={baseY + 42} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
              WAGE #1
            </text>
            <text x="1488" y={baseY + 42} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
              WAGE #2
            </text>
          </g>

          {/* Giant 9× Callout in open right space */}
          <g opacity={nineIn}>
            <text x="1548" y="294" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="106" fontWeight="900" fill={C.oxblood}>
              9×
            </text>
            <text x="1548" y="330" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
              SALARY
            </text>
          </g>

          {/* Bottom locked-out pill */}
          <g opacity={twoIn}>
            <rect x="1116" y="612" width="288" height="44" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
            <text x="1260" y="641" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
              2 WAGES · LOCKED OUT
            </text>
          </g>
        </g>

        <BottomTakeaway
          text="It didn't start because homes got fancier — it started the moment households doubled their income."
          tone={C.forest}
          progress={twistIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: House1TwoIncomes — TVs (Elastic) vs Fixed Commuter Street + Bidding War
// ============================================================================
export const House1TwoIncomes: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTv = trig(wordTimings, "televisions", fps, 7.5, 0.24);
  const fTerraces = trig(wordTimings, "terraces", fps, 14.5, 0.24);
  const fBid = trig(wordTimings, "bidding", fps, 20.5, 0.24);
  const fAsking = trig(wordTimings, "asking", fps, 29.0, 0.25);

  const tvIn = clamp01(pop(frame, Math.max(0, fTv - 8), fps, 145));
  const streetIn = clamp01(pop(frame, fTerraces, fps, 145));
  const bidIn = clamp01(pop(frame, fBid, fps, 140));
  const priceIn = clamp01(pop(frame, fAsking, fps, 130));

  // Price bar climbs from 1× wage (110px) -> 2× wages (260px)
  const gaugeH = interpolate(priceIn, [0, 1], [116, 266]);
  const paddleBobA = bidIn > 0.2 ? Math.sin(frame * 0.28) * 9 : 0;
  const paddleBobB = bidIn > 0.2 ? Math.sin(frame * 0.28 + Math.PI) * 9 : 0;

  return (
    <WideMarginalStage
      chapter="01 · THE TWO-INCOME TRAP"
      headline="Why Two Salaries Made Houses Harder to Buy"
      yearPill="FIXED STREETS"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* VERTICAL DIVIDER */}
        <line x1="880" y1="48" x2="880" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3" strokeDasharray="10 10" />

        {/* ============================================================ */}
        {/* LEFT TOP: TELEVISIONS — FACTORIES CRANK OUT 2× SUPPLY        */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.25, tvIn)}>
          <text x="92" y="64" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            TELEVISIONS · FACTORIES SCALE UP
          </text>
          <rect x="92" y="84" width="744" height="206" rx="22" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />

          {/* 2x Cash Pill */}
          <rect x="120" y="148" width="144" height="76" rx="16" fill="#E7F0EC" stroke={C.forest} strokeWidth="3.5" />
          <text x="192" y="182" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.forest}>
            2× Cash
          </text>
          <text x="192" y="209" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill={C.muted}>
            IN POCKETS
          </text>

          {/* Arrow */}
          <path d="M 278 186 L 322 186" stroke={C.forest} strokeWidth="6" strokeLinecap="round" />
          <path d="M 310 174 L 326 186 L 310 198" fill="none" stroke={C.forest} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Grid of 6 Crisp TV Icons */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const tx = 342 + col * 84;
            const ty = 122 + row * 70;
            return (
              <g key={i}>
                <rect x={tx} y={ty} width="68" height="44" rx="7" fill={C.ink} stroke={C.forest} strokeWidth="3" />
                <rect x={tx + 6} y={ty + 6} width="56" height="32" rx="3" fill="#E7F0EC" />
                <line x1={tx + 24} y1={ty + 48} x2={tx + 44} y2={ty + 48} stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
              </g>
            );
          })}

          {/* Arrow -> Price Flat */}
          <path d="M 596 186 L 636 186" stroke={C.forest} strokeWidth="6" strokeLinecap="round" />
          <path d="M 624 174 L 640 186 L 624 198" fill="none" stroke={C.forest} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="652" y="140" width="160" height="92" rx="16" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x="732" y="182" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="900" fill="#FFFDF9">
            Prices
          </text>
          <text x="732" y="216" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FEF3C7">
            STAY FLAT
          </text>
        </g>

        {/* ============================================================ */}
        {/* LEFT BOTTOM: COMMUTER TERRACES — FIXED SUPPLY                */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.2, streetIn)}>
          <text x="92" y="346" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
            COMMUTER STREETS · FIXED NUMBER OF HOMES
          </text>
          <rect x="92" y="366" width="744" height="278" rx="22" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="4" />

          {/* 4 Iconic British Terraced Houses */}
          {[0, 1, 2, 3].map((i) => (
            <BrickHouse key={i} x={126 + i * 172} y={404} scale={0.78} />
          ))}

          {/* Fixed Street Lock Bracket */}
          <rect x="114" y="564" width="700" height="54" rx="14" fill="#FBEAEA" stroke={C.oxblood} strokeWidth="3" />
          <text x="464" y="598" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19.5" fontWeight="900" fill={C.oxblood}>
            FIXED STREET · FACTORIES CAN&apos;T DOUBLE COMMUTER LAND
          </text>
        </g>

        {/* ============================================================ */}
        {/* RIGHT: TWO-INCOME BIDDING WAR ESCALATOR                      */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.22, bidIn)}>
          <text x="1300" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink} letterSpacing="0.08em">
            TWO-INCOME COUPLES BID AGAINST EACH OTHER
          </text>

          {/* The Prize House on Top */}
          <BrickHouse x={1210} y={96} scale={0.9} />

          {/* Couple A Paddle (Left) */}
          <g transform={`translate(0, ${paddleBobA.toFixed(1)})`}>
            <rect x="920" y="314" width="218" height="122" rx="20" fill={C.forest} stroke={C.ink} strokeWidth="4" />
            <text x="1029" y="364" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
              Couple A
            </text>
            <text x="1029" y="404" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7">
              2 FULL WAGES
            </text>
            <rect x="1018" y="436" width="22" height="72" rx="8" fill={C.ink} />
          </g>

          {/* Couple B Paddle (Right) */}
          <g transform={`translate(0, ${paddleBobB.toFixed(1)})`}>
            <rect x="1462" y="314" width="218" height="122" rx="20" fill={C.brass} stroke={C.ink} strokeWidth="4" />
            <text x="1571" y="364" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
              Couple B
            </text>
            <text x="1571" y="404" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
              2 FULL WAGES
            </text>
            <rect x="1560" y="436" width="22" height="72" rx="8" fill={C.ink} />
          </g>

          {/* Center Asking Price Rising Gauge */}
          <rect x="1206" y="300" width="188" height="296" rx="20" fill="#EFEAE0" stroke={C.ink} strokeWidth="4" />
          <rect
            x="1214"
            y={588 - gaugeH}
            width="172"
            height={gaugeH}
            rx="14"
            fill={priceIn > 0.35 ? C.oxblood : C.forest}
            stroke={C.ink}
            strokeWidth="3"
          />
          <text x="1300" y="556" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
            1 WAGE
          </text>
          {priceIn > 0.35 && (
            <>
              <text x="1300" y={588 - gaugeH + 48} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FEF3C7">
                2× BID
              </text>
              <text x="1300" y={588 - gaugeH + 80} textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FFFDF9">
                ASKING PRICE ↑
              </text>
            </>
          )}

          {/* Bottom Reset Callout */}
          <rect x="1038" y="612" width="524" height="44" rx="22" fill={C.ink} />
          <text x="1300" y="641" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FEF3C7">
            EXTRA INCOME BID STRAIGHT INTO PRICE
          </text>
        </g>

        <BottomTakeaway
          text="Every extra pound got bid straight into asking prices — now two wages win what one used to buy."
          tone={C.oxblood}
          progress={priceIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: House2CheapRates — Mortgage Rate Plunge (13% -> 2%) + £1k/mo Multiplier
// ============================================================================
export const House2CheapRates: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTumbled = trig(wordTimings, "tumbled", fps, 11.5, 0.25);
  const fLow = trig(wordTimings, "ninety-five", fps, 24.5, 0.25);
  const fHigh = trig(wordTimings, "thirty-five", fps, 30.5, 0.25);
  const fSticker = trig(wordTimings, "sticker", fps, 38.5, 0.25);

  const curveIn = clamp01(pop(frame, Math.max(0, fTumbled - 14), fps, 110));
  const lowIn = clamp01(pop(frame, fLow, fps, 145));
  const highIn = clamp01(pop(frame, fHigh, fps, 130));
  const payIn = clamp01(pop(frame, fSticker, fps, 145));

  // Left Rate Curve: 0% -> y=540, 15% -> y=165 (25px per %)
  const ry = (pct: number) => 540 - pct * 25;
  // Points: 1985 (12.5%), 1992 (10.5%), 2000 (7.5%), 2009 (4.2%), 2016 (2.6%), 2021 (2.0%)
  const ratePath = `M 164 ${ry(12.5)} C 254 ${ry(11.8)}, 312 ${ry(9.2)}, 396 ${ry(7.2)} S 556 ${ry(3.8)}, 744 ${ry(2.0)}`;
  const pathLen = 760;
  const dashOffset = pathLen * (1 - curveIn);

  // Right Borrowing Bars (baseY = 540):
  // £95,000 -> 148px tall; £235,000 -> 366px tall (exact 2.47× true scale!)
  const bY = 540;
  const h95 = 148 * Math.max(0.2, lowIn);
  const h235 = 366 * highIn;

  return (
    <WideMarginalStage
      chapter="02 · THE 2% MORTGAGE ILLUSION"
      headline="How Cheap Mortgages Secretly Blew Up Sticker Prices"
      yearPill="1985 → 2021"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* VERTICAL DIVIDER */}
        <line x1="854" y1="48" x2="854" y2="650" stroke="rgba(20,20,20,0.16)" strokeWidth="3" strokeDasharray="10 10" />

        {/* ============================================================ */}
        {/* LEFT: UK MORTGAGE RATE PLUNGE (12-13% -> 2%)                 */}
        {/* ============================================================ */}
        <text x="108" y="64" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          TYPICAL UK MORTGAGE INTEREST RATE
        </text>

        {/* Horizontal Gridlines */}
        {[0, 5, 10, 15].map((pct) => (
          <g key={pct}>
            <line x1="150" y1={ry(pct)} x2="778" y2={ry(pct)} stroke="rgba(20,20,20,0.1)" strokeWidth="2" />
            <text x="134" y={ry(pct) + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={C.muted}>
              {pct}%
            </text>
          </g>
        ))}
        <line x1="150" y1="540" x2="780" y2="540" stroke={C.ink} strokeWidth="4.5" />

        {/* Animated Plunging Curve */}
        <path
          d={ratePath}
          fill="none"
          stroke={C.oxblood}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={pathLen}
          strokeDashoffset={dashOffset}
        />

        {/* Start Point (1985: 12-13%) */}
        <circle cx="164" cy={ry(12.5)} r="11" fill={C.forest} stroke={C.ink} strokeWidth="4" />
        <rect x="190" y={ry(12.5) - 34} width="186" height="52" rx="14" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
        <text x="283" y={ry(12.5)} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="900" fill="#FFFDF9">
          12–13%
        </text>
        <text x="164" y="576" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
          1985
        </text>
        <text x="454" y="576" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="800" fill={C.muted}>
          2005
        </text>
        <text x="744" y="576" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
          2021
        </text>

        {/* End Point (2021: ~2%) */}
        <g opacity={curveIn}>
          <circle cx="744" cy={ry(2.0)} r="12" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <rect x="614" y={ry(2.0) - 96} width="166" height="62" rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="697" y={ry(2.0) - 54} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
            ~2%
          </text>
        </g>

        {/* Monthly Budget Catch Callout */}
        <rect x="100" y="606" width="712" height="52" rx="14" fill="#EFEAE0" stroke={C.ink} strokeWidth="3" />
        <text x="456" y="639" textAnchor="middle" fontFamily={FONT_BODY} fontSize="20.5" fontWeight="800" fill={C.ink}>
          Buyers don&apos;t shop by total price — they shop by monthly budget.
        </text>

        {/* ============================================================ */}
        {/* RIGHT: WHAT £1,000 / MONTH BORROWS (TRUE-TO-SCALE TOWERS)    */}
        {/* ============================================================ */}
        <text x="1310" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink} letterSpacing="0.08em">
          WHAT £1,000 / MONTH BORROWS (25-YEAR LOAN)
        </text>
        <line x1="934" y1={bY} x2="1674" y2={bY} stroke={C.ink} strokeWidth="5" />

        {/* Left Tower: 1985 @ 12% = £95,000 */}
        <g opacity={Math.max(0.25, lowIn)}>
          <rect x="1008" y={bY - h95} width="212" height={h95} rx="18" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
          <text x="1114" y={bY - h95 - 24} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill={C.forest}>
            £95,000
          </text>
          <text x="1114" y={bY - h95 + 56} textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FEF3C7">
            AT 12%
          </text>
          <text x="1114" y={bY - h95 + 90} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="#FFFDF9">
            1985 LOAN
          </text>
        </g>

        {/* Right Tower: 2021 @ 2% = £235,000 */}
        <g opacity={Math.max(0.15, highIn)}>
          <rect x="1376" y={bY - h235} width="212" height={h235} rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          {highIn > 0.25 && (
            <>
              <text x="1482" y={bY - h235 - 24} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="60" fontWeight="900" fill={C.oxblood}>
                £235,000
              </text>
              <text x="1482" y={bY - h235 + 68} textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FEF3C7">
                AT 2%
              </text>
              <text x="1482" y={bY - h235 + 108} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="#FFFDF9">
                2021 LOAN
              </text>
            </>
          )}
        </g>

        {/* 2.5× Multiplier Curved Arrow & Pill */}
        <g opacity={highIn}>
          <path d="M 1118 320 Q 1218 228, 1344 238" fill="none" stroke={C.brass} strokeWidth="7" strokeLinecap="round" />
          <path d="M 1326 220 L 1352 240 L 1322 252" fill="none" stroke={C.brass} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="1076" y="156" width="216" height="58" rx="29" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="1184" y="194" textAnchor="middle" fontFamily={FONT_MONO} fontSize="25" fontWeight="900" fill="#FFFDF9">
            2.5× BIGGER!
          </text>
        </g>

        {/* Shared Payment Base Pill */}
        <rect x="986" y="576" width="626" height="66" rx="18" fill={C.ink} stroke={C.brass} strokeWidth="4" />
        <text x="1299" y="618" textAnchor="middle" fontFamily={FONT_MONO} fontSize="25" fontWeight="900" fill="#FEF3C7">
          EXACT SAME PAYMENT: £1,000 / MONTH
        </text>

        <BottomTakeaway
          text="Banks handed buyers 2.5× the loan for the same monthly bill — so sellers pushed sticker prices up to match."
          tone={C.oxblood}
          progress={payIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: House3ShockAbsorbers — Heavy Price Beam Caught by 3 Hydraulic Pillars
// ============================================================================
export const House3ShockAbsorbers: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCrash = trig(wordTimings, "crash", fps, 4.5, 0.24);
  const fOutright = trig(wordTimings, "outright", fps, 13.5, 0.24);
  const fFiveYr = trig(wordTimings, "five-year", fps, 22.5, 0.24);
  const fForty = trig(wordTimings, "forty", fps, 34.0, 0.24);
  const fFroze = trig(wordTimings, "froze", fps, 42.5, 0.25);

  const shockIn = clamp01(pop(frame, Math.max(0, fCrash - 8), fps, 155));
  const p1 = clamp01(pop(frame, fOutright, fps, 145));
  const p2 = clamp01(pop(frame, fFiveYr, fps, 145));
  const p3 = clamp01(pop(frame, fForty, fps, 145));
  const frozeIn = clamp01(pop(frame, fFroze, fps, 145));

  // Beam dips slightly when struck, then locks rigid atop the 3 pillars
  const beamDip = interpolate(shockIn, [0, 0.6, 1], [0, 14, 6]);

  // Helper to draw clean hydraulic coil spring connecting beam (y=222) to pillar top (y=314)
  const SpringCoil = ({ cx, color }: { cx: number; color: string }) => (
    <g>
      <rect x={cx - 26} y="220" width="52" height="12" rx="4" fill={C.ink} />
      <path
        d={`M ${cx - 18} 234 L ${cx + 18} 250 L ${cx - 18} 266 L ${cx + 18} 282 L ${cx - 18} 298 L ${cx + 18} 312`}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x={cx - 26} y="308" width="52" height="12" rx="4" fill={C.ink} />
    </g>
  );

  return (
    <WideMarginalStage
      chapter="03 · WHY PRICES DIDN'T CRASH"
      headline="Why UK House Prices Barely Budged When Rates Tripled"
      yearPill="2% → 6% IN 2022"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* TOP RATE SHOCK SLAMMING DOWN */}
        <g opacity={Math.max(0.25, shockIn)}>
          <rect x="608" y="24" width="544" height="68" rx="34" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="880" y="68" textAnchor="middle" fontFamily={FONT_MONO} fontSize="27" fontWeight="900" fill="#FFFDF9">
            2022 RATE SHOCK: 2% → 6%
          </text>
          {/* Three striking downward arrows */}
          {[358, 880, 1402].map((ax) => (
            <g key={ax}>
              <line x1={ax} y1="100" x2={ax} y2={144 + beamDip} stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
              <path d={`M ${ax - 14} ${130 + beamDip} L ${ax} ${148 + beamDip} L ${ax + 14} ${130 + beamDip}`} fill="none" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </g>

        {/* HEAVY HORIZONTAL UK HOUSE PRICE BEAM */}
        <g transform={`translate(0, ${beamDip.toFixed(1)})`}>
          <rect x="118" y="152" width="1524" height="68" rx="16" fill={C.ink} stroke={C.brass} strokeWidth="4" />
          <text x="880" y="197" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FEF3C7">
            UK HOUSE PRICES · HELD UP BY THREE SHOCK ABSORBERS
          </text>
        </g>

        {/* THREE HYDRAULIC SHOCK-ABSORBER PILLARS */}
        {/* PILLAR 1: 35%+ OWNED OUTRIGHT */}
        <g opacity={Math.max(0.2, p1)} transform={`translate(0, ${interpolate(p1, [0, 1], [22, 0]).toFixed(1)})`}>
          <SpringCoil cx={358} color={C.forest} />
          <rect x="118" y="320" width="480" height="270" rx="24" fill="#FFFDF9" stroke={C.forest} strokeWidth="5" />
          <rect x="118" y="320" width="480" height="54" rx="20" fill={C.forest} />
          <rect x="118" y="352" width="480" height="22" fill={C.forest} />
          <text x="358" y="357" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7">
            SHOCK ABSORBER 01
          </text>
          <text x="358" y="458" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="900" fill={C.forest}>
            35%+
          </text>
          <text x="358" y="506" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill={C.ink}>
            Owned Outright
          </text>
          <text x="358" y="552" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            ZERO MORTGAGE · UNSHAKEN
          </text>
        </g>

        {/* PILLAR 2: 5-YEAR PANDEMIC FIXES */}
        <g opacity={Math.max(0.2, p2)} transform={`translate(0, ${interpolate(p2, [0, 1], [22, 0]).toFixed(1)})`}>
          <SpringCoil cx={880} color={C.brass} />
          <rect x="640" y="320" width="480" height="270" rx="24" fill="#FFFDF9" stroke={C.brass} strokeWidth="5" />
          <rect x="640" y="320" width="480" height="54" rx="20" fill={C.brass} />
          <rect x="640" y="352" width="480" height="22" fill={C.brass} />
          <text x="880" y="357" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
            SHOCK ABSORBER 02
          </text>
          <text x="880" y="458" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="78" fontWeight="900" fill={C.brass}>
            5-Year
          </text>
          <text x="880" y="506" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill={C.ink}>
            Pandemic Fixes
          </text>
          <text x="880" y="552" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            HELD OFF MOVING · SUPPLY DRIED UP
          </text>
        </g>

        {/* PILLAR 3: 35–40 YEAR MORTGAGES */}
        <g opacity={Math.max(0.2, p3)} transform={`translate(0, ${interpolate(p3, [0, 1], [22, 0]).toFixed(1)})`}>
          <SpringCoil cx={1402} color={C.ink} />
          <rect x="1162" y="320" width="480" height="270" rx="24" fill="#FFFDF9" stroke={C.ink} strokeWidth="5" />
          <rect x="1162" y="320" width="480" height="54" rx="20" fill={C.ink} />
          <rect x="1162" y="352" width="480" height="22" fill={C.ink} />
          <text x="1402" y="357" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7">
            SHOCK ABSORBER 03
          </text>
          <text x="1402" y="458" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="76" fontWeight="900" fill={C.ink}>
            35–40 Yr
          </text>
          <text x="1402" y="506" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill={C.ink}>
            Stretched Loans
          </text>
          <text x="1402" y="552" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            SOFTENED MONTHLY REPAYMENTS
          </text>
        </g>

        {/* EXPECTED 2008 CRASH FLOOR LINE */}
        <line x1="118" y1="636" x2="1642" y2="636" stroke={C.oxblood} strokeWidth="3.5" strokeDasharray="14 10" opacity="0.7" />
        <rect x="628" y="616" width="504" height="40" rx="20" fill={C.paper} stroke={C.oxblood} strokeWidth="2.5" />
        <text x="880" y="643" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
          EXPECTED 2008-STYLE CRASH · NEVER HIT
        </text>

        <BottomTakeaway
          text="With almost nobody forced to sell cheaply, 6% rates froze the market instead of crashing prices."
          tone={C.ink}
          progress={frozeIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: House4PlanningGauntlet — 3 Permission Gates + 350k vs 175k Build Bars
// ============================================================================
export const House4PlanningGauntlet: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fGauntlet = trig(wordTimings, "gauntlet", fps, 11.0, 0.24);
  const fGreen = trig(wordTimings, "greenbelt", fps, 18.0, 0.24);
  const fPeak = trig(wordTimings, "fifty", fps, 28.0, 0.24);
  const fHalf = trig(wordTimings, "half", fps, 34.5, 0.25);

  const g1 = clamp01(pop(frame, Math.max(0, fGauntlet - 6), fps, 145));
  const g2 = clamp01(pop(frame, fGreen, fps, 145));
  const peakIn = clamp01(pop(frame, fPeak, fps, 135));
  const halfIn = clamp01(pop(frame, fHalf, fps, 135));

  // Right Bar Chart: baseline y = 556, 350k = 376px, 175k = 188px (exact 50% scale!)
  const bY = 556;
  const hPeak = 376 * Math.max(0.2, peakIn);
  const hNow = 188 * halfIn;

  return (
    <WideMarginalStage
      chapter="04 · THE PERMISSION GAUNTLET"
      headline="Why Builders Don't Simply Flood Britain With New Homes"
      yearPill="1960s vs TODAY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* VERTICAL DIVIDER */}
        <line x1="922" y1="48" x2="922" y2="650" stroke="rgba(20,20,20,0.16)" strokeWidth="3" strokeDasharray="10 10" />

        {/* ============================================================ */}
        {/* LEFT: THE UK PLANNING PERMISSION GAUNTLET                    */}
        {/* ============================================================ */}
        <text x="90" y="64" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
          TRYING TO BUILD NEAR A COMMUTER STATION
        </text>

        {/* Left Start: Blueprint Flats Icon */}
        <g opacity={Math.max(0.28, g1)}>
          <rect x="90" y="182" width="178" height="310" rx="20" fill="#E7F0EC" stroke={C.forest} strokeWidth="4.5" />
          {/* Stylized apartment blueprint */}
          <rect x="128" y="226" width="102" height="154" rx="6" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          {[0, 1, 2].map((r) =>
            [0, 1].map((c) => (
              <rect key={`${r}-${c}`} x={144 + c * 42} y={244 + r * 38} width="26" height="22" rx="3" fill="#FEF3C7" />
            ))
          )}
          <text x="179" y="424" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="27" fontWeight="900" fill={C.forest}>
            New Flats
          </text>
          <text x="179" y="458" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.ink}>
            NEAR JOBS
          </text>
        </g>

        {/* Choked path arrow running through 3 red gates */}
        <line x1="274" y1="336" x2="862" y2="336" stroke={C.oxblood} strokeWidth="7" strokeDasharray="12 10" opacity="0.6" />

        {/* 3 Heavy Red Barrier Gates */}
        {[
          { x: 326, num: "01", title: "Planning", sub: "COMMITTEES", p: g1 },
          { x: 514, num: "02", title: "Greenbelt", sub: "HARD LIMITS", p: g2 },
          { x: 702, num: "03", title: "Local Veto", sub: "PUSHBACK", p: g2 },
        ].map((gate) => (
          <g key={gate.num} opacity={Math.max(0.2, gate.p)} transform={`translate(0, ${interpolate(gate.p, [0, 1], [-18, 0]).toFixed(1)})`}>
            <rect x={gate.x} y="140" width="156" height="388" rx="18" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="4.5" />
            {/* Gate Red Stop Bar */}
            <rect x={gate.x + 16} y="160" width="124" height="44" rx="10" fill={C.oxblood} />
            <text x={gate.x + 78} y="190" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
              GATE {gate.num}
            </text>
            {/* Big X Emblem */}
            <circle cx={gate.x + 78} cy="290" r="38" fill="#FBEAEA" stroke={C.oxblood} strokeWidth="4" />
            <line x1={gate.x + 60} y1="272" x2={gate.x + 96} y2="308" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
            <line x1={gate.x + 96} y1="272" x2={gate.x + 60} y2="308" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
            {/* Labels */}
            <text x={gate.x + 78} y="394" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="28" fontWeight="900" fill={C.ink}>
              {gate.title}
            </text>
            <text x={gate.x + 78} y="430" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.oxblood}>
              {gate.sub}
            </text>
            {/* Bottom block stripe */}
            <rect x={gate.x + 22} y="468" width="112" height="34" rx="8" fill={C.ink} />
            <text x={gate.x + 78} y="491" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FEF3C7">
              BLOCKED
            </text>
          </g>
        ))}

        {/* Bottom Gauntlet Summary Pill */}
        <rect x="90" y="564" width="770" height="58" rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
        <text x="475" y="601" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
          NOT A FREE MARKET — A PERMISSION GAUNTLET
        </text>

        {/* ============================================================ */}
        {/* RIGHT: UK HOMES BUILT PER YEAR (1960s vs LAST 20 YEARS)      */}
        {/* ============================================================ */}
        <text x="1310" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink} letterSpacing="0.08em">
          UK NEW HOMES BUILT PER YEAR
        </text>
        <line x1="974" y1={bY} x2="1682" y2={bY} stroke={C.ink} strokeWidth="5" />

        {/* 1960s Peak Bar: 350,000+ */}
        <g opacity={Math.max(0.25, peakIn)}>
          <rect x="1008" y={bY - hPeak} width="194" height={hPeak} rx="18" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
          <text x="1105" y={bY - hPeak - 22} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.forest}>
            350,000+
          </text>
          <text x="1105" y="598" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="900" fill={C.ink}>
            1960s
          </text>
          <text x="1105" y="628" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
            PEAK BUILDING
          </text>
        </g>

        {/* Last 20 Years Bar: ~175,000 (Exact Half!) */}
        <g opacity={Math.max(0.15, halfIn)}>
          <rect x="1264" y={bY - hNow} width="194" height={hNow} rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          {halfIn > 0.25 && (
            <>
              <text x="1361" y={bY - hNow - 56} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.oxblood}>
                ~175,000
              </text>
              <rect x="1282" y={bY - hNow - 40} width="158" height="30" rx="15" fill={C.oxblood} />
              <text x="1361" y={bY - hNow - 19} textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
                HALF AS MANY!
              </text>
            </>
          )}
          <text x="1361" y="598" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="900" fill={C.ink}>
            Past 20 Yrs
          </text>
          <text x="1361" y="628" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            ANNUAL AVERAGE
          </text>
        </g>

        {/* Upward Population Arrow */}
        <g opacity={halfIn}>
          <path d="M 1574 524 L 1574 206" stroke={C.brass} strokeWidth="14" strokeLinecap="round" />
          <path d="M 1542 240 L 1574 194 L 1606 240" fill="none" stroke={C.brass} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="1484" y="106" width="180" height="72" rx="16" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="1574" y="138" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="28" fontWeight="900" fill="#FFFDF9">
            +Millions
          </text>
          <text x="1574" y="164" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FFFDF9">
            NEW RESIDENTS
          </text>
        </g>

        <BottomTakeaway
          text="Builders would love to cash in — they simply aren't allowed to build fast enough where the jobs are."
          tone={C.forest}
          progress={halfIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 5: House5VoterMaths — 65% Homeowner Ballot Wall + Help-to-Buy Debt Loop
// ============================================================================
export const House5VoterMaths: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSixtyFive = trig(wordTimings, "sixty-five", fps, 7.2, 0.25);
  const fLandslide = trig(wordTimings, "landslide", fps, 24.5, 0.25);
  const fNinetyFive = trig(wordTimings, "ninety-five", fps, 31.0, 0.25);
  const fAgain = trig(wordTimings, "again", fps, 40.5, 0.25);

  const gridIn = clamp01(pop(frame, Math.max(0, fSixtyFive - 8), fps, 145));
  const landIn = clamp01(pop(frame, fLandslide, fps, 150));
  const loopIn = clamp01(pop(frame, fNinetyFive, fps, 140));
  const endIn = clamp01(pop(frame, fAgain, fps, 145));

  // 10×10 Grid of 100 UK Households: first 65 = Homeowners (forest green), remaining 35 = Renters (warm muted/red)
  const cells = Array.from({ length: 100 }, (_, i) => i);

  return (
    <WideMarginalStage
      chapter="05 · THE VOTER WALL"
      headline="Why No UK Government Ever Lets House Prices Fall"
      yearPill="65% OWNERS"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* VERTICAL DIVIDER */}
        <line x1="910" y1="48" x2="910" y2="650" stroke="rgba(20,20,20,0.16)" strokeWidth="3" strokeDasharray="10 10" />

        {/* ============================================================ */}
        {/* LEFT: 100 BRITISH HOUSEHOLDS — 65% HOMEOWNER VOTER WALL      */}
        {/* ============================================================ */}
        <text x="92" y="64" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
          EVERY 100 UK HOUSEHOLDS (ELECTORAL REALITY)
        </text>

        <g opacity={Math.max(0.25, gridIn)}>
          {cells.map((idx) => {
            const col = idx % 10;
            const row = Math.floor(idx / 10);
            const cx = 104 + col * 58;
            const cy = 92 + row * 40;
            const isOwner = idx < 65;
            return (
              <g key={idx}>
                {/* Crisp tiny house icon (44×30) */}
                <polygon
                  points={`${cx + 22},${cy} ${cx + 42},${cy + 14} ${cx + 2},${cy + 14}`}
                  fill={isOwner ? C.forest : "#D8CFC0"}
                  stroke={isOwner ? C.ink : "#9A9183"}
                  strokeWidth="1.8"
                />
                <rect
                  x={cx + 6}
                  y={cy + 14}
                  width="32"
                  height="16"
                  rx="2"
                  fill={isOwner ? C.forest : "#E7E0D3"}
                  stroke={isOwner ? C.ink : "#9A9183"}
                  strokeWidth="1.8"
                />
              </g>
            );
          })}

          {/* Right Legend Stats Next to Grid */}
          <rect x="700" y="92" width="180" height="196" rx="18" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="790" y="168" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="68" fontWeight="900" fill="#FEF3C7">
            65%
          </text>
          <text x="790" y="212" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            HOMEOWNERS
          </text>
          <text x="790" y="246" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill="#D5E8DF">
            HIGHER TURNOUT
          </text>
          <text x="790" y="268" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill="#D5E8DF">
            NEST EGG AT STAKE
          </text>

          <rect x="700" y="314" width="180" height="172" rx="18" fill="#EFEAE0" stroke={C.ink} strokeWidth="3.5" />
          <text x="790" y="392" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="64" fontWeight="900" fill={C.muted}>
            35%
          </text>
          <text x="790" y="434" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink}>
            RENTERS
          </text>
          <text x="790" y="464" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
            OUTVOTED
          </text>
        </g>

        {/* Bottom Landslide Threat Stamp */}
        <g opacity={Math.max(0.2, landIn)} transform={`translate(0, ${interpolate(landIn, [0, 1], [16, 0]).toFixed(1)})`}>
          <rect x="104" y="534" width="320" height="96" rx="18" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="4" />
          <text x="264" y="576" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.oxblood}>
            -£50,000 Value
          </text>
          <text x="264" y="610" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.muted}>
            IF POLICIES CUT PRICES
          </text>

          <path d="M 436 582 L 496 582" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" />
          <path d="M 480 568 L 500 582 L 480 596" fill="none" stroke={C.oxblood} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="514" y="534" width="366" height="96" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="697" y="578" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="900" fill="#FFFDF9">
            Voted Out in a
          </text>
          <text x="697" y="612" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FEF3C7">
            LANDSLIDE LOSS
          </text>
        </g>

        {/* ============================================================ */}
        {/* RIGHT: WHAT POLITICIANS DO INSTEAD (THE DEBT LOOP)           */}
        {/* ============================================================ */}
        <text x="1318" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.ink} letterSpacing="0.08em">
          WHAT POLITICIANS DO INSTEAD
        </text>

        <g opacity={Math.max(0.22, loopIn)}>
          {/* Step 1 */}
          <rect x="974" y="102" width="632" height="122" rx="20" fill={C.ink} stroke={C.brass} strokeWidth="4" />
          <text x="1290" y="154" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FEF3C7">
            Help-to-Buy &amp; 95% Mortgages
          </text>
          <text x="1290" y="194" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            LOOKS GENEROUS IN A PRESS RELEASE
          </text>

          {/* Down Arrow 1 */}
          <path d="M 1290 232 L 1290 278" stroke={C.brass} strokeWidth="8" strokeLinecap="round" />
          <path d="M 1274 264 L 1290 282 L 1306 264" fill="none" stroke={C.brass} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Step 2 */}
          <rect x="974" y="294" width="632" height="122" rx="20" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <text x="1290" y="346" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
            More Debt, Same Short Supply
          </text>
          <text x="1290" y="386" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            BUYERS CHASE THE EXACT SAME HOMES
          </text>

          {/* Down Arrow 2 */}
          <path d="M 1290 424 L 1290 470" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
          <path d="M 1274 456 L 1290 474 L 1306 456" fill="none" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Step 3 */}
          <rect x="974" y="486" width="632" height="132" rx="20" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          <text x="1290" y="544" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#FFFDF9">
            Prices Nudge Higher Again ↑
          </text>
          <text x="1290" y="588" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FEF3C7">
            THE CYCLE REPEATS EVERY ELECTION
          </text>

          {/* Loop-back curved arrow on far right */}
          <path d="M 1618 552 C 1684 552, 1684 164, 1624 164" fill="none" stroke={C.ink} strokeWidth="6" strokeDasharray="10 8" />
          <path d="M 1642 150 L 1618 164 L 1642 178" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <BottomTakeaway
          text="Subsidising demand without building supply simply hands buyers more debt — nudging prices higher again."
          tone={C.oxblood}
          progress={endIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 6: House6Payoff — Shelter vs Wealth Machine Funnel + Dark Editorial Quote
// ============================================================================
export const House6Payoff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fShelter = trig(wordTimings, "shelter", fps, 4.5, 0.24);
  const fFinancial = trig(wordTimings, "financial", fps, 10.5, 0.24);
  const fRoof = trig(wordTimings, "roof", fps, 27.0, 0.24);
  const fMachine = trig(wordTimings, "machine", fps, 31.0, 0.25);

  const leftIn = clamp01(pop(frame, Math.max(0, fShelter - 8), fps, 145));
  const fuelIn = clamp01(pop(frame, fFinancial, fps, 140));
  const quoteIn = clamp01(pop(frame, fRoof, fps, 135));
  const finalIn = clamp01(pop(frame, fMachine, fps, 140));

  return (
    <WideMarginalStage
      chapter="06 · SHELTER vs WEALTH MACHINE"
      headline="The Real Reason One Salary No Longer Buys the House"
      yearPill="1985 → TODAY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: THREE DEMAND PIPES -> FIXED SUPPLY -> WEALTH MACHINE   */}
        {/* ============================================================ */}
        <text x="92" y="64" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          40 YEARS OF DEMAND INTO FIXED SUPPLY
        </text>

        {/* Three Fuel Pipes Entering From Left */}
        {[
          { y: 120, label: "+ 2ND SALARY", color: C.forest, p: leftIn },
          { y: 248, label: "+ 2% CREDIT", color: C.brass, p: fuelIn },
          { y: 376, label: "+ DEPOSIT BOOSTS", color: C.oxblood, p: fuelIn },
        ].map((pipe) => (
          <g key={pipe.label} opacity={Math.max(0.25, pipe.p)}>
            <rect x="92" y={pipe.y} width="318" height="84" rx="18" fill={pipe.color} stroke={C.ink} strokeWidth="4" />
            <text x="251" y={pipe.y + 52} textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
              {pipe.label}
            </text>
            {/* Pipe line converging into funnel */}
            <path d={`M 416 ${pipe.y + 42} L 494 290`} stroke={pipe.color} strokeWidth="9" strokeLinecap="round" />
          </g>
        ))}

        {/* Choke Funnel: FIXED SUPPLY */}
        <g opacity={Math.max(0.25, fuelIn)}>
          <polygon points="484,184 568,242 568,338 484,396" fill={C.ink} stroke={C.brass} strokeWidth="4" strokeLinejoin="round" />
          <text x="526" y="438" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            FIXED
          </text>
          <text x="526" y="462" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            SUPPLY
          </text>

          {/* Output Pressurised Arrow -> Wealth Machine House */}
          <path d="M 576 290 L 636 290" stroke={C.oxblood} strokeWidth="10" strokeLinecap="round" />
          <path d="M 618 270 L 642 290 L 618 310" fill="none" stroke={C.oxblood} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

          {/* Brick House atop Wealth Machine Pedestal */}
          <BrickHouse x={672} y={136} scale={0.92} />
          <rect x="652" y="304" width="224" height="172" rx="18" fill={C.ink} stroke={C.oxblood} strokeWidth="4.5" />
          <text x="764" y="370" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill={C.brassLight}>
            9×
          </text>
          <text x="764" y="414" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
            WEALTH
          </text>
          <text x="764" y="446" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7">
            MACHINE
          </text>
        </g>

        {/* Bottom 1985 vs Today Pill on Left */}
        <rect x="92" y="516" width="784" height="96" rx="20" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
        <text x="278" y="558" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
          1985 · 3× SALARY
        </text>
        <text x="278" y="592" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="28" fontWeight="900" fill={C.ink}>
          Treated Like Shelter
        </text>
        <line x1="484" y1="534" x2="484" y2="594" stroke="rgba(20,20,20,0.2)" strokeWidth="3" />
        <text x="680" y="558" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
          TODAY · 9× SALARY
        </text>
        <text x="680" y="592" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="28" fontWeight="900" fill={C.ink}>
          A Financial Bet
        </text>

        {/* ============================================================ */}
        {/* RIGHT: DARK-INK EDITORIAL PULL-QUOTE CARD                    */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.28, quoteIn)} transform={`translate(0, ${interpolate(quoteIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="946" y="88" width="732" height="524" rx="28" fill={C.ink} stroke={C.brass} strokeWidth="5" />

          {/* Top Status Chips */}
          <rect x="992" y="132" width="276" height="48" rx="24" fill={C.forest} />
          <text x="1130" y="164" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
            1985: A ROOF (3×)
          </text>
          <rect x="1296" y="132" width="336" height="48" rx="24" fill={C.brass} />
          <text x="1464" y="164" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#141414">
            TODAY: WEALTH MACHINE
          </text>

          {/* Monumental Pull Quote */}
          <text x="1312" y="284" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            Your parents
          </text>
          <text x="1312" y="348" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            bought a roof.
          </text>
          <text x="1312" y="426" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill={C.brassLight}>
            You&apos;re trying to buy
          </text>
          <text x="1312" y="488" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill={C.brassLight}>
            into a wealth machine.
          </text>

          <line x1="1120" y1="534" x2="1504" y2="534" stroke="rgba(255,253,249,0.22)" strokeWidth="2.5" />
          <text x="1312" y="576" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="rgba(255,253,249,0.68)" letterSpacing="0.14em">
            MARGINAL. · UK HOUSING ECONOMICS
          </text>
        </g>

        <BottomTakeaway
          text="Most of the country can no longer afford to see the wealth machine slow down."
          tone={C.forest}
          progress={finalIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
