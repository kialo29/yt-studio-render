import React from "react";
import { interpolate } from "remotion";

export const OS = {
  ink: "#141414",
  cream: "#FFFDF7",
  parchment: "#F4ECE0",
  khaki: "#8A7B4F",
  khakiDark: "#5F5434",
  farmerBlue: "#2563EB",
  farmerStraw: "#EAB308",
  suitNavy: "#1E293B",
  crimson: "#DC2626",
  gold: "#F59E0B",
  forest: "#15803D",
  emuBody: "#6B5E52",
  emuDark: "#443B33",
  emuNeck: "#8A7E72",
  sky: "#38BDF8",
};

export const FONT_COMIC = "'Inter', 'Helvetica Neue', system-ui, sans-serif";
export const FONT_SERIF = "Georgia, 'Palatino Linotype', serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, monospace";

export type OsCharacterPose =
  | "idle"
  | "walk"
  | "sprint"
  | "point"
  | "deskSlam"
  | "panicRun"
  | "facepalm"
  | "salute"
  | "hammer"
  | "wrench";

/**
 * Iconic OverSimplified-style cartoon human character!
 * Round head, bold 3.5px black outlines, periodic eye blinks, expressive eyebrows,
 * two articulated arms, and 10 choreographed acting poses (deskSlam, facepalm, salute, panicRun, hammer, wrench, etc.).
 */
