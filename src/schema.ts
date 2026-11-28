import { z } from "zod";

export const ThemeNameSchema = z.enum([
  "editorial-dark",
  "vox-paper",
  "tech-neon",
  "marginal",
  "history-parchment",
  "star-wars-holocron",
]);
export type ThemeName = z.infer<typeof ThemeNameSchema>;

export const FormatSchema = z.enum(["16:9", "9:16"]);
export type VideoFormat = z.infer<typeof FormatSchema>;

export const TransitionTypeSchema = z.enum([
  "fade",
  "slide-left",
  "slide-up",
  "wipe",
  "none",
]);
export type TransitionType = z.infer<typeof TransitionTypeSchema>;

export const WordTimingSchema = z.object({
  text: z.string(),
  startSec: z.number(),
  endSec: z.number(),
});
export type WordTiming = z.infer<typeof WordTimingSchema>;

export const SfxNameSchema = z.enum([
  "whoosh",
  "pop",
  "tick",
  "thud",
  "chime",
  "cash",
  "paper",
  "marker",
  "shutter",
  "stamp",
  "riser",
]);
export type SfxName = z.infer<typeof SfxNameSchema>;

export const SfxCueSchema = z.object({
  sound: SfxNameSchema,
  atSec: z.number().nonnegative().optional(),
  word: z.string().optional(),
  volume: z.number().min(0).max(1).optional().default(0.42),
});
export type SfxCue = z.infer<typeof SfxCueSchema>;

export const MusicMoodSchema = z.enum([
  "curious",
  "tension",
  "resolve",
  "none",
]);
export type MusicMood = z.infer<typeof MusicMoodSchema>;

const BaseSceneSchema = z.object({
  id: z.string(),
  chapter: z.string().optional(),
  subPromise: z.string().optional(),
  subPayoff: z.string().optional(),
  narration: z.string().optional(),
  spokenText: z.string().optional(),
  voiceInstructions: z.string().optional(),
  guidanceScale: z.number().min(1).max(10).optional(),
  voiceSpeed: z.number().min(0.5).max(2).optional(),
  wordTimings: z.array(WordTimingSchema).optional(),
  sfxCues: z.array(SfxCueSchema).optional(),
  musicMood: MusicMoodSchema.optional(),
  musicFile: z.string().optional(),
  durationSec: z.number().positive().optional(),
  postHoldSec: z.number().min(0).max(6).optional(),
  audioFile: z.string().optional(),
  transition: TransitionTypeSchema.optional().default("fade"),
  showCaption: z.boolean().optional(),
});

export const TitleSceneSchema = BaseSceneSchema.extend({
  type: z.literal("title"),
  badge: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  accentWord: z.string().optional(),
});

export const KineticTextSceneSchema = BaseSceneSchema.extend({
  type: z.literal("kinetic_text"),
  kicker: z.string().optional(),
  lines: z.array(z.string()).min(1),
  highlightWords: z.array(z.string()).optional().default([]),
  footnote: z.string().optional(),
  tone: z.enum(["paper", "forest", "ink"]).optional().default("paper"),
  align: z.enum(["left", "center"]).optional().default("left"),
});

export const StatCalloutSceneSchema = BaseSceneSchema.extend({
  type: z.literal("stat_callout"),
  label: z.string(),
  value: z.number(),
  prefix: z.string().optional().default(""),
  suffix: z.string().optional().default(""),
  decimals: z.number().int().min(0).max(4).optional().default(0),
  context: z.string().optional(),
  secondaryStats: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    )
    .optional(),
});

export const BulletListSceneSchema = BaseSceneSchema.extend({
  type: z.literal("bullet_list"),
  heading: z.string(),
  subheading: z.string().optional(),
  items: z
    .array(
      z.object({
        title: z.string(),
        detail: z.string().optional(),
        icon: z
          .enum([
            "check",
            "zap",
            "sparkles",
            "layers",
            "globe",
            "cpu",
            "trending",
            "clock",
            "shield",
            "rocket",
          ])
          .optional()
          .default("check"),
      })
    )
    .min(1),
});

export const BarFocusBeatSchema = z.object({
  barIndex: z.number().int().nonnegative(),
  atSec: z.number().nonnegative().optional(),
  word: z.string().optional(),
  durationSec: z.number().positive().optional(),
  zoom: z.number().min(1).max(1.6).optional().default(1.16),
  callout: z.string().optional(),
  tone: z.enum(["accent", "danger", "brass"]).optional(),
});
export type BarFocusBeat = z.infer<typeof BarFocusBeatSchema>;

