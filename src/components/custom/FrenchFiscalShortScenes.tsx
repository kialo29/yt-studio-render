import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  MarginalSceneProps,
  clamp01,
  trig,
} from "./MarginalWidePrimitives";

function pop(frame: number, start: number, fps: number, stiffness = 165): number {
  return frame >= start
    ? clamp01(spring({ frame: frame - start, fps, config: { damping: 14, stiffness } }))
    : 0;
}

function easeOut(frame: number, start: number, durationFrames: number): number {
  if (frame <= start) return 0;
  return interpolate(frame, [start, start + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
}

/**
 * Native 1080x1920 (9:16) vertical MARGINAL. stage tailored for TikTok & YouTube Shorts.
 * Respects top platform HUD (92px), right action rail (86px), and bottom CaptionBar (320px).
 */
const ShortStage: React.FC<{
  badge: string;
  badgeTone?: "forest" | "brass" | "danger" | "ink";
  headline: string;
  subline?: string;
  children: React.ReactNode;
}> = ({ badge, badgeTone = "forest", headline, subline, children }) => {
  const badgeBg =
    badgeTone === "danger"
      ? C.oxblood
      : badgeTone === "brass"
      ? C.brass
      : badgeTone === "ink"
      ? C.ink
      : C.forest;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.paper,
        fontFamily: FONT_BODY,
        overflow: "hidden",
      }}
    >
      {/* Subtle archival graph paper */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(20,20,20,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />

      {/* Top chrome bar — clears TikTok/Shorts status & tabs */}
      <div
        style={{
          position: "absolute",
          top: 92,
          left: 52,
          right: 84,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: badgeBg,
            color: "#FFFDF9",
            border: `2.5px solid ${C.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: "0.08em",
            boxShadow: "4px 4px 0 rgba(20,20,20,0.14)",
          }}
        >
          {badge}
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: "0.14em",
            color: C.ink,
          }}
        >
          MARGINAL.
        </div>
      </div>

      {/* Punchy vertical headline */}
      <div
        style={{
          position: "absolute",
          top: 176,
          left: 52,
          right: 84,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.07,
            letterSpacing: "-0.025em",
            color: C.ink,
          }}
        >
          {headline}
        </h1>
        {subline && (
          <div
            style={{
              fontSize: 25,
              fontWeight: 600,
              color: C.muted,
              lineHeight: 1.32,
            }}
          >
            {subline}
          </div>
        )}
      </div>

      {/* Main vertical content area — safely above CaptionBar (bottom: 140px + ~150px height) */}
      <div
        style={{
          position: "absolute",
          top: 366,
          left: 52,
          right: 84,
          bottom: 315,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

const CARD_BASE: React.CSSProperties = {
  backgroundColor: C.card,
  borderRadius: 24,
  boxShadow: "8px 8px 0 rgba(20,20,20,0.12)",
};

// ============================================================================
// SHORT 1: FrShort1Hook ("short-1-hook")
// Quick 3-second hook + explicit promise (3 math traps in under a minute)
// ============================================================================
export const FrShort1Hook: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHighest = trig(wordTimings, "highest-taxed", fps, 1.4, 0.2);
  const fMoreGreece = trig(wordTimings, "more", fps, 3.8, 0.2);
  const fGreece = trig(wordTimings, "Greece", fps, 4.7, 0.22);
  const fMinute = trig(wordTimings, "under a minute", fps, 5.9, 0.22);
  const fThreeTraps = trig(wordTimings, "three math traps", fps, 7.2, 0.22);
  const fDebt = trig(wordTimings, "three point six", fps, 8.8, 0.22);

  const highestIn = pop(frame, fHighest, fps);
  const greeceIn = pop(frame, fMoreGreece, fps);
  const greecePulse = pop(frame, fGreece, fps);
  const promiseIn = pop(frame, fMinute, fps);
  const trapsIn = pop(frame, fThreeTraps, fps);
  const debtIn = pop(frame, fDebt, fps);

  return (
    <ShortStage
      badge={frame >= fMinute ? "3 MATH TRAPS · <60s" : "THE €3.6T PARADOX"}
      badgeTone={frame >= fMoreGreece ? "danger" : "forest"}
      headline="Why Does France Pay More to Borrow Than Greece?"
      subline="One of the highest-taxed nations on Earth — now priced riskier by bond markets."
    >
      {/* Top Paradox Comparison Card */}
      <div
        style={{
          ...CARD_BASE,
          border: `3.5px solid ${frame >= fMoreGreece ? C.oxblood : C.ink}`,
          padding: "28px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
            10-YEAR BORROWING COST · OCT 2026
          </span>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 10,
              backgroundColor: frame >= fHighest ? C.brass : C.paperWarm,
              color: frame >= fHighest ? "#FFFDF9" : C.muted,
              border: `2px solid ${C.ink}`,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 900,
              transform: `scale(${interpolate(highestIn, [0, 1], [0.94, 1]).toFixed(3)})`,
            }}
          >
            44% TAX · #2 OECD
          </span>
        </div>

        {/* Greece vs France 10Y yield rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: "GREECE (10Y)", pct: 84, val: "4.4%", bg: C.slate, active: true },
            { label: "FRANCE (10Y OAT)", pct: 100, val: "5.0%", bg: C.oxblood, active: greeceIn > 0.1 },
          ].map((row) => (
            <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 21, fontWeight: 900 }}>
                <span style={{ color: row.bg === C.oxblood ? C.oxblood : C.ink }}>{row.label}</span>
                <span style={{ color: row.bg === C.oxblood ? C.oxblood : C.slate }}>{row.val}</span>
              </div>
              <div
                style={{
                  height: 36,
                  backgroundColor: C.paperWarm,
                  borderRadius: 10,
                  border: `2.5px solid ${C.ink}`,
                  overflow: "hidden",
                  padding: 3,
                }}
              >
                <div
                  style={{
                    width: `${row.active ? row.pct : 24}%`,
                    height: "100%",
                    borderRadius: 6,
                    backgroundColor: row.bg,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: "12px 18px",
            borderRadius: 12,
            backgroundColor: C.oxbloodSoft,
            border: `2px solid ${C.oxblood}`,
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 900,
            color: C.oxblood,
            textAlign: "center",
            opacity: Math.max(0.35, greecePulse),
          }}
        >
          HIGHER YIELD THAN SPAIN, PORTUGAL, ITALY & GREECE
        </div>
      </div>

      {/* Explicit Promise Roadmap — 3 Math Traps */}
      <div
        style={{
          ...CARD_BASE,
          border: `3.5px solid ${promiseIn > 0.2 ? C.forest : C.border}`,
          padding: "26px 28px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: Math.max(0.35, promiseIn),
          transform: `translateY(${interpolate(promiseIn, [0, 1], [16, 0]).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
            IN UNDER 60 SECONDS · THE 3 MATH TRAPS
          </span>
        </div>

        {[
          { num: "01", title: "The 57% Spending Ratchet", tag: "52 DEFICIT YEARS" },
          { num: "02", title: "The €340B Rollover Wall", tag: "0% → 5.0% SHOCK" },
          { num: "03", title: "The Euro Straightjacket", tag: "NO PRINTER + DEADLOCK" },
        ].map((item, idx) => {
          const itemP = clamp01(trapsIn * 1.4 - idx * 0.18);
          return (
            <div
              key={item.num}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 18px",
                borderRadius: 14,
                backgroundColor: itemP > 0.2 ? C.forestSoft : C.paperWarm,
                border: `2.5px solid ${itemP > 0.2 ? C.forest : C.border}`,
                opacity: Math.max(0.35, itemP),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    padding: "4px 11px",
                    borderRadius: 8,
                    backgroundColor: C.forest,
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 900,
                  }}
                >
                  {item.num}
                </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontSize: 27, fontWeight: 900, color: C.ink }}>
                  {item.title}
                </span>
              </div>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest }}>
                {item.tag}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom €3.6T Debt Stamp */}
      <div
        style={{
          ...CARD_BASE,
          backgroundColor: debtIn > 0.15 ? C.ink : C.paperWarm,
          color: debtIn > 0.15 ? "#FFFDF9" : C.muted,
          border: `3.5px solid ${C.ink}`,
          padding: "22px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: Math.max(0.45, debtIn),
          transform: `scale(${interpolate(debtIn, [0, 1], [0.96, 1]).toFixed(3)})`,
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.brassLight, letterSpacing: "0.08em" }}>
            TOTAL FRENCH PUBLIC DEBT
          </div>
          <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 900, marginTop: 2 }}>
            €3.6 Trillion
          </div>
        </div>
        <div
          style={{
            padding: "12px 20px",
            borderRadius: 12,
            backgroundColor: C.oxblood,
            color: "#FFFDF9",
            border: "2px solid #FFFDF9",
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 900,
          }}
        >
          119% OF GDP
        </div>
      </div>
    </ShortStage>
  );
};

