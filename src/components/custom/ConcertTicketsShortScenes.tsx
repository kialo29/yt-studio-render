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
// BEAT 1: ShortConc1Myth — Giant Digital Checkout Receipt + "FALSE!" Stamp
// ============================================================================
export const ShortConc1Myth: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFee = trig(wordTimings, "sixty-five-pound", fps, 1.8, 0.2);
  const fDont = trig(wordTimings, "don't", fps, 5.2, 0.2);

  const cardIn = clamp01(shortPop(frame, 0, fps, 155));
  const feeIn = clamp01(shortPop(frame, fFee, fps, 165));
  const dontIn = clamp01(shortPop(frame, fDont, fps, 175));

  return (
    <ShortMarginalStage
      badge="THE £65 FEE MYTH"
      headline="Who Keeps Your £65 Fee?"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Giant Illustrated Mobile Checkout Receipt */}
        <g opacity={Math.max(0.25, cardIn)} transform={`translate(0, ${interpolate(cardIn, [0, 1], [24, 0]).toFixed(1)})`}>
          {/* Phone / Receipt Silhouette */}
          <rect x="92" y="44" width="758" height="638" rx="36" fill="#FFFDF9" stroke={C.ink} strokeWidth="7" />
          {/* Header Bar */}
          <rect x="92" y="44" width="758" height="96" rx="36" fill={C.ink} />
          <rect x="92" y="106" width="758" height="34" fill={C.ink} />
          <text x="471" y="108" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FEF3C7" letterSpacing="0.12em">
            FINAL CHECKOUT SCREEN
          </text>

          {/* Line 1: Base Seat */}
          <text x="150" y="232" fontFamily={FONT_BODY} fontSize="36" fontWeight="800" fill={C.muted}>
            1× Arena Seat
          </text>
          <text x="792" y="232" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.ink}>
            £235
          </text>
          <line x1="146" y1="268" x2="796" y2="268" stroke="rgba(20,20,20,0.14)" strokeWidth="3.5" strokeDasharray="10 8" />

          {/* Line 2: Highlighted +£65 SERVICE FEE AMBUSH */}
          <g opacity={Math.max(0.28, feeIn)} transform={`scale(${interpolate(feeIn, [0, 1], [0.95, 1]).toFixed(3)})`} style={{ transformOrigin: "471px 362px" }}>
            <rect x="134" y="302" width="674" height="128" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="5" />
            <text x="174" y="362" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FEF3C7">
              MYSTERY ADD-ON
            </text>
            <text x="174" y="406" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
              &ldquo;Service Fee&rdquo;
            </text>
            <text x="772" y="392" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="78" fontWeight="900" fill="#FFFDF9">
              +£65
            </text>
          </g>

          {/* Total Line */}
          <line x1="146" y1="472" x2="796" y2="472" stroke={C.ink} strokeWidth="4.5" />
          <text x="150" y="544" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill={C.ink}>
            TOTAL DUE
          </text>
          <text x="792" y="556" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="82" fontWeight="900" fill={C.ink}>
            £300
          </text>
          <text x="471" y="638" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.muted}>
            100% POCKETED BY TICKETMASTER?
          </text>
        </g>

        {/* DRAMATIC SLAMMING "NOPE — THEY DON'T!" STAMP */}
        <g
          opacity={dontIn}
          transform={`translate(471, 862) rotate(-4) scale(${interpolate(dontIn, [0, 1], [1.28, 1]).toFixed(3)}) translate(-471, -862)`}
        >
          <rect x="116" y="766" width="710" height="186" rx="28" fill={C.oxblood} stroke={C.ink} strokeWidth="7" />
          <rect x="134" y="784" width="674" height="150" rx="18" fill="none" stroke="rgba(255,253,249,0.5)" strokeWidth="4" strokeDasharray="12 8" />
          <text x="471" y="852" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="76" fontWeight="900" fill="#FFFDF9">
            THEY DON&apos;T.
          </text>
          <text x="471" y="908" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            HERE&apos;S WHO ACTUALLY KEEPS IT ↓
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 2: ShortConc2Split — Giant Vertical £65 Proportional Split Tower
// ============================================================================
export const ShortConc2Split: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fVenue = trig(wordTimings, "venue", fps, 1.5, 0.22);
  const fSeventy = trig(wordTimings, "seventy", fps, 5.2, 0.22);

  const venueIn = clamp01(shortPop(frame, fVenue, fps, 150));
  const splitIn = clamp01(shortPop(frame, fSeventy, fps, 145));

  // Giant vertical £65 tower: total height 740px (y: 120..860)
  // Top 65% = Venue & Promoter (480px); Bottom 35% = Ticketmaster (260px)
  const hTop = 480 * Math.max(0.2, splitIn);
  const hBot = 244 * Math.max(0.2, venueIn);

  return (
    <ShortMarginalStage
      badge="THE REAL £65 SPLIT"
      headline="Where Your £65 Fee Really Goes"
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Left Giant Proportional Tower (x: 86..470, width 384) */}
        <text x="278" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill={C.ink}>
          £65 SERVICE FEE
        </text>

        {/* Top Giant Block: 60-70% Venue & Promoter */}
        <g opacity={Math.max(0.24, splitIn)}>
          <rect x="86" y={102} width="384" height={hTop} rx="28" fill={C.forest} stroke={C.ink} strokeWidth="6" />
          {splitIn > 0.25 && (
            <>
              <text x="278" y={102 + hTop * 0.44} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="88" fontWeight="900" fill="#FEF3C7">
                60–70%
              </text>
              <text x="278" y={102 + hTop * 0.62} textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
                VENUE &amp; PROMOTER
              </text>
              <text x="278" y={102 + hTop * 0.74} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.brassLight}>
                ~£42
              </text>
            </>
          )}
        </g>

        {/* Bottom Smaller Block: 30-40% Ticketmaster */}
        <g opacity={Math.max(0.24, venueIn)}>
          <rect x="86" y="608" width="384" height={hBot} rx="26" fill={C.oxblood} stroke={C.ink} strokeWidth="6" />
          <text x="278" y="718" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="72" fontWeight="900" fill="#FFFDF9">
            30–40%
          </text>
          <text x="278" y="768" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FEF3C7">
            TICKETMASTER (~£23)
          </text>
        </g>

        {/* RIGHT-SIDE CLEAN CALLOUT BRACKETS (ZERO CLUTTER) */}
        <g opacity={splitIn} transform={`translate(${interpolate(splitIn, [0, 1], [24, 0]).toFixed(1)}, 0)`}>
          <line x1="488" y1="340" x2="544" y2="340" stroke={C.forest} strokeWidth="6" strokeLinecap="round" />
          <circle cx="488" cy="340" r="9" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x="562" y="316" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.forest}>
            The Arena &amp;
          </text>
          <text x="562" y="370" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.forest}>
            Promoter
          </text>
          <text x="564" y="418" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            BUILDING · STAFF · PROFIT
          </text>
        </g>

        <g opacity={venueIn} transform={`translate(${interpolate(venueIn, [0, 1], [24, 0]).toFixed(1)}, 0)`}>
          <line x1="488" y1="730" x2="544" y2="730" stroke={C.oxblood} strokeWidth="6" strokeLinecap="round" />
          <circle cx="488" cy="730" r="9" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="562" y="726" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.oxblood}>
            Ticketmaster
          </text>
          <text x="564" y="768" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.muted}>
            THE SMALLER SLICE
          </text>
        </g>

        {/* Clean Bottom Question Bridge */}
        <g opacity={splitIn}>
          <rect x="86" y="920" width="770" height="92" rx="22" fill={C.ink} stroke={C.brass} strokeWidth="4" />
          <text x="471" y="976" textAnchor="middle" fontFamily={FONT_BODY} fontSize="31" fontWeight="800" fill="#FEF3C7">
            So why disguise it as a Ticketmaster fee?
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};

