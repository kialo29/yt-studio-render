#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fetchMedia } from "./fetch-media.mjs";
import {
  generateBreezeVoiceover,
  listBreezeVoices,
  syncLocalAudio,
} from "./voice-breeze.mjs";
import {
  cmdVaultDownload,
  cmdVaultStatus,
  cmdVaultSync,
  VIDEO_TYPES,
} from "./vault.mjs";
import {
  detectPublicWorkerRepo,
  isPrivateProject,
  syncSlugsToPublicWorker,
} from "./public-worker.mjs";
import {
  CURRENCY_LOCKS,
  DEPTH_TIERS,
  EPISODE_FORMATS,
  auditProjectAgainstShowBible,
  cmdAudit,
  printAuditReport,
} from "./rulebook-linter.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");

// Stateless cloud render worker (no .env loader)

const BOOLEAN_FLAGS = new Set([
  "master",
  "draft",
  "hq",
  "png",
  "fast",
  "thumbnail",
  "force",
  "render",
  "reencode",
  "no-master",
  "no-thumbs",
  "no-preview",
  "no-previews",
  "force-packs",
  "offline",
  "with-short",
  "private",
  "skip-audit",
]);

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (BOOLEAN_FLAGS.has(key) || !next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

function formatTimestamp(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function estimateSceneSec(scene) {
  const postHold = scene.postHoldSec ?? 0;
  if (scene.durationSec && scene.durationSec > 0) return scene.durationSec + postHold;
  const words = (scene.narration || "").trim().split(/\s+/).filter(Boolean).length;
  if (words > 0) return Math.max(3.5, Math.min(18, Math.round((words / 2.6 + 1.0) * 10) / 10)) + postHold;
  return 5.0 + postHold;
}

function estimateTotalFrames(project) {
  const fps = project.fps ?? 30;
  const tFrames = project.transitionFrames ?? 14;
  let total = 0;
  project.scenes.forEach((scene, i) => {
    const durFrames = Math.max(fps * 2, Math.round(estimateSceneSec(scene) * fps));
    total += durFrames;
    if (i > 0 && scene.transition !== "none") {
      total -= Math.min(tFrames, Math.floor(durFrames / 3));
    }
  });
  return Math.max(fps, total);
}

function getProjectPath(slug) {
  return path.join(ROOT, "projects", slug, "project.json");
}

function safeOutputName(slug) {
  return String(slug || "").replace(/[\\/]+/g, "-");
}

function loadChannelConfig(channelId) {
  if (!channelId) return null;
  const cfgPath = path.join(ROOT, "channels", channelId, "channel.json");
  if (!fs.existsSync(cfgPath)) return null;
  return JSON.parse(fs.readFileSync(cfgPath, "utf8"));
}

function listAllProjectSlugs() {
  const projectsDir = path.join(ROOT, "projects");
  if (!fs.existsSync(projectsDir)) return [];
  const slugs = [];
  for (const entry of fs.readdirSync(projectsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const direct = path.join(projectsDir, entry.name, "project.json");
    if (fs.existsSync(direct)) {
      slugs.push(entry.name);
      continue;
    }
    const subDir = path.join(projectsDir, entry.name);
    for (const child of fs.readdirSync(subDir, { withFileTypes: true })) {
      if (!child.isDirectory()) continue;
      if (fs.existsSync(path.join(subDir, child.name, "project.json"))) {
        slugs.push(`${entry.name}/${child.name}`);
      }
    }
  }
  return slugs.sort();
}

function detectBrowser() {
  if (process.env.REMOTION_BROWSER_EXECUTABLE) {
    return process.env.REMOTION_BROWSER_EXECUTABLE;
  }
  for (const candidate of [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

function masterAudioFile(inMp4, outMp4) {
  console.log(`Mastering audio to YouTube -14 LUFS → ${path.relative(ROOT, outMp4)} ...`);
  const res = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      inMp4,
      "-c:v",
      "copy",
      "-af",
      "loudnorm=I=-14:TP=-1.5:LRA=11",
      "-ar",
      "48000",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      outMp4,
    ],
    { cwd: ROOT, stdio: "inherit" }
  );
  if (res.status !== 0) process.exit(res.status ?? 1);
  console.log(`✓ Mastered (-14 LUFS): ${outMp4}`);
}

function cmdChannels() {
  const channelsDir = path.join(ROOT, "channels");
  if (!fs.existsSync(channelsDir)) {
    console.log("No channels configured yet.");
    return;
  }
  const ids = fs
    .readdirSync(channelsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(channelsDir, d.name, "channel.json")))
    .map((d) => d.name)
    .sort();

  const allSlugs = listAllProjectSlugs();
  console.log(`\nConfigured Channels (${ids.length})\n${"═".repeat(52)}`);
  for (const id of ids) {
    const cfg = loadChannelConfig(id);
    const epCount = allSlugs.filter((s) => s.startsWith(`${id}/`)).length;
    console.log(`\n  • ${id} — ${cfg.name} (${cfg.brandName})`);
    console.log(`    Theme: ${cfg.theme} | Voice: ${cfg.voiceName || cfg.voiceId} | Hold: ${cfg.postHoldSec ?? 1.5}s`);
    console.log(`    Rules: channels/${id}/RULES.md | Assets: ${cfg.assetsDir} | Episodes: ${epCount}`);
  }
  console.log(`\nCreate a video in any channel:`);
  console.log(`  npm run studio -- new <episode-slug> --channel <channel-id> --title "Your Title"\n`);
}

function cmdChannelNew(id, flags) {
  if (!id || !/^[a-z0-9-]+$/.test(id)) {
    console.error('Usage: npm run studio -- channel-new <channel-id> [--name "..."] [--brand "..."] [--theme marginal|history-parchment|star-wars-holocron|editorial-dark|vox-paper|tech-neon]');
    process.exit(1);
  }
  const chDir = path.join(ROOT, "channels", id);
  if (fs.existsSync(path.join(chDir, "channel.json")) && !flags.force) {
    console.error(`Channel "${id}" already exists. Pass --force to overwrite.`);
    process.exit(1);
  }
  const brand = String(flags.brand || `${id.toUpperCase()}.`);
  const name = String(flags.name || id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()));
  const theme = String(flags.theme || "editorial-dark");

  fs.mkdirSync(chDir, { recursive: true });
  fs.mkdirSync(path.join(ROOT, "public", "channels", id, "assets"), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "projects", id), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "src", "components", "custom", id), { recursive: true });

  const cfg = {
    id,
    name,
    brandName: brand,
    theme,
    format: String(flags.format || "16:9"),
    resolution: "1080p",
    fps: 24,
    voiceProvider: "breeze",
    voiceId: String(flags.voice || "voc_nzyq5mafj7db"),
    voiceName: "Bennett",
    postHoldSec: 1.6,
    outroPostHoldSec: 2.2,
    musicFile: "music/editorial-pulse.mp3",
    musicVolume: 0.14,
    musicDuckVolume: 0.045,
    enableTransitionSfx: true,
    transitionSfxVolume: 0.18,
    transitionFrames: 14,
    assetsDir: `public/channels/${id}/assets`,
    customComponentsDir: `src/components/custom/${id}`,
    projectsDir: `projects/${id}`,
    defaultThumbnail: {
      eyebrow: `${brand} · ${name.toUpperCase()}`,
      badge: name.toUpperCase(),
    },
  };
  fs.writeFileSync(path.join(chDir, "channel.json"), JSON.stringify(cfg, null, 2) + "\n");
  fs.writeFileSync(
    path.join(chDir, "RULES.md"),
    `# Channel Rules — \`${id}\` (Brand: \`${brand}\`)\n\n` +
      `- **Theme:** \`${theme}\`\n` +
      `- **Assets:** \`public/channels/${id}/assets/\`\n` +
      `- **Custom Components:** \`src/components/custom/${id}/\`\n` +
      `- **Projects:** \`projects/${id}/<slug>/project.json\`\n\n` +
      `## Creative & Pacing Guidelines\n` +
      `- Open with a strong hook in the first 15 seconds.\n` +
      `- Keep animations word-synced (0.2–0.35s lead-in) with a visual change every 6–10 seconds.\n` +
      `- Preserve \`postHoldSec: 1.6\` between acts so viewers have time to reflect.\n`
  );
  fs.writeFileSync(path.join(ROOT, "public", "channels", id, "assets", ".gitkeep"), "");
  fs.writeFileSync(path.join(ROOT, "projects", id, ".gitkeep"), "");
  console.log(`✓ Created channel "${id}" at channels/${id}/ (rules + config + assets + custom components)`);
}

