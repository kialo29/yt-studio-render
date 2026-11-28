import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";
import { findWordStartFrame } from "../../utils/beats";

const C = {
  paper: "#F7F3EA",
  card: "#FFFDF9",
  paperWarm: "#EFE9DC",
  ink: "#141414",
  muted: "#57534E",
  border: "rgba(20, 20, 20, 0.16)",
  forest: "#0F3D2E",
  forestSoft: "rgba(15, 61, 46, 0.10)",
  brass: "#D97706",
  brassLight: "#F59E0B",
  brassSoft: "rgba(217, 119, 6, 0.14)",
  oxblood: "#B91C1C",
  oxbloodSoft: "rgba(185, 28, 28, 0.11)",
};

const FONT_DISPLAY = "Georgia, 'Times New Roman', serif";
const FONT_BODY = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

interface SceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

function trig(
  wordTimings: WordTiming[] | undefined,
  keyword: string,
  fps: number,
  fallbackSec: number,
  leadSec = 0.22
): number {
  const fb = Math.max(0, Math.round(fallbackSec * fps));
  const hit = findWordStartFrame(wordTimings, keyword, fps, fb);
  return Math.max(0, hit - Math.round(leadSec * fps));
}

/** Shared minimalist archival stage header matching MARGINAL. chrome */
const MarginalStage: React.FC<{
  chapter: string;
  headline: string;
  subline?: string;
  children: React.ReactNode;
}> = ({ chapter, headline, subline, children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.paper,
      fontFamily: FONT_BODY,
      overflow: "hidden",
    }}
  >
    {/* Subtle archival hairline graph paper */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(20,20,20,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,20,0.035) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        pointerEvents: "none",
      }}
    />

    {/* Top chrome bar */}
    <div
      style={{
        position: "absolute",
        top: 34,
        left: 64,
        right: 64,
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
          padding: "7px 16px",
          borderRadius: 999,
          backgroundColor: "rgba(20,20,20,0.05)",
          border: `1.5px solid ${C.border}`,
          fontFamily: FONT_MONO,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.09em",
          color: C.ink,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: C.forest,
          }}
        />
        {chapter}
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: C.muted,
        }}
      >
        MARGINAL.
      </div>
    </div>

    {/* Clean editorial headline */}
    <div
      style={{
        position: "absolute",
        top: 100,
        left: 96,
        right: 96,
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: FONT_DISPLAY,
          fontSize: 48,
          fontWeight: 800,
          letterSpacing: "-0.025em",
          color: C.ink,
          lineHeight: 1.12,
        }}
      >
        {headline}
      </h1>
      {subline && (
        <div
          style={{
            marginTop: 10,
            fontSize: 22,
            fontWeight: 500,
            color: C.muted,
          }}
        >
          {subline}
        </div>
      )}
    </div>

    {/* Generous open main stage */}
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 88,
        right: 88,
        bottom: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

/**
 * Charming British Roastery storefront + Barista mascot for Northgate Coffee UK.
 * Reacts visually (happy smile vs worried/sweating) when HMRC CIR caps debt relief.
 */
