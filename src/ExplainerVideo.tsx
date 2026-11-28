import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  TransitionPresentation,
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  Scene,
  SfxCue,
  ShotSequenceScene as ShotSequenceSceneType,
  SingleShotScene,
  TransitionType,
  VideoProject,
  WordTiming,
  getSceneDurationFrames,
} from "./schema";
import { ThemePalette, getTheme } from "./themes";
import { Backdrop } from "./components/Backdrop";
import { CaptionBar } from "./components/CaptionBar";
import { TitleScene } from "./components/scenes/TitleScene";
import { KineticTextScene } from "./components/scenes/KineticTextScene";
import { StatCalloutScene } from "./components/scenes/StatCalloutScene";
import { BulletListScene } from "./components/scenes/BulletListScene";
import { BarChartScene } from "./components/scenes/BarChartScene";
import { LineChartScene } from "./components/scenes/LineChartScene";
import { WaterfallScene } from "./components/scenes/WaterfallScene";
import { SplitMediaScene } from "./components/scenes/SplitMediaScene";
import { EditorialStoryScene } from "./components/scenes/EditorialStoryScene";
import { DocumentaryScene } from "./components/scenes/DocumentaryScene";
import { ComparisonScene } from "./components/scenes/ComparisonScene";
import { TimelineScene } from "./components/scenes/TimelineScene";
import { DiagramScene } from "./components/scenes/DiagramScene";
import { MediaScene } from "./components/scenes/MediaScene";
import { QuoteScene } from "./components/scenes/QuoteScene";
import { ClippingScene } from "./components/scenes/ClippingScene";
import { OutroScene } from "./components/scenes/OutroScene";
import { CUSTOM_SCENES } from "./components/custom/registry";

function resolveAudio(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return staticFile(src.replace(/^\/+/, ""));
}

function resolveSfxFrame(
  cue: SfxCue,
  fps: number,
  wordTimings?: WordTiming[]
): number {
  if (cue.word && wordTimings && wordTimings.length > 0) {
    const target = cue.word.toLowerCase().replace(/[^a-z0-9]/g, "");
    const hit = wordTimings.find((w) => {
      const cleaned = w.text.toLowerCase().replace(/[^a-z0-9]/g, "");
      return cleaned === target || cleaned.includes(target);
    });
    if (hit) {
      return Math.max(0, Math.floor(hit.startSec * fps));
    }
  }
  return Math.max(0, Math.floor((cue.atSec ?? 0) * fps));
}

function getTransitionPresentation(
  type: TransitionType
): TransitionPresentation<Record<string, unknown>> {
  switch (type) {
    case "slide-left":
      return slide({ direction: "from-right" }) as TransitionPresentation<
        Record<string, unknown>
      >;
    case "slide-up":
      return slide({ direction: "from-bottom" }) as TransitionPresentation<
        Record<string, unknown>
      >;
    case "wipe":
      return wipe({ direction: "from-left" }) as TransitionPresentation<
        Record<string, unknown>
      >;
    case "fade":
    default:
      return fade() as TransitionPresentation<Record<string, unknown>>;
  }
}

function findWordAfterSec(
  wordTimings: WordTiming[] | undefined,
  phrase: string,
  afterSec: number,
  fps: number
): number | null {
  if (!wordTimings || wordTimings.length === 0) return null;
  const tokens = phrase
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/[^a-z0-9]/g, ""))
    .filter(Boolean);
  if (tokens.length === 0) return null;
  const cleaned = wordTimings.map((w) =>
    w.text.toLowerCase().replace(/[^a-z0-9]/g, "")
  );

  for (let i = 0; i <= cleaned.length - tokens.length; i++) {
    if (wordTimings[i].startSec < afterSec) continue;
    let ok = true;
    for (let j = 0; j < tokens.length; j++) {
      const a = cleaned[i + j];
      const b = tokens[j];
      if (!a || (a !== b && !a.includes(b))) {
        ok = false;
        break;
      }
    }
    if (ok) {
      return Math.max(0, Math.floor(wordTimings[i].startSec * fps));
    }
  }
  return null;
}

