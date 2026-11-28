import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../schema";

const PAPER = "#FBF8F1";
const INK = "#18181B";
const MUTED = "#52525B";
const NAVY = "#1E3A8A";
const TEAL = "#0F766E";
const TEAL_SOFT = "#CCFBF1";
const CORAL = "#E11D48";
const CORAL_SOFT = "#FFE4E6";
const MUSTARD = "#D97706";
const GOLD = "#F59E0B";

const FONT_SANS =
  "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

export interface UniformSceneProps {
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
        config: { damping: 14, stiffness: 135 },
      })
    : 0;
  return { val, active, triggerFrame };
}

const NotebookStage: React.FC<{
  chapter: string;
  step: string;
  children: React.ReactNode;
}> = ({ chapter, step, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);
  const bob = Math.sin(frame / 20) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, overflow: "hidden" }}>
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
        {/* Subtle ruled notebook dot texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(rgba(24, 24, 27, 0.1) 1.5px, transparent 1.5px)`,
            backgroundSize: "34px 34px",
          }}
        />

        {/* Floating editorial accents */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <circle cx="96" cy={205 + bob} r="18" fill={TEAL} opacity="0.22" />
          <polygon
            points="1810,180 1850,205 1820,240"
            fill={CORAL}
            opacity="0.24"
            transform={`translate(0 ${-bob})`}
          />
          <circle cx="1825" cy={840 + bob * 0.6} r="20" fill={GOLD} opacity="0.25" />
        </svg>

        {/* Top Bar */}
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
                backgroundColor: NAVY,
                border: `3.5px solid ${INK}`,
                boxShadow: `4px 4px 0 ${INK}`,
                color: "#FFFFFF",
                fontSize: 19,
                fontWeight: 900,
                letterSpacing: "0.08em",
              }}
            >
              THE BIG DEBATE
            </div>
            <div
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: "#EFEAD9",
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
            }}
          >
            {step}
          </div>
        </div>

        {/* Safe Visual Stage */}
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

/* ---------- Hand-crafted SVG Icons ---------- */

const BlazerSVG: React.FC<{ size?: number }> = ({ size = 180 }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
    {/* Shoulders & jacket */}
    <path
      d="M 48 36 L 70 28 L 90 66 L 110 28 L 132 36 L 154 78 L 134 90 L 126 70 V 154 H 54 V 70 L 46 90 L 26 78 Z"
      fill={NAVY}
      stroke={INK}
      strokeWidth="6"
      strokeLinejoin="round"
    />
    {/* Crisp white shirt collar & striped tie */}
    <polygon points="72,28 90,68 108,28" fill="#FFFFFF" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
    <polygon points="84,42 96,42 99,78 90,94 81,78" fill={CORAL} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    {/* Gold blazer buttons & crest */}
    <circle cx="112" cy="86" r="10" fill={GOLD} stroke={INK} strokeWidth="3.5" />
    <circle cx="90" cy="112" r="5" fill={GOLD} stroke={INK} strokeWidth="2.5" />
    <circle cx="90" cy="132" r="5" fill={GOLD} stroke={INK} strokeWidth="2.5" />
  </svg>
);

const HoodieSVG: React.FC<{ size?: number }> = ({ size = 180 }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
    {/* Hood */}
    <path
      d="M 60 44 C 60 22 120 22 120 44"
      fill={GOLD}
      stroke={INK}
      strokeWidth="6"
    />
    {/* Hoodie torso & sleeves */}
    <path
      d="M 52 40 L 128 40 L 154 88 L 132 100 L 124 78 V 152 H 56 V 78 L 48 100 L 26 88 Z"
      fill={GOLD}
      stroke={INK}
      strokeWidth="6"
      strokeLinejoin="round"
    />
    {/* Drawstrings */}
    <line x1="80" y1="48" x2="80" y2="86" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    <line x1="100" y1="48" x2="100" y2="82" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    {/* Front kangaroo pocket */}
    <path
      d="M 68 108 H 112 L 120 138 H 60 Z"
      fill="#FDE68A"
      stroke={INK}
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
  </svg>
);

