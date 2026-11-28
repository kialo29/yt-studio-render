import React from "react";
import { AbsoluteFill } from "remotion";
import { THEMES } from "../../themes";
import {
  CHARACTER_MOODS,
  CharacterMood,
  EDITORIAL_CHARACTER_META,
  EditorialCharacter,
  EditorialCharacterId,
} from "../assets/EditorialCharacters";

const GALLERY_MOOD_BY_ID: Record<EditorialCharacterId, CharacterMood> = {
  economist: "pointing",
  "central-banker": "neutral",
  commuter: "shocked",
  homebuyer: "thinking",
  "ceo-exec": "celebrating",
  regulator: "neutral",
  "retail-investor": "stressed",
  shopper: "thinking",
  founder: "pointing",
  retiree: "celebrating",
};

const MOOD_BADGE_STYLE: Record<
  CharacterMood,
  { bg: string; fg: string; border: string }
> = {
  neutral: {
    bg: "#ECE6D8",
    fg: "#334155",
    border: "rgba(51, 65, 85, 0.35)",
  },
  pointing: {
    bg: "rgba(15, 61, 46, 0.12)",
    fg: "#0F3D2E",
    border: "rgba(15, 61, 46, 0.38)",
  },
  thinking: {
    bg: "rgba(217, 119, 6, 0.14)",
    fg: "#9A5204",
    border: "rgba(217, 119, 6, 0.42)",
  },
  shocked: {
    bg: "rgba(185, 28, 28, 0.12)",
    fg: "#B91C1C",
    border: "rgba(185, 28, 28, 0.4)",
  },
  celebrating: {
    bg: "#FEF3C7",
    fg: "#92400E",
    border: "rgba(217, 119, 6, 0.5)",
  },
  stressed: {
    bg: "rgba(185, 28, 28, 0.12)",
    fg: "#991B1B",
    border: "rgba(185, 28, 28, 0.42)",
  },
};

export interface CharacterGallerySceneProps {
  data?: Record<string, unknown>;
}

/**
 * Renders a crisp 1920x1080 archival broadsheet catalog sheet showcasing all 10
 * animated MARGINAL. Editorial Characters (5 columns × 2 rows) across all 6 moods.
 */
export const CharacterGalleryScene: React.FC<CharacterGallerySceneProps> = ({
  data,
}) => {
  const theme = THEMES.marginal;
  const shouldAnimate = data?.animate === true;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F3EA",
        padding: "34px 50px 36px",
        fontFamily: theme.fontBody,
        color: theme.text,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Broadsheet Masthead Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: `3px solid ${theme.text}`,
          borderBottom: `2px solid ${theme.text}`,
          paddingTop: 12,
          paddingBottom: 12,
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <span
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: 38,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: theme.accent,
              lineHeight: 1,
            }}
          >
            MARGINAL.
          </span>
          <span
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: 27,
              fontWeight: 700,
              color: theme.text,
              lineHeight: 1.1,
            }}
          >
            — Animated Editorial Character Cast (10 Archetypes · 6 Moods)
          </span>
        </div>

        {/* Mood Legend + Source File */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 6,
          }}
        >
          <span
            style={{
              fontFamily: theme.fontMono,
              fontSize: 13,
              fontWeight: 700,
              color: theme.textMuted,
            }}
          >
            src/components/assets/EditorialCharacters.tsx
          </span>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {CHARACTER_MOODS.map((m) => {
              const badge = MOOD_BADGE_STYLE[m];
              return (
                <span
                  key={m}
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 10.5,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    padding: "2px 7px",
                    borderRadius: 999,
                    backgroundColor: badge.bg,
                    color: badge.fg,
                    border: `1px solid ${badge.border}`,
                  }}
                >
                  {m}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5 Columns × 2 Rows Character Specimen Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: 18,
          flex: 1,
          minHeight: 0,
        }}
      >
        {EDITORIAL_CHARACTER_META.map((item, idx) => {
          const mood = GALLERY_MOOD_BY_ID[item.id];
          const badge = MOOD_BADGE_STYLE[mood];
          const indexStr = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={item.id}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "12px 14px 13px",
                borderRadius: 14,
                backgroundColor: "#FFFDF8",
                border: `1.5px solid ${theme.surfaceBorder}`,
                boxShadow: "0 4px 14px rgba(20, 20, 20, 0.055)",
                overflow: "hidden",
              }}
            >
              {/* Card Top Strip: Index Number + Active Preview Mood */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 12,
                    fontWeight: 800,
                    color: theme.textMuted,
                    letterSpacing: "0.06em",
                  }}
                >
                  CAST {indexStr}
                </span>
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 10.5,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    padding: "2px 8px",
                    borderRadius: 999,
                    backgroundColor: badge.bg,
                    color: badge.fg,
                    border: `1px solid ${badge.border}`,
                  }}
                >
                  {mood}
                </span>
              </div>

              {/* Character Illustration Stage */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "2px 0",
                }}
              >
                <EditorialCharacter
                  id={item.id}
                  mood={mood}
                  facing="right"
                  size={246}
                  theme={theme}
                  animate={shouldAnimate}
                  delayFrames={shouldAnimate ? idx * 3 : 0}
                />
              </div>

              {/* Metadata Footer: Exact ID, Role & Signature Prop */}
              <div
                style={{
                  borderTop: "1px solid rgba(20, 20, 20, 0.12)",
                  paddingTop: 9,
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.fontMono,
                      fontSize: 13.5,
                      fontWeight: 800,
                      color: theme.accent,
                      backgroundColor: "rgba(15, 61, 46, 0.08)",
                      padding: "2px 7px",
                      borderRadius: 6,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {item.id}
                  </span>
                  <span
                    style={{
                      fontFamily: theme.fontDisplay,
                      fontSize: 14,
                      fontWeight: 700,
                      color: theme.text,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.role}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: theme.fontBody,
                    fontSize: 12,
                    fontWeight: 500,
                    color: theme.textMuted,
                    lineHeight: 1.3,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    marginTop: 2,
                  }}
                >
                  <strong style={{ color: theme.text, fontWeight: 700 }}>
                    Prop:
                  </strong>{" "}
                  {item.signatureProp}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export default CharacterGalleryScene;
