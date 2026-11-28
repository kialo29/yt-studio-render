import React, { useId } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEMES, ThemePalette } from "../../themes";

export const EDITORIAL_CHARACTER_IDS = [
  "economist",
  "central-banker",
  "commuter",
  "homebuyer",
  "ceo-exec",
  "regulator",
  "retail-investor",
  "shopper",
  "founder",
  "retiree",
] as const;

export type EditorialCharacterId = (typeof EDITORIAL_CHARACTER_IDS)[number];

export const CHARACTER_MOODS = [
  "neutral",
  "pointing",
  "thinking",
  "shocked",
  "celebrating",
  "stressed",
] as const;

export type CharacterMood = (typeof CHARACTER_MOODS)[number];

export interface EditorialCharacterMeta {
  id: EditorialCharacterId;
  name: string;
  role: string;
  signatureProp: string;
  bestFor: string;
}

export const EDITORIAL_CHARACTER_META: EditorialCharacterMeta[] = [
  {
    id: "economist",
    name: "Dr. Vance",
    role: "Chief Economist",
    signatureProp: "Wooden lecture pointer & leather ledger",
    bestFor: "Theory explainers, marginal curves, policy breakdowns",
  },
  {
    id: "central-banker",
    name: "The Governor",
    role: "Central Banker",
    signatureProp: "Brass interest-rate dial",
    bestFor: "Monetary policy, inflation, interest rate decisions",
  },
  {
    id: "commuter",
    name: "The Taxpayer",
    role: "Salaried Commuter",
    signatureProp: "Burnished brass briefcase",
    bestFor: "Income tax cliffs, PAYE, fiscal drag, cost of living",
  },
  {
    id: "homebuyer",
    name: "First-Time Buyer",
    role: "Aspiring Homeowner",
    signatureProp: "Brass house key & rolled blueprint",
    bestFor: "Mortgages, housing supply, stamp duty, rent vs. buy",
  },
  {
    id: "ceo-exec",
    name: "The Executive",
    role: "Corporate CEO",
    signatureProp: "Gold fountain pen & quarterly report",
    bestFor: "Corporate earnings, buybacks, monopolies, pricing power",
  },
  {
    id: "regulator",
    name: "The Commissioner",
    role: "Treasury / SEC Regulator",
    signatureProp: "Red ministerial dispatch folder",
    bestFor: "Antitrust, financial rules, tax enforcement, oversight",
  },
  {
    id: "retail-investor",
    name: "Retail Trader",
    role: "Everyday Investor",
    signatureProp: "Smartphone live stock ticker",
    bestFor: "Index funds, ETFs, market bubbles, compounding",
  },
  {
    id: "shopper",
    name: "The Consumer",
    role: "Household Shopper",
    signatureProp: "Canvas market tote with groceries",
    bestFor: "CPI inflation, shrinkflation, tariffs, VAT & sales tax",
  },
  {
    id: "founder",
    name: "The Founder",
    role: "Startup Builder",
    signatureProp: "Brushed-silver laptop",
    bestFor: "Venture capital, productivity, AI disruption, equity",
  },
  {
    id: "retiree",
    name: "The Pensioner",
    role: "Retiree & Saver",
    signatureProp: "Forest-green pension passbook",
    bestFor: "Pensions, annuities, state benefits, demographic shifts",
  },
];

export interface EditorialCharacterProps {
  id: EditorialCharacterId;
  mood?: CharacterMood;
  facing?: "left" | "right";
  size?: number;
  theme?: ThemePalette;
  animate?: boolean;
  frame?: number;
  fps?: number;
  speechBubble?: string;
  thoughtBubble?: string;
  bubbleTone?: "paper" | "accent" | "danger" | "brass";
  label?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
}

interface CharacterPalette {
  ink: string;
  faceInk: string;
  inkMuted: string;
  paper: string;
  paperWarm: string;
  paperShade: string;
  shadow: string;
  forest: string;
  forestDeep: string;
  forestSoft: string;
  sage: string;
  sageDeep: string;
  brass: string;
  brassLight: string;
  brassDeep: string;
  oxblood: string;
  oxbloodDeep: string;
  slate: string;
  slateDeep: string;
  slateMid: string;
  slateLight: string;
  charcoal: string;
  silver: string;
  silverShade: string;
  isDark: boolean;
}

// Crisp broadsheet editorial stroke weights (3.2–3.8px primary outlines)
const SW = 3.5;
const SW_MED = 2.5;
const SW_FINE = 1.75;

function resolvePalette(theme: ThemePalette): CharacterPalette {
  const isDark = theme.isDark;
  return {
    ink: isDark ? "#F8FAFC" : "#141414",
    faceInk: "#141414",
    inkMuted: isDark ? "#CBD5E1" : "#3F3F46",
    paper: isDark ? "#1E293B" : "#FAF6EE",
    paperWarm: "#F7F3EA",
    paperShade: isDark ? "#334155" : "#E5DEC9",
    shadow: isDark ? "rgba(0, 0, 0, 0.55)" : "rgba(20, 20, 20, 0.14)",
    forest: "#0F3D2E",
    forestDeep: "#09281E",
    forestSoft: "#285948",
    sage: "#4C7A65",
    sageDeep: "#365B4A",
    brass: "#D97706",
    brassLight: "#F5C451",
    brassDeep: "#A15505",
    oxblood: "#B91C1C",
    oxbloodDeep: "#881313",
    slate: "#334155",
    slateDeep: "#1E293B",
    slateMid: "#475569",
    slateLight: "#94A3B8",
    charcoal: "#1B2028",
    silver: "#DCE3EC",
    silverShade: "#94A3B8",
    isDark,
  };
}

interface CharacterSpec {
  skin: string;
  skinShade: string;
  hair: string;
  hairShade: string;
  sleeveFill: string;
  sleeveShade: string;
  cuffFill: string;
  trouserFill: string;
  trouserShade: string;
  shoeFill: string;
}

const CHARACTER_SPECS: Record<EditorialCharacterId, CharacterSpec> = {
  economist: {
    skin: "#E8C5A5",
    skinShade: "#D6AE8A",
    hair: "#2A1E17",
    hairShade: "#1A120E",
    sleeveFill: "#0F3D2E",
    sleeveShade: "#09281E",
    cuffFill: "#FAF6EE",
    trouserFill: "#2B3440",
    trouserShade: "#1E252E",
    shoeFill: "#3B2418",
  },
  "central-banker": {
    skin: "#F0D4BC",
    skinShade: "#DFBD9F",
    hair: "#D4DCE6",
    hairShade: "#94A3B8",
    sleeveFill: "#1E293B",
    sleeveShade: "#131B27",
    cuffFill: "#FAF6EE",
    trouserFill: "#1E293B",
    trouserShade: "#121A26",
    shoeFill: "#141414",
  },
  commuter: {
    skin: "#C68E68",
    skinShade: "#B07852",
    hair: "#1E1916",
    hairShade: "#141414",
    sleeveFill: "#1F2630",
    sleeveShade: "#151A22",
    cuffFill: "#0F3D2E",
    trouserFill: "#1B2028",
    trouserShade: "#11151B",
    shoeFill: "#18181B",
  },
  homebuyer: {
    skin: "#8D5A3C",
    skinShade: "#75472D",
    hair: "#1B1614",
    hairShade: "#110E0C",
    sleeveFill: "#F2EBDC",
    sleeveShade: "#DFD5BF",
    cuffFill: "#E5DBC6",
    trouserFill: "#334155",
    trouserShade: "#232E3E",
    shoeFill: "#7C4A22",
  },
  "ceo-exec": {
    skin: "#E8C5A5",
    skinShade: "#D5AD89",
    hair: "#1F242D",
    hairShade: "#13171D",
    sleeveFill: "#16362E",
    sleeveShade: "#0E251F",
    cuffFill: "#FAF6EE",
    trouserFill: "#16362E",
    trouserShade: "#0D231E",
    shoeFill: "#1A1A1A",
  },
  regulator: {
    skin: "#C68E68",
    skinShade: "#AE7650",
    hair: "#1C1B20",
    hairShade: "#111014",
    sleeveFill: "#283242",
    sleeveShade: "#1B2330",
    cuffFill: "#FAF6EE",
    trouserFill: "#222B38",
    trouserShade: "#161D27",
    shoeFill: "#1B1B1F",
  },
  "retail-investor": {
    skin: "#F0D4BC",
    skinShade: "#DCBA9B",
    hair: "#3C271B",
    hairShade: "#281911",
    sleeveFill: "#4C7A65",
    sleeveShade: "#385E4C",
    cuffFill: "#385E4C",
    trouserFill: "#27303D",
    trouserShade: "#1B222C",
    shoeFill: "#FAF6EE",
  },
  shopper: {
    skin: "#8D5A3C",
    skinShade: "#74472C",
    hair: "#1C1410",
    hairShade: "#110C09",
    sleeveFill: "#D97706",
    sleeveShade: "#B45E04",
    cuffFill: "#FAF6EE",
    trouserFill: "#0F3D2E",
    trouserShade: "#09291E",
    shoeFill: "#4A2C1A",
  },
  founder: {
    skin: "#E8C5A5",
    skinShade: "#D5AE8A",
    hair: "#27272A",
    hairShade: "#18181B",
    sleeveFill: "#475569",
    sleeveShade: "#334155",
    cuffFill: "#1E242C",
    trouserFill: "#1F242D",
    trouserShade: "#14181F",
    shoeFill: "#ECE6D8",
  },
  retiree: {
    skin: "#F0D4BC",
    skinShade: "#DFBD9F",
    hair: "#E2E8F0",
    hairShade: "#B6C2D1",
    sleeveFill: "#9F1C22",
    sleeveShade: "#7D1419",
    cuffFill: "#FAF6EE",
    trouserFill: "#334155",
    trouserShade: "#242F3F",
    shoeFill: "#432818",
  },
};

interface StrokeStyle {
  stroke: string;
  strokeWidth: number;
  strokeLinecap: "round";
  strokeLinejoin: "round";
}