function cmdList() {
  const slugs = listAllProjectSlugs();
  if (slugs.length === 0) {
    console.log("No projects found.");
    return;
  }

  console.log(`Projects (${slugs.length}):`);
  for (const slug of slugs) {
    const p = JSON.parse(fs.readFileSync(getProjectPath(slug), "utf8"));
    const chTag = p.channel ? `[${p.channel}] ` : slug.includes("/") ? `[${slug.split("/")[0]}] ` : "";
    console.log(`  • ${chTag}${slug} — "${p.title}" (${p.scenes.length} scenes, ${p.format || "16:9"}, theme: ${p.theme || "editorial-dark"})`);
  }
}

function cmdNew(slug, flags) {
  if (!slug) {
    console.error('Usage: npm run studio -- new <slug> [--channel economics|history|star-wars] [--type flagship-deep-dive|standard|quick-explainer|short-viral|tiktok-rewards|tiktok-deep] [--pillar "..."] [--parent <slug>] [--title "..."] [--theme ...] [--format 16:9|9:16] [--style visual-first|deep-dive]');
    process.exit(1);
  }

  let channelId = flags.channel ? String(flags.channel) : undefined;
  let resolvedSlug = slug;
  if (!channelId && slug.includes("/")) {
    channelId = slug.split("/")[0];
  } else if (channelId && !slug.includes("/")) {
    resolvedSlug = `${channelId}/${slug}`;
  }

  const channelCfg = loadChannelConfig(channelId);
  if (flags.channel && !channelCfg) {
    console.error(`Unknown channel "${flags.channel}". Run "npm run studio -- channels" to list available channels.`);
    process.exit(1);
  }

  const videoType = flags.type ? String(flags.type) : undefined;
  if (videoType && !VIDEO_TYPES[videoType]) {
    console.error(`Unknown video type "${videoType}". Valid types: ${Object.keys(VIDEO_TYPES).join(", ")}`);
    process.exit(1);
  }

  // Inherit classification from parent long-form episode if scaffolding a paired Short
  let parentProject = null;
  if (flags.parent) {
    const parentPath = path.join(ROOT, "projects", String(flags.parent), "project.json");
    if (fs.existsSync(parentPath)) {
      try {
        parentProject = JSON.parse(fs.readFileSync(parentPath, "utf8"));
      } catch {}
    }
  }

  const episodeFormat = flags["episode-format"]
    ? String(flags["episode-format"])
    : parentProject?.episodeFormat || (channelId === "private-channel" ? "exam-masterclass" : undefined);
  const depthTier = flags.tier
    ? String(flags.tier)
    : parentProject?.depthTier || undefined;
  const currencyLock = flags.currency
    ? String(flags.currency).toUpperCase()
    : parentProject?.currencyLock || (channelId === "private-channel" ? "GBP" : "USD");

  if (!flags.force && (!episodeFormat || !depthTier)) {
    console.error(`\n✗ Pre-Flight Intake Required (see SHOW_BIBLE.md Section 1 & AGENTS.md):`);
    console.error(`  Before scaffolding a new episode, confirm with the user via ask_question and pass:`);
    console.error(`    --episode-format <${Object.keys(EPISODE_FORMATS).join("|")}>`);
    console.error(`    --tier           <${Object.keys(DEPTH_TIERS).join("|")}>`);
    console.error(`    --currency       <USD|GBP|EUR|MULTI>`);
    console.error(`    --type           <standard|quick-explainer|flagship-deep-dive|short-viral|tiktok-rewards>\n`);
    process.exit(1);
  }
  if (episodeFormat && !EPISODE_FORMATS[episodeFormat]) {
    console.error(`Unknown --episode-format "${episodeFormat}". Valid: ${Object.keys(EPISODE_FORMATS).join(", ")}`);
    process.exit(1);
  }
  if (depthTier && !DEPTH_TIERS[depthTier]) {
    console.error(`Unknown --tier "${depthTier}". Valid: ${Object.keys(DEPTH_TIERS).join(", ")}`);
    process.exit(1);
  }
  if (!CURRENCY_LOCKS.has(currencyLock)) {
    console.error(`Unknown --currency "${currencyLock}". Valid: USD, GBP, EUR, MULTI`);
    process.exit(1);
  }

  const dir = path.join(ROOT, "projects", resolvedSlug);
  if (fs.existsSync(path.join(dir, "project.json")) && !flags.force) {
    console.error(`Project "${resolvedSlug}" already exists. Pass --force to overwrite.`);
    process.exit(1);
  }

  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(path.join(ROOT, "public", "projects", resolvedSlug, "media"), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "public", "projects", resolvedSlug, "audio"), { recursive: true });

  const defaultMusic = channelCfg?.musicFile || "music/editorial-pulse.mp3";
  const hasMusic = fs.existsSync(path.join(ROOT, "public", defaultMusic));
  const hasSfx = fs.existsSync(path.join(ROOT, "public", "sfx", "whoosh.wav"));

  const baseName = resolvedSlug.split("/").pop();
  const title = flags.title || baseName.replace(/-/g, " ");
  const inferredFormat = videoType && VIDEO_TYPES[videoType]?.format ? VIDEO_TYPES[videoType].format : undefined;
  const format = flags.format || inferredFormat || channelCfg?.format || "16:9";
  const visualStyle =
    flags.style === "deep-dive"
      ? "deep-dive"
      : flags.style === "visual-first"
      ? "visual-first"
      : (channelCfg?.visualStyle || "visual-first");
  const brandName = flags.brand || channelCfg?.brandName || "MARGINAL.";
  const theme = flags.theme || channelCfg?.theme || "marginal";
  const postHoldSec = format === "9:16" ? 0.2 : (channelCfg?.postHoldSec ?? 1.0);
  const voiceSpeed = flags.speed
    ? Number(flags.speed)
    : format === "9:16"
    ? 1.16
    : channelCfg?.voiceSpeed;
  const shortThumbHook = title
    .replace(/\([^)]*\)/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 4)
    .join(" ")
    .toUpperCase();

  const mainPromise = flags.promise
    ? String(flags.promise)
    : parentProject?.promiseContract?.mainPromise || `TODO: State the central question "${title}" promises to answer`;

  const template = {
    slug: resolvedSlug,
    ...(channelId ? { channel: channelId } : {}),
    title,
    description: `Visual explainer: ${title}`,
    format,
    resolution: channelCfg?.resolution || "1080p",
    visualStyle,
    ...(videoType ? { videoType } : {}),
    ...(episodeFormat ? { episodeFormat } : {}),
    ...(depthTier ? { depthTier } : {}),
    currencyLock,
    promiseContract:
      format === "9:16"
        ? { mainPromise }
        : {
            hookReceipt: "TODO: Real company, date & dollar/pound receipt in 0:00-0:12",
            hookParadox: "TODO: Why the surface 1-sentence cliché fails in 0:12-0:25",
            mainPromise,
            verdictSummary: "TODO: Two-sided synthesis verdict proven in Act N-2",
          },
    ...(flags.pillar ? { pillar: String(flags.pillar) } : {}),
    ...(flags.parent ? { parentSlug: String(flags.parent) } : {}),
    status: "draft",
    fps: Number(flags.fps || channelCfg?.fps || 24),
    theme,
    brandName,
    ...(voiceSpeed ? { voiceSpeed } : {}),
    showCaptionsByDefault: false,
    showProgressBar: true,
    showChapterBar: format !== "9:16",
    ...(hasMusic
      ? {
          musicFile: defaultMusic,
          musicVolume: channelCfg?.musicVolume ?? 0.14,
          musicDuckVolume: channelCfg?.musicDuckVolume ?? 0.045,
        }
      : {}),
    enableTransitionSfx: hasSfx,
    transitionSfxVolume: channelCfg?.transitionSfxVolume ?? 0.18,
    transitionFrames: format === "9:16" ? 7 : (channelCfg?.transitionFrames ?? 8),
    thumbnail: {
      archetype: "dark-thriller",
      eyebrow: brandName,
      headline: shortThumbHook,
      stampText: "THE REAL MATH",
    },
    thumbnailVariants: [
      {
        archetype: "dark-thriller",
        eyebrow: brandName,
        headline: shortThumbHook,
        stampText: "THE REAL MATH",
      },
      {
        archetype: "editorial-cream",
        eyebrow: brandName,
        headline: shortThumbHook,
        highlight: "PRIMARY FILING",
      },
      {
        archetype: "data-split",
        eyebrow: brandName,
        headline: shortThumbHook,
        splitLeft: { label: "MYTH", value: "SURFACE", tone: "danger" },
        splitRight: { label: "REALITY", value: "PROFIT", tone: "gold" },
      },
    ],
    scenes: [
      {
        id: "intro",
        type: "title",
        chapter: "01 · Opening Hook",
        badge: brandName,
        title,
        subtitle: "A clear, data-backed investigation.",
        musicMood: "curious",
        durationSec: 4.5,
        postHoldSec,
        transition: "none",
      },
      {
        id: "key-idea",
        type: "kinetic_text",
        chapter: "02 · The Core Mechanism",
        kicker: "THE HIDDEN ENGINE",
        lines: ["Here is the real mechanism", "behind the numbers."],
        highlightWords: ["real", "numbers."],
        narration: "Here is the core mechanism revealed in the primary filings.",
        musicMood: "tension",
        durationSec: 4.5,
        postHoldSec,
        transition: "fade",
      },
      {
        id: "outro",
        type: "outro",
        chapter: "03 · Next Investigation",
        heading: "Watch Next",
        cta: `Continue the ${brandName} series`,
        musicMood: "resolve",
        durationSec: 4.0,
        postHoldSec: channelCfg?.outroPostHoldSec ?? 2.0,
        transition: "fade",
      },
    ],
  };

  fs.writeFileSync(path.join(dir, "project.json"), JSON.stringify(template, null, 2) + "\n");
  console.log(`✓ Created project at projects/${resolvedSlug}/project.json (theme: ${theme}, brand: ${brandName})`);
  if (channelId) {
    console.log(`  → Channel rules:  channels/${channelId}/RULES.md`);
    console.log(`  → Channel assets: public/channels/${channelId}/assets/`);
  }
}