/* ============================================================================
 * SCENE 1: HOOK — BLAZERS VS HOODIES (WHY THE WORLD IS SPLIT)
 * ========================================================================== */
export const SuHookScene: React.FC<UniformSceneProps> = ({
  durationFrames = 300,
  wordTimings,
}) => {
  const bBlazer = useWordTrigger(wordTimings, ["british", "blazer", "blazers", "ties"], 0.05, durationFrames);
  const bHoodie = useWordTrigger(wordTimings, ["america", "europe", "no", "casual"], 0.36, durationFrames);
  const bBoth = useWordTrigger(wordTimings, ["both", "point", "debate"], 0.68, durationFrames);

  return (
    <NotebookStage chapter="The Debate" step="01/04">
      <div style={{ textAlign: "center", marginBottom: 34 }}>
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: "-0.03em" }}>
          School Uniforms: <span style={{ color: TEAL }}>Genius</span> or{" "}
          <span style={{ color: CORAL }}>Outdated</span>?
        </div>
        <div style={{ fontSize: 27, color: MUTED, fontWeight: 600, marginTop: 8 }}>
          The real pros, the hidden cons, and what the research actually says
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 44, width: "100%", maxWidth: 1460 }}>
        {/* Left: Uniform side */}
        <div
          style={{
            flex: 1,
            padding: "32px 36px",
            borderRadius: 28,
            backgroundColor: "#EFF6FF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
            opacity: bBlazer.val,
            transform: `translateX(${interpolate(bBlazer.val, [0, 1], [-55, 0])}px)`,
          }}
        >
          <BlazerSVG size={170} />
          <div style={{ fontSize: 34, fontWeight: 900, color: NAVY }}>UK, Japan, Australia</div>
          <div style={{ fontSize: 23, fontWeight: 700, color: MUTED }}>
            Blazers, ties & crests are standard
          </div>
        </div>

        {/* Center VS badge */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            backgroundColor: bBoth.active ? GOLD : "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `6px 6px 0 ${INK}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            fontWeight: 900,
            flexShrink: 0,
            transform: `scale(${1 + bBoth.val * 0.12})`,
          }}
        >
          VS
        </div>

        {/* Right: Free dress side */}
        <div
          style={{
            flex: 1,
            padding: "32px 36px",
            borderRadius: 28,
            backgroundColor: "#FFFBEB",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
            opacity: bHoodie.val,
            transform: `translateX(${interpolate(bHoodie.val, [0, 1], [55, 0])}px)`,
          }}
        >
          <HoodieSVG size={170} />
          <div style={{ fontSize: 34, fontWeight: 900, color: MUSTARD }}>Most of US & Europe</div>
          <div style={{ fontSize: 23, fontWeight: 700, color: MUTED }}>
            Wear your own clothes every day
          </div>
        </div>
      </div>
    </NotebookStage>
  );
};

/* ============================================================================
 * SCENE 2: THE 3 REAL PROS (WORD-SYNCED WITH MEANINGFUL MINI-VISUALS)
 * ========================================================================== */
