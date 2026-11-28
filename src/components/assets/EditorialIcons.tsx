import React, { useId } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEMES, ThemePalette } from "../../themes";

export const EDITORIAL_ICON_IDS = [
  // Finance (10)
  "banknote",
  "coin-stack",
  "credit-card",
  "gold-bar",
  "bank-vault",
  "central-bank",
  "piggy-bank",
  "wallet",
  "chart-up",
  "chart-down",
  // Tax (8)
  "tax-form",
  "gavel",
  "balance-scale",
  "stamp-approved",
  "stamp-taxed",
  "briefcase",
  "shield-haven",
  "percent-badge",
  // Trade (8)
  "cargo-ship",
  "airplane",
  "factory",
  "oil-barrel",
  "microchip",
  "globe-trade",
  "port-crane",
  "supply-truck",
  // Economy (8)
  "house",
  "apartment-block",
  "shopping-cart",
  "coffee-cup",
  "paycheck",
  "magnifying-glass",
  "clock-interest",
  "commuter",
  // Editorial (6)
  "arrow-curved",
  "red-circle",
  "newspaper",
  "sec-filing",
  "alert-triangle",
  "crown-monopoly",
] as const;

export type EditorialIconId = (typeof EDITORIAL_ICON_IDS)[number];

export type EditorialIconCategory =
  | "finance"
  | "tax"
  | "trade"
  | "economy"
  | "editorial";

export interface EditorialIconMeta {
  id: EditorialIconId;
  label: string;
  category: EditorialIconCategory;
}

export const EDITORIAL_ICON_META: EditorialIconMeta[] = [
  // Finance (10)
  { id: "banknote", label: "Banknote", category: "finance" },
  { id: "coin-stack", label: "Coin Stack", category: "finance" },
  { id: "credit-card", label: "Credit Card", category: "finance" },
  { id: "gold-bar", label: "Gold Bullion", category: "finance" },
  { id: "bank-vault", label: "Bank Vault", category: "finance" },
  { id: "central-bank", label: "Central Bank", category: "finance" },
  { id: "piggy-bank", label: "Piggy Bank", category: "finance" },
  { id: "wallet", label: "Wallet", category: "finance" },
  { id: "chart-up", label: "Chart Up", category: "finance" },
  { id: "chart-down", label: "Chart Down", category: "finance" },
  // Tax (8)
  { id: "tax-form", label: "Tax Form", category: "tax" },
  { id: "gavel", label: "Gavel", category: "tax" },
  { id: "balance-scale", label: "Balance Scale", category: "tax" },
  { id: "stamp-approved", label: "Stamp Approved", category: "tax" },
  { id: "stamp-taxed", label: "Stamp Taxed", category: "tax" },
  { id: "briefcase", label: "Briefcase", category: "tax" },
  { id: "shield-haven", label: "Tax Haven Shield", category: "tax" },
  { id: "percent-badge", label: "Percent Badge", category: "tax" },
  // Trade (8)
  { id: "cargo-ship", label: "Cargo Ship", category: "trade" },
  { id: "airplane", label: "Freight Airplane", category: "trade" },
  { id: "factory", label: "Factory", category: "trade" },
  { id: "oil-barrel", label: "Oil Barrel", category: "trade" },
  { id: "microchip", label: "Microchip", category: "trade" },
  { id: "globe-trade", label: "Global Trade", category: "trade" },
  { id: "port-crane", label: "Port Crane", category: "trade" },
  { id: "supply-truck", label: "Supply Truck", category: "trade" },
  // Economy (8)
  { id: "house", label: "House", category: "economy" },
  { id: "apartment-block", label: "Apartment Block", category: "economy" },
  { id: "shopping-cart", label: "Shopping Cart", category: "economy" },
  { id: "coffee-cup", label: "Coffee Cup", category: "economy" },
  { id: "paycheck", label: "Paycheck", category: "economy" },
  { id: "magnifying-glass", label: "Audit Lens", category: "economy" },
  { id: "clock-interest", label: "Compound Clock", category: "economy" },
  { id: "commuter", label: "Commuter", category: "economy" },
  // Editorial (6)
  { id: "arrow-curved", label: "Curved Arrow", category: "editorial" },
  { id: "red-circle", label: "Red Circle", category: "editorial" },
  { id: "newspaper", label: "Financial Press", category: "editorial" },
  { id: "sec-filing", label: "SEC Filing", category: "editorial" },
  { id: "alert-triangle", label: "Alert Warning", category: "editorial" },
  { id: "crown-monopoly", label: "Monopoly Crown", category: "editorial" },
];

export interface EditorialIconProps {
  id: EditorialIconId;
  size?: number;
  theme?: ThemePalette;
  animate?: boolean;
  frame?: number;
  fps?: number;
  style?: React.CSSProperties;
  className?: string;
}

interface EditorialPalette {
  ink: string;
  inkMuted: string;
  paper: string;
  paperShade: string;
  shadow: string;
  accent: string;
  accentTint: string;
  brass: string;
  brassLight: string;
  brassDeep: string;
  danger: string;
  dangerTint: string;
  success: string;
  slate: string;
  slateLight: string;
  glint: string;
  isDark: boolean;
}

const SW = 2.75;
const SW_MED = 2.1;
const SW_THIN = 1.5;

function resolvePalette(theme: ThemePalette): EditorialPalette {
  const isDark = theme.isDark;
  const isMarginal = theme.name === "marginal";
  const isVox = theme.name === "vox-paper";

  return {
    ink: isDark ? "#F8FAFC" : "#141414",
    inkMuted: isDark ? "#CBD5E1" : "#3F3F46",
    paper: isDark ? "#1E293B" : "#FAF6EE",
    paperShade: isDark ? "#0F172A" : "#E6DFCE",
    shadow: isDark ? "rgba(0, 0, 0, 0.55)" : "rgba(20, 20, 20, 0.14)",
    accent: theme.accent,
    accentTint: isDark
      ? "#1B3447"
      : isMarginal
        ? "#CFE0D6"
        : isVox
          ? "#F5E2BC"
          : "#D5E5DC",
    brass: theme.accentSecondary,
    brassLight: isDark ? "#FCD34D" : "#FDE68A",
    brassDeep: isDark ? "#B45309" : "#9A5B06",
    danger: theme.danger,
    dangerTint: isDark ? "#4A1D28" : "#F8D5D5",
    success: theme.success,
    slate: isDark ? "#3B4A61" : "#64748B",
    slateLight: isDark ? "#4F607A" : "#CBD5E1",
    glint: isDark ? "#FFFFFF" : "#FFFDF9",
    isDark,
  };
}

interface RenderCtx {
  p: EditorialPalette;
  t: number;
  animated: boolean;
  uid: string;
}