function cmdStoryboard(slug) {
  const projectPath = getProjectPath(slug);
  if (!fs.existsSync(projectPath)) {
    console.error(`Project not found: ${projectPath}`);
    process.exit(1);
  }
  const project = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const fps = project.fps ?? 30;
  const tSec = (project.transitionFrames ?? 14) / fps;

  let cursor = 0;
  const chapters = [];
  const seenChapters = new Set();

  console.log(`\nStoryboard: ${project.title} (${project.format || "16:9"}, ${project.theme || "editorial-dark"})\n`);

  project.scenes.forEach((scene, idx) => {
    const dur = estimateSceneSec(scene);
    const overlap = idx > 0 && scene.transition !== "none" ? Math.min(tSec, dur / 3) : 0;
    const start = Math.max(0, cursor - overlap);
    cursor = start + dur;

    if (scene.chapter && !seenChapters.has(scene.chapter)) {
      seenChapters.add(scene.chapter);
      chapters.push(`${formatTimestamp(start)} ${scene.chapter}`);
    }

    const audioTag = scene.audioFile ? " [audio]" : " [timed]";
    const sfxTag = scene.sfxCues?.length ? ` [${scene.sfxCues.length} sfx]` : "";
    console.log(
      `  ${String(idx + 1).padStart(2, "0")}. [${formatTimestamp(start)} - ${formatTimestamp(cursor)}] (${dur.toFixed(1)}s) ${scene.id} <${scene.type}>${audioTag}${sfxTag}`
    );
  });

  console.log(`\nEstimated Runtime: ${formatTimestamp(cursor)} (${cursor.toFixed(1)}s)`);
  if (cursor >= 480) {
    console.log("✓ Eligible for YouTube mid-roll ads (8+ minutes).");
  }
  console.log("\nYouTube Chapters:");
  chapters.forEach((c) => console.log(`  ${c}`));

  // Write YouTube metadata helper file
  const metaMd = [
    `# ${project.title}`,
    "",
    project.description || "",
    "",
    "## Chapters",
    ...chapters,
    "",
    "## Full Script",
    ...project.scenes
      .filter((s) => s.narration)
      .map((s) => `- **${s.id}**: ${s.narration}`),
    "",
  ].join("\n");

  const metaPath = path.join(ROOT, "projects", slug, "youtube-metadata.md");
  fs.writeFileSync(metaPath, metaMd);
  console.log(`\n✓ Saved YouTube description & chapters to projects/${slug}/youtube-metadata.md`);
}

function runCommandAsync(cmd, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit", ...options });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${path.basename(cmd)} exited with code ${code}`));
    });
  });
}

/**
 * Ensures a pre-built Remotion bundle directory symlinks ROOT/public so staticFile()
 * works cleanly without duplicating 60+ MB of public assets across parallel runners.
 */
function ensureLinkedBundle(bundleDir) {
  const abs = path.resolve(ROOT, String(bundleDir));
  if (!fs.existsSync(abs)) {
    throw new Error(`Remotion bundle not found: ${abs}`);
  }
  const pubLink = path.join(abs, "public");
  const rootPub = path.join(ROOT, "public");
  if (fs.existsSync(rootPub)) {
    try {
      const stat = fs.lstatSync(pubLink);
      if (stat.isSymbolicLink()) {
        return abs;
      }
      fs.rmSync(pubLink, { recursive: true, force: true });
    } catch {
      // pubLink does not exist yet
    }
    fs.symlinkSync(rootPub, pubLink, "dir");
  }
  return abs;
}

/**
 * Builds a single lightweight Remotion bundle once into a temp directory (with empty public-dir
 * + symlink to ROOT/public) so multi-still commands (thumbnails / qa-stills) avoid re-bundling.
 */
function buildTempBundle(remotionBin, env) {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "yt-studio-bundle-"));
  const emptyPub = path.join(tmpBase, "empty-pub");
  const bundleDir = path.join(tmpBase, "bundle");
  fs.mkdirSync(emptyPub, { recursive: true });
  fs.mkdirSync(bundleDir, { recursive: true });

  console.log("Building shared Remotion bundle once...");
  const res = spawnSync(
    remotionBin,
    ["bundle", "src/index.ts", `--public-dir=${emptyPub}`, `--out-dir=${bundleDir}`, "--log=error"],
    { cwd: ROOT, stdio: "inherit", env }
  );
  if (res.status !== 0) {
    fs.rmSync(tmpBase, { recursive: true, force: true });
    process.exit(res.status ?? 1);
  }
  ensureLinkedBundle(bundleDir);
  return {
    bundleDir,
    cleanup: () => fs.rmSync(tmpBase, { recursive: true, force: true }),
  };
}