// ============================================================================
// BEAT 3: ShortConc3Rod — Dark-Ink Illustrated Corporate Lightning Rod + Follow
// ============================================================================
export const ShortConc3Rod: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRod = trig(wordTimings, "lightning", fps, 6.2, 0.22);
  const fHero = trig(wordTimings, "hero", fps, 10.5, 0.22);
  const fFollow = trig(wordTimings, "follow", fps, 12.2, 0.22);

  const rodIn = clamp01(shortPop(frame, fRod, fps, 155));
  const heroIn = clamp01(shortPop(frame, fHero, fps, 155));
  const followIn = clamp01(shortPop(frame, fFollow, fps, 160));

  const boltPulse = rodIn > 0.15 ? 0.85 + Math.sin(frame * 0.45) * 0.15 : 0.2;

  return (
    <ShortMarginalStage
      badge="PAID TO BE THE VILLAIN"
      headline="The Corporate Lightning Rod"
      dark
      wordTimings={wordTimings}
    >
      <svg width="942" height="1080" viewBox="0 0 942 1080" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* Storm Cloud: FAN FURY */}
        <g opacity={Math.max(0.35, rodIn)}>
          <path
            d="M 164 160 C 102 160, 98 84, 160 76 C 184 22, 286 18, 322 66 C 374 40, 456 76, 440 128 C 484 140, 468 160, 424 160 Z"
            fill="#334155"
            stroke="#FFFDF9"
            strokeWidth="4.5"
          />
          <text x="290" y="122" textAnchor="middle" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill="#FEF3C7">
            FAN FURY
          </text>

          {/* Jagged Lightning Bolt striking Ticketmaster Tower */}
          <polygon
            points="280,168 232,276 282,276 248,376 352,250 298,250 328,168"
            fill={C.brassLight}
            stroke={C.oxblood}
            strokeWidth="4.5"
            opacity={boltPulse}
          />
        </g>

        {/* LEFT: TICKETMASTER LIGHTNING ROD TOWER */}
        <g opacity={Math.max(0.28, rodIn)} transform="translate(114, 368)">
          <line x1="168" y1="0" x2="168" y2="54" stroke="#FFFDF9" strokeWidth="9" strokeLinecap="round" />
          <circle cx="168" cy="0" r="18" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="4.5" />
          <polygon points="104,54 232,54 276,304 60,304" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="5" strokeLinejoin="round" />
          <line x1="94" y1="136" x2="242" y2="136" stroke="rgba(255,253,249,0.45)" strokeWidth="4.5" />
          <line x1="78" y1="222" x2="258" y2="222" stroke="rgba(255,253,249,0.45)" strokeWidth="4.5" />
          <rect x="26" y="302" width="284" height="68" rx="16" fill={C.paper} stroke={C.oxblood} strokeWidth="4" />
          <text x="168" y="348" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill={C.ink}>
            TICKETMASTER
          </text>
          <text x="168" y="416" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FCA5A5">
            ABSORBS THE BLAME
          </text>
        </g>

        {/* RIGHT: SHELTERED GOLDEN ARTIST STAR */}
        <g opacity={Math.max(0.22, heroIn)} transform={`translate(524, 344) translate(0, ${interpolate(heroIn, [0, 1], [18, 0]).toFixed(1)})`}>
          {/* Forest Protective Shield Canopy */}
          <path d="M 18 142 A 164 114 0 0 1 346 142 Z" fill={C.forest} stroke={C.brass} strokeWidth="5" />
          <line x1="182" y1="142" x2="182" y2="332" stroke="#FFFDF9" strokeWidth="6" />
          {/* Golden Star */}
          <polygon
            points="182,172 204,224 260,228 218,264 232,318 182,288 132,318 146,264 104,228 160,224"
            fill={C.brassLight}
            stroke={C.ink}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <rect x="44" y="326" width="276" height="68" rx="16" fill={C.forest} stroke={C.brass} strokeWidth="4" />
          <text x="182" y="372" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
            THE ARTIST
          </text>
          <text x="182" y="440" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#86EFAC">
            STAYS THE HERO
          </text>
        </g>

        {/* BOTTOM BRASS MARGINAL. FOLLOW STAMP */}
        <g opacity={Math.max(0.32, followIn)} transform={`translate(0, ${interpolate(followIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="8" y="852" width="926" height="192" rx="28" fill={followIn > 0.15 ? C.brass : "rgba(217,119,6,0.22)"} stroke={C.brass} strokeWidth="4.5" />
          <text x="50" y="918" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={followIn > 0.15 ? C.ink : "#FEF3C7"} letterSpacing="0.1em">
            FOLLOW FOR HIDDEN MONEY MATH
          </text>
          <text x="48" y="994" fontFamily={FONT_DISPLAY} fontSize="66" fontWeight="900" fill={followIn > 0.15 ? C.ink : "#FFFDF9"}>
            MARGINAL.
          </text>
          <rect x="652" y="908" width="242" height="78" rx="39" fill={C.ink} />
          <text x="773" y="957" textAnchor="middle" fontFamily={FONT_MONO} fontSize="28" fontWeight="900" fill="#FFFDF9">
            + FOLLOW
          </text>
        </g>
      </svg>
    </ShortMarginalStage>
  );
};
