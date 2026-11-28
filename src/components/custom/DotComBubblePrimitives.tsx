import React from "react";
import { interpolate } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  clamp01,
} from "./FinancialCrisis2008Primitives";

export {
  BankEdifice,
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  MarginalStage,
  PlainEnglishDecoder,
  WhyItMatteredBar,
  clamp01,
  trig,
} from "./FinancialCrisis2008Primitives";
export type { GfcSceneProps as DcbSceneProps } from "./FinancialCrisis2008Primitives";

/**
 * Recurring Episode Anchor: 1999 San Francisco loft startup CLICKCRATE.COM + Founder Maya.
 * Features a retro CRT monitor storefront, shipping crates, and expressive Maya mascot.
 */
export const ClickCrateStartup: React.FC<{
  primaryPill: string;
  secondaryPill?: string;
  secondaryTone?: "muted" | "forest" | "brass" | "danger";
  mood?: "happy" | "hyped" | "worried" | "broke";
  scale?: number;
  roofBadge?: string;
  roofBadgeTone?: "forest" | "brass" | "danger";
  roofBadgeProgress?: number;
  bankrupt?: boolean;
}> = ({
  primaryPill,
  secondaryPill,
  secondaryTone = "muted",
  mood = "happy",
  scale = 1,
  roofBadge,
  roofBadgeTone = "brass",
  roofBadgeProgress = 0,
  bankrupt = false,
}) => {
  const dropY = interpolate(roofBadgeProgress, [0, 1], [-82, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const secondaryBg =
    secondaryTone === "danger"
      ? C.oxblood
      : secondaryTone === "brass"
      ? C.brass
      : secondaryTone === "forest"
      ? C.forestSoft
      : C.paperWarm;
  const secondaryColor =
    secondaryTone === "danger" || secondaryTone === "brass"
      ? "#FFFDF9"
      : secondaryTone === "forest"
      ? C.forest
      : C.muted;

  const headerColor = bankrupt ? C.oxblood : C.forest;

  const svgW = Math.round(356 * scale);
  const svgH = Math.round(264 * scale);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      {roofBadge && roofBadgeProgress > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: Math.round(-44 * scale),
            zIndex: 10,
            opacity: Math.min(1, roofBadgeProgress * 1.8),
            transform: `translateY(${dropY.toFixed(1)}px)`,
            backgroundColor:
              roofBadgeTone === "danger"
                ? C.oxblood
                : roofBadgeTone === "brass"
                ? C.brass
                : C.forest,
            color: "#FFFDF9",
            border: `3px solid ${C.ink}`,
            borderRadius: 12,
            padding: `${Math.round(9 * scale)}px ${Math.round(22 * scale)}px`,
            boxShadow: "6px 6px 0 rgba(20,20,20,0.18)",
            fontFamily: FONT_MONO,
            fontSize: Math.round(20 * Math.min(1.25, scale)),
            fontWeight: 900,
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          {roofBadge}
        </div>
      )}

      <svg width={svgW} height={svgH} viewBox="0 0 356 264" style={{ overflow: "visible" }}>
        {/* Ground shadow */}
        <ellipse cx="170" cy="248" rx="154" ry="11" fill="rgba(20,20,20,0.09)" />

        {/* Retro 1999 Startup Browser / Loft HQ Card */}
        <rect
          x="32"
          y="48"
          width="226"
          height="194"
          rx="10"
          fill={C.card}
          stroke={bankrupt ? C.oxblood : C.ink}
          strokeWidth="3.5"
        />

        {/* Retro Browser Title Bar */}
        <rect
          x="32"
          y="48"
          width="226"
          height="36"
          rx="8"
          fill={headerColor}
          stroke={C.ink}
          strokeWidth="3.2"
        />
        <circle cx="52" cy="66" r="5" fill="#FEF3C7" stroke={C.ink} strokeWidth="1.8" />
        <circle cx="68" cy="66" r="5" fill={C.brassLight} stroke={C.ink} strokeWidth="1.8" />
        <text
          x="158"
          y="71"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="13.5"
          fontWeight="900"
          fill="#F7F3EA"
          letterSpacing="0.8"
        >
          CLICKCRATE.COM
        </text>

        {/* Retro URL Bar */}
        <rect
          x="46"
          y="94"
          width="198"
          height="24"
          rx="4"
          fill={C.paperWarm}
          stroke={C.ink}
          strokeWidth="2"
        />
        <text
          x="56"
          y="110"
          fontFamily={FONT_MONO}
          fontSize="11"
          fontWeight="800"
          fill={C.muted}
        >
          http://www.clickcrate.com
        </text>

        {/* Inside Browser: Shipping Crates + Retro Chart */}
        <rect
          x="50"
          y="130"
          width="90"
          height="68"
          rx="6"
          fill={bankrupt ? "#FEE2E2" : "#FEF3C7"}
          stroke={C.ink}
          strokeWidth="2.4"
        />
        {/* Shipping Box Icon */}
        <rect x="68" y="148" width="54" height="36" rx="4" fill={C.brass} stroke={C.ink} strokeWidth="2.4" />
        <line x1="68" y1="160" x2="122" y2="160" stroke={C.ink} strokeWidth="2.2" />
        <line x1="95" y1="148" x2="95" y2="184" stroke={C.ink} strokeWidth="2.2" />

        {/* Right mini metric screen */}
        <rect
          x="150"
          y="130"
          width="90"
          height="68"
          rx="6"
          fill={bankrupt ? "#FEE2E2" : C.forestSoft}
          stroke={C.ink}
          strokeWidth="2.4"
        />
        {bankrupt ? (
          <>
            <line x1="164" y1="144" x2="226" y2="184" stroke={C.oxblood} strokeWidth="4" strokeLinecap="round" />
            <line x1="226" y1="144" x2="164" y2="184" stroke={C.oxblood} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : (
          <polyline
            points="162,184 180,174 196,162 212,146 228,140"
            fill="none"
            stroke={C.forest}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Bottom status bar inside storefront */}
        <rect
          x="50"
          y="208"
          width="190"
          height="22"
          rx="4"
          fill={bankrupt ? C.oxblood : C.paperWarm}
          stroke={C.ink}
          strokeWidth="2"
        />
        <text
          x="145"
          y="223"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="11.5"
          fontWeight="900"
          fill={bankrupt ? "#FFFDF9" : C.ink}
        >
          {bankrupt ? "404 · OUT OF CASH" : "PET SNACKS · 1999 LOFT"}
        </text>

        {/* Founder Maya Mascot beside storefront */}
        <g transform="translate(306, 166)">
          {/* Hair bob */}
          <path
            d="M -21 -6 C -23 -32, 23 -32, 21 -6 L 22 10 L -22 10 Z"
            fill={C.ink}
          />
          {/* Head */}
          <circle cx="0" cy="-2" r="18" fill="#F2C9A0" stroke={C.ink} strokeWidth="2.8" />
          {/* Round 90s Startup Glasses */}
          <circle cx="-6.5" cy="-4" r="5.5" fill="none" stroke={C.ink} strokeWidth="2.2" />
          <circle cx="6.5" cy="-4" r="5.5" fill="none" stroke={C.ink} strokeWidth="2.2" />
          <line x1="-1" y1="-4" x2="1" y2="-4" stroke={C.ink} strokeWidth="2" />
          <circle cx="-6.5" cy="-4" r="1.8" fill={C.ink} />
          <circle cx="6.5" cy="-4" r="1.8" fill={C.ink} />

          {/* Mood expression */}
          {(mood === "happy" || mood === "hyped") && (
            <path
              d={mood === "hyped" ? "M -7 4 Q 0 12 7 4" : "M -6 5 Q 0 10 6 5"}
              fill="none"
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {mood === "worried" && (
            <>
              <path d="M -5.5 8 Q 0 4 5.5 8" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
              <path
                d="M 21 -12 C 21 -12, 26 -4, 21 -1 C 16 -4, 21 -12, 21 -12 Z"
                fill="#60A5FA"
                stroke={C.ink}
                strokeWidth="1.6"
              />
            </>
          )}
          {mood === "broke" && (
            <>
              <ellipse cx="0" cy="7.5" rx="4.2" ry="5.2" fill={C.ink} />
              <path
                d="M 21 -12 C 21 -12, 26 -4, 21 -1 C 16 -4, 21 -12, 21 -12 Z"
                fill="#60A5FA"
                stroke={C.ink}
                strokeWidth="1.6"
              />
            </>
          )}

          {/* Startup Turtleneck Body */}
          <rect
            x="-18"
            y="17"
            width="36"
            height="52"
            rx="10"
            fill={mood === "broke" ? C.slate : C.forest}
            stroke={C.ink}
            strokeWidth="2.8"
          />
          {/* Laptop or Red Burn Sheet */}
          {mood === "broke" || mood === "worried" ? (
            <rect x="-30" y="32" width="14" height="18" rx="2" fill="#FEE2E2" stroke={C.oxblood} strokeWidth="2" />
          ) : (
            <rect x="-31" y="34" width="16" height="12" rx="2" fill={C.brassLight} stroke={C.ink} strokeWidth="2" />
          )}
          {/* Shoes */}
          <rect x="-13" y="69" width="11" height="9" rx="3" fill={C.ink} />
          <rect x="2" y="69" width="11" height="9" rx="3" fill={C.ink} />
          <text
            x="0"
            y="92"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="12"
            fontWeight="900"
            fill={C.muted}
          >
            MAYA
          </text>
        </g>
      </svg>

      {/* Value & Status Pills */}
      <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
        <div
          style={{
            padding: `${Math.round(9 * Math.min(1.22, scale))}px ${Math.round(18 * Math.min(1.22, scale))}px`,
            borderRadius: 11,
            backgroundColor: bankrupt ? C.oxblood : C.forest,
            color: "#F7F3EA",
            fontFamily: FONT_MONO,
            fontSize: Math.round(18 * Math.min(1.22, scale)),
            fontWeight: 900,
            border: `2.5px solid ${C.ink}`,
            whiteSpace: "nowrap",
          }}
        >
          {primaryPill}
        </div>
        {secondaryPill && (
          <div
            style={{
              padding: `${Math.round(9 * Math.min(1.22, scale))}px ${Math.round(18 * Math.min(1.22, scale))}px`,
              borderRadius: 11,
              backgroundColor: secondaryBg,
              color: secondaryColor,
              fontFamily: FONT_MONO,
              fontSize: Math.round(18 * Math.min(1.22, scale)),
              fontWeight: 900,
              border: `2.5px solid ${C.ink}`,
              whiteSpace: "nowrap",
            }}
          >
            {secondaryPill}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Editorial SVG Nasdaq / Bubble Boom-and-Bust Line Chart (1995 -> Mar 2000 Peak 5,048 -> Oct 2002 Crash 1,114)
 */
export const NasdaqArcChart: React.FC<{
  riseProgress: number; // 0..1 draws 1995 -> Mar 2000 peak
  crashProgress: number; // 0..1 draws Mar 2000 -> Oct 2002 -78% trough
  width?: number;
  height?: number;
  showBreakEvenNote?: boolean;
}> = ({
  riseProgress,
  crashProgress,
  width = 880,
  showBreakEvenNote = false,
}) => {
  const VB_W = 680;
  const VB_H = 232;
  const svgHeight = Math.round((width * VB_H) / VB_W);

  // Normalized data points inside 680x232 viewBox (year label, Nasdaq level)
  const risePts = [
    { x: 56, y: 190, label: "1995", val: "1,000" },
    { x: 145, y: 180, label: "1996", val: "1,291" },
    { x: 234, y: 166, label: "1997", val: "1,570" },
    { x: 323, y: 144, label: "1998", val: "2,193" },
    { x: 412, y: 76, label: "1999", val: "4,069" },
    { x: 468, y: 34, label: "MAR 2000", val: "5,048" },
  ];
  const crashPts = [
    { x: 468, y: 34 },
    { x: 522, y: 120 },
    { x: 574, y: 156 },
    { x: 624, y: 184, label: "OCT 2002", val: "1,114" },
  ];

  const risePath = risePts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const crashPath = crashPts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const rp = clamp01(riseProgress);
  const cp = clamp01(crashProgress);

  return (
    <div
      style={{
        width: width + 60,
        backgroundColor: C.card,
        border: `3px solid ${cp > 0.3 ? C.oxblood : C.ink}`,
        borderRadius: 22,
        padding: "26px 30px 22px",
        boxShadow: "9px 9px 0 rgba(20,20,20,0.11)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
          NASDAQ COMPOSITE INDEX (1995–2002)
        </span>
        <span
          style={{
            padding: "6px 15px",
            borderRadius: 9,
            backgroundColor: cp > 0.3 ? C.oxblood : C.forest,
            color: "#FFFDF9",
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
          }}
        >
          {cp > 0.3 ? "−78% CRASH · −$5T" : "+400% BOOM"}
        </span>
      </div>

      <svg width={width} height={svgHeight} viewBox={`0 0 ${VB_W} ${VB_H}`}>
        {/* Horizontal Grid */}
        {[
          { y: 190, label: "1,000" },
          { y: 112, label: "3,000" },
          { y: 34, label: "5,000" },
        ].map((g) => (
          <g key={g.label}>
            <line x1="48" y1={g.y} x2="662" y2={g.y} stroke="rgba(20,20,20,0.10)" strokeWidth="1.5" />
            <text x="42" y={g.y + 4} textAnchor="end" fontFamily={FONT_MONO} fontSize="11.5" fontWeight="800" fill={C.muted}>
              {g.label}
            </text>
          </g>
        ))}

        {/* Rise Curve */}
        <path
          d={risePath}
          fill="none"
          stroke={C.forest}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="620"
          strokeDashoffset={(1 - rp) * 620}
        />

        {/* Crash Curve */}
        {cp > 0.01 && (
          <path
            d={crashPath}
            fill="none"
            stroke={C.oxblood}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="340"
            strokeDashoffset={(1 - cp) * 340}
          />
        )}

        {/* Peak Dot + Label */}
        {rp > 0.85 && (
          <g>
            <circle cx="468" cy="34" r="7.5" fill={C.brass} stroke={C.ink} strokeWidth="2.5" />
            <rect x="376" y="4" width="174" height="23" rx="6" fill={C.brass} stroke={C.ink} strokeWidth="1.8" />
            <text x="463" y="20" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
              PEAK: 5,048 (MAR 00)
            </text>
          </g>
        )}

        {/* Trough Dot + Label */}
        {cp > 0.85 && (
          <g>
            <circle cx="624" cy="184" r="7.5" fill={C.oxblood} stroke={C.ink} strokeWidth="2.5" />
            <rect x="496" y="197" width="166" height="23" rx="6" fill={C.oxblood} stroke={C.ink} strokeWidth="1.8" />
            <text x="579" y="213" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12.5" fontWeight="900" fill="#FFFDF9">
              1,114 (OCT 2002)
            </text>
          </g>
        )}

        {/* Bottom Year Labels */}
        {risePts.slice(0, 5).map((pt) => (
          <text
            key={pt.label}
            x={pt.x}
            y="220"
            textAnchor="middle"
            fontFamily={FONT_MONO}
            fontSize="12.5"
            fontWeight="800"
            fill={C.muted}
          >
            {pt.label}
          </text>
        ))}
      </svg>

      {showBreakEvenNote && (
        <div
          style={{
            marginTop: 12,
            padding: "11px 18px",
            borderRadius: 12,
            backgroundColor: C.oxbloodSoft,
            border: `2.5px solid ${C.oxblood}`,
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            color: C.oxblood,
            textAlign: "center",
          }}
        >
          TOOK 15 FULL YEARS (UNTIL APRIL 2015) JUST TO BREAK EVEN
        </div>
      )}
    </div>
  );
};
