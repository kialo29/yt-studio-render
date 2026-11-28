import React from "react";
import { interpolate } from "remotion";
import { FONT_COMIC, FONT_MONO, OS } from "./EmuWarAssets";

/**
 * Reusable OverSimplified-style Animation, Camera & Battle VFX Engine
 * Built for the `history` channel (`CHRONICLE.`) so every episode — from comedy
 * blunders to full Napoleonic / Roman / WWII battles — has dynamic camera cuts,
 * live projectiles, dust trails, shattering debris, tactical maps & reaction cutaways.
 */

// ============================================================================
// 1. DYNAMIC 2D VIRTUAL CAMERA RIG (Zoom, Pan, Tilt & Impact Shake!)
// ============================================================================

export const CameraRig: React.FC<{
  zoom?: number;
  panX?: number;
  panY?: number;
  tiltDeg?: number;
  shakeAmp?: number;
  frame: number;
  children: React.ReactNode;
}> = ({ zoom = 1, panX = 0, panY = 0, tiltDeg = 0, shakeAmp = 0, frame, children }) => {
  const sx = shakeAmp > 0.2 ? Math.sin(frame * 3.7) * shakeAmp : 0;
  const sy = shakeAmp > 0.2 ? Math.cos(frame * 4.3) * shakeAmp * 0.75 : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${(panX + sx).toFixed(1)}px, ${(panY + sy).toFixed(1)}px) scale(${zoom.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};

// ============================================================================
// 2. DRAMATIC OVERSIMPLIFIED CLOSE-UP REACTION CUTAWAY
// Breaks up wide scenes with punchy comic close-ups + radial speed-burst lines!
// ============================================================================

export const ReactionCutaway: React.FC<{
  frame: number;
  bgColor?: string;
  burstColor?: string;
  headline?: string;
  subline?: string;
  children: React.ReactNode;
}> = ({
  frame,
  bgColor = "#FEF08A",
  burstColor = "#FACC15",
  headline,
  subline,
  children,
}) => {
  const rot = (frame * 1.4) % 360;
  const pop = Math.min(1, 0.88 + Math.sin(frame * 0.28) * 0.03 + 0.12);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bgColor,
        overflow: "hidden",
        zIndex: 45,
      }}
    >
      {/* Spinning OverSimplified Comic Radial Speed-Burst */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <g transform={`translate(960, 560) rotate(${rot.toFixed(1)})`}>
          {Array.from({ length: 18 }, (_, i) => {
            const a1 = (i * 20 * Math.PI) / 180;
            const a2 = ((i * 20 + 9) * Math.PI) / 180;
            const r = 1350;
            return (
              <polygon
                key={i}
                points={`0,0 ${(Math.cos(a1) * r).toFixed(0)},${(Math.sin(a1) * r).toFixed(0)} ${(Math.cos(a2) * r).toFixed(0)},${(Math.sin(a2) * r).toFixed(0)}`}
                fill={burstColor}
                opacity="0.55"
              />
            );
          })}
        </g>
        {/* Crisp Comic Frame Border */}
        <rect
          x="26"
          y="26"
          width="1868"
          height="1028"
          rx="18"
          fill="none"
          stroke={OS.ink}
          strokeWidth="10"
        />
      </svg>

      {/* Center Stage Character / Action (padded for bottom-origin scaled heroes!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 220,
          transform: `scale(${pop.toFixed(3)})`,
        }}
      >
        {children}
      </div>

      {/* Punchy Bottom Comic Caption Banner */}
      {headline && (
        <div
          style={{
            position: "absolute",
            bottom: 58,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            zIndex: 5,
          }}
        >
          <div
            style={{
              padding: "14px 40px",
              borderRadius: 16,
              backgroundColor: OS.cream,
              border: `5px solid ${OS.ink}`,
              boxShadow: "8px 8px 0 rgba(0,0,0,0.28)",
              fontFamily: FONT_COMIC,
              fontSize: 44,
              fontWeight: 900,
              color: OS.ink,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
            }}
          >
            {headline}
          </div>
          {subline && (
            <div
              style={{
                padding: "6px 22px",
                borderRadius: 10,
                backgroundColor: OS.ink,
                color: OS.cream,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              {subline}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 3. LIVE BATTLE PROJECTILES: TRACER VOLLEY + EJECTING SHELLS + DIRT PUFFS!
// ============================================================================

export const TracerVolley: React.FC<{
  frame: number;
  active: boolean;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  spreadY?: number;
  count?: number;
  speedFrames?: number;
  showShells?: boolean;
  showImpacts?: boolean;
  impactColor?: string;
}> = ({
  frame,
  active,
  originX,
  originY,
  targetX,
  targetY,
  spreadY = 120,
  count = 7,
  speedFrames = 14,
  showShells = true,
  showImpacts = true,
  impactColor = "#C2410C",
}) => {
  if (!active) return null;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 33 }}
    >
      {Array.from({ length: count }, (_, i) => {
        const cycle = (frame + i * Math.max(2, Math.floor(speedFrames / count))) % speedFrames;
        const t = cycle / speedFrames;
        const seed = Math.sin((Math.floor((frame + i * 3) / speedFrames) + i * 7.3) * 12.9898);
        const ty = targetY + seed * spreadY;
        const tx = targetX + Math.cos(i * 2.4) * 140;

        const x = originX + (tx - originX) * t;
        const y = originY + (ty - originY) * t;
        const tailT = Math.max(0, t - 0.14);
        const x0 = originX + (tx - originX) * tailT;
        const y0 = originY + (ty - originY) * tailT;

        // Impact dirt splash right as bullet arrives!
        const hitAlpha = t > 0.78 ? 1 - (t - 0.78) / 0.22 : 0;
        const hitR = t > 0.78 ? 8 + ((t - 0.78) / 0.22) * 28 : 0;

        return (
          <g key={i}>
            {t < 0.88 && (
              <>
                <line
                  x1={x0.toFixed(1)}
                  y1={y0.toFixed(1)}
                  x2={x.toFixed(1)}
                  y2={y.toFixed(1)}
                  stroke="#FACC15"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.92"
                />
                <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="4.5" fill="#FFFDF7" stroke="#EA580C" strokeWidth="2" />
              </>
            )}
            {showImpacts && hitAlpha > 0.05 && (
              <g opacity={hitAlpha.toFixed(2)}>
                <circle cx={tx.toFixed(1)} cy={ty.toFixed(1)} r={hitR.toFixed(1)} fill={impactColor} opacity="0.55" />
                <circle
                  cx={(tx - hitR * 0.6).toFixed(1)}
                  cy={(ty - hitR * 0.5).toFixed(1)}
                  r={(hitR * 0.45).toFixed(1)}
                  fill="#FDE68A"
                  stroke={OS.ink}
                  strokeWidth="2"
                />
                <circle
                  cx={(tx + hitR * 0.5).toFixed(1)}
                  cy={(ty - hitR * 0.65).toFixed(1)}
                  r={(hitR * 0.35).toFixed(1)}
                  fill={impactColor}
                  stroke={OS.ink}
                  strokeWidth="2"
                />
              </g>
            )}
          </g>
        );
      })}

      {/* Spinning Ejected Brass Shell Casings popping out of the gun receiver! */}
      {showShells &&
        [0, 1, 2, 3].map((s) => {
          const st = ((frame + s * 4) % 16) / 16;
          const sx = originX - 55 - st * (75 + s * 18);
          const sy = originY - 12 - Math.sin(st * Math.PI) * 58 + st * st * 95;
          const sRot = st * (360 + s * 90);
          return (
            <rect
              key={`sh-${s}`}
              x={sx.toFixed(1)}
              y={sy.toFixed(1)}
              width="12"
              height="5"
              rx="2"
              fill="#F59E0B"
              stroke={OS.ink}
              strokeWidth="1.8"
              transform={`rotate(${sRot.toFixed(0)} ${sx.toFixed(1)} ${sy.toFixed(1)})`}
              opacity={(1 - st * 0.7).toFixed(2)}
            />
          );
        })}
    </svg>
  );
};

// ============================================================================
// 4. PARABOLIC DEBRIS BURST (Flying Fence Planks, Papers, Feathers, Sparks!)
// ============================================================================

export const DebrisBurst: React.FC<{
  progress: number; // 0..1
  originX: number;
  originY: number;
  kind: "wood" | "papers" | "feathers" | "sparks" | "coins";
  count?: number;
}> = ({ progress, originX, originY, kind, count = 8 }) => {
  if (progress <= 0.01 || progress >= 0.99) return null;
  const alpha = progress > 0.75 ? 1 - (progress - 0.75) / 0.25 : 1;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 36, opacity: alpha }}
    >
      {Array.from({ length: count }, (_, i) => {
        const angle = -Math.PI * 0.85 + (i / Math.max(1, count - 1)) * Math.PI * 0.75;
        const speed = 260 + (i % 3) * 125;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed - 120;
        const px = originX + vx * progress;
        const py = originY + vy * progress + 520 * progress * progress;
        const rot = progress * (260 + (i % 4) * 110) * (i % 2 === 0 ? 1 : -1);

        if (kind === "wood") {
          return (
            <rect
              key={i}
              x={(px - 42).toFixed(1)}
              y={(py - 9).toFixed(1)}
              width={72 + (i % 3) * 20}
              height="18"
              rx="3"
              fill={i % 2 === 0 ? "#92400E" : "#B45309"}
              stroke={OS.ink}
              strokeWidth="3.5"
              transform={`rotate(${rot.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})`}
            />
          );
        }
        if (kind === "papers") {
          return (
            <g key={i} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
              <rect x="-24" y="-30" width="48" height="60" rx="4" fill="#FFFDF7" stroke={OS.ink} strokeWidth="3" />
              <line x1="-14" y1="-12" x2="14" y2="-12" stroke="#64748B" strokeWidth="3" />
              <line x1="-14" y1="0" x2="10" y2="0" stroke="#64748B" strokeWidth="3" />
              <line x1="-14" y1="12" x2="14" y2="12" stroke="#64748B" strokeWidth="3" />
            </g>
          );
        }
        if (kind === "feathers") {
          return (
            <ellipse
              key={i}
              cx={px.toFixed(1)}
              cy={py.toFixed(1)}
              rx="18"
              ry="7"
              fill={i % 2 === 0 ? "#6B5E52" : "#8A7E72"}
              stroke={OS.ink}
              strokeWidth="2.5"
              transform={`rotate(${rot.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})`}
            />
          );
        }
        if (kind === "coins") {
          return (
            <g key={i} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
              <circle cx="0" cy="0" r="18" fill="#FACC15" stroke={OS.ink} strokeWidth="3.5" />
              <text x="0" y="6" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill={OS.ink}>
                £
              </text>
            </g>
          );
        }
        // sparks
        return (
          <polygon
            key={i}
            points={`${px},${py - 14} ${px + 5},${py - 4} ${px + 15},${py} ${px + 5},${py + 4} ${px},${py + 14} ${px - 5},${py + 4} ${px - 15},${py} ${px - 5},${py - 4}`}
            fill="#FACC15"
            stroke="#EA580C"
            strokeWidth="2.5"
          />
        );
      })}
    </svg>
  );
};

// ============================================================================
// 5. CONTINUOUS DUST CLOUDS & HIGH-SPEED MOTION LINES (Chases & Cavalry!)
// ============================================================================

export const DustTrail: React.FC<{
  frame: number;
  x: number;
  y: number;
  color?: string;
  direction?: "left" | "right";
  scale?: number;
}> = ({ frame, x, y, color = "#E7C496", direction = "left", scale = 1 }) => {
  const dir = direction === "left" ? -1 : 1;
  return (
    <svg
      width="240"
      height="110"
      viewBox="0 0 240 110"
      style={{
        position: "absolute",
        left: x - (direction === "left" ? 210 : 20),
        top: y - 75,
        pointerEvents: "none",
        overflow: "visible",
        transform: `scale(${scale.toFixed(2)})`,
        zIndex: 19,
      }}
    >
      {[0, 1, 2, 3, 4].map((p) => {
        const t = ((frame * 0.9 + p * 5) % 24) / 24;
        const cx = (direction === "left" ? 210 : 30) + dir * t * 185;
        const cy = 78 - t * 34 + Math.sin(p * 2.1 + t * 5) * 8;
        const r = 12 + t * 24;
        const op = (1 - t) * 0.78;
        return (
          <circle
            key={p}
            cx={cx.toFixed(1)}
            cy={cy.toFixed(1)}
            r={r.toFixed(1)}
            fill={color}
            stroke={OS.ink}
            strokeWidth="2.5"
            opacity={op.toFixed(2)}
          />
        );
      })}
    </svg>
  );
};

export const SpeedLines: React.FC<{
  frame: number;
  active: boolean;
  direction?: "left" | "right";
  opacity?: number;
}> = ({ frame, active, direction = "left", opacity = 0.48 }) => {
  if (!active) return null;
  const dir = direction === "left" ? -1 : 1;
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 27, opacity }}
    >
      {[180, 260, 355, 445, 540, 625, 735, 845, 935].map((y, i) => {
        const len = 180 + (i % 3) * 140;
        const speed = 42 + (i % 4) * 14;
        const raw = (frame * speed * dir + i * 310) % 2300;
        const x = ((raw + 2300) % 2300) - 250;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x + len}
            y2={y}
            stroke="#FFFDF7"
            strokeWidth={i % 2 === 0 ? "5" : "3"}
            strokeLinecap="round"
            opacity="0.85"
          />
        );
      })}
    </svg>
  );
};

