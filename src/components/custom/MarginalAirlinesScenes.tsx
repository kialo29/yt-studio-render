import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";

const PAPER = "#F7F3EA";
const CARD_BG = "#FFFFFF";
const INK = "#141414";
const MUTED = "#52525B";
const FOREST = "#0F3D2E";
const FOREST_LIGHT = "#14533E";
const FOREST_SOFT = "#E6F0EC";
const BRASS = "#D97706";
const BRASS_SOFT = "#FEF3C7";
const OXBLOOD = "#B91C1C";
const OXBLOOD_SOFT = "#FEE2E2";

const FONT_SERIF =
  "'Georgia', 'Iowan Old Style', 'Palatino Linotype', 'Times New Roman', serif";
const FONT_SANS =
  "'Inter', 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

export interface MarginalSceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

function useWordTrigger(
  wordTimings: WordTiming[] | undefined,
  keywords: string[],
  fallbackProgress: number,
  durationFrames: number
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let triggerFrame = Math.floor(fallbackProgress * durationFrames);

  if (wordTimings && wordTimings.length > 0) {
    const lowerTargets = keywords.map((k) => k.toLowerCase());
    const hit = wordTimings.find((w) => {
      const cleaned = w.text.toLowerCase().replace(/[^a-z0-9]/g, "");
      return lowerTargets.some((t) => cleaned === t || cleaned.includes(t));
    });
    if (hit) {
      triggerFrame = Math.max(0, Math.floor(hit.startSec * fps));
    }
  }

  const active = frame >= triggerFrame;
  const val = active
    ? spring({
        frame: frame - triggerFrame,
        fps,
        config: { damping: 16, stiffness: 130 },
      })
    : 0;
  return { val, active, triggerFrame, localFrame: Math.max(0, frame - triggerFrame) };
}