function renderIconGeometry(
  id: EditorialIconId,
  ctx: RenderCtx
): React.ReactNode {
  const { p, t, animated, uid } = ctx;
  const strokeProps = {
    stroke: p.ink,
    strokeWidth: SW,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const medStroke = {
    stroke: p.ink,
    strokeWidth: SW_MED,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const thinStroke = {
    stroke: p.ink,
    strokeWidth: SW_THIN,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (id) {
    // =========================================================================
    // FINANCE (10)
    // =========================================================================
    case "banknote": {
      const dy = animated ? Math.sin(t * 2.2) * 1.8 : 0;
      const rot = animated ? Math.sin(t * 1.6) * 1.6 : 0;
      return (
        <g transform={`translate(0 ${dy}) rotate(${rot} 48 48)`}>
          {/* Stacked backing bill */}
          <rect
            x="14"
            y="30"
            width="72"
            height="42"
            rx="4"
            fill={p.paperShade}
            {...strokeProps}
          />
          {/* Front editorial currency bill */}
          <rect
            x="10"
            y="24"
            width="72"
            height="42"
            rx="4"
            fill={p.accent}
            {...strokeProps}
          />
          {/* Engraved cream inner frame */}
          <rect
            x="16"
            y="30"
            width="60"
            height="30"
            rx="2"
            fill={p.accentTint}
            {...medStroke}
          />
          {/* Security band */}
          <rect x="61" y="30" width="6" height="30" fill={p.brassLight} opacity={0.75} />
          {/* Corner brass pips */}
          <circle cx="21" cy="35" r="2.2" fill={p.brass} />
          <circle cx="71" cy="35" r="2.2" fill={p.brass} />
          <circle cx="21" cy="55" r="2.2" fill={p.brass} />
          <circle cx="71" cy="55" r="2.2" fill={p.brass} />
          {/* Central medallion */}
          <ellipse
            cx="46"
            cy="45"
            rx="12.5"
            ry="13.5"
            fill={p.paper}
            {...medStroke}
          />
          {/* Vector currency "$" glyph */}
          <path
            d="M46 36.5v17M50 40.5c0-2-1.8-3-4-3s-4 1.1-4 3c0 4.2 8 2.4 8 6.8 0 2-1.8 3.2-4 3.2s-4-1.2-4-3.2"
            fill="none"
            stroke={p.accent}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Engraving side lines */}
          <path d="M23 43h7M23 47h7M62 43h7M62 47h7" {...thinStroke} />
        </g>
      );
    }

    case "coin-stack": {
      const topBob = animated ? Math.sin(t * 2.8) * 1.5 : 0;
      const gleam = animated ? 0.55 + 0.45 * Math.sin(t * 3.6) : 0.85;
      return (
        <g>
          {/* Ground editorial shadow */}
          <ellipse cx="48" cy="79" rx="34" ry="6" fill={p.shadow} />

          {/* Back-right shorter stack (3 coins) */}
          <path
            d="M44 52v22c0 4.4 9.8 8 22 8s22-3.6 22-8V52"
            fill={p.brassDeep}
            {...strokeProps}
          />
          <path d="M44 60c0 4.4 9.8 8 22 8s22-3.6 22-8" fill="none" {...medStroke} />
          <path d="M44 68c0 4.4 9.8 8 22 8s22-3.6 22-8" fill="none" {...medStroke} />
          <ellipse cx="66" cy="52" rx="22" ry="8" fill={p.brass} {...strokeProps} />
          <ellipse cx="66" cy="52" rx="15" ry="4.5" fill={p.brassLight} {...thinStroke} />

          {/* Front-left taller stack (4 coins) */}
          <path
            d="M12 38v36c0 4.8 10.3 8.5 23 8.5s23-3.7 23-8.5V38"
            fill={p.brass}
            {...strokeProps}
          />
          {/* Shaded right cylinder flank */}
          <path
            d="M41 45.8v36c9.6-1 17-4.1 17-7.8V38c0 3.7-7.4 6.8-17 7.8z"
            fill={p.brassDeep}
            opacity={0.45}
          />
          <path d="M12 47c0 4.8 10.3 8.5 23 8.5s23-3.7 23-8.5" fill="none" {...medStroke} />
          <path d="M12 56c0 4.8 10.3 8.5 23 8.5s23-3.7 23-8.5" fill="none" {...medStroke} />
          <path d="M12 65c0 4.8 10.3 8.5 23 8.5s23-3.7 23-8.5" fill="none" {...medStroke} />
          {/* Re-stroke front outer contour cleanly */}
          <path
            d="M12 38v36c0 4.8 10.3 8.5 23 8.5s23-3.7 23-8.5V38"
            fill="none"
            {...strokeProps}
          />

          {/* Top coin with gentle micro-lift */}
          <g transform={`translate(0 ${topBob})`}>
            <path
              d="M12 28v10c0 4.8 10.3 8.5 23 8.5s23-3.7 23-8.5V28"
              fill={p.brass}
              {...strokeProps}
            />
            <ellipse cx="35" cy="28" rx="23" ry="8.5" fill={p.brassLight} {...strokeProps} />
            <ellipse cx="35" cy="28" rx="16" ry="5" fill={p.paper} opacity={0.55} {...thinStroke} />
            {/* Specular gleam star */}
            <g opacity={gleam}>
              <path
                d="M24 14l1.5 4.2L30 19.7l-4.5 1.5L24 25.5l-1.5-4.3L18 19.7l4.5-1.5z"
                fill={p.glint}
                stroke={p.ink}
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>
      );
    }

    case "credit-card": {
      const dy = animated ? Math.sin(t * 2.1) * 1.8 : 0;
      const glint = animated ? 0.4 + 0.6 * Math.abs(Math.sin(t * 2.6)) : 0.7;
      return (
        <g transform={`translate(0 ${dy})`}>
          {/* Back angled shadow card */}
          <rect
            x="16"
            y="24"
            width="68"
            height="44"
            rx="6"
            fill={p.paperShade}
            transform="rotate(-7 50 46)"
            {...strokeProps}
          />
          {/* Front main card */}
          <g transform="rotate(3 48 50)">
            <rect
              x="12"
              y="28"
              width="70"
              height="44"
              rx="6"
              fill={p.accent}
              {...strokeProps}
            />
            {/* Top editorial stripe */}
            <rect x="13.5" y="36" width="67" height="7" fill={p.ink} opacity={0.28} />
            {/* Brass EMV chip */}
            <rect
              x="20"
              y="46"
              width="14"
              height="11"
              rx="2"
              fill={p.brassLight}
              {...medStroke}
            />
            <path d="M27 46v11M20 51.5h14" {...thinStroke} />
            {/* Chip glint */}
            <line
              x1="22"
              y1="48"
              x2="25"
              y2="48"
              stroke={p.glint}
              strokeWidth={1.8}
              strokeLinecap="round"
              opacity={glint}
            />
            {/* Card number embossed dashes */}
            <path
              d="M20 64h10M34 64h10M48 64h10"
              stroke={p.paper}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            {/* Dual overlapping network circles */}
            <circle cx="65" cy="54" r="6" fill={p.danger} {...medStroke} />
            <circle cx="71.5" cy="54" r="6" fill={p.brass} opacity={0.92} {...medStroke} />
          </g>
        </g>
      );
    }

    case "gold-bar": {
      const sparkle1 = animated ? 0.5 + 0.5 * Math.sin(t * 3.8) : 0.9;
      const sparkle2 = animated ? 0.5 + 0.5 * Math.cos(t * 3.1) : 0.8;
      const drawIngot = (x: number, y: number) => (
        <g transform={`translate(${x} ${y})`}>
          {/* Left-front trapezoid face */}
          <polygon points="0,20 7,6 31,6 38,20" fill={p.brass} {...strokeProps} />
          {/* Top bright bevel */}
          <polygon points="7,6 12,11 26,11 31,6" fill={p.brassLight} {...medStroke} />
          {/* Shaded right facet */}
          <polygon points="26,11 31,6 38,20 31,20" fill={p.brassDeep} opacity={0.45} />
          {/* Re-stroke contour */}
          <polygon points="0,20 7,6 31,6 38,20" fill="none" {...strokeProps} />
          {/* Purity stamp bar */}
          <line x1="14" y1="15.5" x2="24" y2="15.5" {...thinStroke} />
        </g>
      );

      return (
        <g>
          {/* Base shadow */}
          <ellipse cx="48" cy="76" rx="40" ry="5.5" fill={p.shadow} />
          {/* Bottom two ingots */}
          {drawIngot(9, 52)}
          {drawIngot(49, 52)}
          {/* Top resting ingot */}
          {drawIngot(29, 34)}
          {/* Editorial glints */}
          <path
            d="M22 18l1.6 4.4L28 24l-4.4 1.6L22 30l-1.6-4.4L16 24l4.4-1.6z"
            fill={p.brassLight}
            stroke={p.ink}
            strokeWidth={1.6}
            strokeLinejoin="round"
            opacity={sparkle1}
          />
          <path
            d="M74 22l1.2 3.3L78.5 26.5l-3.3 1.2L74 31l-1.2-3.3-3.3-1.2 3.3-1.2z"
            fill={p.glint}
            stroke={p.ink}
            strokeWidth={1.5}
            strokeLinejoin="round"
            opacity={sparkle2}
          />
        </g>
      );
    }

    case "bank-vault": {
      const wheelRot = animated ? Math.sin(t * 1.4) * 35 : 0;
      return (
        <g>
          {/* Offset shadow */}
          <rect x="17" y="18" width="68" height="66" rx="10" fill={p.shadow} />
          {/* Heavy steel vault housing */}
          <rect
            x="13"
            y="14"
            width="68"
            height="66"
            rx="10"
            fill={p.slate}
            {...strokeProps}
          />
          {/* Inner cream/metal panel */}
          <rect
            x="20"
            y="21"
            width="54"
            height="52"
            rx="6"
            fill={p.paperShade}
            {...medStroke}
          />
          {/* Corner steel rivets */}
          <circle cx="24" cy="25" r="1.8" fill={p.ink} />
          <circle cx="70" cy="25" r="1.8" fill={p.ink} />
          <circle cx="24" cy="69" r="1.8" fill={p.ink} />
          <circle cx="70" cy="69" r="1.8" fill={p.ink} />
          {/* Heavy side hinges on left */}
          <rect x="9" y="26" width="7" height="12" rx="2" fill={p.brass} {...medStroke} />
          <rect x="9" y="56" width="7" height="12" rx="2" fill={p.brass} {...medStroke} />
          {/* Heavy locking bolts on right */}
          <rect x="75" y="34" width="10" height="7" rx="1.5" fill={p.brassLight} {...medStroke} />
          <rect x="75" y="53" width="10" height="7" rx="1.5" fill={p.brassLight} {...medStroke} />
          {/* Circular armored vault door */}
          <circle cx="47" cy="47" r="20" fill={p.accent} {...strokeProps} />
          <circle cx="47" cy="47" r="14.5" fill={p.paper} {...medStroke} />
          {/* Animated brass combination wheel */}
          <g transform={`rotate(${wheelRot} 47 47)`}>
            <path
              d="M47 34v26M34 47h26M38 38l18 18M56 38L38 56"
              stroke={p.brassDeep}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <circle cx="47" cy="47" r="9.5" fill="none" stroke={p.brass} strokeWidth={3.5} />
            <circle cx="47" cy="47" r="9.5" fill="none" {...thinStroke} />
            <circle cx="47" cy="47" r="4.8" fill={p.brassLight} {...medStroke} />
          </g>
        </g>
      );
    }

    case "central-bank": {
      const pulse = animated ? 1 + Math.sin(t * 2.4) * 0.05 : 1;
      return (
        <g>
          {/* Ground shadow */}
          <rect x="12" y="79" width="74" height="5" rx="2.5" fill={p.shadow} />
          {/* Stepped marble plinth */}
          <rect x="11" y="73" width="74" height="7" rx="1.5" fill={p.paperShade} {...strokeProps} />
          <rect x="16" y="67" width="64" height="6" rx="1" fill={p.paper} {...strokeProps} />
          {/* Recessed dark portico wall */}
          <rect x="20" y="38" width="56" height="29" fill={p.accent} {...strokeProps} />
          {/* Arched bronze entrance doorway */}
          <path
            d="M41 67V52a7 7 0 0 1 14 0v15z"
            fill={p.brass}
            {...medStroke}
          />
          {/* 4 classical columns */}
          {[22, 33, 56, 67].map((cx) => (
            <g key={cx}>
              <rect x={cx} y="40" width="7" height="27" fill={p.paper} {...medStroke} />
              <line x1={cx + 3.5} y1="42" x2={cx + 3.5} y2="65" stroke={p.paperShade} strokeWidth={1.6} />
              <rect x={cx - 1.5} y="38" width="10" height="3.2" fill={p.paperShade} {...thinStroke} />
            </g>
          ))}
          {/* Entablature frieze */}
          <rect x="14" y="33" width="68" height="6" rx="1" fill={p.paperShade} {...strokeProps} />
          {/* Triangular neoclassical pediment */}
          <polygon points="10,33 48,13 86,33" fill={p.accent} {...strokeProps} />
          <polygon points="21,30 48,17 75,30" fill={p.paper} {...medStroke} />
          {/* Pediment brass medallion */}
          <g transform={`translate(48 25.5) scale(${pulse}) translate(-48 -25.5)`}>
            <circle cx="48" cy="25.5" r="4" fill={p.brass} {...thinStroke} />
          </g>
        </g>
      );
    }

    case "piggy-bank": {
      const coinY = animated ? Math.sin(t * 3.2) * 3.2 : 0;
      return (
        <g>
          {/* Ground shadow */}
          <ellipse cx="48" cy="79" rx="30" ry="5" fill={p.shadow} />
          {/* Hovering brass coin dropping into slot */}
          <g transform={`translate(0 ${coinY})`}>
            <circle cx="48" cy="18" r="7.5" fill={p.brassLight} {...strokeProps} />
            <circle cx="48" cy="18" r="4" fill={p.brass} {...thinStroke} />
          </g>
          {/* Back legs */}
          <rect x="33" y="65" width="9" height="12" rx="3" fill={p.danger} {...strokeProps} />
          <rect x="57" y="65" width="9" height="12" rx="3" fill={p.danger} {...strokeProps} />
          {/* Curled tail */}
          <path
            d="M73 48c6-1 8-6 4-8-3-1.5-5 1.5-3 4 1.5 2 5 2 7 0"
            fill="none"
            {...strokeProps}
          />
          {/* Plump editorial piggy body */}
          <ellipse cx="48" cy="52" rx="26" ry="20" fill={p.dangerTint} {...strokeProps} />
          {/* Shaded underside belly */}
          <path
            d="M26 57c5 9 16 14 27 13 9-.8 17-5.5 20-13-5 6-14 9-24 9s-18-3-23-9z"
            fill={p.danger}
            opacity={0.28}
          />
          {/* Snout */}
          <rect x="13" y="45" width="11" height="14" rx="5" fill={p.danger} {...strokeProps} />
          <circle cx="17" cy="50" r="1.4" fill={p.paper} />
          <circle cx="20.5" cy="50" r="1.4" fill={p.paper} />
          {/* Ear */}
          <path d="M32 34c-2-7 5-10 9-4" fill={p.danger} {...strokeProps} />
          {/* Front legs */}
          <rect x="29" y="66" width="9" height="12" rx="3" fill={p.dangerTint} {...strokeProps} />
          <rect x="53" y="66" width="9" height="12" rx="3" fill={p.dangerTint} {...strokeProps} />
          {/* Coin slot on back */}
          <path d="M40 36h16" stroke={p.ink} strokeWidth={4} strokeLinecap="round" />
          {/* Eye */}
          <circle cx="31" cy="46" r="2.5" fill={p.ink} />
          {/* Cheek brass accent */}
          <circle cx="36" cy="53" r="3" fill={p.brass} opacity={0.45} />
        </g>
      );
    }

    case "wallet": {
      const billLift = animated ? Math.sin(t * 2.5) * 2.5 : 0;
      return (
        <g>
          {/* Drop shadow */}
          <rect x="16" y="34" width="66" height="46" rx="7" fill={p.shadow} />
          {/* Peeking banknote */}
          <g transform={`translate(0 ${billLift})`}>
            <rect
              x="22"
              y="18"
              width="48"
              height="24"
              rx="3"
              fill={p.success}
              transform="rotate(-4 46 30)"
              {...strokeProps}
            />
            <circle
              cx="46"
              cy="28"
              r="5.5"
              fill={p.paper}
              transform="rotate(-4 46 30)"
              {...thinStroke}
            />
          </g>
          {/* Back wallet flap edge */}
          <path
            d="M14 34c0-4 3-7 7-7h52c3 0 6 2.5 6 6v6H14v-5z"
            fill={p.paperShade}
            {...strokeProps}
          />
          {/* Main leather wallet body */}
          <rect
            x="13"
            y="32"
            width="66"
            height="46"
            rx="7"
            fill={p.accent}
            {...strokeProps}
          />
          {/* Stitched editorial border */}
          <rect
            x="19"
            y="38"
            width="54"
            height="34"
            rx="4"
            fill="none"
            stroke={p.paper}
            strokeWidth={1.6}
            strokeDasharray="4 3.5"
            opacity={0.75}
          />
          {/* Brass snap clasp strap */}
          <rect
            x="58"
            y="47"
            width="25"
            height="16"
            rx="6"
            fill={p.brass}
            {...strokeProps}
          />
          <circle cx="67" cy="55" r="3.5" fill={p.brassLight} {...medStroke} />
        </g>
      );
    }

    case "chart-up": {
      const nudge = animated ? Math.sin(t * 2.6) * 2 : 0;
      return (
        <g>
          {/* Editorial frame shadow */}
          <rect x="16" y="18" width="68" height="66" rx="6" fill={p.shadow} />
          {/* Chart card */}
          <rect x="12" y="14" width="68" height="66" rx="6" fill={p.paper} {...strokeProps} />
          {/* Subtle horizontal gridlines */}
          <path
            d="M20 30h52M20 44h52M20 58h52"
            stroke={p.paperShade}
            strokeWidth={1.6}
          />
          {/* Rising shaded bars */}
          <rect x="22" y="58" width="9" height="13" rx="1.5" fill={p.accentTint} {...thinStroke} />
          <rect x="35" y="49" width="9" height="22" rx="1.5" fill={p.accentTint} {...thinStroke} />
          <rect x="48" y="42" width="9" height="29" rx="1.5" fill={p.brassLight} {...thinStroke} />
          <rect x="61" y="31" width="9" height="40" rx="1.5" fill={p.accent} {...thinStroke} />
          {/* Axes */}
          <path d="M19 22v50h54" fill="none" {...medStroke} />
          {/* Bold upward trendline */}
          <g transform={`translate(0 ${-nudge * 0.4})`}>
            <polyline
              points="23,54 38,44 50,47 68,24"
              fill="none"
              stroke={p.success}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="58,24 68,24 68,34"
              fill="none"
              stroke={p.success}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="23" cy="54" r="3" fill={p.paper} stroke={p.ink} strokeWidth={2} />
            <circle cx="38" cy="44" r="3" fill={p.paper} stroke={p.ink} strokeWidth={2} />
            <circle cx="50" cy="47" r="3" fill={p.paper} stroke={p.ink} strokeWidth={2} />
          </g>
        </g>
      );
    }

    case "chart-down": {
      const nudge = animated ? Math.sin(t * 2.6) * 2 : 0;
      return (
        <g>
          {/* Editorial frame shadow */}
          <rect x="16" y="18" width="68" height="66" rx="6" fill={p.shadow} />
          {/* Chart card */}
          <rect x="12" y="14" width="68" height="66" rx="6" fill={p.paper} {...strokeProps} />
          {/* Subtle gridlines */}
          <path
            d="M20 30h52M20 44h52M20 58h52"
            stroke={p.paperShade}
            strokeWidth={1.6}
          />
          {/* Shaded decline polygon */}
          <polygon
            points="23,28 38,39 50,34 68,62 68,71 23,71"
            fill={p.dangerTint}
          />
          {/* Axes */}
          <path d="M19 22v50h54" fill="none" {...medStroke} />
          {/* Bold oxblood downward crash line */}
          <g transform={`translate(0 ${nudge * 0.4})`}>
            <polyline
              points="23,28 38,39 50,34 68,62"
              fill="none"
              stroke={p.danger}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="58,62 68,62 68,52"
              fill="none"
              stroke={p.danger}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="23" cy="28" r="3" fill={p.paper} stroke={p.ink} strokeWidth={2} />
            <circle cx="38" cy="39" r="3" fill={p.paper} stroke={p.ink} strokeWidth={2} />
            <circle cx="50" cy="34" r="3" fill={p.paper} stroke={p.ink} strokeWidth={2} />
          </g>
        </g>
      );
    }

    // =========================================================================
    // TAX (8)
    // =========================================================================
    case "tax-form": {
      const dy = animated ? Math.sin(t * 2.0) * 1.6 : 0;
      return (
        <g transform={`translate(0 ${dy})`}>
          {/* Back sheet */}
          <rect x="24" y="16" width="54" height="68" rx="4" fill={p.paperShade} {...strokeProps} />
          {/* Main tax return sheet */}
          <path
            d="M18 12h42l14 14v56a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z"
            fill={p.paper}
            {...strokeProps}
          />
          {/* Dog-eared corner */}
          <polygon points="60,12 60,26 74,26" fill={p.paperShade} {...medStroke} />
          {/* Official header band */}
          <rect x="24" y="20" width="30" height="9" rx="2" fill={p.accent} {...thinStroke} />
          <path d="M28 24.5h22" stroke={p.paper} strokeWidth={2.2} strokeLinecap="round" />
          {/* Ledger rows & checkboxes */}
          <rect x="24" y="36" width="7" height="7" rx="1" fill={p.brassLight} {...thinStroke} />
          <path d="M36 39.5h30" {...medStroke} />
          <rect x="24" y="48" width="7" height="7" rx="1" fill={p.accentTint} {...thinStroke} />
          <path d="M25.5 51.5l2 2 4-4.5" fill="none" stroke={p.success} strokeWidth={2} strokeLinecap="round" />
          <path d="M36 51.5h24" {...medStroke} />
          <rect x="24" y="60" width="7" height="7" rx="1" fill={p.dangerTint} {...thinStroke} />
          <path d="M36 63.5h28" {...medStroke} />
          {/* Red due-amount stamp / signature squiggle */}
          <path
            d="M25 75c5-4 8 3 13-1s8 2 12-1"
            fill="none"
            stroke={p.danger}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <circle cx="62" cy="73" r="5.5" fill={p.brass} {...thinStroke} />
        </g>
      );
    }

    case "gavel": {
      const tap = animated ? Math.pow(Math.max(0, Math.sin(t * 2.6)), 3) * -12 : 0;
      return (
        <g>
          {/* Sound block shadow */}
          <ellipse cx="36" cy="80" rx="24" ry="4.5" fill={p.shadow} />
          {/* Circular wooden/brass sound block */}
          <rect x="14" y="70" width="44" height="9" rx="3" fill={p.brass} {...strokeProps} />
          <rect x="20" y="64" width="32" height="7" rx="2" fill={p.paperShade} {...strokeProps} />
          {/* Impact callout ticks */}
          <path
            d="M17 56l4 3M14 63h4M55 56l-4 3"
            stroke={p.danger}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          {/* Pivoting gavel */}
          <g transform={`rotate(${tap} 74 68)`}>
            {/* Turned handle */}
            <path
              d="M44 43L76 71a4.2 4.2 0 0 1-5.8 6L38 49z"
              fill={p.brass}
              {...strokeProps}
            />
            {/* Gavel head */}
            <g transform="rotate(-42 39 39)">
              <rect x="22" y="29" width="34" height="20" rx="3" fill={p.accent} {...strokeProps} />
              {/* Brass end caps */}
              <rect x="18" y="27" width="8" height="24" rx="2.5" fill={p.brassLight} {...strokeProps} />
              <rect x="52" y="27" width="8" height="24" rx="2.5" fill={p.brassLight} {...strokeProps} />
              {/* Center collar */}
              <line x1="39" y1="29" x2="39" y2="49" stroke={p.paper} strokeWidth={2} opacity={0.5} />
            </g>
          </g>
        </g>
      );
    }

    case "balance-scale": {
      const tilt = animated ? Math.sin(t * 1.9) * 6.5 : 3;
      const rad = (tilt * Math.PI) / 180;
      const arm = 27;
      const leftX = 48 - Math.cos(rad) * arm;
      const leftY = 30 - Math.sin(rad) * arm;
      const rightX = 48 + Math.cos(rad) * arm;
      const rightY = 30 + Math.sin(rad) * arm;

      return (
        <g>
          {/* Base shadow */}
          <ellipse cx="48" cy="82" rx="26" ry="4.5" fill={p.shadow} />
          {/* Pedestal base */}
          <path d="M26 80h44l-5-8H31z" fill={p.accent} {...strokeProps} />
          {/* Central pillar */}
          <rect x="44.5" y="24" width="7" height="48" rx="2" fill={p.paperShade} {...strokeProps} />
          {/* Finial top */}
          <circle cx="48" cy="20" r="5" fill={p.brass} {...strokeProps} />

          {/* Tilting crossbar */}
          <line
            x1={leftX}
            y1={leftY}
            x2={rightX}
            y2={rightY}
            stroke={p.ink}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <circle cx="48" cy="30" r="4.2" fill={p.brassLight} {...medStroke} />

          {/* Left hanging pan (stays level!) */}
          <g transform={`translate(${leftX} ${leftY})`}>
            <path d="M0 0L-11 22M0 0L11 22" {...thinStroke} />
            {/* Small gold weight on left pan */}
            <circle cx="0" cy="19" r="4.5" fill={p.brass} {...thinStroke} />
            <path d="M-13 22h26c-1.5 6.5-6.5 9.5-13 9.5S-11.5 28.5-13 22z" fill={p.paper} {...strokeProps} />
          </g>

          {/* Right hanging pan (stays level!) */}
          <g transform={`translate(${rightX} ${rightY})`}>
            <path d="M0 0L-11 22M0 0L11 22" {...thinStroke} />
            {/* Tax block weight on right pan */}
            <rect x="-5" y="14" width="10" height="8" rx="1.5" fill={p.danger} {...thinStroke} />
            <path d="M-13 22h26c-1.5 6.5-6.5 9.5-13 9.5S-11.5 28.5-13 22z" fill={p.paper} {...strokeProps} />
          </g>
        </g>
      );
    }

    case "stamp-approved": {
      const press = animated ? Math.max(0, Math.sin(t * 2.4)) * 3.5 : 0;
      return (
        <g>
          {/* Paper slip underneath */}
          <rect x="14" y="62" width="68" height="22" rx="4" fill={p.paper} {...strokeProps} />
          {/* Approved green impression badge */}
          <rect x="24" y="67" width="48" height="12" rx="2.5" fill={p.accentTint} stroke={p.success} strokeWidth={2} />
          <path
            d="M36 73l3.5 3.5 7-7"
            fill="none"
            stroke={p.success}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M51 73h13" stroke={p.success} strokeWidth={2.5} strokeLinecap="round" />

          {/* Rubber stamp handle & mount */}
          <g transform={`translate(0 ${press})`}>
            {/* Rubber pad */}
            <rect x="26" y="54" width="44" height="6" rx="2" fill={p.success} {...medStroke} />
            {/* Wooden/slate mount base */}
            <path
              d="M22 46c0-4 3-7 7-7h38c4 0 7 3 7 7v8H22v-8z"
              fill={p.accent}
              {...strokeProps}
            />
            {/* Brass neck collar */}
            <rect x="41" y="31" width="14" height="8" rx="2" fill={p.brass} {...medStroke} />
            {/* Turned knob handle */}
            <path
              d="M38 22c0-6 4.5-10 10-10s10 4 10 10c0 4-2.5 7-4.5 9h-11c-2-2-4.5-5-4.5-9z"
              fill={p.brassLight}
              {...strokeProps}
            />
            {/* Highlight arc on knob */}
            <path d="M43 17a5 5 0 0 1 6-2" fill="none" stroke={p.glint} strokeWidth={2} strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case "stamp-taxed": {
      const pulse = animated ? 1 + Math.sin(t * 2.5) * 0.025 : 1;
      return (
        <g>
          {/* Underlying cream ledger slip */}
          <rect x="14" y="14" width="60" height="68" rx="4" fill={p.paper} {...strokeProps} />
          <path d="M23 26h42M23 35h32M23 64h40M23 72h26" stroke={p.paperShade} strokeWidth={3} strokeLinecap="round" />

          {/* Bold angled oxblood editorial ink stamp */}
          <g transform={`translate(50 49) scale(${pulse}) rotate(-14) translate(-50 -49)`}>
            <rect
              x="12"
              y="34"
              width="76"
              height="30"
              rx="4"
              fill={p.dangerTint}
              stroke={p.danger}
              strokeWidth={3.5}
            />
            <rect
              x="16.5"
              y="38.5"
              width="67"
              height="21"
              rx="2"
              fill="none"
              stroke={p.danger}
              strokeWidth={1.6}
              strokeDasharray="6 2.5"
            />
            {/* Crisp vector "TAX" letters + "%" glyph */}
            {/* T */}
            <path d="M23 44h10M28 44v10" stroke={p.danger} strokeWidth={3} strokeLinecap="round" />
            {/* A */}
            <path d="M37 54l4-10 4 10M38.5 51h5" fill="none" stroke={p.danger} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
            {/* X */}
            <path d="M49 44l7 10M56 44l-7 10" stroke={p.danger} strokeWidth={2.8} strokeLinecap="round" />
            {/* % */}
            <path d="M64 54l8-10" stroke={p.danger} strokeWidth={2.8} strokeLinecap="round" />
            <circle cx="64.5" cy="45.5" r="2.2" fill={p.danger} />
            <circle cx="71.5" cy="52.5" r="2.2" fill={p.danger} />
          </g>
        </g>
      );
    }

    case "briefcase": {
      const bob = animated ? Math.sin(t * 2.4) * 1.8 : 0;
      return (
        <g transform={`translate(0 ${bob})`}>
          {/* Shadow */}
          <ellipse cx="48" cy="82" rx="34" ry="4.5" fill={p.shadow} />
          {/* Top carrying handle */}
          <path
            d="M36 28v-6a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v6"
            fill="none"
            stroke={p.ink}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M36 28v-6a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v6"
            fill="none"
            stroke={p.brass}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          {/* Briefcase main body */}
          <rect x="12" y="28" width="72" height="48" rx="6" fill={p.accent} {...strokeProps} />
          {/* Lower tonal shadow panel */}
          <path
            d="M13 52h70v18a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5V52z"
            fill={p.ink}
            opacity={0.18}
          />
          {/* Upper structured flap */}
          <path
            d="M12 34a6 6 0 0 1 6-6h60a6 6 0 0 1 6 6v12c0 3-2.5 5-5.5 5h-61c-3 0-5.5-2-5.5-5V34z"
            fill={p.accentTint}
            {...strokeProps}
          />
          {/* Vertical leather straps */}
          <rect x="24" y="28" width="7" height="48" fill={p.brassDeep} opacity={0.85} {...medStroke} />
          <rect x="65" y="28" width="7" height="48" fill={p.brassDeep} opacity={0.85} {...medStroke} />
          {/* Brass buckle clasps */}
          <rect x="23" y="46" width="9" height="10" rx="2" fill={p.brassLight} {...medStroke} />
          <rect x="64" y="46" width="9" height="10" rx="2" fill={p.brassLight} {...medStroke} />
          {/* Center brass lock plate */}
          <rect x="43" y="47" width="10" height="9" rx="2" fill={p.brass} {...medStroke} />
          <circle cx="48" cy="51.5" r="1.5" fill={p.ink} />
        </g>
      );
    }

    case "shield-haven": {
      const sheen = animated ? Math.sin(t * 2.2) * 14 : 0;
      const clipId = `shield-${uid}`;
      return (
        <g>
          <defs>
            <clipPath id={clipId}>
              <path d="M48 11l31 11v24c0 20-13.5 32.5-31 39-17.5-6.5-31-19-31-39V22l31-11z" />
            </clipPath>
          </defs>
          {/* Drop shadow */}
          <path
            d="M51 14l31 11v24c0 20-13.5 32.5-31 39-17.5-6.5-31-19-31-39V25l31-11z"
            fill={p.shadow}
          />
          {/* Shield clipped interior */}
          <g clipPath={`url(#${clipId})`}>
            {/* Left half forest green */}
            <rect x="14" y="10" width="34" height="78" fill={p.accent} />
            {/* Right half warm paper */}
            <rect x="48" y="10" width="36" height="78" fill={p.paper} />
            {/* Editorial print diagonal stripes on right half */}
            <path
              d="M48 22l34-12M48 34l34-12M48 46l34-12M48 58l34-12M48 70l34-12"
              stroke={p.accentTint}
              strokeWidth={4}
            />
            {/* Subtle sheen sweep */}
            <rect
              x={38 + sheen}
              y="8"
              width="12"
              height="82"
              fill={p.glint}
              opacity={0.18}
              transform="skewX(-18)"
            />
          </g>
          {/* Outer bold shield border */}
          <path
            d="M48 11l31 11v24c0 20-13.5 32.5-31 39-17.5-6.5-31-19-31-39V22l31-11z"
            fill="none"
            {...strokeProps}
          />
          {/* Inner brass crest medallion with keyhole */}
          <circle cx="48" cy="46" r="14" fill={p.brass} {...strokeProps} />
          <circle cx="48" cy="43" r="3.6" fill={p.ink} />
          <path d="M46 45h4l1.5 7.5h-7z" fill={p.ink} />
        </g>
      );
    }

    case "percent-badge": {
      const rot = animated ? Math.sin(t * 1.8) * 4 : 0;
      return (
        <g transform={`rotate(${rot} 48 48)`}>
          {/* 12-point editorial seal rosette */}
          <path
            d="M48 9l6.5 6.8 9.2-2.2 2.9 8.9 9 2.6-1.9 9.2 7 6.3-6.1 7.1 2.5 9.1-8.8 3.2-2.3 9.1-9.3-1.6-6.2 7.2-7.1-6.1-9.1 2.5-3.2-8.8-9.1-2.3 1.6-9.3-7.2-6.2 6.1-7.1-2.5-9.1 8.8-3.2 2.3-9.1 9.3 1.6z"
            fill={p.brass}
            {...strokeProps}
          />
          {/* Inner cream seal face */}
          <circle cx="48" cy="48" r="24" fill={p.paper} {...medStroke} />
          <circle
            cx="48"
            cy="48"
            r="20"
            fill="none"
            stroke={p.brass}
            strokeWidth={1.6}
            strokeDasharray="3 3"
          />
          {/* Bold geometric percent sign */}
          <line
            x1="38"
            y1="59"
            x2="58"
            y2="37"
            stroke={p.danger}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <circle cx="38.5" cy="39.5" r="5" fill={p.accent} {...medStroke} />
          <circle cx="57.5" cy="56.5" r="5" fill={p.accent} {...medStroke} />
        </g>
      );
    }

    // =========================================================================
    // TRADE (8)
    // =========================================================================
    case "cargo-ship": {
      const bob = animated ? Math.sin(t * 2.1) * 1.8 : 0;
      const pitch = animated ? Math.cos(t * 2.1) * 1.8 : 0;
      const waveShift = animated ? Math.sin(t * 2.4) * 3 : 0;
      return (
        <g>
          {/* Floating freighter */}
          <g transform={`translate(0 ${bob}) rotate(${pitch} 48 56)`}>
            {/* Stern bridge superstructure */}
            <rect x="64" y="29" width="16" height="23" rx="1.5" fill={p.paper} {...strokeProps} />
            <rect x="69" y="20" width="7" height="9" fill={p.danger} {...medStroke} />
            <rect x="67" y="34" width="10" height="4.5" rx="1" fill={p.accent} />
            {/* Stacked multi-tone containers on deck */}
            <rect x="20" y="42" width="14" height="10" fill={p.brass} {...medStroke} />
            <rect x="34" y="42" width="14" height="10" fill={p.danger} {...medStroke} />
            <rect x="48" y="42" width="14" height="10" fill={p.accentTint} {...medStroke} />
            <rect x="25" y="32" width="14" height="10" fill={p.slate} {...medStroke} />
            <rect x="39" y="32" width="14" height="10" fill={p.brassLight} {...medStroke} />
            <rect x="32" y="23" width="14" height="9" fill={p.danger} {...medStroke} />
            {/* Ship hull */}
            <path
              d="M9 52h78l-6 18H19L9 52z"
              fill={p.accent}
              {...strokeProps}
            />
            {/* Oxblood waterline stripe */}
            <path d="M15 63h68l-2.5 7H19z" fill={p.danger} />
            <path d="M9 52h78l-6 18H19L9 52z" fill="none" {...strokeProps} />
            {/* Bow porthole */}
            <circle cx="20" cy="57.5" r="2.2" fill={p.paper} />
          </g>
          {/* Editorial ocean waves */}
          <g transform={`translate(${waveShift} 0)`}>
            <path
              d="M6 74c6-4 12-4 18 0s12 4 18 0 12-4 18 0 12 4 18 0 8-3 12 0"
              fill="none"
              stroke={p.accent}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <path
              d="M12 81c6-3.5 12-3.5 18 0s12 3.5 18 0 12-3.5 18 0 12 3.5 18 0"
              fill="none"
              stroke={p.ink}
              strokeWidth={2}
              strokeLinecap="round"
              opacity={0.45}
            />
          </g>
        </g>
      );
    }

    case "airplane": {
      const glide = animated ? Math.sin(t * 2.2) * 2.4 : 0;
      return (
        <g>
          {/* Editorial dashed flight path */}
          <path
            d="M10 80c12-4 22-10 30-18"
            fill="none"
            stroke={p.brass}
            strokeWidth={2.5}
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <g transform={`translate(${glide} ${-glide * 0.6}) rotate(-32 48 48)`}>
            {/* Far wing */}
            <polygon points="44,44 34,20 44,20 58,44" fill={p.slate} {...strokeProps} />
            {/* Tailfin */}
            <polygon points="18,46 11,30 20,30 30,46" fill={p.accent} {...strokeProps} />
            {/* Sleek fuselage */}
            <path
              d="M16 46h54c9 0 15 3.5 15 6.5S79 59 70 59H24l-8-4z"
              fill={p.paper}
              {...strokeProps}
            />
            {/* Belly accent livery stripe */}
            <path d="M22 53.5h56" stroke={p.danger} strokeWidth={3} strokeLinecap="round" />
            {/* Cockpit window */}
            <path d="M71 48.5h7l3 3h-10z" fill={p.accent} {...thinStroke} />
            {/* Cabin portholes */}
            <circle cx="38" cy="50" r="1.5" fill={p.ink} />
            <circle cx="45" cy="50" r="1.5" fill={p.ink} />
            <circle cx="52" cy="50" r="1.5" fill={p.ink} />
            <circle cx="59" cy="50" r="1.5" fill={p.ink} />
            {/* Near swept wing */}
            <polygon points="40,55 28,76 39,76 57,55" fill={p.brass} {...strokeProps} />
            {/* Engine pod */}
            <rect x="44" y="61" width="12" height="6" rx="3" fill={p.paperShade} {...medStroke} />
          </g>
        </g>
      );
    }

    case "factory": {
      const puffY = animated ? Math.sin(t * 2.5) * 2.4 : 0;
      const puffX = animated ? Math.cos(t * 1.9) * 2.2 : 0;
      return (
        <g>
          {/* Ground shadow */}
          <rect x="10" y="79" width="76" height="5" rx="2.5" fill={p.shadow} />
          {/* Drifting steam/smoke puffs */}
          <g transform={`translate(${puffX} ${puffY})`}>
            <circle cx="67" cy="17" r="6" fill={p.paperShade} {...medStroke} />
            <circle cx="76" cy="14" r="5" fill={p.paper} {...medStroke} />
            <circle cx="82" cy="19" r="3.5" fill={p.paperShade} {...thinStroke} />
          </g>
          {/* Twin tall smokestacks */}
          <polygon points="59,46 61,24 69,24 71,46" fill={p.danger} {...strokeProps} />
          <polygon points="73,46 75,28 82,28 84,46" fill={p.slate} {...strokeProps} />
          <line x1="60.5" y1="30" x2="69.5" y2="30" stroke={p.brassLight} strokeWidth={2.5} />
          {/* Main sawtooth factory hall */}
          <path
            d="M12 46l18-12v12l18-12v12h36v34H12V46z"
            fill={p.paper}
            {...strokeProps}
          />
          {/* Roof accent stripe */}
          <path d="M12 46l18-12v12l18-12v12H12z" fill={p.accent} {...strokeProps} />
          {/* Warm lit industrial windows */}
          {[20, 33, 46, 59].map((wx) => (
            <rect key={wx} x={wx} y="53" width="8" height="10" rx="1" fill={p.brassLight} {...medStroke} />
          ))}
          {/* Loading bay door */}
          <rect x="71" y="59" width="9" height="21" fill={p.slate} {...medStroke} />
          <path d="M71 65h9M71 71h9" {...thinStroke} />
        </g>
      );
    }

    case "oil-barrel": {
      const glint = animated ? 0.5 + 0.5 * Math.sin(t * 3.0) : 0.9;
      return (
        <g>
          {/* Ground shadow */}
          <ellipse cx="48" cy="83" rx="28" ry="4.5" fill={p.shadow} />
          {/* Cylindrical barrel body */}
          <rect x="23" y="16" width="50" height="65" rx="4" fill={p.slate} {...strokeProps} />
          {/* Shaded right flank */}
          <rect x="57" y="17" width="15" height="63" rx="2" fill={p.ink} opacity={0.22} />
          {/* Brass center hazard/commodity band */}
          <rect x="23" y="34" width="50" height="28" fill={p.brass} {...medStroke} />
          {/* Top & bottom structural rolling rims */}
          <rect x="19" y="14" width="58" height="6.5" rx="3" fill={p.accent} {...strokeProps} />
          <rect x="19" y="31" width="58" height="5.5" rx="2.5" fill={p.paperShade} {...medStroke} />
          <rect x="19" y="60" width="58" height="5.5" rx="2.5" fill={p.paperShade} {...medStroke} />
          <rect x="19" y="76" width="58" height="6.5" rx="3" fill={p.accent} {...strokeProps} />
          {/* Bold central crude oil droplet */}
          <path
            d="M48 39c0 0-8 9.2-8 13.5a8 8 0 0 0 16 0C56 48.2 48 39 48 39z"
            fill={p.ink}
            stroke={p.paper}
            strokeWidth={1.6}
          />
          <path
            d="M45 52.5a3.5 3.5 0 0 0 2.5 3"
            fill="none"
            stroke={p.glint}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={glint}
          />
        </g>
      );
    }

    case "microchip": {
      const corePulse = animated ? 1 + Math.sin(t * 3.2) * 0.08 : 1;
      const pins = [30, 42, 54, 66];
      return (
        <g>
          {/* 16 Metallic brass lead pins */}
          {pins.map((pos) => (
            <g key={pos}>
              <rect x={pos - 2} y="10" width="4" height="12" rx="1" fill={p.brass} {...thinStroke} />
              <rect x={pos - 2} y="74" width="4" height="12" rx="1" fill={p.brass} {...thinStroke} />
              <rect x="10" y={pos - 2} width="12" height="4" rx="1" fill={p.brass} {...thinStroke} />
              <rect x="74" y={pos - 2} width="12" height="4" rx="1" fill={p.brass} {...thinStroke} />
            </g>
          ))}
          {/* Outer semiconductor package */}
          <rect x="20" y="20" width="56" height="56" rx="7" fill={p.accent} {...strokeProps} />
          {/* Pin-1 orientation notch */}
          <circle cx="28" cy="28" r="2.5" fill={p.brassLight} />
          {/* Inner silicon die */}
          <rect x="31" y="31" width="34" height="34" rx="3" fill={p.paper} {...medStroke} />
          {/* Circuit trace pathways */}
          <path
            d="M36 42h6M54 42h6M36 54h6M54 54h6M42 36v6M54 36v6M42 54v6M54 54v6"
            stroke={p.accent}
            strokeWidth={2}
            strokeLinecap="round"
          />
          {/* Animated brass processor core */}
          <g transform={`translate(48 48) scale(${corePulse}) translate(-48 -48)`}>
            <rect x="41" y="41" width="14" height="14" rx="2" fill={p.brass} {...medStroke} />
            <rect x="45.5" y="45.5" width="5" height="5" fill={p.brassLight} />
          </g>
        </g>
      );
    }

    case "globe-trade": {
      const orbit = animated ? Math.sin(t * 2.2) * 3.5 : 0;
      const clipId = `globe-${uid}`;
      return (
        <g>
          <defs>
            <clipPath id={clipId}>
              <circle cx="48" cy="48" r="30" />
            </clipPath>
          </defs>
          {/* Drop shadow */}
          <circle cx="50" cy="51" r="30" fill={p.shadow} />
          {/* Globe sphere */}
          <circle cx="48" cy="48" r="30" fill={p.accentTint} {...strokeProps} />
          <g clipPath={`url(#${clipId})`}>
            {/* Stylized continents */}
            <path
              d="M22 33c7-3 14 2 16 8 2 5-3 9-1 14 2 4 6 7 3 13-5 4-15-2-18-10-3-8-4-20 0-25z"
              fill={p.accent}
            />
            <path
              d="M52 24c9-2 19 4 22 12 2 6-5 12-9 18-3 5-2 12-7 14-6-3-7-11-5-18 2-6-6-10-5-16 1-5 1-8 4-10z"
              fill={p.accent}
            />
            {/* Latitude & longitude graticule lines */}
            <ellipse cx="48" cy="48" rx="14" ry="30" fill="none" stroke={p.ink} strokeWidth={1.4} opacity={0.45} />
            <path d="M18 48h60M22 34h52M22 62h52" stroke={p.ink} strokeWidth={1.4} opacity={0.45} />
          </g>
          {/* Crisp outer sphere outline */}
          <circle cx="48" cy="48" r="30" fill="none" {...strokeProps} />
          {/* Orbiting brass trade route arc */}
          <g transform={`rotate(${-18 + orbit} 48 48)`}>
            <path
              d="M10 50c8 12 68 12 76 0"
              fill="none"
              stroke={p.brass}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <path
              d="M10 50c8 12 68 12 76 0"
              fill="none"
              stroke={p.ink}
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
            {/* Trade arrowhead */}
            <polygon points="88,48 77,44 80,55" fill={p.danger} {...medStroke} />
          </g>
        </g>
      );
    }

    case "port-crane": {
      const sway = animated ? Math.sin(t * 2.0) * 5.5 : 0;
      return (
        <g>
          {/* Pier baseline */}
          <rect x="10" y="76" width="76" height="8" rx="2" fill={p.slate} {...strokeProps} />
          {/* Gantry vertical steel tower */}
          <rect x="20" y="24" width="12" height="52" fill={p.brass} {...strokeProps} />
          {/* Truss cross-bracing */}
          <path d="M20 36l12 10M32 36L20 46M20 52l12 10M32 52L20 62" {...thinStroke} />
          {/* Horizontal cantilever boom */}
          <polygon points="10,24 84,18 84,26 10,30" fill={p.brassLight} {...strokeProps} />
          {/* Counterweight & cab */}
          <rect x="10" y="29" width="12" height="10" rx="1.5" fill={p.accent} {...medStroke} />
          <rect x="28" y="29" width="12" height="10" rx="1.5" fill={p.paper} {...medStroke} />
          {/* Diagonal guy wire */}
          <line x1="26" y1="14" x2="72" y2="20" {...medStroke} />
          <line x1="26" y1="14" x2="14" y2="24" {...medStroke} />
          <circle cx="26" cy="14" r="3" fill={p.accent} {...thinStroke} />
          {/* Swinging hoist cable + suspended container */}
          <g transform={`rotate(${sway} 66 25)`}>
            <line x1="66" y1="25" x2="66" y2="46" {...medStroke} />
            <path d="M56 50l10-5 10 5" fill="none" {...thinStroke} />
            <rect x="52" y="50" width="28" height="16" rx="2" fill={p.danger} {...strokeProps} />
            <path d="M58 53v10M64 53v10M70 53v10M76 53v10" stroke={p.paper} strokeWidth={1.6} opacity={0.65} />
          </g>
        </g>
      );
    }

    case "supply-truck": {
      const bounce = animated ? Math.abs(Math.sin(t * 4.5)) * -1.8 : 0;
      return (
        <g>
          {/* Road line */}
          <line x1="10" y1="76" x2="86" y2="76" stroke={p.ink} strokeWidth={2.2} strokeLinecap="round" opacity={0.35} />
          {/* Speed motion lines */}
          <path d="M8 38h8M6 47h10" stroke={p.brass} strokeWidth={2.4} strokeLinecap="round" />
          {/* Chassis with subtle suspension bounce */}
          <g transform={`translate(0 ${bounce})`}>
            {/* Cargo box trailer */}
            <rect x="14" y="24" width="46" height="39" rx="3.5" fill={p.paper} {...strokeProps} />
            {/* Editorial livery stripe */}
            <rect x="14" y="45" width="46" height="9" fill={p.accent} {...thinStroke} />
            <rect x="14" y="42" width="46" height="3.5" fill={p.brass} />
            {/* Tractor cab */}
            <path
              d="M60 34h14l10 12v17H60V34z"
              fill={p.danger}
              {...strokeProps}
            />
            {/* Windshield */}
            <polygon points="64,38 72,38 79,46 64,46" fill={p.accentTint} {...medStroke} />
            {/* Bumper */}
            <rect x="78" y="55" width="8" height="6" rx="1.5" fill={p.brassLight} {...thinStroke} />
          </g>
          {/* Wheels stay planted on road */}
          <circle cx="29" cy="66" r="9" fill={p.ink} {...strokeProps} />
          <circle cx="29" cy="66" r="4" fill={p.brassLight} {...thinStroke} />
          <circle cx="71" cy="66" r="9" fill={p.ink} {...strokeProps} />
          <circle cx="71" cy="66" r="4" fill={p.brassLight} {...thinStroke} />
        </g>
      );
    }

    // =========================================================================
    // ECONOMY (8)
    // =========================================================================
    case "house": {
      const smokeY = animated ? Math.sin(t * 2.4) * 2.2 : 0;
      const glow = animated ? 0.8 + 0.2 * Math.sin(t * 2.8) : 1;
      return (
        <g>
          {/* Ground shadow */}
          <ellipse cx="48" cy="81" rx="36" ry="4.5" fill={p.shadow} />
          {/* Chimney smoke puff */}
          <circle
            cx="69"
            cy={15 + smokeY}
            r="4.2"
            fill={p.paperShade}
            {...thinStroke}
          />
          {/* Chimney */}
          <rect x="62" y="21" width="9" height="19" fill={p.slate} {...strokeProps} />
          {/* House walls */}
          <rect x="20" y="44" width="56" height="36" rx="2" fill={p.paper} {...strokeProps} />
          {/* Subtle under-eave shadow */}
          <rect x="21" y="45" width="54" height="5" fill={p.paperShade} />
          {/* Pitched oxblood roof */}
          <polygon points="11,47 48,17 85,47" fill={p.danger} {...strokeProps} />
          {/* Front forest-green door */}
          <rect x="42" y="56" width="14" height="24" rx="1.5" fill={p.accent} {...medStroke} />
          <circle cx="52.5" cy="68" r="1.6" fill={p.brassLight} />
          {/* Warm glowing windows */}
          <g opacity={glow}>
            <rect x="25" y="54" width="12" height="12" rx="1" fill={p.brassLight} {...medStroke} />
            <path d="M31 54v12M25 60h12" {...thinStroke} />
            <rect x="61" y="54" width="12" height="12" rx="1" fill={p.brassLight} {...medStroke} />
            <path d="M67 54v12M61 60h12" {...thinStroke} />
          </g>
        </g>
      );
    }

    case "apartment-block": {
      const shimmer = animated ? (Math.sin(t * 2.6) > 0 ? 1 : 0.45) : 1;
      return (
        <g>
          {/* Baseline shadow */}
          <rect x="10" y="80" width="76" height="5" rx="2.5" fill={p.shadow} />
          {/* Back taller architectural tower */}
          <rect x="46" y="14" width="32" height="67" rx="2" fill={p.paperShade} {...strokeProps} />
          <rect x="44" y="12" width="36" height="5" rx="1.5" fill={p.accent} {...medStroke} />
          {/* Front residential block */}
          <rect x="16" y="28" width="42" height="53" rx="2" fill={p.paper} {...strokeProps} />
          <rect x="14" y="25" width="46" height="5" rx="1.5" fill={p.danger} {...medStroke} />
          {/* Orderly window grid on front tower */}
          {[36, 48, 60].map((wy, rowIdx) =>
            [23, 35, 47].map((wx, colIdx) => {
              const lit = (rowIdx + colIdx) % 2 === 0;
              return (
                <rect
                  key={`${wx}-${wy}`}
                  x={wx}
                  y={wy}
                  width="6.5"
                  height="7.5"
                  rx="1"
                  fill={lit ? p.brassLight : p.accentTint}
                  opacity={lit ? shimmer : 1}
                  {...thinStroke}
                />
              );
            })
          )}
          {/* Back tower visible windows */}
          {[24, 36, 48, 60].map((wy, idx) => (
            <rect
              key={wy}
              x="64"
              y={wy}
              width="7"
              height="7"
              rx="1"
              fill={idx % 2 === 1 ? p.brass : p.slateLight}
              {...thinStroke}
            />
          ))}
          {/* Ground entrance canopy */}
          <rect x="31" y="70" width="12" height="11" fill={p.accent} {...medStroke} />
        </g>
      );
    }

    case "shopping-cart": {
      const bounce = animated ? Math.sin(t * 3.2) * 1.4 : 0;
      return (
        <g>
          <g transform={`translate(0 ${bounce})`}>
            {/* Groceries peeking out of basket */}
            <rect x="32" y="22" width="12" height="16" rx="2" fill={p.accent} {...medStroke} />
            <rect x="46" y="25" width="14" height="13" rx="2" fill={p.brass} {...medStroke} />
            <circle cx="66" cy="31" r="6.5" fill={p.danger} {...medStroke} />
            {/* Cart basket */}
            <polygon
              points="24,34 80,34 73,60 31,60"
              fill={p.paper}
              {...strokeProps}
            />
            {/* Basket grid lines */}
            <path d="M27 46h49M40 34l3 26M54 34v26M68 34l-3 26" {...thinStroke} />
            {/* Handle & chassis frame */}
            <path
              d="M12 22h10l9 38h42"
              fill="none"
              stroke={p.ink}
              strokeWidth={3.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="12" y1="22" x2="20" y2="22" stroke={p.danger} strokeWidth={4.5} strokeLinecap="round" />
          </g>
          {/* Wheels */}
          <circle cx="37" cy="73" r="6.5" fill={p.brass} {...strokeProps} />
          <circle cx="37" cy="73" r="2" fill={p.ink} />
          <circle cx="67" cy="73" r="6.5" fill={p.brass} {...strokeProps} />
          <circle cx="67" cy="73" r="2" fill={p.ink} />
        </g>
      );
    }

    case "coffee-cup": {
      const steamShift = animated ? Math.sin(t * 3.0) * 2.5 : 0;
      return (
        <g>
          {/* Base shadow */}
          <ellipse cx="48" cy="83" rx="22" ry="4" fill={p.shadow} />
          {/* Rising steam wisps */}
          <g transform={`translate(${steamShift * 0.5} ${-Math.abs(steamShift) * 0.4})`}>
            <path
              d="M41 24c-3-4 3-7 0-11"
              fill="none"
              stroke={p.brass}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <path
              d="M54 23c-3-4 3-7 0-11"
              fill="none"
              stroke={p.brass}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </g>
          {/* Tapered takeaway cup */}
          <polygon points="27,36 69,36 62,81 34,81" fill={p.paper} {...strokeProps} />
          {/* Forest-green heat sleeve */}
          <polygon points="28.8,48 67.2,48 64.8,66 31.2,66" fill={p.accent} {...medStroke} />
          {/* Sleeve brass emblem */}
          <circle cx="48" cy="57" r="5" fill={p.brassLight} {...thinStroke} />
          {/* Domed lid */}
          <rect x="23" y="32" width="50" height="7" rx="3" fill={p.paperShade} {...strokeProps} />
          <path d="M29 32l4-6h30l4 6z" fill={p.paper} {...strokeProps} />
          <rect x="53" y="23" width="6" height="3.5" rx="1" fill={p.ink} />
        </g>
      );
    }

    case "paycheck": {
      const dy = animated ? Math.sin(t * 2.2) * 1.7 : 0;
      return (
        <g transform={`translate(0 ${dy})`}>
          {/* Offset shadow */}
          <rect x="13" y="29" width="76" height="44" rx="4" fill={p.shadow} />
          {/* Wide payroll check */}
          <rect x="9" y="25" width="76" height="44" rx="4" fill={p.paper} {...strokeProps} />
          {/* Decorative green top security header */}
          <path
            d="M9 29a4 4 0 0 1 4-4h68a4 4 0 0 1 4 4v7H9v-7z"
            fill={p.accent}
            {...strokeProps}
          />
          {/* Left stub perforation */}
          <line
            x1="21"
            y1="36"
            x2="21"
            y2="69"
            stroke={p.ink}
            strokeWidth={1.6}
            strokeDasharray="3 3"
          />
          {/* Payee & memo lines */}
          <path d="M27 44h28M27 51h22" {...medStroke} />
          {/* Brass amount box */}
          <rect x="59" y="41" width="20" height="12" rx="2" fill={p.brassLight} {...medStroke} />
          <path
            d="M69 43.5v7M71.5 45.2c0-1-1-1.5-2.5-1.5s-2.5.6-2.5 1.5c0 2 5 1 5 3.2 0 1-1 1.6-2.5 1.6s-2.5-.6-2.5-1.6"
            fill="none"
            stroke={p.ink}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          {/* Signature flourish */}
          <path
            d="M27 62c4-4 7 2 11-1s6 2 10-1"
            fill="none"
            stroke={p.danger}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          {/* MICR routing numbers */}
          <path d="M56 62h5M64 62h8M75 62h4" stroke={p.inkMuted} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    }

    case "magnifying-glass": {
      const sweep = animated ? Math.sin(t * 2.0) * 4.5 : 0;
      return (
        <g transform={`rotate(${sweep} 48 48)`}>
          {/* Angled heavy handle */}
          <path
            d="M58 58l23 23a5 5 0 0 1-7 7L51 65z"
            fill={p.accent}
            {...strokeProps}
          />
          {/* Brass ferrule collar */}
          <path
            d="M55 55l7 7-5 5-7-7z"
            fill={p.brass}
            {...medStroke}
          />
          {/* Outer heavy bezel */}
          <circle cx="40" cy="40" r="24" fill={p.accent} {...strokeProps} />
          {/* Tinted glass lens */}
          <circle cx="40" cy="40" r="18" fill={p.paper} {...medStroke} />
          {/* Mini editorial bar chart under inspection */}
          <rect x="29" y="43" width="5" height="9" fill={p.accentTint} {...thinStroke} />
          <rect x="37" y="37" width="5" height="15" fill={p.brass} {...thinStroke} />
          <rect x="45" y="32" width="5" height="20" fill={p.danger} {...thinStroke} />
          {/* Glass reflection crescent */}
          <path
            d="M28 31a13 13 0 0 1 11-5"
            fill="none"
            stroke={p.glint}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        </g>
      );
    }

    case "clock-interest": {
      const minuteAngle = animated ? (t * 48) % 360 : 45;
      const hourAngle = animated ? 300 + ((t * 4) % 360) : 300;
      return (
        <g>
          {/* Pocket-watch top ring & crown */}
          <circle cx="48" cy="14" r="5" fill="none" stroke={p.brass} strokeWidth={3} />
          <rect x="43.5" y="18" width="9" height="6" rx="1.5" fill={p.brass} {...medStroke} />
          {/* Drop shadow */}
          <circle cx="50" cy="54" r="30" fill={p.shadow} />
          {/* Brass outer watch bezel */}
          <circle cx="48" cy="52" r="30" fill={p.brass} {...strokeProps} />
          {/* Warm cream dial */}
          <circle cx="48" cy="52" r="23.5" fill={p.paper} {...medStroke} />
          {/* Compounding interest wedge quadrant */}
          <path d="M48 52V30a22 22 0 0 1 22 22H48z" fill={p.accentTint} />
          {/* 12 / 3 / 6 / 9 crisp dial ticks */}
          <path
            d="M48 31v4M48 69v4M27 52h4M65 52h4"
            stroke={p.ink}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          {/* Hour hand */}
          <line
            x1="48"
            y1="52"
            x2="48"
            y2="39"
            stroke={p.ink}
            strokeWidth={3.4}
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 48 52)`}
          />
          {/* Animated minute hand */}
          <line
            x1="48"
            y1="52"
            x2="48"
            y2="33"
            stroke={p.danger}
            strokeWidth={2.6}
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 48 52)`}
          />
          {/* Brass center pin */}
          <circle cx="48" cy="52" r="3.6" fill={p.brass} {...thinStroke} />
        </g>
      );
    }

    case "commuter": {
      const bob = animated ? Math.sin(t * 2.8) * 1.5 : 0;
      return (
        <g transform={`translate(0 ${bob})`}>
          {/* Ground baseline */}
          <ellipse cx="46" cy="82" rx="30" ry="4" fill={p.shadow} />
          {/* Tailored coat shoulders */}
          <path
            d="M16 80c0-18 11-28 28-28s28 10 28 28H16z"
            fill={p.accent}
            {...strokeProps}
          />
          {/* Crisp white dress shirt V-collar */}
          <polygon points="36,52 44,68 52,52" fill={p.paper} {...medStroke} />
          {/* Oxblood editorial necktie */}
          <polygon points="44,54 41.5,63 44,72 46.5,63" fill={p.danger} {...thinStroke} />
          {/* Head */}
          <circle cx="44" cy="34" r="13" fill={p.paper} {...strokeProps} />
          {/* Editorial bowler / fedora hat */}
          <path d="M27 28h34" stroke={p.ink} strokeWidth={3.2} strokeLinecap="round" />
          <path d="M32 28c0-9 5.5-14 12-14s12 5 12 14H32z" fill={p.brass} {...strokeProps} />
          <rect x="32.5" y="23.5" width="23" height="4" fill={p.accent} />
          {/* Small commuter briefcase on right */}
          <rect x="65" y="60" width="18" height="16" rx="2.5" fill={p.brass} {...strokeProps} />
          <path d="M71 60v-3h6v3" fill="none" {...medStroke} />
          <line x1="65" y1="67" x2="83" y2="67" {...thinStroke} />
        </g>
      );
    }

    // =========================================================================
    // EDITORIAL (6)
    // =========================================================================
    case "arrow-curved": {
      const nudge = animated ? Math.sin(t * 2.8) * 2.2 : 0;
      return (
        <g transform={`translate(${nudge} ${-nudge * 0.5})`}>
          {/* Print offset shadow */}
          <path
            d="M16 76c2-28 22-46 50-47v-10l18 16-18 16V41c-20 1-34 12-38 35H16z"
            fill={p.shadow}
            transform="translate(3 4)"
          />
          {/* Bold sweeping editorial callout ribbon arrow */}
          <path
            d="M14 75c2-28 22-46 50-47V18l18 16-18 16V40c-20 1-34 12-38 35H14z"
            fill={p.danger}
            {...strokeProps}
          />
          {/* Inner highlight stroke */}
          <path
            d="M23 68c4-19 19-31 41-33"
            fill="none"
            stroke={p.paper}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.55}
          />
        </g>
      );
    }

    case "red-circle": {
      const breathe = animated ? 1 + Math.sin(t * 2.4) * 0.03 : 1;
      return (
        <g transform={`translate(48 48) scale(${breathe}) translate(-48 -48)`}>
          {/* Subtle paper wash inside */}
          <ellipse cx="48" cy="49" rx="34" ry="26" fill={p.dangerTint} opacity={0.45} />
          {/* Hand-inked editorial double-loop highlighter circle */}
          <path
            d="M54 19C26 17 11 33 13 51c2 19 20 29 41 27 21-2 32-16 30-32-2-17-19-27-42-22"
            fill="none"
            stroke={p.danger}
            strokeWidth={5.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Second organic pen pass */}
          <path
            d="M46 21c-22 2-33 15-31 30 2 16 19 25 38 23 18-2 29-14 27-28"
            fill="none"
            stroke={p.ink}
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={0.4}
          />
        </g>
      );
    }

    case "newspaper": {
      const dy = animated ? Math.sin(t * 2.0) * 1.6 : 0;
      return (
        <g transform={`translate(0 ${dy})`}>
          {/* Back folded broadsheet page */}
          <rect x="20" y="18" width="62" height="64" rx="4" fill={p.paperShade} {...strokeProps} />
          {/* Front broadsheet page */}
          <rect x="13" y="13" width="62" height="64" rx="4" fill={p.paper} {...strokeProps} />
          {/* Masthead header banner */}
          <rect x="19" y="19" width="50" height="11" rx="1.5" fill={p.accent} {...thinStroke} />
          <path d="M25 24.5h38" stroke={p.paper} strokeWidth={2.8} strokeLinecap="round" />
          {/* Headline rule */}
          <path d="M19 36h50" stroke={p.ink} strokeWidth={3} strokeLinecap="round" />
          {/* Mini front-page financial chart box */}
          <rect x="19" y="42" width="24" height="20" rx="2" fill={p.brassLight} {...medStroke} />
          <polyline
            points="22,58 27,52 32,55 39,46"
            fill="none"
            stroke={p.danger}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right editorial column lines */}
          <path d="M48 44h21M48 50h21M48 56h17M48 62h21" {...thinStroke} />
          {/* Bottom full-width deck line */}
          <path d="M19 69h48" stroke={p.inkMuted} strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    }

    case "sec-filing": {
      const dy = animated ? Math.sin(t * 2.1) * 1.6 : 0;
      return (
        <g transform={`translate(0 ${dy})`}>
          {/* Offset shadow */}
          <rect x="20" y="16" width="58" height="68" rx="4" fill={p.shadow} />
          {/* Bound dossier cover */}
          <rect x="16" y="12" width="58" height="68" rx="4" fill={p.paper} {...strokeProps} />
          {/* Dark green left spine binding */}
          <path
            d="M16 16a4 4 0 0 1 4-4h9v68h-9a4 4 0 0 1-4-4V16z"
            fill={p.accent}
            {...strokeProps}
          />
          {/* Binding staples */}
          <line x1="20" y1="26" x2="25" y2="26" stroke={p.paper} strokeWidth={2.2} strokeLinecap="round" />
          <line x1="20" y1="46" x2="25" y2="46" stroke={p.paper} strokeWidth={2.2} strokeLinecap="round" />
          <line x1="20" y1="66" x2="25" y2="66" stroke={p.paper} strokeWidth={2.2} strokeLinecap="round" />
          {/* Regulatory oxblood "10-K" ribbon tab */}
          <rect x="46" y="19" width="33" height="14" rx="2.5" fill={p.danger} {...medStroke} />
          {/* Vector "10K" bars */}
          <path
            d="M52 23v6M57 23h4v6h-4zM65 23v6M69 23l-4 3 4 3"
            fill="none"
            stroke={p.paper}
            strokeWidth={1.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Financial filing summary table */}
          <rect x="35" y="40" width="33" height="22" rx="1.5" fill={p.accentTint} {...thinStroke} />
          <path d="M35 47h33M35 54h33M53 40v22" {...thinStroke} />
          {/* Brass corporate seal */}
          <circle cx="62" cy="71" r="5" fill={p.brass} {...thinStroke} />
          <path d="M35 71h18" {...medStroke} />
        </g>
      );
    }

    case "alert-triangle": {
      const pulse = animated ? 1 + Math.sin(t * 3.4) * 0.035 : 1;
      return (
        <g transform={`translate(48 52) scale(${pulse}) translate(-48 -52)`}>
          {/* Print offset shadow */}
          <path
            d="M51 17L85 78a4 4 0 0 1-3.5 6H20.5A4 4 0 0 1 17 78L51 17z"
            fill={p.shadow}
          />
          {/* Bold brass warning triangle */}
          <path
            d="M48 14L82 75a4 4 0 0 1-3.5 6H17.5A4 4 0 0 1 14 75L48 14z"
            fill={p.brass}
            {...strokeProps}
          />
          {/* Inner cream/oxblood framed triangle */}
          <path
            d="M48 24L74 71H22L48 24z"
            fill={p.brassLight}
            stroke={p.danger}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Bold exclamation mark */}
          <path
            d="M48 37v19"
            stroke={p.ink}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <circle cx="48" cy="64" r="3.2" fill={p.danger} stroke={p.ink} strokeWidth={1.6} />
        </g>
      );
    }

    case "crown-monopoly": {
      const floatY = animated ? Math.sin(t * 2.2) * 1.8 : 0;
      const glint = animated ? 0.55 + 0.45 * Math.sin(t * 3.4) : 0.9;
      return (
        <g transform={`translate(0 ${floatY})`}>
          {/* Ground shadow */}
          <ellipse cx="48" cy="80" rx="30" ry="4.5" fill={p.shadow} />
          {/* Oxblood velvet cap peeking behind */}
          <path d="M24 58c3-16 14-24 24-24s21 8 24 24H24z" fill={p.danger} {...medStroke} />
          {/* Three-pointed brass crown */}
          <path
            d="M16 32l14 19 18-26 18 26 14-19-7 38H23L16 32z"
            fill={p.brass}
            {...strokeProps}
          />
          {/* Bright left highlight facet */}
          <polygon points="48,25 36,44 48,60" fill={p.brassLight} opacity={0.45} />
          {/* Re-stroke outer crown silhouette */}
          <path
            d="M16 32l14 19 18-26 18 26 14-19-7 38H23L16 32z"
            fill="none"
            {...strokeProps}
          />
          {/* Forest-green jeweled base band */}
          <rect x="21" y="61" width="54" height="11" rx="3" fill={p.accent} {...strokeProps} />
          {/* Band jewels */}
          <circle cx="34" cy="66.5" r="2.6" fill={p.brassLight} />
          <rect x="45.5" y="64" width="5" height="5" transform="rotate(45 48 66.5)" fill={p.danger} stroke={p.paper} strokeWidth={1.2} />
          <circle cx="62" cy="66.5" r="2.6" fill={p.brassLight} />
          {/* Tip pearls */}
          <circle cx="16" cy="29" r="4.5" fill={p.paper} {...medStroke} />
          <circle cx="48" cy="21" r="5.5" fill={p.brassLight} {...medStroke} />
          <circle cx="80" cy="29" r="4.5" fill={p.paper} {...medStroke} />
          {/* Regal sparkle */}
          <path
            d="M48 9l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"
            fill={p.glint}
            opacity={glint}
          />
        </g>
      );
    }

    default: {
      // Graceful fallback badge if an unknown id is passed at runtime
      return (
        <g>
          <rect x="16" y="16" width="64" height="64" rx="10" fill={p.paper} {...strokeProps} />
          <circle cx="48" cy="48" r="18" fill={p.accentTint} {...medStroke} />
          <circle cx="48" cy="48" r="6" fill={p.brass} {...thinStroke} />
        </g>
      );
    }
  }
}

interface InternalSvgProps {
  id: EditorialIconId;
  size: number;
  theme: ThemePalette;
  animated: boolean;
  frame: number;
  fps: number;
  style?: React.CSSProperties;
  className?: string;
}

const EditorialIconSvg: React.FC<InternalSvgProps> = ({
  id,
  size,
  theme,
  animated,
  frame,
  fps,
  style,
  className,
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, "");
  const palette = resolvePalette(theme);
  const safeFps = Math.max(1, fps);
  const t = animated ? frame / safeFps : 0;

  // Gentle settle on mount (starts at 0.94 so frame 0 is always crisp & visible)
  const popProgress = animated
    ? spring({
        frame: Math.max(0, frame),
        fps: safeFps,
        config: { damping: 16, stiffness: 180, mass: 0.7 },
      })
    : 1;
  const popScale = animated ? 0.94 + 0.06 * popProgress : 1;

  const meta = EDITORIAL_ICON_META.find((m) => m.id === id);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={meta ? meta.label : id}
      className={className}
      style={{
        display: "inline-block",
        flexShrink: 0,
        overflow: "visible",
        ...style,
      }}
    >
      <g
        transform={
          popScale !== 1
            ? `translate(48 48) scale(${popScale}) translate(-48 -48)`
            : undefined
        }
      >
        {renderIconGeometry(id, { p: palette, t, animated, uid })}
      </g>
    </svg>
  );
};

const RemotionAnimatedEditorialIcon: React.FC<
  Omit<InternalSvgProps, "frame" | "fps" | "animated">
> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <EditorialIconSvg {...props} animated={true} frame={frame} fps={fps} />;
};

export const EditorialIcon: React.FC<EditorialIconProps> = ({
  id,
  size = 96,
  theme = THEMES.marginal,
  animate = true,
  frame,
  fps,
  style,
  className,
}) => {
  if (!animate) {
    return (
      <EditorialIconSvg
        id={id}
        size={size}
        theme={theme}
        animated={false}
        frame={0}
        fps={30}
        style={style}
        className={className}
      />
    );
  }

  if (frame !== undefined) {
    return (
      <EditorialIconSvg
        id={id}
        size={size}
        theme={theme}
        animated={true}
        frame={frame}
        fps={fps ?? 30}
        style={style}
        className={className}
      />
    );
  }

  return (
    <RemotionAnimatedEditorialIcon
      id={id}
      size={size}
      theme={theme}
      style={style}
      className={className}
    />
  );
};