export const SuProsScene: React.FC<UniformSceneProps> = ({
  durationFrames = 630,
  wordTimings,
}) => {
  const bEqual = useWordTrigger(wordTimings, ["equality", "brands", "inequality", "bullying"], 0.06, durationFrames);
  const bMorning = useWordTrigger(wordTimings, ["mornings", "fifteen", "faster", "decision"], 0.38, durationFrames);
  const bBelong = useWordTrigger(wordTimings, ["belonging", "safety", "trips", "team"], 0.70, durationFrames);

  return (
    <NotebookStage chapter="The Pros" step="02/04">
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Why People <span style={{ color: TEAL }}>Defend</span> School Uniforms
        </div>
      </div>

      <div style={{ display: "flex", gap: 30, width: "100%", maxWidth: 1600, alignItems: "stretch" }}>
        {/* PRO 1: Equality — Designer price tags morph into equal badges */}
        <div
          style={{
            flex: 1,
            padding: "28px 28px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bEqual.val,
            transform: `translateY(${interpolate(bEqual.val, [0, 1], [36, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 10, backgroundColor: TEAL_SOFT, border: `2.5px solid ${TEAL}`, color: TEAL, fontSize: 18, fontWeight: 900 }}>
              PRO #1
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 12 }}>Less Brand Pressure</div>
            <div style={{ fontSize: 22, color: MUTED, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
              Kids aren’t judged by £150 trainers vs £15 ones in the playground.
            </div>
          </div>

          {/* Mini Visual: Price tags crossed out → equal badges */}
          <div style={{ marginTop: 22, padding: "18px 16px", borderRadius: 18, backgroundColor: "#F0FDFA", border: `3px solid ${INK}` }}>
            <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 12, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, color: CORAL, textDecoration: "line-through", opacity: 0.7 }}>
              <span>£150</span>
              <span>£85</span>
              <span>£15</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              {[1, 2, 3].map((k) => (
                <div
                  key={k}
                  style={{
                    width: 64,
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: TEAL,
                    border: `3px solid ${INK}`,
                    color: "#FFFFFF",
                    fontSize: 20,
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  =
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PRO 2: Morning speed — True math: 15 min/day × 190 school days ≈ 47 hrs/year! */}
        <div
          style={{
            flex: 1,
            padding: "28px 28px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bMorning.val,
            transform: `translateY(${interpolate(bMorning.val, [0, 1], [36, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 10, backgroundColor: TEAL_SOFT, border: `2.5px solid ${TEAL}`, color: TEAL, fontSize: 18, fontWeight: 900 }}>
              PRO #2
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 12 }}>Faster Mornings</div>
            <div style={{ fontSize: 22, color: MUTED, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
              Zero outfit arguments or decision fatigue before the school bell.
            </div>
          </div>

          <div style={{ marginTop: 22, padding: "18px 20px", borderRadius: 18, backgroundColor: "#F0FDFA", border: `3px solid ${INK}`, textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 34, fontWeight: 900, color: TEAL }}>
              ~15 min / day
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: INK, marginTop: 6 }}>
              ≈ 45+ hours saved per school year
            </div>
          </div>
        </div>

        {/* PRO 3: Belonging & Safety */}
        <div
          style={{
            flex: 1,
            padding: "28px 28px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bBelong.val,
            transform: `translateY(${interpolate(bBelong.val, [0, 1], [36, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 10, backgroundColor: TEAL_SOFT, border: `2.5px solid ${TEAL}`, color: TEAL, fontSize: 18, fontWeight: 900 }}>
              PRO #3
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 12 }}>Belonging & Safety</div>
            <div style={{ fontSize: 22, color: MUTED, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
              Easy to spot students on school trips and outsiders on campus.
            </div>
          </div>

          <div style={{ marginTop: 22, padding: "18px 20px", borderRadius: 18, backgroundColor: "#F0FDFA", border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <svg width="56" height="62" viewBox="0 0 60 66" fill="none">
              <path d="M 30 4 L 54 14 V 34 C 54 48 42 58 30 62 C 18 58 6 48 6 34 V 14 Z" fill={NAVY} stroke={INK} strokeWidth="4" />
              <path d="M 20 33 L 27 40 L 42 24" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontSize: 23, fontWeight: 900, color: NAVY }}>
              Instant Group ID
            </div>
          </div>
        </div>
      </div>
    </NotebookStage>
  );
};

/* ============================================================================
 * SCENE 3: THE 3 REAL CONS (TRUE-TO-SCALE COST BAR + COMFORT + RESEARCH!)
 * ========================================================================== */
export const SuConsScene: React.FC<UniformSceneProps> = ({
  durationFrames = 690,
  wordTimings,
}) => {
  const bCost = useWordTrigger(wordTimings, ["cost", "hundred", "branded", "parents"], 0.05, durationFrames);
  const bComfort = useWordTrigger(wordTimings, ["comfort", "expression", "sensory", "move", "rigid"], 0.38, durationFrames);
  const bGrades = useWordTrigger(wordTimings, ["grades", "studies", "research", "scores"], 0.70, durationFrames);

  return (
    <NotebookStage chapter="The Cons (And The Data)" step="03/04">
      <div style={{ textAlign: "center", marginBottom: 26 }}>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em" }}>
          Where Uniforms <span style={{ color: CORAL }}>Fall Short</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 30, width: "100%", maxWidth: 1600, alignItems: "stretch" }}>
        {/* CON 1: True-to-Scale Cost Comparison (Generic £100 = 25% vs Branded £400 = 100%) */}
        <div
          style={{
            flex: 1.15,
            padding: "28px 28px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bCost.val,
            transform: `translateY(${interpolate(bCost.val, [0, 1], [36, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 10, backgroundColor: CORAL_SOFT, border: `2.5px solid ${CORAL}`, color: CORAL, fontSize: 18, fontWeight: 900 }}>
              CON #1
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 12 }}>Branded Uniforms Aren’t Cheap</div>
            <div style={{ fontSize: 21, color: MUTED, fontWeight: 600, marginTop: 6 }}>
              Logoed blazers & PE kits can hit £350–£420+ per child per year.
            </div>
          </div>

          {/* Exact 1:4 scale bars (£100 vs £400) */}
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 800, marginBottom: 5 }}>
                <span>Supermarket basics</span>
                <span style={{ fontFamily: FONT_MONO, color: TEAL }}>~£100</span>
              </div>
              <div style={{ width: "100%", height: 28, borderRadius: 9, backgroundColor: "#F4F4F5", border: `2.5px solid ${INK}`, overflow: "hidden" }}>
                <div style={{ width: `${25 * bCost.val}%`, height: "100%", backgroundColor: TEAL }} />
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 800, marginBottom: 5 }}>
                <span>Compulsory branded kit</span>
                <span style={{ fontFamily: FONT_MONO, color: CORAL }}>~£400+</span>
              </div>
              <div style={{ width: "100%", height: 28, borderRadius: 9, backgroundColor: "#F4F4F5", border: `2.5px solid ${INK}`, overflow: "hidden" }}>
                <div style={{ width: `${100 * bCost.val}%`, height: "100%", backgroundColor: CORAL }} />
              </div>
            </div>
          </div>
        </div>

        {/* CON 2: Comfort, Activity & Self-Expression */}
        <div
          style={{
            flex: 0.95,
            padding: "28px 28px",
            borderRadius: 26,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bComfort.val,
            transform: `translateY(${interpolate(bComfort.val, [0, 1], [36, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 10, backgroundColor: CORAL_SOFT, border: `2.5px solid ${CORAL}`, color: CORAL, fontSize: 18, fontWeight: 900 }}>
              CON #2
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 12 }}>Comfort & Expression</div>
            <div style={{ fontSize: 21, color: MUTED, fontWeight: 600, marginTop: 8, lineHeight: 1.38 }}>
              Stiff collars and blazers curb self-expression, limit active play, and can be tough for neurodivergent students.
            </div>
          </div>

          <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Less Active Play", "Sensory Needs", "Identity"].map((tag, i) => (
              <span
                key={i}
                style={{
                  padding: "8px 14px",
                  borderRadius: 10,
                  backgroundColor: CORAL_SOFT,
                  border: `2.5px solid ${INK}`,
                  fontSize: 19,
                  fontWeight: 800,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* CON 3: What Large Research Studies Actually Find on Grades */}
        <div
          style={{
            flex: 0.95,
            padding: "28px 28px",
            borderRadius: 26,
            backgroundColor: "#FFF1F2",
            border: `5px solid ${CORAL}`,
            boxShadow: `10px 10px 0 ${INK}`,
            opacity: bGrades.val,
            transform: `translateY(${interpolate(bGrades.val, [0, 1], [36, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 10, backgroundColor: CORAL, border: `2.5px solid ${INK}`, color: "#FFFFFF", fontSize: 18, fontWeight: 900 }}>
              CON #3 • THE DATA
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, marginTop: 12 }}>No Magic Grade Boost</div>
            <div style={{ fontSize: 21, color: MUTED, fontWeight: 600, marginTop: 8, lineHeight: 1.38 }}>
              Large studies of 6,000+ students find virtually no direct jump in test scores or attendance.
            </div>
          </div>

          <div style={{ marginTop: 18, padding: "14px 18px", borderRadius: 16, backgroundColor: "#FFFFFF", border: `3px solid ${INK}`, textAlign: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 900, color: CORAL }}>
              ~0% Direct Lift
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: MUTED }}>
              in exam scores from uniforms alone
            </div>
          </div>
        </div>
      </div>
    </NotebookStage>
  );
};

