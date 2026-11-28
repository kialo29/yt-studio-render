import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { DocumentaryScene as DocumentarySceneType, WordTiming } from "../../schema";
import {
  ArchivalPhotoCard,
  C,
  DarkMarginalStage,
  EndScreenBingeBridge,
  FONT_DISPLAY,
  FONT_MONO,
  PrimaryDocumentExcerpt,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  trig,
} from "../custom/MarginalWidePrimitives";
import {
  ShortArchivalPhoto,
  ShortFilingExcerpt,
  ShortMarginalStage,
} from "../custom/MarginalShortPrimitives";

function resolveCueFrame(
  wordTimings: WordTiming[] | undefined,
  word: string | undefined,
  atSec: number | undefined,
  fps: number,
  fallbackSec: number
): number {
  if (word) {
    return trig(wordTimings, word, fps, atSec ?? fallbackSec, 0.25);
  }
  if (typeof atSec === "number") {
    return Math.max(0, Math.round(atSec * fps));
  }
  return Math.max(0, Math.round(fallbackSec * fps));
}

function toneFill(tone: string | undefined, isDark: boolean): { fill: string; stroke: string; text: string } {
  switch (tone) {
    case "danger":
      return isDark
        ? { fill: "#991B1B", stroke: "#FCA5A5", text: "#FCA5A5" }
        : { fill: C.oxblood, stroke: C.ink, text: C.oxblood };
    case "brass":
      return isDark
        ? { fill: "#D97706", stroke: "#FACC15", text: "#FACC15" }
        : { fill: C.brass, stroke: C.ink, text: C.brass };
    case "muted":
    case "ink":
      return isDark
        ? { fill: "#1B201E", stroke: "rgba(247,243,234,0.45)", text: "#FFFDF9" }
        : { fill: C.paperWarm, stroke: C.ink, text: C.ink };
    case "forest":
    default:
      return isDark
        ? { fill: "#0F3D2E", stroke: "#4ADE80", text: "#4ADE80" }
        : { fill: C.forest, stroke: C.ink, text: C.forest };
  }
}

