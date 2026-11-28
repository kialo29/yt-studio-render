import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface CameraDriftProps {
  children: React.ReactNode;
  durationFrames?: number;
  /** Starting scale (default 1.0) */
  fromScale?: number;
  /** Ending scale (default 1.045) */
  toScale?: number;
  /** Optional subtle horizontal drift in px (default 0) */
  panX?: number;
  /** Optional subtle vertical drift in px (default 0) */
  panY?: number;
  origin?: string;
}

/**
 * Calm, zero-overhead documentary push-in / drift wrapper.
 * Keeps editorial frames subtly alive like film without adding clutter or CPU filters.
 */
export const CameraDrift: React.FC<CameraDriftProps> = ({
  children,
  durationFrames,
  fromScale = 1.0,
  toScale = 1.045,
  panX = 0,
  panY = 0,
  origin = "50% 50%",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const total = Math.max(1, durationFrames ?? durationInFrames);

  const t = interpolate(frame, [0, total], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  const scale = fromScale + (toScale - fromScale) * t;
  const tx = panX * (t - 0.5);
  const ty = panY * (t - 0.5);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
        transformOrigin: origin,
      }}
    >
      {children}
    </div>
  );
};