// ============================================================================
// 6. TACTICAL BATTLE MAP PRIMITIVES (Unit Blocks, Flanking Arrows & Firing Cones!)
// Built for future Roman, Napoleonic, WWII & Emu War tactical battle breakdowns!
// ============================================================================

export interface TacticalUnit {
  id: string;
  label: string;
  color: string;
  x: number;
  y: number;
  angleDeg?: number;
  width?: number;
  height?: number;
  icon?: "infantry" | "gun" | "cavalry" | "bird";
}

export const TacticalUnitBlock: React.FC<{ unit: TacticalUnit }> = ({ unit }) => {
  const w = unit.width ?? 116;
  const h = unit.height ?? 58;
  return (
    <g transform={`translate(${unit.x.toFixed(1)}, ${unit.y.toFixed(1)}) rotate(${(unit.angleDeg ?? 0).toFixed(1)})`}>
      {/* Drop shadow */}
      <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w} height={h} rx="8" fill="rgba(0,0,0,0.28)" />
      {/* NATO / OverSimplified Tactical Block */}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx="8"
        fill={unit.color}
        stroke={OS.ink}
        strokeWidth="4"
      />
      {/* Classic Infantry X or Artillery Dot */}
      {unit.icon === "infantry" && (
        <g stroke="rgba(255,255,255,0.42)" strokeWidth="3">
          <line x1={-w / 2 + 8} y1={-h / 2 + 8} x2={w / 2 - 8} y2={h / 2 - 8} />
          <line x1={w / 2 - 8} y1={-h / 2 + 8} x2={-w / 2 + 8} y2={h / 2 - 8} />
        </g>
      )}
      {unit.icon === "gun" && (
        <circle cx="0" cy="0" r="11" fill="rgba(255,255,255,0.45)" stroke={OS.ink} strokeWidth="2.5" />
      )}
      <text
        x="0"
        y="6"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="16"
        fontWeight="900"
        fill="#FFFDF7"
        stroke={OS.ink}
        strokeWidth="0.6"
      >
        {unit.label}
      </text>
    </g>
  );
};