/** Shared responsive MARGINAL Broadsheet Stage (supports both 16:9 YouTube & 9:16 Shorts/TikTok) */
const MarginalStage: React.FC<{
  chapter: string;
  sectionNum: string;
  source?: string;
  children: React.ReactNode;
}> = ({ chapter, sectionNum, source, children }) => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;
  const virtualW = isVertical ? 1080 : 1920;
  const virtualH = isVertical ? 1920 : 1080;
  const scale = Math.min(width / virtualW, height / virtualH);

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: virtualW,
          height: virtualH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          fontFamily: FONT_SANS,
          color: INK,
        }}
      >
        {/* Subtle broadsheet fine ledger grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(20, 20, 20, 0.045) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(20, 20, 20, 0.045) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
          }}
        />

        {/* Top Editorial Masthead */}
        <div
          style={{
            position: "absolute",
            top: isVertical ? 64 : 38,
            left: isVertical ? 54 : 68,
            right: isVertical ? 54 : 68,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px solid rgba(20, 20, 20, 0.14)`,
            paddingBottom: 16,
            zIndex: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Img
              src={staticFile("brand/marginal-avatar-green.png")}
              style={{
                width: isVertical ? 46 : 42,
                height: isVertical ? 46 : 42,
                borderRadius: 9,
              }}
            />
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: isVertical ? 26 : 24,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: INK,
              }}
            >
              MARGINAL<span style={{ color: BRASS }}>.</span>
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: FONT_MONO,
              fontSize: isVertical ? 18 : 16,
              fontWeight: 700,
              color: MUTED,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ color: FOREST }}>{sectionNum}</span>
            <span>•</span>
            <span>{chapter}</span>
          </div>
        </div>

        {/* Main Content Safe Canvas */}
        <div
          style={{
            position: "absolute",
            top: isVertical ? 168 : 118,
            left: isVertical ? 54 : 88,
            right: isVertical ? 54 : 88,
            bottom: isVertical ? 260 : 88,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          {children}
        </div>

        {/* Primary-source editorial citation footer */}
        {source && (
          <div
            style={{
              position: "absolute",
              bottom: isVertical ? 200 : 28,
              right: isVertical ? 54 : 68,
              left: isVertical ? 54 : 68,
              textAlign: isVertical ? "center" : "right",
              fontFamily: FONT_MONO,
              fontSize: isVertical ? 17 : 15,
              color: MUTED,
              opacity: 0.78,
              zIndex: 20,
            }}
          >
            Source: {source}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 1: HOOK — THE AIRLINE-AS-A-BANK PARADOX
 * ========================================================================== */
export const MbHookScene: React.FC<MarginalSceneProps> = ({
  durationFrames = 480,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const bPlane = useWordTrigger(wordTimings, ["board", "flight", "wings", "next"], 0.04, durationFrames);
  const bBarely = useWordTrigger(wordTimings, ["barely", "aviation", "business"], 0.36, durationFrames);
  const bBank = useWordTrigger(wordTimings, ["side", "hustle", "bank"], 0.68, durationFrames);

  const planeFloat = Math.sin(frame / 18) * 6;

  return (
    <MarginalStage chapter="The Paradox" sectionNum="01">
      <div
        style={{
          width: "100%",
          maxWidth: isVertical ? 960 : 1580,
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          gap: isVertical ? 48 : 64,
        }}
      >
        {/* Left: Broadsheet Headline */}
        <div style={{ flex: 1.05, display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 8,
              backgroundColor: FOREST,
              color: PAPER,
              fontFamily: FONT_MONO,
              fontSize: isVertical ? 20 : 18,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: bPlane.val,
            }}
          >
            AVIATION ECONOMICS
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: FONT_SERIF,
              fontSize: isVertical ? 76 : 82,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: INK,
              opacity: bPlane.val,
              transform: `translateY(${interpolate(bPlane.val, [0, 1], [24, 0])}px)`,
            }}
          >
            Why Airlines Are Actually{" "}
            <span style={{ color: FOREST, borderBottom: `6px solid ${BRASS}` }}>
              Banks
            </span>{" "}
            That Fly Planes
          </h1>

          <div
            style={{
              marginTop: 8,
              padding: "22px 26px",
              borderRadius: 16,
              backgroundColor: bBank.active ? FOREST_SOFT : CARD_BG,
              borderLeft: `6px solid ${bBank.active ? FOREST : BRASS}`,
              borderTop: `1.5px solid rgba(20,20,20,0.12)`,
              borderRight: `1.5px solid rgba(20,20,20,0.12)`,
              borderBottom: `1.5px solid rgba(20,20,20,0.12)`,
              opacity: bBarely.val,
              transform: `translateY(${interpolate(bBarely.val, [0, 1], [18, 0])}px)`,
            }}
          >
            <div style={{ fontSize: isVertical ? 28 : 26, fontWeight: 700, color: INK, lineHeight: 1.38 }}>
              {bBank.active
                ? "The seats aren't the profit engine—the loyalty program is."
                : "Major airlines barely break even carrying passengers."}
            </div>
          </div>
        </div>

        {/* Right: Editorial Visual — Boarding Pass vs Bank Vault Card */}
        <div
          style={{
            flex: 0.95,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            alignItems: "center",
          }}
        >
          {/* Top card: Commercial Flight */}
          <div
            style={{
              width: "100%",
              padding: "28px 34px",
              borderRadius: 20,
              backgroundColor: CARD_BG,
              border: `2px solid rgba(20,20,20,0.16)`,
              boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: bPlane.val,
              transform: `translateY(${planeFloat * 0.4}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: MUTED, letterSpacing: "0.1em" }}>
                WHAT YOU SEE
              </div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 34, fontWeight: 700, marginTop: 4 }}>
                Flying Passengers
              </div>
              <div style={{ fontSize: 20, color: OXBLOOD, fontWeight: 700, marginTop: 4 }}>
                ~2.5% operating margin
              </div>
            </div>
            <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
              <circle cx="48" cy="48" r="44" fill={OXBLOOD_SOFT} />
              <path
                d="M22 54 L46 44 L44 22 L52 22 L60 42 L76 40 C80 40 82 44 78 46 L60 54 L52 74 L44 74 L46 56 L26 62 L22 54 Z"
                fill={INK}
              />
            </svg>
          </div>

          {/* Connector */}
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 800,
              color: BRASS,
              letterSpacing: "0.14em",
              opacity: bBank.val,
            }}
          >
            ▼  WHAT ACTUALLY MAKES THE MONEY  ▼
          </div>

          {/* Bottom card: Forest Green Credit Bank Vault */}
          <div
            style={{
              width: "100%",
              padding: "32px 34px",
              borderRadius: 22,
              backgroundColor: FOREST,
              border: `3px solid ${INK}`,
              boxShadow: "0 18px 40px rgba(15, 61, 46, 0.25)",
              color: PAPER,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: bBank.val,
              transform: `scale(${interpolate(bBank.val, [0, 1], [0.92, 1])})`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: BRASS, letterSpacing: "0.12em" }}>
                THE REAL BUSINESS
              </div>
              <div style={{ fontFamily: FONT_SERIF, fontSize: 38, fontWeight: 700, marginTop: 4 }}>
                Selling Loyalty Miles
              </div>
              <div style={{ fontSize: 21, color: "#A7F3D0", fontWeight: 700, marginTop: 6 }}>
                Multi-billion $ high-margin cash flow
              </div>
            </div>
            <svg width="96" height="72" viewBox="0 0 96 72" fill="none">
              <rect x="4" y="6" width="88" height="60" rx="10" fill={FOREST_LIGHT} stroke={BRASS} strokeWidth="3.5" />
              <rect x="16" y="22" width="22" height="16" rx="3" fill={BRASS} />
              <line x1="16" y1="50" x2="54" y2="50" stroke={PAPER} strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
              <circle cx="72" cy="48" r="8" fill={BRASS} opacity="0.9" />
            </svg>
          </div>
        </div>
      </div>
    </MarginalStage>
  );
};