export const BarChartSceneSchema = BaseSceneSchema.extend({
  type: z.literal("bar_chart"),
  title: z.string(),
  subtitle: z.string().optional(),
  unit: z.string().optional().default(""),
  source: z.string().optional(),
  bars: z
    .array(
      z.object({
        label: z.string(),
        value: z.number().nonnegative(),
        highlight: z.boolean().optional(),
      })
    )
    .min(1),
  focusBeats: z.array(BarFocusBeatSchema).optional(),
});

export const LineFocusBeatSchema = z.object({
  pointIndex: z.number().int().nonnegative(),
  seriesIndex: z.number().int().nonnegative().optional().default(0),
  atSec: z.number().nonnegative().optional(),
  word: z.string().optional(),
  durationSec: z.number().positive().optional(),
  zoom: z.number().min(1).max(2.4).optional().default(1.52),
  callout: z.string().optional(),
  tone: z.enum(["accent", "danger", "brass"]).optional(),
});
export type LineFocusBeat = z.infer<typeof LineFocusBeatSchema>;

export const LineChartSceneSchema = BaseSceneSchema.extend({
  type: z.literal("line_chart"),
  title: z.string(),
  subtitle: z.string().optional(),
  xLabels: z.array(z.string()).min(2),
  prefix: z.string().optional().default(""),
  unit: z.string().optional().default(""),
  source: z.string().optional(),
  threshold: z
    .object({
      value: z.number(),
      label: z.string(),
      color: z.string().optional(),
    })
    .optional(),
  series: z
    .array(
      z.object({
        name: z.string(),
        values: z.array(z.number()).min(2),
        color: z.string().optional(),
        fill: z.boolean().optional().default(true),
      })
    )
    .min(1)
    .max(3),
  focusBeats: z.array(LineFocusBeatSchema).optional(),
});

export const WaterfallSceneSchema = BaseSceneSchema.extend({
  type: z.literal("waterfall"),
  title: z.string(),
  subtitle: z.string().optional(),
  prefix: z.string().optional().default("£"),
  suffix: z.string().optional().default(""),
  source: z.string().optional(),
  steps: z
    .array(
      z.object({
        label: z.string(),
        value: z.number(),
        kind: z.enum(["start", "add", "subtract", "total"]),
        note: z.string().optional(),
      })
    )
    .min(2)
    .max(7),
});

export const SplitMediaSceneSchema = BaseSceneSchema.extend({
  type: z.literal("split_media"),
  kicker: z.string().optional(),
  heading: z.string(),
  mediaSide: z.enum(["left", "right"]).optional().default("left"),
  mediaType: z.enum(["image", "video"]),
  src: z.string(),
  credit: z.string().optional(),
  statValue: z.string().optional(),
  statLabel: z.string().optional(),
  points: z.array(z.string()).min(1).max(4),
});

export const ComparisonSceneSchema = BaseSceneSchema.extend({
  type: z.literal("comparison"),
  heading: z.string(),
  left: z.object({
    title: z.string(),
    tag: z.string().optional(),
    points: z.array(z.string()).min(1),
    tone: z.enum(["muted", "danger", "accent"]).optional().default("muted"),
  }),
  right: z.object({
    title: z.string(),
    tag: z.string().optional(),
    points: z.array(z.string()).min(1),
    tone: z.enum(["accent", "success", "muted"]).optional().default("accent"),
  }),
});

export const TimelineSceneSchema = BaseSceneSchema.extend({
  type: z.literal("timeline"),
  heading: z.string(),
  steps: z
    .array(
      z.object({
        label: z.string(),
        title: z.string(),
        detail: z.string().optional(),
      })
    )
    .min(2)
    .max(5),
});

export const DiagramSceneSchema = BaseSceneSchema.extend({
  type: z.literal("diagram"),
  heading: z.string(),
  subheading: z.string().optional(),
  nodes: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        subtitle: z.string().optional(),
        accent: z.boolean().optional(),
      })
    )
    .min(2)
    .max(5),
  caption: z.string().optional(),
});