// ============================================================================
// SHORT 2: FrShort2Traps ("short-2-traps")
// Phase A: Trap 1 (52 Deficit Years · 44% Tax vs 57% Spend · PAYG Pensions)
// Phase B: Trap 2 (0% → 5% Yield Spike · €340B 2027 Rollover Wall)
// ============================================================================
export const FrShort2Traps: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f1974 = trig(wordTimings, "seventy-four", fps, 3.1, 0.22);
  const f44 = trig(wordTimings, "forty-four", fps, 5.3, 0.22);
  const f57 = trig(wordTimings, "fifty-seven", fps, 8.2, 0.22);
  const fPensions = trig(wordTimings, "pay-as-you-go", fps, 10.2, 0.22);
  const fTrap2 = trig(wordTimings, "Trap two", fps, 11.9, 0.25);
  const fFive = trig(wordTimings, "five percent", fps, 16.5, 0.22);
  const f340 = trig(wordTimings, "three hundred", fps, 18.8, 0.22);

  const isPhaseB = frame >= fTrap2;
  const p1974 = pop(frame, f1974, fps);
  const p44 = pop(frame, f44, fps);
  const p57 = pop(frame, f57, fps);
  const pPensions = pop(frame, fPensions, fps);
  const pPhaseB = pop(frame, fTrap2, fps, 150);
  const pFive = easeOut(frame, fFive - 12, 36);
  const p340 = pop(frame, f340, fps);

  return (
    <ShortStage
      badge={isPhaseB ? "TRAP 02 · THE ROLLOVER WALL" : "TRAP 01 · THE SPENDING RATCHET"}
      badgeTone={isPhaseB ? "danger" : "brass"}
      headline={
        isPhaseB
          ? "Zero Rates Hid the Debt — Until 5% Hit €340B"
          : "52 Years of Red Ink: 44% Taxed vs. 57% Spent"
      }
      subline={
        isPhaseB
          ? "Cheap pandemic bonds expire right as borrowing costs quintuple."
          : "France has not balanced a single budget since 1974."
      }
    >
      {!isPhaseB ? (
        <>
          {/* 1974 Streak Banner */}
          <div
            style={{
              ...CARD_BASE,
              backgroundColor: C.ink,
              color: "#FFFDF9",
              border: `3.5px solid ${C.ink}`,
              padding: "24px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.brassLight }}>
                LAST BALANCED FRENCH BUDGET
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 900, marginTop: 4 }}>
                1974 — 52 Years Ago
              </div>
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: C.oxblood,
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 900,
                opacity: Math.max(0.5, p1974),
              }}
            >
              0 SURPLUSES
            </div>
          </div>

          {/* 10-Block €100 Economy Slicer (2 rows of 5 for clean vertical legibility) */}
          <div
            style={{
              ...CARD_BASE,
              border: `3.5px solid ${p57 > 0.2 ? C.oxblood : C.ink}`,
              padding: "28px 30px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted }}>
                EVERY €100 OF FRENCH GDP
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  backgroundColor: p57 > 0.2 ? C.oxblood : C.forest,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                {p57 > 0.2 ? "57% SPENT · #1 OECD" : "44% TAXED · #2 OECD"}
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
              {Array.from({ length: 10 }, (_, idx) => {
                let bg = C.paperWarm;
                let text = "PRIVATE";
                let color = C.muted;
                if (idx < 4) {
                  bg = p44 > 0.1 ? C.forest : C.paperWarm;
                  text = "€10 TAX";
                  color = p44 > 0.1 ? "#FFFDF9" : C.muted;
                } else if (idx === 4) {
                  bg = p57 > 0.1 ? C.brass : p44 > 0.1 ? C.forest : C.paperWarm;
                  text = p57 > 0.1 ? "€4T / €6D" : "€4 TAX";
                  color = p44 > 0.1 || p57 > 0.1 ? "#FFFDF9" : C.muted;
                } else if (idx === 5) {
                  bg = p57 > 0.1 ? C.oxblood : C.paperWarm;
                  text = p57 > 0.1 ? "€7 GAP" : "PRIVATE";
                  color = p57 > 0.1 ? "#FFFDF9" : C.muted;
                }
                return (
                  <div
                    key={idx}
                    style={{
                      height: 82,
                      borderRadius: 12,
                      backgroundColor: bg,
                      border: `2.5px solid ${C.ink}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 900,
                      color,
                    }}
                  >
                    {text}
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900 }}>
              <span style={{ color: C.forest }}>44% COLLECTED IN TAXES</span>
              <span style={{ color: C.oxblood }}>57% SPENT BY STATE</span>
            </div>
          </div>

          {/* Pay-As-You-Go Pension Engine Card */}
          <div
            style={{
              ...CARD_BASE,
              backgroundColor: pPensions > 0.2 ? C.brassSoft : C.card,
              border: `3.5px solid ${pPensions > 0.2 ? C.brass : C.border}`,
              padding: "24px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: Math.max(0.35, pPensions),
              transform: `translateY(${interpolate(pPensions, [0, 1], [14, 0]).toFixed(1)}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.brass }}>
                #1 SPENDING DRIVER · PAY-AS-YOU-GO
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                Public Pensions: 13.4% of GDP
              </div>
              <div style={{ fontSize: 22, fontWeight: 600, color: C.muted, marginTop: 4 }}>
                Today&apos;s workers wire straight to today&apos;s retirees — almost zero private pension funds.
              </div>
            </div>
          </div>
        </>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 24, opacity: Math.max(0.3, pPhaseB) }}>
          {/* Animated SVG Yield Surge Chart: 0% Decade -> 5.0% Shock */}
          <div
            style={{
              ...CARD_BASE,
              border: `3.5px solid ${C.oxblood}`,
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.oxblood }}>
                FRENCH 10-YEAR OAT YIELD
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  fontWeight: 900,
                }}
              >
                0% → 5.0% SHOCK
              </span>
            </div>

            <svg width="100%" height="260" viewBox="0 0 860 260">
              {/* Grid lines */}
              {[
                { y: 220, label: "0%" },
                { y: 125, label: "2.5%" },
                { y: 30, label: "5.0%" },
              ].map((g) => (
                <g key={g.label}>
                  <line x1="65" y1={g.y} x2="820" y2={g.y} stroke={g.label === "5.0%" ? C.oxblood : "rgba(20,20,20,0.14)"} strokeDasharray={g.label === "5.0%" ? "10 8" : undefined} strokeWidth={g.label === "5.0%" ? 2.5 : 1.5} />
                  <text x="52" y={g.y + 6} textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={g.label === "5.0%" ? C.oxblood : C.muted}>
                    {g.label}
                  </text>
                </g>
              ))}

              {/* Flat 0% decade line */}
              <path
                d="M 80 212 L 260 205 L 430 216"
                fill="none"
                stroke={C.forest}
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* 2022–2026 surge line */}
              <path
                d={`M 430 216 L ${430 + 180 * Math.min(1, pFive * 1.4)} ${216 - 98 * Math.min(1, pFive * 1.4)} L ${610 + 185 * pFive} ${118 - 88 * pFive}`}
                fill="none"
                stroke={C.oxblood}
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Peak dot */}
              {pFive > 0.5 && (
                <g>
                  <circle cx={610 + 185 * pFive} cy={118 - 88 * pFive} r="14" fill={C.oxblood} stroke={C.ink} strokeWidth="3" />
                  <rect x="420" y="36" width="235" height="46" rx="10" fill={C.oxblood} stroke={C.ink} strokeWidth="2.5" />
                  <text x="537" y="66" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill="#FFFDF9">
                    OCT 2026: 5.0%
                  </text>
                </g>
              )}

              {/* X labels */}
              <text x="80" y="250" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.muted}>2015</text>
              <text x="430" y="250" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="800" fill={C.forest}>2021 (~0%)</text>
              <text x="795" y="250" textAnchor="end" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.oxblood}>OCT 2026</text>
            </svg>
          </div>

          {/* €340B Rollover Wall Card */}
          <div
            style={{
              ...CARD_BASE,
              backgroundColor: p340 > 0.15 ? C.oxblood : C.card,
              color: p340 > 0.15 ? "#FFFDF9" : C.ink,
              border: `3.5px solid ${C.ink}`,
              padding: "30px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              transform: `scale(${interpolate(p340, [0, 1], [0.95, 1]).toFixed(3)})`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, opacity: 0.9, letterSpacing: "0.07em" }}>
              2027 DEBT ROLLOVER WALL · FRENCH TREASURY
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 900, lineHeight: 1.0 }}>
              €340 Billion
            </div>
            <div style={{ fontSize: 24, fontWeight: 600, opacity: 0.94, lineHeight: 1.35 }}>
              €220B in cheap expiring pandemic bonds + €120B fresh deficit — all refinanced at today&apos;s painful rates.
            </div>
          </div>
        </div>
      )}
    </ShortStage>
  );
};