export const CurvedBattleArrow: React.FC<{
  x1: number;
  y1: number;
  cx: number;
  cy: number;
  x2: number;
  y2: number;
  color: string;
  progress: number;
}> = ({ x1, y1, cx, cy, x2, y2, color, progress }) => {
  if (progress <= 0.02) return null;
  const p = Math.min(1, Math.max(0, progress));
  // Quadratic bezier tip point & tangent angle
  const tipX = (1 - p) * (1 - p) * x1 + 2 * (1 - p) * p * cx + p * p * x2;
  const tipY = (1 - p) * (1 - p) * y1 + 2 * (1 - p) * p * cy + p * p * y2;
  const dx = 2 * (1 - p) * (cx - x1) + 2 * p * (x2 - cx);
  const dy = 2 * (1 - p) * (cy - y1) + 2 * p * (y2 - cy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const totalLen = 900;
  const dashOffset = interpolate(p, [0, 1], [totalLen, 0]);

  return (
    <g>
      <path
        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
        fill="none"
        stroke={OS.ink}
        strokeWidth="15"
        strokeLinecap="round"
        strokeDasharray={totalLen}
        strokeDashoffset={dashOffset}
      />
      <path
        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
        fill="none"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={totalLen}
        strokeDashoffset={dashOffset}
      />
      <polygon
        points="16,0 -12,-13 -6,0 -12,13"
        fill={color}
        stroke={OS.ink}
        strokeWidth="3.5"
        strokeLinejoin="round"
        transform={`translate(${tipX.toFixed(1)}, ${tipY.toFixed(1)}) rotate(${angle.toFixed(1)})`}
      />
    </g>
  );
};
