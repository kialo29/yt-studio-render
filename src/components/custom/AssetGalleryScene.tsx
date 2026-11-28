import React from "react";
import { AbsoluteFill } from "remotion";
import { THEMES } from "../../themes";
import {
  EDITORIAL_ICON_META,
  EditorialIcon,
} from "../assets/EditorialIcons";

/**
 * Renders a crisp 1920x1080 catalog sheet of all 40 animated MARGINAL. SVG Editorial Icons
 * grouped by category with their exact IDs for instant reference.
 */
export const AssetIconGalleryScene: React.FC = () => {
  const theme = THEMES.marginal;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        padding: "40px 56px 44px",
        fontFamily: theme.fontBody,
        color: theme.text,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          borderBottom: `2px solid ${theme.text}`,
          paddingBottom: 14,
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: 40,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: theme.accent,
            }}
          >
            MARGINAL.
          </span>
          <span
            style={{
              fontFamily: theme.fontDisplay,
              fontSize: 30,
              fontWeight: 700,
              color: theme.text,
            }}
          >
            Animated SVG Editorial Icon Library (40 Reusable Props)
          </span>
        </div>
        <span
          style={{
            fontFamily: theme.fontMono,
            fontSize: 16,
            fontWeight: 700,
            color: theme.textMuted,
          }}
        >
          src/components/assets/EditorialIcons.tsx
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gridTemplateRows: "repeat(5, 1fr)",
          gap: 14,
          flex: 1,
        }}
      >
        {EDITORIAL_ICON_META.map((item) => {
          const catColor =
            item.category === "finance"
              ? "#0F3D2E"
              : item.category === "tax"
                ? "#B91C1C"
                : item.category === "trade"
                  ? "#D97706"
                  : item.category === "economy"
                    ? "#334155"
                    : "#7C2D12";

          return (
            <div
              key={item.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 10px 10px",
                borderRadius: 14,
                backgroundColor: "#FFFDF8",
                border: `1.5px solid ${theme.surfaceBorder}`,
                boxShadow: "0 4px 12px rgba(20, 20, 20, 0.05)",
              }}
            >
              <div
                style={{
                  alignSelf: "flex-end",
                  fontFamily: theme.fontMono,
                  fontSize: 11,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  color: catColor,
                  letterSpacing: "0.08em",
                }}
              >
                {item.category}
              </div>
              <EditorialIcon id={item.id} size={82} theme={theme} animate={false} />
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: theme.text,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "100%",
                }}
              >
                {item.id}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