function makeStroke(color: string, width = SW): StrokeStyle {
  return {
    stroke: color,
    strokeWidth: width,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
}

/**
 * Renders the grounded legs & shoes (layer 1).
 */
function renderLegs(
  id: EditorialCharacterId,
  spec: CharacterSpec,
  p: CharacterPalette
): React.ReactNode {
  const s = makeStroke(p.ink, SW);
  const sMed = makeStroke(p.ink, SW_MED);
  const isSneaker = id === "retail-investor" || id === "founder";

  return (
    <g>
      {/* Left leg */}
      <path
        d="M 96 218 L 115 218 L 113 291 L 96 291 Z"
        fill={spec.trouserFill}
        {...s}
      />
      {/* Left leg screenprint shade */}
      <path d="M 97 220 L 103 220 L 102 289 L 97 289 Z" fill={spec.trouserShade} />

      {/* Right leg */}
      <path
        d="M 124 218 L 143 218 L 145 291 L 127 291 Z"
        fill={spec.trouserFill}
        {...s}
      />
      {/* Right leg screenprint shade */}
      <path d="M 126 220 L 132 220 L 133 289 L 128 289 Z" fill={spec.trouserShade} />

      {/* Left shoe */}
      <path
        d="M 96 289 L 113 289 L 115 301 C 115 303 112 304 109 304 L 84 304 C 81 304 80 300 84 297 L 95 291 Z"
        fill={spec.shoeFill}
        {...s}
      />
      {/* Right shoe (angled slightly forward toward facing right) */}
      <path
        d="M 127 289 L 145 289 L 157 297 C 161 300 160 304 156 304 L 128 304 C 125 304 124 302 125 299 Z"
        fill={spec.shoeFill}
        {...s}
      />
      {isSneaker && (
        <>
          <line x1="84" y1="300" x2="113" y2="300" {...sMed} stroke={p.forest} />
          <line x1="127" y1="300" x2="157" y2="300" {...sMed} stroke={p.forest} />
        </>
      )}
    </g>
  );
}

/**
 * Renders the character's left (prop-holding) arm + signature prop!
 * Pivots cleanly around shoulder (86, 138).
 */
function renderPropArmAndItem(
  id: EditorialCharacterId,
  spec: CharacterSpec,
  p: CharacterPalette,
  mood: CharacterMood,
  propSwayDeg: number,
  t: number,
  animated: boolean
): React.ReactNode {
  const s = makeStroke(p.ink, SW);
  const sMed = makeStroke(p.ink, SW_MED);
  const sFine = makeStroke(p.ink, SW_FINE);

  // Lift prop arm cheerfully on celebrating, hunch slightly on stressed
  const moodRotate =
    mood === "celebrating" ? -11 : mood === "stressed" ? 5 : mood === "shocked" ? -6 : 0;
  const totalRotate = moodRotate + propSwayDeg;

  switch (id) {
    case "economist":
      // Leather-bound economics ledger cradled cleanly at left hip
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Sleeve bent to hold ledger */}
          <path
            d="M 88 134 C 72 140 66 164 68 184 C 69 194 78 198 88 196 L 94 180 L 84 176 L 91 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Leather ledger book */}
          <g transform="rotate(-8 64 190)">
            <rect
              x="44"
              y="162"
              width="38"
              height="52"
              rx="4"
              fill={p.oxbloodDeep}
              {...s}
            />
            {/* Cream page edge */}
            <rect x="76" y="166" width="6" height="44" fill={p.paperWarm} {...sFine} />
            {/* Brass book clasp & spine bands */}
            <line x1="48" y1="174" x2="72" y2="174" stroke={p.brass} strokeWidth={2.2} strokeLinecap="round" />
            <line x1="48" y1="202" x2="72" y2="202" stroke={p.brass} strokeWidth={2.2} strokeLinecap="round" />
            <rect x="55" y="182" width="12" height="10" rx="2" fill={p.brass} {...sFine} />
          </g>
          {/* Hand clasping ledger */}
          <circle cx="80" cy="192" r="8.5" fill={spec.skin} {...s} />
        </g>
      );

    case "central-banker": {
      // Gleaming brass interest-rate dial gauge held proudly up
      const needleWiggle = animated ? Math.sin(t * 2.8) * 14 : 0;
      const needleDeg =
        mood === "shocked"
          ? 42
          : mood === "stressed"
            ? 50
            : mood === "celebrating"
              ? -24
              : 18;
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Upper arm to elbow */}
          <path
            d="M 88 135 C 74 146 66 164 62 182 C 61 187 72 190 76 183 L 91 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Forearm lifting dial */}
          <path
            d="M 62 183 L 52 150 L 64 146 L 75 180 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Cuff */}
          <rect
            x="51"
            y="146"
            width="13"
            height="6"
            rx="1.5"
            transform="rotate(-18 57 149)"
            fill={spec.cuffFill}
            {...sFine}
          />
          {/* Brass stem */}
          <line x1="56" y1="148" x2="52" y2="132" stroke={p.brassDeep} strokeWidth={5} strokeLinecap="round" />
          {/* Hand gripping stem */}
          <circle cx="56" cy="146" r="8.5" fill={spec.skin} {...s} />
          {/* Gleaming brass interest-rate dial */}
          <g transform="translate(50 108)">
            <circle cx="0" cy="0" r="24" fill={p.brass} {...s} />
            <circle cx="0" cy="0" r="18" fill={p.paperWarm} {...sMed} />
            {/* Dial ticks */}
            <line x1="0" y1="-14" x2="0" y2="-10" {...sFine} stroke={p.faceInk} />
            <line x1="-12" y1="-7" x2="-9" y2="-5" {...sFine} stroke={p.faceInk} />
            <line x1="12" y1="-7" x2="9" y2="-5" {...sFine} stroke={p.faceInk} />
            <line x1="-14" y1="4" x2="-10" y2="3" {...sFine} stroke={p.faceInk} />
            <line x1="14" y1="4" x2="10" y2="3" {...sFine} stroke={p.faceInk} />
            {/* Oxblood rate needle */}
            <g transform={`rotate(${needleDeg + needleWiggle})`}>
              <line
                x1="0"
                y1="3"
                x2="0"
                y2="-13"
                stroke={p.oxblood}
                strokeWidth={2.8}
                strokeLinecap="round"
              />
            </g>
            <circle cx="0" cy="0" r="3.2" fill={p.faceInk} />
            {/* Top brass crown knob */}
            <rect x="-4" y="-29" width="8" height="5" rx="1.5" fill={p.brassLight} {...sFine} />
          </g>
        </g>
      );
    }

    case "commuter":
      // Hanging burnished brass briefcase (homage to tax-cliff-stairs.jpg!)
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Trench coat sleeve extending downward */}
          <path
            d="M 88 135 C 74 148 68 178 65 204 L 78 206 C 81 182 86 160 93 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Briefcase handle */}
          <path
            d="M 55 216 C 55 206 73 206 73 216"
            fill="none"
            stroke={p.ink}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          {/* Hand holding handle */}
          <circle cx="70" cy="208" r="8" fill={spec.skin} {...s} />
          {/* Burnished brass briefcase body */}
          <g transform="rotate(-4 62 238)">
            <rect
              x="30"
              y="216"
              width="62"
              height="44"
              rx="6"
              fill={p.brass}
              {...s}
            />
            {/* Briefcase flap */}
            <path
              d="M 30 231 L 92 231"
              {...sMed}
            />
            {/* Subtle lower shade */}
            <rect x="32" y="248" width="58" height="10" rx="3" fill={p.brassDeep} opacity={0.45} />
            {/* Twin cream/silver clasps */}
            <rect x="44" y="227" width="8" height="9" rx="1.5" fill={p.paperWarm} {...sFine} />
            <rect x="70" y="227" width="8" height="9" rx="1.5" fill={p.paperWarm} {...sFine} />
          </g>
        </g>
      );

    case "homebuyer":
      // Rolled blueprint under arm + gleaming oversized brass house key held up
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Rolled blueprint tucked behind forearm */}
          <g transform="rotate(-22 64 176)">
            <rect
              x="36"
              y="168"
              width="58"
              height="16"
              rx="6"
              fill="#D9E8E1"
              {...s}
            />
            <ellipse cx="40" cy="176" rx="4.5" ry="7.5" fill={p.forestSoft} {...sFine} />
            {/* Brass ribbon tie */}
            <rect x="61" y="167" width="6" height="18" fill={p.brass} {...sFine} />
          </g>
          {/* Sweater upper arm to elbow */}
          <path
            d="M 88 135 C 74 146 66 164 62 182 C 61 187 72 190 76 183 L 91 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Sweater forearm holding key */}
          <path
            d="M 62 183 L 52 150 L 64 146 L 75 180 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Gleaming brass house key */}
          <g transform="translate(50 124) rotate(-20)">
            {/* Key bow (ring) */}
            <circle cx="0" cy="-16" r="11" fill={p.brass} {...s} />
            <circle cx="0" cy="-16" r="4.5" fill={p.paperWarm} {...sMed} />
            {/* Key shaft */}
            <rect x="-3" y="-6" width="6" height="32" rx="2" fill={p.brass} {...sMed} />
            {/* Key teeth */}
            <path
              d="M 3 12 L 10 12 L 10 17 L 3 17 M 3 20 L 12 20 L 12 25 L 3 25"
              fill={p.brass}
              {...sMed}
            />
          </g>
          {/* Hand holding key */}
          <circle cx="56" cy="146" r="8.5" fill={spec.skin} {...s} />
        </g>
      );

    case "ceo-exec":
      // Crisp quarterly earnings report with rising green bars + gleaming brass wristwatch
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Power-suit sleeve */}
          <path
            d="M 88 135 C 72 145 64 170 68 190 L 86 192 L 88 178 L 78 176 L 88 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* White cuff & brass cufflink */}
          <rect x="75" y="177" width="8" height="14" rx="1.5" fill={spec.cuffFill} {...sFine} />
          <circle cx="79" cy="184" r="2.2" fill={p.brass} />
          {/* Quarterly Report document */}
          <g transform="rotate(-7 58 176)">
            <rect
              x="36"
              y="148"
              width="42"
              height="54"
              rx="3"
              fill={p.paperWarm}
              {...s}
            />
            {/* Header rule */}
            <rect x="42" y="154" width="30" height="5" rx="1" fill={p.forest} />
            {/* Mini bar chart */}
            <rect x="44" y="182" width="6" height="12" fill={p.slateLight} {...sFine} />
            <rect x="54" y="175" width="6" height="19" fill={p.forest} {...sFine} />
            <rect x="64" y="166" width="6" height="28" fill={p.brass} {...sFine} />
            <line x1="41" y1="194" x2="73" y2="194" {...sFine} stroke={p.faceInk} />
          </g>
          {/* Hand holding report */}
          <circle cx="80" cy="186" r="8.5" fill={spec.skin} {...s} />
        </g>
      );

    case "regulator":
      // Official red ministerial / SEC dispatch folder with brass crest
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Whitehall coat sleeve */}
          <path
            d="M 88 135 C 72 146 66 170 68 192 L 86 194 L 88 179 L 78 177 L 89 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Official red ministerial folder */}
          <g transform="rotate(-6 60 186)">
            <rect
              x="38"
              y="156"
              width="44"
              height="56"
              rx="4"
              fill={p.oxblood}
              {...s}
            />
            {/* Top tab */}
            <path
              d="M 42 156 L 45 149 L 62 149 L 65 156 Z"
              fill={p.oxbloodDeep}
              {...sMed}
            />
            {/* Brass crest emblem */}
            <circle cx="60" cy="180" r="8.5" fill={p.brass} {...sFine} />
            <circle cx="60" cy="180" r="3.5" fill={p.brassLight} />
            {/* Folder label bars */}
            <line x1="48" y1="196" x2="72" y2="196" stroke={p.paperWarm} strokeWidth={2.4} strokeLinecap="round" />
            <line x1="52" y1="203" x2="68" y2="203" stroke={p.brassLight} strokeWidth={2} strokeLinecap="round" />
          </g>
          {/* Hand holding folder */}
          <circle cx="81" cy="188" r="8.5" fill={spec.skin} {...s} />
        </g>
      );

    case "retail-investor": {
      // Glowing dark-bezel smartphone showing stock ticker candlestick/trend line
      const glowPulse = animated ? 0.85 + Math.sin(t * 3.5) * 0.15 : 1;
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Sage hoodie/overshirt arm bent upward */}
          <path
            d="M 88 138 C 72 148 64 174 64 188 L 76 188 L 86 152 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          <path
            d="M 64 186 L 54 152 L 66 148 L 76 182 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Smartphone with glowing green/amber stock ticker */}
          <g transform="translate(46 126) rotate(-10)">
            {/* Subtle screen aura */}
            <rect
              x="-16"
              y="-26"
              width="32"
              height="52"
              rx="7"
              fill="#34D399"
              opacity={0.18 * glowPulse}
            />
            <rect
              x="-13"
              y="-22"
              width="26"
              height="44"
              rx="4.5"
              fill="#0F172A"
              {...s}
            />
            {/* Screen display */}
            <rect x="-10" y="-17" width="20" height="34" rx="2" fill="#132A24" />
            {/* Ticker line */}
            <polyline
              points="-8,8 -3,3 1,7 5,-4 9,-10"
              fill="none"
              stroke={mood === "stressed" || mood === "shocked" ? "#F87171" : "#34D399"}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Brass ticker bar at top */}
            <line x1="-7" y1="-13" x2="6" y2="-13" stroke={p.brassLight} strokeWidth={1.8} strokeLinecap="round" />
          </g>
          {/* Hand holding phone */}
          <circle cx="56" cy="148" r="8.5" fill={spec.skin} {...s} />
        </g>
      );
    }

    case "shopper":
      // Mustard cardigan arm carrying archival canvas tote bag with baguette, greens & produce
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Sleeve reaching down */}
          <path
            d="M 88 136 C 74 148 68 176 66 202 L 79 204 C 82 180 86 158 93 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Groceries peeking out the top of the tote */}
          <g transform="rotate(-3 60 236)">
            {/* Crusty baguette */}
            <path
              d="M 40 218 L 32 186 C 31 180 39 178 42 184 L 51 218 Z"
              fill="#D99B4E"
              {...sMed}
            />
            <line x1="36" y1="194" x2="42" y2="192" {...sFine} stroke={p.brassDeep} />
            <line x1="39" y1="204" x2="45" y2="202" {...sFine} stroke={p.brassDeep} />
            {/* Leafy green stalks */}
            <path
              d="M 56 218 C 52 200 58 188 64 192 C 68 184 76 190 72 204 L 68 218 Z"
              fill="#1E6B47"
              {...sMed}
            />
            {/* Red apple/tomato peeking */}
            <circle cx="77" cy="210" r="8.5" fill={p.oxblood} {...sMed} />
            {/* Tote straps */}
            <path
              d="M 46 216 C 46 198 74 198 74 216"
              fill="none"
              stroke={p.ink}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            {/* Archival canvas tote body */}
            <path
              d="M 34 214 L 86 214 L 82 266 L 38 266 Z"
              fill="#ECE6D8"
              {...s}
            />
            {/* Forest green editorial stripe across tote */}
            <path d="M 36 234 L 84 234 L 83 243 L 37 243 Z" fill={p.forest} />
            {/* Subtle bottom seam */}
            <line x1="40" y1="258" x2="80" y2="258" {...sFine} stroke={p.inkMuted} />
          </g>
          {/* Hand holding tote strap */}
          <circle cx="71" cy="204" r="8" fill={spec.skin} {...s} />
        </g>
      );

    case "founder":
      // Sleek brushed-silver laptop tucked neatly under left arm
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Blazer sleeve */}
          <path
            d="M 88 136 C 72 146 66 168 68 190 L 86 192 L 88 178 L 78 176 L 89 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Sleek brushed-silver laptop */}
          <g transform="rotate(-10 60 186)">
            <rect
              x="32"
              y="162"
              width="54"
              height="40"
              rx="4.5"
              fill={p.silver}
              {...s}
            />
            {/* Brushed bevel & hinge */}
            <rect x="34" y="194" width="50" height="6" rx="2" fill={p.silverShade} />
            {/* Geometric minimal emblem */}
            <polygon points="59,174 65,182 59,190 53,182" fill={p.forest} {...sFine} />
          </g>
          {/* Hand gripping bottom edge */}
          <circle cx="80" cy="189" r="8.5" fill={spec.skin} {...s} />
        </g>
      );

    case "retiree":
      // Forest-green pension passbook with embossed brass emblem
      return (
        <g transform={`rotate(${totalRotate} 86 138)`}>
          {/* Oxblood cardigan sleeve */}
          <path
            d="M 88 136 C 72 146 66 170 68 190 L 86 192 L 88 178 L 78 176 L 89 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Green pension passbook */}
          <g transform="rotate(-8 60 184)">
            <rect
              x="40"
              y="158"
              width="38"
              height="50"
              rx="3.5"
              fill={p.forest}
              {...s}
            />
            {/* Cream inner pages peeking */}
            <rect x="74" y="162" width="5" height="42" fill={p.paperWarm} {...sFine} />
            {/* Brass shield/book emblem */}
            <rect x="50" y="169" width="16" height="12" rx="2" fill={p.brass} {...sFine} />
            <line x1="48" y1="190" x2="68" y2="190" stroke={p.brassLight} strokeWidth={2.2} strokeLinecap="round" />
            <line x1="51" y1="197" x2="65" y2="197" stroke={p.paperWarm} strokeWidth={1.8} strokeLinecap="round" />
          </g>
          {/* Hand holding passbook */}
          <circle cx="80" cy="188" r="8.5" fill={spec.skin} {...s} />
        </g>
      );
  }
}

