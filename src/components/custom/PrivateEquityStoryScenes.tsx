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

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function trig(
  wordTimings: WordTiming[] | undefined,
  keyword: string,
  fps: number,
  fallbackSec: number,
  leadSec = 0.18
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
        top: 104,
        left: 96,
        right: 96,
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: FONT_DISPLAY,
          fontSize: 50,
          fontWeight: 800,
          letterSpacing: "-0.025em",
          color: C.ink,
          lineHeight: 1.1,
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
        top: 224,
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
 * Charming, minimalist Economist-style Atlas Bakery storefront + Baker mascot.
 * Reacts calmly to debt load (smiling when healthy, worried when burdened).
 */
const AtlasBakeryMascot: React.FC<{
  valueLabel: string;
  debtLabel?: string;
  mood?: "happy" | "worried";
  scale?: number;
  roofDebtBadge?: string;
  roofDebtProgress?: number; // 0..1 drops onto roof cleanly
}> = ({
  valueLabel,
  debtLabel,
  mood = "happy",
  scale = 1,
  roofDebtBadge,
  roofDebtProgress = 0,
}) => {
  const dropY = interpolate(roofDebtProgress, [0, 1], [-115, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roofSquash =
    roofDebtProgress > 0.75 && roofDebtProgress < 0.99
      ? 1 - Math.sin(((roofDebtProgress - 0.75) / 0.24) * Math.PI) * 0.035
      : 1;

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
      {/* Heavy Debt Crate dropping directly onto Atlas Bakery's roof */}
      {roofDebtBadge && roofDebtProgress > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: -82,
            zIndex: 10,
            opacity: Math.min(1, roofDebtProgress * 1.8),
            transform: `translateY(${dropY.toFixed(1)}px)`,
            backgroundColor: C.oxblood,
            color: "#FFFDF9",
            border: `3px solid ${C.ink}`,
            borderRadius: 12,
            padding: "12px 24px",
            boxShadow: "5px 5px 0 rgba(20,20,20,0.22)",
            textAlign: "center",
            minWidth: 230,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.1em",
              opacity: 0.85,
            }}
          >
            DEBT ATTACHED TO ATLAS
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 28,
              fontWeight: 900,
              marginTop: 2,
            }}
          >
            {roofDebtBadge}
          </div>
        </div>
      )}

      {/* Storefront + Baker SVG */}
      <svg
        width="340"
        height="270"
        viewBox="0 0 340 270"
        style={{
          overflow: "visible",
          transform: `scaleY(${roofSquash.toFixed(4)})`,
          transformOrigin: "50% 95%",
        }}
      >
        {/* Ground shadow */}
        <ellipse cx="170" cy="254" rx="146" ry="11" fill="rgba(20,20,20,0.09)" />

        {/* Storefront Body */}
        <rect
          x="48"
          y="88"
          width="216"
          height="162"
          rx="8"
          fill={C.card}
          stroke={C.ink}
          strokeWidth="3.5"
        />

        {/* Roof Parapet + Brass Signboard */}
        <rect
          x="40"
          y="48"
          width="232"
          height="46"
          rx="6"
          fill={C.forest}
          stroke={C.ink}
          strokeWidth="3.5"
        />
        {/* Golden Croissant Emblem on top center */}
        <g transform="translate(156, 30)">
          <circle
            cx="0"
            cy="0"
            r="22"
            fill={C.brassLight}
            stroke={C.ink}
            strokeWidth="3"
          />
          <path
            d="M -12 4 C -9 -8, 9 -8, 12 4 C 8 9, -8 9, -12 4 Z"
            fill="#FDE68A"
            stroke={C.ink}
            strokeWidth="2.2"
          />
          <path
            d="M -5 -3 L -3 6 M 5 -3 L 3 6"
            stroke={C.ink}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
        <text
          x="156"
          y="78"
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontSize="17"
          fontWeight="900"
          letterSpacing="2"
          fill="#F7F3EA"
        >
          ATLAS BAKERY
        </text>

        {/* Striped Awning */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={48 + i * 36}
            y={94}
            width="36"
            height="24"
            fill={i % 2 === 0 ? C.forest : C.brassLight}
            stroke={C.ink}
            strokeWidth="2.2"
          />
        ))}

        {/* Warm Bakery Window */}
        <rect
          x="68"
          y="138"
          width="104"
          height="78"
          rx="6"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="3"
        />
        {/* Loaves inside window */}
        <ellipse
          cx="98"
          cy="196"
          rx="18"
          ry="11"
          fill={C.brass}
          stroke={C.ink}
          strokeWidth="2.2"
        />
        <ellipse
          cx="140"
          cy="196"
          rx="18"
          ry="11"
          fill={C.brass}
          stroke={C.ink}
          strokeWidth="2.2"
        />
        <line x1="68" y1="206" x2="172" y2="206" stroke={C.ink} strokeWidth="2.5" />

        {/* Arched Wooden Door */}
        <path
          d="M 192 250 L 192 156 C 192 140, 242 140, 242 156 L 242 250 Z"
          fill={C.brass}
          stroke={C.ink}
          strokeWidth="3"
        />
        <rect
          x="202"
          y="160"
          width="30"
          height="32"
          rx="4"
          fill="#FEF3C7"
          stroke={C.ink}
          strokeWidth="2.2"
        />
        <circle cx="233" cy="208" r="3.5" fill={C.ink} />

        {/* Friendly Baker Mascot standing beside storefront */}
        <g transform="translate(292, 168)">
          {/* Chef Toque Hat */}
          <path
            d="M -18 -24 C -24 -42, -8 -52, 0 -46 C 8 -52, 24 -42, 18 -24 Z"
            fill="#FFFFFF"
            stroke={C.ink}
            strokeWidth="2.8"
          />
          <rect
            x="-17"
            y="-26"
            width="34"
            height="10"
            rx="2"
            fill="#FFFFFF"
            stroke={C.ink}
            strokeWidth="2.5"
          />
          {/* Head */}
          <circle
            cx="0"
            cy="-2"
            r="20"
            fill="#F5D0A9"
            stroke={C.ink}
            strokeWidth="2.8"
          />
          {/* Eyes */}
          <circle cx="-7" cy="-5" r="2.6" fill={C.ink} />
          <circle cx="7" cy="-5" r="2.6" fill={C.ink} />
          {/* Mouth reacts to mood */}
          {mood === "happy" ? (
            <path
              d="M -7 4 Q 0 11 7 4"
              fill="none"
              stroke={C.ink}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : (
            <>
              <ellipse
                cx="0"
                cy="7"
                rx="4.5"
                ry="5.5"
                fill={C.ink}
              />
              {/* Tiny worry sweat drop */}
              <path
                d="M 22 -14 C 22 -14, 27 -6, 22 -3 C 17 -6, 22 -14, 22 -14 Z"
                fill="#60A5FA"
                stroke={C.ink}
                strokeWidth="1.6"
              />
            </>
          )}
          {/* Body + White Apron */}
          <rect
            x="-20"
            y="18"
            width="40"
            height="54"
            rx="10"
            fill={C.forest}
            stroke={C.ink}
            strokeWidth="2.8"
          />
          <rect
            x="-13"
            y="26"
            width="26"
            height="46"
            rx="4"
            fill="#FFFFFF"
            stroke={C.ink}
            strokeWidth="2"
          />
          {/* Feet */}
          <rect x="-15" y="72" width="11" height="10" rx="3" fill={C.ink} />
          <rect x="4" y="72" width="11" height="10" rx="3" fill={C.ink} />
        </g>
      </svg>

      {/* Clean Value & Debt Pill Strip right underneath mascot */}
      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
        <div
          style={{
            padding: "8px 18px",
            borderRadius: 10,
            backgroundColor: C.forest,
            color: "#F7F3EA",
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 800,
            border: `2px solid ${C.ink}`,
          }}
        >
          {valueLabel}
        </div>
        {debtLabel && (
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor:
                mood === "worried" ? C.oxblood : C.paperWarm,
              color: mood === "worried" ? "#FFFDF9" : C.muted,
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              border: `2px solid ${C.ink}`,
            }}
          >
            {debtLabel}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SCENE 1: AtlasLboStoryScene ("pe-atlas-lbo")
// Word-synced 5-beat walkthrough of buying Atlas Bakery ($100M) with 80% debt
// ============================================================================

export const AtlasLboStoryScene: React.FC<SceneProps> = ({
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact word-synced triggers (with safe fallbacks matching Bennett's Act 2 MP3)
  const fMeet = trig(wordTimings, "atlas bakery", fps, 5.4, 0.3);
  const fCash = trig(wordTimings, "cash", fps, 11.1, 0.25);
  const fCashSell = trig(wordTimings, "hundred twenty", fps, 14.0, 0.2);
  const fCashReturn = trig(wordTimings, "twenty percent", fps, 16.5, 0.2);

  const fPeMode = trig(wordTimings, "private equity", fps, 19.3, 0.35);
  const fPeCash = trig(wordTimings, "twenty million", fps, 22.4, 0.25);
  const fPeLoan = trig(wordTimings, "eighty million", fps, 25.6, 0.25);

  const fTrick = trig(wordTimings, "trick", fps, 28.6, 0.25);
  const fNotYourName = trig(wordTimings, "own name", fps, 33.0, 0.4);
  const fAttach = trig(wordTimings, "attach", fps, 36.2, 0.25);

  const fPeSell = trig(wordTimings, "exact same", fps, 43.0, 0.25);
  const fPayLoan = trig(wordTimings, "pay off", fps, 46.0, 0.25);
  const fKeep40 = trig(wordTimings, "forty million", fps, 48.6, 0.25);
  const fCompare = trig(wordTimings, "jumped", fps, 54.0, 0.35);

  // Beat phases
  const isPeMode = frame >= fPeMode;
  const isPayoff = frame >= fPeSell;

  const meetSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 115 },
  });
  const meetPulse =
    frame >= fMeet && frame < fMeet + 18
      ? 1 + Math.sin(((frame - fMeet) / 18) * Math.PI) * 0.035
      : 1;

  const cashIn =
    !isPeMode && frame >= fCash
      ? spring({ frame: frame - fCash, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const cashSellT =
    !isPeMode && frame >= fCashSell
      ? clamp01((frame - fCashSell) / 14)
      : 0;
  const cashRetIn =
    !isPeMode && frame >= fCashReturn
      ? spring({ frame: frame - fCashReturn, fps, config: { damping: 14, stiffness: 150 } })
      : 0;

  const peCashIn =
    isPeMode && frame >= fPeCash
      ? spring({ frame: frame - fPeCash, fps, config: { damping: 15, stiffness: 135 } })
      : 0;
  const peLoanIn =
    isPeMode && frame >= fPeLoan
      ? spring({ frame: frame - fPeLoan, fps, config: { damping: 15, stiffness: 135 } })
      : 0;

  const notYoursIn =
    isPeMode && frame >= fNotYourName && frame < fPeSell
      ? spring({ frame: frame - fNotYourName, fps, config: { damping: 14, stiffness: 160 } })
      : 0;

  const attachT =
    isPeMode && frame >= fAttach
      ? interpolate(frame, [fAttach, fAttach + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const payLoanT =
    isPayoff && frame >= fPayLoan
      ? interpolate(frame, [fPayLoan, fPayLoan + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const keep40In =
    isPayoff && frame >= fKeep40
      ? spring({ frame: frame - fKeep40, fps, config: { damping: 13, stiffness: 155 } })
      : 0;

  const compareIn =
    isPayoff && frame >= fCompare
      ? spring({ frame: frame - fCompare, fps, config: { damping: 14, stiffness: 140 } })
      : 0;

  // Dynamic headline & subline so the viewer ALWAYS knows the exact stage
  const headline = isPayoff
    ? "Same $20M Gain — 5× Bigger Return"
    : frame >= fTrick
    ? "The Trick: Attach the Debt to Atlas Bakery"
    : isPeMode
    ? "Now Watch the Private Equity Version"
    : frame >= fCash
    ? "First: Buying Atlas Bakery With Cash"
    : "Meet Atlas Bakery — A Healthy $100M Business";

  const subline = isPayoff
    ? "Atlas sells for $120M → bank loan is paid off → $20M equity doubles to $40M"
    : frame >= fTrick
    ? "The $80M loan sits on the bakery's books — not the private equity firm's"
    : isPeMode
    ? "Put down just $20M cash — borrow the other $80M from banks"
    : frame >= fCash
    ? "Pay $100M cash, sell 5 years later for $120M = solid 20% profit"
    : "Debt-free, profitable, and worth $100 million";

  const currentAtlasVal = isPayoff
    ? Math.round(100 + 20 * clamp01((frame - fPeSell) / 14))
    : Math.round(100 + 20 * cashSellT);

  const roofProgress =
    attachT > 0 ? attachT * (1 - payLoanT) : 0;
  const atlasWorried = attachT > 0.5 && payLoanT < 0.7;

  return (
    <MarginalStage
      chapter="02 · MOVE 01 · THE LEVERAGED BUYOUT"
      headline={headline}
      subline={subline}
    >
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
        {/* Main 3-Column Stage: Left (Buyer), Center (Atlas Bakery), Right (Bank) */}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 32,
          }}
        >
          {/* LEFT CARD: Normal Cash Buyer OR Private Equity Firm */}
          <div
            style={{
              width: 390,
              minHeight: 280,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {!isPeMode && cashIn > 0.01 && (
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.card,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 16,
                  padding: "28px 30px",
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                  opacity: cashIn,
                  transform: `translateX(${interpolate(cashIn, [0, 1], [-28, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: C.muted,
                  }}
                >
                  ALL-CASH BUYER
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 48,
                    fontWeight: 900,
                    color: C.ink,
                    marginTop: 8,
                  }}
                >
                  $100M Cash
                </div>
                <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
                  Pays the entire $100M purchase price out of pocket.
                </div>

                {cashRetIn > 0.01 && (
                  <div
                    style={{
                      marginTop: 22,
                      padding: "12px 18px",
                      borderRadius: 10,
                      backgroundColor: C.forestSoft,
                      border: `2px solid ${C.forest}`,
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                      color: C.forest,
                      opacity: cashRetIn,
                      transform: `scale(${interpolate(cashRetIn, [0, 1], [0.9, 1]).toFixed(3)})`,
                    }}
                  >
                    +$20M PROFIT · 20% RETURN
                  </div>
                )}
              </div>
            )}

            {isPeMode && peCashIn > 0.01 && (
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.card,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 16,
                  padding: "28px 30px",
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                  opacity: peCashIn,
                  transform: `translateX(${interpolate(peCashIn, [0, 1], [-28, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: C.forest,
                  }}
                >
                  PRIVATE EQUITY FIRM
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 48,
                    fontWeight: 900,
                    color: C.forest,
                    marginTop: 8,
                  }}
                >
                  $20M Cash
                </div>
                <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
                  Only 20% of the price comes from the firm's own money.
                </div>

                {notYoursIn > 0.01 && (
                  <div
                    style={{
                      marginTop: 20,
                      padding: "10px 16px",
                      borderRadius: 10,
                      backgroundColor: C.paperWarm,
                      border: `2px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      color: C.ink,
                      opacity: notYoursIn,
                    }}
                  >
                    ✕ LOAN NOT IN BUYER'S NAME
                  </div>
                )}

                {keep40In > 0.01 && (
                  <div
                    style={{
                      marginTop: 20,
                      padding: "14px 18px",
                      borderRadius: 10,
                      backgroundColor: C.forest,
                      color: "#F7F3EA",
                      border: `2px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                      opacity: keep40In,
                      transform: `scale(${interpolate(keep40In, [0, 1], [0.9, 1]).toFixed(3)})`,
                    }}
                  >
                    KEEPS $40M · 100% RETURN
                  </div>
                )}
              </div>
            )}
          </div>

          {/* CENTER HERO: ATLAS BAKERY STOREFRONT + BAKER MASCOT */}
          <div
            style={{
              opacity: meetSpring,
              transform: `translateY(${interpolate(meetSpring, [0, 1], [28, 0]).toFixed(1)}px)`,
            }}
          >
            <AtlasBakeryMascot
              valueLabel={`VALUE: $${currentAtlasVal}M`}
              debtLabel={
                payLoanT > 0.7
                  ? "LOAN PAID OFF"
                  : attachT > 0.4
                  ? "DEBT: $80M"
                  : "DEBT: $0"
              }
              mood={atlasWorried ? "worried" : "happy"}
              scale={1.06 * meetPulse}
              roofDebtBadge="$80M LOAN"
              roofDebtProgress={roofProgress}
            />
          </div>

          {/* RIGHT CARD: BANK LENDER ($80M Loan) */}
          <div
            style={{
              width: 390,
              minHeight: 280,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {isPeMode && peLoanIn > 0.01 && (
              <div
                style={{
                  width: "100%",
                  backgroundColor: C.card,
                  border: `2.5px solid ${payLoanT > 0.6 ? C.forest : C.oxblood}`,
                  borderRadius: 16,
                  padding: "28px 30px",
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                  opacity: peLoanIn * (attachT > 0.7 && payLoanT < 0.2 ? 0.62 : 1),
                  transform: `translateX(${interpolate(peLoanIn, [0, 1], [28, 0]).toFixed(1)}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: payLoanT > 0.6 ? C.forest : C.oxblood,
                  }}
                >
                  BANK LENDERS
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 48,
                    fontWeight: 900,
                    color: payLoanT > 0.6 ? C.forest : C.oxblood,
                    marginTop: 8,
                  }}
                >
                  $80M Loan
                </div>
                <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
                  {payLoanT > 0.6
                    ? "Repaid in full out of the $120M sale proceeds."
                    : attachT > 0.4
                    ? "Legally attached to Atlas Bakery — repaid from bakery profits."
                    : "80% of the purchase price financed by banks."}
                </div>

                {payLoanT > 0.5 && (
                  <div
                    style={{
                      marginTop: 18,
                      padding: "10px 16px",
                      borderRadius: 10,
                      backgroundColor: C.forestSoft,
                      border: `2px solid ${C.forest}`,
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 900,
                      color: C.forest,
                    }}
                  >
                    ✓ $80M REPAID TO BANK
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Clean Return Comparison Strip (pops on "jumped from 20% to 100%") */}
        <div
          style={{
            width: "100%",
            maxWidth: 1180,
            height: 112,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {compareIn > 0.01 && (
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: 24,
                opacity: compareIn,
                transform: `translateY(${interpolate(compareIn, [0, 1], [20, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  flex: 1,
                  backgroundColor: C.card,
                  border: `2px solid ${C.border}`,
                  borderRadius: 14,
                  padding: "16px 26px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.muted }}>
                    ALL-CASH BUYER ($100M IN)
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      width: 240,
                      height: 14,
                      borderRadius: 99,
                      backgroundColor: C.paperWarm,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: "20%",
                        height: "100%",
                        backgroundColor: C.muted,
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 38,
                    fontWeight: 900,
                    color: C.muted,
                  }}
                >
                  +20%
                </div>
              </div>

              <div
                style={{
                  flex: 1.25,
                  backgroundColor: C.forest,
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 14,
                  padding: "16px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "6px 6px 0 rgba(20,20,20,0.14)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 800,
                      color: C.brassLight,
                      letterSpacing: "0.08em",
                    }}
                  >
                    PRIVATE EQUITY BUYER ($20M IN → $40M OUT)
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      width: 340,
                      height: 14,
                      borderRadius: 99,
                      backgroundColor: "rgba(255,255,255,0.18)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${(compareIn * 100).toFixed(0)}%`,
                        height: "100%",
                        backgroundColor: C.brassLight,
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#F7F3EA",
                  }}
                >
                  +100%
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </MarginalStage>
  );
};

// ============================================================================
// SCENE 2: AtlasTaxShieldScene ("pe-atlas-tax")
// Visual 10-block profit slicer showing $2.5M tax vs $1.0M tax on Bennett's words
// ============================================================================

export const AtlasTaxShieldScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fAtlas10 = trig(wordTimings, "atlas bakery", fps, 12.5, 0.35);
  const fTax25 = trig(wordTimings, "twenty-five", fps, 19.8, 0.2);
  const fSend25 = trig(wordTimings, "two point five", fps, 22.8, 0.25);

  const fRightOpen = trig(wordTimings, "eighty-million", fps, 28.0, 0.4);
  const fInterest6 = trig(wordTimings, "six million", fps, 32.5, 0.25);
  const fDeduct = trig(wordTimings, "deductible", fps, 38.7, 0.25);
  const fDrop4 = trig(wordTimings, "four million", fps, 47.0, 0.45);
  const fTax1 = trig(wordTimings, "one million", fps, 50.4, 0.3);
  const fSubsidy = trig(wordTimings, "one-point-five", fps, 57.0, 0.6);

  const leftIn =
    frame >= fAtlas10
      ? spring({ frame: frame - fAtlas10, fps, config: { damping: 16, stiffness: 120 } })
      : 0;
  const leftTaxT =
    frame >= fSend25
      ? interpolate(frame, [fSend25, fSend25 + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const rightIn =
    frame >= fRightOpen
      ? spring({ frame: frame - fRightOpen, fps, config: { damping: 16, stiffness: 120 } })
      : 0;
  const interest6T =
    frame >= fInterest6
      ? interpolate(frame, [fInterest6, fInterest6 + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const deductIn =
    frame >= fDeduct
      ? spring({ frame: frame - fDeduct, fps, config: { damping: 13, stiffness: 160 } })
      : 0;
  const rightTaxT =
    frame >= fTax1
      ? interpolate(frame, [fTax1, fTax1 + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const subsidyIn =
    frame >= fSubsidy
      ? spring({ frame: frame - fSubsidy, fps, config: { damping: 13, stiffness: 150 } })
      : 0;

  // Before Atlas enters (~0..12s), animate two crisp rule cards synced to Bennett's setup
  const showIntroOnly = frame < fAtlas10;
  const fRule1 = 10;
  const fRule2 = trig(wordTimings, "corporate tax", fps, 6.5, 0.35);
  const introIn = spring({ frame, fps, config: { damping: 16 } });
  const rule1In =
    frame >= fRule1
      ? spring({ frame: frame - fRule1, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const rule2In =
    frame >= fRule2
      ? spring({ frame: frame - fRule2, fps, config: { damping: 14, stiffness: 140 } })
      : 0;

  const headline = showIntroOnly
    ? "Why Tax Law Rewards Loading Up on Debt"
    : frame >= fSubsidy
    ? "Taxpayers Quietly Subsidize the Buyout Loan"
    : frame >= fRightOpen
    ? "Interest Is Tax-Deductible — So Taxes Shrink"
    : "Watch Where $10M of Atlas Bakery Profit Goes";

  const subline = showIntroOnly
    ? "Move 02 · The Interest Tax Shield"
    : frame >= fSubsidy
    ? "Same $10M operating profit · $1.5M less tax paid every single year"
    : frame >= fRightOpen
    ? "Each block = $1M of operating profit · 25% corporate tax rate"
    : "Each block = $1M of operating profit · 25% corporate tax rate";

  // Renders 10 crisp $1M blocks cleanly (supports exact 50/50 split for $2.5M)
  const renderBlockBar = (
    blocks: { bg: string; label?: string; dim?: boolean }[]
  ) => (
    <div style={{ display: "flex", gap: 6, width: "100%", height: 58 }}>
      {blocks.map((b, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            borderRadius: 7,
            background: b.bg,
            border: `2px solid ${C.ink}`,
            opacity: b.dim ? 0.35 : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 900,
            color: "#FFFDF9",
          }}
        >
          {b.label ?? "$1M"}
        </div>
      ))}
    </div>
  );

  // Left 10 blocks: top 2.5 turn oxblood when 25% tax hits (indices 8,9 solid red + index 7 exact 50/50 split)
  const leftBlocks = Array.from({ length: 10 }, (_, i) => {
    const isTaxed = frame >= fTax25 && i >= 8;
    const isHalf = frame >= fTax25 && i === 7;
    return {
      bg: isTaxed
        ? C.oxblood
        : isHalf
        ? `linear-gradient(90deg, ${C.forest} 50%, ${C.oxblood} 50%)`
        : C.forest,
      dim: false,
    };
  });

  // Right 10 blocks: first 6 turn brass on $6M interest; remaining 4 stay green, then last 1 turns oxblood on $1M tax
  const rightBlocks = Array.from({ length: 10 }, (_, i) => {
    if (interest6T > 0.35 && i < 6) {
      return { bg: C.brass, dim: frame >= fDrop4 };
    }
    if (rightTaxT > 0.35 && i === 9) {
      return { bg: C.oxblood, dim: false };
    }
    return { bg: C.forest, dim: false };
  });

  return (
    <MarginalStage
      chapter="03 · MOVE 02 · THE INTEREST TAX SHIELD"
      headline={headline}
      subline={subline}
    >
      {showIntroOnly ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            width: "100%",
            maxWidth: 1120,
            opacity: introIn,
            transform: `translateY(${interpolate(introIn, [0, 1], [22, 0]).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: C.brass,
            }}
          >
            ONE QUIRK IN THE CORPORATE TAX CODE
          </div>

          <div style={{ display: "flex", gap: 32, width: "100%" }}>
            {/* Rule 1: Loan Interest */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${C.forest}`,
                borderRadius: 18,
                padding: "36px 38px",
                boxShadow: "7px 7px 0 rgba(15,61,46,0.12)",
                opacity: rule1In,
                transform: `translateY(${interpolate(rule1In, [0, 1], [18, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: C.forest,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  marginBottom: 16,
                }}
              >
                ✓ TAX-DEDUCTIBLE
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 38,
                  fontWeight: 800,
                  color: C.ink,
                  lineHeight: 1.2,
                }}
              >
                Paying Loan Interest
              </div>
              <div style={{ fontSize: 21, color: C.muted, marginTop: 10 }}>
                Subtracted BEFORE corporate taxes are calculated — shrinks the tax bill.
              </div>
            </div>

            {/* Rule 2: Equity / Dividends */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${C.oxblood}`,
                borderRadius: 18,
                padding: "36px 38px",
                boxShadow: "7px 7px 0 rgba(185,28,28,0.10)",
                opacity: rule2In,
                transform: `translateY(${interpolate(rule2In, [0, 1], [18, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "6px 14px",
                  borderRadius: 8,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  marginBottom: 16,
                }}
              >
                ✕ FULLY TAXED
              </div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 38,
                  fontWeight: 800,
                  color: C.ink,
                  lineHeight: 1.2,
                }}
              >
                Paying Cash Owners
              </div>
              <div style={{ fontSize: 21, color: C.muted, marginTop: 10 }}>
                Debt-free companies pay full corporate tax on every dollar of profit.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          {/* Two Clean Side-by-Side Visual Profit Slicers */}
          <div style={{ display: "flex", gap: 36, alignItems: "stretch" }}>
            {/* LEFT PANEL: DEBT-FREE ATLAS BAKERY */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${C.ink}`,
                borderRadius: 18,
                padding: "32px 34px",
                boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 26,
                opacity: leftIn * (rightIn > 0.4 && subsidyIn < 0.2 ? 0.65 : 1),
                transform: `translateY(${interpolate(leftIn, [0, 1], [24, 0]).toFixed(1)}px)`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 18,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 800,
                        color: C.muted,
                        letterSpacing: "0.09em",
                      }}
                    >
                      SCENARIO A · NO LOAN
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 32,
                        fontWeight: 800,
                        color: C.ink,
                      }}
                    >
                      Debt-Free Atlas Bakery
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 99,
                      backgroundColor: C.paperWarm,
                      border: `1.5px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 800,
                    }}
                  >
                    DEBT: $0
                  </div>
                </div>

                {/* 10 x $1M Profit Blocks */}
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 800,
                    color: C.muted,
                    marginBottom: 8,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>OPERATING PROFIT</span>
                  <span style={{ color: C.forest }}>$10.0M (ALL TAXABLE)</span>
                </div>
                {renderBlockBar(leftBlocks)}

                {/* Math Breakdown Rows */}
                <div
                  style={{
                    marginTop: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    fontSize: 21,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: C.muted }}>Bank Interest Paid</span>
                    <span style={{ fontFamily: FONT_MONO, fontWeight: 700 }}>$0.0M</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: C.muted }}>Taxable Profit (× 25%)</span>
                    <span style={{ fontFamily: FONT_MONO, fontWeight: 800, color: C.ink }}>
                      $10.0M
                    </span>
                  </div>
                </div>
              </div>

              {/* Government Tax Tray */}
              <div
                style={{
                  marginTop: 18,
                  padding: "18px 22px",
                  borderRadius: 12,
                  backgroundColor: leftTaxT > 0.1 ? C.oxbloodSoft : C.paperWarm,
                  border: `2.5px solid ${leftTaxT > 0.1 ? C.oxblood : C.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: 0.35 + leftTaxT * 0.65,
                  transform: `scale(${(0.96 + leftTaxT * 0.04).toFixed(3)})`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 800,
                      color: C.oxblood,
                      letterSpacing: "0.08em",
                    }}
                  >
                    SENT TO GOVERNMENT
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: C.ink }}>
                    Corporate Tax Bill (25%)
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 900,
                    color: C.oxblood,
                  }}
                >
                  $2.5M
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: LEVERAGED ATLAS BAKERY */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `2.5px solid ${C.forest}`,
                borderRadius: 18,
                padding: "32px 34px",
                boxShadow: "7px 7px 0 rgba(15,61,46,0.14)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 26,
                opacity: rightIn,
                transform: `translateY(${interpolate(rightIn, [0, 1], [28, 0]).toFixed(1)}px)`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 18,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 800,
                        color: C.forest,
                        letterSpacing: "0.09em",
                      }}
                    >
                      SCENARIO B · PRIVATE EQUITY LBO
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 32,
                        fontWeight: 800,
                        color: C.ink,
                      }}
                    >
                      Leveraged Atlas Bakery
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 99,
                      backgroundColor: C.oxblood,
                      color: "#FFFDF9",
                      border: `1.5px solid ${C.ink}`,
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 800,
                    }}
                  >
                    $80M DEBT
                  </div>
                </div>

                {/* 10 x $1M Profit Blocks — 6 turn brass (deductible interest!), 4 stay taxable */}
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 800,
                    color: C.muted,
                    marginBottom: 8,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>
                    {interest6T > 0.35
                      ? "$6M INTEREST (DEDUCTED)"
                      : "OPERATING PROFIT"}
                  </span>
                  <span style={{ color: C.forest }}>
                    {frame >= fDrop4 ? "ONLY $4.0M TAXABLE" : "$10.0M TOTAL"}
                  </span>
                </div>
                {renderBlockBar(rightBlocks)}

                {/* Live Step-by-Step Deductions */}
                <div
                  style={{
                    marginTop: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    fontSize: 21,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      opacity: 0.25 + interest6T * 0.75,
                    }}
                  >
                    <span style={{ color: C.brass, fontWeight: 700 }}>
                      Bank Interest Paid
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      {deductIn > 0.05 && (
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: 6,
                            backgroundColor: C.forest,
                            color: "#FFFDF9",
                            fontFamily: FONT_MONO,
                            fontSize: 13,
                            fontWeight: 800,
                            opacity: deductIn,
                          }}
                        >
                          ✓ TAX-DEDUCTIBLE
                        </span>
                      )}
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontWeight: 800,
                          color: C.brass,
                        }}
                      >
                        −$6.0M
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      opacity: frame >= fDrop4 ? 1 : 0.3,
                    }}
                  >
                    <span style={{ color: C.ink, fontWeight: 700 }}>
                      Remaining Taxable Profit
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontWeight: 900,
                        color: C.forest,
                      }}
                    >
                      $4.0M
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Government Tax Tray (Only $1.0M!) */}
              <div
                style={{
                  marginTop: 18,
                  padding: "18px 22px",
                  borderRadius: 12,
                  backgroundColor: rightTaxT > 0.1 ? C.forestSoft : C.paperWarm,
                  border: `2.5px solid ${rightTaxT > 0.1 ? C.forest : C.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: 0.3 + rightTaxT * 0.7,
                  transform: `scale(${(0.96 + rightTaxT * 0.04).toFixed(3)})`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 800,
                      color: C.forest,
                      letterSpacing: "0.08em",
                    }}
                  >
                    SENT TO GOVERNMENT
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: C.ink }}>
                    Corporate Tax Bill (25% of $4M)
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 900,
                    color: C.forest,
                  }}
                >
                  $1.0M
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Taxpayer Subsidy Payoff Bar */}
          <div style={{ height: 84, display: "flex", justifyContent: "center", alignItems: "center" }}>
            {subsidyIn > 0.01 && (
              <div
                style={{
                  padding: "16px 38px",
                  borderRadius: 14,
                  backgroundColor: C.brass,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  boxShadow: "6px 6px 0 rgba(20,20,20,0.15)",
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                  opacity: subsidyIn,
                  transform: `translateY(${interpolate(subsidyIn, [0, 1], [18, 0]).toFixed(1)}px)`,
                }}
              >
                $2.5M → $1.0M · AUTOMATIC $1.5M/YR TAX SUBSIDY
              </div>
            )}
          </div>
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// SCENE 3: AtlasExtractionScene ("pe-atlas-extraction")
// Part A: Red Lobster Sale-Leaseback ($0 Rent -> $1.5B Cash -> $200M/yr Rent)
// Part B: Atlas Bakery Dividend Recap ($20M At Risk -> -$15M -> -$5M -> $0!)
// ============================================================================

export const AtlasExtractionScene: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Note: this scene runs as a child shot starting at "move three" (~22.3s of Act 4),
  // so rebased wordTimings start at 0.0s right at "move three"!
  const fOwned = trig(wordTimings, "zero rent", fps, 8.2, 0.35);
  const fSold = trig(wordTimings, "sold", fps, 12.0, 0.25);
  const fCash15 = trig(wordTimings, "one point five", fps, 15.3, 0.25);
  const fRent200 = trig(wordTimings, "two hundred", fps, 23.2, 0.35);

  const fDivMode = trig(wordTimings, "move four", fps, 29.1, 0.25);
  const fBorrow15 = trig(wordTimings, "fifteen million", fps, 37.8, 0.3);
  const fWireDiv = trig(wordTimings, "special dividend", fps, 42.2, 0.3);
  const fFees = trig(wordTimings, "management fees", fps, 44.3, 0.25);
  const fSafe = trig(wordTimings, "original stake", fps, 47.6, 0.3);

  const isDivMode = frame >= fDivMode;

  // Part A springs
  const stageIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const soldT =
    !isDivMode && frame >= fSold
      ? interpolate(frame, [fSold, fSold + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const cash15In =
    !isDivMode && frame >= fCash15
      ? spring({ frame: frame - fCash15, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const rent200In =
    !isDivMode && frame >= fRent200
      ? spring({ frame: frame - fRent200, fps, config: { damping: 12, stiffness: 170 } })
      : 0;

  // Part B springs
  const divModeIn = isDivMode
    ? spring({ frame: frame - fDivMode, fps, config: { damping: 15, stiffness: 130 } })
    : 0;
  const borrow15T =
    isDivMode && frame >= fBorrow15
      ? interpolate(frame, [fBorrow15, fBorrow15 + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const wire15T =
    isDivMode && frame >= fWireDiv
      ? interpolate(frame, [fWireDiv, fWireDiv + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const fees5T =
    isDivMode && frame >= fFees
      ? interpolate(frame, [fFees, fFees + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const safeIn =
    isDivMode && frame >= fSafe
      ? spring({ frame: frame - fSafe, fps, config: { damping: 13, stiffness: 150 } })
      : 0;

  const peAtRisk = Math.max(0, Math.round(20 - 15 * wire15T - 5 * fees5T));
  const atlasDebt = Math.round(80 + 15 * borrow15T);

  if (!isDivMode) {
    // PART A: RED LOBSTER SALE-LEASEBACK (Clean, minimal, 3 clear visual steps)
    return (
      <MarginalStage
        chapter="04 · MOVE 03 · THE SALE-LEASEBACK"
        headline={
          rent200In > 0.2
            ? "From $0 Rent to $200M/Year Rent Overnight"
            : soldT > 0.2
            ? "Owners Sold the Buildings for $1.5 Billion Cash"
            : "Move 03: The Sale-Leaseback (Red Lobster)"
        }
        subline="Selling the land under a restaurant turns a rent-free asset into a permanent lease bill"
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1360,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 36,
            opacity: stageIn,
            transform: `translateY(${interpolate(stageIn, [0, 1], [18, 0]).toFixed(1)}px)`,
          }}
        >
          {/* LEFT: PE BUYERS RECEIVE $1.5B CASH */}
          <div
            style={{
              width: 360,
              backgroundColor: C.card,
              border: `2.5px solid ${cash15In > 0.2 ? C.forest : C.border}`,
              borderRadius: 16,
              padding: "28px 30px",
              boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
              opacity: 0.35 + cash15In * 0.65,
              transform: `scale(${(0.95 + cash15In * 0.05).toFixed(3)})`,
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
              BUYOUT OWNERS RECEIVE
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 52,
                fontWeight: 900,
                color: C.forest,
                marginTop: 8,
              }}
            >
              +$1.5B
            </div>
            <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
              Upfront cash proceeds from selling Red Lobster's real estate.
            </div>
          </div>

          {/* CENTER: RED LOBSTER RESTAURANT BUILDING */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "relative",
            }}
          >
            {/* Ownership Tag Above Roof */}
            <div
              style={{
                marginBottom: 14,
                padding: "8px 18px",
                borderRadius: 99,
                backgroundColor: soldT > 0.4 ? C.brass : C.forest,
                color: "#FFFDF9",
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.08em",
                border: `2px solid ${C.ink}`,
              }}
            >
              {soldT > 0.4
                ? "NEW OWNER: REAL ESTATE INVESTOR"
                : "OWNED BY RED LOBSTER"}
            </div>

            {/* Minimalist Restaurant Building SVG */}
            <svg width="310" height="215" viewBox="0 0 310 215">
              <ellipse cx="155" cy="204" rx="135" ry="9" fill="rgba(20,20,20,0.09)" />
              <rect
                x="35"
                y="62"
                width="240"
                height="136"
                rx="8"
                fill={C.card}
                stroke={C.ink}
                strokeWidth="3.5"
              />
              <polygon
                points="22,64 155,14 288,64"
                fill={C.oxblood}
                stroke={C.ink}
                strokeWidth="3.5"
              />
              <rect
                x="62"
                y="42"
                width="186"
                height="32"
                rx="5"
                fill={C.ink}
              />
              <text
                x="155"
                y="64"
                textAnchor="middle"
                fontFamily={FONT_MONO}
                fontSize="16"
                fontWeight="900"
                letterSpacing="1.8"
                fill="#FFFDF9"
              >
                RED LOBSTER
              </text>
              <rect
                x="56"
                y="96"
                width="74"
                height="62"
                rx="5"
                fill="#FEF3C7"
                stroke={C.ink}
                strokeWidth="2.8"
              />
              <rect
                x="180"
                y="96"
                width="74"
                height="62"
                rx="5"
                fill="#FEF3C7"
                stroke={C.ink}
                strokeWidth="2.8"
              />
              <rect
                x="138"
                y="122"
                width="34"
                height="76"
                rx="3"
                fill={C.brass}
                stroke={C.ink}
                strokeWidth="2.8"
              />
            </svg>

            {/* Rent Status Pill Underneath */}
            <div
              style={{
                marginTop: 14,
                padding: "12px 26px",
                borderRadius: 12,
                backgroundColor: rent200In > 0.2 ? C.oxblood : C.forestSoft,
                color: rent200In > 0.2 ? "#FFFDF9" : C.forest,
                border: `2.5px solid ${rent200In > 0.2 ? C.ink : C.forest}`,
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 900,
                transform: `scale(${(frame >= fOwned ? 1.03 : 1) + rent200In * 0.05})`,
              }}
            >
              {rent200In > 0.2 ? "NEW RENT: $200M / YEAR" : "ANNUAL RENT: $0"}
            </div>
          </div>

          {/* RIGHT: 20-YEAR LEASE TRAP CARD */}
          <div
            style={{
              width: 360,
              backgroundColor: C.card,
              border: `2.5px solid ${rent200In > 0.2 ? C.oxblood : C.border}`,
              borderRadius: 16,
              padding: "28px 30px",
              boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
              opacity: 0.28 + rent200In * 0.72,
              transform: `scale(${(0.95 + rent200In * 0.05).toFixed(3)})`,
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
              LOCKED-IN LEASE OBLIGATION
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 46,
                fontWeight: 900,
                color: C.oxblood,
                marginTop: 8,
              }}
            >
              20-Yr Lease
            </div>
            <div style={{ fontSize: 19, color: C.muted, marginTop: 8 }}>
              Must pay $200M/year in rent on buildings it previously owned outright.
            </div>
          </div>
        </div>
      </MarginalStage>
    );
  }

  // PART B: ATLAS BAKERY DIVIDEND RECAPITALIZATION (Back to our friendly mascot!)
  return (
    <MarginalStage
      chapter="04 · MOVE 04 · THE DIVIDEND RECAP"
      headline={
        safeIn > 0.2
          ? "Original $20M Recovered — Zero Cash Left at Risk"
          : "Move 04: Borrow More Cash to Pay Yourself Back Early"
      }
      subline="Year 2: Atlas Bakery takes out a fresh $15M loan and wires it straight to its buyers"
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1360,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          opacity: divModeIn,
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: 36,
          }}
        >
          {/* LEFT: PE FIRM'S CASH AT RISK WALLET */}
          <div
            style={{
              width: 440,
              backgroundColor: peAtRisk === 0 ? C.forest : C.card,
              color: peAtRisk === 0 ? "#F7F3EA" : C.ink,
              border: `3px solid ${C.ink}`,
              borderRadius: 18,
              padding: "32px 34px",
              boxShadow: "8px 8px 0 rgba(20,20,20,0.12)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.09em",
                color: peAtRisk === 0 ? C.brassLight : C.muted,
              }}
            >
              PRIVATE EQUITY FIRM WALLET
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 64,
                fontWeight: 900,
                marginTop: 8,
                color: peAtRisk === 0 ? "#F7F3EA" : C.ink,
              }}
            >
              ${peAtRisk}M
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
                color: peAtRisk === 0 ? C.brassLight : C.oxblood,
                letterSpacing: "0.06em",
              }}
            >
              {peAtRisk === 0
                ? "✓ ORIGINAL $20M FULLY RECOVERED"
                : "ORIGINAL CASH STILL AT RISK"}
            </div>

            {/* Clean Step-by-Step Cash Return Ledger */}
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: `1.5px solid ${
                  peAtRisk === 0 ? "rgba(255,255,255,0.2)" : C.border
                }`,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontFamily: FONT_MONO,
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Started With (Year 0)</span>
                <span>$20M</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  opacity: 0.25 + wire15T * 0.75,
                  color: peAtRisk === 0 ? "#FDE68A" : C.forest,
                }}
              >
                <span>− Debt-Funded Special Dividend</span>
                <span>−$15M</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  opacity: 0.25 + fees5T * 0.75,
                  color: peAtRisk === 0 ? "#FDE68A" : C.forest,
                }}
              >
                <span>− Management & Advisory Fees</span>
                <span>−$5M</span>
              </div>
            </div>
          </div>

          {/* CENTER FLOW ARROW (lights up cleanly as $15M & $5M wire across) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: 0.35 + Math.max(wire15T, fees5T) * 0.65,
            }}
          >
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 99,
                backgroundColor: C.brass,
                color: "#FFFDF9",
                border: `2px solid ${C.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              {fees5T > 0.4
                ? "← $5M FEES"
                : wire15T > 0.2
                ? "← $15M DIVIDEND"
                : "← CASH FLOW"}
            </div>
            <svg width="120" height="24" viewBox="0 0 120 24">
              <line
                x1="112"
                y1="12"
                x2="14"
                y2="12"
                stroke={C.ink}
                strokeWidth="4"
                strokeDasharray="8 6"
              />
              <polygon points="4,12 20,4 20,20" fill={C.ink} />
            </svg>
          </div>

          {/* RIGHT: ATLAS BAKERY TAKING ON EXTRA $15M LOAN */}
          <AtlasBakeryMascot
            valueLabel="ATLAS BAKERY"
            debtLabel={`DEBT: $${atlasDebt}M`}
            mood="worried"
            scale={1.02}
            roofDebtBadge={borrow15T > 0.3 ? "$95M TOTAL DEBT" : "$80M LOAN"}
            roofDebtProgress={1}
          />
        </div>

        {/* Clean Bottom Verdict Pill */}
        {safeIn > 0.01 && (
          <div
            style={{
              padding: "14px 34px",
              borderRadius: 12,
              backgroundColor: C.ink,
              color: "#F7F3EA",
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.04em",
              opacity: safeIn,
              transform: `translateY(${interpolate(safeIn, [0, 1], [14, 0]).toFixed(1)}px)`,
            }}
          >
            BUYERS RECOVERED 100% EARLY · BANKRUPTCY STOPS BEING A DISASTER
          </div>
        )}
      </div>
    </MarginalStage>
  );
};
