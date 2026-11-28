import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PAPER = "#F8F7F2";
const INK = "#111827";
const MUTED = "#4B5563";
const GREEN = "#065F46";
const GREEN_BRIGHT = "#10B981";
const NAVY = "#1E3A8A";
const AMBER = "#D97706";
const GOLD = "#F59E0B";
const CRIMSON = "#DC2626";
const ICE = "#0284C7";

const FONT_SANS =
  "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

export interface CustomSceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
}

/**
 * Resolution-independent 1920x1080 virtual stage scaled cleanly to any 16:9 size (720p or 1080p).
 */
const UkStage: React.FC<{
  chapter: string;
  stepNum?: string;
  children: React.ReactNode;
}> = ({ chapter, stepNum, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);
  const bob = Math.sin(frame / 20) * 8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          fontFamily: FONT_SANS,
          color: INK,
        }}
      >
        {/* Subtle graph-paper dots */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(rgba(17, 24, 39, 0.1) 1.5px, transparent 1.5px)`,
            backgroundSize: "36px 36px",
          }}
        />

        {/* Subtle British editorial accent shapes */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <circle cx="96" cy={210 + bob} r="20" fill={GREEN_BRIGHT} opacity="0.24" />
          <rect
            x="1815"
            y={170 - bob}
            width="38"
            height="38"
            rx="8"
            fill={GOLD}
            opacity="0.28"
            transform="rotate(14 1834 189)"
          />
          <circle cx="1820" cy={840 + bob * 0.7} r="24" fill={NAVY} opacity="0.16" />
        </svg>

        {/* Top POUNDWISE channel bar */}
        <div
          style={{
            position: "absolute",
            top: 34,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: GREEN,
                border: `3.5px solid ${INK}`,
                boxShadow: `4px 4px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 19,
                fontWeight: 900,
                letterSpacing: "0.08em",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ color: "#FDE68A" }}>£</span> POUNDWISE
            </div>
            <div
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: "#ECEAE0",
                border: `2px solid ${INK}33`,
                fontSize: 17,
                fontWeight: 800,
                color: MUTED,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
              }}
            >
              {chapter}
            </div>
          </div>

          <div
            style={{
              padding: "6px 16px",
              borderRadius: 10,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${INK}`,
              fontSize: 16,
              fontWeight: 800,
              fontFamily: FONT_MONO,
              color: INK,
            }}
          >
            {stepNum ? `${stepNum} • UK 2026/27` : "UK 2026/27"}
          </div>
        </div>

        {/* Main visual safe stage (leaves room at top for bar and bottom for CaptionBar) */}
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 72,
            right: 72,
            bottom: 138,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Helper to trigger a crisp spring once scene progress passes a threshold (0..1) */
function useBeat(triggerAtProgress: number, durationFrames: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.floor(triggerAtProgress * durationFrames);
  const active = frame >= startFrame;
  const val = active
    ? spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 14, stiffness: 130 },
      })
    : 0;
  return { val, active, localFrame: Math.max(0, frame - startFrame) };
}

/* ============================================================================
 * SCENE 1: HOOK — THE £55,000 PAY-RISE MYTH
 * ========================================================================== */
export const UkHookScene: React.FC<CustomSceneProps> = ({ durationFrames = 480 }) => {
  const b1 = useBeat(0.0, durationFrames);
  const b2 = useBeat(0.24, durationFrames);
  const b3 = useBeat(0.52, durationFrames);
  const b4 = useBeat(0.72, durationFrames);

  return (
    <UkStage chapter="The Pay-Rise Panic" stepNum="01/13">
      <div style={{ textAlign: "center", marginBottom: 32, opacity: b1.val }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          UK Income Tax Explained <span style={{ color: GREEN }}>(2026/27)</span>
        </div>
        <div style={{ fontSize: 28, color: MUTED, fontWeight: 600, marginTop: 10 }}>
          Including National Insurance, Tax Codes, and the Hidden 60% Trap
        </div>
      </div>

      <div style={{ display: "flex", gap: 36, alignItems: "center", width: "100%", maxWidth: 1520 }}>
        {/* Left: Celebratory Pay Rise Card */}
        <div
          style={{
            flex: 1,
            padding: "36px 40px",
            borderRadius: 28,
            backgroundColor: "#ECFDF5",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            transform: `scale(${interpolate(b1.val, [0, 1], [0.88, 1])})`,
            opacity: b1.val,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: GREEN, letterSpacing: "0.08em" }}>
            CONGRATS! YOU GOT A RAISE
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              marginTop: 18,
              fontFamily: FONT_MONO,
            }}
          >
            <span style={{ fontSize: 46, fontWeight: 800, color: MUTED }}>£50,000</span>
            <span style={{ fontSize: 42, fontWeight: 900, color: GREEN }}>→</span>
            <span style={{ fontSize: 58, fontWeight: 900, color: GREEN }}>£55,000</span>
          </div>
          <div
            style={{
              marginTop: 20,
              display: "inline-block",
              padding: "8px 18px",
              borderRadius: 12,
              backgroundColor: GREEN_BRIGHT,
              border: `3px solid ${INK}`,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            +£5,000 Pay Rise! 🎉
          </div>
        </div>

        {/* Right: Coworker Myth + MYTH BUSTED Stamp */}
        <div style={{ flex: 1, position: "relative" }}>
          <div
            style={{
              padding: "36px 40px",
              borderRadius: 28,
              backgroundColor: "#FEF2F2",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              opacity: b2.val,
              transform: `translateX(${interpolate(b2.val, [0, 1], [60, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: CRIMSON }}>
              💬 PUB / OFFICE MYTH:
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, marginTop: 14, lineHeight: 1.25 }}>
              “Careful! Crossing £50,270 means you’ll pay 40% on EVERYTHING and take home LESS!”
            </div>
          </div>

          {b3.active && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(-50%, -50%) rotate(-10deg) scale(${interpolate(
                  b3.val,
                  [0, 1],
                  [2.2, 1]
                )})`,
                padding: "16px 36px",
                borderRadius: 18,
                backgroundColor: CRIMSON,
                border: `5px solid ${INK}`,
                boxShadow: `8px 8px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 46,
                fontWeight: 900,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              TOTALLY FALSE!
            </div>
          )}
        </div>
      </div>

      {/* Bottom Roadmap preview */}
      <div
        style={{
          marginTop: 34,
          display: "flex",
          gap: 18,
          opacity: b4.val,
          transform: `translateY(${interpolate(b4.val, [0, 1], [22, 0])}px)`,
        }}
      >
        {["1. Tax Buckets", "2. National Insurance", "3. The 60% Trap", "4. Legal Tax Savings"].map(
          (pill, i) => (
            <div
              key={i}
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#FFFFFF",
                border: `3px solid ${INK}`,
                boxShadow: `4px 4px 0 ${INK}`,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {pill}
            </div>
          )
        )}
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 2: THE 4 PROGRESSIVE TAX BUCKETS (ANIMATED LIQUID FILL!)
 * ========================================================================== */
export const UkBucketsScene: React.FC<CustomSceneProps> = ({ durationFrames = 600 }) => {
  const frame = useCurrentFrame();
  const buckets = [
    { name: "Personal Allowance", range: "£0 – £12,570", rate: "0%", color: GREEN_BRIGHT, fillAt: 0.08, height: 190 },
    { name: "Basic Rate", range: "£12,571 – £50,270", rate: "20%", color: NAVY, fillAt: 0.28, height: 260 },
    { name: "Higher Rate", range: "£50,271 – £125,140", rate: "40%", color: AMBER, fillAt: 0.52, height: 320 },
    { name: "Additional Rate", range: "Over £125,140", rate: "45%", color: CRIMSON, fillAt: 0.72, height: 360 },
  ];

  const p = frame / Math.max(1, durationFrames);

  return (
    <UkStage chapter="Marginal Tax Buckets" stepNum="02/13">
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Think of UK Tax Bands Like <span style={{ color: GREEN }}>4 Filling Buckets</span>
        </div>
        <div style={{ fontSize: 24, color: MUTED, fontWeight: 600, marginTop: 6 }}>
          England, Wales & Northern Ireland • Each rate ONLY taxes the pounds inside that bucket
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 36,
          width: "100%",
          maxWidth: 1620,
          height: 480,
        }}
      >
        {buckets.map((b, idx) => {
          const fillPct = interpolate(p, [b.fillAt, b.fillAt + 0.16], [0, 82], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const cardPop = interpolate(p, [b.fillAt - 0.04, b.fillAt + 0.04], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={idx}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: Math.max(0.25, cardPop),
              }}
            >
              {/* Rate badge floating above bucket */}
              <div
                style={{
                  padding: "8px 24px",
                  borderRadius: 14,
                  backgroundColor: b.color,
                  border: `4px solid ${INK}`,
                  boxShadow: `5px 5px 0 ${INK}`,
                  color: "#FFFFFF",
                  fontSize: 42,
                  fontWeight: 900,
                  marginBottom: 16,
                  fontFamily: FONT_MONO,
                }}
              >
                {b.rate}
              </div>

              {/* Glass bucket container */}
              <div
                style={{
                  width: "100%",
                  height: b.height,
                  borderRadius: "14px 14px 28px 28px",
                  backgroundColor: "#FFFFFF",
                  border: `5px solid ${INK}`,
                  boxShadow: `8px 8px 0 ${INK}`,
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
              >
                {/* Animated liquid fill */}
                <div
                  style={{
                    width: "100%",
                    height: `${fillPct}%`,
                    backgroundColor: `${b.color}30`,
                    borderTop: `5px solid ${b.color}`,
                    transition: "none",
                  }}
                />

                {/* Label overlay inside bucket */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 18,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 28, fontWeight: 900, color: INK }}>{b.name}</div>
                  <div
                    style={{
                      marginTop: 10,
                      padding: "6px 14px",
                      borderRadius: 10,
                      backgroundColor: "#FFFFFFEE",
                      border: `2.5px solid ${INK}`,
                      fontFamily: FONT_MONO,
                      fontSize: 21,
                      fontWeight: 800,
                    }}
                  >
                    {b.range}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 3: LIVE £55,000 SALARY WATERFALL BREAKDOWN
 * ========================================================================== */
export const Uk55kWalkthroughScene: React.FC<CustomSceneProps> = ({ durationFrames = 720 }) => {
  const b1 = useBeat(0.05, durationFrames);
  const b2 = useBeat(0.26, durationFrames);
  const b3 = useBeat(0.48, durationFrames);
  const b4 = useBeat(0.72, durationFrames);

  const rows = [
    {
      label: "First £12,570",
      sub: "Personal Allowance (0%)",
      tax: "£0",
      barW: 23,
      color: GREEN_BRIGHT,
      beat: b1,
    },
    {
      label: "Next £37,700 (£12,571 – £50,270)",
      sub: "Basic Rate (20%)",
      tax: "£7,540",
      barW: 68,
      color: NAVY,
      beat: b2,
    },
    {
      label: "Top £4,730 (£50,271 – £55,000)",
      sub: "Higher Rate (40% — ONLY this slice!)",
      tax: "£1,892",
      barW: 9,
      color: AMBER,
      beat: b3,
    },
  ];

  return (
    <UkStage chapter="Worked Example: £55,000 Salary" stepNum="03/13">
      <div style={{ width: "100%", maxWidth: 1580 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em" }}>
              What You Actually Pay on <span style={{ color: GREEN }}>£55,000</span>
            </div>
            <div style={{ fontSize: 24, color: MUTED, fontWeight: 600 }}>
              Only the top £4,730 enters the 40% bucket — never your whole salary!
            </div>
          </div>

          <div
            style={{
              padding: "12px 24px",
              borderRadius: 16,
              backgroundColor: "#FEF2F2",
              border: `3.5px solid ${INK}`,
              fontSize: 24,
              fontWeight: 900,
              color: CRIMSON,
              textDecoration: "line-through",
            }}
          >
            Myth: 40% (£22,000)
          </div>
        </div>

        {/* 3 Animated Slice Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {rows.map((r, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px 32px",
                borderRadius: 22,
                backgroundColor: "#FFFFFF",
                border: `4.5px solid ${INK}`,
                boxShadow: `8px 8px 0 ${INK}`,
                opacity: r.beat.val,
                transform: `translateX(${interpolate(r.beat.val, [0, 1], [-50, 0])}px)`,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 30, fontWeight: 900 }}>{r.label}</div>
                <div style={{ fontSize: 22, color: r.color, fontWeight: 800, marginTop: 4 }}>
                  {r.sub}
                </div>
              </div>

              <div
                style={{
                  width: 340,
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: "#ECEAE0",
                  border: `3px solid ${INK}`,
                  overflow: "hidden",
                  marginRight: 36,
                }}
              >
                <div
                  style={{
                    width: `${r.barW * r.beat.val}%`,
                    height: "100%",
                    backgroundColor: r.color,
                  }}
                />
              </div>

              <div
                style={{
                  minWidth: 190,
                  textAlign: "right",
                  fontFamily: FONT_MONO,
                  fontSize: 40,
                  fontWeight: 900,
                  color: r.color,
                }}
              >
                {r.tax}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Total Reveal */}
        <div
          style={{
            marginTop: 26,
            padding: "22px 36px",
            borderRadius: 22,
            backgroundColor: GREEN,
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: b4.val,
            transform: `scale(${interpolate(b4.val, [0, 1], [0.92, 1])})`,
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 900 }}>
            Total Income Tax on £55,000 = <span style={{ color: "#FDE68A" }}>£9,432</span>
          </div>
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 14,
              backgroundColor: "#FDE68A",
              border: `3.5px solid ${INK}`,
              color: INK,
              fontSize: 30,
              fontWeight: 900,
              fontFamily: FONT_MONO,
            }}
          >
            Effective Rate: 17.2%
          </div>
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 4: NATIONAL INSURANCE — THE SECOND DEDUCTION ON YOUR PAYSLIP
 * ========================================================================== */
export const UkNiScene: React.FC<CustomSceneProps> = ({ durationFrames = 620 }) => {
  const b1 = useBeat(0.05, durationFrames);
  const b2 = useBeat(0.32, durationFrames);
  const b3 = useBeat(0.62, durationFrames);

  return (
    <UkStage chapter="National Insurance (Class 1)" stepNum="04/13">
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Don’t Forget <span style={{ color: NAVY }}>National Insurance</span> (The “Second Tax”)
        </div>
        <div style={{ fontSize: 24, color: MUTED, fontWeight: 600, marginTop: 6 }}>
          Employee Class 1 NI drops from 8% to 2% right when Income Tax jumps to 40%
        </div>
      </div>

      <div style={{ display: "flex", gap: 36, width: "100%", maxWidth: 1580 }}>
        {/* Basic Band Combined */}
        <div
          style={{
            flex: 1,
            padding: "34px 36px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b1.val,
            transform: `translateY(${interpolate(b1.val, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: MUTED }}>£12,571 – £50,270</div>
          <div style={{ display: "flex", gap: 14, marginTop: 22, alignItems: "center" }}>
            <div style={{ padding: "12px 20px", borderRadius: 14, backgroundColor: NAVY, color: "#FFF", fontSize: 32, fontWeight: 900 }}>
              20% Tax
            </div>
            <span style={{ fontSize: 34, fontWeight: 900 }}>+</span>
            <div style={{ padding: "12px 20px", borderRadius: 14, backgroundColor: ICE, color: "#FFF", fontSize: 32, fontWeight: 900 }}>
              8% NI
            </div>
          </div>
          <div
            style={{
              marginTop: 24,
              padding: "14px 22px",
              borderRadius: 16,
              backgroundColor: "#EFF6FF",
              border: `3.5px solid ${INK}`,
              fontSize: 36,
              fontWeight: 900,
              color: NAVY,
              fontFamily: FONT_MONO,
            }}
          >
            = 28% Combined
          </div>
        </div>

        {/* Higher Band Combined */}
        <div
          style={{
            flex: 1,
            padding: "34px 36px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b2.val,
            transform: `translateY(${interpolate(b2.val, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: MUTED }}>£50,271 – £100,000</div>
          <div style={{ display: "flex", gap: 14, marginTop: 22, alignItems: "center" }}>
            <div style={{ padding: "12px 20px", borderRadius: 14, backgroundColor: AMBER, color: "#FFF", fontSize: 32, fontWeight: 900 }}>
              40% Tax
            </div>
            <span style={{ fontSize: 34, fontWeight: 900 }}>+</span>
            <div style={{ padding: "12px 20px", borderRadius: 14, backgroundColor: ICE, color: "#FFF", fontSize: 32, fontWeight: 900 }}>
              2% NI
            </div>
          </div>
          <div
            style={{
              marginTop: 24,
              padding: "14px 22px",
              borderRadius: 16,
              backgroundColor: "#FFFBEB",
              border: `3.5px solid ${INK}`,
              fontSize: 36,
              fontWeight: 900,
              color: AMBER,
              fontFamily: FONT_MONO,
            }}
          >
            = 42% Combined
          </div>
        </div>
      </div>

      {/* Real £55k Take-Home Strip */}
      <div
        style={{
          marginTop: 32,
          width: "100%",
          maxWidth: 1580,
          padding: "24px 36px",
          borderRadius: 24,
          backgroundColor: "#ECFDF5",
          border: `5px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: b3.val,
          transform: `scale(${interpolate(b3.val, [0, 1], [0.94, 1])})`,
        }}
      >
        <div style={{ fontSize: 27, fontWeight: 800 }}>
          Real £55k Take-Home:{" "}
          <span style={{ color: MUTED }}>£55,000 − £9,432 Tax − £3,111 NI</span>
        </div>
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 16,
            backgroundColor: GREEN,
            border: `3.5px solid ${INK}`,
            color: "#FFFFFF",
            fontFamily: FONT_MONO,
            fontSize: 32,
            fontWeight: 900,
          }}
        >
          £42,457/yr (£3,538/mo)
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 5: PAYSLIP & TAX CODE DECODER (1257L)
 * ========================================================================== */
export const UkPayslipScene: React.FC<CustomSceneProps> = ({ durationFrames = 580 }) => {
  const b1 = useBeat(0.05, durationFrames);
  const b2 = useBeat(0.32, durationFrames);
  const b3 = useBeat(0.64, durationFrames);

  return (
    <UkStage chapter="Decoding Your Payslip" stepNum="05/13">
      <div style={{ display: "flex", gap: 44, width: "100%", maxWidth: 1600, alignItems: "center" }}>
        {/* Left: Stylized UK Payslip Card */}
        <div
          style={{
            flex: 1.05,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            borderRadius: 26,
            padding: "34px 40px",
            opacity: b1.val,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `4px solid ${INK}`, paddingBottom: 16 }}>
            <div style={{ fontSize: 30, fontWeight: 900 }}>MONTHLY PAYSLIP (PAYE)</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: MUTED }}>
              2026/27
            </div>
          </div>

          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 18, fontFamily: FONT_MONO, fontSize: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Gross Monthly Pay</span>
              <strong>£4,583.33</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: CRIMSON }}>
              <span>Income Tax (PAYE)</span>
              <strong>-£786.00</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: NAVY }}>
              <span>National Insurance</span>
              <strong>-£259.22</strong>
            </div>
          </div>

          {/* Highlighted Tax Code Box */}
          <div
            style={{
              marginTop: 28,
              padding: "18px 24px",
              borderRadius: 18,
              backgroundColor: "#FEF3C7",
              border: `4px solid ${AMBER}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transform: `scale(${1 + b2.val * 0.04})`,
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 900 }}>🔍 TAX CODE:</span>
            <span
              style={{
                padding: "8px 22px",
                borderRadius: 12,
                backgroundColor: INK,
                color: "#FDE68A",
                fontFamily: FONT_MONO,
                fontSize: 38,
                fontWeight: 900,
              }}
            >
              1257L
            </span>
          </div>
        </div>

        {/* Right: Decoder + Emergency Code Warning */}
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              padding: "30px 34px",
              borderRadius: 24,
              backgroundColor: "#ECFDF5",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              opacity: b2.val,
              transform: `translateX(${interpolate(b2.val, [0, 1], [50, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: GREEN }}>WHAT 1257L MEANS:</div>
            <div style={{ fontSize: 40, fontWeight: 900, marginTop: 8, fontFamily: FONT_MONO }}>
              1257 × 10 = £12,570
            </div>
            <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 8 }}>
              Your standard tax-free Personal Allowance spread across 12 months.
            </div>
          </div>

          <div
            style={{
              padding: "28px 34px",
              borderRadius: 24,
              backgroundColor: "#FEF2F2",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              opacity: b3.val,
              transform: `translateX(${interpolate(b3.val, [0, 1], [50, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: CRIMSON }}>
              ⚠️ WATCH OUT FOR EMERGENCY CODES!
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {["BR (20% on all)", "0T (No allowance)", "W1 / M1"].map((c, i) => (
                <span
                  key={i}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 10,
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${INK}`,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 900,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
            <div style={{ fontSize: 21, color: MUTED, fontWeight: 600, marginTop: 12 }}>
              Common after switching jobs — check the free HMRC app to fix it fast.
            </div>
          </div>
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 6: FROZEN THRESHOLDS — FISCAL DRAG (2022–2031)
 * ========================================================================== */
export const UkFiscalDragScene: React.FC<CustomSceneProps> = ({ durationFrames = 580 }) => {
  const frame = useCurrentFrame();
  const p = frame / Math.max(1, durationFrames);
  const salaryFill = interpolate(p, [0.15, 0.72], [44, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const callout = useBeat(0.58, durationFrames);

  return (
    <UkStage chapter="The Stealth Tax" stepNum="06/13">
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Why Taxes Feel Higher Every Year: <span style={{ color: ICE }}>Fiscal Drag</span>
        </div>
        <div style={{ fontSize: 24, color: MUTED, fontWeight: 600, marginTop: 6 }}>
          UK thresholds were frozen in April 2022 — and stay frozen until April 2031
        </div>
      </div>

      <div style={{ display: "flex", gap: 48, width: "100%", maxWidth: 1520, alignItems: "center" }}>
        {/* Left: Rising Inflation Salary vs Frozen Ice Line */}
        <div
          style={{
            flex: 1,
            height: 410,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            borderRadius: 28,
            padding: 36,
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          {/* Frozen £50,270 Ice Line */}
          <div
            style={{
              position: "absolute",
              left: 24,
              right: 24,
              bottom: "62%",
              borderTop: `5px dashed ${ICE}`,
              zIndex: 10,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                marginTop: -24,
                padding: "6px 16px",
                borderRadius: 10,
                backgroundColor: "#E0F2FE",
                border: `3px solid ${ICE}`,
                color: ICE,
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              ❄️ £50,270 FROZEN (2022–2031)
            </span>
          </div>

          {/* Rising salary bar */}
          <div
            style={{
              width: 240,
              height: `${salaryFill}%`,
              borderRadius: "18px 18px 6px 6px",
              border: `5px solid ${INK}`,
              background:
                salaryFill > 62
                  ? `linear-gradient(180deg, ${AMBER} 0%, ${AMBER} ${((salaryFill - 62) / salaryFill) * 100}%, ${GREEN_BRIGHT} ${((salaryFill - 62) / salaryFill) * 100}%, ${GREEN_BRIGHT} 100%)`
                  : GREEN_BRIGHT,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 10px",
              color: "#FFFFFF",
              fontWeight: 900,
              fontSize: 24,
            }}
          >
            <span>{salaryFill > 65 ? "40% TAXED!" : "20% BAND"}</span>
            <span>YOUR SALARY</span>
          </div>
        </div>

        {/* Right: Explanation cards */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              padding: "28px 34px",
              borderRadius: 24,
              backgroundColor: "#E0F2FE",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 900, color: ICE }}>
              ❄️ Frozen for 9 Straight Years
            </div>
            <div style={{ fontSize: 24, fontWeight: 600, marginTop: 10, lineHeight: 1.38 }}>
              Even if your pay rises purely to match inflation, the frozen £12,570 and £50,270 lines don’t budge.
            </div>
          </div>

          <div
            style={{
              padding: "28px 34px",
              borderRadius: 24,
              backgroundColor: "#FFFBEB",
              border: `5px solid ${INK}`,
              boxShadow: `10px 10px 0 ${INK}`,
              opacity: callout.val,
              transform: `translateY(${interpolate(callout.val, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 900, color: AMBER }}>
              Result: Higher Tax Without Raising Rates
            </div>
            <div style={{ fontSize: 24, fontWeight: 600, marginTop: 10, lineHeight: 1.38 }}>
              Every year, millions more UK workers quietly get dragged into the 40% Higher Rate band.
            </div>
          </div>
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 7: QUICK SCOTLAND DETOUR
 * ========================================================================== */
export const UkScotlandScene: React.FC<CustomSceneProps> = ({ durationFrames = 430 }) => {
  const b1 = useBeat(0.05, durationFrames);
  const b2 = useBeat(0.35, durationFrames);

  return (
    <UkStage chapter="Quick Note: Scotland" stepNum="07/13">
      <div style={{ textAlign: "center", marginBottom: 34 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Live in <span style={{ color: NAVY }}>Scotland</span>? Your Bands Are Different
        </div>
      </div>

      <div style={{ display: "flex", gap: 38, width: "100%", maxWidth: 1540 }}>
        <div
          style={{
            flex: 1,
            padding: "34px 38px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b1.val,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 900, color: GREEN }}>
            England, Wales & NI
          </div>
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14, fontSize: 26, fontWeight: 700 }}>
            <div>• 3 taxable bands (20% / 40% / 45%)</div>
            <div>• Higher 40% band starts at £50,270</div>
            <div>• UK-wide Personal Allowance (£12,570)</div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "34px 38px",
            borderRadius: 26,
            backgroundColor: "#EFF6FF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b2.val,
            transform: `translateX(${interpolate(b2.val, [0, 1], [50, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 900, color: NAVY }}>
            Scotland (Set by Holyrood)
          </div>
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14, fontSize: 26, fontWeight: 700 }}>
            <div>• 6 taxable bands (19% Starter → 48% Top)</div>
            <div>• Higher 42% band starts earlier (around £43.7k)</div>
            <div>• Same Personal Allowance & National Insurance!</div>
          </div>
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 8: THE 60% TAX TRAP ROLLERCOASTER GRAPH (£100k–£125,140)
 * ========================================================================== */
export const Uk60TrapGraphScene: React.FC<CustomSceneProps> = ({ durationFrames = 720 }) => {
  const frame = useCurrentFrame();
  const p = frame / Math.max(1, durationFrames);
  const draw = interpolate(p, [0.06, 0.72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const alertBeat = useBeat(0.55, durationFrames);

  // Polyline path for Marginal Rate (Income Tax + NI):
  // £0-12.5k: 0% (y=360) -> £12.5k-50.2k: 28% (y=248) -> £50.2k-100k: 42% (y=192)
  // -> £100k-125.1k: 62% SPIKE (y=80) -> £125.1k+: 47% (y=170)
  const points =
    "110,360 220,360 220,248 560,248 560,192 940,192 940,76 1160,76 1160,170 1420,170";

  return (
    <UkStage chapter="The Hidden 60% Trap" stepNum="08/13">
      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          The UK’s Weirdest Cliff: <span style={{ color: CRIMSON }}>The 60% Tax Trap</span>
        </div>
        <div style={{ fontSize: 23, color: MUTED, fontWeight: 600 }}>
          Combined Marginal Rate (Income Tax + Employee NI) across salary levels
        </div>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: 1560,
          backgroundColor: "#FFFFFF",
          border: `5px solid ${INK}`,
          boxShadow: `12px 12px 0 ${INK}`,
          borderRadius: 28,
          padding: "24px 30px",
          position: "relative",
        }}
      >
        <svg width="1490" height="430" viewBox="0 0 1490 430" style={{ display: "block", margin: "0 auto" }}>
          {/* Highlighted Crimson Trap Zone */}
          <rect
            x="940"
            y="40"
            width="220"
            height="320"
            fill="#FEE2E2"
            opacity={alertBeat.val}
          />
          {/* Horizontal guide lines */}
          {[
            { y: 360, lbl: "0%" },
            { y: 248, lbl: "28%" },
            { y: 192, lbl: "42%" },
            { y: 76, lbl: "62%" },
          ].map((g, i) => (
            <g key={i}>
              <line x1="100" y1={g.y} x2="1440" y2={g.y} stroke="#E5E7EB" strokeWidth="2.5" strokeDasharray="8 8" />
              <text x="86" y={g.y + 8} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="800" fill={MUTED}>
                {g.lbl}
              </text>
            </g>
          ))}

          {/* X-Axis ticks */}
          {[
            { x: 110, lbl: "£0" },
            { x: 220, lbl: "£12.6k" },
            { x: 560, lbl: "£50.3k" },
            { x: 940, lbl: "£100k" },
            { x: 1160, lbl: "£125.1k" },
            { x: 1420, lbl: "£150k+" },
          ].map((t, i) => (
            <text key={i} x={t.x} y="402" textAnchor="middle" fontFamily={FONT_MONO} fontSize="22" fontWeight="800" fill={INK}>
              {t.lbl}
            </text>
          ))}

          {/* Animated Marginal Rate Step Line */}
          <polyline
            points={points}
            fill="none"
            stroke={INK}
            strokeWidth="11"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray="2200"
            strokeDashoffset={2200 * (1 - draw)}
          />
          <polyline
            points="940,192 940,76 1160,76 1160,170"
            fill="none"
            stroke={CRIMSON}
            strokeWidth="12"
            strokeLinejoin="round"
            opacity={alertBeat.val}
          />

          {/* Step labels */}
          <text x="390" y="232" textAnchor="middle" fontSize="24" fontWeight="900" fill={NAVY}>
            20% Tax + 8% NI
          </text>
          <text x="750" y="176" textAnchor="middle" fontSize="24" fontWeight="900" fill={AMBER}>
            40% Tax + 2% NI
          </text>
          <text x="1290" y="152" textAnchor="middle" fontSize="24" fontWeight="900" fill={MUTED} opacity={draw > 0.85 ? 1 : 0}>
            45% + 2% (Drops!)
          </text>
        </svg>

        {/* Big Red Callout over the 60% spike */}
        {alertBeat.active && (
          <div
            style={{
              position: "absolute",
              top: 26,
              right: 290,
              padding: "12px 24px",
              borderRadius: 16,
              backgroundColor: CRIMSON,
              border: `4px solid ${INK}`,
              boxShadow: `6px 6px 0 ${INK}`,
              color: "#FFFFFF",
              fontSize: 26,
              fontWeight: 900,
              transform: `scale(${interpolate(alertBeat.val, [0, 1], [1.4, 1])})`,
              opacity: alertBeat.val,
            }}
          >
            60% TAX + 2% NI = 62% CLIFF!
          </div>
        )}
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 9: THE 60% TRAP MATH — £10,000 BONUS AT £100,000
 * ========================================================================== */
export const Uk60TrapMathScene: React.FC<CustomSceneProps> = ({ durationFrames = 620 }) => {
  const b1 = useBeat(0.08, durationFrames);
  const b2 = useBeat(0.32, durationFrames);
  const b3 = useBeat(0.56, durationFrames);
  const b4 = useBeat(0.76, durationFrames);

  const steps = [
    { label: "Gross Bonus (at £100k salary)", amount: "+£10,000", color: GREEN, beat: b1 },
    { label: "40% Higher Rate Income Tax", amount: "-£4,000", color: AMBER, beat: b2 },
    { label: "Lost £5,000 Personal Allowance (taxed at 40%)", amount: "-£2,000", color: CRIMSON, beat: b3 },
    { label: "2% Employee National Insurance", amount: "-£200", color: NAVY, beat: b3 },
  ];

  return (
    <UkStage chapter="Inside the 60% Trap Math" stepNum="09/13">
      <div style={{ width: "100%", maxWidth: 1520 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em" }}>
            What Happens to a <span style={{ color: CRIMSON }}>£10,000 Bonus</span> at £100k?
          </div>
          <div style={{ fontSize: 23, color: MUTED, fontWeight: 600, marginTop: 6 }}>
            Every £2 earned over £100,000 removes £1 of your Personal Allowance
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 32px",
                borderRadius: 20,
                backgroundColor: "#FFFFFF",
                border: `4px solid ${INK}`,
                boxShadow: `7px 7px 0 ${INK}`,
                opacity: s.beat.val,
                transform: `translateY(${interpolate(s.beat.val, [0, 1], [24, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800 }}>{s.label}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 36, fontWeight: 900, color: s.color }}>
                {s.amount}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            padding: "22px 36px",
            borderRadius: 22,
            backgroundColor: CRIMSON,
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: b4.val,
            transform: `scale(${interpolate(b4.val, [0, 1], [0.92, 1])})`,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 900 }}>
            You Only Keep <span style={{ color: "#FDE68A" }}>£3,800</span> Out of £10,000!
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              backgroundColor: "#FDE68A",
              border: `3.5px solid ${INK}`,
              color: INK,
              fontFamily: FONT_MONO,
              fontSize: 28,
              fontWeight: 900,
            }}
          >
            62% Effective Deduction
          </div>
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 10: LEGAL TAX TIP #1 — PENSION & SALARY SACRIFICE
 * ========================================================================== */
export const UkPensionTipScene: React.FC<CustomSceneProps> = ({ durationFrames = 560 }) => {
  const b1 = useBeat(0.06, durationFrames);
  const b2 = useBeat(0.36, durationFrames);
  const b3 = useBeat(0.68, durationFrames);

  return (
    <UkStage chapter="Legal Tax Tip #1: Pensions" stepNum="10/13">
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Escape the Trap With <span style={{ color: GREEN }}>Pension Contributions</span>
        </div>
        <div style={{ fontSize: 24, color: MUTED, fontWeight: 600, marginTop: 6 }}>
          Salary sacrifice or personal pension top-ups lower your Adjusted Net Income
        </div>
      </div>

      <div style={{ display: "flex", gap: 36, width: "100%", maxWidth: 1540 }}>
        <div
          style={{
            flex: 1,
            padding: "34px 36px",
            borderRadius: 26,
            backgroundColor: "#FEF2F2",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b1.val,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: CRIMSON }}>TAKE £10,000 AS CASH</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: CRIMSON, marginTop: 14 }}>
            £3,800
          </div>
          <div style={{ fontSize: 24, color: MUTED, fontWeight: 700, marginTop: 10 }}>
            £6,200 disappears to Income Tax + NI
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "34px 36px",
            borderRadius: 26,
            backgroundColor: "#ECFDF5",
            border: `5px solid ${GREEN}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b2.val,
            transform: `translateX(${interpolate(b2.val, [0, 1], [44, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: GREEN }}>PUT £10,000 IN YOUR PENSION</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 64, fontWeight: 900, color: GREEN, marginTop: 14 }}>
            £10,000
          </div>
          <div style={{ fontSize: 24, color: INK, fontWeight: 700, marginTop: 10 }}>
            Full £10k invested + restores your Personal Allowance!
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 28,
          padding: "18px 34px",
          borderRadius: 18,
          backgroundColor: "#FEF3C7",
          border: `4px solid ${INK}`,
          boxShadow: `7px 7px 0 ${INK}`,
          fontSize: 26,
          fontWeight: 900,
          opacity: b3.val,
        }}
      >
        Annual Pension Allowance: up to £60,000/yr (subject to UK earnings rules)
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 11: LEGAL TAX TIP #2 — ISAs & PERSONAL SAVINGS ALLOWANCE
 * ========================================================================== */
export const UkIsaTipScene: React.FC<CustomSceneProps> = ({ durationFrames = 520 }) => {
  const b1 = useBeat(0.08, durationFrames);
  const b2 = useBeat(0.42, durationFrames);

  return (
    <UkStage chapter="Legal Tax Tip #2: ISAs" stepNum="11/13">
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Shield Savings & Growth Inside an <span style={{ color: NAVY }}>ISA</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 36, width: "100%", maxWidth: 1540 }}>
        <div
          style={{
            flex: 1,
            padding: "36px 38px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b1.val,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: GREEN }}>ANNUAL ISA ALLOWANCE</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 66, fontWeight: 900, color: GREEN, marginTop: 10 }}>
            £20,000/yr
          </div>
          <div style={{ fontSize: 24, color: MUTED, fontWeight: 600, marginTop: 12, lineHeight: 1.4 }}>
            Zero tax on interest, dividends, or capital gains inside Cash ISAs and Stocks & Shares ISAs.
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "36px 38px",
            borderRadius: 26,
            backgroundColor: "#EFF6FF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: b2.val,
            transform: `translateX(${interpolate(b2.val, [0, 1], [44, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: NAVY }}>PERSONAL SAVINGS ALLOWANCE</div>
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14, fontSize: 26, fontWeight: 800 }}>
            <div>• Basic-rate taxpayer (20%): <span style={{ color: GREEN }}>£1,000 tax-free interest</span></div>
            <div>• Higher-rate taxpayer (40%): <span style={{ color: AMBER }}>£500 tax-free interest</span></div>
            <div>• Additional-rate (45%): <span style={{ color: CRIMSON }}>£0 allowance</span></div>
          </div>
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 12: QUICK UK TAX CHECKLIST
 * ========================================================================== */
export const UkChecklistScene: React.FC<CustomSceneProps> = ({ durationFrames = 520 }) => {
  const items = [
    { title: "Check your Tax Code (1257L)", detail: "Open the HMRC app to catch emergency codes (BR / 0T / W1) fast.", beat: useBeat(0.08, durationFrames) },
    { title: "Never turn down a pay rise", detail: "Marginal tax bands only tax the extra slice — never your entire salary.", beat: useBeat(0.32, durationFrames) },
    { title: "Watch the £100k–£125,140 cliff", detail: "Use workplace pension / salary sacrifice to keep your allowance.", beat: useBeat(0.56, durationFrames) },
    { title: "Use your £20k ISA wrapper", detail: "Keep savings interest and investment gains completely tax-free.", beat: useBeat(0.76, durationFrames) },
  ];

  return (
    <UkStage chapter="Your 4-Step Action Plan" stepNum="12/13">
      <div style={{ width: "100%", maxWidth: 1480 }}>
        <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.03em", textAlign: "center", marginBottom: 28 }}>
          Your <span style={{ color: GREEN }}>2026/27 UK Tax</span> Cheat Sheet
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "20px 30px",
                borderRadius: 22,
                backgroundColor: "#FFFFFF",
                border: `4.5px solid ${INK}`,
                boxShadow: `8px 8px 0 ${INK}`,
                opacity: item.beat.val,
                transform: `translateX(${interpolate(item.beat.val, [0, 1], [-40, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  backgroundColor: GREEN,
                  border: `3.5px solid ${INK}`,
                  color: "#FFFFFF",
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 900,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900 }}>{item.title}</div>
                <div style={{ fontSize: 22, color: MUTED, fontWeight: 600, marginTop: 4 }}>{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </UkStage>
  );
};

/* ============================================================================
 * SCENE 13: POUNDWISE OUTRO
 * ========================================================================== */
export const UkOutroScene: React.FC<CustomSceneProps> = ({ durationFrames = 300 }) => {
  const b1 = useBeat(0.05, durationFrames);
  const b2 = useBeat(0.35, durationFrames);

  return (
    <UkStage chapter="Thanks for Watching" stepNum="13/13">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 28,
          maxWidth: 1280,
          opacity: b1.val,
          transform: `scale(${interpolate(b1.val, [0, 1], [0.92, 1])})`,
        }}
      >
        <div style={{ fontSize: 68, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          Make Every Pound Work Harder With <span style={{ color: GREEN }}>Poundwise</span>
        </div>
        <div style={{ fontSize: 28, color: MUTED, fontWeight: 600, maxWidth: 920 }}>
          Subscribe for clear, jargon-free UK personal finance explainers — plus drop your tax questions in the comments!
        </div>
        <div
          style={{
            marginTop: 8,
            padding: "18px 42px",
            borderRadius: 999,
            backgroundColor: GOLD,
            border: `5px solid ${INK}`,
            boxShadow: `8px 8px 0 ${INK}`,
            fontSize: 30,
            fontWeight: 900,
            color: INK,
            opacity: b2.val,
            transform: `translateY(${interpolate(b2.val, [0, 1], [20, 0])}px)`,
          }}
        >
          SUBSCRIBE TO £ POUNDWISE ▶
        </div>
      </div>
    </UkStage>
  );
};