function cmdRender(slug, flags) {
  const projectPath = getProjectPath(slug);
  if (!fs.existsSync(projectPath)) {
    console.error(`Project not found: ${projectPath}`);
    process.exit(1);
  }

  const project = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const outDir = path.join(ROOT, "output");
  const outName = safeOutputName(slug);
  fs.mkdirSync(outDir, { recursive: true });

  // Write temporary props file wrapped as { project }
  const propsPath = path.join(ROOT, "projects", slug, ".render-props.json");
  fs.writeFileSync(propsPath, JSON.stringify({ project }));

  const browser = detectBrowser();
  const remotionBin = path.join(ROOT, "node_modules", ".bin", "remotion");
  const env = {
    ...process.env,
    ...(browser ? { REMOTION_BROWSER_EXECUTABLE: browser } : {}),
  };
  const entryOrBundle = flags.bundle ? ensureLinkedBundle(flags.bundle) : "src/index.ts";

  if (flags.thumbnail) {
    const outPng = path.join(outDir, `${outName}-thumbnail.png`);
    const args = [
      "still",
      entryOrBundle,
      "Thumbnail",
      outPng,
      `--props=${propsPath}`,
      ...(browser ? [`--browser-executable=${browser}`] : []),
    ];
    console.log(`Rendering YouTube thumbnail → output/${outName}-thumbnail.png ...`);
    const res = spawnSync(remotionBin, args, { cwd: ROOT, stdio: "inherit", env });
    if (res.status !== 0) process.exit(res.status ?? 1);
    console.log(`✓ Rendered thumbnail: ${outPng}`);
    return;
  }

  if (flags.still !== undefined) {
    const frameNum = String(flags.still === true ? 30 : flags.still);
    const outPng = path.join(outDir, `${outName}-frame-${frameNum}.png`);
    const args = [
      "still",
      entryOrBundle,
      "ExplainerVideo",
      outPng,
      `--frame=${frameNum}`,
      `--props=${propsPath}`,
      ...(browser ? [`--browser-executable=${browser}`] : []),
    ];
    console.log(`Rendering still frame ${frameNum} → output/${outName}-frame-${frameNum}.png ...`);
    const res = spawnSync(remotionBin, args, { cwd: ROOT, stdio: "inherit", env });
    if (res.status !== 0) process.exit(res.status ?? 1);
    console.log(`✓ Rendered still: ${outPng}`);
    return;
  }

  const isDraft = Boolean(flags.draft);
  const isHq = Boolean(flags.hq);
  const usePng = Boolean(flags.png);
  const outMp4 = flags.out
    ? path.resolve(ROOT, String(flags.out))
    : path.join(outDir, `${outName}${isDraft ? "-draft" : ""}.mp4`);
  fs.mkdirSync(path.dirname(outMp4), { recursive: true });
  const cpuCount = Math.max(2, os.cpus().length);
  const concurrency = String(flags.concurrency || cpuCount);
  const x264Preset = isHq ? "medium" : "veryfast";
  const args = [
    "render",
    entryOrBundle,
    "ExplainerVideo",
    outMp4,
    `--props=${propsPath}`,
    "--codec=h264",
    `--x264-preset=${x264Preset}`,
    "--pixel-format=yuv420p",
    `--concurrency=${concurrency}`,
    ...(usePng ? [] : ["--image-format=jpeg", `--jpeg-quality=${isDraft ? 82 : 92}`]),
    ...(isDraft ? ["--scale=0.5", "--crf=26"] : [isHq ? "--crf=18" : "--crf=21"]),
    ...(flags.frames ? [`--frames=${flags.frames}`] : []),
    ...(browser ? [`--browser-executable=${browser}`] : []),
  ];

  console.log(
    `Rendering ${isDraft ? "540p fast draft" : "HD"} MP4 (${usePng ? "png" : "jpeg"} transport, preset=${x264Preset}, ${concurrency} threads${flags.bundle ? ", pre-bundled" : ""}) → ${path.relative(ROOT, outMp4)} ...`
  );
  const res = spawnSync(remotionBin, args, { cwd: ROOT, stdio: "inherit", env });
  if (res.status !== 0) process.exit(res.status ?? 1);
  console.log(`✓ Rendered video: ${outMp4}`);

  if (flags.master && !flags.frames) {
    const mastered = outMp4.replace(/\.mp4$/i, "-master.mp4");
    masterAudioFile(outMp4, mastered);
  }
}

function cmdRenderLong(slug, flags) {
  const projectPath = getProjectPath(slug);
  if (!fs.existsSync(projectPath)) {
    console.error(`Project not found: ${projectPath}`);
    process.exit(1);
  }
  const project = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const outName = safeOutputName(slug);
  const totalFrames = estimateTotalFrames(project);
  const chunkSize = Number(flags["chunk-frames"] || 1800);
  const chunkDir = path.join(ROOT, "output", "chunks", outName);
  fs.mkdirSync(chunkDir, { recursive: true });

  const parts = [];
  let start = 0;
  let idx = 1;
  console.log(`Long-form chunked render for "${slug}": ${totalFrames} total frames (${chunkSize}/chunk)`);

  while (start < totalFrames) {
    const end = Math.min(totalFrames - 1, start + chunkSize - 1);
    const partPath = path.join(chunkDir, `part-${idx}.mp4`);
    console.log(`\n==> Chunk ${idx}: frames ${start}-${end}`);
    cmdRender(slug, {
      ...flags,
      frames: `${start}-${end}`,
      out: path.relative(ROOT, partPath),
      master: false,
    });
    parts.push(path.relative(ROOT, partPath));
    start = end + 1;
    idx++;
  }

  const finalOut = path.join(ROOT, "output", `${outName}.mp4`);
  if (parts.length === 1) {
    fs.copyFileSync(path.resolve(ROOT, parts[0]), finalOut);
    if (!flags["no-master"]) {
      const mastered = path.join(ROOT, "output", `${outName}-master.mp4`);
      masterAudioFile(finalOut, mastered);
    }
  } else {
    cmdStitch(slug, parts, { master: !flags["no-master"] });
  }
}

async function cmdThumbnails(slug, flags = {}) {
  const projectPath = getProjectPath(slug);
  if (!fs.existsSync(projectPath)) {
    console.error(`Project not found: ${projectPath}`);
    process.exit(1);
  }
  const project = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const outDir = path.join(ROOT, "output");
  const outName = safeOutputName(slug);
  fs.mkdirSync(outDir, { recursive: true });

  const browser = detectBrowser();
  const remotionBin = path.join(ROOT, "node_modules", ".bin", "remotion");
  const env = {
    ...process.env,
    ...(browser ? { REMOTION_BROWSER_EXECUTABLE: browser } : {}),
  };

  let tempBundle = null;
  const entryOrBundle = flags.bundle
    ? ensureLinkedBundle(flags.bundle)
    : (tempBundle = buildTempBundle(remotionBin, env)).bundleDir;

  const count = Math.max(3, project.thumbnailVariants?.length ?? 0);
  const labels = ["A", "B", "C", "D", "E"];
  const archetypeOrder = ["dark-thriller", "editorial-cream", "data-split"];
  const baseThumb = project.thumbnail || {
    eyebrow: project.brandName,
    headline: project.title.split(/\s+/).slice(0, 4).join(" ").toUpperCase(),
  };
  const effectiveProject =
    !project.thumbnailVariants || project.thumbnailVariants.length < count
      ? {
          ...project,
          thumbnailVariants: Array.from({ length: count }, (_, idx) => {
            if (project.thumbnailVariants?.[idx]) {
              return project.thumbnailVariants[idx];
            }
            if (baseThumb.archetype) {
              return {
                ...baseThumb,
                archetype: archetypeOrder[idx % archetypeOrder.length],
              };
            }
            return baseThumb;
          }),
        }
      : project;

  try {
    console.log(`Rendering ${count} A/B/C Thumbnail variants in parallel...`);
    const renderedPaths = await Promise.all(
      Array.from({ length: count }, async (_, i) => {
        const tag = labels[i] || String(i + 1);
        const propsPath = path.join(ROOT, "projects", slug, `.thumb-props-${tag}.json`);
        fs.writeFileSync(propsPath, JSON.stringify({ project: effectiveProject, variantIndex: i }));
        const outPng = path.join(outDir, `${outName}-thumb-${tag}.png`);
        const args = [
          "still",
          entryOrBundle,
          "Thumbnail",
          outPng,
          `--props=${propsPath}`,
          "--log=error",
          ...(browser ? [`--browser-executable=${browser}`] : []),
        ];
        try {
          for (let attempt = 1; attempt <= 2; attempt++) {
            try {
              await runCommandAsync(remotionBin, args, { cwd: ROOT, env });
              console.log(`  ✓ Thumbnail Variant ${tag} → output/${outName}-thumb-${tag}.png`);
              return outPng;
            } catch (err) {
              if (attempt === 2) throw err;
              await new Promise((r) => setTimeout(r, 1200));
            }
          }
          return outPng;
        } finally {
          if (fs.existsSync(propsPath)) fs.unlinkSync(propsPath);
        }
      })
    );

    // Create a 3-up horizontal A/B/C comparison strip
    if (renderedPaths.length >= 2) {
      const compareOut = path.join(outDir, `${outName}-thumbs-compare.png`);
      const inputs = [];
      renderedPaths.slice(0, 3).forEach((p) => inputs.push("-i", p));
      const n = Math.min(3, renderedPaths.length);
      const res = spawnSync(
        "ffmpeg",
        [
          "-y",
          ...inputs,
          "-filter_complex",
          `hstack=inputs=${n},scale=1920:-1`,
          "-frames:v",
          "1",
          "-update",
          "1",
          compareOut,
        ],
        { cwd: ROOT, stdio: "inherit" }
      );
      if (res.status === 0) {
        console.log(`✓ Saved A/B/C thumbnail comparison strip: ${compareOut}`);
      }
    }
  } finally {
    if (tempBundle) tempBundle.cleanup();
  }
}

