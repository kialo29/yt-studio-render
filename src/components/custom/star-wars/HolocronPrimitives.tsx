import React from "react";
import { AbsoluteFill } from "remotion";

export const HOLO = {
  space: "#070A12",
  panel: "rgba(14, 22, 40, 0.90)",
  cyan: "#38BDF8",
  cyanSoft: "rgba(56, 189, 248, 0.14)",
  gold: "#F59E0B",
  goldSoft: "rgba(245, 158, 11, 0.15)",
  sith: "#EF4444",
  sithSoft: "rgba(239, 68, 68, 0.15)",
  text: "#F1F5F9",
  muted: "#94A3B8",
  border: "rgba(56, 189, 248, 0.28)",
};

const FONT_DISPLAY = "'Inter', 'SF Pro Display', system-ui, sans-serif";
const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

/**
 * Reusable Dark Hyperspace / Holocron Archive Stage for Star Wars lore & essay scenes.
 */
export const HolocronStage: React.FC<{
  archiveCode: string;
  eraLabel: string;
  headline: string;
  subline?: string;
  accent?: "cyan" | "gold" | "sith";
  children: React.ReactNode;
}> = ({ archiveCode, eraLabel, headline, subline, accent = "cyan", children }) => {
  const accentColor =
    accent === "sith" ? HOLO.sith : accent === "gold" ? HOLO.gold : HOLO.cyan;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: HOLO.space,
        fontFamily: FONT_DISPLAY,
        color: HOLO.text,
        overflow: "hidden",
      }}
    >
      {/* Subtle tactical holo-grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          pointerEvents: "none",
        }}
      />

      {/* Top HUD bar */}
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
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              backgroundColor: `${accentColor}22`,
              border: `1.5px solid ${accentColor}`,
              color: accentColor,
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.1em",
            }}
          >
            {eraLabel}
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: HOLO.muted,
            }}
          >
            {archiveCode}
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: accentColor,
          }}
        >
          HOLOCRON.
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 102,
          left: 96,
          right: 96,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            color: HOLO.text,
          }}
        >
          {headline}
        </h1>
        {subline && (
          <div style={{ marginTop: 10, fontSize: 22, color: HOLO.muted }}>{subline}</div>
        )}
      </div>

      {/* Main Holocron Stage */}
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
};

/** Clean Holocron lore/transmission callout card */
export const LoreTransmissionCard: React.FC<{
  label: string;
  title: string;
  body: string;
  tone?: "cyan" | "gold" | "sith";
}> = ({ label, title, body, tone = "cyan" }) => {
  const accent = tone === "sith" ? HOLO.sith : tone === "gold" ? HOLO.gold : HOLO.cyan;
  return (
    <div
      style={{
        backgroundColor: HOLO.panel,
        border: `2px solid ${accent}`,
        borderRadius: 16,
        padding: "28px 32px",
        boxShadow: `0 0 28px ${accent}22`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.12em",
          color: accent,
          marginBottom: 10,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: HOLO.text, lineHeight: 1.2 }}>
        {title}
      </div>
      <div style={{ fontSize: 20, color: HOLO.muted, marginTop: 10, lineHeight: 1.45 }}>
        {body}
      </div>
    </div>
  );
};