export const MediaSceneSchema = BaseSceneSchema.extend({
  type: z.literal("media"),
  mediaType: z.enum(["image", "video"]),
  src: z.string(),
  headline: z.string().optional(),
  lowerThird: z.string().optional(),
  credit: z.string().optional(),
  kenBurns: z
    .enum(["zoom-in", "zoom-out", "pan-left", "pan-right", "none"])
    .optional()
    .default("zoom-in"),
  overlayOpacity: z.number().min(0).max(0.9).optional().default(0.45),
});

export const QuoteSceneSchema = BaseSceneSchema.extend({
  type: z.literal("quote"),
  quote: z.string(),
  author: z.string(),
  role: z.string().optional(),
});

export const OutroSceneSchema = BaseSceneSchema.extend({
  type: z.literal("outro"),
  heading: z.string(),
  cta: z.string().optional().default("Subscribe for more deep-dive explainers"),
  nextVideoTitle: z.string().optional(),
});

export const CustomSceneSchema = BaseSceneSchema.extend({
  type: z.literal("custom"),
  componentId: z.string(),
  data: z.record(z.unknown()).optional(),
});

export const VisualStorySceneSchema = BaseSceneSchema.extend({
  type: z.literal("visual_story"),
  mode: z
    .enum([
      "illustration",
      "world_map",
      "europe_map",
      "newspaper",
      "sec_filing",
      "receipt",
      "sticker_board",
      "character_stage",
    ])
    .default("illustration"),
  kicker: z.string().optional(),
  heading: z.string(),
  subheading: z.string().optional(),
  mediaSide: z.enum(["left", "right"]).optional().default("left"),
  points: z.array(z.string()).max(4).optional(),
  source: z.string().optional(),
  // Illustration mode
  asset: z.string().optional(),
  assetCaption: z.string().optional(),
  statValue: z.string().optional(),
  statLabel: z.string().optional(),
  badgeIcon: z.string().optional(),
  // Stamp overlay (works across modes)
  stamp: z
    .object({
      text: z.string(),
      tone: z.enum(["danger", "accent", "brass"]).optional(),
      angle: z.number().optional(),
      delayFrames: z.number().int().nonnegative().optional(),
    })
    .optional(),
  // World Map mode
  map: z
    .object({
      hubs: z.array(z.string()).optional(),
      arcs: z
        .array(
          z.object({
            from: z.string(),
            to: z.string(),
            label: z.string().optional(),
            color: z.string().optional(),
          })
        )
        .optional(),
      caption: z.string().optional(),
    })
    .optional(),
  // Regional UK & Europe Map mode
  europeMap: z
    .object({
      hubs: z.array(z.string()).optional(),
      highlightCountries: z
        .array(
          z.enum([
            "uk",
            "ireland",
            "france",
            "germany",
            "benelux",
            "switzerland",
            "italy",
            "spain",
            "nordics",
          ])
        )
        .optional(),
      arcs: z
        .array(
          z.object({
            from: z.string(),
            to: z.string(),
            label: z.string().optional(),
            color: z.string().optional(),
          })
        )
        .optional(),
      caption: z.string().optional(),
    })
    .optional(),
  // Newspaper clipping mode
  newspaper: z
    .object({
      publication: z.string(),
      date: z.string().optional(),
      headline: z.string(),
      highlightText: z.string().optional(),
      subhead: z.string().optional(),
    })
    .optional(),
  // SEC / HMRC / Treasury filing mode
  secFiling: z
    .object({
      docType: z.string().optional(),
      entity: z.string(),
      filingDate: z.string().optional(),
      excerptTitle: z.string(),
      metricLabel: z.string(),
      metricValue: z.string(),
      note: z.string().optional(),
    })
    .optional(),
  // Receipt / Payslip mode
  receipt: z
    .object({
      merchant: z.string(),
      subtitle: z.string().optional(),
      items: z
        .array(
          z.object({
            label: z.string(),
            amount: z.string(),
            negative: z.boolean().optional(),
            highlight: z.boolean().optional(),
          })
        )
        .min(1),
      totalLabel: z.string(),
      totalAmount: z.string(),
      footnote: z.string().optional(),
    })
    .optional(),
  // Sticker collage board mode
  stickers: z
    .array(
      z.object({
        icon: z.string(),
        title: z.string(),
        detail: z.string().optional(),
        label: z.string().optional(),
        badge: z.string().optional(),
        tiltDeg: z.number().optional(),
      })
    )
    .min(1)
    .max(4)
    .optional(),
  connectStickers: z.boolean().optional().default(false),
  // Animated Character Stage mode (1 character + whiteboard OR 2–3 character dialogue/vs)
  characters: z
    .array(
      z.object({
        id: z.string(),
        mood: z
          .enum(["neutral", "pointing", "thinking", "shocked", "celebrating", "stressed"])
          .optional(),
        facing: z.enum(["left", "right"]).optional(),
        speechBubble: z.string().optional(),
        thoughtBubble: z.string().optional(),
        bubbleTone: z.enum(["paper", "accent", "danger", "brass"]).optional(),
        label: z.string().optional(),
        delayFrames: z.number().int().nonnegative().optional(),
      })
    )
    .min(1)
    .max(3)
    .optional(),
  whiteboard: z
    .object({
      title: z.string().optional(),
      equation: z.string().optional(),
      bullets: z.array(z.string()).optional(),
      highlightNote: z.string().optional(),
    })
    .optional(),
  vsLabel: z.string().optional(),
});