const SingleSceneVisual: React.FC<{
  scene: SingleShotScene;
  theme: ThemePalette;
  brandName?: string;
  chapterOverride?: string;
  durationFrames: number;
  wordTimings?: WordTiming[];
}> = ({
  scene,
  theme,
  brandName,
  chapterOverride,
  durationFrames,
  wordTimings,
}) => {
  const effectiveTimings = wordTimings ?? scene.wordTimings;
  const chapter = scene.chapter ?? chapterOverride;

  const isInvertedKinetic =
    scene.type === "kinetic_text" &&
    (scene.tone === "forest" || scene.tone === "ink");
  const showBackdrop =
    scene.type !== "media" &&
    scene.type !== "custom" &&
    scene.type !== "documentary" &&
    !isInvertedKinetic;

  const renderInner = () => {
    switch (scene.type) {
      case "title":
        return <TitleScene scene={scene} theme={theme} />;
      case "kinetic_text":
        return (
          <KineticTextScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "stat_callout":
        return (
          <StatCalloutScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
          />
        );
      case "bullet_list":
        return (
          <BulletListScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "bar_chart":
        return (
          <BarChartScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "line_chart":
        return (
          <LineChartScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "waterfall":
        return (
          <WaterfallScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "split_media":
        return (
          <SplitMediaScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
          />
        );
      case "visual_story":
        return (
          <EditorialStoryScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
          />
        );
      case "documentary":
        return (
          <DocumentaryScene
            scene={scene}
            chapter={chapter}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "comparison":
        return (
          <ComparisonScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "timeline":
        return <TimelineScene scene={scene} theme={theme} />;
      case "diagram":
        return <DiagramScene scene={scene} theme={theme} />;
      case "media":
        return (
          <MediaScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
          />
        );
      case "quote":
        return (
          <QuoteScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
          />
        );
      case "clipping":
        return (
          <ClippingScene
            scene={scene}
            theme={theme}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      case "outro":
        return <OutroScene scene={scene} theme={theme} />;
      case "custom": {
        const CustomComp = CUSTOM_SCENES[scene.componentId];
        if (!CustomComp) {
          throw new Error(
            `Unknown custom scene componentId: ${scene.componentId}`
          );
        }
        return (
          <CustomComp
            data={scene.data}
            durationFrames={durationFrames}
            wordTimings={effectiveTimings}
          />
        );
      }
    }
  };

  return (
    <AbsoluteFill>
      {showBackdrop && (
        <Backdrop theme={theme} chapter={chapter} brandName={brandName} />
      )}
      {renderInner()}
    </AbsoluteFill>
  );
};

const ShotSequenceVisual: React.FC<{
  scene: ShotSequenceSceneType;
  theme: ThemePalette;
  brandName?: string;
  durationFrames: number;
}> = ({ scene, theme, brandName, durationFrames }) => {
  const { fps } = useVideoConfig();
  const shots = scene.shots;

  const shotPlan = useMemo(() => {
    const starts: number[] = [];
    let prevStartSec = 0;

    shots.forEach((shot, idx) => {
      if (idx === 0) {
        starts.push(0);
        return;
      }
      let startF: number | null = null;
      if (shot.word && scene.wordTimings && scene.wordTimings.length > 0) {
        startF = findWordAfterSec(
          scene.wordTimings,
          shot.word,
          prevStartSec + 0.6,
          fps
        );
      }
      if (startF === null && typeof shot.atSec === "number") {
        startF = Math.round(shot.atSec * fps);
      }
      if (startF === null) {
        startF = Math.round((idx / shots.length) * durationFrames);
      }
      const minStart = starts[idx - 1] + Math.round(fps * 1.1);
      const maxStart = Math.max(
        minStart,
        durationFrames - Math.round(fps * 0.9 * (shots.length - idx))
      );
      const clamped = Math.max(minStart, Math.min(maxStart, startF));
      starts.push(clamped);
      prevStartSec = clamped / fps;
    });

    const shotTransFrames = Math.max(6, Math.round(fps * 0.28));
    const baseDurs = shots.map((_, idx) => {
      const startFrame = starts[idx];
      const endFrame =
        idx < shots.length - 1 ? starts[idx + 1] : durationFrames;
      return Math.max(12, endFrame - startFrame);
    });

    const transBefore = shots.map((shot, idx) => {
      if (idx === 0 || shot.transition === "cut") return 0;
      return Math.min(
        shotTransFrames,
        Math.floor(baseDurs[idx - 1] / 3),
        Math.floor(baseDurs[idx] / 3)
      );
    });

    return shots.map((shot, idx) => {
      const startFrame = starts[idx];
      const endFrame =
        idx < shots.length - 1 ? starts[idx + 1] : durationFrames;
      const baseDur = baseDurs[idx];
      const nextTrans = transBefore[idx + 1] ?? 0;
      const inTrans = transBefore[idx];

      // Slice & rebase wordTimings for this child shot so inner highlights/zooms stay word-synced
      const startSec = startFrame / fps;
      const endSec = (endFrame + nextTrans) / fps;
      const rebasedTimings: WordTiming[] | undefined = scene.wordTimings
        ? scene.wordTimings
            .filter((w) => w.endSec > startSec && w.startSec < endSec)
            .map((w) => ({
              text: w.text,
              startSec: Math.max(0, w.startSec - startSec),
              endSec: Math.max(0, w.endSec - startSec),
            }))
        : undefined;

      return {
        shot,
        startFrame,
        seqDur: baseDur + nextTrans,
        inTrans,
        rebasedTimings,
      };
    });
  }, [shots, scene.wordTimings, durationFrames, fps]);

  return (
    <TransitionSeries>
      {shotPlan.map((entry, idx) => {
        const transType =
          entry.shot.transition === "cut"
            ? "none"
            : (entry.shot.transition ?? "fade");
        return (
          <React.Fragment key={`${scene.id}-shot-${idx}`}>
            {idx > 0 && entry.inTrans > 0 && transType !== "none" && (
              <TransitionSeries.Transition
                presentation={getTransitionPresentation(transType)}
                timing={linearTiming({ durationInFrames: entry.inTrans })}
              />
            )}
            <TransitionSeries.Sequence durationInFrames={entry.seqDur}>
              <SingleSceneVisual
                scene={entry.shot.scene}
                theme={theme}
                brandName={brandName}
                chapterOverride={scene.chapter}
                durationFrames={entry.seqDur}
                wordTimings={entry.rebasedTimings}
              />
            </TransitionSeries.Sequence>
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  );
};

const SceneRenderer: React.FC<{
  scene: Scene;
  theme: ThemePalette;
  brandName?: string;
  durationFrames: number;
  showCaptionsByDefault: boolean;
}> = ({ scene, theme, brandName, durationFrames, showCaptionsByDefault }) => {
  const { fps } = useVideoConfig();
  const showCaption =
    (scene.showCaption ?? showCaptionsByDefault) &&
    Boolean(scene.narration) &&
    scene.type !== "title" &&
    scene.type !== "outro";

  return (
    <AbsoluteFill>
      {scene.type === "shot_sequence" ? (
        <ShotSequenceVisual
          scene={scene}
          theme={theme}
          brandName={brandName}
          durationFrames={durationFrames}
        />
      ) : (
        <SingleSceneVisual
          scene={scene}
          theme={theme}
          brandName={brandName}
          durationFrames={durationFrames}
          wordTimings={scene.wordTimings}
        />
      )}
      {showCaption && scene.narration && (
        <CaptionBar
          text={scene.narration}
          wordTimings={scene.wordTimings}
          theme={theme}
          durationFrames={durationFrames}
        />
      )}
      {scene.audioFile && <Audio src={resolveAudio(scene.audioFile)} />}
      {scene.sfxCues?.map((cue, idx) => {
        const cueFrame = resolveSfxFrame(cue, fps, scene.wordTimings);
        if (cueFrame >= durationFrames) return null;
        return (
          <Sequence
            key={`sfx-${idx}`}
            from={cueFrame}
            durationInFrames={Math.min(Math.round(fps * 1.2), durationFrames - cueFrame)}
          >
            <Audio
              src={staticFile(`sfx/${cue.sound}.wav`)}
              volume={cue.volume ?? 0.42}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export type ExplainerVideoProps = {
  project: VideoProject;
};

export const ExplainerVideo: React.FC<ExplainerVideoProps> = ({ project }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const theme = getTheme(project.theme);
  const tFrames = project.transitionFrames ?? 14;
  const progressPct = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);

  // Precompute exact scene timelines for chapter ticks, transition whooshes, and music auto-ducking
  const timelineMeta = useMemo(() => {
    const entries: {
      id: string;
      chapter?: string;
      startFrame: number;
      endFrame: number;
      hasTransition: boolean;
      hasAudio: boolean;
      speechStart: number;
      speechEnd: number;
      musicMood?: string;
      sceneMusicFile?: string;
    }[] = [];

    let cursor = 0;
    project.scenes.forEach((scene, idx) => {
      const sceneFrames = getSceneDurationFrames(scene, fps);
      const hasTransition = idx > 0 && scene.transition !== "none" && tFrames > 0;
      const actualTransition = hasTransition
        ? Math.min(tFrames, Math.floor(sceneFrames / 3))
        : 0;
      const startFrame = Math.max(0, cursor - actualTransition);
      const endFrame = startFrame + sceneFrames;
      cursor = endFrame;

      const speechStart =
        scene.wordTimings && scene.wordTimings.length > 0
          ? startFrame + Math.floor(scene.wordTimings[0].startSec * fps)
          : startFrame;
      const speechEnd =
        scene.wordTimings && scene.wordTimings.length > 0
          ? startFrame +
            Math.ceil(scene.wordTimings[scene.wordTimings.length - 1].endSec * fps)
          : endFrame - Math.min(12, Math.floor(sceneFrames * 0.1));

      entries.push({
        id: scene.id,
        chapter: scene.chapter,
        startFrame,
        endFrame,
        hasTransition,
        hasAudio: Boolean(scene.audioFile),
        speechStart,
        speechEnd,
        musicMood: scene.musicMood,
        sceneMusicFile: scene.musicFile,
      });
    });

    // Unique chapter boundary percentages for segmented progress rail
    const chapterMarkers: number[] = [];
    let lastChapter: string | undefined;
    for (const e of entries) {
      if (e.chapter && e.chapter !== lastChapter) {
        if (lastChapter !== undefined && e.startFrame > 0) {
          chapterMarkers.push((e.startFrame / Math.max(1, durationInFrames)) * 100);
        }
        lastChapter = e.chapter;
      }
    }

    // Build contiguous music mood segments when scenes specify musicMood or musicFile
    const moodMap: Record<string, string> = {
      curious: "music/curious-desk.mp3",
      tension: "music/tension-wire.mp3",
      resolve: "music/warm-resolve.mp3",
      ...(project.musicMoodFiles ?? {}),
    };
    const hasSceneMusicOverrides = entries.some(
      (e) => e.musicMood !== undefined || Boolean(e.sceneMusicFile)
    );

    const musicSegments: {
      track: string | null;
      startFrame: number;
      endFrame: number;
    }[] = [];

    if (hasSceneMusicOverrides) {
      let activeTrack: string | null = project.musicFile ?? moodMap.curious;
      for (const e of entries) {
        if (e.sceneMusicFile) {
          activeTrack = e.sceneMusicFile;
        } else if (e.musicMood === "none") {
          activeTrack = null;
        } else if (e.musicMood && moodMap[e.musicMood]) {
          activeTrack = moodMap[e.musicMood];
        }

        const prev = musicSegments[musicSegments.length - 1];
        if (prev && prev.track === activeTrack) {
          prev.endFrame = e.endFrame;
        } else {
          musicSegments.push({
            track: activeTrack,
            startFrame: prev ? prev.endFrame : 0,
            endFrame: e.endFrame,
          });
        }
      }
      if (musicSegments.length > 0) {
        musicSegments[musicSegments.length - 1].endFrame = Math.max(
          musicSegments[musicSegments.length - 1].endFrame,
          durationInFrames
        );
      }
    }

    return { entries, chapterMarkers, hasSceneMusicOverrides, musicSegments };
  }, [
    project.scenes,
    project.musicFile,
    project.musicMoodFiles,
    fps,
    tFrames,
    durationInFrames,
  ]);

  const baseMusicVol = project.musicVolume ?? 0.18;
  const duckMusicVol = project.musicDuckVolume ?? 0.065;
  const fadeRamp = Math.max(8, Math.round(fps * 0.35));
  const moodCrossfade = Math.max(12, Math.round(fps * 0.8));

  const getMusicVolume = (f: number): number => {
    // Smooth intro/outro fades
    const introFade = Math.min(1, f / Math.max(1, fps * 0.6));
    const outroFade = Math.min(
      1,
      Math.max(0, (durationInFrames - f) / Math.max(1, fps * 1.2))
    );
    const edgeFactor = Math.min(introFade, outroFade);

    // Compute smooth ducking factor whenever a voiceover track is actively speaking
    let duckAmount = 0;
    for (const e of timelineMeta.entries) {
      if (!e.hasAudio) continue;
      if (f >= e.speechStart - fadeRamp && f <= e.speechEnd + fadeRamp) {
        if (f < e.speechStart) {
          duckAmount = Math.max(duckAmount, (f - (e.speechStart - fadeRamp)) / fadeRamp);
        } else if (f > e.speechEnd) {
          duckAmount = Math.max(duckAmount, (e.speechEnd + fadeRamp - f) / fadeRamp);
        } else {
          duckAmount = 1;
          break;
        }
      }
    }

    const vol = baseMusicVol + (duckMusicVol - baseMusicVol) * duckAmount;
    return vol * edgeFactor;
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        fontFamily: theme.fontBody,
      }}
    >
      <TransitionSeries>
        {project.scenes.map((scene, idx) => {
          const sceneFrames = getSceneDurationFrames(scene, fps);
          const hasTransition = idx > 0 && scene.transition !== "none" && tFrames > 0;
          const actualTransition = Math.min(tFrames, Math.floor(sceneFrames / 3));

          return (
            <React.Fragment key={scene.id}>
              {hasTransition && (
                <TransitionSeries.Transition
                  presentation={getTransitionPresentation(scene.transition ?? "fade")}
                  timing={linearTiming({ durationInFrames: actualTransition })}
                />
              )}
              <TransitionSeries.Sequence durationInFrames={sceneFrames}>
                <SceneRenderer
                  scene={scene}
                  theme={theme}
                  brandName={project.brandName}
                  durationFrames={sceneFrames}
                  showCaptionsByDefault={project.showCaptionsByDefault ?? true}
                />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* Automatic subtle transition whooshes */}
      {project.enableTransitionSfx &&
        timelineMeta.entries
          .filter((e) => e.hasTransition)
          .map((e) => (
            <Sequence
              key={`whoosh-${e.id}`}
              from={Math.max(0, e.startFrame - 3)}
              durationInFrames={Math.round(fps * 0.6)}
            >
              <Audio
                src={staticFile("sfx/whoosh.wav")}
                volume={project.transitionSfxVolume ?? 0.28}
              />
            </Sequence>
          ))}

      {/* Global segmented chapter progress bar */}
      {project.showProgressBar && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            backgroundColor: theme.surfaceBorder,
            zIndex: 100,
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSecondary})`,
            }}
          />
          {project.showChapterBar !== false &&
            timelineMeta.chapterMarkers.map((pct, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${pct}%`,
                  width: 3,
                  backgroundColor: theme.bg,
                  zIndex: 101,
                }}
              />
            ))}
        </div>
      )}

      {/* Background music bed: dynamic V2 multi-mood stems with crossfades, or single-stem fallback */}
      {timelineMeta.hasSceneMusicOverrides
        ? timelineMeta.musicSegments.map((seg, idx) => {
            if (!seg.track) return null;
            const segFrom = idx === 0 ? 0 : Math.max(0, seg.startFrame - moodCrossfade);
            const isLast = idx === timelineMeta.musicSegments.length - 1;
            const segEnd = isLast
              ? durationInFrames
              : Math.min(durationInFrames, seg.endFrame + moodCrossfade);
            const segDur = Math.max(1, segEnd - segFrom);
            return (
              <Sequence key={`music-seg-${idx}`} from={segFrom} durationInFrames={segDur}>
                <Audio
                  src={resolveAudio(seg.track)}
                  loop
                  volume={(localF) => {
                    const globalF = segFrom + localF;
                    let fade = 1;
                    if (idx > 0) {
                      fade = Math.min(fade, localF / Math.max(1, moodCrossfade * 2));
                    }
                    if (!isLast) {
                      fade = Math.min(
                        fade,
                        Math.max(0, (segDur - localF) / Math.max(1, moodCrossfade * 2))
                      );
                    }
                    return getMusicVolume(globalF) * fade;
                  }}
                />
              </Sequence>
            );
          })
        : project.musicFile && (
            <Audio
              src={resolveAudio(project.musicFile)}
              volume={getMusicVolume}
              loop
            />
          )}
    </AbsoluteFill>
  );
};