/* ============================================================================
 * SCENE 4: THE SMART MIDDLE GROUND (VERDICT + QUESTION CTA)
 * ========================================================================== */
export const SuVerdictScene: React.FC<UniformSceneProps> = ({
  durationFrames = 360,
  wordTimings,
}) => {
  const bMiddle = useWordTrigger(wordTimings, ["middle", "unbranded", "simple", "colour", "color"], 0.12, durationFrames);
  const bQuestion = useWordTrigger(wordTimings, ["hate", "love", "comments", "worth"], 0.65, durationFrames);

  return (
    <NotebookStage chapter="The Smart Middle Ground" step="04/04">
      <div style={{ width: "100%", maxWidth: 1460, display: "flex", flexDirection: "column", gap: 30 }}>
        <div
          style={{
            padding: "38px 46px",
            borderRadius: 28,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${INK}`,
            boxShadow: `12px 12px 0 ${INK}`,
            opacity: Math.max(0.3, bMiddle.val),
            transform: `scale(${interpolate(bMiddle.val, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ display: "inline-block", padding: "8px 18px", borderRadius: 12, backgroundColor: TEAL, border: `3px solid ${INK}`, color: "#FFFFFF", fontSize: 21, fontWeight: 900 }}>
            THE MIDDLE GROUND WINNING SCHOOLS OVER
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, marginTop: 16, letterSpacing: "-0.03em", lineHeight: 1.12 }}>
            Relaxed, <span style={{ color: TEAL }}>Unbranded</span> Colour Dress Codes
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 26 }}>
            {[
              "✓ Keeps equality & fast mornings",
              "✓ Buy comfy polos anywhere cheaply",
              "✓ Drops £100+ logoed blazer fees",
            ].map((pt, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "16px 20px",
                  borderRadius: 16,
                  backgroundColor: "#F0FDFA",
                  border: `3px solid ${TEAL}`,
                  fontSize: 23,
                  fontWeight: 800,
                  color: INK,
                }}
              >
                {pt}
              </div>
            ))}
          </div>
        </div>

        {/* Engaging YouTube comment CTA */}
        <div
          style={{
            padding: "26px 40px",
            borderRadius: 24,
            backgroundColor: GOLD,
            border: `5px solid ${INK}`,
            boxShadow: `10px 10px 0 ${INK}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: bQuestion.val,
            transform: `translateY(${interpolate(bQuestion.val, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 900 }}>
            Did you love or hate your school uniform? Tell us below!
          </div>
          <div
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: INK,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            COMMENT 💬
          </div>
        </div>
      </div>
    </NotebookStage>
  );
};