export const ClippingSceneSchema = BaseSceneSchema.extend({
  type: z.literal("clipping"),
  publication: z.string(),
  date: z.string().optional(),
  kicker: z.string().optional(),
  headline: z.string(),
  excerpt: z.string(),
  highlightPhrase: z.string().optional(),
  highlightWord: z.string().optional(),
  callout: z.string().optional(),
  source: z.string().optional(),
});

export const DocToneSchema = z.enum(["forest", "brass", "danger", "muted", "ink"]);

export const DocumentaryBarItemSchema = z.object({
  label: z.string(),
  sublabel: z.string().optional(),
  value: z.number(),
  displayValue: z.string(),
  tone: DocToneSchema.optional().default("forest"),
  dashed: z.boolean().optional(),
  badge: z.string().optional(),
  word: z.string().optional(),
  atSec: z.number().nonnegative().optional(),
});

export const DocumentaryFilingRowSchema = z.object({
  label: z.string(),
  value: z.string(),
  note: z.string().optional(),
  highlightTone: z.enum(["yellow", "danger", "forest"]).optional(),
  word: z.string().optional(),
  atSec: z.number().nonnegative().optional(),
});

export const DocumentaryStepNodeSchema = z.object({
  kicker: z.string(),
  value: z.string(),
  title: z.string().optional(),
  subValue: z.string().optional(),
  badge: z.string().optional(),
  tone: DocToneSchema.optional().default("forest"),
  word: z.string().optional(),
  atSec: z.number().nonnegative().optional(),
});