/* ============================================================================
 * SCENE 3: HOW AIRLINES PRINT PRIVATE CURRENCY (ANIMATED 3-NODE LOOP)
 * ========================================================================== */
export const MbLoopScene: React.FC<MarginalSceneProps> = ({
  durationFrames = 750,
  wordTimings,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const bCurrency = useWordTrigger(wordTimings, ["currency", "frequent", "miles"], 0.08, durationFrames);
  const bBanks = useWordTrigger(wordTimings, ["banks", "express", "chase", "cents"], 0.34, durationFrames);
  const bCash = useWordTrigger(wordTimings, ["instant", "cash", "years", "book"], 0.68, durationFrames);

  const flowShift = (frame * 2.4) % 32;

  const nodes = [
    {
      num: "01",
      title: "You Swipe a Co-Branded Card",
      detail: "Groceries, petrol, coffee — everyday spending earns miles.",
      tag: "Cardholder",
      bg: CARD_BG,
      accent: INK,
      beat: bCurrency,
    },
    {
      num: "02",
      title: "Bank Pays Airline Instant Cash",
      detail: "Amex & Chase buy miles upfront at ~1.2¢–2.0¢ per mile.",
      tag: "Cash In Today",
      bg: FOREST_SOFT,
      accent: FOREST,
      beat: bBanks,
    },
    {
      num: "03",
      title: "Airline Redeems Empty Seats Later",
      detail: "A seat that would have flown empty costs ~0.3¢/mile in fuel & snacks.",
      tag: "~5× Spread",
      bg: BRASS_SOFT,
      accent: BRASS,
      beat: bCash,
    },
  ];

  return (
    <MarginalStage
      chapter="The Currency Machine"
      sectionNum="03"
      source="Public Airline Co-Brand Credit Card Disclosures & Industry Estimates"
    >
      <div style={{ width: "100%", maxWidth: isVertical ? 960 : 1580 }}>
        <div style={{ textAlign: "center", marginBottom: isVertical ? 36 : 42 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONT_SERIF,
              fontSize: isVertical ? 54 : 58,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            How Airlines Print Their Own <span style={{ color: FOREST }}>Private Currency</span>
          </h2>
          <p style={{ margin: "10px 0 0 0", fontSize: isVertical ? 25 : 23, color: MUTED }}>
            Sell miles to banks for upfront cash today — honour them years later on unsold seats
          </p>
        </div>

        {/* 3-Node Flow */}
        <div
          style={{
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            alignItems: "stretch",
            gap: isVertical ? 22 : 24,
          }}
        >
          {nodes.map((node, idx) => (
            <React.Fragment key={idx}>
              <div
                style={{
                  flex: 1,
                  padding: isVertical ? "28px 30px" : "34px 30px",
                  borderRadius: 22,
                  backgroundColor: node.bg,
                  border: `2.5px solid ${node.beat.active ? node.accent : "rgba(20,20,20,0.14)"}`,
                  boxShadow: node.beat.active ? "0 14px 32px rgba(0,0,0,0.08)" : "none",
                  opacity: Math.max(0.28, node.beat.val),
                  transform: `translateY(${interpolate(node.beat.val, [0, 1], [24, 0])}px)`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 800,
                      color: node.accent,
                    }}
                  >
                    STEP {node.num}
                  </span>
                  <span
                    style={{
                      padding: "5px 14px",
                      borderRadius: 999,
                      backgroundColor: node.accent,
                      color: PAPER,
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {node.tag}
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: FONT_SERIF,
                      fontSize: isVertical ? 34 : 31,
                      fontWeight: 700,
                      lineHeight: 1.18,
                      color: INK,
                    }}
                  >
                    {node.title}
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontSize: isVertical ? 24 : 22,
                      lineHeight: 1.4,
                      color: MUTED,
                      fontWeight: 500,
                    }}
                  >
                    {node.detail}
                  </div>
                </div>
              </div>

              {idx < nodes.length - 1 && !isVertical && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 42 }}>
                  <svg width="42" height="30" viewBox="0 0 42 30">
                    <line
                      x1="2"
                      y1="15"
                      x2="32"
                      y2="15"
                      stroke={FOREST}
                      strokeWidth="4"
                      strokeDasharray="8 6"
                      strokeDashoffset={-flowShift}
                    />
                    <polygon points="38,15 26,8 26,22" fill={FOREST} />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom Float Takeaway Strip */}
        <div
          style={{
            marginTop: isVertical ? 28 : 34,
            padding: isVertical ? "22px 26px" : "22px 34px",
            borderRadius: 18,
            backgroundColor: FOREST,
            color: PAPER,
            display: "flex",
            flexDirection: isVertical ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isVertical ? "flex-start" : "center",
            gap: 14,
            opacity: bCash.val,
            transform: `translateY(${interpolate(bCash.val, [0, 1], [18, 0])}px)`,
          }}
        >
          <div style={{ fontSize: isVertical ? 25 : 26, fontWeight: 700 }}>
            Result: Interest-free cash float years before a single seat is flown — plus airlines control the redemption price.
          </div>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: BRASS,
              color: INK,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
              whiteSpace: "nowrap",
            }}
          >
            CENTRAL BANK CONTROL
          </div>
        </div>
      </div>
    </MarginalStage>
  );
};