function cmdShort(slug, flags) {
  const projectPath = getProjectPath(slug);
  if (!fs.existsSync(projectPath)) {
    console.error(`Project not found: ${projectPath}`);
    process.exit(1);
  }
  const srcProject = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const targetSlug = flags.out || `${slug}-short`;
  const requestedIds = flags.scenes
    ? String(flags.scenes)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : null;

  const pickedScenes = requestedIds
    ? srcProject.scenes.filter((s) => requestedIds.includes(s.id))
    : srcProject.scenes.slice(0, Math.min(3, srcProject.scenes.length));

  if (pickedScenes.length === 0) {
    console.error("No matching scenes found for Short export.");
    process.exit(1);
  }

  const shortProject = {
    ...srcProject,
    slug: targetSlug,
    format: "9:16",
    resolution: "1080p",
    showProgressBar: true,
    showChapterBar: false,
    scenes: pickedScenes.map((s, idx) => ({
      ...s,
      transition: idx === 0 ? "none" : s.transition || "fade",
    })),
  };

  const outDir = path.join(ROOT, "projects", targetSlug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, "project.json"),
    JSON.stringify(shortProject, null, 2) + "\n"
  );
  console.log(
    `✓ Created 9:16 YouTube Short project at projects/${targetSlug}/project.json (${pickedScenes.length} scenes)`
  );
  if (flags.render) {
    cmdRender(targetSlug, { ...flags, out: undefined });
  }
}

function cmdMaster(slug, flags) {
  const outName = safeOutputName(slug);
  const inMp4 = flags.in
    ? path.resolve(ROOT, String(flags.in))
    : path.join(ROOT, "output", `${outName}.mp4`);
  if (!fs.existsSync(inMp4)) {
    console.error(`Input MP4 not found: ${inMp4}`);
    process.exit(1);
  }
  const outMp4 = flags.out
    ? path.resolve(ROOT, String(flags.out))
    : path.join(ROOT, "output", `${outName}-master.mp4`);
  masterAudioFile(inMp4, outMp4);
}

/**
 * Seamlessly concatenates chunked Remotion MP4s.
 * Defaults to lossless video stream copy (-c:v copy) with clean 48 kHz AAC audio re-encode
 * (~10-15x faster than re-encoding video). Pass --master to fuse YouTube -14 LUFS loudness
 * normalization directly into the single stitch pass! Pass --reencode only for mismatched codecs.
 */