// ============================================================================
// SHORT 3: FrShort3EuroTrap ("short-3-euro-trap")
// Trap 3: Monetary Sovereignty (US/Japan vs France) + 3-Way Deadlock & 2 PMs Toppled
// ============================================================================
export const FrShort3EuroTrap: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fAmerica = trig(wordTimings, "America", fps, 3.1, 0.22);
  const fJapan = trig(wordTimings, "Japan", fps, 4.4, 0.22);
  const fFranc = trig(wordTimings, "franc", fps, 7.2, 0.22);
  const fSnap = trig(wordTimings, "snap election", fps, 11.3, 0.22);
  const fToppled = trig(wordTimings, "toppled", fps, 14.1, 0.22);

  const usIn = pop(frame, fAmerica, fps);
  const jpIn = pop(frame, fJapan, fps);
  const frIn = pop(frame, fFranc, fps);
  const snapIn = pop(frame, fSnap, fps);
  const toppledIn = pop(frame, fToppled, fps);

  return (
    <ShortStage
      badge="TRAP 03 · THE EURO TRAP"
      badgeTone="danger"
      headline="No Printing Press — And a Deadlocked Parliament"
      subline="Why bigger debtors like Japan and the US don't face the same bond panic."
    >
      {/* Monetary Sovereignty Comparison Stack */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[
          {
            country: "UNITED STATES",
            detail: "Controls the Federal Reserve — prints own dollars ($)",
            stat: "CAN PRINT",
            tone: C.forest,
            soft: C.forestSoft,
            p: usIn,
          },
          {
            country: "JAPAN",
            detail: "Controls Bank of Japan + domestic savers — prints yen (¥)",
            stat: "CAN PRINT",
            tone: C.brass,
            soft: C.brassSoft,
            p: jpIn,
          },
          {
            country: "FRANCE (SHARED EURO)",
            detail: "Retired the franc in 1999 — ECB cannot print to fund Paris",
            stat: "NO PRINTER",
            tone: C.oxblood,
            soft: C.oxbloodSoft,
            p: frIn,
          },
        ].map((row) => (
          <div
            key={row.country}
            style={{
              ...CARD_BASE,
              border: `3.5px solid ${row.p > 0.2 ? row.tone : C.border}`,
              backgroundColor: row.p > 0.2 ? row.soft : C.card,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              opacity: Math.max(0.32, row.p),
              transform: `translateX(${interpolate(row.p, [0, 1], [18, 0]).toFixed(1)}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900, color: row.tone }}>
                {row.country}
              </div>
              <div style={{ fontSize: 22, fontWeight: 600, color: C.ink, marginTop: 4, lineHeight: 1.3 }}>
                {row.detail}
              </div>
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: row.tone,
                color: "#FFFDF9",
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {row.stat}
            </div>
          </div>
        ))}
      </div>

      {/* Parliament Deadlock + 2 PMs Toppled Card */}
      <div
        style={{
          ...CARD_BASE,
          border: `3.5px solid ${toppledIn > 0.2 ? C.oxblood : C.ink}`,
          padding: "26px 28px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: Math.max(0.35, snapIn),
          transform: `translateY(${interpolate(snapIn, [0, 1], [18, 0]).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted }}>
            JUNE 2024 SNAP ELECTION · 3-WAY SPLIT
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood }}>
            0 MAJORITIES
          </span>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {[
            { name: "LEFT BLOC", sub: "No Cuts", color: C.oxblood },
            { name: "CENTER", sub: "No Majority", color: C.brass },
            { name: "FAR-RIGHT", sub: "No Austerity", color: C.ink },
          ].map((b) => (
            <div
              key={b.name}
              style={{
                flex: 1,
                padding: "16px 14px",
                borderRadius: 14,
                backgroundColor: C.paperWarm,
                border: `2.5px solid ${b.color}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: b.color }}>
                {b.name}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted, marginTop: 4 }}>
                {b.sub}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: "18px 22px",
            borderRadius: 14,
            backgroundColor: toppledIn > 0.15 ? C.oxblood : C.paperWarm,
            color: toppledIn > 0.15 ? "#FFFDF9" : C.muted,
            border: `2.5px solid ${C.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 22,
            fontWeight: 900,
            textAlign: "center",
            transform: `scale(${interpolate(toppledIn, [0, 1], [0.95, 1]).toFixed(3)})`,
          }}
        >
          2 PRIME MINISTERS TOPPLED · BARNIER & BAYROU OUSTED
        </div>
      </div>
    </ShortStage>
  );
};

// ============================================================================
// SHORT 4: FrShort4Payoff ("short-4-payoff")
// Delivering the Promise: €91B Interest Overtakes Education + Mic-Drop Punchline
// ============================================================================
export const FrShort4Payoff: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f91 = trig(wordTimings, "ninety-one", fps, 2.7, 0.22);
  const fEducation = trig(wordTimings, "education", fps, 5.4, 0.22);
  const fThatsWhy = trig(wordTimings, "That's why", fps, 9.5, 0.22);
  const fCheapTime = trig(wordTimings, "cheap time", fps, 15.9, 0.28);

  const bar91 = easeOut(frame, f91 - 8, 30);
  const edIn = pop(frame, fEducation, fps);
  const payoffIn = pop(frame, fThatsWhy, fps);
  const timeIn = pop(frame, fCheapTime, fps);

  return (
    <ShortStage
      badge="THE ANSWER · #1 BUDGET ITEM"
      badgeTone="ink"
      headline="Interest Hits €91 Billion — Bigger Than Schools"
      subline="Debt service now overtakes national education as France's largest line item."
    >
      {/* Animated Budget Overtake Bar Race */}
      <div
        style={{
          ...CARD_BASE,
          border: `3.5px solid ${C.oxblood}`,
          padding: "30px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.muted }}>
            ANNUAL FRENCH BUDGET · 2027
          </span>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 10,
              backgroundColor: C.oxblood,
              color: "#FFFDF9",
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 900,
              opacity: Math.max(0.4, edIn),
            }}
          >
            NEW #1 LINE ITEM
          </span>
        </div>

        {/* National Education Bar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900 }}>
            <span style={{ color: C.forest }}>NATIONAL EDUCATION</span>
            <span style={{ color: C.forest }}>~€88B</span>
          </div>
          <div style={{ height: 48, backgroundColor: C.paperWarm, borderRadius: 12, border: `2.5px solid ${C.ink}`, padding: 4 }}>
            <div
              style={{
                width: "92%",
                height: "100%",
                borderRadius: 8,
                backgroundColor: C.forest,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 16,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
                color: "#FFFDF9",
              }}
            >
              FORMER #1
            </div>
          </div>
        </div>

        {/* Debt Interest Bar — Surges past Education */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 22, fontWeight: 900 }}>
            <span style={{ color: C.oxblood }}>DEBT INTEREST (2027)</span>
            <span style={{ color: C.oxblood }}>€91B</span>
          </div>
          <div style={{ height: 54, backgroundColor: C.paperWarm, borderRadius: 12, border: `2.5px solid ${C.ink}`, padding: 4 }}>
            <div
              style={{
                width: `${(35 + 65 * bar91).toFixed(1)}%`,
                height: "100%",
                borderRadius: 8,
                backgroundColor: C.oxblood,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 16,
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 900,
                color: "#FFFDF9",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ opacity: clamp01((bar91 - 0.35) * 2.5) }}>
                OVERTAKES SCHOOLS · €91B
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* High-Contrast Mic-Drop Payoff Card */}
      <div
        style={{
          ...CARD_BASE,
          backgroundColor: C.ink,
          color: "#FFFDF9",
          border: `4px solid ${C.brass}`,
          padding: "36px 34px",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: Math.max(0.35, payoffIn),
          transform: `translateY(${interpolate(payoffIn, [0, 1], [20, 0]).toFixed(1)}px)`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.brassLight, letterSpacing: "0.09em" }}>
          WHY LENDERS CHARGE PARIS MORE THAN GREECE
        </div>

        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 900, lineHeight: 1.12 }}>
          France isn&apos;t out of{" "}
          <span style={{ color: C.brassLight }}>wealth</span> —
          <br />
          it&apos;s out of{" "}
          <span
            style={{
              backgroundColor: timeIn > 0.2 ? C.brass : "transparent",
              color: timeIn > 0.2 ? C.ink : "#FFFDF9",
              padding: "2px 12px",
              borderRadius: 10,
            }}
          >
            cheap time.
          </span>
        </div>

        <div
          style={{
            marginTop: 6,
            padding: "14px 20px",
            borderRadius: 12,
            backgroundColor: "rgba(255,253,249,0.1)",
            border: "2px solid rgba(255,253,249,0.28)",
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            color: "#FFFDF9",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>FULL 15-MIN DEEP DIVE</span>
          <span style={{ color: C.brassLight }}>MARGINAL. EP. 10</span>
        </div>
      </div>
    </ShortStage>
  );
};
