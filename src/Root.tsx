import React from "react";
import { Composition, Still } from "remotion";
import { ExplainerVideo, ExplainerVideoProps } from "./ExplainerVideo";
import { Thumbnail, ThumbnailProps } from "./Thumbnail";
import {
  VideoProject,
  VideoProjectSchema,
  getFormatDimensions,
  getTotalDurationFrames,
} from "./schema";
import demoProject from "../projects/demo-explainer/project.json";

const DEFAULT_PROJECT: VideoProject = VideoProjectSchema.parse(demoProject);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ExplainerVideo"
        component={ExplainerVideo}
        defaultProps={{ project: DEFAULT_PROJECT } satisfies ExplainerVideoProps}
        fps={DEFAULT_PROJECT.fps}
        width={1920}
        height={1080}
        durationInFrames={getTotalDurationFrames(DEFAULT_PROJECT)}
        calculateMetadata={({ props }) => {
          const parsed = VideoProjectSchema.parse(props.project);
          const { width, height } = getFormatDimensions(
            parsed.format,
            parsed.resolution
          );
          return {
            fps: parsed.fps,
            width,
            height,
            durationInFrames: getTotalDurationFrames(parsed),
            props: { project: parsed },
          };
        }}
      />

      <Still
        id="Thumbnail"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{ project: DEFAULT_PROJECT } satisfies ThumbnailProps}
        calculateMetadata={({ props }) => {
          const parsed = VideoProjectSchema.parse(props.project);
          return {
            width: 1280,
            height: 720,
            props: { project: parsed, variantIndex: props.variantIndex },
          };
        }}
      />
    </>
  );
};