export const DocumentarySceneSchema = BaseSceneSchema.extend({
  type: z.literal("documentary"),
  mode: z.enum([
    "photo_bars",
    "primary_filing",
    "proportion_split",
    "open_waterfall",
    "dual_bars_stack",
    "step_chain",
    "photo_timeline",
    "scorecard",
    "binge_bridge",
    "short_photo_filing",
    "short_stat_photo",
  ]),
  headline: z.string(),
  subline: z.string().optional(),
  yearPill: z.string().optional(),
  stage: z.enum(["cream", "dark-ink", "dark-forest"]).optional().default("cream"),
  chartTitle: z.string().optional(),
  zeroLabel: z.string().optional().default("0"),
  photo: z
    .object({
      src: z.string(),
      caption: z.string(),
      credit: z.string(),
      objectPosition: z.string().optional(),
      stampText: z.string().optional(),
      stampTone: z.enum(["danger", "forest", "brass"]).optional(),
      flipStampText: z.string().optional(),
      flipStampWord: z.string().optional(),
      flipStampAtSec: z.number().nonnegative().optional(),
    })
    .optional(),
  guardrail: z
    .object({
      label: z.string(),
      word: z.string().optional(),
      atSec: z.number().nonnegative().optional(),
    })
    .optional(),
  contextPill: z
    .object({
      label: z.string(),
      word: z.string().optional(),
      atSec: z.number().nonnegative().optional(),
    })
    .optional(),
  bars: z.array(DocumentaryBarItemSchema).optional(),
  filing: z
    .object({
      agency: z.string(),
      formBadge: z.string(),
      entity: z.string(),
      filingDate: z.string().optional().default(""),
      sectionTitle: z.string().optional().default("Key Primary Figures"),
      footnote: z.string().optional(),
      rows: z.array(DocumentaryFilingRowSchema).min(1),
    })
    .optional(),
  rightStack: z
    .object({
      kicker: z.string(),
      heroTopValue: z.string(),
      heroTopSub: z.string(),
      heroMidKicker: z.string().optional(),
      heroMidValue: z.string().optional(),
      heroMidSub: z.string().optional(),
      heroMidRatio: z.number().min(0).max(1).optional(),
      heroMidWord: z.string().optional(),
      splitTopValue: z.string(),
      splitTopLabel: z.string(),
      splitBottomLabel: z.string(),
      splitTopPct: z.number().min(5).max(95).optional().default(80),
      splitFooter: z.string(),
      splitWord: z.string().optional(),
    })
    .optional(),
  steps: z.array(DocumentaryStepNodeSchema).optional(),
  timelineNodes: z
    .array(
      z.object({
        label: z.string(),
        sub: z.string(),
        locked: z.boolean().optional().default(true),
      })
    )
    .optional(),
  penaltyCallout: z
    .object({
      kicker: z.string(),
      headline: z.string(),
      sub: z.string(),
      word: z.string().optional(),
      atSec: z.number().nonnegative().optional(),
    })
    .optional(),
  scorecard: z
    .object({
      leftKicker: z.string(),
      leftMetricA: z.object({ value: z.string(), sub: z.string() }),
      leftMetricB: z.object({ value: z.string(), sub: z.string() }),
      leftTitle: z.string(),
      leftFooter: z.string(),
      rightKicker: z.string(),
      rightMetricA: z.object({ value: z.string(), sub: z.string() }),
      rightMetricB: z.object({ value: z.string(), sub: z.string() }),
      rightTitle: z.string(),
      rightFooter: z.string(),
      rightWord: z.string().optional(),
      rightAtSec: z.number().nonnegative().optional(),
    })
    .optional(),
  bridge: z
    .object({
      kicker: z.string().optional(),
      bridgeQuestion: z.string(),
      nextEpisodeTitle: z.string(),
      nextEpisodeTag: z.string().optional(),
    })
    .optional(),
  source: z.string().optional(),
  takeaway: z.string().optional(),
  takeawayTone: z.enum(["forest", "brass", "danger"]).optional().default("danger"),
});

export const SingleShotSceneSchema = z.discriminatedUnion("type", [
  TitleSceneSchema,
  KineticTextSceneSchema,
  StatCalloutSceneSchema,
  BulletListSceneSchema,
  BarChartSceneSchema,
  LineChartSceneSchema,
  WaterfallSceneSchema,
  SplitMediaSceneSchema,
  VisualStorySceneSchema,
  DocumentarySceneSchema,
  ComparisonSceneSchema,
  TimelineSceneSchema,
  DiagramSceneSchema,
  MediaSceneSchema,
  QuoteSceneSchema,
  ClippingSceneSchema,
  OutroSceneSchema,
  CustomSceneSchema,
]);

export const ShotEntrySchema = z.object({
  atSec: z.number().nonnegative().optional(),
  word: z.string().optional(),
  transition: z.enum(["cut", "fade", "slide-left", "slide-up"]).optional().default("fade"),
  scene: SingleShotSceneSchema,
});
export type ShotEntry = z.infer<typeof ShotEntrySchema>;

export const ShotSequenceSceneSchema = BaseSceneSchema.extend({
  type: z.literal("shot_sequence"),
  shots: z.array(ShotEntrySchema).min(2),
});

export const SceneSchema = z.discriminatedUnion("type", [
  TitleSceneSchema,
  KineticTextSceneSchema,
  StatCalloutSceneSchema,
  BulletListSceneSchema,
  BarChartSceneSchema,
  LineChartSceneSchema,
  WaterfallSceneSchema,
  SplitMediaSceneSchema,
  VisualStorySceneSchema,
  DocumentarySceneSchema,
  ComparisonSceneSchema,
  TimelineSceneSchema,
  DiagramSceneSchema,
  MediaSceneSchema,
  QuoteSceneSchema,
  ClippingSceneSchema,
  ShotSequenceSceneSchema,
  OutroSceneSchema,
  CustomSceneSchema,
]);