/**
 * Renders the character's distinct torso, jacket, lapels, ties, knitwear, and collars (layer 3).
 */
function renderTorso(
  id: EditorialCharacterId,
  spec: CharacterSpec,
  p: CharacterPalette
): React.ReactNode {
  const s = makeStroke(p.ink, SW);
  const sMed = makeStroke(p.ink, SW_MED);
  const sFine = makeStroke(p.ink, SW_FINE);

  switch (id) {
    case "economist":
      return (
        <g>
          {/* Forest-green tweed blazer */}
          <path
            d="M 86 130 C 92 124 148 124 154 130 L 160 226 L 80 226 Z"
            fill={p.forest}
            {...s}
          />
          {/* Screenprint shadow panel */}
          <path d="M 87 132 L 101 130 L 97 224 L 82 224 Z" fill={p.forestDeep} opacity={0.6} />
          {/* Subtle tweed texture hashes */}
          <g stroke={p.forestSoft} strokeWidth={1.5} strokeLinecap="round" opacity={0.75}>
            <line x1="94" y1="162" x2="100" y2="162" />
            <line x1="142" y1="158" x2="148" y2="158" />
            <line x1="92" y1="188" x2="98" y2="188" />
            <line x1="144" y1="186" x2="150" y2="186" />
            <line x1="94" y1="208" x2="100" y2="208" />
            <line x1="140" y1="210" x2="146" y2="210" />
          </g>
          {/* Cream shirt V-neck */}
          <polygon points="107,125 133,125 120,168" fill={p.paperWarm} {...sMed} />
          {/* Blazer lapels */}
          <path d="M 106 126 L 97 146 L 106 150 L 119 170" fill={p.forestSoft} {...sMed} />
          <path d="M 134 126 L 143 146 L 134 150 L 121 170" fill={p.forestSoft} {...sMed} />
          {/* Center jacket line & brass buttons */}
          <line x1="120" y1="170" x2="120" y2="225" {...sMed} />
          <circle cx="126" cy="186" r="2.6" fill={p.brass} />
          <circle cx="126" cy="204" r="2.6" fill={p.brass} />
          {/* Brass folded pocket square */}
          <polygon points="134,162 141,153 149,162" fill={p.brass} {...sFine} />
          <line x1="132" y1="163" x2="151" y2="163" {...sMed} />
        </g>
      );

    case "central-banker":
      return (
        <g>
          {/* Charcoal pinstripe suit jacket */}
          <path
            d="M 85 130 C 92 124 148 124 155 130 L 160 228 L 80 228 Z"
            fill={p.slateDeep}
            {...s}
          />
          {/* Subtle vertical pinstripes */}
          <g stroke={p.slateLight} strokeWidth={1.1} opacity={0.32}>
            <line x1="92" y1="134" x2="89" y2="225" />
            <line x1="102" y1="132" x2="100" y2="225" />
            <line x1="138" y1="132" x2="140" y2="225" />
            <line x1="148" y1="134" x2="151" y2="225" />
          </g>
          {/* Crisp cream shirt V */}
          <polygon points="107,125 133,125 120,174" fill={p.paperWarm} {...sMed} />
          {/* Oxblood silk tie */}
          <polygon points="116,129 124,129 122,137 125,165 120,173 115,165 118,137" fill={p.oxblood} {...sFine} />
          {/* Classic suit lapels */}
          <path d="M 106 126 L 96 148 L 106 152 L 120 176" fill={p.slate} {...sMed} />
          <path d="M 134 126 L 144 148 L 134 152 L 120 176" fill={p.slate} {...sMed} />
          {/* Jacket closure & buttons */}
          <line x1="120" y1="176" x2="120" y2="227" {...sMed} />
          <circle cx="126" cy="190" r="2.6" fill={p.silver} />
          <circle cx="126" cy="208" r="2.6" fill={p.silver} />
          {/* Cream pocket square */}
          <polygon points="135,160 148,160 145,154 137,156" fill={p.paperWarm} {...sFine} />
        </g>
      );

    case "commuter":
      return (
        <g>
          {/* Long dark trench coat (direct aesthetic homage to tax-cliff-stairs.jpg) */}
          <path
            d="M 85 130 C 92 124 148 124 155 130 L 164 252 L 76 252 Z"
            fill={p.charcoal}
            {...s}
          />
          {/* Subtle forest-green inner coat lining slit down center */}
          <rect x="117" y="168" width="6" height="82" fill={p.forest} />
          {/* Crisp cream shirt collar & oxblood tie */}
          <polygon points="108,125 132,125 120,164" fill={p.paperWarm} {...sMed} />
          <polygon points="116,128 124,128 122,136 124,158 120,164 116,158 118,136" fill={p.oxblood} {...sFine} />
          {/* Trench lapels */}
          <path d="M 107 126 L 95 148 L 107 154 L 120 170" fill={p.slateDeep} {...sMed} />
          <path d="M 133 126 L 145 148 L 133 154 L 120 170" fill={p.slateDeep} {...sMed} />
          {/* Trench coat belt & brass buckle */}
          <rect x="82" y="192" width="76" height="10" fill={p.slateDeep} {...sMed} />
          <rect x="114" y="190" width="12" height="14" rx="2" fill={p.brass} {...sFine} />
          {/* Trench buttons */}
          <circle cx="107" cy="176" r="2.4" fill={p.slateLight} />
          <circle cx="133" cy="176" r="2.4" fill={p.slateLight} />
        </g>
      );

    case "homebuyer":
      return (
        <g>
          {/* Warm cream cable-knit sweater */}
          <path
            d="M 86 130 C 92 124 148 124 154 130 L 158 220 L 82 220 Z"
            fill="#F2EBDC"
            {...s}
          />
          {/* Subtle screenprint side shade */}
          <path d="M 87 132 L 100 130 L 97 218 L 84 218 Z" fill="#DFD5BF" opacity={0.65} />
          {/* Ribbed hem */}
          <rect x="82" y="210" width="76" height="10" rx="2" fill="#E5DBC6" {...sMed} />
          {/* Cable-knit diamond stitch pattern */}
          <g stroke="#B8AC96" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 120 152 L 128 164 L 120 176 L 112 164 Z" />
            <path d="M 120 176 L 128 188 L 120 200 L 112 188 Z" />
            <line x1="100" y1="150" x2="98" y2="204" strokeDasharray="5 5" />
            <line x1="140" y1="150" x2="142" y2="204" strokeDasharray="5 5" />
          </g>
          {/* Forest-green shirt collar peeking over sweater neckline */}
          <path d="M 103 125 L 120 144 L 137 125" fill="none" stroke={p.ink} strokeWidth={2.6} strokeLinecap="round" />
          <polygon points="104,122 119,138 109,141 99,131" fill={p.forest} {...sMed} />
          <polygon points="136,122 121,138 131,141 141,131" fill={p.forest} {...sMed} />
        </g>
      );

    case "ceo-exec":
      return (
        <g>
          {/* Tailored double-breasted forest-slate power suit */}
          <path
            d="M 83 129 C 91 123 149 123 157 129 L 160 228 L 80 228 Z"
            fill="#16362E"
            {...s}
          />
          {/* Left screenprint depth */}
          <path d="M 84 131 L 98 129 L 96 226 L 82 226 Z" fill="#0E251F" opacity={0.65} />
          {/* Cream shirt & brass-gold tie */}
          <polygon points="108,125 132,125 120,162" fill={p.paperWarm} {...sMed} />
          <polygon points="116,128 124,128 122,135 124,156 120,162 116,156 118,135" fill={p.brass} {...sFine} />
          {/* Wide peaked double-breasted lapels */}
          <path d="M 107 125 L 91 140 L 103 149 L 120 168" fill="#1F4A3F" {...sMed} />
          <path d="M 133 125 L 149 140 L 137 149 L 120 168" fill="#1F4A3F" {...sMed} />
          {/* Double-breasted overlap & 4 brass buttons */}
          <line x1="126" y1="168" x2="126" y2="226" {...sMed} />
          <circle cx="109" cy="182" r="3" fill={p.brass} {...sFine} />
          <circle cx="131" cy="182" r="3" fill={p.brass} {...sFine} />
          <circle cx="109" cy="202" r="3" fill={p.brass} {...sFine} />
          <circle cx="131" cy="202" r="3" fill={p.brass} {...sFine} />
        </g>
      );

    case "regulator":
      return (
        <g>
          {/* Structured Whitehall / Treasury dark slate coat */}
          <path
            d="M 85 130 C 92 124 148 124 155 130 L 163 248 L 77 248 Z"
            fill="#283242"
            {...s}
          />
          <path d="M 86 132 L 99 130 L 94 246 L 79 246 Z" fill="#1B2330" opacity={0.65} />
          {/* Crisp cream blouse/shirt & dark scarf/tie */}
          <polygon points="107,125 133,125 120,168" fill={p.paperWarm} {...sMed} />
          <line x1="120" y1="132" x2="120" y2="165" stroke={p.slateLight} strokeWidth={2} />
          {/* Sharp notched lapels */}
          <path d="M 106 126 L 96 148 L 106 152 L 120 172" fill="#364459" {...sMed} />
          <path d="M 134 126 L 144 148 L 134 152 L 120 172" fill="#364459" {...sMed} />
          {/* Signature oxblood enamel lapel pin */}
          <circle cx="136" cy="144" r="4.5" fill={p.oxblood} {...sFine} />
          <circle cx="136" cy="144" r="1.5" fill={p.brassLight} />
          {/* Coat center line & flap pockets */}
          <line x1="120" y1="172" x2="120" y2="246" {...sMed} />
          <line x1="90" y1="204" x2="108" y2="204" {...sMed} />
          <line x1="132" y1="204" x2="150" y2="204" {...sMed} />
          <circle cx="126" cy="188" r="2.6" fill={p.brass} />
          <circle cx="126" cy="212" r="2.6" fill={p.brass} />
        </g>
      );

    case "retail-investor":
      return (
        <g>
          {/* Modern sage-green overshirt / hoodie */}
          <path
            d="M 86 130 C 93 124 147 124 154 130 L 158 220 L 82 220 Z"
            fill={p.sage}
            {...s}
          />
          <path d="M 87 132 L 100 130 L 97 218 L 84 218 Z" fill={p.sageDeep} opacity={0.6} />
          {/* Hoodie kangaroo pocket */}
          <path d="M 96 188 L 144 188 L 149 214 L 91 214 Z" fill={p.sageDeep} opacity={0.55} {...sMed} />
          {/* Cream hoodie drawstrings */}
          <path d="M 113 138 L 112 168" stroke={p.paperWarm} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M 127 138 L 128 164" stroke={p.paperWarm} strokeWidth={2.6} strokeLinecap="round" />
          {/* Over-ear headphones resting around neck */}
          <path
            d="M 101 124 C 102 142 138 142 139 124"
            fill="none"
            stroke={p.slateDeep}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          {/* Left headphone cup */}
          <rect x="94" y="128" width="12" height="19" rx="5" fill={p.charcoal} {...sMed} />
          <line x1="97" y1="133" x2="97" y2="142" stroke={p.brass} strokeWidth={2} strokeLinecap="round" />
          {/* Right headphone cup */}
          <rect x="134" y="128" width="12" height="19" rx="5" fill={p.charcoal} {...sMed} />
          <line x1="143" y1="133" x2="143" y2="142" stroke={p.brass} strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case "shopper":
      return (
        <g>
          {/* Cream inner minimalist tee */}
          <rect x="102" y="126" width="36" height="96" fill={p.paperWarm} {...sMed} />
          {/* Subtle forest editorial horizontal stripes on tee */}
          <line x1="106" y1="148" x2="134" y2="148" stroke={p.forest} strokeWidth={2.2} />
          <line x1="106" y1="162" x2="134" y2="162" stroke={p.forest} strokeWidth={2.2} />
          <line x1="106" y1="176" x2="134" y2="176" stroke={p.forest} strokeWidth={2.2} />
          <line x1="106" y1="190" x2="134" y2="190" stroke={p.forest} strokeWidth={2.2} />
          {/* Mustard/brass open trench cardigan left & right panels */}
          <path
            d="M 85 130 C 90 124 108 124 108 126 L 106 246 L 78 246 Z"
            fill={p.brass}
            {...s}
          />
          <path
            d="M 155 130 C 150 124 132 124 132 126 L 134 246 L 162 246 Z"
            fill={p.brass}
            {...s}
          />
          {/* Deep ochre cardigan lapels */}
          <path d="M 108 126 L 97 154 L 106 164 L 107 244" fill={p.brassDeep} opacity={0.45} />
          <path d="M 132 126 L 143 154 L 134 164 L 133 244" fill={p.brassDeep} opacity={0.45} />
          {/* Cardigan patch pockets */}
          <rect x="85" y="198" width="16" height="18" rx="2.5" fill={p.brassDeep} opacity={0.5} {...sMed} />
          <rect x="139" y="198" width="16" height="18" rx="2.5" fill={p.brassDeep} opacity={0.5} {...sMed} />
        </g>
      );

    case "founder":
      return (
        <g>
          {/* Tailored warm-slate unstructured blazer */}
          <path
            d="M 86 130 C 92 124 148 124 154 130 L 159 224 L 81 224 Z"
            fill={p.slateMid}
            {...s}
          />
          <path d="M 87 132 L 100 130 L 97 222 L 83 222 Z" fill={p.slate} opacity={0.65} />
          {/* Smart dark charcoal turtleneck underneath */}
          <path
            d="M 106 122 L 134 122 L 132 222 L 108 222 Z"
            fill={p.charcoal}
            {...sMed}
          />
          {/* High mock-neck turtleneck collar */}
          <rect x="108" y="114" width="24" height="14" rx="4" fill={p.charcoal} {...s} />
          {/* Minimal modern slim lapels */}
          <path d="M 106 125 L 97 150 L 107 158 L 111 196" fill={p.slate} {...sMed} />
          <path d="M 134 125 L 143 150 L 133 158 L 129 196" fill={p.slate} {...sMed} />
          {/* Subtle brass lapel stitch detail */}
          <line x1="133" y1="142" x2="138" y2="143" stroke={p.brass} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );

    case "retiree":
      return (
        <g>
          {/* Warm oxblood button-up cardigan */}
          <path
            d="M 86 130 C 92 124 148 124 154 130 L 158 222 L 82 222 Z"
            fill="#9F1C22"
            {...s}
          />
          <path d="M 87 132 L 100 130 L 97 220 L 84 220 Z" fill={p.oxbloodDeep} opacity={0.65} />
          {/* Ribbed cardigan hem */}
          <rect x="82" y="212" width="76" height="10" rx="2" fill={p.oxbloodDeep} {...sMed} />
          {/* Crisp cream collared shirt inside V-neck */}
          <polygon points="106,125 134,125 120,162" fill={p.paperWarm} {...sMed} />
          <polygon points="105,123 119,138 110,141 101,131" fill={p.paperWarm} {...sMed} />
          <polygon points="135,123 121,138 130,141 139,131" fill={p.paperWarm} {...sMed} />
          {/* Cardigan placket & warm brass buttons */}
          <line x1="120" y1="162" x2="120" y2="221" {...sMed} />
          <circle cx="120" cy="174" r="3" fill={p.brassLight} {...sFine} />
          <circle cx="120" cy="190" r="3" fill={p.brassLight} {...sFine} />
          <circle cx="120" cy="205" r="3" fill={p.brassLight} {...sFine} />
        </g>
      );
  }
}

/**
 * Renders hair (back layer and front layer) + hats for each of the 10 archetypes.
 */
function renderBackHair(
  id: EditorialCharacterId,
  spec: CharacterSpec,
  p: CharacterPalette
): React.ReactNode {
  const s = makeStroke(p.ink, SW);
  switch (id) {
    case "economist":
      // Classic academic low chignon bun behind head
      return (
        <g>
          <circle cx="88" cy="70" r="15" fill={spec.hair} {...s} />
          <path d="M 86 58 C 80 70 84 86 92 94 L 146 92 C 152 80 152 64 146 56 Z" fill={spec.hair} {...s} />
        </g>
      );
    case "regulator":
      // Sharp structured architectural bob
      return (
        <path
          d="M 86 68 C 84 86 84 102 90 108 L 150 108 C 156 102 156 86 154 68 Z"
          fill={spec.hair}
          {...s}
        />
      );
    case "shopper":
      // Voluminous warm editorial curls puff silhouette
      return (
        <g>
          <circle cx="88" cy="72" r="18" fill={spec.hair} {...s} />
          <circle cx="152" cy="72" r="16" fill={spec.hair} {...s} />
          <circle cx="94" cy="90" r="14" fill={spec.hair} {...s} />
          <circle cx="146" cy="90" r="13" fill={spec.hair} {...s} />
        </g>
      );
    case "retiree":
      // Soft silver editorial waves + gentle crown bun
      return (
        <g>
          <circle cx="118" cy="38" r="15" fill={spec.hair} {...s} />
          <path
            d="M 88 66 C 84 82 86 98 94 104 L 146 104 C 154 98 156 82 152 66 Z"
            fill={spec.hair}
            {...s}
          />
        </g>
      );
    default:
      return null;
  }
}

function renderFrontHairAndHeadwear(
  id: EditorialCharacterId,
  spec: CharacterSpec,
  p: CharacterPalette
): React.ReactNode {
  const s = makeStroke(p.ink, SW);
  const sMed = makeStroke(p.ink, SW_MED);

  switch (id) {
    case "economist":
      return (
        <g>
          <path
            d="M 90 74 C 88 46 112 36 134 42 C 148 46 152 58 150 72 C 144 60 132 54 114 57 C 102 59 95 66 90 74 Z"
            fill={spec.hair}
            {...s}
          />
          <path d="M 106 46 C 118 44 132 46 142 54" fill="none" stroke={p.inkMuted} strokeWidth={1.6} opacity={0.45} />
        </g>
      );

    case "central-banker":
      // Distinguished swept silver hair
      return (
        <g>
          <path
            d="M 90 74 C 87 48 106 34 132 38 C 147 40 154 52 150 72 C 145 58 134 52 114 54 C 102 55 96 63 90 74 Z"
            fill={spec.hair}
            {...s}
          />
          {/* Swept silver wave lines */}
          <path d="M 102 47 C 118 42 134 43 144 51" fill="none" stroke={spec.hairShade} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M 98 54 C 112 49 128 49 138 54" fill="none" stroke={spec.hairShade} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      );

    case "commuter":
      // Classic charcoal fedora with oxblood hatband (signature MARGINAL motif!)
      return (
        <g>
          {/* Short neat hair beneath hat */}
          <path d="M 91 66 L 94 75 L 91 75 Z" fill={spec.hair} />
          <path d="M 149 66 L 146 75 L 149 75 Z" fill={spec.hair} />
          {/* Fedora crown */}
          <path
            d="M 92 56 L 98 30 C 102 25 114 27 120 29 C 126 27 138 25 142 30 L 148 56 Z"
            fill={p.charcoal}
            {...s}
          />
          {/* Oxblood hatband */}
          <path d="M 93 48 L 147 48 L 148 56 L 92 56 Z" fill={p.oxblood} {...sMed} />
          {/* Crisp angled fedora brim */}
          <path
            d="M 76 58 C 96 52 144 52 164 58 C 166 60 164 63 158 63 C 138 59 102 59 82 63 C 76 63 74 60 76 58 Z"
            fill={p.charcoal}
            {...s}
          />
        </g>
      );

    case "homebuyer":
      // Textured geometric dark curly crop
      return (
        <g>
          <path
            d="M 90 70 C 86 58 92 44 104 40 C 112 33 130 33 138 41 C 150 43 156 56 150 70 C 144 58 134 54 120 54 C 106 54 96 58 90 70 Z"
            fill={spec.hair}
            {...s}
          />
          {/* Subtle curl texture arcs */}
          <path d="M 104 46 C 108 42 114 43 116 47" fill="none" stroke={p.slateMid} strokeWidth={1.8} strokeLinecap="round" />
          <path d="M 124 44 C 129 41 135 43 137 47" fill="none" stroke={p.slateMid} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      );

    case "ceo-exec":
      // Sleek architectural swept-back executive hair
      return (
        <g>
          <path
            d="M 90 73 C 88 50 100 38 122 36 C 142 35 154 47 150 72 C 146 57 136 52 119 52 C 103 52 95 59 90 73 Z"
            fill={spec.hair}
            {...s}
          />
          {/* Subtle silver temple streak */}
          <path d="M 93 64 L 98 56" stroke={p.silverShade} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M 147 64 L 143 56" stroke={p.silverShade} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      );

    case "regulator":
      // Sharp structured part over bob
      return (
        <path
          d="M 88 74 C 86 48 104 37 126 39 C 146 41 154 54 152 74 C 144 58 132 54 114 55 C 100 56 93 64 88 74 Z"
          fill={spec.hair}
          {...s}
        />
      );

    case "retail-investor":
      // Modern tousled quiff / fringe
      return (
        <g>
          <path
            d="M 90 72 C 88 52 98 38 118 35 C 134 33 148 39 156 48 C 154 57 152 65 150 72 C 144 59 136 53 122 55 C 110 56 100 60 90 72 Z"
            fill={spec.hair}
            {...s}
          />
          <path d="M 116 42 C 128 40 139 42 146 48" fill="none" stroke="#6B4A35" strokeWidth={2} strokeLinecap="round" />
        </g>
      );

    case "shopper":
      // Crown curls + small brass hoop earrings
      return (
        <g>
          <path
            d="M 88 68 C 86 46 104 34 122 36 C 142 36 154 48 152 68 C 144 56 133 52 120 53 C 106 53 95 57 88 68 Z"
            fill={spec.hair}
            {...s}
          />
          {/* Brass hoop earrings */}
          <circle cx="89" cy="91" r="4.5" fill="none" stroke={p.brass} strokeWidth={2.4} />
          <circle cx="151" cy="91" r="4.5" fill="none" stroke={p.brass} strokeWidth={2.4} />
        </g>
      );

    case "founder":
      // Clean modern short textured cut
      return (
        <path
          d="M 90 72 C 89 48 103 38 122 38 C 140 38 152 48 150 72 C 146 58 135 53 120 53 C 105 53 95 59 90 72 Z"
          fill={spec.hair}
          {...s}
        />
      );

    case "retiree":
      // Soft silver parted waves
      return (
        <g>
          <path
            d="M 89 72 C 87 48 104 37 122 38 C 140 38 153 49 151 72 C 143 58 134 54 121 55 C 107 55 96 60 89 72 Z"
            fill={spec.hair}
            {...s}
          />
          <path d="M 100 49 C 110 44 122 44 134 49" fill="none" stroke={spec.hairShade} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
  }
}

/**
 * Renders eyewear (tortoiseshell glasses, brass spectacles, round retiree glasses)
 * cleanly on top of the eyes.
 */
function renderEyewear(
  id: EditorialCharacterId,
  p: CharacterPalette
): React.ReactNode {
  if (id === "economist") {
    // Tortoiseshell round-square academic glasses
    return (
      <g>
        <rect
          x="97"
          y="68"
          width="20"
          height="15"
          rx="5"
          fill="#FAF6EE"
          fillOpacity={0.18}
          stroke="#6B3410"
          strokeWidth={3}
        />
        <rect
          x="123"
          y="68"
          width="20"
          height="15"
          rx="5"
          fill="#FAF6EE"
          fillOpacity={0.18}
          stroke="#6B3410"
          strokeWidth={3}
        />
        <line x1="117" y1="74" x2="123" y2="74" stroke="#6B3410" strokeWidth={2.8} />
        <line x1="92" y1="73" x2="97" y2="73" stroke="#6B3410" strokeWidth={2.4} />
        <line x1="143" y1="73" x2="148" y2="73" stroke="#6B3410" strokeWidth={2.4} />
        {/* Crisp lens glints */}
        <line x1="101" y1="72" x2="105" y2="72" stroke="#FFFFFF" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
        <line x1="127" y1="72" x2="131" y2="72" stroke="#FFFFFF" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
      </g>
    );
  }

  if (id === "regulator") {
    // Sleek rectangular brass spectacles
    return (
      <g>
        <rect
          x="98"
          y="69"
          width="19"
          height="13"
          rx="2.5"
          fill="#FAF6EE"
          fillOpacity={0.16}
          stroke={p.brass}
          strokeWidth={2.6}
        />
        <rect
          x="123"
          y="69"
          width="19"
          height="13"
          rx="2.5"
          fill="#FAF6EE"
          fillOpacity={0.16}
          stroke={p.brass}
          strokeWidth={2.6}
        />
        <line x1="117" y1="75" x2="123" y2="75" stroke={p.brass} strokeWidth={2.4} />
        <line x1="92" y1="74" x2="98" y2="74" stroke={p.brass} strokeWidth={2} />
        <line x1="142" y1="74" x2="148" y2="74" stroke={p.brass} strokeWidth={2} />
      </g>
    );
  }

  if (id === "retiree") {
    // Classic round brass/gold spectacles
    return (
      <g>
        <circle
          cx="108"
          cy="76"
          r="9.5"
          fill="#FAF6EE"
          fillOpacity={0.18}
          stroke={p.brassDeep}
          strokeWidth={2.6}
        />
        <circle
          cx="132"
          cy="76"
          r="9.5"
          fill="#FAF6EE"
          fillOpacity={0.18}
          stroke={p.brassDeep}
          strokeWidth={2.6}
        />
        <path d="M 117.5 76 C 119 74 121 74 122.5 76" fill="none" stroke={p.brassDeep} strokeWidth={2.4} />
        <line x1="92" y1="75" x2="98.5" y2="75" stroke={p.brassDeep} strokeWidth={2.2} />
        <line x1="141.5" y1="75" x2="148" y2="75" stroke={p.brassDeep} strokeWidth={2.2} />
      </g>
    );
  }

  return null;
}

/**
 * Renders mood-driven facial expression (eyebrows, eyes, nose, mouth) with natural blink.
 */
function renderFaceExpression(
  mood: CharacterMood,
  isBlinking: boolean,
  p: CharacterPalette,
  browColor: string
): React.ReactNode {
  const fInk = p.faceInk;

  // Minimalist geometric editorial nose
  const nose = (
    <path
      d="M 121 72 L 124 83 L 119 85"
      fill="none"
      stroke={fInk}
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  // Eyebrows per mood
  let brows: React.ReactNode;
  switch (mood) {
    case "neutral":
      brows = (
        <g stroke={browColor} strokeWidth={2.6} strokeLinecap="round" fill="none">
          <path d="M 103 66 Q 109 64 114 66" />
          <path d="M 126 66 Q 132 64 137 66" />
        </g>
      );
      break;
    case "pointing":
      brows = (
        <g stroke={browColor} strokeWidth={2.7} strokeLinecap="round" fill="none">
          <path d="M 103 65 Q 109 62 115 65" />
          <path d="M 126 64 Q 132 61 138 64" />
        </g>
      );
      break;
    case "thinking":
      // Asymmetric inquisitive brows
      brows = (
        <g stroke={browColor} strokeWidth={2.7} strokeLinecap="round" fill="none">
          <path d="M 103 67 L 114 66" />
          <path d="M 126 63 Q 132 59 138 63" />
        </g>
      );
      break;
    case "shocked":
      brows = (
        <g stroke={browColor} strokeWidth={2.8} strokeLinecap="round" fill="none">
          <path d="M 102 63 Q 108 58 115 62" />
          <path d="M 126 62 Q 132 58 139 63" />
        </g>
      );
      break;
    case "celebrating":
      brows = (
        <g stroke={browColor} strokeWidth={2.7} strokeLinecap="round" fill="none">
          <path d="M 103 64 Q 109 60 115 64" />
          <path d="M 126 64 Q 132 60 138 64" />
        </g>
      );
      break;
    case "stressed":
      // Furrowed inward slanted brows
      brows = (
        <g stroke={browColor} strokeWidth={2.9} strokeLinecap="round" fill="none">
          <path d="M 103 63 L 115 68" />
          <path d="M 138 63 L 126 68" />
        </g>
      );
      break;
  }

  // Eyes per mood (respecting natural blink except on celebrating arc eyes)
  let eyes: React.ReactNode;
  if (mood === "celebrating") {
    eyes = (
      <g stroke={fInk} strokeWidth={2.9} strokeLinecap="round" fill="none">
        <path d="M 104 77 Q 109 71 114 77" />
        <path d="M 127 77 Q 132 71 137 77" />
      </g>
    );
  } else if (isBlinking) {
    eyes = (
      <g stroke={fInk} strokeWidth={2.6} strokeLinecap="round">
        <line x1="104" y1="76" x2="113" y2="76" />
        <line x1="127" y1="76" x2="136" y2="76" />
      </g>
    );
  } else if (mood === "shocked") {
    eyes = (
      <g>
        <ellipse cx="109" cy="75" rx="5.2" ry="6" fill="#FFFDF8" stroke={fInk} strokeWidth={2.3} />
        <circle cx="109.5" cy="75" r="2.2" fill={fInk} />
        <ellipse cx="132" cy="75" rx="5.2" ry="6" fill="#FFFDF8" stroke={fInk} strokeWidth={2.3} />
        <circle cx="132.5" cy="75" r="2.2" fill={fInk} />
      </g>
    );
  } else if (mood === "stressed") {
    eyes = (
      <g>
        <ellipse cx="109" cy="76" rx="3" ry="2.6" fill={fInk} />
        <ellipse cx="132" cy="76" rx="3" ry="2.6" fill={fInk} />
        {/* Subtle tension bags under eyes */}
        <path d="M 105 81 Q 109 83 113 81" fill="none" stroke={fInk} strokeWidth={1.4} opacity={0.45} strokeLinecap="round" />
        <path d="M 128 81 Q 132 83 136 81" fill="none" stroke={fInk} strokeWidth={1.4} opacity={0.45} strokeLinecap="round" />
      </g>
    );
  } else {
    const dx = mood === "pointing" ? 1.3 : mood === "thinking" ? 1.5 : 0.5;
    const dy = mood === "thinking" ? -1.4 : 0;
    eyes = (
      <g>
        <ellipse cx={109 + dx} cy={75.5 + dy} rx="2.9" ry="3.4" fill={fInk} />
        <ellipse cx={132 + dx} cy={75.5 + dy} rx="2.9" ry="3.4" fill={fInk} />
      </g>
    );
  }

  // Mouth per mood
  let mouth: React.ReactNode;
  switch (mood) {
    case "neutral":
      mouth = (
        <path
          d="M 113 94 Q 121 98 128 93.5"
          fill="none"
          stroke={fInk}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
      break;
    case "pointing":
      // Engaged explainer open mouth
      mouth = (
        <path
          d="M 114 93 Q 121 91 128 93 C 128 99 114 99 114 93 Z"
          fill={fInk}
          stroke={fInk}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      );
      break;
    case "thinking":
      // Pursed contemplative slight side line
      mouth = (
        <path
          d="M 115 95.5 Q 122 93.5 127 95"
          fill="none"
          stroke={fInk}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
      break;
    case "shocked":
      // Open O mouth
      mouth = (
        <ellipse
          cx="121"
          cy="96"
          rx="5.5"
          ry="7"
          fill={p.oxbloodDeep}
          stroke={fInk}
          strokeWidth={2.5}
        />
      );
      break;
    case "celebrating":
      // Joyful editorial open smile
      mouth = (
        <path
          d="M 111 92 Q 121 93 131 92 C 130 102 112 102 111 92 Z"
          fill="#FFFDF8"
          stroke={fInk}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      );
      break;
    case "stressed":
      // Tight wavy stress mouth
      mouth = (
        <path
          d="M 111 96 Q 116 92.5 121 96 Q 126 99.5 131 95.5"
          fill="none"
          stroke={fInk}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
      break;
  }

  return (
    <g>
      {brows}
      {eyes}
      {nose}
      {mouth}
    </g>
  );
}

/**
 * Renders the character's right (expressive gesture) arm & hand, adapting dramatically to all 6 moods!
 * Pivots cleanly from right shoulder (154, 138).
 */
function renderGestureArm(
  id: EditorialCharacterId,
  spec: CharacterSpec,
  p: CharacterPalette,
  mood: CharacterMood,
  gestureSwayDeg: number
): React.ReactNode {
  const s = makeStroke(p.ink, SW);
  const sMed = makeStroke(p.ink, SW_MED);
  const sFine = makeStroke(p.ink, SW_FINE);

  const hasPointer = id === "economist";
  const hasGoldPen = id === "ceo-exec";

  switch (mood) {
    case "neutral":
      return (
        <g transform={`rotate(${gestureSwayDeg * 0.4} 154 138)`}>
          <path
            d="M 152 135 C 166 148 172 178 174 205 L 160 207 C 158 184 154 162 147 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Cuff + watch for CEO */}
          <rect x="160" y="200" width="13" height="6" rx="1.5" fill={spec.cuffFill} {...sFine} />
          {hasGoldPen && (
            <rect x="160" y="203" width="13" height="4" rx="1" fill={p.brass} {...sFine} />
          )}
          {/* Relaxed hand */}
          <circle cx="167" cy="212" r="8.5" fill={spec.skin} {...s} />
          {hasPointer && (
            <line
              x1="169"
              y1="212"
              x2="196"
              y2="246"
              stroke="#7C4A22"
              strokeWidth={4}
              strokeLinecap="round"
            />
          )}
          {hasGoldPen && (
            <line
              x1="168"
              y1="212"
              x2="184"
              y2="225"
              stroke={p.brass}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          )}
        </g>
      );

    case "pointing":
      return (
        <g transform={`rotate(${gestureSwayDeg} 154 138)`}>
          {/* Raised explaining arm */}
          <path
            d="M 152 134 C 168 142 182 144 200 135 L 204 148 C 182 158 164 157 148 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Cuff */}
          <rect
            x="196"
            y="134"
            width="7"
            height="14"
            rx="1.5"
            transform="rotate(-14 200 141)"
            fill={spec.cuffFill}
            {...sFine}
          />
          {hasGoldPen && (
            <rect
              x="194"
              y="135"
              width="4.5"
              height="13"
              rx="1"
              transform="rotate(-14 196 141)"
              fill={p.brass}
              {...sFine}
            />
          )}
          {/* Crisp editorial pointing hand */}
          <path
            d="M 203 135 L 222 130 C 226 129 227 135 223 136 L 211 140 C 214 144 211 149 205 148 L 201 146 Z"
            fill={spec.skin}
            {...s}
          />
          {/* Economist wooden lecture pointer extending neatly! */}
          {hasPointer && (
            <g>
              <line
                x1="214"
                y1="133"
                x2="236"
                y2="112"
                stroke="#7C4A22"
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle cx="236" cy="112" r="2.8" fill={p.brass} />
            </g>
          )}
          {/* CEO gold fountain pen gesturing */}
          {hasGoldPen && (
            <line
              x1="214"
              y1="133"
              x2="230"
              y2="122"
              stroke={p.brass}
              strokeWidth={3.6}
              strokeLinecap="round"
            />
          )}
        </g>
      );

    case "thinking":
      return (
        <g transform={`rotate(${gestureSwayDeg * 0.35} 154 138)`}>
          {/* Upper arm out to elbow */}
          <path
            d="M 152 135 C 166 144 176 158 175 170 L 162 172 C 162 162 156 152 147 148 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Forearm folded thoughtfully up to chin */}
          <path
            d="M 174 168 L 146 116 L 135 122 L 162 172 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Hand resting neatly near chin */}
          <path
            d="M 134 114 C 138 107 148 110 147 118 C 146 124 138 126 134 121 Z"
            fill={spec.skin}
            {...s}
          />
          {/* Subtle finger line */}
          <line x1="136" y1="115" x2="142" y2="114" {...sFine} stroke={p.faceInk} />
        </g>
      );

    case "shocked":
      return (
        <g transform={`rotate(${gestureSwayDeg * 0.7} 154 138)`}>
          {/* Startled arm pulled upward/outward */}
          <path
            d="M 152 135 C 168 142 180 152 186 146 L 198 118 L 186 113 L 176 134 L 150 147 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Open startled hand */}
          <circle cx="195" cy="111" r="8.5" fill={spec.skin} {...s} />
          <line x1="192" y1="103" x2="190" y2="96" {...sMed} />
          <line x1="197" y1="102" x2="198" y2="95" {...sMed} />
          <line x1="202" y1="105" x2="206" y2="99" {...sMed} />
        </g>
      );

    case "celebrating":
      return (
        <g transform={`rotate(${gestureSwayDeg * 1.1} 154 138)`}>
          {/* Triumphant raised arm */}
          <path
            d="M 151 134 C 168 128 184 112 197 86 L 185 80 C 173 102 162 114 147 126 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          <rect
            x="185"
            y="81"
            width="13"
            height="6"
            rx="1.5"
            transform="rotate(28 191 84)"
            fill={spec.cuffFill}
            {...sFine}
          />
          {/* Raised joyful hand */}
          <circle cx="195" cy="76" r="9" fill={spec.skin} {...s} />
          {hasPointer && (
            <line
              x1="197"
              y1="72"
              x2="218"
              y2="46"
              stroke="#7C4A22"
              strokeWidth={4}
              strokeLinecap="round"
            />
          )}
          {hasGoldPen && (
            <line
              x1="197"
              y1="72"
              x2="212"
              y2="56"
              stroke={p.brass}
              strokeWidth={3.6}
              strokeLinecap="round"
            />
          )}
        </g>
      );

    case "stressed":
      return (
        <g transform={`rotate(${gestureSwayDeg * 0.4} 154 138)`}>
          {/* Bent arm raised tightly to temple */}
          <path
            d="M 152 137 C 169 142 182 146 182 138 L 166 86 L 154 90 L 168 131 L 148 147 Z"
            fill={spec.sleeveFill}
            {...s}
          />
          {/* Hand pressing near temple */}
          <circle cx="156" cy="84" r="8.5" fill={spec.skin} {...s} />
        </g>
      );
  }
}

/**
 * Renders mood-specific editorial micro-accents.
 * Drawn OUTSIDE the horizontal mirror flip so glyphs like `?` always read correctly!
 */
function renderMoodAccents(
  mood: CharacterMood,
  facing: "left" | "right",
  p: CharacterPalette,
  t: number,
  animated: boolean
): React.ReactNode {
  const isLeft = facing === "left";
  const pulse = animated ? 0.85 + Math.sin(t * 4.2) * 0.15 : 1;
  const floatY = animated ? Math.sin(t * 2.6) * 2.5 : 0;

  switch (mood) {
    case "pointing": {
      const tipX = isLeft ? 10 : 228;
      const dir = isLeft ? -1 : 1;
      return (
        <g opacity={pulse} stroke={p.brass} strokeWidth={3} strokeLinecap="round">
          <line x1={tipX} y1={122} x2={tipX + dir * 7} y2={118} />
          <line x1={tipX + dir * 2} y1={134} x2={tipX + dir * 9} y2={134} />
          <line x1={tipX} y1={146} x2={tipX + dir * 7} y2={150} />
        </g>
      );
    }

    case "thinking": {
      const qx = isLeft ? 54 : 186;
      return (
        <g transform={`translate(${qx} ${42 + floatY})`}>
          {/* Crisp dashed ? accent in brass gold */}
          <path
            d="M -7 -10 C -7 -20 9 -20 9 -10 C 9 -3 1 -2 1 5"
            fill="none"
            stroke={p.brass}
            strokeWidth={3.6}
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <circle cx="1" cy="13" r="2.6" fill={p.brass} />
          {/* Tiny floating contemplative dots */}
          <circle cx={isLeft ? 18 : -18} cy="22" r="3" fill={p.brass} opacity={0.85} />
          <circle cx={isLeft ? 25 : -25} cy="30" r="2" fill={p.brass} opacity={0.6} />
        </g>
      );
    }

    case "shocked": {
      // Iconic three sharp oxblood exclamation strokes (echoing tax-cliff-stairs.jpg!)
      const ax = isLeft ? 64 : 176;
      const dir = isLeft ? -1 : 1;
      const s = animated ? 0.94 + Math.sin(t * 6.0) * 0.08 : 1;
      return (
        <g
          transform={`translate(${ax} 56) scale(${s})`}
          stroke={p.oxblood}
          strokeWidth={4.2}
          strokeLinecap="round"
        >
          <line x1={dir * 2} y1={-14} x2={dir * 18} y2={-28} />
          <line x1={dir * 6} y1={-1} x2={dir * 26} y2={-4} />
          <line x1={dir * 4} y1={12} x2={dir * 21} y2={20} />
        </g>
      );
    }

    case "celebrating": {
      const sparkScale = animated ? 0.85 + Math.sin(t * 4.5) * 0.2 : 1;
      const drawSpark = (cx: number, cy: number, r: number) => (
        <g transform={`translate(${cx} ${cy + floatY}) scale(${sparkScale})`}>
          <path
            d={`M 0 ${-r} Q 0 0 ${r} 0 Q 0 0 0 ${r} Q 0 0 ${-r} 0 Q 0 0 0 ${-r} Z`}
            fill={p.brass}
            stroke={p.ink}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
        </g>
      );
      return (
        <g>
          {drawSpark(isLeft ? 48 : 192, 38, 11)}
          {drawSpark(isLeft ? 194 : 46, 56, 8.5)}
          {drawSpark(isLeft ? 28 : 212, 74, 6.5)}
        </g>
      );
    }

    case "stressed": {
      const sx = isLeft ? 58 : 182;
      const dir = isLeft ? -1 : 1;
      const jitter = animated ? Math.sin(t * 14) * 1.2 : 0;
      return (
        <g transform={`translate(${sx + jitter} ${48})`}>
          {/* Sharp oxblood tension squiggle */}
          <polyline
            points={`${dir * 0},-10 ${dir * 9},-16 ${dir * 7},-4 ${dir * 18},-9 ${dir * 14},3`}
            fill="none"
            stroke={p.oxblood}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Crisp editorial sweat drop */}
          <path
            d={`M ${dir * -4} 10 C ${dir * -9} 17 ${dir * -9} 23 ${dir * -4} 23 C ${dir * 1} 23 ${dir * 1} 17 ${dir * -4} 10 Z`}
            fill="#93C5FD"
            stroke={p.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </g>
      );
    }

    case "neutral":
    default:
      return null;
  }
}

interface BubbleTheme {
  bg: string;
  text: string;
  border: string;
  shadow: string;
}

function resolveBubbleTone(
  tone: "paper" | "accent" | "danger" | "brass",
  theme: ThemePalette,
  p: CharacterPalette
): BubbleTheme {
  switch (tone) {
    case "accent":
      return {
        bg: theme.accent,
        text: "#FAF6EE",
        border: p.ink,
        shadow: p.isDark ? "rgba(0,0,0,0.65)" : "#141414",
      };
    case "danger":
      return {
        bg: theme.danger,
        text: "#FAF6EE",
        border: p.ink,
        shadow: p.isDark ? "rgba(0,0,0,0.65)" : "#141414",
      };
    case "brass":
      return {
        bg: p.isDark ? "#78350F" : "#FEF3C7",
        text: p.isDark ? "#FEF3C7" : "#141414",
        border: p.ink,
        shadow: p.isDark ? "rgba(0,0,0,0.65)" : "#141414",
      };
    case "paper":
    default:
      return {
        bg: p.isDark ? "#1E293B" : "#FFFDF8",
        text: p.isDark ? "#F8FAFC" : "#141414",
        border: p.ink,
        shadow: p.isDark ? "rgba(0,0,0,0.65)" : "#141414",
      };
  }
}

interface InternalCharacterProps
  extends Omit<EditorialCharacterProps, "animate" | "frame" | "fps"> {
  animated: boolean;
  frame: number;
  fps: number;
}

const EditorialCharacterInternal: React.FC<InternalCharacterProps> = ({
  id,
  mood = "neutral",
  facing = "right",
  size = 320,
  theme = THEMES.marginal,
  animated,
  frame,
  fps,
  speechBubble,
  thoughtBubble,
  bubbleTone = "paper",
  label,
  delayFrames = 0,
  style,
}) => {
  const uid = useId();
  const p = resolvePalette(theme);
  const spec = CHARACTER_SPECS[id];
  const meta = EDITORIAL_CHARACTER_META.find((m) => m.id === id);

  const svgHeight = size;
  const svgWidth = Math.round(size * 0.75);

  const localFrame = Math.max(0, frame - delayFrames);
  const t = animated ? localFrame / Math.max(1, fps) : 0;

  // Crisp spring entrance respecting delayFrames
  const enterProgress = animated
    ? frame < delayFrames
      ? 0
      : spring({
          frame: localFrame,
          fps,
          config: { damping: 14, stiffness: 170, mass: 0.75 },
        })
    : 1;

  const enterOpacity = animated
    ? frame < delayFrames
      ? 0
      : Math.min(1, localFrame / 6)
    : 1;
  const enterScale = animated ? 0.86 + 0.14 * enterProgress : 1;
  const enterTranslateY = animated ? (1 - enterProgress) * 16 : 0;

  // Natural subtle breathing, head bob, gesture sway, and ~110-frame eye blink
  const breathY = animated ? Math.sin(t * 2.15) * 1.6 : 0;
  const headBobY = animated ? Math.sin(t * 2.15 - 0.55) * 1.2 : 0;
  const gestureSwayDeg = animated ? Math.sin(t * 2.9) * 3.2 : 0;
  const propSwayDeg = animated ? Math.sin(t * 1.85 + 0.7) * 1.8 : 0;

  const blinkCycle = Math.floor(Math.max(0, frame)) % 110;
  const isBlinking = animated && blinkCycle >= 104 && blinkCycle <= 108;

  // Mood-driven head tilt & posture hunch
  const headTilt =
    mood === "thinking"
      ? -5.5
      : mood === "shocked"
        ? -4
        : mood === "pointing"
          ? 2.5
          : mood === "celebrating"
            ? 3
            : mood === "stressed"
              ? 5
              : 0;
  const headMoodY =
    mood === "stressed" ? 4.5 : mood === "celebrating" ? -2.5 : mood === "shocked" ? -2 : 0;
  const torsoMoodY = mood === "stressed" ? 3.5 : mood === "celebrating" ? -2 : 0;

  const browColor =
    id === "central-banker" || id === "retiree" ? "#64748B" : p.faceInk;

  // Speech / Thought bubble spring pop-in
  const bubblePop = animated
    ? frame < delayFrames + 6
      ? 0
      : spring({
          frame: Math.max(0, localFrame - 6),
          fps,
          config: { damping: 13, stiffness: 200, mass: 0.7 },
        })
    : 1;

  const activeBubbleText = speechBubble ?? thoughtBubble;
  const isThought = !speechBubble && Boolean(thoughtBubble);
  const bTheme = resolveBubbleTone(bubbleTone, theme, p);

  const fontSizeBubble = Math.max(12, Math.round(size * 0.052));
  const fontSizeLabel = Math.max(10, Math.round(size * 0.042));

  return (
    <div
      data-character-id={id}
      data-character-mood={mood}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        flexShrink: 0,
        opacity: enterOpacity,
        transform:
          animated && (enterScale !== 1 || enterTranslateY !== 0)
            ? `translateY(${enterTranslateY.toFixed(2)}px) scale(${enterScale.toFixed(4)})`
            : undefined,
        transformOrigin: "bottom center",
        ...style,
      }}
    >
      {/* Optional archival broadsheet speech / thought bubble */}
      {activeBubbleText && (
        <div
          style={{
            marginBottom: Math.max(6, Math.round(size * 0.03)),
            maxWidth: Math.max(180, Math.round(svgWidth * 1.25)),
            padding: `${Math.round(fontSizeBubble * 0.55)}px ${Math.round(fontSizeBubble * 0.85)}px`,
            backgroundColor: bTheme.bg,
            color: bTheme.text,
            border: `2.4px ${isThought ? "dashed" : "solid"} ${bTheme.border}`,
            borderRadius: isThought ? 24 : 12,
            boxShadow: `3px 3px 0 ${bTheme.shadow}`,
            fontFamily: theme.fontBody,
            fontSize: fontSizeBubble,
            fontWeight: 700,
            lineHeight: 1.28,
            textAlign: "center",
            position: "relative",
            transform: `scale(${bubblePop.toFixed(4)})`,
            transformOrigin: "bottom center",
          }}
        >
          {activeBubbleText}

          {/* Tail pointer for speech bubble or trailing dots for thought bubble */}
          {isThought ? (
            <svg
              width={26}
              height={18}
              viewBox="0 0 26 18"
              style={{
                position: "absolute",
                bottom: -17,
                left: facing === "right" ? "58%" : "42%",
                transform: "translateX(-50%)",
                overflow: "visible",
              }}
            >
              <circle
                cx={facing === "right" ? 11 : 15}
                cy={5}
                r={4.2}
                fill={bTheme.bg}
                stroke={bTheme.border}
                strokeWidth={2.2}
              />
              <circle
                cx={facing === "right" ? 16 : 10}
                cy={13}
                r={2.5}
                fill={bTheme.bg}
                stroke={bTheme.border}
                strokeWidth={2}
              />
            </svg>
          ) : (
            <svg
              width={20}
              height={13}
              viewBox="0 0 20 13"
              style={{
                position: "absolute",
                bottom: -12,
                left: facing === "right" ? "56%" : "44%",
                transform: "translateX(-50%)",
                overflow: "visible",
              }}
            >
              <path
                d={facing === "right" ? "M 2 0 L 11 11 L 17 0 Z" : "M 3 0 L 9 11 L 18 0 Z"}
                fill={bTheme.bg}
                stroke={bTheme.border}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              {/* Mask top seam */}
              <line x1={3.5} y1={0} x2={16.5} y2={0} stroke={bTheme.bg} strokeWidth={3} />
            </svg>
          )}
        </div>
      )}

      {/* Main Editorial SVG Figure (viewBox 0 0 240 320) */}
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 240 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={
          meta ? `${meta.name} — ${meta.role} (${mood})` : `${id} (${mood})`
        }
        style={{
          display: "block",
          overflow: "visible",
        }}
      >
        <defs>
          <clipPath id={`head-clip-${uid}`}>
            <path d="M 92 74 C 92 48 148 48 148 74 C 148 96 138 112 120 112 C 102 112 92 96 92 74 Z" />
          </clipPath>
        </defs>

        {/* Ground shadow oval at feet */}
        <ellipse cx="120" cy="304" rx="56" ry="8.5" fill={p.shadow} />

        {/* Horizontally mirror the character figure when facing="left" */}
        <g transform={facing === "left" ? "translate(240 0) scale(-1 1)" : undefined}>
          {/* Layer 1: Legs & grounded shoes */}
          {renderLegs(id, spec, p)}

          {/* Upper body group with subtle breathing motion */}
          <g transform={`translate(0 ${(breathY + torsoMoodY).toFixed(2)})`}>
            {/* Layer 2: Prop arm + signature handheld prop */}
            {renderPropArmAndItem(id, spec, p, mood, propSwayDeg, t, animated)}

            {/* Layer 3: Neck + subtle jaw shadow (behind collars, turtlenecks, & headphones) */}
            <g>
              <path
                d="M 110 105 L 130 105 L 130 128 C 124 132 116 132 110 128 Z"
                fill={spec.skin}
                stroke={p.ink}
                strokeWidth={SW}
                strokeLinejoin="round"
              />
              {/* Crisp jaw shadow */}
              <path d="M 112 108 L 128 108 C 126 115 114 115 112 108 Z" fill={spec.skinShade} />
            </g>

            {/* Layer 4: Architectural editorial torso & wardrobe */}
            {renderTorso(id, spec, p)}

            {/* Layer 5: Head, hair, ears, facial expression & eyewear */}
            <g
              transform={`translate(0 ${(headBobY + headMoodY).toFixed(2)}) rotate(${headTilt} 120 112)`}
            >
              {/* Back hair layer (buns, bobs, curls) */}
              {renderBackHair(id, spec, p)}

              {/* Ears */}
              <ellipse
                cx="91"
                cy="80"
                rx="5.5"
                ry="8"
                fill={spec.skin}
                stroke={p.ink}
                strokeWidth={SW_MED}
              />
              <ellipse
                cx="149"
                cy="80"
                rx="5.5"
                ry="8"
                fill={spec.skin}
                stroke={p.ink}
                strokeWidth={SW_MED}
              />

              {/* Sculpted geometric editorial head */}
              <path
                d="M 92 74 C 92 48 148 48 148 74 C 148 96 138 112 120 112 C 102 112 92 96 92 74 Z"
                fill={spec.skin}
                stroke={p.ink}
                strokeWidth={SW}
                strokeLinejoin="round"
              />

              {/* Subtle flat screenprint cheek shade clipped to head */}
              <g clipPath={`url(#head-clip-${uid})`}>
                <path
                  d="M 90 50 L 104 50 C 100 76 102 98 112 114 L 90 114 Z"
                  fill={spec.skinShade}
                  opacity={0.55}
                />
              </g>

              {/* Mood-driven facial expression */}
              {renderFaceExpression(mood, isBlinking, p, browColor)}

              {/* Front hair / bangs / fedora */}
              {renderFrontHairAndHeadwear(id, spec, p)}

              {/* Signature eyewear */}
              {renderEyewear(id, p)}
            </g>

            {/* Layer 6: Expressive gesture arm (responds to all 6 moods) */}
            {renderGestureArm(id, spec, p, mood, gestureSwayDeg)}
          </g>
        </g>

        {/* Layer 7: Mood micro-accents (kept un-mirrored for readable `?` etc.) */}
        {renderMoodAccents(mood, facing, p, t, animated)}
      </svg>

      {/* Optional clean monospace pill badge beneath feet */}
      {label && (
        <div
          style={{
            marginTop: Math.max(4, Math.round(size * 0.02)),
            padding: `${Math.round(fontSizeLabel * 0.32)}px ${Math.round(fontSizeLabel * 0.85)}px`,
            borderRadius: 999,
            backgroundColor: p.isDark ? "#1E293B" : "#FFFDF8",
            border: `1.8px solid ${p.ink}`,
            color: p.ink,
            fontFamily: theme.fontMono,
            fontSize: fontSizeLabel,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            boxShadow: `2px 2px 0 ${p.isDark ? "rgba(0,0,0,0.5)" : "rgba(20,20,20,0.16)"}`,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

const RemotionAnimatedEditorialCharacter: React.FC<
  Omit<InternalCharacterProps, "frame" | "fps" | "animated">
> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <EditorialCharacterInternal
      {...props}
      animated={true}
      frame={frame}
      fps={fps}
    />
  );
};

export const EditorialCharacter: React.FC<EditorialCharacterProps> = ({
  id,
  mood = "neutral",
  facing = "right",
  size = 320,
  theme = THEMES.marginal,
  animate = true,
  frame,
  fps,
  speechBubble,
  thoughtBubble,
  bubbleTone = "paper",
  label,
  delayFrames = 0,
  style,
}) => {
  if (!animate) {
    return (
      <EditorialCharacterInternal
        id={id}
        mood={mood}
        facing={facing}
        size={size}
        theme={theme}
        animated={false}
        frame={0}
        fps={30}
        speechBubble={speechBubble}
        thoughtBubble={thoughtBubble}
        bubbleTone={bubbleTone}
        label={label}
        delayFrames={0}
        style={style}
      />
    );
  }

  if (frame !== undefined) {
    return (
      <EditorialCharacterInternal
        id={id}
        mood={mood}
        facing={facing}
        size={size}
        theme={theme}
        animated={true}
        frame={frame}
        fps={fps ?? 30}
        speechBubble={speechBubble}
        thoughtBubble={thoughtBubble}
        bubbleTone={bubbleTone}
        label={label}
        delayFrames={delayFrames}
        style={style}
      />
    );
  }

  return (
    <RemotionAnimatedEditorialCharacter
      id={id}
      mood={mood}
      facing={facing}
      size={size}
      theme={theme}
      speechBubble={speechBubble}
      thoughtBubble={thoughtBubble}
      bubbleTone={bubbleTone}
      label={label}
      delayFrames={delayFrames}
      style={style}
    />
  );
};
