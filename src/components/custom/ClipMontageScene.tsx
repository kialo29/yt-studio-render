import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface MontageClipSpec {
  src: string;
  durationFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  flashColor?: string;
  overlayTitle?: string;
  overlaySubtitle?: string;
  accentColor?: string;
}

export interface ClipMontageData {
  clips?: MontageClipSpec[];
  audioFile?: string;
  topLabel?: string;
  creditLine?: string;
}

function resolveSrc(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return staticFile(src.replace(/^\/+/, ""));
}

const FONT_DISPLAY =
  "'Inter', 'SF Pro Display', 'Segoe UI', system-ui, -apple-system, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, monospace";

const SingleClipShot: React.FC<{
  clip: MontageClipSpec;
  isFirst: boolean;
}> = ({ clip, isFirst }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.min(1, frame / Math.max(1, clip.durationFrames - 1));
  const zFrom = clip.zoomFrom ?? 1.07;
  const zTo = clip.zoomTo ?? 1.0;

  // Punch-in zoom settle on cut for energetic edit feel
  const scale = interpolate(progress, [0, 1], [zFrom, zTo], {
    easing: Easing.out(Easing.cubic),
  });

  // Brief impact flash at cut entry (0 -> 6 frames)
  const flashOpacity = isFirst
    ? interpolate(frame, [0, 10], [0.55, 0], { extrapolateRight: "clamp" })
    : interpolate(frame, [0, 7], [0.68, 0], { extrapolateRight: "clamp" });

  // Slight camera shake punch on first 5 frames of a beat cut
  const punchShake = !isFirst
    ? Math.sin(frame * 2.8) * interpolate(frame, [0, 6], [7, 0], { extrapolateRight: "clamp" })
    : 0;

  const titleAnim = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 13, stiffness: 160 },
  });
  const titleFadeOut = interpolate(
    frame,
    [Math.max(12, clip.durationFrames - 14), clip.durationFrames - 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const accent = clip.accentColor ?? "#A855F7";

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      {/* Cinema 2.35:1 viewport centered in 1920x1080 */}
      <div
        style={{
          position: "absolute",
          top: 132,
          left: 0,
          width: 1920,
          height: 816,
          overflow: "hidden",
          backgroundColor: "#000",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `scale(${scale}) translateY(${punchShake}px)`,
            transformOrigin: "center center",
          }}
        >
          <OffthreadVideo
            src={resolveSrc(clip.src)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Subtle cinematic vignette & contrast polish */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.45) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Beat-cut flash transition */}
        {flashOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: clip.flashColor ?? "#FFFFFF",
              opacity: flashOpacity,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Optional bold kinetic title / beat-drop slam */}
        {clip.overlayTitle && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "0 120px",
              opacity: titleAnim * titleFadeOut,
              transform: `scale(${interpolate(titleAnim, [0, 1], [1.28, 1])})`,
              pointerEvents: "none",
            }}
          >
            {clip.overlaySubtitle && (
              <div
                style={{
                  padding: "7px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(0,0,0,0.72)",
                  border: `2px solid ${accent}`,
                  color: accent,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginBottom: 18,
                  boxShadow: `0 0 24px ${accent}66`,
                }}
              >
                {clip.overlaySubtitle}
              </div>
            )}
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 108,
                fontWeight: 900,
                letterSpacing: "-0.03em",
                lineHeight: 0.98,
                color: "#FFFFFF",
                textTransform: "uppercase",
                textShadow: `0 6px 32px rgba(0,0,0,0.85), 0 0 42px ${accent}99`,
              }}
            >
              {clip.overlayTitle}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const ClipMontageScene: React.FC<{
  data?: Record<string, unknown>;
  durationFrames?: number;
}> = ({ data, durationFrames = 540 }) => {
  const frame = useCurrentFrame();
  const cfg = (data ?? {}) as ClipMontageData;
  const clips = cfg.clips ?? [];

  let cursor = 0;
  const scheduled = clips.map((clip) => {
    const start = cursor;
    cursor += clip.durationFrames;
    return { clip, start };
  });

  const outroFade = interpolate(
    frame,
    [Math.max(0, durationFrames - 22), durationFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {scheduled.map(({ clip, start }, idx) => (
        <Sequence
          key={idx}
          from={start}
          durationInFrames={clip.durationFrames}
        >
          <SingleClipShot clip={clip} isFirst={idx === 0} />
        </Sequence>
      ))}

      {/* Top cinema letterbox bar: sleek badge */}
      {cfg.topLabel && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 132,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 64px",
            zIndex: 30,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.62)",
              textTransform: "uppercase",
            }}
          >
            {cfg.topLabel}
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#A855F7",
            }}
          >
            FAN EDIT • 2.35:1
          </div>
        </div>
      )}

      {/* Bottom cinema letterbox bar: clean creator credits */}
      {cfg.creditLine && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 132,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 64px",
            zIndex: 30,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 21,
              fontWeight: 600,
              color: "rgba(255,255,255,0.68)",
              letterSpacing: "0.02em",
              textAlign: "center",
            }}
          >
            {cfg.creditLine}
          </div>
        </div>
      )}

      {/* Smooth fade to black at end */}
      {outroFade > 0.01 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#000000",
            opacity: outroFade,
            zIndex: 40,
            pointerEvents: "none",
          }}
        />
      )}

      {cfg.audioFile && <Audio src={resolveSrc(cfg.audioFile)} />}
    </AbsoluteFill>
  );
};
