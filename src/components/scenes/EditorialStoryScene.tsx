import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VisualStoryScene as VisualStorySceneType } from "../../schema";
import { ThemePalette } from "../../themes";
import { EditorialIcon, EditorialIconId } from "../assets/EditorialIcons";
import {
  EditorialStamp,
  MapHubId,
  NewspaperHeadlineCard,
  ReceiptBreakdown,
  SecFilingCallout,
  StickerCutout,
  WorldTradeMap,
} from "../assets/EditorialProps";
import {
  EuropeHubId,
  EuropeUkMap,
  WhiteboardProp,
} from "../assets/RegionalMaps";
import {
  CharacterMood,
  EditorialCharacter,
  EditorialCharacterId,
} from "../assets/EditorialCharacters";
import { resolveAssetPath } from "../assets/catalog";
import { getActiveStepIndex, getPacedStartFrame } from "../../utils/beats";

interface Props {
  scene: VisualStorySceneType;
  theme: ThemePalette;
  durationFrames: number;
}

function resolveImgSrc(idOrPath: string): string {
  const mapped = resolveAssetPath(idOrPath);
  if (/^https?:\/\//i.test(mapped) || mapped.startsWith("data:")) return mapped;
  return staticFile(mapped.replace(/^\/+/, ""));
}

/**
 * Rich, non-chart editorial storytelling scene powered by the MARGINAL. Asset Bank.
 * Supports 8 broadcast-grade visual modes across both 16:9 and 9:16:
 * - illustration: Economist-style editorial artwork + takeaways + optional icon sticker & stamp
 * - world_map: Animated 14-hub global trade & capital flow map
 * - europe_map: Animated 13-hub UK & Europe focus map with highlightable countries
 * - newspaper: Broadsheet headline clipping with animated highlighter sweep
 * - sec_filing: Official SEC 10-K / HMRC / Treasury filing callout card
 * - receipt: Animated thermal receipt / payslip breakdown
 * - sticker_board: Vox-style animated paper cutout collage using the 40-icon editorial library
 * - character_stage: 1–3 animated editorial characters with speech/thought bubbles & optional whiteboard easel
 */
export const EditorialStoryScene: React.FC<Props> = ({
  scene,
  theme,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const progress = Math.min(1, frame / Math.max(1, durationFrames));
  const headIn = spring({ frame, fps, config: { damping: 16 } });

  const renderHeader = (compact = false) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: compact ? 8 : 12,
        opacity: headIn,
        transform: `translateY(${interpolate(headIn, [0, 1], [18, 0])}px)`,
      }}
    >
      {scene.kicker && (
        <div
          style={{
            fontFamily: theme.fontMono,
            fontSize: isVertical ? 19 : 18,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: theme.accent,
          }}
        >
          {scene.kicker}
        </div>
      )}
      <h2
        style={{
          margin: 0,
          fontFamily: theme.fontDisplay,
          fontSize: isVertical
            ? compact
              ? 44
              : 48
            : compact
              ? 46
              : 54,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          color: theme.text,
        }}
      >
        {scene.heading}
      </h2>
      {scene.subheading && (
        <p
          style={{
            margin: 0,
            fontFamily: theme.fontBody,
            fontSize: isVertical ? 24 : 23,
            lineHeight: 1.4,
            color: theme.textMuted,
          }}
        >
          {scene.subheading}
        </p>
      )}
    </div>
  );

  const renderPoints = (points?: string[]) => {
    if (!points || points.length === 0) return null;
    const starts = points.map((_, idx) =>
      getPacedStartFrame(idx, points.length, durationFrames, 14, 0.34)
    );
    const activeIdx = getActiveStepIndex(frame, starts);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 8 }}>
        {points.map((pt, idx) => {
          const anim = spring({
            frame: Math.max(0, frame - starts[idx]),
            fps,
            config: { damping: 16 },
          });
          const isActive = idx === activeIdx;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                padding: isVertical ? "14px 18px" : "16px 20px",
                borderRadius: 16,
                backgroundColor: isActive ? theme.accentSoft : theme.surface,
                border: `1.5px solid ${isActive ? theme.accent : theme.surfaceBorder}`,
                opacity: anim,
                transform: `translateX(${interpolate(anim, [0, 1], [22, 0])}px)`,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: isActive ? theme.accent : theme.accentSecondary,
                  marginTop: 10,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: theme.fontBody,
                  fontSize: isVertical ? 25 : 23,
                  lineHeight: 1.38,
                  color: theme.text,
                  fontWeight: 600,
                }}
              >
                {pt}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderStampOverlay = (position: "top-right" | "bottom-right" = "top-right") => {
    if (!scene.stamp) return null;
    return (
      <div
        style={{
          position: "absolute",
          ...(position === "bottom-right"
            ? { bottom: isVertical ? -14 : -18, right: isVertical ? 8 : -8 }
            : { top: isVertical ? 24 : 26, right: isVertical ? 24 : 28 }),
          zIndex: 12,
        }}
      >
        <EditorialStamp
          text={scene.stamp.text}
          tone={scene.stamp.tone ?? "danger"}
          angle={scene.stamp.angle ?? -9}
          delayFrames={scene.stamp.delayFrames ?? 22}
          theme={theme}
          size={isVertical ? "sm" : "md"}
        />
      </div>
    );
  };

  // --- MODE 1: WORLD TRADE & CAPITAL FLOW MAP ---
  if (scene.mode === "world_map" && scene.map) {
    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: isVertical ? "135px 44px 200px" : "92px 92px 110px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 24 : 22,
            width: "100%",
            maxWidth: 1680,
            margin: "0 auto",
            position: "relative",
          }}
        >
          {renderHeader(true)}
          <div style={{ position: "relative", width: "100%" }}>
            <WorldTradeMap
              hubs={scene.map.hubs as MapHubId[] | undefined}
              arcs={scene.map.arcs?.map((a) => ({
                from: a.from as MapHubId,
                to: a.to as MapHubId,
                label: a.label,
                color: a.color,
              }))}
              caption={scene.map.caption ?? scene.source}
              theme={theme}
              delayFrames={6}
              width={isVertical ? 992 : 1640}
              height={isVertical ? 560 : 620}
            />
            {renderStampOverlay()}
          </div>
          {renderPoints(scene.points)}
        </div>
      </AbsoluteFill>
    );
  }

  // --- MODE 1B: REGIONAL UK & EUROPE FOCUS MAP ---
  if (scene.mode === "europe_map" && scene.europeMap) {
    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: isVertical ? "135px 44px 200px" : "86px 92px 104px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 24 : 20,
            width: "100%",
            maxWidth: 1680,
            margin: "0 auto",
            position: "relative",
          }}
        >
          {renderHeader(true)}
          <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
            <EuropeUkMap
              hubs={scene.europeMap.hubs as EuropeHubId[] | undefined}
              highlightCountries={scene.europeMap.highlightCountries}
              arcs={scene.europeMap.arcs?.map((a) => ({
                from: a.from as EuropeHubId,
                to: a.to as EuropeHubId,
                label: a.label,
                color: a.color,
              }))}
              caption={scene.europeMap.caption ?? scene.source}
              theme={theme}
              delayFrames={6}
              width={isVertical ? 992 : 1480}
              height={isVertical ? 615 : 640}
            />
            {renderStampOverlay()}
          </div>
          {renderPoints(scene.points)}
        </div>
      </AbsoluteFill>
    );
  }

  // --- MODE 1C: ANIMATED EDITORIAL CHARACTER STAGE ---
  if (scene.mode === "character_stage" && scene.characters && scene.characters.length > 0) {
    const hasWhiteboard = Boolean(scene.whiteboard);
    const charCount = scene.characters.length;

    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: isVertical ? "135px 44px 210px" : "90px 92px 110px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 28 : 26,
            width: "100%",
            maxWidth: 1660,
            margin: "0 auto",
            position: "relative",
          }}
        >
          {renderHeader(true)}

          <div
            style={{
              display: "flex",
              flexDirection: isVertical && hasWhiteboard ? "column" : "row",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: isVertical ? 24 : hasWhiteboard ? 48 : 56,
              padding: isVertical ? "28px 18px 22px" : "36px 42px 26px",
              borderRadius: 24,
              backgroundColor: theme.isDark ? "rgba(19,26,38,0.65)" : "#FFFDF8",
              border: `2px solid ${theme.surfaceBorder}`,
              boxShadow: theme.isDark
                ? "0 20px 50px rgba(0,0,0,0.45)"
                : "0 18px 44px rgba(15,61,46,0.09)",
              position: "relative",
              minHeight: isVertical ? 540 : 520,
            }}
          >
            {scene.characters.map((ch, idx) => (
              <React.Fragment key={`${ch.id}-${idx}`}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                  }}
                >
                  <EditorialCharacter
                    id={ch.id as EditorialCharacterId}
                    mood={(ch.mood ?? "neutral") as CharacterMood}
                    facing={ch.facing ?? (idx === 0 ? "right" : "left")}
                    size={
                      isVertical
                        ? charCount === 1
                          ? 270
                          : 210
                        : hasWhiteboard
                          ? 310
                          : charCount === 2
                            ? 330
                            : 280
                    }
                    theme={theme}
                    speechBubble={ch.speechBubble}
                    thoughtBubble={ch.thoughtBubble}
                    bubbleTone={ch.bubbleTone ?? "paper"}
                    label={ch.label}
                    delayFrames={ch.delayFrames ?? 6 + idx * 12}
                  />
                </div>

                {scene.vsLabel && idx === 0 && charCount === 2 && !hasWhiteboard && (
                  <div
                    style={{
                      alignSelf: "center",
                      padding: "12px 22px",
                      borderRadius: 999,
                      backgroundColor: theme.accent,
                      color: "#F7F3EA",
                      fontFamily: theme.fontMono,
                      fontSize: isVertical ? 22 : 24,
                      fontWeight: 900,
                      letterSpacing: "0.08em",
                      boxShadow: "0 8px 20px rgba(15, 61, 46, 0.22)",
                    }}
                  >
                    {scene.vsLabel}
                  </div>
                )}
              </React.Fragment>
            ))}

            {scene.whiteboard && (
              <div
                style={{
                  flex: 1,
                  width: isVertical ? "100%" : undefined,
                  maxWidth: isVertical ? "100%" : 780,
                  alignSelf: "center",
                }}
              >
                <WhiteboardProp
                  title={scene.whiteboard.title}
                  equation={scene.whiteboard.equation}
                  bullets={scene.whiteboard.bullets}
                  highlightNote={scene.whiteboard.highlightNote}
                  theme={theme}
                  delayFrames={10}
                  width="100%"
                />
              </div>
            )}

            {renderStampOverlay("top-right")}
          </div>

          {renderPoints(scene.points)}
          {scene.source && (
            <div
              style={{
                textAlign: "right",
                fontFamily: theme.fontMono,
                fontSize: 16,
                color: theme.textMuted,
              }}
            >
              Source: {scene.source}
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  // --- MODE 2: VOX-STYLE STICKER COLLAGE BOARD ---
  if (scene.mode === "sticker_board" && scene.stickers) {
    return (
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: isVertical ? "135px 48px 210px" : "96px 96px 120px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 34 : 40,
            width: "100%",
            maxWidth: 1640,
            margin: "0 auto",
            position: "relative",
          }}
        >
          {renderHeader(true)}
          <div
            style={{
              display: "flex",
              flexDirection: isVertical ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
              gap: isVertical ? 26 : 30,
              flexWrap: "wrap",
              position: "relative",
            }}
          >
            {scene.stickers.map((st, idx) => {
              const showArrow =
                scene.connectStickers && idx < (scene.stickers?.length ?? 0) - 1;
              const arrowAnim = spring({
                frame: Math.max(0, frame - 16 - idx * 10),
                fps,
                config: { damping: 16 },
              });
              return (
                <React.Fragment key={`${st.icon}-${idx}`}>
                  <div style={{ flex: isVertical ? undefined : "1 1 260px", maxWidth: isVertical ? 680 : 380, width: isVertical ? "100%" : undefined }}>
                    <StickerCutout
                      label={st.label}
                      badge={st.badge}
                      tiltDeg={st.tiltDeg ?? (idx % 2 === 0 ? -1.4 : 1.4)}
                      delayFrames={8 + idx * 10}
                      theme={theme}
                      padding={isVertical ? 22 : 28}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: isVertical ? "row" : "column",
                          alignItems: "center",
                          gap: 16,
                          textAlign: isVertical ? "left" : "center",
                        }}
                      >
                        <EditorialIcon
                          id={st.icon as EditorialIconId}
                          size={isVertical ? 94 : 126}
                          theme={theme}
                        />
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <div
                            style={{
                              fontFamily: theme.fontDisplay,
                              fontSize: isVertical ? 30 : 28,
                              fontWeight: 800,
                              color: theme.text,
                              lineHeight: 1.15,
                            }}
                          >
                            {st.title}
                          </div>
                          {st.detail && (
                            <div
                              style={{
                                fontFamily: theme.fontBody,
                                fontSize: isVertical ? 22 : 20,
                                color: theme.textMuted,
                                lineHeight: 1.35,
                              }}
                            >
                              {st.detail}
                            </div>
                          )}
                        </div>
                      </div>
                    </StickerCutout>
                  </div>

                  {showArrow && (
                    <div
                      style={{
                        opacity: arrowAnim,
                        transform: `scale(${interpolate(arrowAnim, [0, 1], [0.6, 1])}) rotate(${isVertical ? 90 : 0}deg)`,
                        color: theme.accentSecondary,
                        fontFamily: theme.fontMono,
                        fontSize: 44,
                        fontWeight: 900,
                        flexShrink: 0,
                      }}
                    >
                      →
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          {scene.stamp && (
            <div style={{ alignSelf: "center", marginTop: 4 }}>
              <EditorialStamp
                text={scene.stamp.text}
                tone={scene.stamp.tone ?? "accent"}
                angle={scene.stamp.angle ?? -4}
                delayFrames={scene.stamp.delayFrames ?? 34}
                theme={theme}
                size="md"
              />
            </div>
          )}
          {scene.source && (
            <div
              style={{
                textAlign: "right",
                fontFamily: theme.fontMono,
                fontSize: 17,
                color: theme.textMuted,
              }}
            >
              Source: {scene.source}
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  // --- SPLIT MODES: ILLUSTRATION / NEWSPAPER / SEC FILING / RECEIPT ---
  const renderPrimaryVisual = () => {
    if (scene.mode === "newspaper" && scene.newspaper) {
      return (
        <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
          <NewspaperHeadlineCard
            publication={scene.newspaper.publication}
            date={scene.newspaper.date}
            headline={scene.newspaper.headline}
            highlightText={scene.newspaper.highlightText}
            subhead={scene.newspaper.subhead}
            theme={theme}
            delayFrames={4}
            tiltDeg={-1.1}
            width="100%"
          />
          {renderStampOverlay()}
        </div>
      );
    }

    if (scene.mode === "sec_filing" && scene.secFiling) {
      return (
        <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
          <SecFilingCallout
            docType={scene.secFiling.docType}
            entity={scene.secFiling.entity}
            filingDate={scene.secFiling.filingDate}
            excerptTitle={scene.secFiling.excerptTitle}
            metricLabel={scene.secFiling.metricLabel}
            metricValue={scene.secFiling.metricValue}
            note={scene.secFiling.note}
            theme={theme}
            delayFrames={4}
            width="100%"
          />
          {renderStampOverlay()}
        </div>
      );
    }

    if (scene.mode === "receipt" && scene.receipt) {
      return (
        <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
          <ReceiptBreakdown
            merchant={scene.receipt.merchant}
            subtitle={scene.receipt.subtitle}
            items={scene.receipt.items}
            totalLabel={scene.receipt.totalLabel}
            totalAmount={scene.receipt.totalAmount}
            footnote={scene.receipt.footnote}
            theme={theme}
            delayFrames={4}
            width={isVertical ? "92%" : "90%"}
          />
          {renderStampOverlay("bottom-right")}
        </div>
      );
    }

    // Default: Editorial Illustration with subtle Ken Burns + archival print mat
    const artAnim = spring({ frame, fps, config: { damping: 16 } });
    const zoom = interpolate(progress, [0, 1], [1.0, 1.07]);
    const panX = interpolate(progress, [0, 1], [0, -10]);
    const artSrc = scene.asset ? resolveImgSrc(scene.asset) : "";

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          opacity: artAnim,
          transform: `scale(${interpolate(artAnim, [0, 1], [0.95, 1])})`,
        }}
      >
        <div
          style={{
            padding: 16,
            borderRadius: 24,
            backgroundColor: theme.isDark ? "#131A26" : "#FFFDF8",
            border: `2px solid ${theme.surfaceBorder}`,
            boxShadow: theme.isDark
              ? "0 22px 52px rgba(0,0,0,0.5)"
              : "0 20px 48px rgba(15, 61, 46, 0.14)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: isVertical ? 540 : 600,
              borderRadius: 14,
              overflow: "hidden",
              position: "relative",
              backgroundColor: theme.bgSecondary,
            }}
          >
            {artSrc && (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  transform: `scale(${zoom}) translateX(${panX}px)`,
                }}
              >
                <Img
                  src={artSrc}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            )}
            {scene.statValue && (
              <div
                style={{
                  position: "absolute",
                  bottom: 18,
                  left: 18,
                  right: 18,
                  padding: "16px 22px",
                  borderRadius: 14,
                  backgroundColor: "rgba(15, 61, 46, 0.92)",
                  borderLeft: `6px solid ${theme.accentSecondary}`,
                  color: "#F7F3EA",
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FDE68A",
                    lineHeight: 1.05,
                  }}
                >
                  {scene.statValue}
                </div>
                {scene.statLabel && (
                  <div style={{ fontSize: 19, color: "#F7F3EA", marginTop: 4, fontWeight: 600 }}>
                    {scene.statLabel}
                  </div>
                )}
              </div>
            )}
          </div>
          {scene.assetCaption && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 6px 2px",
                fontFamily: theme.fontMono,
                fontSize: 15,
                color: theme.textMuted,
              }}
            >
              <span>{scene.assetCaption}</span>
              {!scene.badgeIcon && <span>MARGINAL. ARCHIVE</span>}
            </div>
          )}
        </div>

        {scene.badgeIcon && (
          <div
            style={{
              position: "absolute",
              bottom: -24,
              right: -18,
              zIndex: 10,
            }}
          >
            <StickerCutout tiltDeg={4} delayFrames={14} theme={theme} padding={14}>
              <EditorialIcon
                id={scene.badgeIcon as EditorialIconId}
                size={76}
                theme={theme}
              />
            </StickerCutout>
          </div>
        )}

        {renderStampOverlay()}
      </div>
    );
  };

  const visualCol = (
    <div style={{ flex: isVertical ? undefined : 1.08, width: "100%" }}>
      {renderPrimaryVisual()}
    </div>
  );

  const textCol = (
    <div
      style={{
        flex: 1,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 18,
      }}
    >
      {renderHeader(false)}
      {renderPoints(scene.points)}
      {scene.source && (
        <div
          style={{
            marginTop: 6,
            fontFamily: theme.fontMono,
            fontSize: 16,
            color: theme.textMuted,
          }}
        >
          Source: {scene.source}
        </div>
      )}
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: isVertical ? "135px 48px 210px" : "96px 98px 115px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          gap: isVertical ? 32 : 54,
          width: "100%",
          maxWidth: 1660,
          margin: "0 auto",
        }}
      >
        {scene.mediaSide === "right" && !isVertical ? (
          <>
            {textCol}
            {visualCol}
          </>
        ) : (
          <>
            {visualCol}
            {textCol}
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
