import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThemePalette } from "../../themes";

// ---------------------------------------------------------------------------
// Internal helpers (standalone, matching EditorialProps broadsheet aesthetic)
// ---------------------------------------------------------------------------

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function delayedSpring(
  frame: number,
  fps: number,
  delayFrames: number,
  config: {
    damping?: number;
    stiffness?: number;
    mass?: number;
    overshootClamping?: boolean;
  }
): number {
  const localFrame = frame - delayFrames;
  if (localFrame <= 0) return 0;
  return spring({
    frame: localFrame,
    fps,
    config,
  });
}

function sanitizeSvgId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

function getBroadsheetPalette(theme: ThemePalette) {
  if (theme.isDark) {
    return {
      paperBg: "#131A26",
      paperBgAlt: "#0F1520",
      paperEdge: "#273244",
      ink: "#F1F5F9",
      inkMuted: "#94A3B8",
      ruleStrong: "rgba(241, 245, 249, 0.72)",
      ruleHairline: "rgba(148, 163, 184, 0.24)",
      brass: "#F59E0B",
      brassDark: "#B45309",
      brassSoft: "rgba(245, 158, 11, 0.14)",
      brassBorder: "rgba(245, 158, 11, 0.55)",
      shadow:
        "0 20px 50px rgba(0, 0, 0, 0.55), 0 4px 14px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    };
  }
  return {
    paperBg: "#FAF6EC",
    paperBgAlt: "#F3EDE0",
    paperEdge: "#D6CEBC",
    ink: "#141414",
    inkMuted: "#57534E",
    ruleStrong: "#1C1917",
    ruleHairline: "rgba(20, 20, 20, 0.18)",
    brass: "#B8860B",
    brassDark: "#8A6112",
    brassSoft: "rgba(217, 119, 6, 0.11)",
    brassBorder: "rgba(180, 125, 22, 0.58)",
    shadow:
      "0 22px 48px rgba(20, 18, 14, 0.14), 0 6px 16px rgba(20, 18, 14, 0.09), 0 1px 3px rgba(20, 18, 14, 0.08)",
  };
}

// ---------------------------------------------------------------------------
// 1. Europe & UK Regional Hub Registry (1000 x 620 cartographic projection)
// Projection: x = 350 + lon * 18.5, y = 618 - (lat - 35.5) * 22.6
// ---------------------------------------------------------------------------

export type EuropeHubId =
  | "london"
  | "edinburgh"
  | "manchester"
  | "dublin"
  | "amsterdam"
  | "brussels"
  | "luxembourg"
  | "paris"
  | "frankfurt"
  | "zurich"
  | "milan"
  | "madrid"
  | "stockholm";

export const EUROPE_HUBS: Record<
  EuropeHubId,
  {
    label: string;
    country: string;
    x: number;
    y: number;
    dx?: number;
    dy?: number;
    align?: "start" | "middle" | "end";
  }
> = {
  london: {
    label: "London",
    country: "UK",
    x: 348,
    y: 256,
    dx: -13,
    dy: 4,
    align: "end",
  },
  edinburgh: {
    label: "Edinburgh",
    country: "UK",
    x: 291,
    y: 156,
    dx: -12,
    dy: -4,
    align: "end",
  },
  manchester: {
    label: "Manchester",
    country: "UK",
    x: 309,
    y: 212,
    dx: 12,
    dy: -6,
    align: "start",
  },
  dublin: {
    label: "Dublin",
    country: "Ireland",
    x: 234,
    y: 215,
    dx: -12,
    dy: 4,
    align: "end",
  },
  amsterdam: {
    label: "Amsterdam",
    country: "Netherlands",
    x: 441,
    y: 237,
    dx: 11,
    dy: -8,
    align: "start",
  },
  brussels: {
    label: "Brussels",
    country: "Belgium",
    x: 430,
    y: 271,
    dx: -11,
    dy: 14,
    align: "end",
  },
  luxembourg: {
    label: "Luxembourg",
    country: "Luxembourg",
    x: 463,
    y: 299,
    dx: 8,
    dy: 19,
    align: "start",
  },
  paris: {
    label: "Paris",
    country: "France",
    x: 393,
    y: 316,
    dx: -12,
    dy: 12,
    align: "end",
  },
  frankfurt: {
    label: "Frankfurt",
    country: "Germany",
    x: 511,
    y: 288,
    dx: 12,
    dy: -6,
    align: "start",
  },
  zurich: {
    label: "Zurich",
    country: "Switzerland",
    x: 508,
    y: 350,
    dx: -12,
    dy: 6,
    align: "end",
  },
  milan: {
    label: "Milan",
    country: "Italy",
    x: 520,
    y: 393,
    dx: 12,
    dy: 5,
    align: "start",
  },
  madrid: {
    label: "Madrid",
    country: "Spain",
    x: 282,
    y: 507,
    dx: 12,
    dy: 5,
    align: "start",
  },
  stockholm: {
    label: "Stockholm",
    country: "Sweden",
    x: 684,
    y: 79,
    dx: 12,
    dy: 4,
    align: "start",
  },
};

type HighlightCountryKey =
  | "uk"
  | "ireland"
  | "france"
  | "germany"
  | "benelux"
  | "switzerland"
  | "italy"
  | "spain"
  | "nordics";

interface RegionShape {
  id: string;
  countryKey?: HighlightCountryKey;
  isBackdrop?: boolean;
  d: string;
}

// Clean, non-self-intersecting regional landmasses with shared border seams
const EUROPE_REGIONS: RegionShape[] = [
  // Central & Eastern Europe backdrop (Austria, Poland, Czechia, Balkans, Baltics)
  {
    id: "east-europe",
    isBackdrop: true,
    d: "M 613 202 L 620 232 L 628 262 L 605 277 L 574 285 L 605 319 L 591 345 L 552 349 L 528 346 L 527 355 L 543 360 L 543 368 L 575 357 L 604 369 L 605 389 L 618 401 L 653 437 L 696 462 L 709 505 L 733 539 L 742 566 L 766 595 L 794 566 L 779 528 L 776 503 L 831 496 L 887 489 L 868 444 L 898 399 L 924 369 L 1007 381 L 1007 64 L 896 64 L 807 78 L 800 114 L 748 121 L 740 161 L 718 184 L 694 191 L 689 182 L 653 191 Z",
  },
  // Subtle Mediterranean North Africa coast backdrop
  {
    id: "north-africa",
    isBackdrop: true,
    d: "M 237 629 L 250 611 L 304 618 L 359 602 L 409 589 L 494 586 L 539 580 L 554 602 L 554 629 Z",
  },
  // Scandinavia (Norway, Sweden, Finland) + Denmark
  {
    id: "scandinavia",
    countryKey: "nordics",
    d: "M 502 -15 L 461 8 L 441 30 L 443 55 L 454 87 L 480 109 L 528 89 L 548 67 L 555 87 L 568 116 L 585 152 L 591 168 L 615 168 L 642 151 L 659 114 L 698 79 L 674 51 L 681 8 L 720 -15 L 748 -15 L 744 19 L 748 55 L 811 61 L 864 53 L 896 30 L 914 -15 Z",
  },
  {
    id: "denmark-jutland",
    countryKey: "nordics",
    d: "M 510 180 L 525 181 L 531 164 L 548 150 L 542 132 L 546 115 L 509 129 L 500 152 L 505 168 Z",
  },
  {
    id: "denmark-zealand",
    countryKey: "nordics",
    d: "M 583 154 L 579 171 L 565 177 L 555 161 Z",
  },
  // Iberian Peninsula (Spain & Portugal) + Balearics
  {
    id: "iberia",
    countryKey: "spain",
    d: "M 317 440 L 341 452 L 378 461 L 408 461 L 391 485 L 365 503 L 344 529 L 342 555 L 337 571 L 305 591 L 269 591 L 246 607 L 184 584 L 175 546 L 189 490 L 178 451 L 204 432 L 245 436 L 280 438 Z",
  },
  {
    id: "balearics",
    countryKey: "spain",
    d: "M 413 519 L 406 532 L 394 528 L 402 519 Z",
  },
  // France + Corsica
  {
    id: "france",
    countryKey: "france",
    d: "M 397 266 L 409 273 L 418 284 L 439 290 L 457 300 L 468 302 L 480 310 L 502 314 L 490 345 L 472 358 L 461 376 L 477 383 L 474 401 L 478 419 L 489 431 L 465 446 L 449 442 L 424 439 L 408 461 L 378 461 L 341 452 L 317 440 L 327 412 L 328 377 L 307 352 L 269 340 L 262 325 L 313 321 L 315 298 L 344 305 L 352 299 L 378 287 L 384 269 Z",
  },
  {
    id: "corsica",
    countryKey: "france",
    d: "M 524 450 L 527 460 L 521 485 L 513 481 L 510 462 Z",
  },
  // Benelux (Netherlands, Belgium, Luxembourg)
  {
    id: "benelux",
    countryKey: "benelux",
    d: "M 397 266 L 409 273 L 418 284 L 439 290 L 457 300 L 468 302 L 464 287 L 461 273 L 463 248 L 480 238 L 483 217 L 465 213 L 448 218 L 438 224 L 434 237 L 425 246 L 416 258 Z",
  },
  // Germany
  {
    id: "germany",
    countryKey: "germany",
    d: "M 483 217 L 480 238 L 463 248 L 461 273 L 464 287 L 468 302 L 480 310 L 502 314 L 490 345 L 509 342 L 528 346 L 552 349 L 591 345 L 605 319 L 574 285 L 605 277 L 628 262 L 620 232 L 613 202 L 600 190 L 574 197 L 550 200 L 538 191 L 525 181 L 510 180 L 511 202 L 498 209 Z",
  },
  // Switzerland
  {
    id: "switzerland",
    countryKey: "switzerland",
    d: "M 490 345 L 472 358 L 461 376 L 477 383 L 495 382 L 505 377 L 517 384 L 524 375 L 543 368 L 543 360 L 527 355 L 528 346 L 509 342 L 490 345 Z",
  },
  // Italy (Peninsula + Sicily + Sardinia)
  {
    id: "italy",
    countryKey: "italy",
    d: "M 477 383 L 495 382 L 505 377 L 517 384 L 524 375 L 543 368 L 575 357 L 604 369 L 605 389 L 581 392 L 579 408 L 601 435 L 614 462 L 648 473 L 663 491 L 692 514 L 689 521 L 668 506 L 655 521 L 667 541 L 649 562 L 640 563 L 648 541 L 640 519 L 611 497 L 576 476 L 544 451 L 531 424 L 515 417 L 489 431 L 478 419 L 474 401 Z",
  },
  {
    id: "sicily",
    countryKey: "italy",
    d: "M 640 556 L 629 573 L 629 591 L 600 577 L 579 566 L 596 557 L 622 559 Z",
  },
  {
    id: "sardinia",
    countryKey: "italy",
    d: "M 524 489 L 529 514 L 527 537 L 505 541 L 506 519 L 503 495 Z",
  },
  // Ireland (Republic)
  {
    id: "ireland",
    countryKey: "ireland",
    d: "M 216 175 L 211 181 L 199 190 L 211 197 L 235 198 L 236 203 L 237 215 L 233 239 L 200 248 L 168 258 L 157 242 L 167 230 L 166 217 L 163 197 L 194 190 L 196 174 L 214 169 Z",
  },
  // United Kingdom (Great Britain + Northern Ireland)
  {
    id: "great-britain",
    countryKey: "uk",
    d: "M 244 289 L 256 285 L 273 282 L 305 277 L 330 272 L 356 273 L 375 265 L 377 259 L 361 256 L 373 248 L 383 234 L 371 224 L 356 227 L 353 212 L 347 206 L 348 197 L 330 186 L 322 173 L 313 160 L 302 155 L 289 155 L 302 149 L 298 143 L 312 129 L 317 117 L 283 117 L 276 113 L 293 95 L 258 95 L 250 111 L 243 128 L 241 143 L 245 168 L 261 164 L 258 185 L 288 178 L 283 189 L 294 199 L 293 213 L 270 216 L 262 227 L 275 234 L 252 251 L 291 259 L 301 258 L 272 263 L 263 276 Z",
  },
  {
    id: "northern-ireland",
    countryKey: "uk",
    d: "M 216 175 L 211 181 L 199 190 L 211 197 L 235 198 L 246 193 L 248 185 L 238 172 L 224 173 Z",
  },
];

// Delicate internal archival political dividers (Portugal/Spain, NL/BE/LU, NO/SE, Austria, Poland/Czechia)
const INTERNAL_BORDERS: Array<{ id: string; d: string }> = [
  { id: "pt-es", d: "M 186 474 L 230 473 L 221 512 L 219 543 L 213 580" },
  { id: "nl-be", d: "M 413 259 L 431 257 L 454 263 L 461 273" },
  { id: "be-lu", d: "M 464 287 L 456 294 L 457 300" },
  { id: "no-se", d: "M 576 -15 L 574 19 L 581 46 L 555 87" },
  {
    id: "austria",
    d: "M 605 319 L 628 315 L 664 322 L 653 358 L 604 369",
  },
  { id: "pl-cz", d: "M 628 262 L 665 288 L 700 302 L 766 311" },
  { id: "pl-east", d: "M 713 191 L 772 193 L 785 234 L 766 311" },
];

interface Point {
  x: number;
  y: number;
}

function getRegionalArcControlPoint(from: Point, to: Point): Point {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);

  // For predominantly vertical corridors (e.g., Edinburgh -> London, Frankfurt -> Milan),
  // add graceful lateral bow so arcs never collapse onto a flat vertical segment.
  const isMostlyVertical = Math.abs(dx) < Math.abs(dy) * 0.42;
  if (isMostlyVertical) {
    const bow = Math.min(82, Math.max(26, dist * 0.28));
    const dir = from.x < 400 ? -1 : 1;
    return {
      x: Math.max(24, Math.min(976, mx + dir * bow)),
      y: Math.max(24, my - bow * 0.25),
    };
  }

  const lift = Math.min(115, Math.max(26, dist * 0.27));
  return {
    x: mx,
    y: Math.max(24, my - lift),
  };
}