export type TitleScene = z.infer<typeof TitleSceneSchema>;
export type KineticTextScene = z.infer<typeof KineticTextSceneSchema>;
export type StatCalloutScene = z.infer<typeof StatCalloutSceneSchema>;
export type BulletListScene = z.infer<typeof BulletListSceneSchema>;
export type BarChartScene = z.infer<typeof BarChartSceneSchema>;
export type LineChartScene = z.infer<typeof LineChartSceneSchema>;
export type WaterfallScene = z.infer<typeof WaterfallSceneSchema>;
export type SplitMediaScene = z.infer<typeof SplitMediaSceneSchema>;
export type VisualStoryScene = z.infer<typeof VisualStorySceneSchema>;
export type DocumentaryScene = z.infer<typeof DocumentarySceneSchema>;
export type ComparisonScene = z.infer<typeof ComparisonSceneSchema>;
export type TimelineScene = z.infer<typeof TimelineSceneSchema>;
export type DiagramScene = z.infer<typeof DiagramSceneSchema>;
export type MediaScene = z.infer<typeof MediaSceneSchema>;
export type QuoteScene = z.infer<typeof QuoteSceneSchema>;
export type ClippingScene = z.infer<typeof ClippingSceneSchema>;
export type ShotSequenceScene = z.infer<typeof ShotSequenceSceneSchema>;
export type SingleShotScene = z.infer<typeof SingleShotSceneSchema>;
export type OutroScene = z.infer<typeof OutroSceneSchema>;
export type CustomScene = z.infer<typeof CustomSceneSchema>;
export type Scene = z.infer<typeof SceneSchema>;

export const ThumbnailArchetypeSchema = z.enum([
  "dark-thriller",
  "editorial-cream",
  "data-split",
]);
export type ThumbnailArchetype = z.infer<typeof ThumbnailArchetypeSchema>;

export const ThumbnailSplitSideSchema = z.object({
  label: z.string(),
  value: z.string(),
  sub: z.string().optional(),
  tone: z.enum(["danger", "forest", "gold", "muted", "ink"]).optional(),
});

export const ThumbnailConfigSchema = z.object({
  archetype: ThumbnailArchetypeSchema.optional(),
  eyebrow: z.string().optional(),
  headline: z.string(),
  accentWord: z.string().optional(),
  highlight: z.string().optional(),
  backgroundImage: z.string().optional(),
  photoSrc: z.string().optional(),
  photoStyle: z
    .enum(["full-bleed", "polaroid", "cutout-card"])
    .optional(),
  photoCaption: z.string().optional(),
  stampText: z.string().optional(),
  stampTone: z.enum(["danger", "forest", "brass", "gold"]).optional(),
  splitLeft: ThumbnailSplitSideSchema.optional(),
  splitRight: ThumbnailSplitSideSchema.optional(),
  arrowLabel: z.string().optional(),
  badge: z.string().optional(),
});
export type ThumbnailConfig = z.infer<typeof ThumbnailConfigSchema>;

export const ResolutionSchema = z.enum(["720p", "1080p"]);
export type VideoResolution = z.infer<typeof ResolutionSchema>;

export const VisualStyleSchema = z.enum(["visual-first", "deep-dive"]);
export type VisualStyle = z.infer<typeof VisualStyleSchema>;

export const VideoTypeSchema = z.enum([
  "flagship-deep-dive",
  "standard",
  "quick-explainer",
  "mini-explainer",
  "short-viral",
  "tiktok-rewards",
  "tiktok-deep",
  "prototype",
]);
export type VideoType = z.infer<typeof VideoTypeSchema>;

export const PublishStatusSchema = z.enum([
  "idea",
  "draft",
  "rendered",
  "scheduled",
  "published",
]);
export type PublishStatus = z.infer<typeof PublishStatusSchema>;

export const EpisodeFormatSchema = z.enum([
  "concept-mechanics",
  "business-paradox",
  "news-breakdown",
  "crisis-story",
  "exam-masterclass",
]);
export type EpisodeFormat = z.infer<typeof EpisodeFormatSchema>;

export const DepthTierSchema = z.enum([
  "foundations",
  "advanced-plumbing",
]);
export type DepthTier = z.infer<typeof DepthTierSchema>;

export const CurrencyLockSchema = z.enum(["USD", "GBP", "EUR", "MULTI"]);
export type CurrencyLock = z.infer<typeof CurrencyLockSchema>;