/* ============================================================================
 * SCENE 5: THE 2020 PROOF — LOYALTY PROGRAM WORTH 2.1x THE ENTIRE AIRLINE!
 *   - United MileagePlus Collateral Appraisal (June 2020): $22.0B (100% bar)
 *   - Entire United Airlines Market Cap (June 2020):       $10.6B (exact 48.18% bar!)
 * ========================================================================== */
export const MbValuationScene: React.FC<MarginalSceneProps> = ({
  durationFrames = 630,
  wordTimings,
}) => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const b2020 = useWordTrigger(wordTimings, ["twenty", "loans", "appraised", "collateral"], 0.06, durationFrames);
  const bLoyalty = useWordTrigger(wordTimings, ["mileageplus", "twentytwo", "billion"], 0.36, durationFrames);
  const bWhole = useWordTrigger(wordTimings, ["entire", "planes", "ten", "six"], 0.68, durationFrames);

  const loyaltyWidth = interpolate(bLoyalty.val, [0, 1], [0, 100], {
    easing: Easing.out(Easing.cubic),
  });
  // Exact mathematical ratio: 10.6 / 22.0 = 48.18%
  const marketCapWidth = interpolate(bWhole.val, [0, 1], [0, (10.6 / 22.0) * 100], {
    easing: Easing.out(Easing.cubic),
  });

  return (
    <MarginalStage
      chapter="The 2020 Proof"
      sectionNum="05"
      source="United Airlines Holdings SEC Form 8-K Collateral Appraisal (June 2020)"
    >
      <div style={{ width: "100%", maxWidth: isVertical ? 960 : 1520 }}>
        <div style={{ textAlign: "center", marginBottom: 38, opacity: Math.max(0.3, b2020.val) }}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 800,
              color: OXBLOOD,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            JUNE 2020 WALL STREET COLLATERAL APPRAISAL
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: FONT_SERIF,
              fontSize: isVertical ? 52 : 58,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            The Loyalty Program Was Worth <span style={{ color: FOREST }}>More Than the Airline</span>
          </h2>
        </div>

        {/* True-to-Scale Horizontal Comparison Card */}
        <div
          style={{
            padding: isVertical ? "34px 28px" : "44px 52px",
            borderRadius: 24,
            backgroundColor: CARD_BG,
            border: `2px solid rgba(20,20,20,0.16)`,
            boxShadow: "0 14px 36px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            gap: 36,
          }}
        >
          {/* Bar 1: MileagePlus ($22.0B = 100%) */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <div>
                <span style={{ fontFamily: FONT_SERIF, fontSize: isVertical ? 30 : 32, fontWeight: 700, color: FOREST }}>
                  United MileagePlus (Loyalty Program Only)
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: isVertical ? 38 : 42,
                  fontWeight: 900,
                  color: FOREST,
                  opacity: bLoyalty.val,
                }}
              >
                $22.0B
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: isVertical ? 56 : 64,
                borderRadius: 14,
                backgroundColor: "#EFECE4",
                border: `2px solid rgba(20,20,20,0.12)`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${loyaltyWidth}%`,
                  height: "100%",
                  backgroundColor: FOREST,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 24,
                  color: PAPER,
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {loyaltyWidth > 30 ? "APPRAISED COLLATERAL VALUE" : ""}
              </div>
            </div>
          </div>

          {/* Bar 2: Entire United Airlines ($10.6B = exact 48.2%) */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <div>
                <span style={{ fontFamily: FONT_SERIF, fontSize: isVertical ? 30 : 32, fontWeight: 700, color: INK }}>
                  Entire United Airlines (Planes, Gates, Routes, All)
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: isVertical ? 38 : 42,
                  fontWeight: 900,
                  color: OXBLOOD,
                  opacity: bWhole.val,
                }}
              >
                $10.6B
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: isVertical ? 56 : 64,
                borderRadius: 14,
                backgroundColor: "#EFECE4",
                border: `2px solid rgba(20,20,20,0.12)`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${marketCapWidth}%`,
                  height: "100%",
                  backgroundColor: OXBLOOD,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 24,
                  color: PAPER,
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {marketCapWidth > 22 ? "MARKET CAP (48%)" : ""}
              </div>
            </div>
          </div>

          {/* Punchline ratio pill */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: isVertical ? "flex-start" : "center",
              flexDirection: isVertical ? "column" : "row",
              gap: 16,
              paddingTop: 18,
              borderTop: `2px solid rgba(20,20,20,0.1)`,
              opacity: bWhole.val,
              transform: `translateY(${interpolate(bWhole.val, [0, 1], [14, 0])}px)`,
            }}
          >
            <div style={{ fontSize: isVertical ? 24 : 24, color: MUTED, fontWeight: 600 }}>
              In other words, Wall Street priced the actual flying business at a <strong>negative implied value</strong>.
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 12,
                backgroundColor: BRASS,
                color: INK,
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              2.1× WORTH MORE
            </div>
          </div>
        </div>
      </div>
    </MarginalStage>
  );
};

