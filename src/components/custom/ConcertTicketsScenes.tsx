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
        fontSize="28"
        fontWeight="800"
        fill={p > 0.15 ? "#FFFDF9" : C.muted}
      >
        {text}
      </text>
    </g>
  );
};

// ============================================================================
// ACT 0: Conc0Hook — 1995 £60 Ticket Stub vs Today £300 Checkout (+£65 Fee)
// ============================================================================
export const Conc0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fOld = trig(wordTimings, "sixty", fps, 2.2, 0.2);
  const fNew = trig(wordTimings, "three hundred", fps, 5.2, 0.22);
  const fFee = trig(wordTimings, "sixty-five", fps, 7.6, 0.22);
  const fTwist = trig(wordTimings, "favourite artist", fps, 12.2, 0.25);

  const oldIn = clamp01(pop(frame, Math.max(0, fOld - 8), fps, 150));
  const newIn = clamp01(pop(frame, fNew, fps, 150));
  const feeIn = clamp01(pop(frame, fFee, fps, 160));
  const twistIn = clamp01(pop(frame, fTwist, fps, 140));

  return (
    <WideMarginalStage
      chapter="00 · THE £300 TICKET"
      headline="Why Concert Tickets Suddenly Cost £300"
      yearPill="1995 vs TODAY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: VINTAGE 1995 TICKET STUB (£60) */}
        <g
          opacity={Math.max(0.25, oldIn)}
          transform={`translate(0, ${interpolate(oldIn, [0, 1], [24, 0]).toFixed(1)})`}
        >
          <text x="360" y="96" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            1995 · IN TODAY&apos;S MONEY
          </text>
          {/* Classic ticket silhouette with notched sides */}
          <path
            d="M 110 138 L 610 138 L 610 264 A 28 28 0 0 0 610 320 L 610 446 L 110 446 L 110 320 A 28 28 0 0 0 110 264 Z"
            fill="#FFFDF9"
            stroke={C.forest}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Perforation line */}
          <line x1="468" y1="154" x2="468" y2="430" stroke={C.forest} strokeWidth="4" strokeDasharray="10 10" opacity="0.55" />
          <text x="290" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.1em">
            ARENA ADMISSION
          </text>
          <text x="290" y="346" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="134" fontWeight="900" fill={C.forest}>
            £60
          </text>
          <text x="290" y="406" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            NO SURPRISE FEES
          </text>
          {/* Side stub barcode lines */}
          {[196, 214, 232, 246, 266, 282, 304, 322, 344, 366, 384].map((by, idx) => (
            <rect key={by} x="506" y={by} width="64" height={idx % 2 === 0 ? 9 : 5} fill={C.ink} opacity="0.7" />
          ))}
        </g>

        {/* CENTER SWEEPING 5× JUMP ARROW */}
        <g opacity={newIn}>
          <path d="M 656 292 L 856 292" stroke={C.brass} strokeWidth="10" strokeLinecap="round" />
          <path d="M 832 266 L 866 292 L 832 318" fill="none" stroke={C.brass} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="688" y="210" width="142" height="52" rx="26" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="759" y="245" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
            5× JUMP
          </text>
        </g>

        {/* RIGHT: MODERN £300 TICKET + EXPLODING +£65 CHECKOUT FEE */}
        <g
          opacity={Math.max(0.18, newIn)}
          transform={`translate(0, ${interpolate(newIn, [0, 1], [24, 0]).toFixed(1)})`}
        >
          <text x="1290" y="96" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
            TODAY · SAME NOSEBLEED SEAT
          </text>
          <path
            d="M 920 138 L 1660 138 L 1660 264 A 28 28 0 0 0 1660 320 L 1660 446 L 920 446 L 920 320 A 28 28 0 0 0 920 264 Z"
            fill={C.ink}
            stroke={C.oxblood}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <line x1="1496" y1="154" x2="1496" y2="430" stroke="rgba(255,253,249,0.3)" strokeWidth="4" strokeDasharray="10 10" />
          <text x="1208" y="214" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7" letterSpacing="0.1em">
            DIGITAL CHECKOUT TOTAL
          </text>
          <text x="1208" y="352" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="144" fontWeight="900" fill="#FFFDF9">
            £300
          </text>
          <text x="1208" y="408" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight}>
            UPPER TIER · GENERAL ADMISSION
          </text>
          {/* QR-style grid on right stub */}
          <rect x="1532" y="220" width="90" height="90" rx="10" fill="#FFFDF9" />
          <rect x="1544" y="232" width="24" height="24" fill={C.ink} />
          <rect x="1586" y="232" width="24" height="24" fill={C.ink} />
          <rect x="1544" y="274" width="24" height="24" fill={C.ink} />
          <rect x="1576" y="266" width="16" height="16" fill={C.ink} />
          <rect x="1596" y="284" width="14" height="14" fill={C.ink} />
        </g>

        {/* POP-OUT +£65 SERVICE FEE BADGE */}
        <g
          opacity={feeIn}
          transform={`translate(0, ${interpolate(feeIn, [0, 1], [20, 0]).toFixed(1)})`}
        >
          <rect x="1032" y="486" width="516" height="84" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          <text x="1290" y="540" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill="#FFFDF9">
            + £65 SURPRISE CHECKOUT FEE
          </text>
        </g>

        <BottomTakeaway
          text="Everyone blames Ticketmaster — yet the explosion started with your favourite artist."
          tone={C.forest}
          progress={twistIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: Conc1Streaming — 1995 vs Today Flip Bar + 300,000 Streams = £1,000
// ============================================================================
export const Conc1Streaming: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCds = trig(wordTimings, "fifteen-pound", fps, 7.0, 0.25);
  const fStreams = trig(wordTimings, "three hundred thousand", fps, 18.0, 0.25);
  const fFlip = trig(wordTimings, "three-quarters", fps, 31.0, 0.25);

  const cdIn = clamp01(pop(frame, Math.max(0, fCds - 10), fps, 140));
  const streamIn = clamp01(pop(frame, fStreams, fps, 110));
  const flipIn = clamp01(pop(frame, fFlip, fps, 130));

  // Animated stream counter ticking 0 -> 300,000
  const streamCount = Math.round(interpolate(streamIn, [0, 1], [0, 300000]));

  // Left Bar Chart: 1995 vs Today Income Share (baseY = 560, 100% = 400px -> 4px/%)
  const bY = 560;
  const h95Cd = 320 * Math.max(0.25, cdIn);
  const h95Tour = 64 * Math.max(0.25, cdIn);
  const hNowTour = 300 * flipIn;
  const hNowStream = 72 * flipIn;

  return (
    <WideMarginalStage
      chapter="01 · STREAMING FLIPPED THE MODEL"
      headline="Why Free Streaming Made Live Tickets Explode"
      yearPill="1995 → TODAY"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: 1995 vs TODAY ARTIST INCOME BAR FLIP                   */}
        {/* ============================================================ */}
        <text x="106" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          WHERE MAJOR ARTISTS MAKE MONEY
        </text>
        <line x1="106" y1={bY} x2="826" y2={bY} stroke={C.ink} strokeWidth="5" />

        {/* 1995 GROUP */}
        <g opacity={Math.max(0.3, cdIn)}>
          <rect x="148" y={bY - h95Cd} width="128" height={h95Cd} rx="14" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="212" y={bY - h95Cd - 16} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.forest}>
            CDs
          </text>
          <rect x="292" y={bY - h95Tour} width="112" height={h95Tour} rx="12" fill={C.slate} stroke={C.ink} strokeWidth="3.5" />
          <text x="348" y={bY - h95Tour - 14} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.slate}>
            TOUR
          </text>
          <text x="276" y={bY + 42} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
            1995
          </text>
          <text x="276" y={bY + 72} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
            TOUR = ADVERT FOR CDs
          </text>
        </g>

        {/* Sweeping Flip Arrow */}
        <g opacity={flipIn}>
          <path d="M 436 280 Q 478 232 518 280" fill="none" stroke={C.brass} strokeWidth="8" strokeLinecap="round" />
          <path d="M 502 256 L 522 282 L 492 284" fill="none" stroke={C.brass} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* TODAY GROUP */}
        <g opacity={Math.max(0.16, flipIn)}>
          {flipIn > 0.04 && (
            <>
              <rect x="536" y={bY - hNowStream} width="112" height={hNowStream} rx="12" fill={C.slate} stroke={C.ink} strokeWidth="3.5" />
              <text x="592" y={bY - hNowStream - 14} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.slate}>
                STREAM
              </text>
              <rect x="664" y={bY - hNowTour} width="136" height={hNowTour} rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
              <text x="732" y={bY - hNowTour - 16} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.oxblood}>
                75%
              </text>
              <text x="732" y={bY - hNowTour + 54} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                LIVE
              </text>
              <text x="732" y={bY - hNowTour + 84} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                TOURS
              </text>
            </>
          )}
          <text x="668" y={bY + 42} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.oxblood}>
            Today
          </text>
          <text x="668" y={bY + 72} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
            ALBUM = ADVERT FOR TOUR
          </text>
        </g>

        {/* Center Divider */}
        <line x1="888" y1="54" x2="888" y2="635" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: VISUAL STREAMING PAYOUT MATH (300,000 STREAMS = £1K)  */}
        {/* ============================================================ */}
        <text x="954" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          WHY RECORDED MUSIC STOPPED PAYING
        </text>

        {/* Top: Old £15 CD Icon */}
        <g opacity={Math.max(0.28, cdIn)}>
          <rect x="954" y="96" width="700" height="148" rx="24" fill="#FFFDF9" stroke={C.forest} strokeWidth="4" />
          {/* Illustrated Silver CD Disc */}
          <circle cx="1044" cy="170" r="48" fill="#E7F0EC" stroke={C.forest} strokeWidth="5" />
          <circle cx="1044" cy="170" r="16" fill="#FFFDF9" stroke={C.ink} strokeWidth="3.5" />
          <text x="1126" y="156" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
            £15 CD Sales
          </text>
          <text x="1126" y="198" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.forest}>
            10 MILLION COPIES PAID THE BILLS
          </text>
        </g>

        {/* Bottom: Animated Streaming Counter */}
        <g opacity={Math.max(0.2, streamIn)} transform={`translate(0, ${interpolate(streamIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="954" y="284" width="700" height="316" rx="26" fill={C.ink} stroke={C.brass} strokeWidth="4.5" />
          {/* Play Triangle Badge */}
          <circle cx="1040" cy="378" r="40" fill={C.forestLight} stroke="#FFFDF9" strokeWidth="3.5" />
          <polygon points="1030,360 1062,378 1030,396" fill="#FFFDF9" />
          <text x="1104" y="366" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            SPOTIFY PAYS ~0.3p PER PLAY
          </text>
          <text x="1104" y="424" fontFamily={FONT_DISPLAY} fontSize="64" fontWeight="900" fill="#FFFDF9">
            {streamCount.toLocaleString("en-GB")}
          </text>
          <text x="1484" y="420" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="rgba(255,253,249,0.72)">
            STREAMS
          </text>

          {/* Divider inside dark card */}
          <line x1="998" y1="464" x2="1610" y2="464" stroke="rgba(255,253,249,0.2)" strokeWidth="3" />

          <text x="1000" y="544" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="rgba(255,253,249,0.8)">
            JUST TO EARN:
          </text>
          <text x="1608" y="556" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="900" fill={C.brassLight}>
            £1,000
          </text>
        </g>

        <BottomTakeaway
          text="A single arena night now has to fund an entire career that CD sales used to pay for."
          tone={C.forest}
          progress={flipIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: Conc2Fees — £65 Fee Proportional Slicer + Corporate Lightning Rod
// ============================================================================
export const Conc2Fees: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDont = trig(wordTimings, "don't", fps, 7.0, 0.22);
  const fSplit = trig(wordTimings, "seventy", fps, 15.0, 0.25);
  const fRod = trig(wordTimings, "lightning", fps, 30.0, 0.25);

  const dontIn = clamp01(pop(frame, fDont, fps, 150));
  const splitIn = clamp01(pop(frame, fSplit, fps, 130));
  const rodIn = clamp01(pop(frame, fRod, fps, 140));

  // Lightning bolt subtle flicker
  const boltGlow = rodIn > 0.2 ? 0.85 + Math.sin(frame * 0.45) * 0.15 : 0;

  return (
    <WideMarginalStage
      chapter="02 · THE £65 LIGHTNING ROD"
      headline="Who Actually Pockets That £65 'Service Fee'?"
      yearPill="THE HIDDEN SPLIT"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: £65 FEE SPLIT PROPORTIONAL BAR                         */}
        {/* ============================================================ */}
        <text x="100" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          WHERE YOUR £65 CHECKOUT FEE GOES
        </text>

        {/* Top Bar: What Fans Assume */}
        <text x="100" y="122" fontFamily={FONT_BODY} fontSize="25" fontWeight="800" fill={C.muted}>
          What fans assume:
        </text>
        <rect x="100" y="142" width="690" height="82" rx="16" fill={C.slate} stroke={C.ink} strokeWidth="4" opacity={dontIn > 0.2 ? 0.45 : 1} />
        <text x="445" y="193" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9" opacity={dontIn > 0.2 ? 0.55 : 1}>
          100% TICKETMASTER (£65)
        </text>
        {/* Red X slash on "don't" */}
        {dontIn > 0.05 && (
          <g opacity={dontIn}>
            <line x1="120" y1="150" x2="770" y2="216" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
            <rect x="336" y="152" width="218" height="62" rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
            <text x="445" y="194" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
              MOSTLY FALSE
            </text>
          </g>
        )}

        {/* Bottom Bar: The Real 65% / 35% Split */}
        <g opacity={Math.max(0.18, splitIn)} transform={`translate(0, ${interpolate(splitIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <text x="100" y="308" fontFamily={FONT_BODY} fontSize="27" fontWeight="900" fill={C.ink}>
            The real arena deal:
          </text>
          {/* 65% Venue & Promoter (~448px of 690px) */}
          <rect x="100" y="330" width={448 * Math.max(0.2, splitIn)} height="132" rx="18" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
          {splitIn > 0.3 && (
            <>
              <text x="324" y="392" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FEF3C7">
                60–70%
              </text>
              <text x="324" y="432" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FFFDF9">
                VENUE &amp; PROMOTER
              </text>
            </>
          )}
          {/* 35% Ticketmaster (~228px of 690px) */}
          <rect x="562" y="330" width={228 * Math.max(0.2, splitIn)} height="132" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          {splitIn > 0.3 && (
            <>
              <text x="676" y="392" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
                30–40%
              </text>
              <text x="676" y="432" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FEF3C7">
                TICKETMASTER
              </text>
            </>
          )}

          {/* Clean pound breakdown beneath */}
          <text x="324" y="508" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.forest}>
            ~£42 · BUILDING &amp; SHOW COSTS
          </text>
          <text x="676" y="508" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.oxblood}>
            ~£23 · FEE CUT
          </text>
        </g>

        {/* Center Divider */}
        <line x1="862" y1="54" x2="862" y2="635" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: ILLUSTRATED CORPORATE LIGHTNING ROD METAPHOR          */}
        {/* ============================================================ */}
        <text x="1290" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
          THE CORPORATE LIGHTNING ROD
        </text>

        <g opacity={Math.max(0.22, rodIn)}>
          {/* Storm Cloud at top */}
          <path
            d="M 1030 174 C 986 174, 982 118, 1028 112 C 1044 74, 1118 70, 1142 104 C 1178 86, 1236 112, 1226 150 C 1258 158, 1246 174, 1216 174 Z"
            fill={C.slate}
            stroke={C.ink}
            strokeWidth="4.5"
          />
          <text x="1124" y="144" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill="#FFFDF9">
            FAN ANGER
          </text>

          {/* Jagged Golden/Crimson Lightning Bolt hitting Tower */}
          <polygon
            points="1116,178 1084,254 1118,254 1094,322 1168,236 1130,236 1152,178"
            fill={C.brassLight}
            stroke={C.oxblood}
            strokeWidth="4"
            opacity={boltGlow}
          />

          {/* Ticketmaster Lightning Rod Tower */}
          <g transform="translate(1012, 314)">
            <line x1="112" y1="0" x2="112" y2="48" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
            <circle cx="112" cy="0" r="14" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
            <polygon points="62,48 162,48 194,258 30,258" fill={C.oxblood} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
            <line x1="60" y1="112" x2="164" y2="112" stroke="rgba(255,253,249,0.4)" strokeWidth="4" />
            <line x1="46" y1="184" x2="178" y2="184" stroke="rgba(255,253,249,0.4)" strokeWidth="4" />
            <rect x="10" y="256" width="204" height="58" rx="14" fill={C.ink} />
            <text x="112" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
              TICKETMASTER
            </text>
          </g>
          <text x="1124" y="656" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>
            TAKES THE BLAME
          </text>

          {/* Sheltered Artist Star under Forest Umbrella */}
          <g transform="translate(1366, 286)">
            {/* Protective Forest Canopy */}
            <path d="M 10 112 A 130 96 0 0 1 270 112 Z" fill={C.forest} stroke={C.ink} strokeWidth="5" />
            <line x1="140" y1="112" x2="140" y2="286" stroke={C.ink} strokeWidth="6" />
            {/* Shining Golden Artist Star */}
            <polygon
              points="140,140 158,184 206,188 170,218 182,264 140,238 98,264 110,218 74,188 122,184"
              fill={C.brassLight}
              stroke={C.ink}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <rect x="44" y="284" width="192" height="58" rx="14" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
            <text x="140" y="322" textAnchor="middle" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill="#FFFDF9">
              THE ARTIST
            </text>
          </g>
          <text x="1506" y="656" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            STAYS THE HERO
          </text>
        </g>

        <BottomTakeaway
          text="Ticketmaster gets paid to absorb your fury so your favourite artist still looks like the good guy."
          tone={C.oxblood}
          progress={rodIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: Conc3Sellout — Animated 20,000-Seat Stadium Bowl Map + 90s Clock
// ============================================================================
export const Conc3Sellout: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNinety = trig(wordTimings, "ninety", fps, 4.5, 0.22);
  const fCarved = trig(wordTimings, "carved", fps, 17.5, 0.25);
  const fFive = trig(wordTimings, "five thousand", fps, 27.0, 0.25);
  const fBots = trig(wordTimings, "bots", fps, 34.0, 0.25);

  const ninetyIn = clamp01(pop(frame, fNinety, fps, 140));
  const carvedIn = clamp01(pop(frame, fCarved, fps, 95));
  const fiveIn = clamp01(pop(frame, fFive, fps, 140));
  const botsIn = clamp01(pop(frame, fBots, fps, 130));

  // Build 100 clean seat-blocks arranged in a 20x5 curved stadium bowl (each block = 200 seats = 20,000 total)
  // First 75 blocks (cols 0..14) = 15,000 Pre-allocated seats (75%); Last 25 blocks (cols 15..19) = 5,000 Public Sale (25%)
  const blocks: Array<{ col: number; row: number; idx: number; isPublic: boolean }> = [];
  for (let col = 0; col < 20; col++) {
    for (let row = 0; row < 5; row++) {
      blocks.push({ col, row, idx: col * 5 + row, isPublic: col >= 15 });
    }
  }

  return (
    <WideMarginalStage
      chapter="03 · THE 90-SECOND SELLOUT"
      headline="How 20,000 Concert Seats Vanish in 90 Seconds"
      yearPill="10:00 AM DROP"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* TOP HEADER BAR: STAGE LABEL + 10:00 AM -> 10:01:30 CLOCK */}
        <text x="110" y="54" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          20,000-SEAT ARENA MAP (EACH BLOCK = 200 SEATS)
        </text>
        <g opacity={Math.max(0.3, ninetyIn)}>
          <rect x="1268" y="18" width="384" height="54" rx="27" fill={C.ink} stroke={C.oxblood} strokeWidth="3.5" />
          <text x="1460" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FEF3C7">
            10:00 AM → SOLD OUT 90s
          </text>
        </g>

        {/* STAGE ARC AT TOP */}
        <path d="M 620 112 L 1140 112 L 1090 172 L 670 172 Z" fill={C.ink} stroke={C.brass} strokeWidth="4" strokeLinejoin="round" />
        <text x="880" y="152" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FEF3C7" letterSpacing="0.16em">
          MAIN STAGE
        </text>

        {/* 100-BLOCK ARENA BOWL GRID (x: 110..1650 -> 20 cols * 77px = 1540px, y: 215..515 -> 5 rows * 60px) */}
        {blocks.map((b) => {
          const x = 114 + b.col * 77;
          // Gentle stadium bowl curve offset
          const norm = (b.col - 9.5) / 9.5;
          const curveY = (1 - norm * norm) * 26;
          const y = 212 + b.row * 58 + curveY;

          // Determine fill color progressively synced to narration
          let fill = "#E2DDD0";
          let stroke = "rgba(20,20,20,0.22)";

          if (!b.isPublic && carvedIn > 0.05) {
            // 15,000 pre-allocated seats sweep shut across presales (0-6), fan clubs (7-10), VIP/holds (11-14)
            const threshold = b.col / 15;
            if (carvedIn >= threshold) {
              fill = b.col < 7 ? C.slate : b.col < 11 ? C.brass : "#7C2D12";
              stroke = C.ink;
            }
          } else if (b.isPublic) {
            if (botsIn > 0.2 && (b.col + b.row) % 2 === 0) {
              fill = C.oxblood;
              stroke = C.ink;
            } else if (fiveIn > 0.1) {
              fill = C.forestLight;
              stroke = C.ink;
            }
          }

          return (
            <rect
              key={b.idx}
              x={x}
              y={y}
              width="66"
              height="46"
              rx="10"
              fill={fill}
              stroke={stroke}
              strokeWidth="2.5"
            />
          );
        })}

        {/* BRACKETS UNDER THE ARENA SHOWING 15,000 GONE BEFORE 10 AM vs 5,000 PUBLIC */}
        <g opacity={carvedIn}>
          <path d="M 114 548 L 114 568 L 1256 568 L 1256 548" fill="none" stroke={C.slate} strokeWidth="5" strokeLinecap="round" />
          <text x="685" y="612" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.slate}>
            15,000 Seats (75%) Gone Before 10 AM
          </text>
          <text x="685" y="646" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            PRESALES · FAN CLUBS · VIP · INDUSTRY HOLDS
          </text>
        </g>

        <g opacity={fiveIn}>
          <path d="M 1272 548 L 1272 568 L 1644 568 L 1644 548" fill="none" stroke={C.forest} strokeWidth="5" strokeLinecap="round" />
          <text x="1458" y="612" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.forest}>
            5,000 Left (25%)
          </text>
          <text x="1458" y="646" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={botsIn > 0.2 ? C.oxblood : C.forest}>
            {botsIn > 0.2 ? "BOTS → £450 RESALE!" : "GENERAL PUBLIC QUEUE"}
          </text>
        </g>

        <BottomTakeaway
          text="You didn't lose to 20,000 faster fans — you fought resellers over the last 5,000 scraps."
          tone={C.oxblood}
          progress={botsIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: Conc4Dynamic — Live Queue Surge Curve (£120 -> £235) + Margin Redirect
// ============================================================================
export const Conc4Dynamic: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fJump = trig(wordTimings, "jump", fps, 3.0, 0.22);
  const fDyn = trig(wordTimings, "dynamic", fps, 19.0, 0.25);
  const fCrowd = trig(wordTimings, "hundred thousand", fps, 24.0, 0.25);
  const fKeep = trig(wordTimings, "checkout", fps, 40.0, 0.25);

  const jumpIn = clamp01(pop(frame, fJump, fps, 120));
  const dynIn = clamp01(pop(frame, fDyn, fps, 130));
  const crowdIn = clamp01(pop(frame, fCrowd, fps, 65));
  const keepIn = clamp01(pop(frame, fKeep, fps, 140));

  // Left Surge Curve: x=130..1040 (910px), baseY=590, £0..£260 -> 1.85px/£
  const baseY = 590;
  const yP = (gbp: number) => baseY - gbp * 1.85;
  const clipW =
    crowdIn > 0.02
      ? interpolate(crowdIn, [0, 1], [340, 930])
      : interpolate(jumpIn, [0, 1], [0, 340]);

  const curveD = `M 140 ${yP(120)} L 340 ${yP(120)} L 460 ${yP(122)} C 560 ${yP(124)}, 600 ${yP(198)}, 700 ${yP(222)} L 1015 ${yP(235)}`;

  return (
    <WideMarginalStage
      chapter="04 · DYNAMIC QUEUE PRICING"
      headline="Why a £120 Seat Jumps to £235 Mid-Queue"
      yearPill="AIRLINE SOFTWARE"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="concAct4Clip">
            <rect x="130" y="70" width={clipW} height="540" />
          </clipPath>
        </defs>

        {/* ============================================================ */}
        {/* LEFT: LIVE DIGITAL QUEUE PRICE SURGE GRAPH                   */}
        {/* ============================================================ */}
        <text x="140" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          LIVE TICKET PRICE WHILE WAITING IN QUEUE
        </text>

        {/* Horizontal Y Grid (£0, £100, £200) */}
        {[0, 100, 200].map((v) => {
          const y = yP(v);
          return (
            <g key={v}>
              <line x1="140" y1={y} x2="1040" y2={y} stroke={v === 0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 0 ? 4.5 : 2} strokeDasharray={v === 0 ? undefined : "10 8"} />
              <text x="122" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
                £{v}
              </text>
            </g>
          );
        })}

        {/* Dashed Original £120 Face Value Reference */}
        <line x1="140" y1={yP(120)} x2="1040" y2={yP(120)} stroke={C.forest} strokeWidth="3.5" strokeDasharray="10 8" />
        <text x="160" y={yP(120) - 14} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
          ORIGINAL FACE VALUE: £120
        </text>

        {/* Vertical 100,000 Fans Queue Spike Marker */}
        <g opacity={dynIn}>
          <line x1="560" y1="112" x2="560" y2={baseY} stroke={C.brass} strokeWidth="4.5" strokeDasharray="10 8" />
          <rect x="404" y="84" width="312" height="48" rx="24" fill={C.brass} stroke={C.ink} strokeWidth="3" />
          <text x="560" y="116" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            100,000 FANS HIT QUEUE
          </text>
        </g>

        {/* Animated Price Line */}
        <g clipPath="url(#concAct4Clip)">
          <path d={curveD} fill="none" stroke={C.oxblood} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* End Price Callout (£235 / +£115) */}
        <g opacity={crowdIn}>
          <circle cx="1015" cy={yP(235)} r="12" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="990" y={yP(235) - 24} textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="66" fontWeight="900" fill={C.oxblood}>
            £235
          </text>
          {/* Vertical +£115 gap bracket */}
          <line x1="1015" y1={yP(235) + 16} x2="1015" y2={yP(120) - 8} stroke={C.brass} strokeWidth="5" strokeDasharray="7 6" />
          <rect x="814" y={yP(176) - 24} width="184" height="50" rx="12" fill="#FEF3C7" stroke={C.brass} strokeWidth="3.5" />
          <text x="906" y={yP(176) + 10} textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.ink}>
            +£115 SURGE
          </text>
        </g>

        {/* X-Axis Labels */}
        <text x="180" y={baseY + 40} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>10:00 AM</text>
        <text x="560" y={baseY + 40} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.brass}>10:02 AM</text>
        <text x="995" y={baseY + 40} textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>10:08 AM</text>

        {/* Divider */}
        <line x1="1096" y1="54" x2="1096" y2="635" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: WHO CAPTURES THE EXTRA £115?                          */}
        {/* ============================================================ */}
        <text x="1408" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          WHO POCKETS THE EXTRA £115?
        </text>

        {/* Old World: Scalper */}
        <g opacity={Math.max(0.26, dynIn)}>
          <rect x="1154" y="114" width="508" height="156" rx="22" fill="#FFFDF9" stroke={C.slate} strokeWidth="4" opacity={keepIn > 0.2 ? 0.45 : 1} />
          <text x="1408" y="176" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            BEFORE DYNAMIC PRICING
          </text>
          <text x="1408" y="232" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.slate}>
            Resale Scalper
          </text>
          {keepIn > 0.2 && (
            <line x1="1200" y1="142" x2="1616" y2="244" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
          )}
        </g>

        {/* Downward Redirect Arrow */}
        <g opacity={keepIn}>
          <line x1="1408" y1="292" x2="1408" y2="366" stroke={C.brass} strokeWidth="9" strokeLinecap="round" />
          <path d="M 1384 344 L 1408 372 L 1432 344" fill="none" stroke={C.brass} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* New World: Artist & Promoter */}
        <g opacity={Math.max(0.2, keepIn)} transform={`translate(0, ${interpolate(keepIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="1154" y="392" width="508" height="214" rx="24" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
          <text x="1408" y="452" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            WITH DYNAMIC PRICING
          </text>
          <text x="1408" y="516" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            Artist &amp; Promoter
          </text>
          <rect x="1238" y="542" width="340" height="44" rx="22" fill={C.brass} />
          <text x="1408" y="572" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.ink}>
            CAPTURED AT CHECKOUT
          </text>
        </g>

        <BottomTakeaway
          text="Instead of letting scalpers keep the extra £115, the artist and promoter charge it themselves."
          tone={C.forest}
          progress={keepIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 5: Conc5Monopoly — Live Nation 3-Pillar Vertical Gatekeeper vs Rival App
// ============================================================================
export const Conc5Monopoly: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fMerged = trig(wordTimings, "merged", fps, 9.0, 0.25);
  const fVenues = trig(wordTimings, "hundreds", fps, 18.0, 0.25);
  const fBlocked = trig(wordTimings, "losing access", fps, 28.0, 0.25);

  const mergeIn = clamp01(pop(frame, fMerged, fps, 140));
  const venueIn = clamp01(pop(frame, fVenues, fps, 130));
  const blockIn = clamp01(pop(frame, fBlocked, fps, 145));

  const pillars = [
    { num: "01", title: "PROMOTES", sub: "MAJOR TOURS", x: 132, fill: C.forest },
    { num: "02", title: "CONTROLS", sub: "TOP VENUES", x: 468, fill: C.brass },
    { num: "03", title: "OWNS THE", sub: "BOX OFFICE", x: 804, fill: C.oxblood },
  ];

  return (
    <WideMarginalStage
      chapter="05 · THE VERTICAL GATEKEEPER"
      headline="Why No Startup Simply Undercuts Ticketmaster"
      yearPill="2010 MERGER"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: LIVE NATION ENTERTAINMENT CANOPY OVER 3 LOCKED PILLARS */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.28, mergeIn)}>
          {/* Arching Giant Canopy */}
          <rect x="114" y="64" width="1024" height="124" rx="24" fill={C.ink} stroke={C.brass} strokeWidth="5" />
          <text x="626" y="122" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            Live Nation + Ticketmaster
          </text>
          <text x="626" y="162" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.brassLight} letterSpacing="0.1em">
            MERGED IN 2010 · ONE INTEGRATED GIANT
          </text>
        </g>

        {/* Three Interlocked Pillars */}
        {pillars.map((p, idx) => {
          const pIn = clamp01(pop(frame, fVenues + idx * 10, fps, 140));
          return (
            <g key={p.num} opacity={Math.max(0.22, Math.max(mergeIn * 0.6, pIn))}>
              {/* Vertical connector beam */}
              <line x1={p.x + 150} y1="188" x2={p.x + 150} y2="254" stroke={C.ink} strokeWidth="8" />
              <rect x={p.x} y="254" width="300" height="330" rx="24" fill="#FFFDF9" stroke={p.fill} strokeWidth="5" />
              {/* Top colored badge */}
              <rect x={p.x + 96} y="286" width="108" height="58" rx="14" fill={p.fill} stroke={C.ink} strokeWidth="3.5" />
              <text x={p.x + 150} y="326" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill="#FFFDF9">
                {p.num}
              </text>
              <text x={p.x + 150} y="430" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="40" fontWeight="900" fill={C.ink}>
                {p.title}
              </text>
              <text x={p.x + 150} y="484" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill={p.fill}>
                {p.sub}
              </text>
              {/* Horizontal chain link between pillars */}
              {idx < 2 && (
                <line x1={p.x + 300} y1="420" x2={p.x + 336} y2="420" stroke={C.ink} strokeWidth="8" />
              )}
            </g>
          );
        })}

        {/* ============================================================ */}
        {/* RIGHT: RIVAL TICKET APP HITTING BLOCKED ACCESS WALL          */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.2, blockIn)} transform={`translate(${interpolate(blockIn, [0, 1], [32, 0]).toFixed(1)}, 0)`}>
          {/* Red Gatekeeper Wall */}
          <line x1="1210" y1="108" x2="1210" y2="594" stroke={C.oxblood} strokeWidth="10" strokeDasharray="18 12" />
          <rect x="1152" y="294" width="116" height="116" rx="58" fill={C.oxblood} stroke={C.ink} strokeWidth="5" />
          <text x="1210" y="370" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="64" fontWeight="900" fill="#FFFDF9">
            ✕
          </text>

          {/* Rival Startup Card */}
          <rect x="1312" y="218" width="346" height="278" rx="26" fill="#FFFDF9" stroke={C.slate} strokeWidth="4.5" />
          <text x="1485" y="286" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            CHEAPER RIVAL APP
          </text>
          <text x="1485" y="352" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.ink}>
            Lower Fees
          </text>
          <rect x="1346" y="400" width="278" height="62" rx="14" fill="#FBEAEA" stroke={C.oxblood} strokeWidth="3.5" />
          <text x="1485" y="440" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>
            LOCKED OUT OF VENUES
          </text>
        </g>

        <BottomTakeaway
          text="You can't easily disrupt a box office when the same company owns the tour and the building."
          tone={C.ink}
          progress={blockIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 6: Conc6Payoff — Full-Circle £300 Stacked Bar + "Being in the Room" Quote
// ============================================================================
export const Conc6Payoff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBase = trig(wordTimings, "one-hundred-and-twenty", fps, 3.0, 0.25);
  const fFee = trig(wordTimings, "sixty-five", fps, 8.0, 0.25);
  const fRoom = trig(wordTimings, "download", fps, 17.5, 0.25);

  const baseIn = clamp01(pop(frame, Math.max(0, fBase - 6), fps, 140));
  const feeIn = clamp01(pop(frame, fFee, fps, 140));
  const roomIn = clamp01(pop(frame, fRoom, fps, 140));

  // Stacked vertical £300 tower: total 450px (1.5px per £) from y=590 up to y=140
  const bY = 590;
  const h120 = 180 * Math.max(0.25, baseIn);
  const h115 = 172 * Math.max(0.1, baseIn);
  const h65 = 98 * feeIn;

  return (
    <WideMarginalStage
      chapter="06 · BEING IN THE ROOM"
      headline="The Real Reason Live Tickets Have No Ceiling"
      yearPill="£300 DECODED"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: FULL-CIRCLE £300 STACKED RECEIPT TOWER                 */}
        {/* ============================================================ */}
        <text x="130" y="54" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          YOUR £300 NOSEBLEED SEAT — DECODED
        </text>

        <line x1="130" y1={bY} x2="770" y2={bY} stroke={C.ink} strokeWidth="5" />

        {/* Layer 1: £120 Base Touring Survival */}
        <rect x="160" y={bY - h120} width="260" height={h120} rx="14" fill={C.forest} stroke={C.ink} strokeWidth="4" />
        <text x="290" y={bY - h120 / 2 + 16} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="900" fill="#FFFDF9">
          £120
        </text>
        <text x="452" y={bY - h120 / 2 - 4} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.forest}>
          Base Ticket
        </text>
        <text x="452" y={bY - h120 / 2 + 30} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
          REPLACES LOST CD INCOME
        </text>

        {/* Layer 2: +£115 Dynamic Surge */}
        <g opacity={baseIn}>
          <rect x="160" y={bY - h120 - h115} width="260" height={h115} rx="14" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <text x="290" y={bY - h120 - h115 / 2 + 16} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="52" fontWeight="900" fill="#FFFDF9">
            +£115
          </text>
          <text x="452" y={bY - h120 - h115 / 2 - 4} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.brass}>
            Queue Surge
          </text>
          <text x="452" y={bY - h120 - h115 / 2 + 30} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            CAPTURES SCALPER MARGIN
          </text>
        </g>

        {/* Layer 3: +£65 Disguised Venue Fees */}
        <g opacity={feeIn}>
          <rect x="160" y={bY - h120 - h115 - h65} width="260" height={h65} rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="290" y={bY - h120 - h115 - h65 / 2 + 14} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
            +£65
          </text>
          <text x="452" y={bY - h120 - h115 - h65 / 2 - 4} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.oxblood}>
            Checkout Fees
          </text>
          <text x="452" y={bY - h120 - h115 - h65 / 2 + 28} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            VENUE &amp; LIGHTNING ROD
          </text>
        </g>

        {/* Total £300 Header over tower */}
        <text x="290" y="114" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="64" fontWeight="900" fill={C.ink} opacity={feeIn}>
          = £300
        </text>

        {/* ============================================================ */}
        {/* RIGHT: DRAMATIC DARK-INK UNIFYING LENS QUOTE CARD            */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.24, roomIn)} transform={`translate(0, ${interpolate(roomIn, [0, 1], [20, 0]).toFixed(1)})`}>
          <rect x="854" y="88" width="802" height="516" rx="30" fill={C.ink} stroke={C.brass} strokeWidth="5.5" />

          {/* Top contrast pills: Songs = Pennies vs Live = Scarce */}
          <rect x="904" y="138" width="326" height="56" rx="28" fill="rgba(255,253,249,0.12)" stroke="rgba(255,253,249,0.28)" strokeWidth="2.5" />
          <text x="1067" y="174" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill="rgba(255,253,249,0.78)">
            SONGS: 0.3p PER PLAY
          </text>
          <rect x="1264" y="138" width="342" height="56" rx="28" fill={C.brass} />
          <text x="1435" y="174" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.ink}>
            LIVE SEAT: IRREPLACEABLE
          </text>

          {/* Giant Memorable Unifying Line */}
          <text x="1255" y="318" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="68" fontWeight="900" fill="#FFFDF9">
            You cannot download
          </text>
          <text x="1255" y="408" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="76" fontWeight="900" fill={C.brassLight}>
            being in the room.
          </text>

          {/* Subtle golden stage spotlight beams from bottom */}
          <polygon points="1040,564 1140,462 1210,462 1110,564" fill={C.brassLight} opacity="0.16" />
          <polygon points="1470,564 1370,462 1300,462 1400,564" fill={C.brassLight} opacity="0.16" />
          <text x="1255" y="546" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FEF3C7" letterSpacing="0.12em">
            MARGINAL. · HIDDEN ECONOMICS
          </text>
        </g>

        <BottomTakeaway
          text="Until fans walk away from that room, the ticketing machine knows there is almost no ceiling on what you'll pay."
          tone={C.forest}
          progress={roomIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
