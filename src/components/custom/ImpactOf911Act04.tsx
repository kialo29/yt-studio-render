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
  return spring({ frame: frame - start, fps, config: { damping: 16, stiffness } });
}

export const S911BottomTakeaway: React.FC<{
  text: string;
  tone?: string;
  progress: number;
  y?: number;
}> = ({ text, tone = C.ink, progress, y = 696 }) => {
  const p = clamp01(progress);
  return (
    <g
      opacity={Math.max(0.22, p)}
      transform={`translate(0, ${interpolate(p, [0, 1], [14, 0]).toFixed(1)})`}
    >
      <rect
        x="80"
        y={y}
        width="1600"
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
        fontSize="26"
        fontWeight="800"
        fill={p > 0.15 ? "#FFFDF9" : C.muted}
      >
        {text}
      </text>
    </g>
  );
};

// ============================================================================
// ACT 0: S911Act0Hook — 10 Sept Open Gate vs 11 Sept Tragedy & 5 Rewired Pillars
// ============================================================================
export const S911Act0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBefore = trig(wordTimings, "twenty", fps, 4.8, 0.25);
  const fGate = trig(wordTimings, "boarding gate", fps, 10.9, 0.25);
  const fLoss = trig(wordTimings, "seventy-seven", fps, 18.8, 0.25);
  const fShift = trig(wordTimings, "operating", fps, 29.9, 0.25);

  const beforeIn = clamp01(pop(frame, Math.max(0, fBefore - 8), fps, 140));
  const gateIn = clamp01(pop(frame, fGate, fps, 145));
  const lossIn = clamp01(pop(frame, fLoss, fps, 130));
  const shiftIn = clamp01(pop(frame, fShift, fps, 140));

  const pillars = [
    { label: "TRAVEL", color: C.forest },
    { label: "FINANCE", color: C.slate },
    { label: "DEBT", color: C.oxblood },
    { label: "PRIVACY", color: C.ink },
    { label: "POWER", color: C.brass },
  ];

  return (
    <WideMarginalStage
      chapter="00 · BEFORE 9/11"
      headline="The Morning That Rewired the Modern World"
      yearPill="10–11 SEPT 2001"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: 10 SEPT 2001 ARCHIVAL BOARDING PASS */}
        <g
          opacity={Math.max(0.32, beforeIn)}
          transform={`translate(0, ${interpolate(beforeIn, [0, 1], [18, 0]).toFixed(1)})`}
        >
          <text x="450" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            MONDAY · 10 SEPTEMBER 2001
          </text>
          {/* Boarding Pass Outer Card */}
          <rect x="80" y="80" width="740" height="390" rx="28" fill="#FFFDF9" stroke={C.forest} strokeWidth="5.5" />
          {/* Header Strip */}
          <rect x="80" y="80" width="740" height="72" rx="28" fill={C.forest} />
          <rect x="80" y="124" width="740" height="28" fill={C.forest} />
          <text x="120" y="128" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            US DOMESTIC BOARDING PASS
          </text>
          <text x="780" y="128" textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#A7F3D0">
            OPEN CONCOURSE
          </text>

          {/* Giant Arrival Lead Time */}
          <text x="124" y="274" fontFamily={FONT_DISPLAY} fontSize="112" fontWeight="900" fill={C.forest}>
            20 MIN
          </text>
          <text x="126" y="318" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            BEFORE TAKEOFF · NO TSA CHECKPOINTS
          </text>

          {/* Clean Airplane Silhouette on Right of Pass */}
          <g transform="translate(650, 210) scale(1.15)" opacity={0.9}>
            <path
              d="M 10 42 L 62 28 L 74 0 L 88 0 L 82 26 L 114 22 L 122 10 L 132 10 L 128 28 L 132 46 L 122 46 L 114 34 L 82 32 L 88 58 L 74 58 L 62 34 L 10 42 Z"
              fill={C.forest}
            />
          </g>

          {/* Perforated Divider Line */}
          <line x1="114" y1="354" x2="786" y2="354" stroke="rgba(15,61,46,0.28)" strokeWidth="3" strokeDasharray="10 8" />

          {/* Bottom 2 Feature Pills */}
          <g opacity={Math.max(0.35, gateIn)}>
            <rect x="114" y="382" width="296" height="58" rx="14" fill="#E7F0EC" stroke={C.forest} strokeWidth="2.5" />
            <text x="262" y="419" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
              SHOES &amp; WATER KEPT
            </text>

            <rect x="430" y="382" width="356" height="58" rx="14" fill="#E7F0EC" stroke={C.forest} strokeWidth="2.5" />
            <text x="608" y="419" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
              FAMILY TO THE GATE
            </text>
          </g>
        </g>

        {/* CENTER VERTICAL DIVIDER ARROW */}
        <g opacity={lossIn}>
          <path d="M 848 275 L 924 275" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" />
          <path d="M 902 252 L 930 275 L 902 298" fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* RIGHT: 11 SEPT 2001 SOLEMN TRIBUTE & SYSTEM BREAK */}
        <g
          opacity={Math.max(0.22, lossIn)}
          transform={`translate(0, ${interpolate(lossIn, [0, 1], [18, 0]).toFixed(1)})`}
        >
          <text x="1316" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
            TUESDAY · 11 SEPTEMBER 2001
          </text>
          <rect x="952" y="80" width="728" height="390" rx="28" fill={C.ink} stroke={C.oxblood} strokeWidth="5.5" />
          <rect x="952" y="80" width="728" height="72" rx="28" fill={C.oxblood} />
          <rect x="952" y="124" width="728" height="28" fill={C.oxblood} />
          <text x="1316" y="128" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9" letterSpacing="0.08em">
            THE HUMAN TRAGEDY &amp; TURNING POINT
          </text>

          <text x="1316" y="284" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="132" fontWeight="900" fill="#FFFDF9">
            2,977
          </text>
          <text x="1316" y="340" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            LIVES LOST ACROSS THREE SITES
          </text>

          <line x1="1010" y1="370" x2="1622" y2="370" stroke="rgba(255,253,249,0.22)" strokeWidth="2.5" />

          <text x="1316" y="422" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#E7E5E4" letterSpacing="0.06em">
            NEW YORK · WASHINGTON · PENNSYLVANIA
          </text>
        </g>

        {/* LOWER BAND: 5 REWIRED OPERATING-SYSTEM PILLARS */}
        <g
          opacity={Math.max(0.18, shiftIn)}
          transform={`translate(0, ${interpolate(shiftIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <text x="880" y="520" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted} letterSpacing="0.1em">
            FIVE SYSTEMS PERMANENTLY REWRITTEN
          </text>
          {pillars.map((p, idx) => {
            const x = 80 + idx * 328;
            return (
              <g key={p.label}>
                <rect x={x} y="544" width="288" height="84" rx="18" fill={p.color} stroke={C.ink} strokeWidth="3.5" />
                <text x={x + 144} y="596" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
                  {p.label}
                </text>
              </g>
            );
          })}
        </g>

        <S911BottomTakeaway
          text="Beyond the tragedy, the response rewrote the operating system of travel, markets, debt, and global power."
          tone={C.ink}
          progress={shiftIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: S911Act1Skies — 4,500 Grounded, $15B Bailout, TSA, 4 Mega-Carriers (80%)
// ============================================================================
export const S911Act1Skies: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fGround = trig(wordTimings, "four thousand", fps, 4.7, 0.25);
  const fBail = trig(wordTimings, "fifteen-billion-dollar", fps, 18.1, 0.25);
  const fTsa = trig(wordTimings, "TSA", fps, 31.0, 0.25);
  const fBankrupt = trig(wordTimings, "bankruptcy", fps, 40.9, 0.25);
  const fEighty = trig(wordTimings, "eighty", fps, 50.1, 0.25);

  const groundIn = clamp01(pop(frame, Math.max(0, fGround - 8), fps, 130));
  const bailIn = clamp01(pop(frame, fBail, fps, 140));
  const tsaIn = clamp01(pop(frame, fTsa, fps, 145));
  const bankIn = clamp01(pop(frame, fBankrupt, fps, 135));
  const eightyIn = clamp01(pop(frame, fEighty, fps, 145));

  const legacyAirlines = ["UNITED · CH. 11", "US AIRWAYS · CH. 11", "DELTA · CH. 11", "NORTHWEST · CH. 11"];
  const megaCarriers = ["AMERICAN", "DELTA", "UNITED", "SOUTHWEST"];

  return (
    <WideMarginalStage
      chapter="01 · GROUNDING THE SKY"
      headline="4,500 Planes Grounded — And Four Giants Left Standing"
      yearPill="SEPT 2001 – 2013"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT COLUMN: GROUNDING + $15B RESCUE + TSA */}
        <text x="80" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          IMMEDIATE AVIATION SHOCK &amp; FEDERAL RESCUE
        </text>

        {/* Card 1: 4,500 Planes Grounded in <3 Hours */}
        <g
          opacity={Math.max(0.32, groundIn)}
          transform={`translate(0, ${interpolate(groundIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="76" width="760" height="204" rx="24" fill={C.ink} stroke={C.oxblood} strokeWidth="5" />
          <text x="118" y="122" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            FAA NATIONAL GROUND STOP · 11 SEPT 2001
          </text>
          <text x="118" y="218" fontFamily={FONT_DISPLAY} fontSize="96" fontWeight="900" fill="#FFFDF9">
            4,500
          </text>
          <text x="412" y="182" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FECACA">
            PLANES ORDERED DOWN
          </text>
          <text x="412" y="220" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FFFDF9">
            IN UNDER 3 HOURS
          </text>
          <text x="118" y="258" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill="#D6D3D1">
            AIRLINES BLED HUNDREDS OF MILLIONS PER DAY
          </text>
        </g>

        {/* Card 2: $15B Bailout Split Bar (Fixed full-width segments — zero overlap!) */}
        <g
          opacity={Math.max(0.22, bailIn)}
          transform={`translate(0, ${interpolate(bailIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="308" width="760" height="218" rx="24" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <text x="116" y="352" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted} letterSpacing="0.06em">
            11 DAYS LATER · AIRLINE RESCUE
          </text>
          <text x="804" y="354" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.forest}>
            $15 Billion
          </text>

          {/* Split Bar: $5B Cash (1/3 = 228px) + $10B Loan Guarantees (2/3 = 456px) = 684px */}
          <rect x="116" y="382" width="226" height="86" rx="14" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x="229" y="422" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#FFFDF9">
            $5B
          </text>
          <text x="229" y="452" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#A7F3D0">
            DIRECT CASH
          </text>

          <rect x="352" y="382" width="452" height="86" rx="14" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="578" y="422" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#FFFDF9">
            $10 Billion
          </text>
          <text x="578" y="452" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FEF3C7">
            FEDERAL LOAN GUARANTEES
          </text>

          <text x="116" y="504" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill={C.muted}>
            AIR TRANSPORTATION SAFETY &amp; SYSTEM STABILIZATION ACT
          </text>
        </g>

        {/* Card 3: TSA Badge */}
        <g
          opacity={Math.max(0.2, tsaIn)}
          transform={`translate(0, ${interpolate(tsaIn, [0, 1], [14, 0]).toFixed(1)})`}
        >
          <rect x="80" y="552" width="760" height="96" rx="20" fill="#E7F0EC" stroke={C.forest} strokeWidth="4" />
          <rect x="104" y="572" width="166" height="56" rx="14" fill={C.forest} stroke={C.ink} strokeWidth="3" />
          <text x="187" y="610" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
            NOV 2001
          </text>
          <text x="296" y="596" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            TSA Federalises Checkpoints
          </text>
          <text x="296" y="628" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
            PRIVATE SCREENERS REPLACED NATIONWIDE
          </text>
        </g>

        {/* CENTER VERTICAL DIVIDER */}
        <line x1="884" y1="52" x2="884" y2="652" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT COLUMN: BANKRUPTCIES -> MERGER FUNNEL -> 4 MEGA-CARRIERS (80%) */}
        <text x="930" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          THE BANKRUPTCY &amp; CONSOLIDATION WAVE
        </text>

        {/* Top 2x2 Grid of Bankrupt Legacy Airlines */}
        <g
          opacity={Math.max(0.22, bankIn)}
          transform={`translate(0, ${interpolate(bankIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          {legacyAirlines.map((name, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = 930 + col * 384;
            const y = 84 + row * 94;
            return (
              <g key={name}>
                <rect x={x} y={y} width="360" height="74" rx="16" fill="#FEE2E2" stroke={C.oxblood} strokeWidth="3.5" />
                <text x={x + 180} y={y + 46} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>
                  {name}
                </text>
              </g>
            );
          })}

          {/* Converging Merger Funnel Arrow */}
          <path d="M 1110 272 L 1300 326 L 1490 272" fill="none" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1300 326 L 1300 364" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          <path d="M 1282 348 L 1300 370 L 1318 348" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="1136" y="294" width="328" height="44" rx="22" fill={C.paperWarm} stroke={C.ink} strokeWidth="3" />
          <text x="1300" y="323" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>
            WAVE OF MEGA-MERGERS
          </text>
        </g>

        {/* Bottom Big Box: 4 Dominant Mega-Carriers = ~80% Domestic Share */}
        <g
          opacity={Math.max(0.2, eightyIn)}
          transform={`translate(0, ${interpolate(eightyIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="930" y="384" width="744" height="264" rx="26" fill={C.ink} stroke={C.brass} strokeWidth="5" />
          <text x="1302" y="432" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            FOUR DOMINANT US MEGA-CARRIERS
          </text>

          {/* 4 Carrier Pills */}
          {megaCarriers.map((m, i) => {
            const bx = 964 + i * 172;
            return (
              <g key={m}>
                <rect x={bx} y="454" width="158" height="50" rx="12" fill="#292524" stroke={C.brassLight} strokeWidth="2.5" />
                <text x={bx + 79} y="486" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FFFDF9">
                  {m}
                </text>
              </g>
            );
          })}

          <text x="1302" y="592" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="900" fill="#FFFDF9">
            ~80% Share
          </text>
          <text x="1302" y="628" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#A7F3D0" letterSpacing="0.06em">
            OF ALL US DOMESTIC AIRLINE SEATS
          </text>
        </g>

        <S911BottomTakeaway
          text="Grounding the skies triggered a $15B federal rescue, created the TSA, and shrank US flying into four giants."
          tone={C.forest}
          progress={eightyIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: S911Act2WallStreet — 4-Day Freeze, -14% / -$1.4T Dow Drop, Fed 3.5% -> 1.0%
// ============================================================================
export const S911Act2WallStreet: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fShut = trig(wordTimings, "four", fps, 2.6, 0.25);
  const fDrop = trig(wordTimings, "six hundred", fps, 20.6, 0.25);
  const fWeek = trig(wordTimings, "one-point-four", fps, 26.6, 0.25);
  const fThree = trig(wordTimings, "three percent", fps, 39.5, 0.25);
  const fOne = trig(wordTimings, "one percent", fps, 47.2, 0.25);

  const shutIn = clamp01(pop(frame, Math.max(0, fShut - 8), fps, 130));
  const dropIn = clamp01(pop(frame, fDrop, fps, 100));
  const weekIn = clamp01(pop(frame, fWeek, fps, 135));
  const threeIn = clamp01(pop(frame, fThree, fps, 110));
  const oneIn = clamp01(pop(frame, fOne, fps, 130));

  // LEFT CHART: Dow Jones Sept 2001 (8,000 to 10,000) -> y=560..160 (400px across 2000 pts -> 0.20px/pt)
  const yDow = (v: number) => 560 - (v - 8000) * 0.2;
  const dowClipW =
    weekIn > 0.02
      ? interpolate(weekIn, [0, 1], [470, 740])
      : dropIn > 0.02
      ? interpolate(dropIn, [0, 1], [300, 470])
      : interpolate(shutIn, [0, 1], [80, 290]);

  // RIGHT CHART: Fed Funds Rate (0% to 4.0%) -> baseY=580, 100px per 1%
  const yFed = (v: number) => 580 - v * 100;
  const fedStepD = [
    `M 1030 ${yFed(3.5)}`,
    `L 1165 ${yFed(3.5)}`,
    `L 1165 ${yFed(3.0)}`,
    `L 1265 ${yFed(3.0)}`,
    `L 1265 ${yFed(1.75)}`,
    `L 1455 ${yFed(1.75)}`,
    `L 1455 ${yFed(1.0)}`,
    `L 1660 ${yFed(1.0)}`,
  ].join(" ");

  const fedClipW =
    oneIn > 0.02
      ? interpolate(oneIn, [0, 1], [350, 660])
      : interpolate(threeIn, [0, 1], [90, 350]);

  return (
    <WideMarginalStage
      chapter="02 · WALL STREET FROZEN"
      headline="Four Silent Days — And the Cheap-Credit Wave That Followed"
      yearPill="SEPT 2001 – JUNE 2003"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="s911DowClip">
            <rect x="130" y="90" width={dowClipW} height="510" />
          </clipPath>
          <clipPath id="s911FedClip">
            <rect x="1020" y="90" width={fedClipW} height="510" />
          </clipPath>
        </defs>

        {/* LEFT: DOW JONES SEPT 2001 FREEZE & PLUNGE */}
        <text x="140" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          DOW JONES INDUSTRIAL AVG · SEPT 2001
        </text>

        {[8000, 8500, 9000, 9500, 10000].map((v) => {
          const y = yDow(v);
          return (
            <g key={v}>
              <line x1="140" y1={y} x2="860" y2={y} stroke={v === 8000 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 8000 ? 4 : 2} strokeDasharray={v === 8000 ? undefined : "10 8"} />
              <text x="122" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
                {(v / 1000).toFixed(1)}k
              </text>
            </g>
          );
        })}

        {/* 4-Day Shaded NYSE Shutdown Band (aligned cleanly from 10.0k down to 8.0k baseline) */}
        <g opacity={Math.max(0.3, shutIn)}>
          <rect x="330" y="160" width="150" height="400" fill="rgba(185,28,28,0.12)" stroke={C.oxblood} strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="272" y="88" width="268" height="54" rx="14" fill={C.ink} stroke={C.oxblood} strokeWidth="3" />
          <text x="406" y="123" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
            NYSE SHUT · 4 DAYS
          </text>
          <text x="406" y="382" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            LONGEST
          </text>
          <text x="406" y="410" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            SINCE 1933
          </text>
        </g>

        {/* Pre-9/11 Line + Post-Reopen Plunge */}
        <g clipPath="url(#s911DowClip)">
          <path d={`M 160 ${yDow(9840)} L 250 ${yDow(9605)} L 330 ${yDow(9605)}`} fill="none" stroke={C.slate} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="330" y1={yDow(9605)} x2="480" y2={yDow(8921)} stroke={C.oxblood} strokeWidth="5" strokeDasharray="10 8" />
          <path d={`M 480 ${yDow(8921)} L 580 ${yDow(8903)} L 690 ${yDow(8376)} L 810 ${yDow(8236)}`} fill="none" stroke={C.oxblood} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* 17 Sept -684 pts Callout (placed cleanly upper right of 480) */}
        <g opacity={dropIn}>
          <circle cx="480" cy={yDow(8921)} r="11" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <rect x="524" y="166" width="320" height="74" rx="16" fill="#FEE2E2" stroke={C.oxblood} strokeWidth="3.5" />
          <text x="684" y="199" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>
            17 SEPT: −684 PTS
          </text>
          <text x="684" y="225" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
            −7.1% IN ONE SESSION
          </text>
          <line x1="524" y1="216" x2="488" y2={yDow(8921) - 12} stroke={C.oxblood} strokeWidth="3" strokeDasharray="6 5" />
        </g>

        {/* Week Total -$1.4T Badge (placed cleanly in open space above the drop, pointing to 21 Sept) */}
        <g opacity={weekIn}>
          <circle cx="810" cy={yDow(8236)} r="11" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <rect x="536" y="264" width="324" height="92" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="698" y="308" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
            −$1.4 Trillion
          </text>
          <text x="698" y="340" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FECACA">
            −14% ERASED IN 5 TRADING DAYS
          </text>
          <line x1="810" y1="356" x2="810" y2={yDow(8236) - 14} stroke={C.oxblood} strokeWidth="3.5" strokeDasharray="6 5" />
        </g>

        <text x="160" y="608" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>10 SEPT</text>
        <text x="480" y="608" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>17 SEPT</text>
        <text x="810" y="608" textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>21 SEPT</text>

        {/* CENTER DIVIDER */}
        <line x1="914" y1="52" x2="914" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: FED FUNDS RATE STAIRCASE (3.5% -> 3.0% -> 1.0%) */}
        <text x="1030" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          US FEDERAL FUNDS TARGET RATE (%)
        </text>

        {[0, 1, 2, 3, 4].map((v) => {
          const y = yFed(v);
          return (
            <g key={v}>
              <line x1="1030" y1={y} x2="1670" y2={y} stroke={v === 0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 0 ? 4 : 2} strokeDasharray={v === 0 ? undefined : "10 8"} />
              <text x="1012" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={v === 1 ? C.brass : C.muted}>
                {v}%
              </text>
            </g>
          );
        })}

        <g clipPath="url(#s911FedClip)">
          <path d={fedStepD} fill="none" stroke={C.forest} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Pre-bell 17 Sept 3.0% Cut Callout */}
        <g opacity={Math.max(0.2, threeIn)}>
          <circle cx="1165" cy={yFed(3.0)} r="10" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <rect x="1220" y="114" width="450" height="72" rx="16" fill="#E7F0EC" stroke={C.forest} strokeWidth="3.5" />
          <text x="1445" y="146" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.forest}>
            17 SEPT PRE-BELL CUT → 3.0%
          </text>
          <text x="1445" y="172" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.ink}>
            FED FLOODED BANKS WITH LIQUIDITY
          </text>
          <line x1="1220" y1="168" x2="1175" y2={yFed(3.0) - 8} stroke={C.forest} strokeWidth="3" strokeDasharray="6 5" />
        </g>

        {/* 1.0% June 2003 Cheap Credit Callout (cleanly right of 1265 vertical step!) */}
        <g opacity={Math.max(0.18, oneIn)} transform={`translate(0, ${interpolate(oneIn, [0, 1], [14, 0]).toFixed(1)})`}>
          <circle cx="1455" cy={yFed(1.0)} r="12" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <rect x="1300" y="236" width="376" height="122" rx="20" fill={C.ink} stroke={C.brass} strokeWidth="4.5" />
          <text x="1488" y="288" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill="#FFFDF9">
            1.0% By 2003
          </text>
          <text x="1488" y="326" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={C.brassLight}>
            ULTRA-CHEAP CREDIT → HOUSING BOOM
          </text>
          <line x1="1455" y1="358" x2="1455" y2={yFed(1.0) - 14} stroke={C.brass} strokeWidth="4" strokeDasharray="6 5" />
        </g>

        <text x="1030" y="622" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>AUG 2001</text>
        <text x="1265" y="622" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>DEC 2001</text>
        <text x="1660" y="622" textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.ink}>JUNE 2003</text>

        <S911BottomTakeaway
          text="Wall Street lost $1.4T in one week — and the Fed's emergency plunge to 1% helped fuel the 2000s housing boom."
          tone={C.ink}
          progress={oneIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: S911Act3Insurance — $40B Catastrophe Record + Private Freeze + $100B TRIA Backstop
// ============================================================================
export const S911Act3Insurance: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHalt = trig(wordTimings, "halt", fps, 5.5, 0.25);
  const fForty = trig(wordTimings, "forty", fps, 19.1, 0.25);
  const fStrip = trig(wordTimings, "stripped", fps, 41.3, 0.25);
  const fTria = trig(wordTimings, "TRIA", fps, 51.1, 0.25);
  const fBackstop = trig(wordTimings, "backstop", fps, 56.2, 0.25);

  const haltIn = clamp01(pop(frame, Math.max(0, fHalt - 8), fps, 130));
  const fortyIn = clamp01(pop(frame, Math.max(0, fForty - 8), fps, 125));
  const stripIn = clamp01(pop(frame, fStrip, fps, 140));
  const triaIn = clamp01(pop(frame, fTria, fps, 140));
  const backIn = clamp01(pop(frame, fBackstop, fps, 145));

  // Left Bar Chart: baseY = 580, max $45B -> 9.6px/$B
  const baseY = 580;
  const bars = [
    { label: "NORTHRIDGE", year: "1994", val: 15, color: C.slate },
    { label: "HURR. ANDREW", year: "1992", val: 19, color: C.slate },
    { label: "9/11 ATTACKS", year: "2001", val: 40, color: C.oxblood },
  ];

  return (
    <WideMarginalStage
      chapter="03 · THE UNINSURABLE RISK"
      headline="Why Skyscrapers Froze Until the US Treasury Became Insurer"
      yearPill="2001 – NOV 2002"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: INSURED CATASTROPHE LOSSES (2001 DOLLARS) */}
        <text x="120" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          US INSURED CATASTROPHE LOSSES (2001 $)
        </text>

        {[0, 10, 20, 30, 40].map((v) => {
          const y = baseY - v * 9.6;
          return (
            <g key={v}>
              <line x1="120" y1={y} x2="780" y2={y} stroke={v === 0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 0 ? 4.5 : 2} strokeDasharray={v === 0 ? undefined : "10 8"} />
              <text x="104" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
                ${v}B
              </text>
            </g>
          );
        })}

        {bars.map((b, i) => {
          const p = i === 2 ? fortyIn : Math.max(0.35, haltIn);
          const h = b.val * 9.6;
          const x = 166 + i * 204;
          const y = baseY - h;
          return (
            <g
              key={b.label}
              opacity={Math.max(0.28, p)}
              transform={`translate(0, ${interpolate(p, [0, 1], [16, 0]).toFixed(1)})`}
            >
              <rect x={x} y={y} width="144" height={h} rx="14" fill={b.color} stroke={C.ink} strokeWidth="4" />
              <text x={x + 72} y={y - 18} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={b.color}>
                ${b.val}B
              </text>
              <text x={x + 72} y={baseY + 32} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                {b.label}
              </text>
              <text x={x + 72} y={baseY + 56} textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.muted}>
                ({b.year})
              </text>
            </g>
          );
        })}

        {/* Modern Dollar Equivalent Callout Pill on 9/11 bar */}
        <g opacity={fortyIn}>
          <rect x="444" y="84" width="326" height="52" rx="26" fill="#FEE2E2" stroke={C.oxblood} strokeWidth="3.5" />
          <text x="607" y="118" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            ~$60B IN MODERN DOLLARS
          </text>
        </g>

        {/* CENTER DIVIDER */}
        <line x1="824" y1="52" x2="824" y2="650" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT SIDE: PRIVATE FREEZE -> TRIA $100B BACKSTOP ARCHITECTURE */}
        <text x="874" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          FROM MARKET FREEZE TO FEDERAL BACKSTOP
        </text>

        {/* Top Alert Box: Private Reinsurers Stripped Terror Clauses */}
        <g
          opacity={Math.max(0.24, stripIn)}
          transform={`translate(0, ${interpolate(stripIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="874" y="76" width="806" height="148" rx="22" fill="#FEE2E2" stroke={C.oxblood} strokeWidth="4" />
          <rect x="904" y="102" width="218" height="44" rx="12" fill={C.oxblood} stroke={C.ink} strokeWidth="2.5" />
          <text x="1013" y="131" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FFFDF9">
            2002 FREEZE
          </text>
          <text x="1144" y="134" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            Reinsurers Stripped Terror Clauses
          </text>
          <text x="904" y="192" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            NO TERROR INSURANCE → BILLIONS IN PROPERTY LOANS STALLED
          </text>
        </g>

        {/* Downward Arrow */}
        <g opacity={triaIn}>
          <path d="M 1277 232 L 1277 272" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          <path d="M 1260 256 L 1277 278 L 1294 256" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Bottom Architecture Tower: TRIA (Nov 2002) — Fixed Full-Height Non-Overlapping Tiers */}
        <g
          opacity={Math.max(0.2, triaIn)}
          transform={`translate(0, ${interpolate(triaIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="874" y="290" width="806" height="354" rx="26" fill="#FFFDF9" stroke={C.ink} strokeWidth="4.5" />
          <text x="910" y="336" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            NOVEMBER 2002 · TRIA (TERRORISM RISK INSURANCE ACT)
          </text>

          {/* Upper Catastrophe Tier: US TREASURY $100B BACKSTOP */}
          <g opacity={Math.max(0.25, backIn)}>
            <rect x="910" y="360" width="734" height="142" rx="18" fill={C.ink} stroke={C.brass} strokeWidth="4.5" />
            <text x="946" y="408" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
              CATASTROPHIC LAYER · FEDERAL GUARANTEE
            </text>
            <text x="946" y="476" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
              $100B US Treasury Backstop
            </text>
          </g>

          {/* Lower Base Tier: PRIVATE INSURERS */}
          <rect x="910" y="520" width="734" height="96" rx="18" fill="#E7F0EC" stroke={C.forest} strokeWidth="4" />
          <text x="946" y="562" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest} letterSpacing="0.06em">
            INITIAL DEDUCTIBLE LAYER · PRIVATE MARKETS
          </text>
          <text x="946" y="598" fontFamily={FONT_DISPLAY} fontSize="26" fontWeight="900" fill={C.ink}>
            Commercial Insurers Cover Base Layer — Loans Unfreeze
          </text>
        </g>

        <S911BottomTakeaway
          text="Deliberate human attacks broke actuarial models — making Washington the permanent $100B insurer of last resort."
          tone={C.forest}
          progress={backIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: S911Act4State — 45 Days Patriot Act + KYC + 22 Agencies Fused Into DHS
// ============================================================================
export const S911Act4State: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPatriot = trig(wordTimings, "Forty-five", fps, 12.0, 0.25);
  const fKyc = trig(wordTimings, "know-your-customer", fps, 23.5, 0.25);
  const fDhs = trig(wordTimings, "twenty-two", fps, 34.1, 0.25);
  const f1947 = trig(wordTimings, "1947", fps, 44.3, 0.25);
  const fMon = trig(wordTimings, "monitoring", fps, 51.1, 0.25);

  const patriotIn = clamp01(pop(frame, Math.max(0, fPatriot - 8), fps, 135));
  const kycIn = clamp01(pop(frame, fKyc, fps, 140));
  const dhsIn = clamp01(pop(frame, fDhs, fps, 135));
  const y1947In = clamp01(pop(frame, f1947, fps, 145));
  const monIn = clamp01(pop(frame, fMon, fps, 145));

  const patriotPillars = [
    { tag: "DIGITAL NETWORKS", title: "Surveillance & Phone Metadata", tone: C.ink },
    { tag: "GLOBAL BANKING", title: "Strict Know-Your-Customer (KYC)", tone: C.brass },
    { tag: "MONEY FLOWS", title: "Flag Suspicious Transfers Worldwide", tone: C.forest },
  ];

  const agencies = ["TSA", "CUSTOMS", "COAST GUARD", "SECRET SERVICE", "FEMA", "IMMIGRATION"];

  return (
    <WideMarginalStage
      chapter="04 · THE SECURITY STATE"
      headline="45 Days to the Patriot Act — 22 Agencies Fused Into DHS"
      yearPill="OCT 2001 – NOV 2002"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT COLUMN: USA PATRIOT ACT (+45 DAYS) + 3 PILLARS */}
        <text x="80" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          PILLAR 1 · LEGAL &amp; FINANCIAL ARCHITECTURE
        </text>

        <g
          opacity={Math.max(0.32, patriotIn)}
          transform={`translate(0, ${interpolate(patriotIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          <rect x="80" y="76" width="760" height="172" rx="24" fill={C.ink} stroke={C.brass} strokeWidth="5" />
          <rect x="114" y="106" width="222" height="44" rx="12" fill={C.brass} stroke="#FFFDF9" strokeWidth="2" />
          <text x="225" y="135" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            +45 DAYS · 26 OCT
          </text>
          <text x="114" y="208" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            USA PATRIOT Act
          </text>
          <text x="804" y="136" textAnchor="end" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#D6D3D1">
            SIGNED 2001
          </text>
        </g>

        {/* 3 Stacked Domain Cards */}
        <g
          opacity={Math.max(0.22, kycIn)}
          transform={`translate(0, ${interpolate(kycIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          {patriotPillars.map((p, idx) => {
            const y = 276 + idx * 124;
            return (
              <g key={p.tag}>
                <rect x="80" y={y} width="760" height="104" rx="20" fill="#FFFDF9" stroke={p.tone} strokeWidth="4" />
                <rect x="80" y={y} width="18" height="104" rx="8" fill={p.tone} />
                <text x="126" y={y + 40} fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={p.tone} letterSpacing="0.08em">
                  {p.tag}
                </text>
                <text x="126" y={y + 82} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                  {p.title}
                </text>
              </g>
            );
          })}
        </g>

        {/* CENTER VERTICAL DIVIDER */}
        <line x1="884" y1="52" x2="884" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT COLUMN: 22 AGENCIES -> DHS (LARGEST REORG SINCE 1947) */}
        <text x="930" y="52" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          PILLAR 2 · GOVERNMENT REORGANISATION
        </text>

        {/* Top 2x3 Grid of Fused Agencies */}
        <g
          opacity={Math.max(0.22, dhsIn)}
          transform={`translate(0, ${interpolate(dhsIn, [0, 1], [16, 0]).toFixed(1)})`}
        >
          {agencies.map((ag, idx) => {
            const col = idx % 3;
            const row = Math.floor(idx / 3);
            const x = 930 + col * 254;
            const y = 78 + row * 76;
            return (
              <g key={ag}>
                <rect x={x} y={y} width="236" height="58" rx="14" fill={C.paperWarm} stroke={C.ink} strokeWidth="3" />
                <text x={x + 118} y={y + 37} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                  {ag}
                </text>
              </g>
            );
          })}
          <text x="1302" y="252" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
            + 16 MORE FEDERAL BUREAUS MERGED TOGETHER
          </text>

          {/* Converging Lines to DHS Hub */}
          <path d="M 1050 264 L 1302 308 L 1554 264" fill="none" stroke={C.forest} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 1302 308 L 1302 336" stroke={C.forest} strokeWidth="6" strokeLinecap="round" />
          <path d="M 1286 322 L 1302 342 L 1318 322" fill="none" stroke={C.forest} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

          {/* DHS Flagship Monument Card */}
          <rect x="930" y="354" width="744" height="292" rx="26" fill={C.forest} stroke={C.ink} strokeWidth="5" />
          <text x="1302" y="406" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#A7F3D0" letterSpacing="0.08em">
            NOV 2002 · 22 AGENCIES FUSED INTO ONE
          </text>
          <text x="1302" y="484" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
            Dept. of Homeland Security
          </text>

          {/* Largest Since Pentagon 1947 Badge */}
          <g opacity={Math.max(0.25, y1947In)}>
            <rect x="990" y="528" width="624" height="82" rx="18" fill={C.ink} stroke={C.brassLight} strokeWidth="3.5" />
            <text x="1302" y="564" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
              LARGEST US FEDERAL REORGANISATION
            </text>
            <text x="1302" y="594" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
              SINCE THE PENTAGON WAS CREATED IN 1947
            </text>
          </g>
        </g>

        <S911BottomTakeaway
          text="Modern security pivoted from investigating crimes after the fact to monitoring data continuously beforehand."
          tone={C.ink}
          progress={monIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