/* ============================================================================
 * SCENE 6: EDITORIAL TAKEAWAY & MARGINAL OUTRO
 * ========================================================================== */
export const MbOutroScene: React.FC<MarginalSceneProps> = ({
  durationFrames = 510,
  wordTimings,
}) => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;

  const bTerm = useWordTrigger(wordTimings, ["loss", "leader", "ecosystem"], 0.06, durationFrames);
  const bClose = useWordTrigger(wordTimings, ["deposit", "flying", "bank"], 0.62, durationFrames);

  return (
    <MarginalStage chapter="The Takeaway" sectionNum="06">
      <div
        style={{
          width: "100%",
          maxWidth: isVertical ? 940 : 1320,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            padding: "10px 24px",
            borderRadius: 10,
            backgroundColor: FOREST_SOFT,
            border: `2px solid ${FOREST}`,
            color: FOREST,
            fontFamily: FONT_MONO,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            opacity: bTerm.val,
          }}
        >
          ECONOMIC CONCEPT: LOSS-LEADER ECOSYSTEM
        </div>

        <h2
          style={{
            margin: 0,
            fontFamily: FONT_SERIF,
            fontSize: isVertical ? 60 : 66,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: INK,
            opacity: bTerm.val,
            transform: `translateY(${interpolate(bTerm.val, [0, 1], [20, 0])}px)`,
          }}
        >
          You’re not the customer of an airline — you’re the{" "}
          <span style={{ color: FOREST, borderBottom: `5px solid ${BRASS}` }}>
            deposit base
          </span>{" "}
          of a flying bank.
        </h2>

        {/* MARGINAL Brand Sign-Off */}
        <div
          style={{
            marginTop: 18,
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "22px 36px",
            borderRadius: 20,
            backgroundColor: FOREST,
            color: PAPER,
            boxShadow: "0 16px 36px rgba(15, 61, 46, 0.22)",
            opacity: bClose.val,
            transform: `scale(${interpolate(bClose.val, [0, 1], [0.92, 1])})`,
          }}
        >
          <Img
            src={staticFile("brand/marginal-avatar-green.png")}
            style={{ width: 64, height: 64, borderRadius: 14, border: `2px solid ${BRASS}` }}
          />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 32, fontWeight: 700, letterSpacing: "0.08em" }}>
              MARGINAL<span style={{ color: BRASS }}>.</span>
            </div>
            <div style={{ fontSize: 19, color: "#D1FAE5", fontWeight: 600 }}>
              Subscribe for weekly economics, incentives &amp; hidden math
            </div>
          </div>
        </div>
      </div>
    </MarginalStage>
  );
};