function cmdStitch(slug, parts, flags = {}) {
  if (!slug || parts.length < 2) {
    console.error("Usage: npm run studio -- stitch <slug> [--master] [--reencode] <part1.mp4> <part2.mp4> [...]");
    process.exit(1);
  }
  const outName = safeOutputName(slug);
  const doMaster = Boolean(flags.master);
  const doReencode = Boolean(flags.reencode);
  const outMp4 = flags.out
    ? path.resolve(ROOT, String(flags.out))
    : path.join(ROOT, "output", `${outName}${doMaster ? "-master" : ""}.mp4`);
  fs.mkdirSync(path.dirname(outMp4), { recursive: true });

  if (doReencode) {
    const inputs = [];
    const filterParts = [];
    parts.forEach((p, idx) => {
      inputs.push("-i", path.resolve(ROOT, p));
      filterParts.push(`[${idx}:v][${idx}:a]`);
    });
    const filter = `${filterParts.join("")}concat=n=${parts.length}:v=1:a=1[v][a]`;
    const args = [
      "-y",
      ...inputs,
      "-filter_complex",
      filter,
      "-map",
      "[v]",
      "-map",
      "[a]",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "21",
      "-pix_fmt",
      "yuv420p",
      ...(doMaster ? ["-af", "loudnorm=I=-14:TP=-1.5:LRA=11"] : []),
      "-ar",
      "48000",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      outMp4,
    ];
    const res = spawnSync("ffmpeg", args, { cwd: ROOT, stdio: "inherit" });
    if (res.error) {
      console.error(`Failed to run ffmpeg: ${res.error.message}`);
      process.exit(1);
    }
    if (res.status !== 0) process.exit(res.status ?? 1);
    console.log(`✓ Re-encoded & stitched ${parts.length} chunks → ${outMp4}`);
    return;
  }

  // Lossless MPEG-TS video concat (-c:v copy, 0 DTS warnings) + frame-trimmed audio concat (0ms A/V drift)
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `yt-studio-stitch-${outName}-`));
  console.log(
    `Stitching ${parts.length} chunks via lossless MPEG-TS video copy (-c:v copy${doMaster ? " + -14 LUFS audio master" : ""}) → ${path.relative(ROOT, outMp4)} ...`
  );
  try {
    const absParts = parts.map((p) => path.resolve(ROOT, p));
    const videoOnlyPaths = [];
    const audioFilterSteps = [];
    const audioLabels = [];

    absParts.forEach((partAbs, idx) => {
      const vOnlyPath = path.join(tmpDir, `chunk-v-${String(idx).padStart(3, "0")}.mp4`);
      // Strip audio track losslessly into clean MP4 segment for exact concat demuxing
      const remux = spawnSync(
        "ffmpeg",
        ["-y", "-v", "error", "-i", partAbs, "-map", "0:v:0", "-c:v", "copy", "-an", vOnlyPath],
        { cwd: ROOT, stdio: "inherit" }
      );
      if (remux.status !== 0) process.exit(remux.status ?? 1);
      videoOnlyPaths.push(vOnlyPath);

      // Probe exact video stream duration so trailing AAC encoder padding (~15ms/chunk) never accumulates drift
      const probe = spawnSync(
        "ffprobe",
        ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=duration", "-of", "default=noprint_wrappers=1:nokey=1", partAbs],
        { encoding: "utf8" }
      );
      const vDur = Number.parseFloat(probe.stdout?.trim() || "");
      const inIdx = idx + 1; // input 0 is the concat-demuxed video stream
      const lbl = `[a${idx}]`;
      if (Number.isFinite(vDur) && vDur > 0) {
        audioFilterSteps.push(`[${inIdx}:a]atrim=0:${vDur.toFixed(6)},asetpts=PTS-STARTPTS${lbl}`);
      } else {
        audioFilterSteps.push(`[${inIdx}:a]asetpts=PTS-STARTPTS${lbl}`);
      }
      audioLabels.push(lbl);
    });

    const concatListPath = path.join(tmpDir, "video-concat.txt");
    fs.writeFileSync(
      concatListPath,
      videoOnlyPaths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join("\n") + "\n"
    );

    const concatAudio = `${audioLabels.join("")}concat=n=${absParts.length}:v=0:a=1${
      doMaster ? ",loudnorm=I=-14:TP=-1.5:LRA=11" : ""
    }[aout]`;
    const filterComplex = [...audioFilterSteps, concatAudio].join(";");

    const inputs = ["-f", "concat", "-safe", "0", "-i", concatListPath];
    absParts.forEach((p) => inputs.push("-i", p));

    const args = [
      "-y",
      ...inputs,
      "-filter_complex",
      filterComplex,
      "-map",
      "0:v",
      "-map",
      "[aout]",
      "-c:v",
      "copy",
      "-ar",
      "48000",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      outMp4,
    ];
    const res = spawnSync("ffmpeg", args, { cwd: ROOT, stdio: "inherit" });
    if (res.error) {
      console.error(`Failed to run ffmpeg: ${res.error.message}`);
      process.exit(1);
    }
    if (res.status !== 0) process.exit(res.status ?? 1);
    console.log(`✓ Stitched ${parts.length} chunks${doMaster ? " + mastered (-14 LUFS)" : ""} → ${outMp4}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function cmdContactSheet(slug, flags) {
  const outName = safeOutputName(slug);
  const mp4 = flags.in
    ? path.resolve(ROOT, String(flags.in))
    : flags.draft
    ? path.join(ROOT, "output", `${outName}-draft.mp4`)
    : fs.existsSync(path.join(ROOT, "output", `${outName}-master.mp4`))
    ? path.join(ROOT, "output", `${outName}-master.mp4`)
    : fs.existsSync(path.join(ROOT, "output", `${outName}.mp4`))
    ? path.join(ROOT, "output", `${outName}.mp4`)
    : path.join(ROOT, "output", `${outName}-draft.mp4`);

  if (!fs.existsSync(mp4)) {
    console.error(`Rendered MP4 not found. Run "npm run studio -- render ${slug} --draft" first.`);
    process.exit(1);
  }
  const probe = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "format=duration:stream=width,height",
      "-of",
      "json",
      mp4,
    ],
    { encoding: "utf8" }
  );
  let durSec = 30;
  let isVertical = false;
  try {
    const info = JSON.parse(probe.stdout || "{}");
    durSec = Math.max(9, Number.parseFloat(info?.format?.duration || "30") || 30);
    const s0 = info?.streams?.[0];
    if (s0 && Number(s0.height) > Number(s0.width)) isVertical = true;
  } catch {}
  const sampleFps = (9 / durSec).toFixed(4);
  const tileWidth = isVertical ? 360 : 640;

  const outPng = path.join(ROOT, "output", `${outName}-sheet.png`);
  const res = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      mp4,
      "-vf",
      `fps=${sampleFps},scale=${tileWidth}:-1,tile=3x3`,
      "-frames:v",
      "1",
      "-update",
      "1",
      outPng,
    ],
    { cwd: ROOT, stdio: "inherit" }
  );
  if (res.status !== 0) process.exit(res.status ?? 1);
  console.log(`✓ Saved contact sheet: ${outPng}`);
}

/**
 * Encodes a crisp <18 MB 720p inline preview MP4 atomically (temp file -> decode check -> rename).
 */
function cmdPreview(slug, flags = {}) {
  const outName = safeOutputName(slug);
  const inMp4 = flags.in
    ? path.resolve(ROOT, String(flags.in))
    : fs.existsSync(path.join(ROOT, "output", `${outName}-master.mp4`))
    ? path.join(ROOT, "output", `${outName}-master.mp4`)
    : path.join(ROOT, "output", `${outName}.mp4`);

  if (!fs.existsSync(inMp4)) {
    console.error(`Input MP4 not found for preview: ${inMp4}`);
    process.exit(1);
  }
  const outMp4 = flags.out
    ? path.resolve(ROOT, String(flags.out))
    : path.join(ROOT, "output", `${outName}-preview-720p.mp4`);
  fs.mkdirSync(path.dirname(outMp4), { recursive: true });

  // Probe duration & orientation so 16:9 scales to 1280x720 and 9:16 Shorts scale to 720x1280
  const probe = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "format=duration:stream=width,height",
      "-of",
      "json",
      inMp4,
    ],
    { encoding: "utf8" }
  );
  let durSec = 600;
  let isVertical = false;
  try {
    const info = JSON.parse(probe.stdout || "{}");
    durSec = Math.max(10, Number.parseFloat(info?.format?.duration || "600") || 600);
    const s0 = info?.streams?.[0];
    if (s0 && Number(s0.height) > Number(s0.width)) isVertical = true;
  } catch {}
  const targetKbpsTotal = Math.floor((16.8 * 8192) / durSec);
  const audioKbps = durSec > 720 ? 72 : 96;
  const maxCap = durSec <= 120 ? 900 : 220;
  const videoMaxKbps = Math.max(60, Math.min(maxCap, targetKbpsTotal - audioKbps));
  const bufKbps = Math.max(1500, videoMaxKbps * 5);
  const scaleFilter = isVertical ? "scale=720:1280:flags=lanczos" : "scale=1280:720:flags=lanczos";

  const tmpMp4 = path.join(os.tmpdir(), `yt-studio-preview-${outName}-${Date.now()}.mp4`);
  console.log(
    `Encoding <18 MB ${isVertical ? "720x1280 portrait" : "1280x720"} inline preview (${durSec.toFixed(0)}s, maxrate=${videoMaxKbps}k, audio=${audioKbps}k) → ${path.relative(ROOT, outMp4)} ...`
  );
  try {
    const enc = spawnSync(
      "ffmpeg",
      [
        "-y",
        "-v",
        "error",
        "-i",
        inMp4,
        "-vf",
        scaleFilter,
        "-c:v",
        "libx264",
        "-preset",
        "superfast",
        "-crf",
        isVertical && durSec <= 120 ? "22" : "25",
        "-maxrate",
        `${videoMaxKbps}k`,
        "-bufsize",
        `${bufKbps}k`,
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        `${audioKbps}k`,
        "-ar",
        "48000",
        "-movflags",
        "+faststart",
        tmpMp4,
      ],
      { cwd: ROOT, stdio: "inherit" }
    );
    if (enc.status !== 0) process.exit(enc.status ?? 1);

    const check = spawnSync("ffmpeg", ["-v", "error", "-i", tmpMp4, "-f", "null", "-"], {
      cwd: ROOT,
      stdio: "inherit",
    });
    if (check.status !== 0) {
      throw new Error("720p preview failed ffmpeg decode verification!");
    }

    fs.copyFileSync(tmpMp4, outMp4);
    const mb = (fs.statSync(outMp4).size / (1024 * 1024)).toFixed(1);
    console.log(`✓ Verified 720p preview (${mb} MB, 0 decode errors): ${outMp4}`);
  } finally {
    if (fs.existsSync(tmpMp4)) fs.unlinkSync(tmpMp4);
  }
}

/**
 * Fast parallel QA still generator: bundles once, picks opening + early/late frames per scene,
 * and renders stills concurrently (default 4 workers) with automatic cold-Chrome retry.
 */
async function cmdQaStills(slug, flags = {}) {
  const projectPath = getProjectPath(slug);
  if (!fs.existsSync(projectPath)) {
    console.error(`Project not found: ${projectPath}`);
    process.exit(1);
  }
  const project = JSON.parse(fs.readFileSync(projectPath, "utf8"));
  const outName = safeOutputName(slug);
  const outDir = flags.out
    ? path.resolve(ROOT, String(flags.out))
    : path.join(os.tmpdir(), `qa-stills-${outName}`);
  fs.mkdirSync(outDir, { recursive: true });

  const propsPath = path.join(outDir, ".qa-props.json");
  fs.writeFileSync(propsPath, JSON.stringify({ project }));

  const fps = project.fps ?? 30;
  const tf = project.transitionFrames ?? 14;
  const jobs = [];
  let cursor = 0;

  project.scenes.forEach((s, i) => {
    const durSec = estimateSceneSec(s);
    const durFrames = Math.max(fps * 2, Math.round(durSec * fps));
    const idxTag = String(i + 1).padStart(2, "0");
    if (i === 0) {
      jobs.push({ name: `${idxTag}a0-opening`, frame: cursor + Math.round(1.5 * fps) });
    }
    const midFrame = cursor + Math.round(durFrames * 0.42);
    const lateFrame = cursor + Math.max(Math.round(durFrames * 0.88), durFrames - Math.round(2.0 * fps));
    jobs.push({ name: `${idxTag}a-${s.id}-mid`, frame: midFrame });
    jobs.push({ name: `${idxTag}b-${s.id}-late`, frame: lateFrame });

    cursor += durFrames;
    if (i < project.scenes.length - 1 && s.transition !== "none") {
      cursor -= Math.min(tf, Math.floor(durFrames / 3));
    }
  });

  const browser = detectBrowser();
  const remotionBin = path.join(ROOT, "node_modules", ".bin", "remotion");
  const env = {
    ...process.env,
    ...(browser ? { REMOTION_BROWSER_EXECUTABLE: browser } : {}),
  };

  let tempBundle = null;
  const entryOrBundle = flags.bundle
    ? ensureLinkedBundle(flags.bundle)
    : (tempBundle = buildTempBundle(remotionBin, env)).bundleDir;

  const usePng = Boolean(flags.png);
  const ext = usePng ? "png" : "jpg";
  const defaultWorkers = Math.min(4, os.cpus().length + 1);
  const workers = Math.max(1, Math.min(Number(flags.concurrency) || defaultWorkers, jobs.length));
  console.log(`Rendering ${jobs.length} QA stills in parallel (${workers} workers, ${ext.toUpperCase()}) → ${outDir} ...`);

  let nextIdx = 0;
  try {
    await Promise.all(
      Array.from({ length: workers }, async () => {
        while (nextIdx < jobs.length) {
          const item = jobs[nextIdx++];
          const outFile = path.join(outDir, `${item.name}.${ext}`);
          const args = [
            "still",
            entryOrBundle,
            "ExplainerVideo",
            outFile,
            `--props=${propsPath}`,
            `--frame=${item.frame}`,
            ...(usePng ? [] : ["--image-format=jpeg", "--jpeg-quality=84", "--scale=0.67"]),
            "--log=error",
            ...(browser ? [`--browser-executable=${browser}`] : []),
          ];
          for (let attempt = 1; attempt <= 3; attempt++) {
            try {
              await runCommandAsync(remotionBin, args, { cwd: ROOT, env, stdio: "pipe" });
              console.log(`  ✓ ${item.name}.${ext} (frame ${item.frame})`);
              break;
            } catch (err) {
              if (attempt === 3) throw err;
              await new Promise((r) => setTimeout(r, 1200));
            }
          }
        }
      })
    );
    console.log(`✓ Rendered ${jobs.length} QA stills in ${outDir}`);
  } finally {
    if (fs.existsSync(propsPath)) fs.unlinkSync(propsPath);
    if (tempBundle) tempBundle.cleanup();
  }
}

/**
 * Turbo single-bundle pre-flight: runs tsc check, builds ONE shared Remotion bundle,
 * renders A/B/C thumbnails + fast QA stills for <slug> (and paired <slug>-short if present),
 * and checks 8:00+ mid-roll eligibility + chapters in ~18s instead of ~2m.
 */
async function cmdPrep(slug, flags = {}) {
  if (!slug) {
    console.error("Usage: npm run studio -- prep <slug> [--with-short] [--out /tmp/qa] [--skip-audit]");
    process.exit(1);
  }
  const shortSlug = `${slug}-short`;
  const hasShort = Boolean(flags["with-short"]) || fs.existsSync(getProjectPath(shortSlug));

  if (!flags["skip-audit"]) {
    console.log(`==> [0/3] Auditing episode against SHOW_BIBLE.md...`);
    const auditRes = auditProjectAgainstShowBible(slug);
    if (!auditRes.isLegacyExempt) {
      printAuditReport(auditRes);
      if (!auditRes.ok) process.exit(1);
    }
    if (hasShort && fs.existsSync(getProjectPath(shortSlug))) {
      const shortAudit = auditProjectAgainstShowBible(shortSlug);
      if (!shortAudit.isLegacyExempt) {
        printAuditReport(shortAudit);
        if (!shortAudit.ok) process.exit(1);
      }
    }
  }

  console.log(`==> [1/3] Running TypeScript build check...`);
  const tscBin = path.join(ROOT, "node_modules", ".bin", "tsc");
  const check = spawnSync(tscBin, ["--noEmit"], { cwd: ROOT, stdio: "inherit" });
  if (check.status !== 0) process.exit(check.status ?? 1);

  const browser = detectBrowser();
  const remotionBin = path.join(ROOT, "node_modules", ".bin", "remotion");
  const env = {
    ...process.env,
    ...(browser ? { REMOTION_BROWSER_EXECUTABLE: browser } : {}),
  };

  console.log(`==> [2/3] Building single shared Remotion bundle for thumbnails + QA stills...`);
  const tempBundle = buildTempBundle(remotionBin, env);

  try {
    const project = JSON.parse(fs.readFileSync(getProjectPath(slug), "utf8"));
    if ((project.format || "16:9") === "16:9" && !flags["no-thumbs"]) {
      await cmdThumbnails(slug, { ...flags, bundle: tempBundle.bundleDir });
    }
    const baseOut = flags.out
      ? path.resolve(ROOT, String(flags.out))
      : path.join(os.tmpdir(), `qa-stills-${safeOutputName(slug)}`);
    await cmdQaStills(slug, { ...flags, bundle: tempBundle.bundleDir, out: baseOut });

    if (hasShort && fs.existsSync(getProjectPath(shortSlug))) {
      await cmdQaStills(shortSlug, {
        ...flags,
        bundle: tempBundle.bundleDir,
        out: `${baseOut}-short`,
      });
    }
  } finally {
    tempBundle.cleanup();
  }

  console.log(`==> [3/3] Generating YouTube chapters & checking mid-roll eligibility...`);
  cmdStoryboard(slug);
}

function dispatchWorkflowForSlug(targetRepo, slug, chunks, draft, renderThumbs, renderPreview) {
  const args = [
    "workflow",
    "run",
    "render.yml",
    "--repo",
    targetRepo,
    "-f",
    `slug=${slug}`,
    "-f",
    `chunks=${chunks}`,
    "-f",
    `draft=${draft}`,
    "-f",
    `render_thumbnails=${renderThumbs}`,
    "-f",
    `render_preview=${renderPreview}`,
  ];
  console.log(
    `Dispatching parallel GitHub Actions render on ${targetRepo} for "${slug}" (chunks=${chunks}, draft=${draft}, thumbs=${renderThumbs}, preview=${renderPreview})...`
  );
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = spawnSync("gh", args, { cwd: ROOT, stdio: "inherit" });
    if (res.status === 0) return;
    if (attempt < 4) {
      console.log(`Waiting 3s for GitHub Actions workflow indexer (attempt ${attempt}/4)...`);
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 3000);
    } else {
      process.exit(res.status ?? 1);
    }
  }
}

async function main() {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  const [command, slug] = positional;

  switch (command) {
    case "channels":
      cmdChannels();
      break;
    case "channel-new":
      cmdChannelNew(slug, flags);
      break;
    case "list":
      cmdList();
      break;
    case "new":
      cmdNew(slug, flags);
      break;
    case "audit":
      cmdAudit(slug, flags);
      break;
    case "storyboard":
      cmdStoryboard(slug);
      break;
    case "prep":
      await cmdPrep(slug, flags);
      break;
    case "audio-assets": {
      const res = spawnSync("python3", [path.join(ROOT, "scripts", "generate-audio-assets.py")], {
        cwd: ROOT,
        stdio: "inherit",
      });
      if (res.status !== 0) process.exit(res.status ?? 1);
      break;
    }
    case "fetch":
      if (!slug || !flags.query) {
        console.error('Usage: npm run studio -- fetch <slug> --query "ocean cable" [--source auto|openverse|wikimedia|pexels|pixabay] [--type image|video] [--limit 3]');
        process.exit(1);
      }
      await fetchMedia({
        slug,
        query: flags.query,
        source: flags.source || "auto",
        type: flags.type || "image",
        limit: Number(flags.limit || 3),
      });
      break;
    case "render":
      cmdRender(slug, flags);
      break;
    case "render-long":
      cmdRenderLong(slug, flags);
      break;
    case "render-ci": {
      if (!slug) {
        console.error("Usage: npm run studio -- render-ci <slug> [--with-short] [--chunks auto] [--private] [--draft] [--no-thumbs] [--no-preview] [--skip-audit]");
        process.exit(1);
      }
      const shortSlug = `${slug}-short`;
      const includeShort = Boolean(flags["with-short"]) && fs.existsSync(getProjectPath(shortSlug));

      if (!flags["skip-audit"]) {
        const mainAudit = auditProjectAgainstShowBible(slug);
        if (!mainAudit.isLegacyExempt && !mainAudit.ok) {
          printAuditReport(mainAudit);
          process.exit(1);
        }
        if (includeShort) {
          const shortAudit = auditProjectAgainstShowBible(shortSlug);
          if (!shortAudit.isLegacyExempt && !shortAudit.ok) {
            printAuditReport(shortAudit);
            process.exit(1);
          }
        }
      }

      const usePrivate = Boolean(flags.private) || isPrivateProject(slug);
      const draft = flags.draft ? "true" : "false";
      const renderThumbs = flags["no-thumbs"] ? "false" : "true";
      const renderPreview = flags["no-preview"] ? "false" : "true";

      let targetRepo = "kialo29/yt-studio";
      if (!usePrivate) {
        const slugsToSync = includeShort ? [slug, shortSlug] : [slug];
        targetRepo = syncSlugsToPublicWorker(slugsToSync);
      } else {
        const originRes = spawnSync("git", ["remote", "get-url", "origin"], { cwd: ROOT, encoding: "utf8" });
        const m = (originRes.stdout || "").trim().match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/i);
        if (m) targetRepo = m[1];
      }

      const mainProject = JSON.parse(fs.readFileSync(getProjectPath(slug), "utf8"));
      const isMainVertical = (mainProject.format || "16:9") === "9:16";
      const mainChunks = String(flags.chunks || (isMainVertical ? 6 : "auto"));

      dispatchWorkflowForSlug(
        targetRepo,
        slug,
        mainChunks,
        draft,
        isMainVertical ? "false" : renderThumbs,
        renderPreview
      );

      if (includeShort) {
        await new Promise((r) => setTimeout(r, 3500));
        dispatchWorkflowForSlug(targetRepo, shortSlug, "6", draft, "false", renderPreview);
      }

      console.log(`✓ Triggered GitHub Actions render on ${targetRepo}! Check progress with: gh run list --repo ${targetRepo} --workflow render.yml --limit 4`);
      break;
    }
    case "thumbnails":
      await cmdThumbnails(slug, flags);
      break;
    case "qa-stills":
      await cmdQaStills(slug, flags);
      break;
    case "preview":
      cmdPreview(slug, flags);
      break;
    case "short":
      cmdShort(slug, flags);
      break;
    case "master":
      cmdMaster(slug, flags);
      break;
    case "stitch":
      cmdStitch(slug, positional.slice(2), flags);
      break;
    case "sheet":
      cmdContactSheet(slug, flags);
      break;
    case "voice-free": {
      if (!slug) {
        console.error("Usage: npm run studio -- voice-free <slug> [--voice en-US-AndrewMultilingualNeural] [--rate +4%]");
        process.exit(1);
      }
      const pyArgs = [path.join(ROOT, "scripts", "voice-free.py"), slug];
      if (flags.voice) pyArgs.push("--voice", String(flags.voice));
      if (flags.rate) pyArgs.push("--rate", String(flags.rate));
      if (flags.pitch) pyArgs.push("--pitch", String(flags.pitch));
      if (flags.pad) pyArgs.push("--pad", String(flags.pad));
      const res = spawnSync("python3", pyArgs, { cwd: ROOT, stdio: "inherit" });
      if (res.status !== 0) process.exit(res.status ?? 1);
      break;
    }
    case "sync-audio":
      syncLocalAudio(slug);
      break;
    case "assets": {
      const illusDir = path.join(ROOT, "public", "assets", "illustrations");
      const files = fs.existsSync(illusDir)
        ? fs.readdirSync(illusDir).filter((f) => /\.(jpg|jpeg|png|webp|svg)$/i.test(f)).sort()
        : [];
      console.log(`\nMARGINAL. Reusable Visual Asset Bank\n${"═".repeat(48)}`);
      console.log(`\n1. Editorial Illustrations (${files.length}) — public/assets/illustrations/`);
      for (const f of files) {
        const id = f.replace(/\.[^.]+$/, "");
        const kb = Math.round(fs.statSync(path.join(illusDir, f)).size / 1024);
        console.log(`   • ${id.padEnd(26)} (${kb} KB)`);
      }
      console.log(`\n2. Animated Editorial Character Cast (10 Archetypes × 6 Moods) — src/components/assets/EditorialCharacters.tsx`);
      console.log(`   Characters: economist, central-banker, commuter, homebuyer, ceo-exec, regulator, retail-investor, shopper, founder, retiree`);
      console.log(`   Moods: neutral | pointing | thinking | shocked | celebrating | stressed (+ speech/thought bubbles)`);
      console.log(`\n3. Animated SVG Editorial Icons (40) — src/components/assets/EditorialIcons.tsx`);
      console.log(`   Categories: finance (10), tax (8), trade (8), economy (8), editorial (6)`);
      console.log(`\n4. Broadcast Motion Props & Maps (8) — EditorialProps.tsx & RegionalMaps.tsx`);
      console.log(`   • WorldTradeMap (14 global hubs)  • EuropeUkMap (13 UK/Europe hubs + country highlights)`);
      console.log(`   • NewspaperHeadlineCard           • SecFilingCallout`);
      console.log(`   • ReceiptBreakdown                • WhiteboardProp`);
      console.log(`   • EditorialStamp                  • StickerCutout`);
      console.log(`\n5. V2.1 Overlap-Proof Declarative Scene Engine: "type": "documentary" (+ "shot_sequence")`);
      console.log(`   Modes: photo_bars | primary_filing | proportion_split | open_waterfall | dual_bars_stack | step_chain | photo_timeline | scorecard | binge_bridge | short_photo_filing | short_stat_photo\n`);
      break;
    }
    case "breeze-voices":
      await listBreezeVoices({ search: flags.search });
      break;
    case "voice-breeze":
      await generateBreezeVoiceover(slug, {
        voiceId: flags.voice,
        modelId: flags.model || "breeze-tts-2",
        languageCode: flags.lang || "en",
        guidanceScale: flags.guidance ? Number(flags.guidance) : 2.0,
        speed: flags.speed ? Number(flags.speed) : 1.0,
        padSec: flags.pad ? Number(flags.pad) : 0.45,
        onlyScene: flags.only ? String(flags.only) : undefined,
        concurrency: flags.concurrency ? Number(flags.concurrency) : 4,
      });
      break;
    case "vault":
      cmdVaultSync(flags);
      break;
    case "vault-download":
      cmdVaultDownload(slug, flags);
      break;
    case "vault-status":
      cmdVaultStatus(slug, positional[2], flags);
      break;
    default:
      console.log(`yt-studio CLI — Multi-Channel YouTube Video & Animation Studio

Commands:
  channels                                         List configured channels (economics, history, star-wars, ...)
  channel-new <id> [--brand "..."] [--theme ...]   Scaffold a new channel (rules, config, assets, custom components)
  list                                             List all video projects across all channels
  vault [--no-previews] [--force-packs]            Sync categorized vault/ library (merges primary + yt-studio-render Releases)
  vault-download <slug> [--out <dir>]              Download latest Master MP4 + Preview + A/B/C Thumbnails for a video
  vault-status <slug> <status> [--youtube url]     Update status (idea|draft|rendered|scheduled|published), pillar, or variety
  assets                                           List shared & per-channel visual asset banks + documentary modes
  new <slug> --episode-format <...> --tier <...>   Scaffold project (requires Pre-Flight Intake classification!)
  audit <slug> [--with-short]                      Validate episode against SHOW_BIBLE.md (promise tree, photos, endings)
  prep <slug> [--with-short] [--out /tmp/qa]       Run audit + tsc + single-bundle A/B/C thumbs + QA stills + chapters
  audio-assets                                     Generate royalty-free editorial SFX & ambient music beds
  storyboard <slug>                                Preview timing, mid-roll eligibility & export YouTube chapters
  fetch <slug> --query "..." [--type ...]          Download free stock images/video (Openverse/Wikimedia/Pexels/Pixabay)
  render <slug> [--bundle dir] [--draft] [--hq]    Fast JPEG/veryfast MP4 render (or --still N / --thumbnail)
  render-long <slug> [--chunk-frames 1800]         Auto-chunk, lossless MP4 stitch & -14 LUFS master 8-15 min MP4s
  render-ci <slug> [--with-short] [--private]      Unlimited free 16-runner cloud render via yt-studio-render (or --private)
  thumbnails <slug> [--bundle dir]                 Render 3 A/B/C thumbnail variants in parallel + comparison strip
  qa-stills <slug> [--png] [--out dir]             Render fast 720p JPEG opening + mid/late QA stills in parallel
  preview <slug> [--in path] [--out path]          Encode & decode-verify a <18 MB 720p inline preview MP4
  short <slug> [--scenes id1,id2] [--render]       Repurpose long-form scenes into a 9:16 YouTube Short
  master <slug>                                    Normalize rendered MP4 audio to YouTube -14 LUFS loudness
  stitch <slug> [--master] <p1.mp4> <p2.mp4> ...   Lossless MP4 concat-demuxer stitch (+ optional single-pass -14 LUFS)
  sheet <slug> [--in path]                         Generate a 3x3 storyboard contact sheet from rendered MP4
  voice-free <slug> [--voice <name>]               Generate 100% free neural voiceover + word-synced captions (edge-tts)
  sync-audio <slug>                                Sync local <scene-id>.mp3 files & update scene durations
  breeze-voices [--search "..."]                   List available voices on your Breeze Blue account
  voice-breeze <slug> [--concurrency 8]            Generate directed Breeze Blue TTS 2 voiceover in parallel + timestamps
`);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
