import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { WordTiming } from "../schema";
import { ThemePalette } from "../themes";

interface CaptionBarProps {
  text: string;
  wordTimings?: WordTiming[];
  theme: ThemePalette;
  durationFrames: number;
}

/**
 * Splits narration into punchy readable caption chunks and highlights
 * the active word in exact sync with TTS wordTimings when available
 * (or smooth reading-pace fallback when silent).
 */
export const CaptionBar: React.FC<CaptionBarProps> = ({
  text,
  wordTimings,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const currentSec = frame / fps;

  const chunkSize = isVertical ? 6 : 10;

  let activeChunkWords: string[] = [];
  let activeWordIdx = 0;
  let activeChunkIdx = 0;

  if (wordTimings && wordTimings.length > 0) {
    const chunks: WordTiming[][] = [];
    for (let i = 0; i < wordTimings.length; i += chunkSize) {
      chunks.push(wordTimings.slice(i, i + chunkSize));
    }

    // Find current word by spoken timestamp
    let globalIdx = 0;
    for (let i = 0; i < wordTimings.length; i++) {
      if (currentSec >= wordTimings[i].startSec) {
        globalIdx = i;
      } else {
        break;
      }
    }

    activeChunkIdx = Math.min(chunks.length - 1, Math.floor(globalIdx / chunkSize));
    activeWordIdx = globalIdx - activeChunkIdx * chunkSize;
    activeChunkWords = chunks[activeChunkIdx].map((w) => w.text);
  } else {
    const words = text.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return null;
    const chunks: string[][] = [];
    for (let i = 0; i < words.length; i += chunkSize) {
      chunks.push(words.slice(i, i + chunkSize));
    }
    const progress = Math.min(0.999, Math.max(0, frame / Math.max(1, durationFrames)));
    activeChunkIdx = Math.min(chunks.length - 1, Math.floor(progress * chunks.length));
    activeChunkWords = chunks[activeChunkIdx];
    const chunkProgress = progress * chunks.length - activeChunkIdx;
    activeWordIdx = Math.min(
      activeChunkWords.length - 1,
      Math.floor(chunkProgress * activeChunkWords.length)
    );
  }

  const opacity = interpolate(
    frame,
    [0, 8, Math.max(9, durationFrames - 8), durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const uiScale = isVertical ? width / 1080 : width / 1920;

  return (
    <div
      style={{
        position: "absolute",
        bottom: Math.round((isVertical ? 140 : 38) * uiScale),
        left: Math.round((isVertical ? 48 : 140) * uiScale),
        right: Math.round((isVertical ? 48 : 140) * uiScale),
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: theme.captionBg,
          border: `1px solid ${theme.surfaceBorder}`,
          borderRadius: Math.round(16 * uiScale),
          padding: `${Math.round((isVertical ? 18 : 13) * uiScale)}px ${Math.round(
            26 * uiScale
          )}px`,
          maxWidth: isVertical ? "100%" : Math.round(1280 * uiScale),
          textAlign: "center",
          boxShadow: "0 10px 26px rgba(0, 0, 0, 0.28)",
        }}
      >
        <span
          style={{
            fontFamily: theme.fontBody,
            fontSize: Math.round((isVertical ? 32 : 27) * uiScale),
            fontWeight: 600,
            lineHeight: 1.4,
            color: theme.captionText,
          }}
        >
          {activeChunkWords.map((word, idx) => (
            <span
              key={`${activeChunkIdx}-${idx}`}
              style={{
                color:
                  idx <= activeWordIdx
                    ? theme.captionText
                    : `${theme.captionText}77`,
                backgroundColor:
                  idx === activeWordIdx ? `${theme.accent}44` : "transparent",
                borderRadius: Math.round(6 * uiScale),
                padding:
                  idx === activeWordIdx
                    ? `${Math.round(2 * uiScale)}px ${Math.round(6 * uiScale)}px`
                    : `${Math.round(2 * uiScale)}px ${Math.round(2 * uiScale)}px`,
                marginRight: Math.round(6 * uiScale),
                display: "inline-block",
              }}
            >
              {word}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};