export const OsCharacter: React.FC<{
  role: "meredith" | "soldier" | "farmer" | "pearce" | "mp" | "cameraman";
  mood?: "happy" | "smug" | "angry" | "shocked" | "panicking" | "deadpan" | "laughing";
  facing?: "right" | "left";
  frame: number;
  walking?: boolean;
  talking?: boolean;
  armWave?: boolean;
  pose?: OsCharacterPose;
  slamProgress?: number; // 0..1 for deskSlam impact beat
  hatPop?: number; // 0..1 pops hat off head in shock!
  scale?: number;
  label?: string;
}> = ({
  role,
  mood = "happy",
  facing = "right",
  frame,
  walking = false,
  talking = false,
  armWave = false,
  pose,
  slamProgress = 0,
  hatPop = 0,
  scale = 1,
  label,
}) => {
  const effectivePose: OsCharacterPose =
    pose ?? (walking ? "walk" : armWave ? "point" : "idle");

  const isRunning = effectivePose === "sprint" || effectivePose === "panicRun";
  const isWalking = effectivePose === "walk" || isRunning;
  const strideFreq = isRunning ? 0.72 : 0.45;
  const walkBob = isWalking
    ? Math.abs(Math.sin(frame * strideFreq)) * (isRunning ? -14 : -9)
    : effectivePose === "deskSlam"
    ? Math.sin(slamProgress * Math.PI) * (slamProgress < 0.45 ? -16 : 10)
    : Math.sin(frame * 0.12) * -2;
  const legSwing = isWalking ? Math.sin(frame * strideFreq) * (isRunning ? 28 : 16) : 0;
  const bodyLean =
    effectivePose === "sprint" || effectivePose === "panicRun"
      ? 9
      : effectivePose === "point"
      ? 5
      : effectivePose === "deskSlam"
      ? slamProgress > 0.45
        ? 10
        : -6
      : 0;

  // Front & Back articulated arm angles per acting pose!
  let frontArmAngle = 0;
  let backArmAngle = 10;
  if (effectivePose === "walk" || effectivePose === "sprint") {
    frontArmAngle = Math.sin(frame * strideFreq) * (isRunning ? 34 : 18);
    backArmAngle = -frontArmAngle;
  } else if (effectivePose === "point") {
    frontArmAngle = -88 + Math.sin(frame * 0.35) * 9;
    backArmAngle = 14;
  } else if (effectivePose === "panicRun") {
    frontArmAngle = -142 + Math.sin(frame * 0.85) * 26;
    backArmAngle = -132 + Math.cos(frame * 0.85) * 26;
  } else if (effectivePose === "deskSlam") {
    const raise = slamProgress < 0.45 ? -135 : -55 + Math.sin(slamProgress * Math.PI) * 18;
    frontArmAngle = raise;
    backArmAngle = raise + 10;
  } else if (effectivePose === "facepalm") {
    frontArmAngle = -148;
    backArmAngle = 12;
  } else if (effectivePose === "salute") {
    frontArmAngle = -138;
    backArmAngle = 8;
  } else if (effectivePose === "hammer" || effectivePose === "wrench") {
    const swing = Math.sin(frame * 0.65);
    frontArmAngle = -95 + swing * 52;
    backArmAngle = 15;
  } else if (armWave) {
    frontArmAngle = Math.sin(frame * 0.45) * 26 - 38;
    backArmAngle = 12;
  }

  const talkOpen = talking ? Math.abs(Math.sin(frame * 0.72)) * 8 : 0;
  const flip = facing === "left" ? -1 : 1;
  // Natural periodic eye blink (2 frames every 86 frames, disabled during shock/panic)
  const isBlinking =
    mood !== "shocked" &&
    mood !== "panicking" &&
    effectivePose !== "facepalm" &&
    ((frame + role.length * 13) % 86) < 3;

  const hatLiftY = hatPop > 0.01 ? -Math.sin(Math.min(1, hatPop) * Math.PI) * 46 : 0;
  const hatTilt = hatPop > 0.01 ? Math.sin(Math.min(1, hatPop) * Math.PI) * -22 : 0;

  const torsoColor =
    role === "meredith" || role === "soldier"
      ? OS.khaki
      : role === "farmer"
      ? OS.farmerBlue
      : role === "pearce" || role === "mp"
      ? OS.suitNavy
      : "#374151";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale.toFixed(3)})`,
        transformOrigin: "bottom center",
      }}
    >
      <svg
        width="160"
        height="215"
        viewBox="0 0 160 215"
        style={{
          overflow: "visible",
          transform: `translateY(${walkBob.toFixed(1)}px) scaleX(${flip})`,
        }}
      >
        {/* Ground shadow */}
        <ellipse cx="80" cy="204" rx="38" ry="8" fill="rgba(0,0,0,0.22)" />

        {/* Back Articulated Arm (behind torso!) */}
        <g transform={`translate(54, 108) rotate(${backArmAngle.toFixed(1)})`}>
          <rect x="-7" y="0" width="14" height="38" rx="7" fill={torsoColor} stroke={OS.ink} strokeWidth="3.5" />
          <circle cx="0" cy="40" r="7.5" fill="#FBD3A8" stroke={OS.ink} strokeWidth="3" />
        </g>

        {/* Animated Legs */}
        <g transform={`translate(66, 152) rotate(${legSwing.toFixed(1)})`}>
          <rect x="-8" y="0" width="16" height="44" rx="7" fill={OS.khakiDark} stroke={OS.ink} strokeWidth="3.5" />
          <ellipse cx="4" cy="46" rx="13" ry="7" fill={OS.ink} />
        </g>
        <g transform={`translate(94, 152) rotate(${(-legSwing).toFixed(1)})`}>
          <rect x="-8" y="0" width="16" height="44" rx="7" fill={OS.khakiDark} stroke={OS.ink} strokeWidth="3.5" />
          <ellipse cx="4" cy="46" rx="13" ry="7" fill={OS.ink} />
        </g>

        {/* Upper Body Group (supports dynamic forward/back lean!) */}
        <g transform={`translate(80, 154) rotate(${bodyLean.toFixed(1)}) translate(-80, -154)`}>
          {/* Torso / Uniform */}
          <rect
            x="44"
            y="90"
            width="72"
            height="72"
            rx="20"
            fill={torsoColor}
            stroke={OS.ink}
            strokeWidth="4"
          />

          {/* Role-specific uniform details */}
          {role === "meredith" && (
            <g>
              <line x1="52" y1="94" x2="108" y2="156" stroke="#5C3A21" strokeWidth="9" strokeLinecap="round" />
              <rect x="54" y="114" width="16" height="8" rx="2" fill={OS.gold} stroke={OS.ink} strokeWidth="2" />
              <circle cx="94" cy="116" r="4.5" fill={OS.gold} stroke={OS.ink} strokeWidth="1.5" />
              <circle cx="94" cy="130" r="4.5" fill={OS.gold} stroke={OS.ink} strokeWidth="1.5" />
            </g>
          )}
          {role === "farmer" && (
            <g>
              <rect x="54" y="92" width="11" height="40" fill="#1D4ED8" stroke={OS.ink} strokeWidth="2.5" />
              <rect x="95" y="92" width="11" height="40" fill="#1D4ED8" stroke={OS.ink} strokeWidth="2.5" />
              <rect x="50" y="128" width="60" height="32" rx="6" fill="#1E40AF" stroke={OS.ink} strokeWidth="2.5" />
            </g>
          )}
          {(role === "pearce" || role === "mp") && (
            <g>
              <polygon points="68,90 80,108 92,90" fill="#FFFFFF" stroke={OS.ink} strokeWidth="2.5" />
              <polygon points="76,100 84,100 86,136 80,144 74,136" fill={OS.crimson} stroke={OS.ink} strokeWidth="2" />
            </g>
          )}
          {role === "cameraman" && (
            <g>
              <rect x="104" y="96" width="44" height="30" rx="5" fill="#1F2937" stroke={OS.ink} strokeWidth="3" />
              <circle cx="116" cy="84" r="12" fill="#374151" stroke={OS.ink} strokeWidth="3" />
              <circle cx="138" cy="84" r="12" fill="#374151" stroke={OS.ink} strokeWidth="3" />
              {/* Spinning reel spokes */}
              <line
                x1="116"
                y1="75"
                x2="116"
                y2="93"
                stroke="#E5E7EB"
                strokeWidth="2.5"
                transform={`rotate(${(frame * 14) % 360} 116 84)`}
              />
              <line
                x1="138"
                y1="75"
                x2="138"
                y2="93"
                stroke="#E5E7EB"
                strokeWidth="2.5"
                transform={`rotate(${(frame * 14) % 360} 138 84)`}
              />
              <polygon points="148,104 162,98 162,124 148,118" fill="#111827" stroke={OS.ink} strokeWidth="2.5" />
            </g>
          )}

          {/* Big Expressive OverSimplified Round Head */}
          <circle cx="80" cy="58" r="35" fill="#FBD3A8" stroke={OS.ink} strokeWidth="4" />

          {/* Iconic Headwear (supports animated hatPop shock physics!) */}
          <g transform={`translate(80, 30) translate(0, ${hatLiftY.toFixed(1)}) rotate(${hatTilt.toFixed(1)}) translate(-80, -30)`}>
            {(role === "meredith" || role === "soldier") && (
              <g>
                <ellipse cx="80" cy="30" rx="50" ry="11" fill={OS.khaki} stroke={OS.ink} strokeWidth="3.5" />
                <path d="M 48 30 C 48 6, 112 6, 112 30 Z" fill={OS.khaki} stroke={OS.ink} strokeWidth="3.5" />
                <rect x="49" y="23" width="62" height="7" fill="#5C3A21" stroke={OS.ink} strokeWidth="2" />
                <circle cx="56" cy="24" r="7" fill={OS.gold} stroke={OS.ink} strokeWidth="2" />
              </g>
            )}
            {role === "farmer" && (
              <g>
                <ellipse cx="80" cy="31" rx="54" ry="12" fill={OS.farmerStraw} stroke={OS.ink} strokeWidth="3.5" />
                <path d="M 52 30 C 52 10, 108 10, 108 30 Z" fill={OS.farmerStraw} stroke={OS.ink} strokeWidth="3.5" />
                <rect x="52" y="23" width="56" height="6" fill={OS.crimson} stroke={OS.ink} strokeWidth="2" />
              </g>
            )}
            {role === "pearce" && (
              <g>
                <ellipse cx="80" cy="28" rx="46" ry="9" fill="#111827" stroke={OS.ink} strokeWidth="3.5" />
                <rect x="52" y="-12" width="56" height="40" rx="4" fill="#1F2937" stroke={OS.ink} strokeWidth="3.5" />
                <rect x="52" y="18" width="56" height="9" fill={OS.gold} stroke={OS.ink} strokeWidth="2" />
              </g>
            )}
            {role === "mp" && (
              <path d="M 45 48 C 42 22, 118 22, 115 48 C 102 36, 58 36, 45 48 Z" fill="#CBD5E1" stroke={OS.ink} strokeWidth="3" />
            )}
            {role === "cameraman" && (
              <g>
                <path d="M 44 36 C 46 14, 114 14, 118 36 Z" fill="#4B5563" stroke={OS.ink} strokeWidth="3.5" />
                <path d="M 96 34 L 126 38 L 96 42 Z" fill="#1F2937" stroke={OS.ink} strokeWidth="2.5" />
              </g>
            )}
          </g>

          {/* Pearce's Monocle stays on face */}
          {role === "pearce" && (
            <circle cx="94" cy="54" r="9" fill="rgba(56,189,248,0.22)" stroke={OS.gold} strokeWidth="2.5" />
          )}

          {/* Mustache for Meredith & Pearce */}
          {(role === "meredith" || role === "pearce") && (
            <path
              d="M 65 70 Q 74 64 82 69 Q 90 64 99 70 Q 90 76 82 72 Q 74 76 65 70 Z"
              fill={role === "pearce" ? "#CBD5E1" : "#4A2E1B"}
              stroke={OS.ink}
              strokeWidth="2"
            />
          )}

          {/* Expressive OverSimplified Eyes (with natural periodic blink!) */}
          {isBlinking ? (
            <g stroke={OS.ink} strokeWidth="3.5" strokeLinecap="round">
              <line x1="66" y1="54" x2="76" y2="54" />
              <line x1="89" y1="54" x2="99" y2="54" />
            </g>
          ) : (
            <>
              <circle cx="71" cy="54" r="4" fill={OS.ink} />
              <circle cx="94" cy="54" r="4" fill={OS.ink} />
            </>
          )}

          {mood === "angry" && (
            <g stroke={OS.ink} strokeWidth="4" strokeLinecap="round">
              <line x1="62" y1="43" x2="77" y2="48" />
              <line x1="103" y1="43" x2="88" y2="48" />
            </g>
          )}
          {mood === "smug" && (
            <g stroke={OS.ink} strokeWidth="3.2" strokeLinecap="round">
              <line x1="63" y1="45" x2="77" y2="47" />
              <path d="M 87 44 Q 95 40 103 45" fill="none" />
            </g>
          )}
          {(mood === "shocked" || mood === "panicking") && (
            <g>
              <path d="M 62 43 Q 71 36 78 43" fill="none" stroke={OS.ink} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 86 43 Q 94 36 103 43" fill="none" stroke={OS.ink} strokeWidth="3.2" strokeLinecap="round" />
              <path
                d="M 118 36 C 118 36, 127 50, 118 55 C 109 50, 118 36, 118 36 Z"
                fill="#38BDF8"
                stroke={OS.ink}
                strokeWidth="2.5"
              />
            </g>
          )}

          {/* Expressive Mouth */}
          {mood === "happy" && (
            <path d={`M 71 74 Q 82 ${84 + talkOpen} 94 74`} fill="none" stroke={OS.ink} strokeWidth="3.5" strokeLinecap="round" />
          )}
          {mood === "smug" && (
            <path d="M 73 75 Q 86 82 98 70" fill="none" stroke={OS.ink} strokeWidth="3.5" strokeLinecap="round" />
          )}
          {mood === "deadpan" && (
            <line x1="72" y1="76" x2="94" y2="76" stroke={OS.ink} strokeWidth="3.5" strokeLinecap="round" />
          )}
          {mood === "angry" && (
            <ellipse cx="83" cy="78" rx="9" ry={5 + talkOpen * 0.6} fill={OS.ink} />
          )}
          {(mood === "shocked" || mood === "panicking") && (
            <ellipse cx="83" cy="78" rx="8" ry={10 + talkOpen * 0.5} fill={OS.ink} />
          )}
          {mood === "laughing" && (
            <path d={`M 68 71 Q 83 ${92 + talkOpen * 0.6} 98 71 Z`} fill="#991B1B" stroke={OS.ink} strokeWidth="3" />
          )}

          {/* Front Articulated Arm + Optional Action Prop (Hammer / Wrench / Facepalm Hand!) */}
          <g transform={`translate(106, 108) rotate(${frontArmAngle.toFixed(1)})`}>
            <rect x="-6" y="0" width="15" height="40" rx="7" fill={torsoColor} stroke={OS.ink} strokeWidth="3.5" />
            <circle cx="2" cy="42" r="8.5" fill="#FBD3A8" stroke={OS.ink} strokeWidth="3" />

            {/* Held Hammer Prop */}
            {effectivePose === "hammer" && (
              <g transform="translate(2, 42) rotate(90)">
                <rect x="-4" y="-34" width="8" height="36" rx="2" fill="#92400E" stroke={OS.ink} strokeWidth="2.5" />
                <rect x="-15" y="-44" width="30" height="14" rx="3" fill="#475569" stroke={OS.ink} strokeWidth="3" />
              </g>
            )}

            {/* Held Wrench Prop */}
            {effectivePose === "wrench" && (
              <g transform="translate(2, 42) rotate(85)">
                <rect x="-4" y="-36" width="8" height="36" rx="2" fill="#94A3B8" stroke={OS.ink} strokeWidth="2.5" />
                <path
                  d="M -11 -44 L -11 -32 L 11 -32 L 11 -44 L 5 -44 L 5 -38 L -5 -38 L -5 -44 Z"
                  fill="#94A3B8"
                  stroke={OS.ink}
                  strokeWidth="2.5"
                />
              </g>
            )}
          </g>
        </g>
      </svg>

      {label && (
        <div
          style={{
            marginTop: 4,
            padding: "4px 14px",
            borderRadius: 8,
            backgroundColor: OS.cream,
            border: `2.5px solid ${OS.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 900,
            color: OS.ink,
            whiteSpace: "nowrap",
            boxShadow: "3px 3px 0 rgba(0,0,0,0.22)",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

/**
 * Hilarious, animated cartoon Emu!
 * Long sprinting legs, bobbing neck, snapping beak, optional smug sunglasses, war medal,
 * plus active physical comedy poses: sprint, duck (dodging bullets!), bonked (dizzy stars!), and proud strut!
 */
export const OsEmu: React.FC<{
  frame: number;
  running?: boolean;
  facing?: "right" | "left";
  scale?: number;
  sunglasses?: boolean;
  pecking?: boolean;
  medal?: boolean;
  pose?: "idle" | "sprint" | "duck" | "bonked" | "strut";
  phaseOffset?: number;
}> = ({
  frame,
  running = true,
  facing = "right",
  scale = 1,
  sunglasses = false,
  pecking = false,
  medal = false,
  pose,
  phaseOffset = 0,
}) => {
  const effectivePose = pose ?? (running ? "sprint" : "idle");
  const isMoving = effectivePose === "sprint" || effectivePose === "strut";
  const speedMul = effectivePose === "strut" ? 0.34 : 0.62;
  const t = frame * speedMul + phaseOffset;
  const legA = isMoving ? Math.sin(t) * (effectivePose === "strut" ? 26 : 38) : effectivePose === "bonked" ? -38 : 0;
  const legB = isMoving ? Math.sin(t + Math.PI) * (effectivePose === "strut" ? 26 : 38) : effectivePose === "bonked" ? 24 : 0;
  const bounce = isMoving
    ? Math.abs(Math.sin(t)) * (effectivePose === "strut" ? -14 : -11)
    : effectivePose === "duck"
    ? 26
    : effectivePose === "bonked"
    ? 18
    : Math.sin(frame * 0.14 + phaseOffset) * -2;
  const bodyRot = effectivePose === "bonked" ? -34 : effectivePose === "duck" ? 12 : effectivePose === "strut" ? -6 : 0;
  const neckTilt =
    effectivePose === "duck"
      ? 56
      : effectivePose === "bonked"
      ? -22 + Math.sin(frame * 0.5) * 12
      : pecking
      ? 42 + Math.sin(frame * 0.7 + phaseOffset) * 14
      : isMoving
      ? Math.sin(t) * 10
      : Math.sin(frame * 0.12 + phaseOffset) * 4;
  const flip = facing === "left" ? -1 : 1;

  return (
    <svg
      width="150"
      height="185"
      viewBox="0 0 150 185"
      style={{
        overflow: "visible",
        transform: `scale(${scale.toFixed(3)}) translateY(${bounce.toFixed(1)}px) rotate(${bodyRot}deg) scaleX(${flip})`,
        transformOrigin: "bottom center",
      }}
    >
      {/* Shadow */}
      <ellipse cx="70" cy="178" rx="34" ry="7" fill="rgba(0,0,0,0.2)" />

      {/* Sprinting Long Legs */}
      <g transform={`translate(62, 118) rotate(${legA.toFixed(1)})`}>
        <path d="M 0 0 L -8 30 L 4 56" fill="none" stroke="#3F3F46" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -2 56 L 16 58 M 4 56 L 12 62" stroke="#3F3F46" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <g transform={`translate(80, 118) rotate(${legB.toFixed(1)})`}>
        <path d="M 0 0 L -6 30 L 6 56" fill="none" stroke="#27272A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 0 56 L 18 58 M 6 56 L 14 62" stroke="#27272A" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Fluffy Oval Emu Body + Tail Feathers */}
      <ellipse cx="66" cy="100" rx="44" ry="29" fill={OS.emuBody} stroke={OS.ink} strokeWidth="4" />
      <path d="M 24 94 Q 10 104 20 116 Q 28 112 32 104 Z" fill={OS.emuDark} stroke={OS.ink} strokeWidth="3" />
      {/* Wing tuft (flaps when bonked or sprinting!) */}
      <path
        d="M 48 94 Q 68 86 84 98 Q 66 112 48 106 Z"
        fill={OS.emuDark}
        stroke={OS.ink}
        strokeWidth="3"
        transform={
          effectivePose === "bonked"
            ? `rotate(${(Math.sin(frame * 0.9) * 28 - 25).toFixed(1)} 58 98)`
            : undefined
        }
      />

      {/* Optional War Medal around neck */}
      {medal && (
        <g transform="translate(96, 86)">
          <line x1="-6" y1="-10" x2="0" y2="8" stroke={OS.crimson} strokeWidth="6" />
          <line x1="6" y1="-10" x2="0" y2="8" stroke={OS.crimson} strokeWidth="6" />
          <circle cx="0" cy="14" r="11" fill={OS.gold} stroke={OS.ink} strokeWidth="2.5" />
          <text x="0" y="18" textAnchor="middle" fontSize="11" fontWeight="900" fill={OS.ink}>
            ★
          </text>
        </g>
      )}

      {/* Long Bouncy Neck + Beady-Eyed Head */}
      <g transform={`translate(95, 86) rotate(${neckTilt.toFixed(1)})`}>
        <path d="M -8 6 Q 2 -28 8 -58" fill="none" stroke={OS.emuNeck} strokeWidth="16" strokeLinecap="round" />
        <path d="M -8 6 Q 2 -28 8 -58" fill="none" stroke={OS.ink} strokeWidth="20" strokeLinecap="round" opacity="0.22" />
        {/* Head */}
        <circle cx="12" cy="-64" r="16" fill={OS.emuBody} stroke={OS.ink} strokeWidth="3.5" />
        {/* Head crest feathers */}
        <path d="M 2 -78 L -4 -89 M 8 -80 L 6 -92 M 14 -79 L 17 -89" stroke={OS.ink} strokeWidth="3" strokeLinecap="round" />
        {/* Sharp Yellow-Orange Beak */}
        <polygon points="24,-68 48,-62 24,-55" fill={OS.gold} stroke={OS.ink} strokeWidth="3" strokeLinejoin="round" />
        {/* Eye OR Cool Sunglasses OR Dizzy X-Eye */}
        {effectivePose === "bonked" ? (
          <g stroke={OS.ink} strokeWidth="2.8" strokeLinecap="round">
            <line x1="13" y1="-71" x2="21" y2="-63" />
            <line x1="21" y1="-71" x2="13" y2="-63" />
          </g>
        ) : sunglasses ? (
          <g>
            <rect x="8" y="-72" width="18" height="10" rx="2" fill="#111827" stroke={OS.ink} strokeWidth="2" />
            <line x1="-2" y1="-67" x2="8" y2="-67" stroke={OS.ink} strokeWidth="2.5" />
            <line x1="12" y1="-69" x2="18" y2="-65" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
          </g>
        ) : (
          <g>
            <circle cx="17" cy="-67" r="5" fill="#FFFFFF" stroke={OS.ink} strokeWidth="2.2" />
            <circle cx="18.5" cy="-67" r="2.3" fill={OS.ink} />
          </g>
        )}

        {/* Spinning Yellow Comic Dizzy Stars when bonked into the steel fence! */}
        {effectivePose === "bonked" && (
          <g transform={`translate(14, -95)`}>
            {[0, 1, 2].map((s) => {
              const ang = frame * 0.25 + (s * Math.PI * 2) / 3;
              const sx = Math.cos(ang) * 26;
              const sy = Math.sin(ang) * 9;
              return (
                <polygon
                  key={s}
                  points="0,-9 3,-3 9,-3 4,1 6,8 0,4 -6,8 -4,1 -9,-3 -3,-3"
                  fill="#FACC15"
                  stroke={OS.ink}
                  strokeWidth="2"
                  transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`}
                />
              );
            })}
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * Vintage 1932 Lewis Machine Gun on Tripod with animated muzzle flashes & "JAMMED!" comic burst!
 */
export const OsLewisGun: React.FC<{
  frame: number;
  firing?: boolean;
  jammed?: boolean;
  facing?: "right" | "left";
  scale?: number;
}> = ({ frame, firing = false, jammed = false, facing = "right", scale = 1 }) => {
  const recoil = firing ? Math.sin(frame * 2.4) * -5 : 0;
  const flashOn = firing && frame % 3 !== 0;
  const flip = facing === "left" ? -1 : 1;

  return (
    <svg
      width="170"
      height="110"
      viewBox="0 0 170 110"
      style={{
        overflow: "visible",
        transform: `scale(${scale.toFixed(3)}) scaleX(${flip})`,
      }}
    >
      {/* Tripod Legs */}
      <line x1="78" y1="62" x2="48" y2="106" stroke={OS.ink} strokeWidth="6" strokeLinecap="round" />
      <line x1="78" y1="62" x2="108" y2="106" stroke={OS.ink} strokeWidth="6" strokeLinecap="round" />
      <line x1="78" y1="62" x2="78" y2="106" stroke="#4B5563" strokeWidth="5" strokeLinecap="round" />

      {/* Gun Body + Signature Fat Cooling Barrel + Top Pan Magazine */}
      <g transform={`translate(${recoil.toFixed(1)}, 0)`}>
        {/* Stock */}
        <polygon points="10,48 48,44 48,60 14,68" fill="#78350F" stroke={OS.ink} strokeWidth="3.5" />
        {/* Receiver */}
        <rect x="46" y="42" width="46" height="20" rx="3" fill="#374151" stroke={OS.ink} strokeWidth="3.5" />
        {/* Signature Circular Top Pan Magazine */}
        <rect x="54" y="30" width="32" height="12" rx="4" fill="#1F2937" stroke={OS.ink} strokeWidth="3" />
        {/* Fat Lewis Cooling Barrel */}
        <rect x="92" y="43" width="54" height="16" rx="4" fill="#4B5563" stroke={OS.ink} strokeWidth="3.5" />
        <rect x="146" y="47" width="12" height="8" fill="#1F2937" stroke={OS.ink} strokeWidth="2.5" />

        {/* Muzzle Flash! */}
        {flashOn && (
          <polygon
            points="158,51 178,34 174,47 198,51 174,55 178,68"
            fill="#FACC15"
            stroke="#EA580C"
            strokeWidth="3"
          />
        )}

        {/* Comic Smoke Puff & Wrench when Jammed! */}
        {jammed && (
          <g transform="translate(88, 12)">
            <circle cx="0" cy="0" r="14" fill="#E5E7EB" stroke={OS.ink} strokeWidth="2.5" opacity="0.9" />
            <circle cx="14" cy="-8" r="11" fill="#D1D5DB" stroke={OS.ink} strokeWidth="2.5" opacity="0.9" />
            <circle cx="-12" cy="-6" r="10" fill="#F3F4F6" stroke={OS.ink} strokeWidth="2.5" opacity="0.9" />
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * Bumpy 1932 Outback Military Flatbed Truck with spinning wheels & wild bounce!
 */
export const OsTruck: React.FC<{
  frame: number;
  bouncing?: boolean;
  crashed?: boolean;
  scale?: number;
}> = ({ frame, bouncing = true, crashed = false, scale = 1 }) => {
  const bumpY = crashed ? 8 : bouncing ? Math.sin(frame * 1.1) * -14 + Math.cos(frame * 1.7) * -6 : 0;
  const tilt = crashed ? -14 : bouncing ? Math.sin(frame * 0.9) * 5.5 : 0;
  const wheelRot = crashed ? 0 : (frame * 24) % 360;

  return (
    <svg
      width="360"
      height="190"
      viewBox="0 0 360 190"
      style={{
        overflow: "visible",
        transform: `scale(${scale.toFixed(3)}) translateY(${bumpY.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`,
        transformOrigin: "center bottom",
      }}
    >
      {/* Truck Flatbed */}
      <rect x="20" y="96" width="185" height="44" rx="6" fill="#5F5434" stroke={OS.ink} strokeWidth="4.5" />
      <line x1="20" y1="112" x2="205" y2="112" stroke={OS.ink} strokeWidth="3" />

      {/* Truck Cab */}
      <path
        d="M 205 56 L 278 56 L 296 98 L 336 106 L 336 140 L 205 140 Z"
        fill="#4D5D3B"
        stroke={OS.ink}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Cab Window */}
      <polygon points="218,68 270,68 282,96 218,96" fill="#BAE6FD" stroke={OS.ink} strokeWidth="3.5" />
      {/* Headlight */}
      <circle cx="336" cy="116" r="9" fill="#FEF08A" stroke={OS.ink} strokeWidth="3" />
      {/* Bumper */}
      <rect x="330" y="130" width="22" height="12" rx="3" fill="#374151" stroke={OS.ink} strokeWidth="3" />

      {/* Spinning Wheels */}
      {[84, 276].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, 148) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="30" fill="#1F2937" stroke={OS.ink} strokeWidth="4.5" />
          <circle cx="0" cy="0" r="14" fill="#D4D4D8" stroke={OS.ink} strokeWidth="3" />
          <line x1="-14" y1="0" x2="14" y2="0" stroke={OS.ink} strokeWidth="3" />
          <line x1="0" y1="-14" x2="0" y2="14" stroke={OS.ink} strokeWidth="3" />
        </g>
      ))}

      {/* Crash Smoke & Stars! */}
      {crashed && (
        <g transform="translate(330, 82)">
          <circle cx="0" cy="0" r="22" fill="#E5E7EB" stroke={OS.ink} strokeWidth="3" />
          <circle cx="20" cy="-16" r="18" fill="#D1D5DB" stroke={OS.ink} strokeWidth="3" />
          <polygon points="10,-38 15,-24 29,-24 18,-15 22,-2 10,-10 -2,-2 2,-15 -9,-24 5,-24" fill={OS.gold} stroke={OS.ink} strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
};

/** Crisp OverSimplified Speech Bubble */
export const ComicBubble: React.FC<{
  text: string;
  tone?: "white" | "yellow" | "red";
  progress: number;
  maxWidth?: number;
}> = ({ text, tone = "white", progress, maxWidth = 340 }) => {
  if (progress <= 0.02) return null;
  const bg = tone === "red" ? OS.crimson : tone === "yellow" ? "#FEF08A" : "#FFFFFF";
  const fg = tone === "red" ? "#FFFFFF" : OS.ink;
  const sc = interpolate(progress, [0, 1], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: bg,
        color: fg,
        border: `3.5px solid ${OS.ink}`,
        borderRadius: 18,
        padding: "14px 22px",
        boxShadow: "5px 5px 0 rgba(0,0,0,0.24)",
        fontFamily: FONT_COMIC,
        fontSize: 22,
        fontWeight: 900,
        lineHeight: 1.25,
        textAlign: "center",
        maxWidth,
        opacity: Math.min(1, progress * 1.6),
        transform: `scale(${sc.toFixed(3)})`,
      }}
    >
      {text}
    </div>
  );
};

/** Top HUD Bar for CHRONICLE. OverSimplified Episodes (Year + Chapter + Wordmark) */
export const ChronicleHud: React.FC<{
  year: string;
  chapter: string;
}> = ({ year, chapter }) => (
  <div
    style={{
      position: "absolute",
      top: 28,
      left: 44,
      right: 44,
      zIndex: 40,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      pointerEvents: "none",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          padding: "8px 20px",
          borderRadius: 12,
          backgroundColor: "#1B2A4A",
          color: "#FFFDF7",
          border: `3px solid ${OS.ink}`,
          boxShadow: "4px 4px 0 rgba(0,0,0,0.26)",
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: "0.06em",
        }}
      >
        {year}
      </div>
      <div
        style={{
          padding: "8px 18px",
          borderRadius: 12,
          backgroundColor: "rgba(255,253,247,0.92)",
          color: OS.ink,
          border: `3px solid ${OS.ink}`,
          boxShadow: "4px 4px 0 rgba(0,0,0,0.18)",
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 900,
          letterSpacing: "0.06em",
        }}
      >
        {chapter}
      </div>
    </div>

    <div
      style={{
        padding: "7px 16px",
        borderRadius: 10,
        backgroundColor: "rgba(20,20,20,0.82)",
        color: "#F4ECE0",
        fontFamily: FONT_MONO,
        fontSize: 16,
        fontWeight: 900,
        letterSpacing: "0.14em",
      }}
    >
      CHRONICLE.
    </div>
  </div>
);

/** Dramatic Comic Impact Stamp ("JAMMED!", "EMUS 1 · ARMY 0", etc.) */
export const ActionStamp: React.FC<{
  text: string;
  color?: string;
  progress: number;
  rotate?: number;
  fontSize?: number;
}> = ({ text, color = OS.crimson, progress, rotate = -4, fontSize = 44 }) => {
  if (progress <= 0.02) return null;
  const sc = interpolate(progress, [0, 1], [1.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        display: "inline-block",
        padding: "14px 32px",
        borderRadius: 14,
        backgroundColor: color,
        color: "#FFFDF7",
        border: `4.5px solid ${OS.ink}`,
        boxShadow: "8px 8px 0 rgba(0,0,0,0.32)",
        fontFamily: FONT_COMIC,
        fontSize,
        fontWeight: 900,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        opacity: Math.min(1, progress * 1.8),
        transform: `scale(${sc.toFixed(3)}) rotate(${rotate}deg)`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

// ============================================================================
// REUSABLE OVERSIMPLIFIED FOREGROUND STAGING PROPS
// Characters stand/sit BEHIND these matching 4px-ink foreground layers so they
// are physically integrated into the scene (never tiny stick figures pasted on
// top of angled background furniture!).
// ============================================================================

/** Foreground 1930s Oak Minister's Desk with green blotter, papers, inkwell & brass nameplate */
export const OsOfficeDesk: React.FC<{ nameplate?: string }> = ({ nameplate = "SIR GEORGE PEARCE" }) => (
  <svg width="690" height="255" viewBox="0 0 690 255" style={{ overflow: "visible" }}>
    {/* Floor shadow */}
    <ellipse cx="345" cy="242" rx="330" ry="14" fill="rgba(0,0,0,0.22)" />
    {/* Desk Body */}
    <rect x="28" y="42" width="634" height="196" rx="8" fill="#8B5A2B" stroke={OS.ink} strokeWidth="5" />
    {/* Left & Right Wooden Drawer Panels */}
    <rect x="52" y="66" width="150" height="150" rx="5" fill="#74471F" stroke={OS.ink} strokeWidth="3.5" />
    <rect x="488" y="66" width="150" height="150" rx="5" fill="#74471F" stroke={OS.ink} strokeWidth="3.5" />
    {/* Center Recessed Front Panel */}
    <rect x="224" y="66" width="242" height="150" rx="5" fill="#7E4F24" stroke={OS.ink} strokeWidth="3.5" />
    {/* Thick Beveled Desktop Surface */}
    <rect x="10" y="20" width="670" height="32" rx="7" fill="#A66D36" stroke={OS.ink} strokeWidth="5" />
    {/* Classic Green Leather Desk Blotter */}
    <polygon points="195,20 495,20 515,34 175,34" fill="#166534" stroke={OS.ink} strokeWidth="3" />
    {/* Stack of War Papers on Left */}
    <rect x="58" y="8" width="94" height="16" rx="2" fill="#FFFDF7" stroke={OS.ink} strokeWidth="3" />
    <line x1="64" y1="14" x2="146" y2="14" stroke={OS.ink} strokeWidth="2" opacity="0.45" />
    {/* Vintage Inkwell & Quill on Right */}
    <rect x="546" y="4" width="24" height="20" rx="4" fill="#1E293B" stroke={OS.ink} strokeWidth="3" />
    <line x1="558" y1="6" x2="584" y2="-28" stroke={OS.ink} strokeWidth="4" strokeLinecap="round" />
    <path d="M 576 -18 Q 596 -34 584 -42 Q 570 -30 572 -14 Z" fill="#FFFDF7" stroke={OS.ink} strokeWidth="2.5" />
    {/* Brass Minister Nameplate centered on front panel */}
    <rect x="234" y="102" width="222" height="48" rx="8" fill="#FDE68A" stroke={OS.ink} strokeWidth="4" />
    <text
      x="345"
      y="133"
      textAnchor="middle"
      fontFamily={FONT_MONO}
      fontSize="18"
      fontWeight="900"
      fill={OS.ink}
    >
      {nameplate}
    </text>
  </svg>
);

/** Foreground Australian Parliament Wooden Bench Rail + Green Leather Cushion Backing */
export const OsParliamentBench: React.FC<{ label?: string }> = ({ label = "OPPOSITION BENCH" }) => (
  <svg width="780" height="215" viewBox="0 0 780 215" style={{ overflow: "visible" }}>
    {/* Floor shadow */}
    <ellipse cx="390" cy="204" rx="375" ry="12" fill="rgba(0,0,0,0.25)" />
    {/* Main Dark Oak Front Panelling */}
    <rect x="18" y="34" width="744" height="166" rx="8" fill="#8B5A2B" stroke={OS.ink} strokeWidth="5" />
    {/* Carved Architectural Wainscoting Panels */}
    {[48, 224, 400, 576].map((x) => (
      <rect
        key={x}
        x={x}
        y="58"
        width="156"
        height="118"
        rx="5"
        fill="#74471F"
        stroke={OS.ink}
        strokeWidth="3.5"
      />
    ))}
    {/* Top Mahogany Desk Ledge */}
    <rect x="6" y="14" width="768" height="28" rx="7" fill="#A66D36" stroke={OS.ink} strokeWidth="5" />
    {/* Green Leather Desk Pad Accent */}
    <rect x="76" y="18" width="220" height="10" rx="3" fill="#15803D" stroke={OS.ink} strokeWidth="2.5" />
    <rect x="466" y="18" width="220" height="10" rx="3" fill="#15803D" stroke={OS.ink} strokeWidth="2.5" />
    {/* Brass Chamber Plaque */}
    <rect x="275" y="92" width="230" height="44" rx="8" fill={OS.cream} stroke={OS.ink} strokeWidth="3.5" />
    <text
      x="390"
      y="120"
      textAnchor="middle"
      fontFamily={FONT_MONO}
      fontSize="17"
      fontWeight="900"
      fill={OS.ink}
    >
      {label}
    </text>
  </svg>
);

/** Foreground Golden Wheat Band that tucks across characters' ankles so they stand INSIDE the wheat field! */
export const OsForegroundWheat: React.FC<{ frame: number }> = ({ frame }) => {
  const sway = Math.sin(frame * 0.08) * 5;
  return (
    <svg
      width="1920"
      height="135"
      viewBox="0 0 1920 135"
      style={{ position: "absolute", left: 0, bottom: 0, pointerEvents: "none" }}
    >
      {/* Rich golden wheat foreground wave */}
      <path
        d="M 0 135 L 0 72 Q 160 36 340 66 T 720 60 T 1120 72 T 1540 58 T 1920 70 L 1920 135 Z"
        fill="#FACC15"
        stroke={OS.ink}
        strokeWidth="4.5"
      />
      <path
        d="M 0 135 L 0 96 Q 220 74 460 94 T 960 88 T 1460 98 T 1920 88 L 1920 135 Z"
        fill="#EAB308"
        stroke={OS.ink}
        strokeWidth="3.5"
      />
      {/* Swaying Cartoon Wheat Heads */}
      {[70, 145, 240, 325, 420, 560, 690, 845, 980, 1140, 1310, 1490, 1660, 1810].map((x, idx) => {
        const tipX = x + (idx % 2 === 0 ? 1 : -1) * sway;
        const h = 42 + (idx % 3) * 14;
        return (
          <g key={x}>
            <path
              d={`M ${x} 132 Q ${(x + tipX) / 2} ${132 - h * 0.5} ${tipX} ${132 - h}`}
              fill="none"
              stroke="#B45309"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <ellipse
              cx={tipX}
              cy={132 - h}
              rx="6"
              ry="14"
              transform={`rotate(${(sway * 1.4).toFixed(1)} ${tipX} ${132 - h})`}
              fill="#FDE047"
              stroke={OS.ink}
              strokeWidth="2.5"
            />
          </g>
        );
      })}
    </svg>
  );
};

/** Foreground Outback Ambush Bushes so Major Meredith & Lewis Gun crouch physically BEHIND cover! */
export const OsAmbushBush: React.FC = () => (
  <svg
    width="680"
    height="175"
    viewBox="0 0 680 175"
    style={{ position: "absolute", left: -12, bottom: -6, pointerEvents: "none" }}
  >
    <path
      d="M 0 175 L 0 88 Q 48 44 108 66 Q 162 28 232 58 Q 294 34 366 64 Q 438 38 504 76 Q 572 56 632 104 Q 664 134 670 175 Z"
      fill="#4D7C0F"
      stroke={OS.ink}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M 0 175 L 0 120 Q 75 82 155 106 Q 235 72 325 104 Q 420 84 505 118 Q 575 112 620 175 Z"
      fill="#3F6212"
      stroke={OS.ink}
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Leaf accents */}
    <path d="M 96 92 Q 112 80 128 92" fill="none" stroke={OS.ink} strokeWidth="3" strokeLinecap="round" />
    <path d="M 244 82 Q 264 70 282 82" fill="none" stroke={OS.ink} strokeWidth="3" strokeLinecap="round" />
    <path d="M 412 96 Q 432 84 448 96" fill="none" stroke={OS.ink} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/** Proper Multi-Post 1934 Steel Wire Emu-Proof Barrier Fence! */
export const OsSteelFence: React.FC<{ progress: number }> = ({ progress }) => {
  if (progress <= 0.02) return null;
  const h = 340 * progress;
  return (
    <svg width="235" height="360" viewBox="0 0 235 360" style={{ overflow: "visible" }}>
      <g transform={`translate(0, ${(340 - h).toFixed(1)})`}>
        {/* Horizontal Galvanized Wire Mesh Lines */}
        {[26, 72, 118, 164, 210, 256, 300].map(
          (y) =>
            y <= h && (
              <line key={y} x1="18" y1={y} x2="216" y2={y} stroke="#334155" strokeWidth="4" />
            ),
        )}
        {/* Diagonal Steel Mesh Cross-Bracing */}
        {h > 120 && (
          <>
            <line x1="22" y1="26" x2="118" y2={Math.min(300, h - 20)} stroke="#64748B" strokeWidth="3" strokeDasharray="8 8" />
            <line x1="118" y1="26" x2="214" y2={Math.min(300, h - 20)} stroke="#64748B" strokeWidth="3" strokeDasharray="8 8" />
          </>
        )}
        {/* Three Heavy Steel Barrier Posts */}
        {[14, 108, 204].map((x) => (
          <rect
            key={x}
            x={x}
            y="0"
            width="18"
            height={Math.max(10, h)}
            rx="4"
            fill="#475569"
            stroke={OS.ink}
            strokeWidth="4"
          />
        ))}
        {/* Warning Sign hung on the fence! */}
        {progress > 0.65 && (
          <g transform="translate(46, 84)">
            <rect x="0" y="0" width="144" height="58" rx="8" fill="#FEF08A" stroke={OS.ink} strokeWidth="3.5" />
            <text x="72" y="25" textAnchor="middle" fontFamily={FONT_MONO} fontSize="14" fontWeight="900" fill={OS.ink}>
              NO EMUS
            </text>
            <text x="72" y="45" textAnchor="middle" fontFamily={FONT_MONO} fontSize="13" fontWeight="900" fill={OS.crimson}>
              TALL STEEL FENCE
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