const NorthgateCoffeeMascot: React.FC<{
  primaryPill: string;
  secondaryPill?: string;
  secondaryTone?: "muted" | "danger" | "forest";
  mood?: "happy" | "worried";
  scale?: number;
  roofBadge?: string;
  roofBadgeTone?: "danger" | "brass";
  roofBadgeProgress?: number;
}> = ({
  primaryPill,
  secondaryPill,
  secondaryTone = "muted",
  mood = "happy",
  scale = 1,
  roofBadge,
  roofBadgeTone = "danger",
  roofBadgeProgress = 0,
}) => {
  const dropY = interpolate(roofBadgeProgress, [0, 1], [-95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roofSquash =
    roofBadgeProgress > 0.72 && roofBadgeProgress < 0.99
      ? 1 - Math.sin(((roofBadgeProgress - 0.72) / 0.27) * Math.PI) * 0.03
      : 1;

  const secondaryBg =
    secondaryTone === "danger"
      ? C.oxblood
      : secondaryTone === "forest"
      ? C.forestSoft
      : C.paperWarm;
  const secondaryColor =
    secondaryTone === "danger"
      ? "#FFFDF9"
      : secondaryTone === "forest"
      ? C.forest
      : C.muted;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale.toFixed(3)})`,
        transformOrigin: "center center",
      }}
    >
      {roofBadge && roofBadgeProgress > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: -78,
            zIndex: 10,
            opacity: Math.min(1, roofBadgeProgress * 1.8),
            transform: `translateY(${dropY.toFixed(1)}px)`,
            backgroundColor: roofBadgeTone === "danger" ? C.oxblood : C.brass,
            color: "#FFFDF9",
            border: `3px solid ${C.ink}`,
            borderRadius: 12,
            padding: "10px 22px",
            boxShadow: "5px 5px 0 rgba(20,20,20,0.2)",
            textAlign: "center",
            minWidth: 224,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.03em",
            }}
          >
            {roofBadge}
          </div>
        </div>
      )}

      <svg
        width="340"
        height="265"
        viewBox="0 0 340 265"
        style={{
          overflow: "visible",
          transform: `scaleY(${roofSquash.toFixed(4)})`,
          transformOrigin: "50% 95%",
        }}
      >
        {/* Ground shadow */}
        <ellipse cx="170" cy="249" rx="146" ry="11" fill="rgba(20,20,20,0.09)" />

        {/* Brick-cream Cafe Body */}
        <rect
          x="44"
          y="86"
          width="216"
          height="158"
          rx="8"
          fill={C.card}
          stroke={C.ink}
          strokeWidth="3.5"
        />

        {/* Forest Green Signboard */}
        <rect
          x="36"
          y="46"
          width="232"
          height="44"
          rx="6"
          fill={C.forest}
          stroke={C.ink}
          strokeWidth="3.5"
        />

        {/* Golden Coffee Cup Emblem */}
        <g transform="translate(152, 28)">
          <circle cx="0" cy="0" r="21" fill={C.brassLight} stroke={C.ink} strokeWidth="3" />
          <path
            d="M -9 -3 L 9 -3 L 7 8 C 6 10, -6 10, -7 8 Z"
            fill="#FFFDF9"
            stroke={C.ink}
            strokeWidth="2.2"
          />
          <path
            d="M 9 -1 C 14 -1, 14 5, 8 5"
            fill="none"
            stroke={C.ink}
            strokeWidth="2.2"
          />
          <path
            d="M -4 -8 Q -2 -12 -4 -14 M 2 -8 Q 4 -12 2 -14"
            fill="none"
            stroke={C.ink}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        <text
          x="152"
          y="75"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="15.5"
          fontWeight="900"
          letterSpacing="1.6"
          fill="#F7F3EA"
        >
          NORTHGATE COFFEE
        </text>

        {/* Striped Cafe Awning */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={44 + i * 36}
            y={90}
            width="36"
            height="22"
            fill={i % 2 === 0 ? C.forest : C.brass}
            stroke={C.ink}
            strokeWidth="2.2"
          />
        ))}

        {/* Warm Cafe Window */}
        <rect
          x="64"
          y="134"
          width="104"
          height="74"
          rx="6"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="3"
        />
        {/* Espresso cups on window shelf */}
        <rect x="82" y="176" width="22" height="18" rx="3" fill={C.forest} stroke={C.ink} strokeWidth="2.2" />
        <rect x="124" y="176" width="22" height="18" rx="3" fill={C.brass} stroke={C.ink} strokeWidth="2.2" />
        <line x1="64" y1="196" x2="168" y2="196" stroke={C.ink} strokeWidth="2.5" />

        {/* Wooden Cafe Door */}
        <path
          d="M 188 244 L 188 152 C 188 136, 238 136, 238 152 L 238 244 Z"
          fill={C.brass}
          stroke={C.ink}
          strokeWidth="3"
        />
        <rect x="198" y="156" width="30" height="32" rx="4" fill="#FEF3C7" stroke={C.ink} strokeWidth="2.2" />
        <circle cx="229" cy="204" r="3.5" fill={C.ink} />

        {/* Friendly Barista Mascot beside storefront */}
        <g transform="translate(292, 164)">
          {/* Flat Barista Cap */}
          <path
            d="M -20 -18 C -20 -34, 20 -34, 20 -18 Z"
            fill={C.forest}
            stroke={C.ink}
            strokeWidth="2.6"
          />
          <rect x="-22" y="-20" width="44" height="6" rx="3" fill={C.brassLight} stroke={C.ink} strokeWidth="2.2" />

          {/* Head */}
          <circle cx="0" cy="-1" r="19" fill="#F5D0A9" stroke={C.ink} strokeWidth="2.8" />
          <circle cx="-6.5" cy="-4" r="2.5" fill={C.ink} />
          <circle cx="6.5" cy="-4" r="2.5" fill={C.ink} />

          {/* Mood expression */}
          {mood === "happy" ? (
            <path
              d="M -6.5 4 Q 0 11 6.5 4"
              fill="none"
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          ) : (
            <>
              <ellipse cx="0" cy="7" rx="4.2" ry="5.2" fill={C.ink} />
              <path
                d="M 21 -12 C 21 -12, 26 -4, 21 -1 C 16 -4, 21 -12, 21 -12 Z"
                fill="#60A5FA"
                stroke={C.ink}
                strokeWidth="1.6"
              />
            </>
          )}

          {/* Body + Forest Green Apron */}
          <rect x="-19" y="18" width="38" height="52" rx="10" fill="#FFFDF9" stroke={C.ink} strokeWidth="2.8" />
          <rect x="-14" y="26" width="28" height="44" rx="4" fill={C.forest} stroke={C.ink} strokeWidth="2.2" />
          {/* Tiny Coffee Cup in hand */}
          <rect x="-29" y="34" width="12" height="14" rx="2" fill={C.brassLight} stroke={C.ink} strokeWidth="2" />
          {/* Shoes */}
          <rect x="-14" y="70" width="11" height="9" rx="3" fill={C.ink} />
          <rect x="3" y="70" width="11" height="9" rx="3" fill={C.ink} />
        </g>
      </svg>

      {/* Clean Value & Status Pills */}
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 10,
            backgroundColor: C.forest,
            color: "#F7F3EA",
            fontFamily: FONT_MONO,
            fontSize: 17,
            fontWeight: 800,
            border: `2px solid ${C.ink}`,
            whiteSpace: "nowrap",
          }}
        >
          {primaryPill}
        </div>
        {secondaryPill && (
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              backgroundColor: secondaryBg,
              color: secondaryColor,
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              border: `2px solid ${C.ink}`,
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

// ============================================================================
// ACT 1: CirLoopholeStoryScene ("cir-loophole-story")
// Shows why CIR exists: £10M UK profit shrunk to £1M via £9M internal parent loan
// ============================================================================

export const CirLoopholeStoryScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fProfit = trig(wordTimings, "northgate coffee", fps, 10.2, 0.3);
  const fParent = trig(wordTimings, "overseas parent", fps, 17.5, 0.3);
  const fLoan = trig(wordTimings, "internal loan", fps, 22.5, 0.3);
  const fInterest = trig(wordTimings, "nine million", fps, 26.2, 0.3);
  const fCollapse = trig(wordTimings, "one million", fps, 34.5, 0.35);
  const fCirRule = trig(wordTimings, "2017", fps, 38.2, 0.3);

  const mascotIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });
  const profitPulse =
    frame >= fProfit && frame < fProfit + 18
      ? 1 + Math.sin(((frame - fProfit) / 18) * Math.PI) * 0.04
      : 1;
  const parentIn =
    frame >= fParent
      ? spring({ frame: frame - fParent, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const loanT =
    frame >= fLoan
      ? interpolate(frame, [fLoan, fLoan + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const interestT =
    frame >= fInterest
      ? interpolate(frame, [fInterest, fInterest + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const collapseT =
    frame >= fCollapse
      ? interpolate(frame, [fCollapse, fCollapse + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const cirIn =
    frame >= fCirRule
      ? spring({ frame: frame - fCirRule, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const taxableProfit = Math.round(10 - 9 * collapseT);

  const headline =
    frame >= fCirRule
      ? "2017: HMRC Closes the Debt Loophole With CIR"
      : frame >= fCollapse
      ? "UK Taxable Profit Collapses From £10M to £1M"
      : frame >= fInterest
      ? "Northgate Sends £9M Interest Back to Its Own Parent"
      : frame >= fParent
      ? "The Classic Trick: Borrow From Your Own Overseas Parent"
      : "How Does a £10M Business Pay Almost Zero UK Tax?";

  const subline =
    frame >= fCirRule
      ? "Corporate Interest Restriction (CIR) puts a hard cap on debt tax deductions"
      : frame >= fInterest
      ? "Interest is tax-deductible in the UK — shifting profits out of HMRC's reach"
      : "Meet Northgate Coffee UK — £10M operating profit, every sale above board";

  return (
    <MarginalStage chapter="01 · THE DEBT LOOPHOLE" headline={headline} subline={subline}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Main 3-Column Visual Stage */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 24,
          }}
        >
          {/* LEFT: UK TAX LEDGER */}
          <div
            style={{
              width: 375,
              backgroundColor: C.card,
              border: `2.5px solid ${collapseT > 0.3 ? C.oxblood : C.ink}`,
              borderRadius: 18,
              padding: "28px 30px",
              boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
              opacity: mascotIn,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 800,
                color: C.muted,
                letterSpacing: "0.09em",
              }}
            >
              UK TAX COMPUTATION
            </div>
            <div
              style={{
                marginTop: 18,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 700,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Operating Profit</span>
                <span style={{ color: C.forest }}>£10.0M</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  opacity: 0.25 + interestT * 0.75,
                  color: C.brass,
                }}
              >
                <span>− Internal Interest</span>
                <span>−£9.0M</span>
              </div>
              <div
                style={{
                  borderTop: `2px solid ${C.border}`,
                  paddingTop: 14,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span style={{ fontSize: 17, color: C.ink }}>UK Taxable Profit</span>
                <span
                  style={{
                    fontSize: 38,
                    fontWeight: 900,
                    color: collapseT > 0.4 ? C.oxblood : C.forest,
                  }}
                >
                  £{taxableProfit}M
                </span>
              </div>
            </div>
          </div>

          {/* CENTER: NORTHGATE COFFEE UK MASCOT */}
          <div
            style={{
              opacity: mascotIn,
              transform: `translateY(${interpolate(mascotIn, [0, 1], [24, 0]).toFixed(1)}px)`,
            }}
          >
            <NorthgateCoffeeMascot
              primaryPill="UK PROFIT: £10M"
              secondaryPill={interestT > 0.3 ? "PAYS £9M INTEREST" : "UK TAXPAYER"}
              secondaryTone={interestT > 0.3 ? "danger" : "muted"}
              mood={collapseT > 0.3 && cirIn < 0.3 ? "worried" : "happy"}
              scale={1.04 * profitPulse}
              roofBadge="£9M INTERNAL LOAN"
              roofBadgeTone="brass"
              roofBadgeProgress={loanT}
            />
          </div>

          {/* RIGHT: OVERSEAS PARENT (LOW-TAX ISLAND) */}
          <div style={{ width: 375, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            {parentIn > 0.01 && (
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.card,
                  border: `2.5px solid ${C.brass}`,
                  borderRadius: 18,
                  padding: "28px 30px",
                  boxShadow: "7px 7px 0 rgba(217,119,6,0.14)",
                  opacity: parentIn,
                  transform: `translateX(${interpolate(parentIn, [0, 1], [28, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    padding: "5px 12px",
                    borderRadius: 8,
                    backgroundColor: C.brassSoft,
                    color: C.brass,
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    marginBottom: 12,
                  }}
                >
                  LOW-TAX OVERSEAS PARENT
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 800,
                    color: C.ink,
                  }}
                >
                  Northgate Holdings
                </div>
                <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
                  Lends internal cash to its own UK subsidiary — collecting interest tax-free.
                </div>

                {interestT > 0.1 && (
                  <div
                    style={{
                      marginTop: 18,
                      padding: "12px 16px",
                      borderRadius: 10,
                      backgroundColor: C.brass,
                      color: "#FFFDF9",
                      border: `2px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 900,
                      textAlign: "center",
                      whiteSpace: "nowrap",
                      opacity: interestT,
                    }}
                  >
                    +£9.0M INTEREST RECEIVED →
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom HMRC CIR Intervention Banner */}
        <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {cirIn > 0.01 && (
            <div
              style={{
                padding: "16px 36px",
                borderRadius: 14,
                backgroundColor: C.forest,
                color: "#F7F3EA",
                border: `2.5px solid ${C.ink}`,
                boxShadow: "6px 6px 0 rgba(20,20,20,0.16)",
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: "0.04em",
                opacity: cirIn,
                transform: `translateY(${interpolate(cirIn, [0, 1], [16, 0]).toFixed(1)}px)`,
              }}
            >
              2017 · HMRC CORPORATE INTEREST RESTRICTION (CIR) CAPS EXCESS DEBT RELIEF
            </div>
          )}
        </div>
      </div>
    </MarginalStage>
  );
};

// ============================================================================
// ACT 2: CirGateStoryScene ("cir-gate-story")
// Step 1: The £2M De Minimis Safety Gate (Net Interest + Whole Group Exam Trap)
// ============================================================================

export const CirGateStoryScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNet = trig(wordTimings, "net:", fps, 17.5, 0.3);
  const fSmall = trig(wordTimings, "smaller cafe", fps, 24.0, 0.35);
  const fNorthgate = trig(wordTimings, "northgate", fps, 30.2, 0.35);
  const fTrap = trig(wordTimings, "exam trap", fps, 40.5, 0.3);

  const stageIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16 } });
  const netIn =
    frame >= fNet
      ? spring({ frame: frame - fNet, fps, config: { damping: 15, stiffness: 140 } })
      : 0;
  const smallIn =
    frame >= fSmall
      ? spring({ frame: frame - fSmall, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const ngIn =
    frame >= fNorthgate
      ? spring({ frame: frame - fNorthgate, fps, config: { damping: 14, stiffness: 135 } })
      : 0;
  const trapIn =
    frame >= fTrap
      ? spring({ frame: frame - fTrap, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const isLocked = frame >= fNorthgate;

  const headline =
    frame >= fTrap
      ? "Exam Trap: £2M Covers the Entire UK Group Combined"
      : isLocked
      ? "Northgate Pays £6M Net Interest — CIR Locks In"
      : frame >= fSmall
      ? "Under £2M Net Interest? Walk Straight Through"
      : "Step 1: The £2 Million De Minimis Safety Gate";

  const subline =
    frame >= fNet
      ? "Always test NET interest: Total Interest Paid minus Interest Earned"
      : "Small & medium businesses with £2M or less in net interest are automatically exempt";

  return (
    <MarginalStage chapter="02 · STEP 01 · THE £2M DE MINIMIS GATE" headline={headline} subline={subline}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Top Plain-English Net Interest Formula Ribbon */}
        <div style={{ height: 58, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {netIn > 0.01 && (
            <div
              style={{
                padding: "10px 26px",
                borderRadius: 99,
                backgroundColor: C.card,
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 800,
                color: C.ink,
                opacity: netIn,
                transform: `scale(${(0.94 + netIn * 0.06).toFixed(3)})`,
              }}
            >
              NET INTEREST = <span style={{ color: C.oxblood }}>INTEREST PAID</span> −{" "}
              <span style={{ color: C.forest }}>INTEREST EARNED</span>
            </div>
          )}
        </div>

        {/* Main 3-Part Visual Gate Stage */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 28,
            opacity: stageIn,
          }}
        >
          {/* LEFT: SMALL LOCAL CAFE (£1.2M -> PASSES!) */}
          <div
            style={{
              width: 390,
              backgroundColor: C.card,
              border: `2.5px solid ${C.forest}`,
              borderRadius: 18,
              padding: "28px 30px",
              boxShadow: "7px 7px 0 rgba(15,61,46,0.12)",
              opacity: smallIn * (isLocked ? 0.58 : 1),
              transform: `translateX(${interpolate(smallIn, [0, 1], [-26, 0]).toFixed(1)}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 800,
                color: C.forest,
                letterSpacing: "0.09em",
              }}
            >
              EXAMPLE A · SMALL CAFE
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 46,
                fontWeight: 900,
                color: C.forest,
                marginTop: 6,
              }}
            >
              £1.2M Net
            </div>
            <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
              Below the £2.0M de minimis threshold.
            </div>
            <div
              style={{
                marginTop: 18,
                padding: "11px 16px",
                borderRadius: 10,
                backgroundColor: C.forest,
                color: "#F7F3EA",
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
              }}
            >
              ✓ EXEMPT · NO RESTRICTION
            </div>
          </div>

          {/* CENTER: PHYSICAL HMRC £2M SAFETY GATE */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "12px 26px",
                borderRadius: 12,
                backgroundColor: isLocked ? C.oxblood : C.forest,
                color: "#FFFDF9",
                border: `3px solid ${C.ink}`,
                boxShadow: "5px 5px 0 rgba(20,20,20,0.16)",
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 900,
                textAlign: "center",
              }}
            >
              £2.0M DE MINIMIS GATE
            </div>

            <svg width="220" height="190" viewBox="0 0 220 190">
              {/* Left & Right Pillars */}
              <rect x="24" y="20" width="26" height="154" rx="4" fill={C.ink} />
              <rect x="170" y="20" width="26" height="154" rx="4" fill={C.ink} />
              {/* Top Arch */}
              <rect x="16" y="10" width="188" height="22" rx="6" fill={C.brass} stroke={C.ink} strokeWidth="3" />
              {/* Gate Bar — Open (Green upward) vs Locked (Red horizontal barrier) */}
              {isLocked ? (
                <g>
                  <rect
                    x="46"
                    y="84"
                    width="128"
                    height="26"
                    rx="4"
                    fill={C.oxblood}
                    stroke={C.ink}
                    strokeWidth="3"
                  />
                  <text
                    x="110"
                    y="102"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="13"
                    fontWeight="900"
                    fill="#FFFDF9"
                  >
                    CIR APPLIES
                  </text>
                </g>
              ) : (
                <g>
                  <line
                    x1="50"
                    y1="100"
                    x2="132"
                    y2="46"
                    stroke={C.forest}
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <text
                    x="110"
                    y="144"
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="15"
                    fontWeight="900"
                    fill={C.forest}
                  >
                    OPEN ≤ £2M
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* RIGHT: NORTHGATE COFFEE (£6.0M -> CIR LOCKS IN!) */}
          <div style={{ width: 390, display: "flex", justifyContent: "center" }}>
            {ngIn > 0.01 && (
              <div
                style={{
                  opacity: ngIn,
                  transform: `translateX(${interpolate(ngIn, [0, 1], [28, 0]).toFixed(1)}px)`,
                }}
              >
                <NorthgateCoffeeMascot
                  primaryPill="NET INTEREST: £6M"
                  secondaryPill="✕ OVER £2M LIMIT"
                  secondaryTone="danger"
                  mood="worried"
                  scale={0.96}
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Exam Trap Bar: 4 Sister Companies Combined */}
        <div style={{ height: 96, width: "100%", maxWidth: 1220, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {trapIn > 0.01 && (
            <div
              style={{
                width: "100%",
                padding: "16px 28px",
                borderRadius: 14,
                backgroundColor: C.card,
                border: `2.5px solid ${C.oxblood}`,
                boxShadow: "6px 6px 0 rgba(185,28,28,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                opacity: trapIn,
                transform: `translateY(${interpolate(trapIn, [0, 1], [16, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {["Co A £1.5M", "Co B £1.5M", "Co C £1.5M", "Co D £1.5M"].map((label, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      backgroundColor: C.paperWarm,
                      border: `1.5px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 14,
                      fontWeight: 800,
                      color: C.ink,
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.oxblood,
                }}
              >
                = £6.0M UK GROUP TOTAL · CANNOT SPLIT TO DODGE £2M
              </div>
            </div>
          )}
        </div>
      </div>
    </MarginalStage>
  );
};

// ============================================================================
// ACT 3: CirFixedRatioStoryScene ("cir-fixed-ratio-story")
// Step 2: 30% Tax-EBITDA Fixed Ratio Rule — 10 x £1M visual block slicer!
// ============================================================================

export const CirFixedRatioStoryScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEbitdaDef = trig(wordTimings, "acronym", fps, 17.9, 0.35);
  const fChips = trig(wordTimings, "depreciation", fps, 28.3, 0.5);
  const fBlocks10 = trig(wordTimings, "ten million", fps, 35.7, 0.35);
  const fCap30 = trig(wordTimings, "three blocks", fps, 45.5, 0.35);
  const fInt6 = trig(wordTimings, "six million", fps, 51.8, 0.35);
  const fAllowed3 = trig(wordTimings, "is allowed", fps, 57.0, 0.35);
  const fDisallowed = trig(wordTimings, "disallowed", fps, 60.2, 0.35);
  const fTaxHit = trig(wordTimings, "twenty-five", fps, 65.2, 0.35);

  const stageIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16 } });
  const defIn =
    frame >= fEbitdaDef
      ? spring({ frame: frame - fEbitdaDef, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const chipsIn =
    frame >= fChips
      ? spring({ frame: frame - fChips, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const blocksIn =
    frame >= fBlocks10
      ? spring({ frame: frame - fBlocks10, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const capIn =
    frame >= fCap30
      ? spring({ frame: frame - fCap30, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const int6In =
    frame >= fInt6
      ? spring({ frame: frame - fInt6, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const allowedT =
    frame >= fAllowed3
      ? interpolate(frame, [fAllowed3, fAllowed3 + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const disallowedT =
    frame >= fDisallowed
      ? interpolate(frame, [fDisallowed, fDisallowed + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const taxHitIn =
    frame >= fTaxHit
      ? spring({ frame: frame - fTaxHit, fps, config: { damping: 13, stiffness: 150 } })
      : 0;

  const showIntroOnly = frame < fBlocks10;

  const headline = showIntroOnly
    ? "The Fixed Ratio Rule: Capped at 30% of Tax-EBITDA"
    : frame >= fTaxHit
    ? "£3M Disallowed Interest = £750,000 Extra UK Tax"
    : frame >= fDisallowed
    ? "Anything Above the 30% Line Is Disallowed"
    : frame >= fCap30
    ? "30% of £10M = £3.0M Maximum Interest Allowance"
    : "Northgate Coffee's £10M Tax-EBITDA (10 × £1M Blocks)";

  const subline = showIntroOnly
    ? "Step 2 · HMRC's default formula once net interest exceeds £2 million"
    : "Each block = £1M · Minimum floor is always £2M, so CIR never restricts below £2M";

  return (
    <MarginalStage chapter="03 · STEP 02 · THE 30% FIXED RATIO RULE" headline={headline} subline={subline}>
      {showIntroOnly ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            width: "100%",
            maxWidth: 1120,
            opacity: stageIn,
          }}
        >
          {/* Default 30% Formula Hero Card */}
          <div
            style={{
              width: "100%",
              backgroundColor: C.card,
              border: `3px solid ${C.forest}`,
              borderRadius: 20,
              padding: "36px 48px",
              boxShadow: "8px 8px 0 rgba(15,61,46,0.12)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 800,
                color: C.brass,
                letterSpacing: "0.12em",
                marginBottom: 12,
              }}
            >
              DEFAULT CIR INTEREST ALLOWANCE
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 56,
                fontWeight: 900,
                color: C.ink,
              }}
            >
              <span style={{ color: C.forest }}>30%</span> × UK Tax-EBITDA
            </div>
          </div>

          {/* Plain-English Tax-EBITDA Decoder Card (reveals right on "acronym") */}
          {defIn > 0.01 && (
            <div
              style={{
                width: "100%",
                backgroundColor: C.paperWarm,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 16,
                padding: "24px 36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                opacity: defIn,
                transform: `translateY(${interpolate(defIn, [0, 1], [18, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  padding: "10px 20px",
                  borderRadius: 10,
                  backgroundColor: C.forest,
                  color: "#F7F3EA",
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                PLAIN ENGLISH
              </div>
              <div style={{ fontSize: 23, fontWeight: 700, color: C.ink, lineHeight: 1.35 }}>
                <strong>Tax-EBITDA</strong> = UK taxable profit <em>before</em> subtracting interest,
                corporation tax, and depreciation — essentially your raw operating cash profit.
              </div>
            </div>
          )}

          {/* Crisp E-B-I-T-D-A Letter Chips (reveals on "depreciation") */}
          {chipsIn > 0.01 && (
            <div
              style={{
                display: "flex",
                gap: 18,
                width: "100%",
                justifyContent: "center",
                opacity: chipsIn,
                transform: `translateY(${interpolate(chipsIn, [0, 1], [14, 0]).toFixed(1)}px)`,
              }}
            >
              {[
                { letter: "I", text: "Before Interest" },
                { letter: "T", text: "Before Corp Tax" },
                { letter: "DA", text: "Before Depreciation" },
              ].map((chip, idx) => (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 22px",
                    borderRadius: 12,
                    backgroundColor: C.card,
                    border: `2px solid ${C.forest}`,
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 800,
                    color: C.ink,
                  }}
                >
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 8,
                      backgroundColor: C.forest,
                      color: "#F7F3EA",
                      fontWeight: 900,
                    }}
                  >
                    {chip.letter}
                  </span>
                  <span>{chip.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
            opacity: blocksIn,
          }}
        >
          {/* Main Slicer Card */}
          <div
            style={{
              backgroundColor: C.card,
              border: `2.5px solid ${C.ink}`,
              borderRadius: 20,
              padding: "48px 42px 36px",
              boxShadow: "8px 8px 0 rgba(20,20,20,0.10)",
              position: "relative",
            }}
          >
            {/* Row 1: Northgate Coffee's 10 x £1M Tax-EBITDA Blocks */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              <span style={{ color: C.ink }}>UK TAX-EBITDA</span>
              <span style={{ color: C.forest }}>
                {capIn > 0.3 ? "30% CAP = £3.0M ALLOWANCE" : "£10.0M TOTAL (10 × £1M)"}
              </span>
            </div>

            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", gap: 8, height: 68 }}>
                {Array.from({ length: 10 }, (_, i) => {
                  const inCap = i < 3;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        borderRadius: 8,
                        backgroundColor: capIn > 0.3 ? (inCap ? C.forest : C.paperWarm) : C.forest,
                        border: `2.5px solid ${capIn > 0.3 && !inCap ? C.border : C.ink}`,
                        color: capIn > 0.3 && !inCap ? C.muted : "#FFFDF9",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 18,
                        fontWeight: 900,
                      }}
                    >
                      £1M
                    </div>
                  );
                })}
              </div>

              {/* Bold 30% Vertical Cap Divider Line spanning BOTH rows */}
              {capIn > 0.05 && (
                <div
                  style={{
                    position: "absolute",
                    left: "29.9%",
                    top: -22,
                    bottom: int6In > 0.1 ? -158 : -18,
                    width: 4,
                    backgroundColor: C.oxblood,
                    zIndex: 8,
                    opacity: capIn,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -28,
                      left: -76,
                      width: 156,
                      padding: "4px 10px",
                      borderRadius: 99,
                      backgroundColor: C.oxblood,
                      color: "#FFFDF9",
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 900,
                      textAlign: "center",
                    }}
                  >
                    30% CAP (£3M)
                  </div>
                </div>
              )}
            </div>

            {/* Row 2: Northgate's £6M Interest Bill hitting the 30% Wall */}
            <div
              style={{
                marginTop: 42,
                opacity: int6In,
                transform: `translateY(${interpolate(int6In, [0, 1], [16, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                <span style={{ color: C.ink }}>NORTHGATE'S £6.0M NET INTEREST BILL</span>
                <div style={{ display: "flex", gap: 18 }}>
                  <span style={{ color: C.forest, opacity: 0.35 + allowedT * 0.65 }}>
                    ✓ £3.0M ALLOWED
                  </span>
                  <span style={{ color: C.oxblood, opacity: 0.35 + disallowedT * 0.65 }}>
                    ✕ £3.0M DISALLOWED
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, height: 68 }}>
                {Array.from({ length: 10 }, (_, i) => {
                  if (i >= 6) {
                    return <div key={i} style={{ flex: 1 }} />;
                  }
                  const isAllowedBlock = i < 3;
                  const bg = isAllowedBlock
                    ? allowedT > 0.3
                      ? C.forest
                      : C.brass
                    : disallowedT > 0.3
                    ? C.oxblood
                    : C.brass;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        borderRadius: 8,
                        backgroundColor: bg,
                        border: `2.5px solid ${C.ink}`,
                        color: "#FFFDF9",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 17,
                        fontWeight: 900,
                        transform:
                          !isAllowedBlock && disallowedT > 0.3
                            ? `translateY(${(-6 * disallowedT).toFixed(1)}px)`
                            : "none",
                      }}
                    >
                      <span>£1M</span>
                      <span style={{ fontSize: 11, opacity: 0.9 }}>
                        {isAllowedBlock
                          ? allowedT > 0.3
                            ? "OK"
                            : "INT"
                          : disallowedT > 0.3
                          ? "BLOCKED"
                          : "INT"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Extra Tax Bill Payoff Pill */}
          <div style={{ height: 84, display: "flex", justifyContent: "center", alignItems: "center" }}>
            {taxHitIn > 0.01 && (
              <div
                style={{
                  padding: "16px 38px",
                  borderRadius: 14,
                  backgroundColor: C.brass,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  boxShadow: "6px 6px 0 rgba(20,20,20,0.16)",
                  fontFamily: FONT_MONO,
                  fontSize: 23,
                  fontWeight: 900,
                  letterSpacing: "0.03em",
                  opacity: taxHitIn,
                  transform: `translateY(${interpolate(taxHitIn, [0, 1], [16, 0]).toFixed(1)}px)`,
                }}
              >
                £3.0M DISALLOWED × 25% UK CORP TAX = +£750,000 EXTRA TAX
              </div>
            )}
          </div>
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 4: CirTwoChecksStoryScene ("cir-two-checks-story")
// Part A: Modified Debt Cap (Worldwide External Interest Ceiling)
// Part B: Group Ratio Election (30% Fixed -> 50% Real Global Bank Leverage)
// ============================================================================

export const CirTwoChecksStoryScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part A triggers
  const fDebtCap = trig(wordTimings, "modified debt cap", fps, 8.2, 0.3);
  const fUk6 = trig(wordTimings, "twenty million", fps, 13.5, 0.3);
  const fExt25 = trig(wordTimings, "two point five", fps, 24.5, 0.35);

  // Part B triggers
  const fGroupMode = trig(wordTimings, "second", fps, 39.5, 0.25);
  const fLift50 = trig(wordTimings, "fifty percent", fps, 52.0, 0.35);

  const isGroupMode = frame >= fGroupMode;

  const partAIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16 } });
  const ukIn =
    !isGroupMode && frame >= fUk6
      ? spring({ frame: frame - fUk6, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const sliceT =
    !isGroupMode && frame >= fExt25
      ? interpolate(frame, [fExt25, fExt25 + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const groupIn = isGroupMode
    ? spring({ frame: frame - fGroupMode, fps, config: { damping: 15, stiffness: 130 } })
    : 0;
  const lift50T =
    isGroupMode && frame >= fLift50
      ? interpolate(frame, [fLift50, fLift50 + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  if (!isGroupMode) {
    // PART A: MODIFIED DEBT CAP
    return (
      <MarginalStage
        chapter="04 · CHECK A · THE MODIFIED DEBT CAP"
        headline={
          sliceT > 0.25
            ? "Modified Debt Cap Slices UK Relief Down to £2.5M"
            : frame >= fDebtCap
            ? "Check 1: The Modified Debt Cap Stops Fake Internal Loans"
            : "Is 30% Always the Final Answer? Two Extra Checks Apply"
        }
        subline="You can NEVER deduct more interest in the UK than the worldwide group pays real outside banks"
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1280,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: partAIn,
          }}
        >
          <div style={{ width: "100%", display: "flex", gap: 36, alignItems: "stretch" }}>
            {/* LEFT: UK SUBSIDIARY FIXED ALLOWANCE & INTERNAL INTEREST */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 18,
                padding: "32px 34px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                opacity: 0.35 + ukIn * 0.65,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 800,
                  color: C.muted,
                  letterSpacing: "0.09em",
                }}
              >
                NORTHGATE UK BOOKS
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 34,
                  fontWeight: 800,
                  color: C.ink,
                  marginTop: 6,
                }}
              >
                30% Cap = £6.0M
              </div>
              <div style={{ fontSize: 19, color: C.muted, marginTop: 6 }}>
                £20M Tax-EBITDA · Pays £5.0M internal interest to parent.
              </div>

              {/* Visual Bar getting sliced down to £2.5M! */}
              <div style={{ marginTop: 26 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 800,
                    marginBottom: 8,
                  }}
                >
                  <span>UK INTEREST CLAIMED</span>
                  <span style={{ color: sliceT > 0.3 ? C.oxblood : C.forest }}>
                    {sliceT > 0.3 ? "CAPPED AT £2.5M" : "£5.0M INTERNAL"}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: C.paperWarm,
                    border: `2px solid ${C.ink}`,
                    overflow: "hidden",
                    display: "flex",
                  }}
                >
                  <div
                    style={{
                      width: "41.6%",
                      backgroundColor: C.forest,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: "#FFFDF9",
                    }}
                  >
                    £2.5M OK
                  </div>
                  <div
                    style={{
                      width: "41.6%",
                      backgroundColor: sliceT > 0.25 ? C.oxblood : C.brass,
                      opacity: sliceT > 0.25 ? 0.85 : 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 900,
                      color: "#FFFDF9",
                      borderLeft: `3px dashed ${C.ink}`,
                    }}
                  >
                    {sliceT > 0.25 ? "✕ £2.5M CUT" : "£2.5M"}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: WORLDWIDE EXTERNAL BANK DEBT CAP */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${sliceT > 0.2 ? C.oxblood : C.border}`,
                borderRadius: 18,
                padding: "32px 34px",
                boxShadow: "7px 7px 0 rgba(185,28,28,0.12)",
                opacity: 0.3 + sliceT * 0.7,
                transform: `scale(${(0.96 + sliceT * 0.04).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 800,
                  color: C.oxblood,
                  letterSpacing: "0.09em",
                }}
              >
                WORLDWIDE EXTERNAL LENDERS
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 52,
                  fontWeight: 900,
                  color: C.oxblood,
                  marginTop: 6,
                }}
              >
                £2.5M Total
              </div>
              <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
                Real interest paid by the entire global group to independent outside banks.
              </div>
              <div
                style={{
                  marginTop: 22,
                  padding: "12px 18px",
                  borderRadius: 10,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                HARD CEILING = £2.5M MAX UK RELIEF
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "14px 32px",
              borderRadius: 12,
              backgroundColor: C.ink,
              color: "#F7F3EA",
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 800,
              opacity: 0.35 + sliceT * 0.65,
            }}
          >
            FIXED RATIO ALLOWANCE = LOWER OF (30% UK TAX-EBITDA) OR (WORLDWIDE BANK INTEREST)
          </div>
        </div>
      </MarginalStage>
    );
  }

  // PART B: GROUP RATIO ELECTION (LIFELINE FOR GENUINELY GEARED GROUPS)
  const capPct = Math.round(30 + 20 * lift50T);
  const allowedM = (3 + 2 * lift50T).toFixed(1);

  return (
    <MarginalStage
      chapter="04 · CHECK B · THE GROUP RATIO ELECTION"
      headline={
        lift50T > 0.3
          ? "Group Ratio Election Lifts the Cap From 30% to 50%"
          : "Check 2: The Group Ratio Lifeline for Real Borrowers"
      }
      subline="For honestly geared sectors like property & infrastructure borrowing from real outside banks"
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1280,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          opacity: groupIn,
        }}
      >
        <div style={{ width: "100%", display: "flex", alignItems: "center", gap: 30 }}>
          {/* LEFT: DEFAULT FIXED RATIO (30%) */}
          <div
            style={{
              flex: 1,
              backgroundColor: C.card,
              border: `2px solid ${C.border}`,
              borderRadius: 18,
              padding: "30px 32px",
              opacity: 1 - lift50T * 0.42,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: C.muted }}>
              DEFAULT RULE
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 6 }}>
              30% Fixed Ratio
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: C.muted, marginTop: 14 }}>
              £3.0M Allowance
            </div>
            <div style={{ fontSize: 18, color: C.muted, marginTop: 8 }}>
              Punishes capital-heavy sectors with genuine bank loans.
            </div>
          </div>

          {/* CENTER: LIVE RATIO GAUGE DIAL */}
          <div
            style={{
              width: 220,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 170,
                height: 170,
                borderRadius: "50%",
                backgroundColor: lift50T > 0.3 ? C.forest : C.card,
                color: lift50T > 0.3 ? "#F7F3EA" : C.ink,
                border: `4px solid ${C.ink}`,
                boxShadow: "6px 6px 0 rgba(20,20,20,0.14)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 50, fontWeight: 900 }}>
                {capPct}%
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, opacity: 0.85 }}>
                UK CAP RATE
              </div>
            </div>
            <div
              style={{
                padding: "6px 14px",
                borderRadius: 99,
                backgroundColor: C.brass,
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 900,
              }}
            >
              ALLOWS £{allowedM}M
            </div>
          </div>

          {/* RIGHT: ELECTED GROUP RATIO (50%) */}
          <div
            style={{
              flex: 1,
              backgroundColor: C.card,
              border: `3px solid ${lift50T > 0.25 ? C.forest : C.border}`,
              borderRadius: 18,
              padding: "30px 32px",
              boxShadow: "7px 7px 0 rgba(15,61,46,0.14)",
              opacity: 0.4 + lift50T * 0.6,
              transform: `scale(${(0.96 + lift50T * 0.04).toFixed(3)})`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: C.forest }}>
              OPTIONAL ELECTION ON CIR RETURN
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 38, fontWeight: 900, color: C.forest, marginTop: 6 }}>
              50% Group Ratio
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 900, color: C.forest, marginTop: 14 }}>
              £5.0M Allowance ✓
            </div>
            <div style={{ fontSize: 18, color: C.muted, marginTop: 8 }}>
              Matches worldwide third-party bank gearing (excludes related-party loans · max 100%).
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "14px 32px",
            borderRadius: 12,
            backgroundColor: C.forest,
            color: "#F7F3EA",
            border: `2px solid ${C.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 19,
            fontWeight: 800,
            opacity: lift50T,
          }}
        >
          ✓ UNLOCKS +£2.0M EXTRA INTEREST RELIEF · SAVES £500K UK TAX
        </div>
      </div>
    </MarginalStage>
  );
};

// ============================================================================
// ACT 5: CirLockersStoryScene ("cir-lockers-story")
// Step 4: Two Storage Lockers — Disallowed Interest (Indefinite) vs Unused Allowance (5 Yrs)
// ============================================================================

export const CirLockersStoryScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLocker1 = trig(wordTimings, "locker one", fps, 10.2, 0.3);
  const fYear2 = trig(wordTimings, "year two", fps, 19.8, 0.3);
  const fReactivate = trig(wordTimings, "reactivates", fps, 30.2, 0.35);
  const fLocker2 = trig(wordTimings, "locker two", fps, 38.0, 0.3);
  const fFiveYr = trig(wordTimings, "five-year", fps, 46.2, 0.3);
  const fReport = trig(wordTimings, "reporting company", fps, 51.2, 0.3);

  const stageIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16 } });
  const l1In =
    frame >= fLocker1
      ? spring({ frame: frame - fLocker1, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const y2In =
    frame >= fYear2
      ? spring({ frame: frame - fYear2, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const reactT =
    frame >= fReactivate
      ? interpolate(frame, [fReactivate, fReactivate + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const l2In =
    frame >= fLocker2
      ? spring({ frame: frame - fLocker2, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const fiveIn =
    frame >= fFiveYr
      ? spring({ frame: frame - fFiveYr, fps, config: { damping: 13, stiffness: 150 } })
      : 0;
  const repIn =
    frame >= fReport
      ? spring({ frame: frame - fReport, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const locker1Balance = (3.0 - 2.0 * reactT).toFixed(1);
  const focusLocker2 = frame >= fLocker2;

  const headline =
    frame >= fFiveYr
      ? "Two Clocks: Indefinite Carry-Forward vs. 5-Year Expiry"
      : focusLocker2
      ? "Locker 2: Unused Allowance Carries Forward for 5 Years"
      : frame >= fReactivate
      ? "Spare Headroom in Year 2 Reactivates £2M of Blocked Interest!"
      : "Disallowed Interest Isn't Lost Forever — Think Two Lockers";

  const subline = focusLocker2
    ? "Never lose spare allowance — appoint a Reporting Company and file a CIR return"
    : "CIR stores disallowed interest and spare allowance in two completely separate pots";

  return (
    <MarginalStage chapter="05 · STEP 04 · CARRY-FORWARD & REACTIVATION" headline={headline} subline={subline}>
      <div
        style={{
          width: "100%",
          maxWidth: 1320,
          display: "flex",
          gap: 36,
          alignItems: "stretch",
          opacity: stageIn,
        }}
      >
        {/* LOCKER 01: DISALLOWED INTEREST (INDEFINITE) */}
        <div
          style={{
            flex: 1,
            backgroundColor: C.card,
            border: `3px solid ${!focusLocker2 ? C.forest : C.border}`,
            borderRadius: 20,
            padding: "32px 34px",
            boxShadow: !focusLocker2 ? "8px 8px 0 rgba(15,61,46,0.14)" : "none",
            opacity: (0.45 + l1In * 0.55) * (focusLocker2 ? 0.62 : 1),
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 22,
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: C.forest,
                  color: "#F7F3EA",
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                LOCKER 01
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 99,
                  backgroundColor: C.forestSoft,
                  border: `1.5px solid ${C.forest}`,
                  color: C.forest,
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                ∞ NO EXPIRY (INDEFINITE)
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 34,
                fontWeight: 800,
                color: C.ink,
                marginTop: 14,
              }}
            >
              Disallowed Interest
            </div>

            {/* Live Locker Balance Box */}
            <div
              style={{
                marginTop: 18,
                padding: "20px 24px",
                borderRadius: 14,
                backgroundColor: C.paperWarm,
                border: `2px solid ${C.ink}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: C.muted }}>
                  LOCKED BALANCE
                </div>
                <div style={{ fontSize: 17, color: C.ink, marginTop: 4 }}>
                  {reactT > 0.3 ? "£2.0M unlocked in Year 2!" : "Northgate's Year 1 blocked interest"}
                </div>
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 44, fontWeight: 900, color: C.ink }}>
                £{locker1Balance}M
              </div>
            </div>
          </div>

          {/* Year 2 Reactivation Demonstration */}
          {y2In > 0.01 && (
            <div
              style={{
                padding: "18px 22px",
                borderRadius: 14,
                backgroundColor: reactT > 0.3 ? C.forestSoft : C.card,
                border: `2px solid ${reactT > 0.3 ? C.forest : C.border}`,
                opacity: y2In,
                transform: `translateY(${interpolate(y2In, [0, 1], [14, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: C.forest }}>
                YEAR 2 BOOM: £20M EBITDA → £6M CAP · £4M INTEREST
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: C.ink, marginTop: 8 }}>
                £2.0M spare headroom →{" "}
                <span style={{ color: C.forest }}>
                  {reactT > 0.3 ? "REACTIVATES £2.0M ✓" : "waiting to reactivate..."}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* LOCKER 02: UNUSED INTEREST ALLOWANCE (5-YEAR CLOCK) */}
        <div
          style={{
            flex: 1,
            backgroundColor: C.card,
            border: `3px solid ${focusLocker2 ? C.brass : C.border}`,
            borderRadius: 20,
            padding: "32px 34px",
            boxShadow: focusLocker2 ? "8px 8px 0 rgba(217,119,6,0.16)" : "none",
            opacity: 0.32 + l2In * 0.68,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 22,
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: C.brass,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                LOCKER 02
              </span>
              {fiveIn > 0.05 && (
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 99,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 900,
                    opacity: fiveIn,
                    transform: `scale(${(0.9 + fiveIn * 0.1).toFixed(3)})`,
                  }}
                >
                  ⏱ STRICT 5-YEAR EXPIRY
                </span>
              )}
            </div>

            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 34,
                fontWeight: 800,
                color: C.ink,
                marginTop: 14,
              }}
            >
              Unused Interest Allowance
            </div>

            <div style={{ fontSize: 20, color: C.muted, marginTop: 14, lineHeight: 1.45 }}>
              When your 30% cap is larger than your actual interest bill, the leftover headroom can
              cushion a heavier debt year later.
            </div>
          </div>

          {/* Mandatory Filing Rule */}
          {repIn > 0.01 && (
            <div
              style={{
                padding: "18px 22px",
                borderRadius: 14,
                backgroundColor: C.brassSoft,
                border: `2.5px solid ${C.brass}`,
                opacity: repIn,
                transform: `translateY(${interpolate(repIn, [0, 1], [14, 0]).toFixed(1)}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 900, color: C.brass }}>
                DON'T MISS THIS HMRC REQUIREMENT
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: C.ink, marginTop: 6 }}>
                You must appoint a <strong>Reporting Company</strong> and file a CIR return to bank
                unused allowance for 5 years.
              </div>
            </div>
          )}
        </div>
      </div>
    </MarginalStage>
  );
};