function evalQuadBezier(p0: Point, p1: Point, p2: Point, t: number): Point {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function approximateQuadBezierLength(
  p0: Point,
  p1: Point,
  p2: Point
): number {
  const steps = 28;
  let total = 0;
  let prev = p0;
  for (let i = 1; i <= steps; i++) {
    const cur = evalQuadBezier(p0, p1, p2, i / steps);
    total += Math.hypot(cur.x - prev.x, cur.y - prev.y);
    prev = cur;
  }
  return total;
}

export interface EuropeUkMapProps {
  hubs?: EuropeHubId[];
  highlightCountries?: Array<
    | "uk"
    | "ireland"
    | "france"
    | "germany"
    | "benelux"
    | "switzerland"
    | "italy"
    | "spain"
    | "nordics"
  >;
  arcs?: Array<{
    from: EuropeHubId;
    to: EuropeHubId;
    label?: string;
    color?: string;
  }>;
  caption?: string;
  theme: ThemePalette;
  delayFrames?: number;
  width?: number;
  height?: number;
}

export const EuropeUkMap: React.FC<EuropeUkMapProps> = ({
  hubs,
  highlightCountries = [],
  arcs = [],
  caption,
  theme,
  delayFrames = 0,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const { width: videoW, height: videoH, fps } = useVideoConfig();
  const isVertical = videoH > videoW;
  const uid = sanitizeSvgId(React.useId());
  const palette = getBroadsheetPalette(theme);

  const mapEnter = delayedSpring(frame, fps, delayFrames, {
    damping: 18,
    stiffness: 140,
    mass: 0.9,
  });
  const mapOpacity = interpolate(frame - delayFrames, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapY = interpolate(mapEnter, [0, 1], [24, 0]);

  const highlightReveal = delayedSpring(frame, fps, delayFrames + 5, {
    damping: 16,
    stiffness: 130,
    mass: 0.85,
  });

  // Resolve active hubs: explicit hubs + all arc endpoints (fallback to UK/EU core hubs)
  const activeHubSet = new Set<EuropeHubId>(hubs ?? []);
  for (const arc of arcs) {
    activeHubSet.add(arc.from);
    activeHubSet.add(arc.to);
  }
  if (activeHubSet.size === 0) {
    activeHubSet.add("london");
    activeHubSet.add("dublin");
    activeHubSet.add("paris");
    activeHubSet.add("frankfurt");
  }
  const activeHubs = Array.from(activeHubSet);
  const highlightSet = new Set<HighlightCountryKey>(highlightCountries);

  const resolvedWidth = width ?? (isVertical ? 960 : 1140);
  const resolvedHeight = height ?? Math.round(resolvedWidth * 0.62);

  // Cartographic palette aligned with WorldTradeMap
  const oceanBg = theme.isDark ? "#0B1220" : "#F3EFE4";
  const landFill = theme.isDark ? "#1E293B" : "#DDD6C7";
  const backdropFill = theme.isDark ? "#172030" : "#E5DFD2";
  const landStroke = theme.isDark ? "#334155" : "#BDB4A2";
  const internalBorderStroke = theme.isDark
    ? "rgba(148, 163, 184, 0.24)"
    : "rgba(120, 113, 108, 0.34)";
  const gridStroke = theme.isDark
    ? "rgba(148, 163, 184, 0.12)"
    : "rgba(120, 113, 108, 0.19)";
  const primeMeridianStroke = theme.isDark
    ? "rgba(245, 158, 11, 0.24)"
    : "rgba(15, 61, 46, 0.24)";
  const coordText = theme.isDark
    ? "rgba(148, 163, 184, 0.52)"
    : "rgba(87, 83, 78, 0.58)";
  const seaLabelColor = theme.isDark
    ? "rgba(148, 163, 184, 0.24)"
    : "rgba(100, 94, 84, 0.34)";

  // Highlighted country fills: warm antique brass tint on parchment (or forest-green tint)
  // Alternating subtly when multiple regions are selected keeps adjacent highlights legible.
  const highlightColors = theme.isDark
    ? {
        primaryFill: "rgba(245, 158, 11, 0.24)",
        primaryStroke: "#F59E0B",
        secondaryFill: "rgba(52, 211, 153, 0.20)",
        secondaryStroke: "#34D399",
        hatch: "rgba(245, 158, 11, 0.14)",
      }
    : {
        primaryFill: "rgba(217, 119, 6, 0.24)",
        primaryStroke: "#B45309",
        secondaryFill: "rgba(15, 61, 46, 0.18)",
        secondaryStroke: "#0F3D2E",
        hatch: "rgba(15, 61, 46, 0.085)",
      };

  const getHighlightStyle = (countryKey: HighlightCountryKey) => {
    const idx = highlightCountries.indexOf(countryKey);
    // Warm brass for primary/even highlights, deep archival forest-green for secondary/odd
    const useForest = idx >= 0 && idx % 2 === 1;
    return useForest
      ? {
          fill: highlightColors.secondaryFill,
          stroke: highlightColors.secondaryStroke,
        }
      : {
          fill: highlightColors.primaryFill,
          stroke: highlightColors.primaryStroke,
        };
  };

  const latLines = [
    { label: "60°N", y: 64 },
    { label: "55°N", y: 177 },
    { label: "50°N", y: 290 },
    { label: "45°N", y: 403 },
    { label: "40°N", y: 516 },
  ];

  const lonLines = [
    { label: "10°W", x: 165, prime: false },
    { label: "0°", x: 350, prime: true },
    { label: "10°E", x: 535, prime: false },
    { label: "20°E", x: 720, prime: false },
    { label: "30°E", x: 905, prime: false },
  ];

  const nonHighlightedRegions = EUROPE_REGIONS.filter(
    (r) => !r.countryKey || !highlightSet.has(r.countryKey)
  );
  const highlightedRegions = EUROPE_REGIONS.filter(
    (r) => r.countryKey && highlightSet.has(r.countryKey)
  );

  return (
    <div
      style={{
        width: resolvedWidth,
        maxWidth: "100%",
        opacity: mapOpacity,
        transform: `translateY(${mapY}px)`,
        backgroundColor: oceanBg,
        border: `1px solid ${palette.paperEdge}`,
        boxShadow: palette.shadow,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* SVG Cartographic Viewport */}
      <svg
        viewBox="0 0 1000 620"
        width="100%"
        height={resolvedHeight}
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block" }}
      >
        <defs>
          {/* Subtle archival diagonal engraving hatch for highlighted regions */}
          <pattern
            id={`eu-hatch-${uid}`}
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(38)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="7"
              stroke={highlightColors.hatch}
              strokeWidth="1.2"
            />
          </pattern>

          <clipPath id={`eu-frame-clip-${uid}`}>
            <rect x={0} y={0} width={1000} height={620} />
          </clipPath>
        </defs>

        <g clipPath={`url(#eu-frame-clip-${uid})`}>
          {/* Archival Ocean Surface */}
          <rect x={0} y={0} width={1000} height={620} fill={oceanBg} />

          {/* Faint Lat/Lon Cartographic Graticule */}
          <g>
            {latLines.map((lat) => (
              <g key={lat.label}>
                <line
                  x1={0}
                  y1={lat.y}
                  x2={1000}
                  y2={lat.y}
                  stroke={gridStroke}
                  strokeWidth={0.8}
                  strokeDasharray="2 5"
                />
                <text
                  x={14}
                  y={lat.y - 5}
                  fill={coordText}
                  fontSize={10}
                  fontFamily={theme.fontMono}
                  letterSpacing="0.06em"
                >
                  {lat.label}
                </text>
              </g>
            ))}
            {lonLines.map((lon) => (
              <g key={lon.label}>
                <line
                  x1={lon.x}
                  y1={0}
                  x2={lon.x}
                  y2={620}
                  stroke={lon.prime ? primeMeridianStroke : gridStroke}
                  strokeWidth={lon.prime ? 1.05 : 0.75}
                  strokeDasharray={lon.prime ? "6 4" : "2 6"}
                />
                <text
                  x={lon.x + 5}
                  y={20}
                  fill={coordText}
                  fontSize={9.5}
                  fontFamily={theme.fontMono}
                  letterSpacing="0.06em"
                >
                  {lon.label}
                </text>
              </g>
            ))}
          </g>

          {/* Subtle Editorial Sea Typography */}
          <g pointerEvents="none">
            <text
              x={88}
              y={334}
              textAnchor="middle"
              fill={seaLabelColor}
              fontFamily={theme.fontDisplay}
              fontStyle="italic"
              fontSize={12}
              letterSpacing="0.22em"
            >
              ATLANTIC
            </text>
            <text
              x={88}
              y={350}
              textAnchor="middle"
              fill={seaLabelColor}
              fontFamily={theme.fontDisplay}
              fontStyle="italic"
              fontSize={11}
              letterSpacing="0.22em"
            >
              OCEAN
            </text>
            <text
              x={418}
              y={156}
              textAnchor="middle"
              fill={seaLabelColor}
              fontFamily={theme.fontDisplay}
              fontStyle="italic"
              fontSize={11}
              letterSpacing="0.2em"
            >
              NORTH SEA
            </text>
            <text
              x={468}
              y={558}
              textAnchor="middle"
              fill={seaLabelColor}
              fontFamily={theme.fontDisplay}
              fontStyle="italic"
              fontSize={11}
              letterSpacing="0.24em"
            >
              MEDITERRANEAN SEA
            </text>
          </g>

          {/* Base Landmasses (Non-highlighted + Backdrop) */}
          <g>
            {nonHighlightedRegions.map((land) => (
              <path
                key={land.id}
                d={land.d}
                fill={land.isBackdrop ? backdropFill : landFill}
                stroke={landStroke}
                strokeWidth={1.15}
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Highlighted Regions Layer (Drawn on top for crisp unobstructed borders) */}
          {highlightedRegions.length > 0 && (
            <g>
              {highlightedRegions.map((land) => {
                const style = getHighlightStyle(land.countryKey!);
                const revealOpacity = clamp01(highlightReveal);
                return (
                  <g key={`hl-${land.id}`}>
                    {/* Solid base land so highlight tint blends consistently */}
                    <path
                      d={land.d}
                      fill={landFill}
                      stroke="none"
                    />
                    {/* Warm brass or forest-green tint */}
                    <path
                      d={land.d}
                      fill={style.fill}
                      fillOpacity={revealOpacity}
                      stroke="none"
                    />
                    {/* Archival engraved diagonal hatch */}
                    <path
                      d={land.d}
                      fill={`url(#eu-hatch-${uid})`}
                      fillOpacity={revealOpacity}
                      stroke={style.stroke}
                      strokeWidth={1.85}
                      strokeOpacity={0.45 + 0.55 * revealOpacity}
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* Subtle Interior Political Border Hairlines */}
          <g>
            {INTERNAL_BORDERS.map((border) => (
              <path
                key={border.id}
                d={border.d}
                fill="none"
                stroke={internalBorderStroke}
                strokeWidth={0.95}
                strokeDasharray="3 3"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Archival Compass Rose Watermark (Open Atlantic, bottom-left) */}
          <g
            transform="translate(86, 466)"
            opacity={theme.isDark ? 0.34 : 0.42}
          >
            {/* Outer calibration ring */}
            <circle
              cx={0}
              cy={0}
              r={36}
              fill="none"
              stroke={palette.inkMuted}
              strokeWidth={0.85}
              strokeDasharray="2 3"
            />
            <circle
              cx={0}
              cy={0}
              r={26}
              fill="none"
              stroke={palette.inkMuted}
              strokeWidth={0.65}
            />
            {/* Secondary diagonal points */}
            <polygon
              points="0,-19 4,-4 19,0 4,4 0,19 -4,4 -19,0 -4,-4"
              fill="none"
              stroke={palette.inkMuted}
              strokeWidth={0.85}
              transform="rotate(45)"
            />
            {/* Primary N/E/S/W compass star (two-tone broadsheet engraving) */}
            <polygon points="0,-31 5,0 0,0" fill={palette.ink} />
            <polygon
              points="0,-31 -5,0 0,0"
              fill="none"
              stroke={palette.ink}
              strokeWidth={0.85}
            />
            <polygon points="0,31 -5,0 0,0" fill={palette.inkMuted} />
            <polygon
              points="0,31 5,0 0,0"
              fill="none"
              stroke={palette.inkMuted}
              strokeWidth={0.85}
            />
            <polygon points="31,0 0,5 0,0" fill={palette.inkMuted} />
            <polygon
              points="31,0 0,-5 0,0"
              fill="none"
              stroke={palette.inkMuted}
              strokeWidth={0.85}
            />
            <polygon points="-31,0 0,-5 0,0" fill={palette.inkMuted} />
            <polygon
              points="-31,0 0,5 0,0"
              fill="none"
              stroke={palette.inkMuted}
              strokeWidth={0.85}
            />
            <circle cx={0} cy={0} r={2.5} fill={palette.brass} />
            <text
              x={0}
              y={-41}
              textAnchor="middle"
              fill={palette.ink}
              fontSize={9.5}
              fontWeight={700}
              fontFamily={theme.fontMono}
              letterSpacing="0.08em"
            >
              N
            </text>
            <text
              x={44}
              y={3.5}
              textAnchor="middle"
              fill={palette.inkMuted}
              fontSize={8.5}
              fontFamily={theme.fontMono}
            >
              E
            </text>
            <text
              x={0}
              y={49}
              textAnchor="middle"
              fill={palette.inkMuted}
              fontSize={8.5}
              fontFamily={theme.fontMono}
            >
              S
            </text>
            <text
              x={-45}
              y={3.5}
              textAnchor="middle"
              fill={palette.inkMuted}
              fontSize={8.5}
              fontFamily={theme.fontMono}
            >
              W
            </text>
          </g>

          {/* Animated Curved Bezier Capital / Trade / Energy Flow Arcs */}
          <g>
            {arcs.map((arc, idx) => {
              const fromHub = EUROPE_HUBS[arc.from];
              const toHub = EUROPE_HUBS[arc.to];
              if (!fromHub || !toHub) return null;

              const p0: Point = { x: fromHub.x, y: fromHub.y };
              const p2: Point = { x: toHub.x, y: toHub.y };
              const p1 = getRegionalArcControlPoint(p0, p2);
              const pathD = `M ${p0.x} ${p0.y} Q ${p1.x} ${p1.y} ${p2.x} ${p2.y}`;
              const arcLen = approximateQuadBezierLength(p0, p1, p2);

              const arcStart = delayFrames + 12 + idx * 10;
              const drawProgress = clamp01(
                interpolate(frame - arcStart, [0, 30], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              );
              const eased =
                drawProgress < 0.5
                  ? 4 * drawProgress * drawProgress * drawProgress
                  : 1 - Math.pow(-2 * drawProgress + 2, 3) / 2;

              const arcColor =
                arc.color ??
                (idx % 2 === 0 ? theme.accent : theme.accentSecondary);

              const loopFrame = Math.max(0, frame - (arcStart + 30));
              const travellerT =
                drawProgress < 1 ? eased : (loopFrame % 75) / 75;
              const dotPos = evalQuadBezier(p0, p1, p2, travellerT);
              const showDot = drawProgress > 0.02;

              const midPos = evalQuadBezier(p0, p1, p2, 0.5);
              const badgeOpacity = interpolate(
                drawProgress,
                [0.45, 0.72],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const badgeWidth = arc.label
                ? Math.max(68, arc.label.length * 7.2 + 18)
                : 0;

              return (
                <g key={`${arc.from}-${arc.to}-${idx}`}>
                  {/* Faint dashed corridor guide */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={arcColor}
                    strokeOpacity={0.24 * mapOpacity}
                    strokeWidth={1.3}
                    strokeDasharray="4 4"
                  />

                  {/* Animated primary Bezier flow arc */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={arcColor}
                    strokeWidth={2.75}
                    strokeLinecap="round"
                    strokeDasharray={arcLen}
                    strokeDashoffset={arcLen * (1 - eased)}
                  />

                  {/* Travelling packet dot with lightweight concentric halo (no feGaussianBlur) */}
                  {showDot && (
                    <g>
                      <circle
                        cx={dotPos.x}
                        cy={dotPos.y}
                        r={10.5}
                        fill={arcColor}
                        fillOpacity={0.14}
                      />
                      <circle
                        cx={dotPos.x}
                        cy={dotPos.y}
                        r={6.8}
                        fill={arcColor}
                        fillOpacity={0.32}
                      />
                      <circle
                        cx={dotPos.x}
                        cy={dotPos.y}
                        r={3.6}
                        fill="#FFFFFF"
                        stroke={arcColor}
                        strokeWidth={2}
                      />
                    </g>
                  )}

                  {/* Midpoint editorial label pill */}
                  {arc.label && badgeOpacity > 0.01 && (
                    <g
                      opacity={badgeOpacity}
                      transform={`translate(${midPos.x}, ${midPos.y - 13})`}
                    >
                      <rect
                        x={-badgeWidth / 2}
                        y={-11}
                        width={badgeWidth}
                        height={22}
                        rx={3}
                        fill={theme.isDark ? "#0F172A" : "#FAF6EC"}
                        stroke={arcColor}
                        strokeWidth={1.4}
                      />
                      <text
                        x={0}
                        y={3.5}
                        textAnchor="middle"
                        fill={theme.isDark ? "#F8FAFC" : "#141414"}
                        fontSize={10.5}
                        fontWeight={700}
                        fontFamily={theme.fontMono}
                        letterSpacing="0.04em"
                      >
                        {arc.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* Pulsing Concentric Hub Markers & Collision-Free Labels */}
          <g>
            {activeHubs.map((hubId, idx) => {
              const hub = EUROPE_HUBS[hubId];
              if (!hub) return null;

              const hubDelay = delayFrames + 6 + idx * 3;
              const hubPop = delayedSpring(frame, fps, hubDelay, {
                damping: 14,
                stiffness: 210,
                mass: 0.7,
              });

              const pulseCycle = ((frame + idx * 14) % 54) / 54;
              const pulseRadius = 5.5 + pulseCycle * 16;
              const pulseOpacity = (1 - pulseCycle) * 0.56 * clamp01(hubPop);

              const markerColor = theme.accent;
              const labelDx = hub.dx ?? 11;
              const labelDy = hub.dy ?? 4;
              const labelAlign = hub.align ?? "start";

              return (
                <g
                  key={hubId}
                  transform={`translate(${hub.x}, ${hub.y})`}
                  opacity={clamp01(hubPop)}
                >
                  {/* Continuous radar pulse ring */}
                  <circle
                    cx={0}
                    cy={0}
                    r={pulseRadius}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth={1.45}
                    opacity={pulseOpacity}
                  />
                  {/* Outer static halo */}
                  <circle
                    cx={0}
                    cy={0}
                    r={8 * Math.min(1.15, hubPop)}
                    fill={markerColor}
                    fillOpacity={0.19}
                  />
                  {/* Core marker pin */}
                  <circle
                    cx={0}
                    cy={0}
                    r={4.4 * Math.min(1.15, hubPop)}
                    fill={markerColor}
                    stroke={theme.isDark ? "#0B1220" : "#FAF6EC"}
                    strokeWidth={1.85}
                  />

                  {/* Crisp uppercase city label with parchment readability halo */}
                  <text
                    x={labelDx}
                    y={labelDy}
                    textAnchor={labelAlign}
                    fontFamily={theme.fontMono}
                    fontSize={11.5}
                    fontWeight={700}
                    letterSpacing="0.05em"
                    stroke={oceanBg}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fill={palette.ink}
                  >
                    {hub.label.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Editorial Double-Hairline Map Frame Registration */}
          <rect
            x={7}
            y={7}
            width={986}
            height={606}
            fill="none"
            stroke={palette.ruleHairline}
            strokeWidth={1}
          />
          <rect
            x={11}
            y={11}
            width={978}
            height={598}
            fill="none"
            stroke={palette.ruleHairline}
            strokeOpacity={0.45}
            strokeWidth={0.6}
          />
        </g>
      </svg>

      {/* Archival Bottom Footer Caption */}
      {caption && (
        <div
          style={{
            padding: isVertical ? "12px 18px" : "13px 22px",
            borderTop: `1px solid ${palette.paperEdge}`,
            backgroundColor: palette.paperBg,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: isVertical ? 12 : 13,
              color: palette.inkMuted,
              letterSpacing: "0.04em",
            }}
          >
            {caption}
          </div>
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: palette.inkMuted,
              opacity: 0.78,
              whiteSpace: "nowrap",
            }}
          >
            UK &amp; EUROPE • REGIONAL FOCUS
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. WhiteboardProp — Archival Broadsheet Easel / Chalkboard-Parchment Board
// Designed to sit beside animated EditorialCharacter figures
// ---------------------------------------------------------------------------

export interface WhiteboardPropProps {
  title?: string;
  equation?: string;
  bullets?: string[];
  highlightNote?: string;
  theme: ThemePalette;
  delayFrames?: number;
  width?: number | string;
}

const BrassCornerPin: React.FC<{
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  isDark: boolean;
}> = ({ top, bottom, left, right, isDark }) => (
  <div
    style={{
      position: "absolute",
      top,
      bottom,
      left,
      right,
      width: 12,
      height: 12,
      borderRadius: "50%",
      background: isDark
        ? "radial-gradient(circle at 32% 30%, #FDE68A 0%, #D97706 58%, #78350F 100%)"
        : "radial-gradient(circle at 32% 30%, #F7DF9C 0%, #C28E2C 56%, #6B470D 100%)",
      border: isDark
        ? "1px solid rgba(254, 243, 199, 0.35)"
        : "1px solid rgba(84, 54, 10, 0.55)",
      boxShadow: isDark
        ? "0 2px 5px rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.45)"
        : "0 1.5px 3px rgba(20,16,10,0.34), inset 0 1px 1px rgba(255,255,255,0.55)",
      pointerEvents: "none",
    }}
  />
);

export const WhiteboardProp: React.FC<WhiteboardPropProps> = ({
  title,
  equation,
  bullets = [],
  highlightNote,
  theme,
  delayFrames = 0,
  width,
}) => {
  const frame = useCurrentFrame();
  const { width: videoW, height: videoH, fps } = useVideoConfig();
  const isVertical = videoH > videoW;
  const palette = getBroadsheetPalette(theme);

  const boardEnter = delayedSpring(frame, fps, delayFrames, {
    damping: 17,
    stiffness: 150,
    mass: 0.85,
  });
  const boardOpacity = interpolate(frame - delayFrames, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boardY = interpolate(boardEnter, [0, 1], [26, 0]);
  const boardScale = interpolate(boardEnter, [0, 1], [0.97, 1]);

  // Hand-ruled title underline stroke reveal
  const underlineProgress = clamp01(
    interpolate(frame - (delayFrames + 6), [0, 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const underlineEased = 1 - Math.pow(1 - underlineProgress, 3);

  // Formula box reveal
  const equationEnter = delayedSpring(frame, fps, delayFrames + 11, {
    damping: 15,
    stiffness: 175,
    mass: 0.78,
  });

  // Highlight note reveal (enters cleanly after bullets)
  const noteDelay =
    delayFrames + (equation ? 22 : 14) + bullets.length * 9 + 4;
  const noteEnter = delayedSpring(frame, fps, noteDelay, {
    damping: 16,
    stiffness: 160,
    mass: 0.8,
  });

  const resolvedWidth = width ?? (isVertical ? 820 : 620);

  const frameOuterBg = theme.isDark ? "#1B2434" : "#2B251E";
  const boardSurfaceBg = theme.isDark ? "#101826" : "#FAF6EC";
  const boardGridColor = theme.isDark
    ? "rgba(148, 163, 184, 0.055)"
    : "rgba(28, 25, 23, 0.045)";
  const ledgeBg = theme.isDark
    ? "linear-gradient(180deg, #2B364A 0%, #171F2E 100%)"
    : "linear-gradient(180deg, #4B3D2F 0%, #2B231B 100%)";

  const underlineLength = 520;

  return (
    <div
      style={{
        width: resolvedWidth,
        maxWidth: "100%",
        opacity: boardOpacity,
        transform: `translateY(${boardY}px) scale(${boardScale})`,
        transformOrigin: "center bottom",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Framed Broadsheet Presentation Board */}
      <div
        style={{
          width: "100%",
          backgroundColor: frameOuterBg,
          padding: 9,
          borderRadius: 4,
          boxShadow: palette.shadow,
          border: `1px solid ${palette.brassBorder}`,
          position: "relative",
        }}
      >
        {/* Inner Archival Parchment / Chalkboard Surface */}
        <div
          style={{
            position: "relative",
            backgroundColor: boardSurfaceBg,
            backgroundImage: `linear-gradient(${boardGridColor} 1px, transparent 1px), linear-gradient(90deg, ${boardGridColor} 1px, transparent 1px)`,
            backgroundSize: "26px 26px",
            border: `1px solid ${palette.paperEdge}`,
            padding: isVertical ? "30px 28px 28px" : "32px 34px 30px",
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 18 : 20,
          }}
        >
          {/* Four Metallic Brass Corner Pins */}
          <BrassCornerPin top={11} left={11} isDark={theme.isDark} />
          <BrassCornerPin top={11} right={11} isDark={theme.isDark} />
          <BrassCornerPin bottom={11} left={11} isDark={theme.isDark} />
          <BrassCornerPin bottom={11} right={11} isDark={theme.isDark} />

          {/* Title Header + Animated Hand-Ruled Double Underline */}
          {title && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: palette.brass,
                }}
              >
                BRIEFING BOARD
              </div>
              <div
                style={{
                  fontFamily: theme.fontDisplay,
                  fontSize: isVertical ? 26 : 30,
                  fontWeight: 700,
                  lineHeight: 1.18,
                  color: palette.ink,
                  letterSpacing: "-0.015em",
                }}
              >
                {title}
              </div>

              {/* Hand-ruled SVG underline */}
              <svg
                viewBox="0 0 500 12"
                width="100%"
                height={12}
                preserveAspectRatio="none"
                style={{ display: "block", marginTop: 2 }}
              >
                <path
                  d="M 2 5.2 Q 128 2.8 254 5.4 T 498 4.4"
                  fill="none"
                  stroke={palette.brass}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeDasharray={underlineLength}
                  strokeDashoffset={underlineLength * (1 - underlineEased)}
                />
                <path
                  d="M 4 9.5 Q 170 8.5 340 9.6 T 494 9.1"
                  fill="none"
                  stroke={palette.ruleHairline}
                  strokeWidth={1}
                  strokeLinecap="round"
                  strokeDasharray={underlineLength}
                  strokeDashoffset={underlineLength * (1 - underlineEased)}
                />
              </svg>
            </div>
          )}

          {/* Optional Highlighted Brass Formula Box */}
          {equation && (
            <div
              style={{
                opacity: clamp01(equationEnter),
                transform: `translateY(${interpolate(equationEnter, [0, 1], [12, 0])}px) scale(${interpolate(equationEnter, [0, 1], [0.97, 1])})`,
                position: "relative",
                backgroundColor: palette.brassSoft,
                border: `1.5px solid ${palette.brassBorder}`,
                padding: isVertical ? "16px 20px" : "18px 24px",
                textAlign: "center",
              }}
            >
              {/* Small brass top corner bracket ticks */}
              <div
                style={{
                  position: "absolute",
                  top: -9,
                  left: 16,
                  backgroundColor: boardSurfaceBg,
                  padding: "0 8px",
                  fontFamily: theme.fontMono,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: palette.brass,
                }}
              >
                KEY EQUATION
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: isVertical ? 20 : 23,
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  color: palette.ink,
                  lineHeight: 1.35,
                }}
              >
                {equation}
              </div>
            </div>
          )}

          {/* Sequential Spring Bullet List */}
          {bullets.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: isVertical ? 13 : 15,
              }}
            >
              {bullets.map((bullet, idx) => {
                const bulletDelay =
                  delayFrames + (equation ? 20 : 12) + idx * 9;
                const bulletSpring = delayedSpring(frame, fps, bulletDelay, {
                  damping: 16,
                  stiffness: 180,
                  mass: 0.72,
                });
                const bulletX = interpolate(bulletSpring, [0, 1], [-18, 0]);

                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 14,
                      opacity: clamp01(bulletSpring),
                      transform: `translateX(${bulletX}px)`,
                    }}
                  >
                    {/* Archival numbered brass badge */}
                    <div
                      style={{
                        flexShrink: 0,
                        marginTop: 3,
                        width: 24,
                        height: 24,
                        borderRadius: 2,
                        backgroundColor: theme.isDark
                          ? "rgba(245, 158, 11, 0.16)"
                          : "rgba(15, 61, 46, 0.09)",
                        border: `1px solid ${palette.brassBorder}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: theme.fontMono,
                        fontSize: 11,
                        fontWeight: 700,
                        color: theme.isDark ? palette.brass : theme.accent,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <div
                      style={{
                        fontFamily: theme.fontBody,
                        fontSize: isVertical ? 18 : 19.5,
                        fontWeight: 500,
                        lineHeight: 1.42,
                        color: palette.ink,
                      }}
                    >
                      {bullet}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Optional Archival Marginalia Highlight Note */}
          {highlightNote && (
            <div
              style={{
                opacity: clamp01(noteEnter),
                transform: `translateY(${interpolate(noteEnter, [0, 1], [10, 0])}px)`,
                marginTop: 2,
                padding: "11px 15px",
                borderLeft: `3.5px solid ${palette.brass}`,
                backgroundColor: theme.isDark
                  ? "rgba(255, 255, 255, 0.035)"
                  : "rgba(15, 61, 46, 0.055)",
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 9.5,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: palette.brass,
                }}
              >
                MARGINAL NOTE
              </div>
              <div
                style={{
                  fontFamily: theme.fontDisplay,
                  fontStyle: "italic",
                  fontSize: isVertical ? 15.5 : 16.5,
                  lineHeight: 1.4,
                  color: palette.inkMuted,
                }}
              >
                {highlightNote}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Archival Wooden/Brass Easel Rail Ledge */}
      <div
        style={{
          width: "calc(100% + 18px)",
          height: 13,
          background: ledgeBg,
          borderRadius: "0 0 4px 4px",
          borderTop: `1px solid ${palette.brassBorder}`,
          boxShadow: theme.isDark
            ? "0 8px 18px rgba(0,0,0,0.55)"
            : "0 8px 16px rgba(20,16,10,0.22)",
          position: "relative",
        }}
      >
        {/* Subtle resting chalk / brass pointer on the easel tray */}
        <div
          style={{
            position: "absolute",
            top: -4,
            right: 42,
            width: 54,
            height: 5,
            borderRadius: 2.5,
            background: theme.isDark
              ? "linear-gradient(90deg, #E2E8F0 0%, #CBD5E1 100%)"
              : "linear-gradient(90deg, #D4A43A 0%, #F3D382 48%, #9C6F17 100%)",
            boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
          }}
        />
      </div>
    </div>
  );
};