export const DocumentaryScene: React.FC<{
  scene: DocumentarySceneType;
  chapter?: string;
  durationFrames: number;
  wordTimings?: WordTiming[];
}> = ({ scene, chapter, durationFrames, wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const isDark = scene.stage !== "cream";
  const chapterLabel = chapter || scene.chapter || "INVESTIGATION";
  const pill = scene.yearPill || "PRIMARY DATA";

  // ---------------------------------------------------------------------------
  // MODE 1: binge_bridge (Exact <20s YouTube End-Screen Video Element Frame)
  // ---------------------------------------------------------------------------
  if (scene.mode === "binge_bridge" && scene.bridge) {
    return (
      <EndScreenBingeBridge
        kicker={scene.bridge.kicker ?? "NEXT INVESTIGATION"}
        headline={scene.headline}
        bridgeQuestion={scene.bridge.bridgeQuestion}
        nextEpisodeTitle={scene.bridge.nextEpisodeTitle}
        nextEpisodeTag={scene.bridge.nextEpisodeTag ?? "WATCH NEXT · CLICK ABOVE"}
        dark={scene.stage !== "cream"}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // 9:16 SHORT MODES (short_photo_filing, short_stat_photo, vertical open_waterfall)
  // ---------------------------------------------------------------------------
  if (isVertical || scene.mode === "short_photo_filing" || scene.mode === "short_stat_photo") {
    if (scene.mode === "short_photo_filing" && scene.photo && scene.filing) {
      const fFlip = scene.photo.flipStampWord
        ? resolveCueFrame(wordTimings, scene.photo.flipStampWord, scene.photo.flipStampAtSec, fps, 5.5)
        : 99999;
      const flipP = appear(frame, fFlip, 10);
      const filingStart = resolveCueFrame(
        wordTimings,
        scene.filing.rows[0]?.word,
        scene.filing.rows[0]?.atSec,
        fps,
        1.2
      );
      const filingIn = appear(frame, Math.min(28, filingStart), 10);

      return (
        <ShortMarginalStage
          dark={isDark}
          badge={pill}
          headline={scene.headline}
          subline={scene.subline}
          wordTimings={wordTimings}
        >
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 26 }}>
            <ShortArchivalPhoto
              src={scene.photo.src}
              caption={scene.photo.caption}
              credit={scene.photo.credit}
              height={445}
              objectPosition={scene.photo.objectPosition ?? "center"}
              stampText={
                flipP > 0.1 && scene.photo.flipStampText
                  ? scene.photo.flipStampText
                  : scene.photo.stampText
              }
              stampTone={scene.photo.stampTone ?? "danger"}
              progress={appear(frame, 0, 10)}
              durationFrames={durationFrames}
            />
            {filingIn > 0.01 && (
              <ShortFilingExcerpt
                agency={scene.filing.agency}
                entity={scene.filing.entity}
                formBadge={scene.filing.formBadge}
                progress={filingIn}
                rows={scene.filing.rows.map((r, i) => {
                  const rowF = resolveCueFrame(wordTimings, r.word, r.atSec, fps, 1.5 + i * 3.0);
                  return {
                    label: r.label,
                    value: r.value,
                    highlight: Boolean(r.highlightTone),
                    highlightTone: r.highlightTone === "forest" ? "yellow" : r.highlightTone,
                    highlightProgress: appear(frame, rowF, 11),
                  };
                })}
              />
            )}
          </div>
        </ShortMarginalStage>
      );
    }

    if (scene.mode === "short_stat_photo" && scene.photo) {
      const bars = scene.bars ?? [];
      const fFlip = scene.photo.flipStampWord
        ? resolveCueFrame(wordTimings, scene.photo.flipStampWord, scene.photo.flipStampAtSec, fps, 6.5)
        : 99999;
      const flipP = appear(frame, fFlip, 10);

      return (
        <ShortMarginalStage
          dark={isDark}
          badge={pill}
          headline={scene.headline}
          subline={scene.subline}
          wordTimings={wordTimings}
        >
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
            {bars.length >= 2 && (
              <div style={{ display: "flex", gap: 20 }}>
                {bars.slice(0, 2).map((b, idx) => {
                  const p = appear(frame, resolveCueFrame(wordTimings, b.word, b.atSec, fps, 0.4 + idx * 1.2), 10);
                  const isSolid = idx === 1;
                  return (
                    <div
                      key={b.label}
                      style={{
                        flex: 1,
                        backgroundColor: isSolid ? C.forest : "#FFFDF9",
                        border: `4px solid ${C.ink}`,
                        borderRadius: 22,
                        padding: "22px 18px",
                        textAlign: "center",
                        opacity: p,
                      }}
                    >
                      <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: isSolid ? "#FACC15" : C.muted }}>
                        {b.label}
                      </div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 48, fontWeight: 900, color: isSolid ? "#FFFDF9" : C.oxblood, margin: "6px 0" }}>
                        {b.displayValue}
                      </div>
                      {b.sublabel && (
                        <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 800, color: isSolid ? "#4ADE80" : C.ink }}>
                          {b.sublabel}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            <ShortArchivalPhoto
              src={scene.photo.src}
              caption={scene.photo.caption}
              credit={scene.photo.credit}
              height={445}
              objectPosition={scene.photo.objectPosition ?? "center"}
              stampText={
                flipP > 0.1 && scene.photo.flipStampText
                  ? scene.photo.flipStampText
                  : scene.photo.stampText
              }
              stampTone={scene.photo.stampTone ?? "danger"}
              progress={appear(frame, 0, 10)}
              durationFrames={durationFrames}
            />
          </div>
        </ShortMarginalStage>
      );
    }

    // Vertical Open Waterfall / Bars fallback on 9:16
    const vBars = scene.bars ?? [];
    const maxAbs = Math.max(1, ...vBars.map((b) => Math.abs(b.value)));
    return (
      <ShortMarginalStage
        dark={isDark}
        badge={pill}
        headline={scene.headline}
        subline={scene.subline}
        wordTimings={wordTimings}
      >
        <svg width="942" height="980" viewBox="0 0 942 980" style={{ width: "100%", overflow: "visible" }}>
          <line x1="70" y1="240" x2="880" y2="240" stroke={isDark ? "#FFFDF9" : C.ink} strokeWidth="5" />
          <text x="52" y="248" textAnchor="end" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill={isDark ? "#FFFDF9" : C.ink}>
            {scene.zeroLabel}
          </text>
          {vBars.slice(0, 3).map((b, idx) => {
            const p = appear(frame, resolveCueFrame(wordTimings, b.word, b.atSec, fps, 0.8 + idx * 2.5), 11);
            if (p <= 0.01) return null;
            const tf = toneFill(b.tone, isDark);
            const h = Math.max(36, Math.round((Math.abs(b.value) / maxAbs) * 290)) * p;
            const colW = vBars.length === 2 ? 310 : 220;
            const x = vBars.length === 2 ? 120 + idx * 400 : 95 + idx * 270;
            const isPos = b.value >= 0;
            return (
              <g key={b.label} opacity={p}>
                <rect x={x} y={isPos ? 240 - h : 240} width={colW} height={h} rx="16" fill={tf.fill} stroke={tf.stroke} strokeWidth="4" />
                <text x={x + colW / 2} y={isPos ? 216 - h : 292 + h} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={tf.text}>
                  {b.displayValue}
                </text>
                <text x={x + colW / 2} y={isPos ? 290 : 334 + h} textAnchor="middle" fontFamily={FONT_MONO} fontSize="21" fontWeight="900" fill={isDark ? "#FFFDF9" : C.ink}>
                  {b.label}
                </text>
              </g>
            );
          })}
          {vBars[3] && (() => {
            const b = vBars[3];
            const p = appear(frame, resolveCueFrame(wordTimings, b.word, b.atSec, fps, 8.5), 11);
            if (p <= 0.02) return null;
            return (
              <g opacity={p}>
                <rect x="80" y="720" width="790" height="190" rx="26" fill={C.oxblood} stroke={C.ink} strokeWidth="4.5" />
                <text x="475" y="782" textAnchor="middle" fontFamily={FONT_MONO} fontSize="24" fontWeight="900" fill="#FACC15">
                  {b.label}
                </text>
                <text x="475" y="870" textAnchor="middle" fontFamily={FONT_MONO} fontSize="72" fontWeight="900" fill="#FFFDF9">
                  {b.displayValue}
                </text>
              </g>
            );
          })()}
        </svg>
      </ShortMarginalStage>
    );
  }

  // ---------------------------------------------------------------------------
  // 16:9 STAGE WRAPPER (Cream vs Dark-Ink vs Dark-Forest)
  // ---------------------------------------------------------------------------
  const wrapStage = (inner: React.ReactNode) => {
    if (isDark) {
      return (
        <DarkMarginalStage
          chapter={chapterLabel}
          headline={scene.headline}
          yearPill={pill}
          variant={scene.stage === "dark-forest" ? "forest" : "ink"}
        >
          {inner}
        </DarkMarginalStage>
      );
    }
    return (
      <WideMarginalStage chapter={chapterLabel} headline={scene.headline} yearPill={pill}>
        {inner}
      </WideMarginalStage>
    );
  };

  const citation = scene.source ? (
    <SourceCitationBar
      dark={isDark}
      source={scene.source}
      takeaway={scene.takeaway ?? ""}
      takeawayTone={scene.takeawayTone}
    />
  ) : null;

  // ---------------------------------------------------------------------------
  // MODE 2: primary_filing (16:9 Primary Document Excerpt + Marker Sweeps)
  // ---------------------------------------------------------------------------
  if (scene.mode === "primary_filing" && scene.filing) {
    const docIn = appear(frame, 0, 12);
    return wrapStage(
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <PrimaryDocumentExcerpt
          agency={scene.filing.agency}
          formBadge={scene.filing.formBadge}
          entity={scene.filing.entity}
          filingDate={scene.filing.filingDate}
          sectionTitle={scene.filing.sectionTitle}
          width={1250}
          progress={docIn}
          rows={scene.filing.rows.map((r, idx) => {
            const cueF = resolveCueFrame(wordTimings, r.word, r.atSec, fps, 3.0 + idx * 4.5);
            return {
              label: r.label,
              value: r.value,
              note: r.note,
              highlight: Boolean(r.highlightTone),
              highlightTone: r.highlightTone === "forest" ? "yellow" : r.highlightTone,
              highlightProgress: appear(frame, cueF, 13),
            };
          })}
          footnote={scene.filing.footnote ?? scene.source ?? ""}
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 3: proportion_split (16:9 Segmented Horizontal Proportion Bar)
  // ---------------------------------------------------------------------------
  if (scene.mode === "proportion_split") {
    const bars = scene.bars ?? [];
    const totalVal = Math.max(1, bars.reduce((acc, b) => acc + Math.abs(b.value), 0));
    let xCursor = 120;
    const usableW = 1440 - Math.max(0, bars.length - 1) * 24;

    return wrapStage(
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="520" viewBox="0 0 1680 520" style={{ overflow: "visible" }}>
          {scene.chartTitle && (
            <text x="120" y="96" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={isDark ? "#FACC15" : C.muted}>
              {scene.chartTitle}
            </text>
          )}
          {bars.map((b, idx) => {
            const p = appear(frame, resolveCueFrame(wordTimings, b.word, b.atSec, fps, 0.8 + idx * 4.5), 13);
            const segW = Math.max(220, Math.round((Math.abs(b.value) / totalVal) * usableW));
            const curX = xCursor;
            xCursor += segW + 24;
            if (p <= 0.01) return null;
            const tf = toneFill(b.tone, isDark);
            const textOnBar = b.tone === "brass" && !isDark ? C.ink : "#FFFDF9";
            return (
              <g key={b.label} opacity={p}>
                <rect x={curX} y="135" width={segW * p} height="150" rx="20" fill={tf.fill} stroke={tf.stroke} strokeWidth="4" />
                <text x={curX + segW / 2} y="226" textAnchor="middle" fontFamily={FONT_MONO} fontSize="64" fontWeight="900" fill={textOnBar}>
                  {b.displayValue}
                </text>
                <text x={curX + segW / 2} y="340" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="36" fontWeight="900" fill={isDark ? "#FFFDF9" : C.ink}>
                  {b.label}
                </text>
                {b.sublabel && (
                  <text x={curX + segW / 2} y="382" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="800" fill={tf.text}>
                    {b.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        {citation}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 4: photo_bars (Archival Photo Left + Overlap-Free 2-3 Bar Chart Right)
  // ---------------------------------------------------------------------------
  if (scene.mode === "photo_bars" && scene.photo) {
    const bars = scene.bars ?? [];
    const hasNeg = bars.some((b) => b.value < 0);
    const maxPos = Math.max(1, ...bars.map((b) => Math.max(0, b.value)));
    const maxNeg = Math.max(0, ...bars.map((b) => Math.max(0, -b.value)));
    const baseLineY = hasNeg ? 325 : 420;
    const maxPosPx = hasNeg ? 205 : 295;
    const maxNegPx = 105;

    const fFlip = scene.photo.flipStampWord
      ? resolveCueFrame(wordTimings, scene.photo.flipStampWord, scene.photo.flipStampAtSec, fps, 8.0)
      : 99999;
    const flipP = appear(frame, fFlip, 11);

    const guardIn = scene.guardrail
      ? appear(frame, resolveCueFrame(wordTimings, scene.guardrail.word, scene.guardrail.atSec, fps, 2.0), 11)
      : 0;

    const colW = bars.length <= 2 ? 235 : 195;
    const gap = bars.length <= 2 ? 200 : 65;
    const startX = bars.length <= 2 ? 105 : 95;

    return wrapStage(
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 44, alignItems: "center", flex: 1 }}>
          <ArchivalPhotoCard
            src={scene.photo.src}
            caption={scene.photo.caption}
            credit={scene.photo.credit}
            width={715}
            height={495}
            tiltDeg={-1.2}
            darkMat={isDark}
            stampText={
              flipP > 0.1 && scene.photo.flipStampText
                ? scene.photo.flipStampText
                : scene.photo.stampText
            }
            stampTone={scene.photo.stampTone ?? "danger"}
            progress={appear(frame, 0, 12)}
            durationFrames={durationFrames}
          />

          <svg width="895" height="495" viewBox="0 0 895 495" style={{ flex: 1, overflow: "visible" }}>
            {scene.chartTitle && (
              <text x="40" y="44" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={isDark ? "#FACC15" : C.muted}>
                {scene.chartTitle}
              </text>
            )}
            <line x1="55" y1={baseLineY} x2="855" y2={baseLineY} stroke={isDark ? "rgba(247,243,234,0.48)" : C.ink} strokeWidth="4" />
            {hasNeg && (
              <text x="42" y={baseLineY + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={isDark ? "#FFFDF9" : C.ink}>
                {scene.zeroLabel}
              </text>
            )}

            {/* Guaranteed non-overlapping Guardrail Line above short left bar */}
            {guardIn > 0.01 && scene.guardrail && (
              <g opacity={guardIn}>
                <line x1="55" y1="246" x2="855" y2="246" stroke={C.brass} strokeWidth="3.5" strokeDasharray="12 8" />
                <rect x="64" y="192" width="390" height="38" rx="8" fill={C.forest} />
                <text x="259" y="217" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill="#FFFDF9">
                  {scene.guardrail.label}
                </text>
              </g>
            )}

            {bars.map((b, idx) => {
              const p = appear(frame, resolveCueFrame(wordTimings, b.word, b.atSec, fps, 0.5 + idx * 4.0), 12);
              if (p <= 0.01) return null;
              const tf = toneFill(b.tone, isDark);
              const x = startX + idx * (colW + gap);
              const isPos = b.value >= 0;
              const h = isPos
                ? Math.max(14, Math.round((b.value / maxPos) * maxPosPx)) * p
                : Math.max(20, Math.round((Math.abs(b.value) / Math.max(1, maxNeg)) * maxNegPx)) * p;

              return (
                <g key={b.label} opacity={p}>
                  <rect
                    x={x}
                    y={isPos ? baseLineY - h : baseLineY}
                    width={colW}
                    height={h}
                    rx="14"
                    fill={b.dashed ? "none" : tf.fill}
                    stroke={tf.stroke}
                    strokeWidth="3.5"
                    strokeDasharray={b.dashed ? "12 8" : undefined}
                  />
                  <text
                    x={x + colW / 2}
                    y={isPos ? baseLineY - h - 22 : baseLineY + h + 42}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="42"
                    fontWeight="900"
                    fill={tf.text}
                  >
                    {b.displayValue}
                  </text>
                  {b.badge && isPos && h > 110 && (
                    <g>
                      <rect x={x + 25} y={baseLineY - h + 36} width={colW - 50} height="42" rx="10" fill="#141414" />
                      <text x={x + colW / 2} y={baseLineY - h + 63} textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                        {b.badge}
                      </text>
                    </g>
                  )}
                  <text
                    x={x + colW / 2}
                    y={isPos ? baseLineY + 40 : baseLineY - 22}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="18"
                    fontWeight="900"
                    fill={isDark ? tf.text : C.ink}
                  >
                    {b.label}
                  </text>
                  {b.sublabel && (
                    <text
                      x={x + colW / 2}
                      y={isPos ? baseLineY + 66 : baseLineY + h + 68}
                      textAnchor="middle"
                      fontFamily={FONT_MONO}
                      fontSize="15"
                      fontWeight="800"
                      fill={isDark ? "rgba(247,243,234,0.72)" : C.muted}
                    >
                      {b.sublabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        {citation}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 5: open_waterfall (16:9 FT Positive/Negative Waterfall Chart)
  // ---------------------------------------------------------------------------
  if (scene.mode === "open_waterfall") {
    const bars = scene.bars ?? [];
    const maxNeg = Math.max(1, ...bars.map((b) => Math.abs(b.value)));
    const zeroY = 165;
    const ctxIn = scene.contextPill
      ? appear(frame, resolveCueFrame(wordTimings, scene.contextPill.word, scene.contextPill.atSec, fps, 6.0), 11)
      : 0;

    return wrapStage(
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="530" viewBox="0 0 1680 530" style={{ overflow: "visible" }}>
          <line x1="110" y1={zeroY} x2="1570" y2={zeroY} stroke={isDark ? "#FFFDF9" : C.ink} strokeWidth="4" />
          <text x="92" y={zeroY + 7} textAnchor="end" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={isDark ? "#FFFDF9" : C.ink}>
            {scene.zeroLabel}
          </text>

          {ctxIn > 0.01 && scene.contextPill && (
            <g opacity={ctxIn}>
              <rect x="885" y="88" width="295" height="54" rx="12" fill="#141414" />
              <text x="1032" y="122" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FACC15">
                {scene.contextPill.label}
              </text>
            </g>
          )}

          {bars.slice(0, 4).map((b, idx) => {
            const p = appear(frame, resolveCueFrame(wordTimings, b.word, b.atSec, fps, 0.8 + idx * 4.5), 12);
            if (p <= 0.01) return null;
            const tf = toneFill(b.tone, isDark);
            const x = 155 + idx * 365;
            const isPos = b.value >= 0;
            const h = Math.max(48, Math.round((Math.abs(b.value) / maxNeg) * 235)) * p;
            const insideTotal = idx === bars.length - 1 && !isPos && h > 160;

            return (
              <g key={b.label} opacity={p}>
                <rect x={x} y={isPos ? zeroY - h : zeroY} width="290" height={h} rx="14" fill={tf.fill} stroke={tf.stroke} strokeWidth="3.5" />
                <text
                  x={x + 145}
                  y={insideTotal ? zeroY + h / 2 + 16 : isPos ? zeroY - h - 20 : zeroY + h + 44}
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize={insideTotal ? "48" : "44"}
                  fontWeight="900"
                  fill={insideTotal ? "#FFFDF9" : tf.text}
                >
                  {b.displayValue}
                </text>
                <text
                  x={x + 145}
                  y={insideTotal ? zeroY + h + 42 : isPos ? zeroY + 46 : zeroY + h + 80}
                  textAnchor="middle"
                  fontFamily={FONT_MONO}
                  fontSize="19"
                  fontWeight="900"
                  fill={isDark ? "#FFFDF9" : C.ink}
                >
                  {b.label}
                </text>
                {b.sublabel && (
                  <text
                    x={x + 145}
                    y={insideTotal ? zeroY + h + 70 : isPos ? zeroY + 74 : zeroY + h + 108}
                    textAnchor="middle"
                    fontFamily={FONT_MONO}
                    fontSize="16"
                    fontWeight="800"
                    fill={isDark ? "rgba(247,243,234,0.72)" : C.muted}
                  >
                    {b.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        {citation}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 6: dual_bars_stack (Left 3-Bar Staircase + Right Split Column)
  // ---------------------------------------------------------------------------
  if (scene.mode === "dual_bars_stack" && scene.rightStack) {
    const bars = scene.bars ?? [];
    const maxB = Math.max(1, ...bars.map((b) => Math.abs(b.value)));
    const rs = scene.rightStack;
    const leftIn = appear(frame, 4, 12);
    const midIn = appear(frame, resolveCueFrame(wordTimings, rs.heroMidWord, undefined, fps, 6.5), 12);
    const splitIn = appear(frame, resolveCueFrame(wordTimings, rs.splitWord, undefined, fps, 12.0), 13);
    const topH = Math.round(350 * (rs.splitTopPct / 100));
    const botH = 350 - topH;

    return wrapStage(
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <div style={{ display: "flex", gap: 46, alignItems: "stretch", flex: 1, marginBottom: 16 }}>
          <svg width="780" height="510" viewBox="0 0 780 510" style={{ overflow: "visible", opacity: leftIn }}>
            {scene.chartTitle && (
              <text x="30" y="44" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
                {scene.chartTitle}
              </text>
            )}
            <line x1="30" y1="440" x2="745" y2="440" stroke={C.ink} strokeWidth="4" />
            {bars.slice(0, 3).map((b, idx) => {
              const tf = toneFill(b.tone, isDark);
              const h = Math.max(80, Math.round((Math.abs(b.value) / maxB) * 345));
              const x = 65 + idx * 235;
              return (
                <g key={b.label}>
                  <rect x={x} y={440 - h} width="175" height={h} rx="16" fill={tf.fill} stroke={tf.stroke} strokeWidth="3.5" />
                  <text x={x + 87} y={418 - h} textAnchor="middle" fontFamily={FONT_MONO} fontSize="42" fontWeight="900" fill={tf.text}>
                    {b.displayValue}
                  </text>
                  <text x={x + 87} y="478" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                    {b.label}
                  </text>
                  {b.sublabel && (
                    <text x={x + 87} y="502" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="800" fill={C.muted}>
                      {b.sublabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          <svg width="880" height="510" viewBox="0 0 880 510" style={{ flex: 1, overflow: "visible" }}>
            <line x1="20" y1="68" x2="20" y2="480" stroke="rgba(20,20,20,0.14)" strokeWidth="2.5" />
            <text x="58" y="44" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.muted}>
              {rs.kicker}
            </text>
            <text x="58" y="138" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill={C.ink}>
              {rs.heroTopValue}
            </text>
            <text x="58" y="172" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.forest}>
              {rs.heroTopSub}
            </text>

            {rs.heroMidValue && midIn > 0.01 && (
              <g opacity={midIn}>
                <line x1="58" y1="214" x2="410" y2="214" stroke="rgba(20,20,20,0.18)" strokeWidth="2" />
                {rs.heroMidKicker && (
                  <text x="58" y="256" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.oxblood}>
                    {rs.heroMidKicker}
                  </text>
                )}
                <text x="58" y="322" fontFamily={FONT_MONO} fontSize="56" fontWeight="900" fill={C.oxblood}>
                  {rs.heroMidValue}
                </text>
                {typeof rs.heroMidRatio === "number" && (
                  <g>
                    <rect x="58" y="346" width="340" height="30" rx="8" fill="rgba(20,20,20,0.1)" stroke={C.ink} strokeWidth="2.5" />
                    <rect x="58" y="346" width={340 * rs.heroMidRatio * midIn} height="30" rx="8" fill={C.oxblood} />
                  </g>
                )}
                {rs.heroMidSub && (
                  <text x="58" y="404" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.ink}>
                    {rs.heroMidSub}
                  </text>
                )}
              </g>
            )}

            {splitIn > 0.01 && (
              <g opacity={splitIn}>
                <line x1="465" y1="440" x2="855" y2="440" stroke={C.ink} strokeWidth="4" />
                <rect x="505" y={440 - 350 * splitIn} width="310" height={topH * splitIn} rx="16" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
                <text x="660" y="192" textAnchor="middle" fontFamily={FONT_MONO} fontSize="50" fontWeight="900" fill="#FFFDF9">
                  {rs.splitTopValue}
                </text>
                <text x="660" y="232" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
                  {rs.splitTopLabel}
                </text>
                <rect x="505" y={440 - botH * splitIn} width="310" height={botH * splitIn} rx="8" fill={C.forest} stroke={C.ink} strokeWidth="3.5" />
                <text x="660" y="421" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FFFDF9">
                  {rs.splitBottomLabel}
                </text>
                <text x="660" y="478" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={C.ink}>
                  {rs.splitFooter}
                </text>
              </g>
            )}
          </svg>
        </div>
        {citation}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 7: step_chain (16:9 3-Step Cause-and-Effect Chain)
  // ---------------------------------------------------------------------------
  if (scene.mode === "step_chain") {
    const steps = scene.steps ?? [];
    return wrapStage(
      <div style={{ width: "100%", maxWidth: 1720, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
        <svg width="1680" height="500" viewBox="0 0 1680 500" style={{ overflow: "visible" }}>
          {steps.slice(0, 3).map((s, idx) => {
            const p = appear(frame, resolveCueFrame(wordTimings, s.word, s.atSec, fps, idx * 4.5), 12);
            if (p <= 0.01) return null;
            const tf = toneFill(s.tone, isDark);
            const x = 60 + idx * 550;
            const isDanger = s.tone === "danger";
            return (
              <g key={s.kicker} opacity={p}>
                {idx > 0 && <line x1={x - 78} y1="250" x2={x - 12} y2="250" stroke={tf.text} strokeWidth="6" />}
                <rect
                  x={x}
                  y="95"
                  width="460"
                  height="310"
                  rx="24"
                  fill={isDanger ? (isDark ? "#7F1D1D" : C.oxblood) : isDark ? "#1B201E" : "#FFFDF9"}
                  stroke={tf.stroke}
                  strokeWidth="3.5"
                />
                <text x={x + 40} y="150" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={isDanger ? "#FACC15" : tf.text}>
                  {s.kicker}
                </text>
                <text x={x + 40} y="226" fontFamily={FONT_MONO} fontSize="54" fontWeight="900" fill={isDark || isDanger ? "#FFFDF9" : C.ink}>
                  {s.value}
                </text>
                {s.title && (
                  <text x={x + 40} y="284" fontFamily={FONT_DISPLAY} fontSize="29" fontWeight="900" fill={isDark || isDanger ? "#F7F3EA" : C.ink}>
                    {s.title}
                  </text>
                )}
                {s.subValue && (
                  <text x={x + 40} y="352" fontFamily={FONT_MONO} fontSize="30" fontWeight="900" fill={tf.text}>
                    {s.subValue}
                  </text>
                )}
                {s.badge && (
                  <g>
                    <rect x={x + 40} y="314" width="380" height="54" rx="12" fill="#141414" />
                    <text x={x + 230} y="348" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
                      {s.badge}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
        {citation}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 8: photo_timeline (Archival Photo + 5-Node Lock-In Track + Penalty)
  // ---------------------------------------------------------------------------
  if (scene.mode === "photo_timeline" && scene.photo) {
    const nodes = scene.timelineNodes ?? [];
    const penIn = scene.penaltyCallout
      ? appear(frame, resolveCueFrame(wordTimings, scene.penaltyCallout.word, scene.penaltyCallout.atSec, fps, 8.0), 12)
      : 0;
    const stepX = nodes.length > 1 ? 730 / (nodes.length - 1) : 180;

    return wrapStage(
      <div style={{ width: "100%", maxWidth: 1700, display: "flex", gap: 46, alignItems: "center" }}>
        <ArchivalPhotoCard
          src={scene.photo.src}
          caption={scene.photo.caption}
          credit={scene.photo.credit}
          width={730}
          height={510}
          tiltDeg={-1.2}
          darkMat={isDark}
          stampText={penIn > 0.1 && scene.photo.flipStampText ? scene.photo.flipStampText : scene.photo.stampText}
          stampTone={penIn > 0.1 ? "danger" : scene.photo.stampTone ?? "forest"}
          progress={appear(frame, 0, 12)}
          durationFrames={durationFrames}
        />
        <svg width="890" height="510" viewBox="0 0 890 510" style={{ flex: 1, overflow: "visible" }}>
          {scene.chartTitle && (
            <text x="40" y="54" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={isDark ? "#FACC15" : C.muted}>
              {scene.chartTitle}
            </text>
          )}
          <line x1="80" y1="165" x2="810" y2="165" stroke={isDark ? "#FFFDF9" : C.ink} strokeWidth="6" />
          {nodes.map((n, idx) => {
            const x = 80 + idx * stepX;
            return (
              <g key={n.label}>
                <circle cx={x} cy="165" r="26" fill={n.locked && penIn > 0.1 ? C.oxblood : C.forest} stroke={C.ink} strokeWidth="4" />
                <text x={x} y="122" textAnchor="middle" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill={isDark ? "#FFFDF9" : C.ink}>
                  {n.label}
                </text>
                <text x={x} y="220" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={isDark ? "rgba(247,243,234,0.72)" : C.muted}>
                  {n.sub}
                </text>
              </g>
            );
          })}
          {penIn > 0.01 && scene.penaltyCallout && (
            <g opacity={penIn}>
              <path d="M 80 245 L 80 272 L 627 272 L 627 245" fill="none" stroke={C.oxblood} strokeWidth="5" />
              <line x1="353" y1="272" x2="353" y2="305" stroke={C.oxblood} strokeWidth="5" />
              <rect x="45" y="305" width="795" height="166" rx="22" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
              <text x="442" y="352" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
                {scene.penaltyCallout.kicker}
              </text>
              <text x="442" y="408" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="900" fill="#FFFDF9">
                {scene.penaltyCallout.headline}
              </text>
              <text x="442" y="446" textAnchor="middle" fontFamily={FONT_MONO} fontSize="19" fontWeight="900" fill="#FACC15">
                {scene.penaltyCallout.sub}
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MODE 9: scorecard (Safe Zone vs Trap Zone Dual Visual Scorecard)
  // ---------------------------------------------------------------------------
  if (scene.mode === "scorecard" && scene.scorecard) {
    const sc = scene.scorecard;
    const leftIn = appear(frame, 4, 12);
    const rightIn = appear(frame, resolveCueFrame(wordTimings, sc.rightWord, sc.rightAtSec, fps, 10.0), 12);

    return wrapStage(
      <svg width="1680" height="495" viewBox="0 0 1680 495" style={{ width: "100%", overflow: "visible" }}>
        <g opacity={leftIn}>
          <rect x="50" y="36" width="750" height="425" rx="26" fill={C.forest} stroke={C.ink} strokeWidth="4" />
          <text x="96" y="94" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
            {sc.leftKicker}
          </text>
          <rect x="96" y="128" width="315" height="136" rx="16" fill="#0B2E22" stroke="#4ADE80" strokeWidth="3" />
          <text x="253" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
            {sc.leftMetricA.value}
          </text>
          <text x="253" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#4ADE80">
            {sc.leftMetricA.sub}
          </text>
          <rect x="438" y="128" width="315" height="136" rx="16" fill="#0B2E22" stroke="#4ADE80" strokeWidth="3" />
          <text x="595" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
            {sc.leftMetricB.value}
          </text>
          <text x="595" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#4ADE80">
            {sc.leftMetricB.sub}
          </text>
          <text x="425" y="336" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
            {sc.leftTitle}
          </text>
          <text x="425" y="388" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#4ADE80">
            {sc.leftFooter}
          </text>
        </g>

        {rightIn > 0.01 && (
          <g opacity={rightIn}>
            <rect x="880" y="36" width="750" height="425" rx="26" fill={C.oxblood} stroke={C.ink} strokeWidth="4" />
            <text x="926" y="94" fontFamily={FONT_MONO} fontSize="20" fontWeight="900" fill="#FACC15">
              {sc.rightKicker}
            </text>
            <rect x="926" y="128" width="315" height="136" rx="16" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3" />
            <text x="1083" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
              {sc.rightMetricA.value}
            </text>
            <text x="1083" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#FACC15">
              {sc.rightMetricA.sub}
            </text>
            <rect x="1268" y="128" width="315" height="136" rx="16" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="3" />
            <text x="1425" y="196" textAnchor="middle" fontFamily={FONT_MONO} fontSize="44" fontWeight="900" fill="#FFFDF9">
              {sc.rightMetricB.value}
            </text>
            <text x="1425" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill="#FACC15">
              {sc.rightMetricB.sub}
            </text>
            <text x="1255" y="336" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill="#FFFDF9">
              {sc.rightTitle}
            </text>
            <text x="1255" y="388" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill="#FACC15">
              {sc.rightFooter}
            </text>
          </g>
        )}
      </svg>
    );
  }

  return wrapStage(<div />);
};
