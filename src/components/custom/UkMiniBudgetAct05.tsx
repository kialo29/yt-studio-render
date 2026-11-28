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

export const Mb22BottomTakeaway: React.FC<{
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
        x="100"
        y={y}
        width="1560"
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

// ============================================================================
// ACT 0: Mb22Act0Hook — £1,424/mo -> £1,712/mo Mortgage Statement Shock
// ============================================================================
export const Mb22Act0Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fOld = trig(wordTimings, "fourteen", fps, 5.0, 0.25);
  const fNew = trig(wordTimings, "seventeen", fps, 12.5, 0.25);
  const fDeals = trig(wordTimings, "vanished", fps, 19.5, 0.25);
  const fTwist = trig(wordTimings, "exploded", fps, 27.0, 0.25);

  const oldIn = clamp01(pop(frame, Math.max(0, fOld - 10), fps, 145));
  const newIn = clamp01(pop(frame, fNew, fps, 145));
  const dealsIn = clamp01(pop(frame, fDeals, fps, 160));
  const twistIn = clamp01(pop(frame, fTwist, fps, 140));

  return (
    <WideMarginalStage
      chapter="00 · THE £288 SHOCK"
      headline="How a 25-Minute Tax Cut Blew Up UK Mortgages"
      yearPill="SEPT – OCT 2022"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: 23 SEPT MORNING STATEMENT (£1,424/MO) */}
        <g
          opacity={Math.max(0.28, oldIn)}
          transform={`translate(0, ${interpolate(oldIn, [0, 1], [22, 0]).toFixed(1)})`}
        >
          <text x="380" y="74" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            23 SEPT 2022 · 9:00 AM
          </text>
          <rect x="100" y="104" width="560" height="352" rx="28" fill="#FFFDF9" stroke={C.forest} strokeWidth="6" />
          <rect x="100" y="104" width="560" height="70" rx="28" fill={C.forest} />
          <rect x="100" y="148" width="560" height="26" fill={C.forest} />
          <text x="380" y="150" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            £250,000 UK MORTGAGE · 2-YR FIX
          </text>
          <text x="380" y="308" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="118" fontWeight="900" fill={C.forest}>
            £1,424
          </text>
          <text x="380" y="366" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.muted}>
            PER MONTH · 4.74% AVERAGE
          </text>
          <rect x="190" y="394" width="380" height="40" rx="20" fill="#E7F0EC" />
          <text x="380" y="421" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.forest}>
            3,961 MORTGAGE DEALS LIVE
          </text>
        </g>

        {/* CENTER SWEEPING JUMP ARROW */}
        <g opacity={newIn}>
          <path d="M 690 280 L 906 280" stroke={C.brass} strokeWidth="11" strokeLinecap="round" />
          <path d="M 880 252 L 916 280 L 880 308" fill="none" stroke={C.brass} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="702" y="192" width="196" height="58" rx="29" fill={C.brass} stroke={C.ink} strokeWidth="3.5" />
          <text x="800" y="230" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
            +£288/MO
          </text>
          <text x="800" y="346" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.oxblood}>
            4 WEEKS LATER
          </text>
        </g>

        {/* RIGHT: 20 OCT PEAK STATEMENT (£1,712/MO) */}
        <g
          opacity={Math.max(0.2, newIn)}
          transform={`translate(0, ${interpolate(newIn, [0, 1], [22, 0]).toFixed(1)})`}
        >
          <text x="1290" y="74" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
            20 OCT 2022 · SAME HOUSE, SAME LOAN
          </text>
          <rect x="940" y="104" width="700" height="352" rx="28" fill={C.ink} stroke={C.oxblood} strokeWidth="6" />
          <rect x="940" y="104" width="700" height="70" rx="28" fill={C.oxblood} />
          <rect x="940" y="148" width="700" height="26" fill={C.oxblood} />
          <text x="1290" y="150" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9" letterSpacing="0.08em">
            REVISED QUOTE · 2-YR FIX PEAK
          </text>
          <text x="1290" y="314" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="132" fontWeight="900" fill="#FFFDF9">
            £1,712
          </text>
          <text x="1290" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={C.brassLight}>
            PER MONTH · 6.65% AVERAGE
          </text>
          <rect x="1076" y="394" width="428" height="40" rx="20" fill="rgba(185,28,28,0.34)" stroke={C.oxblood} strokeWidth="2.5" />
          <text x="1290" y="421" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FECACA">
            +£3,452 EXTRA EVERY YEAR
          </text>
        </g>

        {/* POP-OUT 935 DEALS PULLED OVERNIGHT STAMP */}
        <g
          opacity={dealsIn}
          transform={`translate(0, ${interpolate(dealsIn, [0, 1], [18, 0]).toFixed(1)})`}
        >
          <rect x="260" y="514" width="1240" height="96" rx="24" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          <text x="880" y="574" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
            935 Mortgage Deals Pulled in a Single Night
          </text>
        </g>

        <Mb22BottomTakeaway
          text="A 25-minute speech meant to slash taxes made borrowing explode across the entire country."
          tone={C.forest}
          progress={twistIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 1: Mb22Act1Backdrop — 10% Inflation Curve + Gas vs Brake Pedal Collision
// ============================================================================
export const Mb22Act1Backdrop: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fInf = trig(wordTimings, "ten", fps, 10.0, 0.25);
  const fBoe = trig(wordTimings, "two-point-two-five", fps, 18.0, 0.25);
  const fGas = trig(wordTimings, "forty-five", fps, 27.0, 0.25);
  const fClash = trig(wordTimings, "collision", fps, 36.0, 0.25);

  const infIn = clamp01(pop(frame, Math.max(0, fInf - 10), fps, 70));
  const boeIn = clamp01(pop(frame, fBoe, fps, 130));
  const gasIn = clamp01(pop(frame, fGas, fps, 130));
  const clashIn = clamp01(pop(frame, fClash, fps, 145));

  // Left UK Inflation Curve: x=140..840 (700px across Jan 2021..Oct 2022), baseY=570, 0..12% -> 36px/%
  const baseY = 570;
  const yPct = (v: number) => baseY - v * 36;
  const pts: Array<[number, number]> = [
    [140, 0.7],
    [220, 1.5],
    [310, 2.5],
    [400, 3.2],
    [490, 5.4],
    [580, 7.0],
    [670, 9.1],
    [760, 10.1],
    [830, 11.1],
  ];
  const lineD = pts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yPct(v).toFixed(1)}`).join(" ");
  const clipW = interpolate(infIn, [0, 1], [60, 720]);

  return (
    <WideMarginalStage
      chapter="01 · GAS AND BRAKE"
      headline="Downing Street Floored the Gas While the Bank Hit the Brake"
      yearPill="22–23 SEPT 2022"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="mb22Act1Clip">
            <rect x="132" y="80" width={clipW} height="510" />
          </clipPath>
        </defs>

        {/* LEFT: UK CPI INFLATION SURGE TO 10%+ */}
        <text x="140" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          UK INFLATION RATE (CPI %) · 40-YEAR HIGH
        </text>
        {[0, 2, 6, 10].map((v) => {
          const y = yPct(v);
          return (
            <g key={v}>
              <line
                x1="140"
                y1={y}
                x2="846"
                y2={y}
                stroke={v === 0 ? C.ink : v === 2 ? C.forest : "rgba(20,20,20,0.14)"}
                strokeWidth={v === 0 ? 4.5 : v === 2 ? 3 : 2}
                strokeDasharray={v === 0 ? undefined : "10 8"}
              />
              <text x="122" y={y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={v === 2 ? C.forest : C.muted}>
                {v}%
              </text>
            </g>
          );
        })}
        <text x="838" y={yPct(2) - 10} textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
          BANK OF ENGLAND 2% TARGET
        </text>

        <g clipPath="url(#mb22Act1Clip)">
          <path d={lineD} fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g opacity={infIn}>
          <circle cx="760" cy={yPct(10.1)} r="11" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <rect x="520" y={yPct(10.8) - 24} width="222" height="58" rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3.5" />
          <text x="631" y={yPct(10.8) + 16} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
            10.1% CPI
          </text>
        </g>

        <text x="160" y={baseY + 38} fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>JAN 2021</text>
        <text x="490" y={baseY + 38} textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>DEC 2021</text>
        <text x="820" y={baseY + 38} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>SEPT 2022</text>

        {/* Center Divider */}
        <line x1="896" y1="54" x2="896" y2="632" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: 24-HOUR COLLISION — BRAKE vs ACCELERATOR */}
        <text x="1310" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          24 HOURS APART · DIRECT POLICY COLLISION
        </text>

        {/* Top Force Card: Bank of England Hitting Brake (22 Sept) */}
        <g opacity={Math.max(0.25, boeIn)} transform={`translate(${interpolate(boeIn, [0, 1], [-24, 0]).toFixed(1)}, 0)`}>
          <rect x="954" y="96" width="710" height="190" rx="24" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
          {/* Brake Pedal Icon */}
          <rect x="992" y="136" width="114" height="110" rx="18" fill="#FEF3C7" stroke={C.ink} strokeWidth="4" />
          <line x1="1014" y1="168" x2="1084" y2="168" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          <line x1="1014" y1="192" x2="1084" y2="192" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          <line x1="1014" y1="216" x2="1084" y2="216" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
          <text x="1140" y="146" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            THU 22 SEPT · BANK OF ENGLAND
          </text>
          <text x="1140" y="204" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            STOMPS THE BRAKE
          </text>
          <text x="1140" y="248" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#D1FAE5">
            RATES → 2.25% · SELLING BONDS (QT)
          </text>
        </g>

        {/* Center Collision Badge */}
        <g opacity={clashIn} transform={`scale(${interpolate(clashIn, [0, 1], [0.82, 1]).toFixed(3)})`} style={{ transformOrigin: "1309px 344px" }}>
          <rect x="1144" y="308" width="330" height="68" rx="34" fill={C.brass} stroke={C.ink} strokeWidth="4" />
          <text x="1309" y="352" textAnchor="middle" fontFamily={FONT_MONO} fontSize="26" fontWeight="900" fill="#FFFDF9">
            ⚡ 24 HOURS LATER
          </text>
        </g>

        {/* Bottom Force Card: Downing Street Flooring Gas (23 Sept) */}
        <g opacity={Math.max(0.22, gasIn)} transform={`translate(${interpolate(gasIn, [0, 1], [24, 0]).toFixed(1)}, 0)`}>
          <rect x="954" y="400" width="710" height="202" rx="24" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
          {/* Gas Pedal Icon */}
          <rect x="1008" y="432" width="84" height="136" rx="16" fill="#FFFDF9" stroke={C.ink} strokeWidth="4" />
          <path d="M 1050 538 L 1050 464" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
          <path d="M 1032 486 L 1050 462 L 1068 486" fill="none" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="1140" y="452" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FEF3C7" letterSpacing="0.08em">
            FRI 23 SEPT · DOWNING STREET
          </text>
          <text x="1140" y="510" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            FLOORS THE GAS
          </text>
          <text x="1140" y="556" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FECACA">
            £45B TAX CUTS + £60B ENERGY CAP
          </text>
        </g>

        <Mb22BottomTakeaway
          text="Pumping £105bn into 10% inflation meant the Bank of England would have to hike rates far higher."
          tone={C.ink}
          progress={clashIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 2: Mb22Act2TaxCuts — £45bn Tax Cut Bar Breakdown vs 1979 Thatcher Scale
// ============================================================================
export const Mb22Act2TaxCuts: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStart = trig(wordTimings, "forty-five", fps, 4.3, 0.25);
  const fCorp = trig(wordTimings, "corporation", fps, 16.0, 0.25);
  const fNi = trig(wordTimings, "National", fps, 19.8, 0.25);
  const fBasic = trig(wordTimings, "basic", fps, 22.2, 0.25);
  const fStamp = trig(wordTimings, "stamp", fps, 25.5, 0.25);
  const fTop = trig(wordTimings, "abolished", fps, 31.3, 0.25);
  const fThatch = trig(wordTimings, "Thatcher's", fps, 47.3, 0.25);
  const fCard = trig(wordTimings, "Kwarteng put", fps, 55.1, 0.25);

  const barsIn = clamp01(pop(frame, Math.max(0, fStart - 8), fps, 115));
  const topIn = clamp01(pop(frame, fTop, fps, 145));
  const thatchIn = clamp01(pop(frame, fThatch, fps, 130));
  const cardIn = clamp01(pop(frame, fCard, fps, 145));

  const cuts = [
    { label: "Corp Tax Freeze (19% vs 25%)", val: 19, color: C.forest, trigger: fCorp },
    { label: "National Insurance Cut", val: 13, color: C.forestLight, trigger: fNi },
    { label: "Basic Income Tax (20p → 19p)", val: 5, color: C.brass, trigger: fBasic },
    { label: "Stamp Duty & Other Cuts", val: 6, color: C.slate, trigger: fStamp },
    { label: "45p Top Rate Abolished", val: 2, color: C.oxblood, highlight: true, trigger: fTop },
  ];

  // Max bar width 460px for £19bn -> ~24px/£bn
  return (
    <WideMarginalStage
      chapter="02 · THE £45BN GAMBLE"
      headline="Nothing 'Mini' About Britain's Biggest Tax Cut in 50 Years"
      yearPill="£45BN / YEAR"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* LEFT: PROPORTIONAL HORIZONTAL £45BN BAR BREAKDOWN */}
        <text x="104" y="54" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          ANNUAL COST OF THE MINI-BUDGET TAX CUTS (£ BILLIONS)
        </text>

        {cuts.map((c, idx) => {
          const y = 96 + idx * 102;
          const p = clamp01(Math.max(barsIn * 0.22, pop(frame, c.trigger, fps, 145)));
          const w = Math.max(46, c.val * 24 * p);
          return (
            <g key={c.label} opacity={Math.max(0.24, p)}>
              <text x="104" y={y + 24} fontFamily={FONT_BODY} fontSize="24" fontWeight="800" fill={c.highlight ? C.oxblood : C.ink}>
                {c.label}
              </text>
              <rect
                x="104"
                y={y + 36}
                width={w}
                height="46"
                rx="12"
                fill={c.color}
                stroke={C.ink}
                strokeWidth={c.highlight ? 4 : 3}
              />
              <text
                x={104 + w + 18}
                y={y + 68}
                fontFamily={FONT_DISPLAY}
                fontSize="34"
                fontWeight="900"
                fill={c.color}
              >
                £{c.val}bn
              </text>
              {c.highlight && topIn > 0.25 && (
                <g opacity={topIn}>
                  <rect x="272" y={y + 38} width="268" height="42" rx="21" fill="#FBEAEA" stroke={C.oxblood} strokeWidth="2.5" />
                  <text x="406" y={y + 66} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
                    POLITICAL LIGHTNING ROD
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Total Callout Under Bars */}
        <line x1="104" y1="612" x2="770" y2="612" stroke={C.ink} strokeWidth="4" />
        <text x="104" y="654" fontFamily={FONT_MONO} fontSize="23" fontWeight="900" fill={C.muted}>
          TOTAL UNFUNDED TAX CUTS:
        </text>
        <text x="770" y="658" textAnchor="end" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill={C.oxblood}>
          £45 Billion / Yr
        </text>

        {/* Center Divider */}
        <line x1="850" y1="54" x2="850" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* RIGHT: 1979 THATCHER vs 2022 TRUSS FUNDING COMPARISON */}
        <text x="1280" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          HOW THEY PAID FOR THE TAX CUTS
        </text>

        {/* 1979 Thatcher Balanced Card */}
        <g opacity={Math.max(0.24, thatchIn)} transform={`translate(0, ${interpolate(thatchIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="920" y="102" width="720" height="226" rx="26" fill="#FFFDF9" stroke={C.forest} strokeWidth="5" />
          <text x="964" y="152" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            1979 · MARGARET THATCHER BUDGET
          </text>
          {/* Left cut -> Right offset */}
          <rect x="964" y="180" width="290" height="114" rx="16" fill="#E7F0EC" stroke={C.forest} strokeWidth="3" />
          <text x="1109" y="232" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={C.forest}>
            Income Tax ↓
          </text>
          <text x="1109" y="268" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
            CUT DIRECT TAXES
          </text>

          <text x="1280" y="248" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill={C.ink}>+</text>

          <rect x="1308" y="180" width="290" height="114" rx="16" fill={C.forest} stroke={C.ink} strokeWidth="3" />
          <text x="1453" y="232" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#FFFDF9">
            VAT 8% → 15%
          </text>
          <text x="1453" y="268" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FEF3C7">
            FUNDED THE BILL
          </text>
        </g>

        {/* 2022 Truss Unfunded Credit Card */}
        <g opacity={Math.max(0.2, cardIn)} transform={`translate(0, ${interpolate(cardIn, [0, 1], [18, 0]).toFixed(1)})`}>
          <rect x="920" y="368" width="720" height="260" rx="26" fill={C.ink} stroke={C.oxblood} strokeWidth="5.5" />
          <text x="964" y="422" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.brassLight} letterSpacing="0.08em">
            2022 · KWARTENG MINI-BUDGET
          </text>
          <text x="964" y="502" fontFamily={FONT_DISPLAY} fontSize="58" fontWeight="900" fill="#FFFDF9">
            100% Borrowed
          </text>
          <text x="964" y="550" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FCA5A5">
            NO TAX OFFSETS · NO SPENDING CUTS
          </text>
          {/* Red Credit Card Chip Graphic on Right */}
          <rect x="1464" y="424" width="136" height="92" rx="14" fill={C.oxblood} stroke={C.brassLight} strokeWidth="3.5" />
          <rect x="1484" y="448" width="38" height="28" rx="6" fill={C.brassLight} />
          <text x="1532" y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FFFDF9">
            UK GILTS
          </text>
          <rect x="964" y="572" width="636" height="36" rx="18" fill="rgba(217,119,6,0.25)" />
          <text x="1282" y="597" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FEF3C7">
            HOPED 2.5% GROWTH WOULD PAY THE BILL LATER
          </text>
        </g>

        <Mb22BottomTakeaway
          text="Even Thatcher doubled VAT in 1979 to pay for tax cuts — Kwarteng put every penny on borrowed debt."
          tone={C.oxblood}
          progress={cardIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 3: Mb22Act3Blindfold — Standard OBR Pipeline vs Locked-Out Referee
// ============================================================================
export const Mb22Act3Blindfold: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fObr = trig(wordTimings, "Responsibility", fps, 10.0, 0.25);
  const fSack = trig(wordTimings, "sacked", fps, 22.0, 0.25);
  const fBypass = trig(wordTimings, "bypassed", fps, 34.0, 0.25);
  const fTokyo = trig(wordTimings, "Tokyo", fps, 44.0, 0.25);

  const obrIn = clamp01(pop(frame, Math.max(0, fObr - 12), fps, 140));
  const sackIn = clamp01(pop(frame, fSack, fps, 145));
  const bypassIn = clamp01(pop(frame, fBypass, fps, 150));
  const tokyoIn = clamp01(pop(frame, fTokyo, fps, 145));

  return (
    <WideMarginalStage
      chapter="03 · FLYING BLIND"
      headline="Why Locking Out the Referee Spooked Bond Markets"
      yearPill="NO OBR AUDIT"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* TOP ROW: NORMAL UK BUDGET PIPELINE (EARNS TRUST)             */}
        {/* ============================================================ */}
        <g opacity={Math.max(0.28, obrIn)}>
          <text x="110" y="58" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest} letterSpacing="0.08em">
            NORMAL UK BUDGET · SHOWING YOUR HOMEWORK
          </text>

          {/* Box 1: HM Treasury */}
          <rect x="110" y="88" width="380" height="156" rx="22" fill="#FFFDF9" stroke={C.forest} strokeWidth="4.5" />
          <text x="300" y="152" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
            STEP 01
          </text>
          <text x="300" y="202" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.ink}>
            HM Treasury
          </text>

          {/* Arrow 1 */}
          <line x1="504" y1="166" x2="606" y2="166" stroke={C.forest} strokeWidth="8" strokeLinecap="round" />
          <path d="M 588 144 L 614 166 L 588 188" fill="none" stroke={C.forest} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Box 2: OBR Independent Audit */}
          <rect x="630" y="88" width="490" height="156" rx="22" fill={C.forest} stroke={C.ink} strokeWidth="4.5" />
          <text x="875" y="144" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight}>
            INDEPENDENT WATCHDOG
          </text>
          <text x="875" y="198" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="44" fontWeight="900" fill="#FFFDF9">
            OBR 5-Year Audit ✓
          </text>

          {/* Arrow 2 */}
          <line x1="1136" y1="166" x2="1238" y2="166" stroke={C.forest} strokeWidth="8" strokeLinecap="round" />
          <path d="M 1220 144 L 1246 166 L 1220 188" fill="none" stroke={C.forest} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Box 3: Calm Bond Markets */}
          <rect x="1260" y="88" width="390" height="156" rx="22" fill="#E7F0EC" stroke={C.forest} strokeWidth="4.5" />
          <text x="1455" y="152" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.forest}>
            BOND INVESTORS
          </text>
          <text x="1455" y="202" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill={C.forest}>
            Steady Rates
          </text>
        </g>

        {/* Horizontal Divider */}
        <line x1="110" y1="296" x2="1650" y2="296" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="12 10" />

        {/* ============================================================ */}
        {/* BOTTOM ROW: SEPT 2022 BROKEN PIPELINE                        */}
        {/* ============================================================ */}
        <text x="110" y="352" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
          SEPTEMBER 2022 · THE &ldquo;FISCAL EVENT&rdquo; SHORTCUT
        </text>

        {/* Box 1: Treasury Chief Sacked */}
        <g opacity={Math.max(0.22, sackIn)} transform={`translate(0, ${interpolate(sackIn, [0, 1], [16, 0]).toFixed(1)})`}>
          <rect x="110" y="384" width="380" height="226" rx="22" fill="#FFFDF9" stroke={C.oxblood} strokeWidth="5" />
          <text x="300" y="438" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.oxblood}>
            8 SEPTEMBER 2022
          </text>
          <text x="300" y="492" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.ink}>
            Sir Tom Scholar
          </text>
          <rect x="134" y="520" width="332" height="54" rx="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
          <text x="300" y="554" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            TREASURY CHIEF SACKED
          </text>
        </g>

        {/* Broken Red Arrow */}
        <g opacity={bypassIn}>
          <line x1="504" y1="497" x2="606" y2="497" stroke={C.oxblood} strokeWidth="8" strokeDasharray="12 10" />
        </g>

        {/* Box 2: OBR LOCKED OUT (PADLOCK ICON) */}
        <g opacity={Math.max(0.2, bypassIn)} transform={`scale(${interpolate(bypassIn, [0, 1], [0.92, 1]).toFixed(3)})`} style={{ transformOrigin: "875px 497px" }}>
          <rect x="630" y="384" width="490" height="226" rx="22" fill={C.ink} stroke={C.oxblood} strokeWidth="5.5" />
          {/* Illustrated Padlock */}
          <path d="M 852 444 L 852 426 A 23 23 0 0 1 898 426 L 898 444" fill="none" stroke={C.brassLight} strokeWidth="7" strokeLinecap="round" />
          <rect x="838" y="442" width="74" height="54" rx="10" fill={C.oxblood} stroke="#FFFDF9" strokeWidth="3.5" />
          <circle cx="875" cy="466" r="7" fill="#FFFDF9" />
          <text x="875" y="544" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="900" fill="#FFFDF9">
            OBR LOCKED OUT
          </text>
          <text x="875" y="582" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FCA5A5">
            NO FORECAST · &ldquo;FISCAL EVENT&rdquo;
          </text>
        </g>

        {/* Jagged Panic Arrow */}
        <g opacity={tokyoIn}>
          <line x1="1136" y1="497" x2="1238" y2="497" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" />
          <path d="M 1220 475 L 1246 497 L 1220 519" fill="none" stroke={C.oxblood} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Box 3: Global Trading Desks Alarm */}
        <g opacity={Math.max(0.2, tokyoIn)} transform={`translate(0, ${interpolate(tokyoIn, [0, 1], [16, 0]).toFixed(1)})`}>
          <rect x="1260" y="384" width="390" height="226" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="5" />
          <text x="1455" y="438" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FEF3C7">
            LONDON · NEW YORK · TOKYO
          </text>
          <text x="1455" y="502" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            SELL UK DEBT!
          </text>
          <rect x="1302" y="528" width="306" height="48" rx="14" fill="rgba(20,20,20,0.35)" />
          <text x="1455" y="560" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FFFDF9">
            &ldquo;SUMS DON&apos;T ADD UP&rdquo;
          </text>
        </g>

        <Mb22BottomTakeaway
          text="Refusing to show the independent watchdog's arithmetic told global traders even Westminster doubted the math."
          tone={C.oxblood}
          progress={tokyoIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 4: Mb22Act4Bonds — GBP/USD Cliff ($1.0327) + 30Y Gilt Yield Spike (>5%)
// ============================================================================
export const Mb22Act4Bonds: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRule = trig(wordTimings, "gilts", fps, 12.0, 0.25);
  const fPound = trig(wordTimings, "three", fps, 27.0, 0.25);
  const fLow = trig(wordTimings, "record", fps, 33.0, 0.25);
  const fYield = trig(wordTimings, "five", fps, 40.0, 0.25);

  const ruleIn = clamp01(pop(frame, Math.max(0, fRule - 8), fps, 140));
  const poundIn = clamp01(pop(frame, fPound, fps, 90));
  const lowIn = clamp01(pop(frame, fLow, fps, 145));
  const yieldIn = clamp01(pop(frame, fYield, fps, 85));

  // LEFT CHART: GBP/USD (x=130..810, y: $1.00..$1.16 -> 2700px/unit -> baseY=590 for $1.00)
  const yFx = (v: number) => 590 - (v - 1.0) * 2650;
  const fxPts: Array<[number, number]> = [
    [140, 1.135],
    [250, 1.131],
    [360, 1.126],
    [470, 1.085],
    [590, 1.062],
    [710, 1.0327],
    [790, 1.068],
  ];
  const fxPath = fxPts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yFx(v).toFixed(1)}`).join(" ");
  const fxClipW = interpolate(poundIn, [0, 1], [120, 690]);

  // RIGHT CHART: 30-Year UK Gilt Yield (x=960..1640, y: 2.5%..5.5% -> 140px/% -> baseY=590 for 2.5%)
  const yGilt = (v: number) => 590 - (v - 2.5) * 140;
  const giltPts: Array<[number, number]> = [
    [970, 3.48],
    [1080, 3.55],
    [1190, 3.77],
    [1310, 4.08],
    [1430, 4.55],
    [1560, 5.08],
  ];
  const giltPath = giltPts.map(([x, v], i) => `${i === 0 ? "M" : "L"} ${x} ${yGilt(v).toFixed(1)}`).join(" ");
  const giltClipW = interpolate(yieldIn, [0, 1], [100, 690]);

  // Seesaw tilt angle when rule appears
  const tilt = interpolate(ruleIn, [0, 1], [0, -14]);

  return (
    <WideMarginalStage
      chapter="04 · THE BOND REVOLT"
      headline="The Pound Crashed to $1.03 as Gilt Yields Went Vertical"
      yearPill="23–28 SEPT 2022"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <defs>
          <clipPath id="mb22FxClip">
            <rect x="130" y="130" width={fxClipW} height="480" />
          </clipPath>
          <clipPath id="mb22GiltClip">
            <rect x="955" y="130" width={giltClipW} height="480" />
          </clipPath>
        </defs>

        {/* TOP CENTER MINI RULE STRIP: BOND PRICE DOWN <-> YIELD UP SEESAW */}
        <g opacity={Math.max(0.28, ruleIn)}>
          <rect x="460" y="16" width="840" height="76" rx="20" fill="#FFFDF9" stroke={C.brass} strokeWidth="4" />
          <text x="646" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.forest}>
            BOND PRICE ↓
          </text>
          {/* Mini seesaw */}
          <g transform={`translate(880, 54) rotate(${tilt.toFixed(1)})`}>
            <line x1="-68" y1="0" x2="68" y2="0" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
            <circle cx="-64" cy="-10" r="9" fill={C.forest} />
            <circle cx="64" cy="-10" r="9" fill={C.oxblood} />
          </g>
          <polygon points="880,58 866,78 894,78" fill={C.brass} />
          <text x="1114" y="64" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={C.oxblood}>
            YIELD (RATE) ↑
          </text>
        </g>

        {/* ============================================================ */}
        {/* LEFT PANEL: GBP / USD CRASH TO $1.0327 ALL-TIME LOW          */}
        {/* ============================================================ */}
        <text x="140" y="142" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          BRITISH POUND vs US DOLLAR (GBP/USD)
        </text>
        {[1.0, 1.05, 1.1, 1.15].map((v) => {
          const y = yFx(v);
          return (
            <g key={v}>
              <line x1="140" y1={y} x2="812" y2={y} stroke={v === 1.0 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 1.0 ? 4.5 : 2} strokeDasharray={v === 1.0 ? undefined : "10 8"} />
              <text x="124" y={y + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
                ${v.toFixed(2)}
              </text>
            </g>
          );
        })}

        <g clipPath="url(#mb22FxClip)">
          <path d={fxPath} fill="none" stroke={C.oxblood} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g opacity={lowIn}>
          <circle cx="710" cy={yFx(1.0327)} r="12" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <line x1="710" y1="306" x2="710" y2={yFx(1.0327) - 16} stroke={C.oxblood} strokeWidth="4" strokeDasharray="8 6" />
          <rect x="520" y="210" width="268" height="94" rx="18" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <text x="654" y="261" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
            $1.0327
          </text>
          <text x="654" y="290" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FEF3C7">
            ALL-TIME RECORD LOW
          </text>
        </g>

        <text x="160" y="630" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>THU 22</text>
        <text x="470" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brass}>FRI 23</text>
        <text x="720" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>MON 26 AM</text>

        {/* Center Vertical Divider */}
        <line x1="880" y1="126" x2="880" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT PANEL: 30-YEAR UK GILT YIELD VERTICAL SPIKE            */}
        {/* ============================================================ */}
        <text x="970" y="142" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          30-YEAR UK GILT YIELD (%) · 4-DAY SPIKE
        </text>
        {[2.5, 3.5, 4.5, 5.5].map((v) => {
          const y = yGilt(v);
          return (
            <g key={v}>
              <line x1="970" y1={y} x2="1640" y2={y} stroke={v === 2.5 ? C.ink : "rgba(20,20,20,0.14)"} strokeWidth={v === 2.5 ? 4.5 : 2} strokeDasharray={v === 2.5 ? undefined : "10 8"} />
              <text x="954" y={y + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>
                {v.toFixed(1)}%
              </text>
            </g>
          );
        })}

        <g clipPath="url(#mb22GiltClip)">
          <path d={giltPath} fill="none" stroke={C.ink} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g opacity={yieldIn}>
          <circle cx="970" cy={yGilt(3.48)} r="10" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
          <text x="1000" y={yGilt(3.48) - 14} fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill={C.forest}>
            3.5%
          </text>
          <circle cx="1560" cy={yGilt(5.08)} r="13" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
          <line x1="1366" y1={yGilt(5.08)} x2="1544" y2={yGilt(5.08)} stroke={C.oxblood} strokeWidth="4" strokeDasharray="8 6" />
          <rect x="1104" y={yGilt(5.08) - 46} width="260" height="94" rx="18" fill={C.ink} stroke={C.oxblood} strokeWidth="4.5" />
          <text x="1234" y={yGilt(5.08) + 4} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="50" fontWeight="900" fill={C.brassLight}>
            5.08%
          </text>
          <text x="1234" y={yGilt(5.08) + 34} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FFFDF9">
            +1.5% IN 4 DAYS!
          </text>
        </g>

        <text x="990" y="630" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.muted}>21 SEPT</text>
        <text x="1310" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brass}>23 SEPT</text>
        <text x="1570" y="630" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.oxblood}>28 SEPT AM</text>

        <Mb22BottomTakeaway
          text="A 150-basis-point bond move that normally takes years hit Westminster in four trading days."
          tone={C.oxblood}
          progress={yieldIn}
        />
      </svg>
    </WideMarginalStage>
  );
};

// ============================================================================
// ACT 5: Mb22Act5Pensions — Collateral Cushion Drain + 4-Node LDI Doom Loop
// ============================================================================
export const Mb22Act5Pensions: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLdi = trig(wordTimings, "LDI", fps, 17.4, 0.25);
  const fSpike = trig(wordTimings, "thirty-year", fps, 30.8, 0.25);
  const fThird = trig(wordTimings, "third", fps, 37.5, 0.25);
  const fMargin = trig(wordTimings, "margin", fps, 41.4, 0.25);
  const fDump = trig(wordTimings, "dumped", fps, 47.8, 0.25);
  const fDoom = trig(wordTimings, "doom", fps, 61.2, 0.25);

  const ldiIn = clamp01(pop(frame, Math.max(0, fLdi - 8), fps, 140));
  const spikeIn = clamp01(pop(frame, fSpike, fps, 140));
  const thirdIn = clamp01(pop(frame, fThird, fps, 130));
  const marginIn = clamp01(pop(frame, fMargin, fps, 145));
  const dumpIn = clamp01(pop(frame, fDump, fps, 145));
  const doomIn = clamp01(pop(frame, fDoom, fps, 145));

  // Collateral gauge height: starts at 350px (100%), drops by 1/3 (~126px) + more on margin calls
  const gaugeH = interpolate(thirdIn, [0, 1], [350, 224]) - interpolate(marginIn, [0, 1], [0, 86]);
  const gaugeColor = marginIn > 0.35 ? C.oxblood : thirdIn > 0.35 ? C.brass : C.forest;

  // Center of 4-node Doom Loop on Right: cx=1230, cy=340
  const nodes = [
    { num: "01", title: "YIELDS > 5%", sub: "BONDS REPRICE", x: 1230, y: 126, p: Math.max(ldiIn * 0.35, spikeIn), color: C.brass },
    { num: "02", title: "GILTS −33%", sub: "COLLATERAL DROPS", x: 1528, y: 340, p: thirdIn, color: C.oxblood },
    { num: "03", title: "24HR CALL", sub: "BANKS DEMAND CASH", x: 1230, y: 554, p: marginIn, color: C.oxblood },
    { num: "04", title: "FIRE-SALE", sub: "FUNDS DUMP GILTS", x: 932, y: 340, p: dumpIn, color: C.ink },
  ];

  return (
    <WideMarginalStage
      chapter="05 · THE PENSION DOOM LOOP"
      headline="How Cutting Taxes Nearly Bankrupted UK Pension Funds"
      yearPill="£1.5 TRILLION LDI"
    >
      <svg width="1760" height="780" viewBox="0 0 1760 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        {/* ============================================================ */}
        {/* LEFT: COLLATERAL CUSHION DRAINING METER                      */}
        {/* ============================================================ */}
        <text x="310" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.muted} letterSpacing="0.08em">
          LDI PENSION COLLATERAL BUFFER
        </text>

        {/* Glass Tube Container */}
        <rect x="176" y="96" width="268" height="440" rx="28" fill="#FFFDF9" stroke={C.ink} strokeWidth="5.5" />
        {/* Danger Margin-Call Threshold Line */}
        <line x1="142" y1="366" x2="478" y2="366" stroke={C.oxblood} strokeWidth="4" strokeDasharray="10 8" />
        <text x="492" y="360" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
          MARGIN
        </text>
        <text x="492" y="384" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.oxblood}>
          CALL LINE
        </text>

        {/* Animated Liquid Fill inside Collateral Tank */}
        <rect
          x="190"
          y={522 - gaugeH}
          width="240"
          height={gaugeH}
          rx="18"
          fill={gaugeColor}
          stroke={C.ink}
          strokeWidth="3.5"
        />
        <text x="310" y={522 - gaugeH / 2 + 12} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill="#FFFDF9">
          {marginIn > 0.4 ? "CRITICAL" : thirdIn > 0.4 ? "−33%" : "GILTS"}
        </text>

        {/* Bottom Caption under tank */}
        <rect x="102" y="564" width="416" height="76" rx="18" fill={C.ink} />
        <text x="310" y="600" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={C.brassLight}>
          BORROWED AGAINST GILTS
        </text>
        <text x="310" y="626" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="800" fill="#FFFDF9">
          SAFE UNTIL RATES SPIKED FAST
        </text>

        {/* Vertical Divider */}
        <line x1="696" y1="54" x2="696" y2="646" stroke="rgba(20,20,20,0.16)" strokeWidth="3.5" strokeDasharray="10 8" />

        {/* ============================================================ */}
        {/* RIGHT: 4-NODE CIRCULAR MARGIN-CALL DOOM LOOP                 */}
        {/* ============================================================ */}
        <text x="1230" y="54" textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={C.oxblood} letterSpacing="0.08em">
          THE SELF-FEEDING 72-HOUR DOOM LOOP
        </text>

        {/* Curved Clockwise Cycle Ring */}
        <circle
          cx="1230"
          cy="340"
          r="214"
          fill="none"
          stroke={doomIn > 0.2 ? C.oxblood : "rgba(20,20,20,0.2)"}
          strokeWidth="10"
          strokeDasharray="18 14"
        />

        {/* Center Seal: £1.5T Pensions */}
        <circle cx="1230" cy="340" r="106" fill={doomIn > 0.2 ? C.oxblood : C.ink} stroke={C.ink} strokeWidth="5" />
        <text x="1230" y="332" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="48" fontWeight="900" fill="#FFFDF9">
          £1.5T
        </text>
        <text x="1230" y="366" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FEF3C7">
          UK PENSIONS
        </text>
        <text x="1230" y="392" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FECACA">
          AT RISK
        </text>

        {/* 4 Clean Cycle Nodes */}
        {nodes.map((n) => (
          <g
            key={n.num}
            opacity={Math.max(0.2, n.p)}
            transform={`translate(${n.x}, ${n.y}) scale(${interpolate(n.p, [0, 1], [0.88, 1]).toFixed(3)}) translate(${-n.x}, ${-n.y})`}
          >
            <rect
              x={n.x - 158}
              y={n.y - 54}
              width="316"
              height="108"
              rx="20"
              fill="#FFFDF9"
              stroke={n.color}
              strokeWidth="5"
            />
            <rect x={n.x - 140} y={n.y - 40} width="48" height="32" rx="10" fill={n.color} />
            <text x={n.x - 116} y={n.y - 17} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FFFDF9">
              {n.num}
            </text>
            <text x={n.x - 78} y={n.y - 12} textAnchor="start" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="900" fill={n.color}>
              {n.title}
            </text>
            <text x={n.x} y={n.y + 32} textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill={C.muted}>
              {n.sub}
            </text>
          </g>
        ))}

        <Mb22BottomTakeaway
          text="Forced gilt sales crashed bond prices even harder — triggering a death spiral in Britain's safest funds."
          tone={C.oxblood}
          progress={doomIn}
        />
      </svg>
    </WideMarginalStage>
  );
};
