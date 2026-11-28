import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C, FONT_DISPLAY, FONT_MONO, MarginalSceneProps, ThreePinGrid,
  WideMarginalStage, WhyItMatteredBar, clamp01, trig,
} from "./MarginalWidePrimitives";

const SPRING_CFG = { damping: 14, stiffness: 150 };

interface TelemetryItem {
  label: string;
  value: string;
  color: string;
  pill?: boolean;
}

/**
 * Episode 06 (economics/black-wednesday-1992) — Act 3: Black Wednesday ("bw-3-black-wednesday")
 * Hour-by-hour escalation: 11:00 AM (10%->12%), 2:15 PM (15% threat & £3.3B burned),
 * 7:00 PM (Britain quits ERM, pound -15%, Soros +$1B), and why hiking to 15% backfired.
 */
export const BwAct3BlackWednesday: React.FC<MarginalSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fEleven = trig(wordTimings, "eleven am", fps, 5.5, 0.25);
  const fTwoFifteen = trig(wordTimings, "two fifteen", fps, 13.0, 0.25);
  const fSeven = trig(wordTimings, "seven pm", fps, 22.0, 0.26);
  const fPlunged = trig(wordTimings, "instantly plunged", fps, 26.5, 0.25);
  const fBackfire = trig(wordTimings, "why did hiking rates", fps, 32.0, 0.28);

  const spr = (start: number): number =>
    frame >= start ? clamp01(spring({ frame: frame - start, fps, config: SPRING_CFG })) : 0;

  const pEleven = spr(fEleven);
  const pTwoFifteen = spr(fTwoFifteen);
  const pSeven = spr(fSeven);
  const pPlunged = spr(fPlunged);
  const pBackfire = spr(fBackfire);

  const openRamp = clamp01(interpolate(frame, [0, Math.max(12, fEleven)], [0, 1], { extrapolateRight: "clamp" }));
  const rateNum = 10 + 2 * pEleven + 3 * pTwoFifteen;
  const reservesB = openRamp * 0.4 + pEleven * 0.8 + pTwoFifteen * 2.1;

  const headline =
    frame >= fBackfire ? "Why 15% Interest Rates Backfired on London"
    : frame >= fPlunged ? "Sterling Plunges 15% — Handing Soros Over $1 Billion"
    : frame >= fSeven ? "7:00 PM: Britain Surrenders and Quits the ERM"
    : frame >= fTwoFifteen ? "2:15 PM: 15% Rate Threat & £3.3 Billion Burned"
    : frame >= fEleven ? "11:00 AM: Rates Hiked to 12% — Traders Keep Selling"
    : "Black Wednesday: Billions Dumped in a Single Day";

  const subline = frame >= fBackfire
    ? "Markets called the bluff — British homeowners could never survive 15% mortgages"
    : "September 16, 1992 · Hour by hour inside the Bank of England's failed defense";

  const yearPill =
    frame >= fSeven ? "7:00 PM · EXIT" : frame >= fTwoFifteen ? "2:15 PM · 15%" : frame >= fEleven ? "11:00 AM · 12%" : "SEPT 16, 1992";

  const metrics: TelemetryItem[] = [
    {
      label: "UK BASE RATE",
      value: frame >= fSeven ? "15% REVERSED" : frame >= fTwoFifteen ? `${rateNum.toFixed(1)}% THREAT` : `${rateNum.toFixed(1)}%`,
      color: frame >= fTwoFifteen ? C.oxblood : frame >= fEleven ? C.brass : C.ink,
    },
    {
      label: "RESERVES BURNED",
      value: `£${reservesB.toFixed(1)}B`,
      color: frame >= fTwoFifteen ? C.oxblood : frame >= fEleven ? C.brass : C.ink,
    },
    {
      label: "GBP / ERM PEG",
      value: frame >= fPlunged ? "POUND −15%" : frame >= fSeven ? "QUITS ERM" : frame >= fTwoFifteen ? "PEG CRACKING" : frame >= fEleven ? "SELL-OFF GROWS" : "DM 2.78 FLOOR",
      color: frame >= fTwoFifteen ? C.oxblood : frame >= fEleven ? C.brass : C.forest,
    },
    {
      label: "SOROS POSITION",
      value: frame >= fPlunged ? "+$1.0B PROFIT" : "SHORT $10B",
      color: frame >= fPlunged ? C.forest : C.slate,
      pill: frame >= fPlunged,
    },
  ];

  const cards = [
    {
      tag: "11:00 AM · FIRST HIKE",
      title: "10% → 12% Rate Hike",
      desc: "Bank of England hikes rates two points to defend sterling — yet traders keep dumping pounds.",
      stat: "UK RATE: 12%",
      tone: "brass" as const,
      progress: pEleven,
    },
    {
      tag: "2:15 PM · DESPERATION",
      title: "15% Threat & £3.3B Burned",
      desc: "London threatens a 15% rate and burns £3.3B in reserves buying its own falling currency.",
      stat: "£3.3B RESERVES GONE",
      tone: "danger" as const,
      progress: pTwoFifteen,
    },
    {
      tag: "7:00 PM · SURRENDER",
      title: "Britain Quits the ERM",
      desc: "Britain abandons the peg. Sterling plunges 15%, handing Soros over $1 billion in one day.",
      stat: frame >= fPlunged ? "POUND −15% · SOROS +$1B" : "ERM PEG ABANDONED",
      tone: "ink" as const,
      progress: pSeven,
    },
  ];

  const timelinePct = clamp01(0.08 + openRamp * 0.14 + pEleven * 0.2 + pTwoFifteen * 0.28 + pSeven * 0.3) * 100;
  const stops = [
    { label: "09:00 OPEN", active: true, color: C.ink },
    { label: "11:00 AM · 12%", active: frame >= fEleven, color: C.brass },
    { label: "2:15 PM · 15%", active: frame >= fTwoFifteen, color: C.oxblood },
    { label: "7:00 PM · ERM EXIT", active: frame >= fSeven, color: C.ink },
  ];

  return (
    <WideMarginalStage chapter="03 · BLACK WEDNESDAY" yearPill={yearPill} headline={headline} subline={subline}>
      <div style={{ width: "100%", maxWidth: 1680, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        {/* Live London trading desk telemetry strip */}
        <div
          style={{
            width: "100%", backgroundColor: C.card, borderRadius: 18, padding: "14px 32px",
            border: `3px solid ${frame >= fTwoFifteen ? C.oxblood : C.ink}`,
            boxShadow: "8px 8px 0 rgba(20,20,20,0.10)", display: "flex", alignItems: "center",
          }}
        >
          {metrics.map((m, idx) => (
            <div key={m.label} style={{ flex: 1, borderLeft: idx === 0 ? "none" : `2px solid ${C.border}`, paddingLeft: idx === 0 ? 0 : 26, paddingRight: idx === metrics.length - 1 ? 0 : 18 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>{m.label}</div>
              <div style={{ marginTop: 4, minHeight: 44, display: "flex", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: FONT_MONO, fontSize: 30, fontWeight: 900, lineHeight: 1.1,
                    color: m.pill ? "#FFFDF9" : m.color, padding: m.pill ? "4px 14px" : 0,
                    borderRadius: m.pill ? 10 : 0, backgroundColor: m.pill ? C.forest : "transparent",
                    border: m.pill ? `2px solid ${C.ink}` : "none",
                    transform: m.pill ? `scale(${interpolate(pPlunged, [0, 1], [0.92, 1]).toFixed(3)})` : "none",
                  }}
                >
                  {m.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        <ThreePinGrid cards={cards} />

        {/* Pre-reserved bottom slot: crisis clock swaps seamlessly into WhyItMatteredBar */}
        <div style={{ position: "relative", width: "100%", minHeight: 118, display: "flex", alignItems: "center" }}>
          <div
            style={{
              position: "absolute", inset: 0, backgroundColor: C.paperWarm, border: `3px solid ${C.ink}`,
              borderRadius: 18, padding: "18px 34px", boxShadow: "7px 7px 0 rgba(20,20,20,0.09)",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              opacity: clamp01(1 - pBackfire * 2), pointerEvents: "none",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                WEDNESDAY, SEPTEMBER 16, 1992 · LONDON CRISIS CLOCK
              </span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 800, color: frame >= fTwoFifteen ? C.oxblood : C.ink }}>
                {frame >= fPlunged ? "The peg snaps — $1B won in one afternoon" : frame >= fTwoFifteen ? "Reserves draining by the minute" : "Traders dump billions of pounds"}
              </span>
            </div>
            <div style={{ height: 10, borderRadius: 999, backgroundColor: "rgba(20,20,20,0.12)", overflow: "hidden" }}>
              <div style={{ width: `${timelinePct.toFixed(1)}%`, height: "100%", backgroundColor: frame >= fTwoFifteen ? C.oxblood : C.brass, borderRadius: 999 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900 }}>
              {stops.map((s) => (
                <span key={s.label} style={{ color: s.active ? s.color : C.muted, opacity: s.active ? 1 : 0.45 }}>{s.label}</span>
              ))}
            </div>
          </div>

          <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
            <WhyItMatteredBar
              tag="WHY 15% RATES BACKFIRED"
              text="Traders knew British homeowners could never survive 15% mortgages — proving the Bank of England's threat was an unenforceable bluff."
              tone="danger"
              progress={pBackfire}
              large
            />
          </div>
        </div>
      </div>
    </WideMarginalStage>
  );
};