export const PromiseContractSchema = z.object({
  hookReceipt: z.string().optional(),
  hookParadox: z.string().optional(),
  mainPromise: z.string(),
  verdictSummary: z.string().optional(),
});
export type PromiseContract = z.infer<typeof PromiseContractSchema>;

export const VideoProjectSchema = z.object({
  slug: z.string(),
  channel: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string().optional().default(""),
  format: FormatSchema.optional().default("16:9"),
  resolution: ResolutionSchema.optional().default("1080p"),
  visualStyle: VisualStyleSchema.optional().default("visual-first"),
  videoType: VideoTypeSchema.optional(),
  episodeFormat: EpisodeFormatSchema.optional(),
  depthTier: DepthTierSchema.optional(),
  currencyLock: CurrencyLockSchema.optional(),
  promiseContract: PromiseContractSchema.optional(),
  pillar: z.string().optional(),
  parentSlug: z.string().optional(),
  status: PublishStatusSchema.optional(),
  fps: z.number().int().min(24).max(60).optional().default(30),
  theme: ThemeNameSchema.optional().default("editorial-dark"),
  brandName: z.string().optional().default("Explainer Studio"),
  voiceProvider: z.string().optional(),
  voiceId: z.string().optional(),
  voiceSpeed: z.number().min(0.5).max(2).optional(),
  showCaptionsByDefault: z.boolean().optional().default(true),
  showProgressBar: z.boolean().optional().default(true),
  showChapterBar: z.boolean().optional().default(true),
  musicFile: z.string().optional(),
  musicMoodFiles: z.record(z.string()).optional(),
  musicVolume: z.number().min(0).max(1).optional().default(0.18),
  musicDuckVolume: z.number().min(0).max(1).optional().default(0.065),
  enableTransitionSfx: z.boolean().optional().default(false),
  transitionSfxVolume: z.number().min(0).max(1).optional().default(0.28),
  transitionFrames: z.number().int().min(0).max(30).optional().default(14),
  thumbnail: ThumbnailConfigSchema.optional(),
  thumbnailVariants: z.array(ThumbnailConfigSchema).optional(),
  scenes: z.array(SceneSchema).min(1),
});

export type VideoProject = z.infer<typeof VideoProjectSchema>;

/**
 * Estimates smart reading-pace duration for scenes when voiceover audio
 * has not yet been attached (approx. 2.6 words/sec with sensible min/max).
 */
export function getSceneDurationSec(scene: Scene): number {
  const postHold = scene.postHoldSec ?? 0;
  if (scene.durationSec && scene.durationSec > 0) {
    return scene.durationSec + postHold;
  }
  const narrationWords = scene.narration
    ? scene.narration.trim().split(/\s+/).filter(Boolean).length
    : 0;
  if (narrationWords > 0) {
    return Math.max(3.5, Math.min(18, Math.round((narrationWords / 2.6 + 1.0) * 10) / 10));
  }
  switch (scene.type) {
    case "title":
      return 4.5;
    case "outro":
      return 4.5;
    case "bullet_list":
      return Math.max(5, scene.items.length * 1.8 + 1.5);
    case "timeline":
      return Math.max(5.5, scene.steps.length * 1.8 + 1.5);
    default:
      return 5.5;
  }
}

export function getSceneDurationFrames(scene: Scene, fps: number): number {
  return Math.max(fps * 2, Math.round(getSceneDurationSec(scene) * fps));
}

export function getTotalDurationFrames(project: VideoProject): number {
  const fps = project.fps ?? 30;
  const tFrames = project.transitionFrames ?? 14;
  let total = 0;
  project.scenes.forEach((scene, i) => {
    total += getSceneDurationFrames(scene, fps);
    if (i > 0 && scene.transition !== "none") {
      total -= Math.min(tFrames, Math.floor(getSceneDurationFrames(scene, fps) / 3));
    }
  });
  return Math.max(fps, total);
}

export function getFormatDimensions(
  format: VideoFormat,
  resolution: VideoResolution = "1080p"
): {
  width: number;
  height: number;
} {
  if (resolution === "720p") {
    return format === "9:16"
      ? { width: 720, height: 1280 }
      : { width: 1280, height: 720 };
  }
  return format === "9:16"
    ? { width: 1080, height: 1920 }
    : { width: 1920, height: 1080 };
}
