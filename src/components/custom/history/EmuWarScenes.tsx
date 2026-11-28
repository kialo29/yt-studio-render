import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WordTiming } from "../../../schema";
import { findWordStartFrame } from "../../../utils/beats";
import {
  ActionStamp,
  ChronicleHud,
  ComicBubble,
  FONT_COMIC,
  FONT_MONO,
  FONT_SERIF,
  OS,
  OsAmbushBush,
  OsCharacter,
  OsEmu,
  OsForegroundWheat,
  OsLewisGun,
  OsOfficeDesk,
  OsParliamentBench,
  OsSteelFence,
  OsTruck,
} from "./EmuWarAssets";
import {
  CameraRig,
  CurvedBattleArrow,
  DebrisBurst,
  DustTrail,
  ReactionCutaway,
  SpeedLines,
  TacticalUnitBlock,
  TracerVolley,
} from "./HistoryAnimationEngine";

interface SceneProps {
  data?: Record<string, unknown>;
  durationFrames?: number;
  wordTimings?: WordTiming[];
}

function trig(
  wordTimings: WordTiming[] | undefined,
  keyword: string,
  fps: number,
  fallbackSec: number,
  leadSec = 0.22
): number {
  const fb = Math.max(0, Math.round(fallbackSec * fps));
  const hit = findWordStartFrame(wordTimings, keyword, fps, fb);
  return Math.max(0, hit - Math.round(leadSec * fps));
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

// ============================================================================
// ACT 1: THE BIRD INVASION (1932)
// Live Choreography: Map Hook -> Meredith Facepalm Cutaway -> Walking Farmer ->
// Falling Crash Arrow -> Fence Shatter + Panic-Running Farmer + Emu Stampede!
// ============================================================================

export const EmuAct1Invasion: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLost = trig(wordTimings, "lost", fps, 6.2, 0.2);
  const fWwi = trig(wordTimings, "world war", fps, 12.2, 0.25);
  const fCrash = trig(wordTimings, "depression", fps, 21.0, 0.25);
  const fEmus = trig(wordTimings, "twenty thousand", fps, 27.0, 0.35);
  const fSmash = trig(wordTimings, "smashed", fps, 34.5, 0.25);
  const fBuffet = trig(wordTimings, "buffet", fps, 39.2, 0.3);
  const fRabbits = trig(wordTimings, "rabbits", fps, 45.5, 0.35);

  const isMapPhase = frame < fWwi;
  const isStampede = frame >= fEmus;

  // PHASE A: AUSTRALIA MAP COLD OPEN -> DRAMATIC FACEPALM CUTAWAY ON "LOST"!
  if (isMapPhase) {
    const showLostCutaway = frame >= fLost + 6 && frame < fWwi;
    const mapZoom = interpolate(frame, [0, Math.max(24, fLost)], [1.0, 1.12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const walkIn = clamp01(frame / 28);
    const merX = interpolate(walkIn, [0, 1], [-140, 140], { easing: Easing.out(Easing.cubic) });
    const emuX = interpolate(walkIn, [0, 1], [-140, 145], { easing: Easing.out(Easing.cubic) });
    const lostIn =
      frame >= fLost ? spring({ frame: frame - fLost, fps, config: { damping: 11, stiffness: 180 } }) : 0;

    return (
      <AbsoluteFill style={{ backgroundColor: "#8ECAE6", overflow: "hidden" }}>
        <CameraRig zoom={mapZoom} frame={frame}>
          <Img
            src={staticFile("channels/history/assets/emu-bg-outback-map.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Animated red invasion arrows sweeping into Western Australia */}
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <CurvedBattleArrow x1={1240} y1={720} cx={950} cy={520} x2={650} y2={560} color={OS.crimson} progress={clamp01((frame - 12) / 40)} />
            <CurvedBattleArrow x1={820} y1={310} cx={710} cy={420} x2={640} y2={535} color="#78350F" progress={clamp01((frame - 22) / 36)} />
          </svg>

          {/* Major Meredith marching in saluting! */}
          <div style={{ position: "absolute", left: merX, bottom: 82 }}>
            <OsCharacter
              role="meredith"
              mood="smug"
              pose={walkIn < 0.95 ? "walk" : "salute"}
              frame={frame}
              talking={frame > 18}
              scale={1.65}
              label="AUSTRALIAN ARMY"
            />
          </div>

          {/* Smug Emu strutting in from the right! */}
          <div style={{ position: "absolute", right: emuX, bottom: 88 }}>
            <OsEmu
              frame={frame}
              pose={walkIn < 0.95 ? "strut" : "idle"}
              facing="left"
              sunglasses
              scale={1.68}
            />
            <div
              style={{
                marginTop: 8,
                padding: "5px 16px",
                borderRadius: 8,
                backgroundColor: OS.cream,
                border: `2.5px solid ${OS.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 900,
                textAlign: "center",
                boxShadow: "3px 3px 0 rgba(0,0,0,0.22)",
              }}
            >
              20,000 EMUS
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 195,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "14px 34px",
                borderRadius: 16,
                backgroundColor: OS.cream,
                border: `4.5px solid ${OS.ink}`,
                boxShadow: "8px 8px 0 rgba(0,0,0,0.25)",
                fontFamily: FONT_COMIC,
                fontSize: 44,
                fontWeight: 900,
                color: OS.ink,
              }}
            >
              10,000 BULLETS vs. GIANT BIRDS
            </div>
          </div>
        </CameraRig>

        <ChronicleHud year="NOV 1932" chapter="01 · THE GREAT EMU WAR" />

        {/* DRAMATIC OVERSIMPLIFIED CLOSE-UP CUTAWAY ON "LOST"! */}
        {showLostCutaway && (
          <ReactionCutaway
            frame={frame - fLost}
            bgColor="#FEE2E2"
            burstColor="#FCA5A5"
            headline="AND THE ARMY LOST."
            subline="WESTERN AUSTRALIA · NOVEMBER 1932"
          >
            <div style={{ display: "flex", alignItems: "flex-end", gap: 90, marginBottom: 80 }}>
              <OsCharacter
                role="meredith"
                mood="deadpan"
                pose="facepalm"
                frame={frame}
                hatPop={clamp01((frame - fLost) / 14)}
                scale={2.45}
              />
              <OsEmu frame={frame} pose="strut" facing="left" sunglasses medal scale={2.55} />
            </div>
            <div style={{ position: "absolute", top: 72 }}>
              <ActionStamp text="EMUS 1 · ARMY 0" color={OS.crimson} progress={lostIn} rotate={-3} fontSize={44} />
            </div>
          </ReactionCutaway>
        )}
      </AbsoluteFill>
    );
  }

  // PHASE B & C: LIVE WHEAT FARM -> WALKING FARMER -> CRASHING STOCK ARROW -> PANIC SPRINT + SHATTERING FENCE!
  const localFarmF = frame - fWwi;
  const crashT = frame >= fCrash ? clamp01((frame - fCrash) / 16) : 0;
  const smashT = frame >= fSmash ? clamp01((frame - fSmash) / 28) : 0;
  const buffetIn =
    frame >= fBuffet ? spring({ frame: frame - fBuffet, fps, config: { damping: 13, stiffness: 160 } }) : 0;
  const rabbitT = frame >= fRabbits ? clamp01((frame - fRabbits) / 60) : 0;

  // Active Farmer Blocking! Walks out admiring crops -> recoils backward on crash -> PANIC SPRINTS left/right during stampede!
  const farmerWalkIn = interpolate(localFarmF, [0, 52], [-180, 270], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const crashKnockback = frame >= fCrash && !isStampede ? interpolate(crashT, [0, 0.4, 1], [0, -75, -45]) : 0;
  const panicPace = isStampede ? Math.sin((frame - fEmus) * 0.085) * 140 : 0;
  const farmerX = farmerWalkIn + crashKnockback + panicPace;
  const farmerFacing: "right" | "left" = isStampede && Math.cos((frame - fEmus) * 0.085) < 0 ? "left" : "right";
  const farmerPose = isStampede
    ? "panicRun"
    : localFarmF < 52
    ? "walk"
    : frame >= fCrash && frame < fCrash + 30
    ? "facepalm"
    : "idle";
  const farmerHatPop =
    frame >= fCrash && frame < fCrash + 18
      ? (frame - fCrash) / 18
      : frame >= fSmash && frame < fSmash + 18
      ? (frame - fSmash) / 18
      : 0;

  // Dynamic Camera Rig: subtle zoom-in during stampede + impact shake on crash & fence smash!
  const camZoom = isStampede
    ? interpolate(frame, [fEmus, fEmus + 36], [1.0, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1.0;
  const camShake =
    frame >= fCrash && frame < fCrash + 14
      ? (1 - (frame - fCrash) / 14) * 18
      : frame >= fSmash && frame < fSmash + 20
      ? (1 - (frame - fSmash) / 20) * 24
      : 0;

  // Herd of 10 animated running Emus with true depth scaling + periodic pecking & dust trails!
  const emuHerd = Array.from({ length: 10 }, (_, idx) => {
    const startDelay = idx * 3;
    const localF = Math.max(0, frame - fEmus - startDelay);
    const lane = idx % 4;
    const speed = 11 + lane * 3.2;
    const rawX = 1880 - localF * speed + idx * 195;
    const wrappedX = ((((rawX + 280) % 2300) + 2300) % 2300) - 240;
    const laneY = [515, 595, 685, 780][lane];
    const laneScale = [0.54, 0.78, 1.06, 1.32][lane];
    return { x: isStampede ? wrappedX : 2100, y: laneY, sc: laneScale, phase: idx * 1.4, lane };
  });

  // Falling Great Depression Stock Arrow smashing down from sky on "Depression"!
  const arrowDropY = interpolate(crashT, [0, 1], [-420, 210], { easing: Easing.bounce });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CameraRig zoom={camZoom} shakeAmp={camShake} frame={frame}>
        <Img
          src={staticFile("channels/history/assets/emu-bg-wheatfarm.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* Crashing Red Stock-Price Arrow slamming down from the sky on "Depression"! */}
        {frame >= fCrash && !isStampede && (
          <div
            style={{
              position: "absolute",
              right: 120,
              top: arrowDropY,
              zIndex: 24,
              backgroundColor: OS.cream,
              border: `5px solid ${OS.crimson}`,
              borderRadius: 20,
              padding: "24px 36px",
              boxShadow: "10px 10px 0 rgba(0,0,0,0.28)",
              transform: `rotate(${interpolate(crashT, [0, 1], [-18, -3]).toFixed(1)}deg)`,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: OS.crimson }}>
              1930s GREAT DEPRESSION CRASH
            </div>
            <div style={{ fontFamily: FONT_COMIC, fontSize: 48, fontWeight: 900, color: OS.ink, marginTop: 4 }}>
              WHEAT PRICES 📉 −60%
            </div>
          </div>
        )}
        <DebrisBurst progress={frame >= fCrash ? clamp01((frame - fCrash - 4) / 26) : 0} originX={1320} originY={360} kind="papers" count={8} />

        {/* Shattering Wooden Fence Debris Explosion on "smashed"! */}
        <DebrisBurst progress={smashT} originX={1160} originY={660} kind="wood" count={12} />
        <DebrisBurst progress={smashT} originX={1160} originY={640} kind="feathers" count={8} />

        {/* STAMPEDE OF 10 ANIMATED EMUS + ROLLING DUST TRAILS! */}
        {isStampede &&
          emuHerd.map((e, i) => (
            <React.Fragment key={i}>
              {e.lane >= 2 && e.x > 0 && e.x < 1920 && (
                <DustTrail frame={frame + i * 5} x={e.x + 110} y={e.y + 180} direction="right" scale={0.75} />
              )}
              <div style={{ position: "absolute", left: e.x, top: e.y, zIndex: Math.round(10 + e.y / 50) }}>
                <OsEmu
                  frame={frame}
                  pose={frame >= fBuffet && i % 2 === 1 ? "idle" : "sprint"}
                  pecking={frame >= fBuffet && i % 2 === 1}
                  facing="left"
                  sunglasses={i === 0 || i === 4}
                  scale={e.sc}
                  phaseOffset={e.phase}
                />
              </div>
            </React.Fragment>
          ))}

        {/* Actively Moving WA Farmer (walks in -> shocked by crash -> panic-sprints through wheat!) */}
        {isStampede && <DustTrail frame={frame} x={farmerX + 80} y={1020} direction={farmerFacing === "right" ? "left" : "right"} scale={0.8} />}
        <div style={{ position: "absolute", left: farmerX, bottom: 26, zIndex: 28 }}>
          <div style={{ position: "absolute", bottom: 425, left: -24, width: 380 }}>
            <ComicBubble
              text={
                frame >= fRabbits
                  ? "NOW RABBITS TOO?!"
                  : isStampede
                  ? "MY WHEAT!! STOP THEM!!"
                  : crashT > 0.2
                  ? "Well, it can't get any worse..."
                  : "Ah, peaceful wheat farming!"
              }
              tone={isStampede ? "red" : "white"}
              progress={1}
              maxWidth={370}
            />
          </div>
          <OsCharacter
            role="farmer"
            mood={isStampede ? "panicking" : crashT > 0.2 ? "shocked" : "happy"}
            pose={farmerPose}
            facing={farmerFacing}
            hatPop={farmerHatPop}
            talking
            frame={frame}
            scale={1.78}
          />
        </div>

        {/* Hopping Rabbits pouring in behind the broken fence! */}
        {rabbitT > 0.02 && (
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 30 }}>
            {[0, 1, 2, 3, 4, 5].map((r) => {
              const rx = 1860 - (rabbitT * 1550 + r * 145);
              const hop = Math.abs(Math.sin(frame * 0.55 + r)) * -52;
              return (
                <svg key={r} width="82" height="72" viewBox="0 0 68 60" style={{ position: "absolute", left: rx, bottom: 75 + (r % 2) * 35 - hop }}>
                  <ellipse cx="36" cy="40" rx="18" ry="12" fill="#D4D4D8" stroke={OS.ink} strokeWidth="3" />
                  <circle cx="22" cy="30" r="10" fill="#D4D4D8" stroke={OS.ink} strokeWidth="3" />
                  <ellipse cx="22" cy="14" rx="4" ry="11" fill="#D4D4D8" stroke={OS.ink} strokeWidth="2.5" />
                  <ellipse cx="28" cy="15" rx="4" ry="10" fill="#D4D4D8" stroke={OS.ink} strokeWidth="2.5" />
                  <circle cx="18" cy="28" r="2.2" fill={OS.ink} />
                  <circle cx="54" cy="36" r="5" fill="#FFFFFF" stroke={OS.ink} strokeWidth="2" />
                </svg>
              );
            })}
          </div>
        )}

        {/* Foreground Swaying Wheat Band tying Farmer & Emus cleanly INSIDE the wheat field! */}
        <div style={{ position: "absolute", inset: 0, zIndex: 31, pointerEvents: "none" }}>
          <OsForegroundWheat frame={frame} />
        </div>
      </CameraRig>

      <ChronicleHud
        year={isStampede ? "OCT 1932" : "1920s–1932"}
        chapter={isStampede ? "01 · 20,000 EMUS ATTACK" : "01 · WESTERN AUSTRALIA"}
      />

      {isStampede && (
        <div style={{ position: "absolute", top: 118, right: 48, zIndex: 33, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 14,
              backgroundColor: OS.crimson,
              color: "#FFFDF7",
              border: `3.5px solid ${OS.ink}`,
              boxShadow: "6px 6px 0 rgba(0,0,0,0.25)",
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            20,000 EMUS · 6 FT TALL · 30 MPH
          </div>
          {buffetIn > 0.1 && <ActionStamp text="ALL-YOU-CAN-EAT BUFFET!" color={OS.gold} progress={buffetIn} rotate={2} fontSize={28} />}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 2: SEND IN THE ARMY
// Live Choreography: Farmer Marches In -> SLAMS OAK DESK (Flying Papers!) ->
// Pearce "BRILLIANT!" Close-Up Cutaway -> Animated Cross-Australia Convoy ->
// Deadpan Spoiler Cutaway!
// ============================================================================

export const EmuAct2Plan: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fGuns = trig(wordTimings, "machine guns", fps, 11.2, 0.25);
  const fBrilliant = trig(wordTimings, "brilliant", fps, 15.0, 0.25);
  const fDeploy = trig(wordTimings, "royal australian", fps, 21.8, 0.3);
  const fMeredith = trig(wordTimings, "major meredith", fps, 25.0, 0.3);
  const fTwoGuns = trig(wordTimings, "lewis", fps, 28.5, 0.3);
  const fTenK = trig(wordTimings, "ten thousand", fps, 31.8, 0.3);
  const fCamera = trig(wordTimings, "cameraman", fps, 39.2, 0.35);
  const fSpoiler = trig(wordTimings, "spoiler", fps, 45.2, 0.3);

  const isRollCall = frame >= fDeploy;

  if (!isRollCall) {
    // PHASE A: CANBERRA MINISTER'S OFFICE — Active Walk-In -> Desk Slam -> Pearce Close-Up Cutaway!
    const walkX = interpolate(frame, [0, 38], [-240, 440], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const isSlamming = frame >= fGuns && frame < fGuns + 28;
    const slamT = isSlamming ? clamp01((frame - fGuns) / 14) : 0;
    const papersT = frame >= fGuns + 5 ? clamp01((frame - fGuns - 5) / 28) : 0;
    const deskShake = frame >= fGuns + 5 && frame < fGuns + 16 ? (1 - (frame - fGuns - 5) / 11) * 16 : 0;
    const showBrilliantCutaway = frame >= fBrilliant;
    const brilIn = showBrilliantCutaway
      ? spring({ frame: frame - fBrilliant, fps, config: { damping: 11, stiffness: 175 } })
      : 0;

    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <CameraRig shakeAmp={deskShake} zoom={isSlamming ? 1.04 : 1.0} frame={frame}>
          <Img
            src={staticFile("channels/history/assets/emu-bg-office.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* Angry WA Farmer marches right up to Pearce's oak desk and SLAMS BOTH FISTS DOWN! */}
          <div style={{ position: "absolute", left: walkX, bottom: 52, zIndex: 18 }}>
            <div style={{ position: "absolute", bottom: 562, left: -35, width: 390 }}>
              <ComicBubble
                text={frame >= fGuns ? "GIVE US MACHINE GUNS!!" : "Sir George! The emus are everywhere!"}
                tone={frame >= fGuns ? "red" : "white"}
                progress={1}
                maxWidth={380}
              />
            </div>
            <OsCharacter
              role="farmer"
              mood="angry"
              pose={frame < 38 ? "walk" : isSlamming ? "deskSlam" : frame >= fGuns ? "point" : "point"}
              slamProgress={slamT}
              talking
              frame={frame}
              scale={2.28}
              label="WA FARMER"
            />
          </div>

          {/* Sir George Pearce seated behind desk — startled when Farmer slams the desk! */}
          <div style={{ position: "absolute", right: 380, bottom: 132, zIndex: 16 }}>
            <div style={{ position: "absolute", bottom: 530, left: -135, width: 430 }}>
              <ComicBubble
                text={frame >= fGuns ? "WHOA!! Calm down, man!" : "Hmm... fences? No, too boring."}
                tone="white"
                progress={1}
                maxWidth={420}
              />
            </div>
            <OsCharacter
              role="pearce"
              mood={frame >= fGuns && frame < fGuns + 24 ? "shocked" : "smug"}
              pose={frame >= fGuns && frame < fGuns + 24 ? "idle" : "point"}
              hatPop={frame >= fGuns + 5 && frame < fGuns + 22 ? (frame - fGuns - 5) / 17 : 0}
              facing="left"
              talking={frame < fGuns}
              frame={frame}
              scale={2.22}
            />
          </div>

          {/* Foreground Oak Desk (rattles slightly on desk slam!) */}
          <div
            style={{
              position: "absolute",
              right: 120,
              bottom: 48 + (deskShake > 1 ? Math.sin(frame * 4) * 5 : 0),
              zIndex: 22,
            }}
          >
            <OsOfficeDesk nameplate="SIR GEORGE PEARCE" />
          </div>

          {/* Flying Papers & Impact Sparks exploding off the desk when Farmer slams it! */}
          <DebrisBurst progress={papersT} originX={1180} originY={740} kind="papers" count={9} />
          <DebrisBurst progress={frame >= fGuns + 5 ? clamp01((frame - fGuns - 5) / 14) : 0} originX={1140} originY={760} kind="sparks" count={6} />
        </CameraRig>

        <ChronicleHud year="OCT 1932" chapter="02 · CANBERRA DEFENCE OFFICE" />

        {/* DRAMATIC OVERSIMPLIFIED CLOSE-UP CUTAWAY ON "BRILLIANT"! */}
        {showBrilliantCutaway && (
          <ReactionCutaway
            frame={frame - fBrilliant}
            bgColor="#FEF08A"
            burstColor="#F59E0B"
            headline="“BRILLIANT!! TARGET PRACTICE + GREAT PR!”"
            subline="DEFENCE MINISTER SIR GEORGE PEARCE · OCT 1932"
          >
            <div style={{ marginBottom: 80, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <OsCharacter
                role="pearce"
                mood="laughing"
                pose="point"
                talking
                frame={frame}
                scale={2.65}
              />
            </div>
            <div style={{ position: "absolute", top: 75, right: 120 }}>
              <ActionStamp text="★ WAR APPROVED! ★" color={OS.crimson} progress={brilIn} rotate={6} fontSize={44} />
            </div>
            <DebrisBurst progress={clamp01((frame - fBrilliant) / 36)} originX={960} originY={460} kind="sparks" count={10} />
          </ReactionCutaway>
        )}
      </AbsoluteFill>
    );
  }

  // PHASE B: ANIMATED CROSS-AUSTRALIA DEPLOYMENT CONVOY + SPOILER DEADPAN CUTAWAY!
  const merIn = frame >= fMeredith ? spring({ frame: frame - fMeredith, fps, config: { damping: 14, stiffness: 150 } }) : 0;
  const gunIn = frame >= fTwoGuns ? spring({ frame: frame - fTwoGuns, fps, config: { damping: 14, stiffness: 150 } }) : 0;
  const ammoIn = frame >= fTenK ? spring({ frame: frame - fTenK, fps, config: { damping: 14, stiffness: 150 } }) : 0;
  const camIn = frame >= fCamera ? spring({ frame: frame - fCamera, fps, config: { damping: 14, stiffness: 150 } }) : 0;
  const showSpoiler = frame >= fSpoiler;
  const spIn = showSpoiler ? spring({ frame: frame - fSpoiler, fps, config: { damping: 11, stiffness: 175 } }) : 0;

  // Marching military convoy physically crossing Australia from Canberra -> Campion WA!
  const convoyT = clamp01((frame - fDeploy) / 140);
  const convoyX = interpolate(convoyT, [0, 1], [1280, 560]);
  const convoyY = interpolate(convoyT, [0, 1], [760, 620]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile("channels/history/assets/emu-bg-outback-map.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.94 }}
      />
      <ChronicleHud year="NOV 1932" chapter="02 · ROYAL AUSTRALIAN ARTILLERY DEPLOYED" />

      {/* Curved Tactical Deployment Arrow across Australia! */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <CurvedBattleArrow x1={1290} y1={760} cx={920} cy={610} x2={580} y2={625} color={OS.crimson} progress={convoyT} />
        <circle cx="1290" cy="760" r="14" fill="#1B2A4A" stroke={OS.ink} strokeWidth="4" />
        <circle cx="580" cy="625" r="16" fill={OS.crimson} stroke={OS.ink} strokeWidth="4" />
      </svg>

      {/* Live Marching Convoy Sprites actively advancing along the map! */}
      {convoyT < 0.99 && <DustTrail frame={frame} x={convoyX + 120} y={convoyY + 50} direction="right" scale={0.75} />}
      <div
        style={{
          position: "absolute",
          left: convoyX - 60,
          top: convoyY - 125,
          display: "flex",
          alignItems: "flex-end",
          gap: 10,
          zIndex: 18,
        }}
      >
        <OsCharacter role="meredith" mood="smug" pose={convoyT < 0.98 ? "walk" : "salute"} facing="left" frame={frame} scale={0.78} />
        {frame >= fCamera && (
          <OsCharacter role="cameraman" mood="happy" pose={convoyT < 0.98 ? "sprint" : "idle"} facing="left" frame={frame + 6} scale={0.74} />
        )}
      </div>

      {/* 4 Animated Squad Cards across the upper stage */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 65,
          right: 65,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
          gap: 22,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255,253,247,0.95)",
            border: `4px solid ${OS.ink}`,
            borderRadius: 20,
            padding: "20px 26px",
            boxShadow: "7px 7px 0 rgba(0,0,0,0.22)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: merIn,
            transform: `translateY(${interpolate(merIn, [0, 1], [40, 0]).toFixed(1)}px)`,
          }}
        >
          <OsCharacter role="meredith" mood="smug" pose="salute" frame={frame} scale={1.06} />
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, marginTop: 8 }}>MAJOR MEREDITH</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#57534E" }}>+ 2 Gunners</div>
        </div>

        <div
          style={{
            backgroundColor: "rgba(255,253,247,0.95)",
            border: `4px solid ${OS.ink}`,
            borderRadius: 20,
            padding: "26px 28px",
            boxShadow: "7px 7px 0 rgba(0,0,0,0.22)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: gunIn,
            transform: `translateY(${interpolate(gunIn, [0, 1], [40, 0]).toFixed(1)}px)`,
          }}
        >
          <OsLewisGun frame={frame} firing={frame >= fTwoGuns && frame < fTenK} scale={1.15} />
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, marginTop: 18 }}>2× LEWIS GUNS</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#57534E" }}>550 rounds/min</div>
        </div>

        <div
          style={{
            backgroundColor: "rgba(255,253,247,0.95)",
            border: `4px solid ${OS.ink}`,
            borderRadius: 20,
            padding: "26px 30px",
            boxShadow: "7px 7px 0 rgba(0,0,0,0.22)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: ammoIn,
            transform: `translateY(${interpolate(ammoIn, [0, 1], [40, 0]).toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              padding: "18px 26px",
              borderRadius: 12,
              backgroundColor: "#78350F",
              border: `4px solid ${OS.ink}`,
              color: "#FEF08A",
              fontFamily: FONT_MONO,
              fontSize: 38,
              fontWeight: 900,
            }}
          >
            10,000
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, marginTop: 18 }}>AMMO ROUNDS</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#57534E" }}>Standard WWI .303</div>
        </div>

        <div
          style={{
            backgroundColor: "rgba(255,253,247,0.95)",
            border: `4px solid ${OS.gold}`,
            borderRadius: 20,
            padding: "20px 26px",
            boxShadow: "7px 7px 0 rgba(0,0,0,0.22)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: camIn,
            transform: `translateY(${interpolate(camIn, [0, 1], [40, 0]).toFixed(1)}px)`,
          }}
        >
          <OsCharacter role="cameraman" mood="happy" pose="walk" frame={frame} scale={1.06} />
          <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, marginTop: 8 }}>NEWSREEL CREW</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#B45309" }}>“Easy propaganda!”</div>
        </div>
      </div>

      {/* DEADPAN REACTION CUTAWAY ON "SPOILER"! */}
      {showSpoiler && (
        <ReactionCutaway
          frame={frame - fSpoiler}
          bgColor="#E2E8F0"
          burstColor="#CBD5E1"
          headline="SPOILER: THAT FOOTAGE DID NOT AGE WELL."
          subline="FOX MOVIETONE NEWSREEL · NOVEMBER 1932"
        >
          <div style={{ display: "flex", alignItems: "flex-end", gap: 80, marginBottom: 80 }}>
            <OsCharacter role="cameraman" mood="shocked" pose="facepalm" frame={frame} scale={2.4} />
            <OsCharacter role="meredith" mood="deadpan" pose="idle" frame={frame} scale={2.4} />
          </div>
          <div style={{ position: "absolute", top: 72 }}>
            <ActionStamp text="REEL CANCELLED" color={OS.crimson} progress={spIn} rotate={-4} fontSize={40} />
          </div>
        </ReactionCutaway>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3: BATTLE OF THE DAM
// Phase A: TRUE TACTICAL BATTLE MAP (Unit Blocks + Flanking Guerrilla Arrows!)
// Phase B: LIVE DAM FIREFIGHT (Tracer Bullets + Ejecting Shells + Matrix-Ducking Emus +
//          Wrench-Whacking Gun-Jam Close-Up Cutaway + Dust-Cloud Emu Escape!)
// ============================================================================

export const EmuAct3Ambush: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSplit = trig(wordTimings, "split", fps, 9.2, 0.25);
  const fRound1 = trig(wordTimings, "round one", fps, 14.5, 0.25);
  const fDam = trig(wordTimings, "two days", fps, 17.5, 0.3);
  const fFire = trig(wordTimings, "fire", fps, 31.8, 0.25);
  const fJam = trig(wordTimings, "jammed", fps, 37.5, 0.25);
  const fDozen = trig(wordTimings, "dozen", fps, 47.5, 0.3);

  const isDamPhase = frame >= fDam;

  if (!isDamPhase) {
    // PHASE A: NOV 2 CAMPION — FULL TACTICAL BATTLE MAP (Reusable for all future history battles!)
    const splitT = frame >= fSplit ? clamp01((frame - fSplit) / 42) : 0;
    const r1In = frame >= fRound1 ? spring({ frame: frame - fRound1, fps, config: { damping: 12, stiffness: 170 } }) : 0;
    const armyFiring = frame > 44 && splitT < 0.85;

    // 6 Flanking Guerrilla Emu Squads looping around the army's firing arc!
    const squads = [
      { id: "s1", label: "EMU 1", cx: 1050, cy: 260, x2: 640, y2: 240 },
      { id: "s2", label: "EMU 2", cx: 1320, cy: 220, x2: 1580, y2: 245 },
      { id: "s3", label: "EMU 3", cx: 1450, cy: 520, x2: 1640, y2: 560 },
      { id: "s4", label: "EMU 4", cx: 1360, cy: 800, x2: 1560, y2: 835 },
      { id: "s5", label: "EMU 5", cx: 980, cy: 820, x2: 650, y2: 830 },
      { id: "s6", label: "EMU 6", cx: 1180, cy: 425, x2: 1160, y2: 335 },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: "#EFE5D1", overflow: "hidden" }}>
        <Img
          src={staticFile("channels/history/assets/emu-bg-outback-map.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.45, transform: "scale(1.22)" }}
        />

        {/* Tactical Parchment Grid Overlay */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          {/* Subtle Military Grid Lines */}
          {[240, 480, 720, 960, 1200, 1440, 1680].map((x) => (
            <line key={x} x1={x} y1={0} x2={x} y2={1080} stroke="#1B2A4A" strokeWidth="1.5" opacity="0.12" />
          ))}
          {[270, 540, 810].map((y) => (
            <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke="#1B2A4A" strokeWidth="1.5" opacity="0.12" />
          ))}

          {/* Australian Army Effective Firing Cone (showing emus slipping OUT of range!) */}
          <polygon
            points="390,560 980,380 980,740"
            fill="rgba(220,38,38,0.16)"
            stroke={OS.crimson}
            strokeWidth="3.5"
            strokeDasharray="12 10"
          />
          <text x="720" y="565" textAnchor="middle" fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={OS.crimson}>
            LEWIS GUN EFFECTIVE RANGE
          </text>

          {/* Animated Blue Army NATO Block */}
          <TacticalUnitBlock
            unit={{ id: "army", label: "3 SOLDIERS", color: "#1E40AF", x: 320, y: 560, width: 175, height: 74, icon: "gun" }}
          />

          {/* Before split: One Giant Emu Legion Block */}
          {splitT < 0.08 && (
            <TacticalUnitBlock
              unit={{ id: "emu-main", label: "50+ EMUS", color: "#78350F", x: 1180, y: 540, width: 185, height: 82, icon: "infantry" }}
            />
          )}

          {/* On "split": 6 Animated Curved Flanking Guerrilla Arrows + Moving Squad Blocks! */}
          {splitT >= 0.05 &&
            squads.map((sq) => {
              const p = splitT;
              const bx = (1 - p) * (1 - p) * 1180 + 2 * (1 - p) * p * sq.cx + p * p * sq.x2;
              const by = (1 - p) * (1 - p) * 540 + 2 * (1 - p) * p * sq.cy + p * p * sq.y2;
              return (
                <g key={sq.id}>
                  <CurvedBattleArrow x1={1180} y1={540} cx={sq.cx} cy={sq.cy} x2={sq.x2} y2={sq.y2} color="#B45309" progress={p} />
                  <TacticalUnitBlock
                    unit={{ id: sq.id, label: sq.label, color: "#78350F", x: bx, y: by, width: 118, height: 50, icon: "infantry" }}
                  />
                </g>
              );
            })}
        </svg>

        {/* Live Tracer Bullets whiffing into empty dirt in the middle! */}
        <TracerVolley
          frame={frame}
          active={armyFiring}
          originX={410}
          originY={560}
          targetX={1030}
          targetY={555}
          spreadY={110}
          count={6}
        />

        <ChronicleHud year="NOV 2, 1932" chapter="03 · TACTICAL BATTLE MAP · CAMPION" />

        {splitT > 0.25 && (
          <div style={{ position: "absolute", top: 118, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 25 }}>
            <ComicBubble text="SCATTER! GUERRILLA FLANKING TACTICS!" tone="yellow" progress={splitT} maxWidth={540} />
          </div>
        )}

        <div style={{ position: "absolute", bottom: 64, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 30 }}>
          <ActionStamp text="ROUND 1: EMUS 1 · ARMY 0" color={OS.crimson} progress={r1In} rotate={-3} fontSize={44} />
        </div>
      </AbsoluteFill>
    );
  }

  // PHASE B: NOV 4 DAM AMBUSH -> TENSION ZOOM -> LIVE TRACER FIREFIGHT -> WRENCH GUN-JAM CUTAWAY -> DUST ESCAPE!
  const isFiring = frame >= fFire && frame < fJam;
  const isJammed = frame >= fJam;
  const showJamCutaway = frame >= fJam + 4 && frame < fJam + 72; // 2.8-sec punchy close-up gag!
  const jamIn = isJammed ? spring({ frame: frame - fJam, fps, config: { damping: 11, stiffness: 185 } }) : 0;
  const dozenIn = frame >= fDozen ? spring({ frame: frame - fDozen, fps, config: { damping: 13, stiffness: 155 } }) : 0;
  const fleeT = isJammed ? clamp01((frame - fJam) / 56) : 0;
  const approachT = clamp01((frame - fDam) / Math.max(24, fFire - fDam));
  const roundsFired = isFiring
    ? Math.min(12, Math.round(((frame - fFire) / Math.max(1, fJam - fFire)) * 12))
    : isJammed
    ? 12
    : 0;

  // Dynamic Camera: creeping tension zoom before fire -> firing recoil shake -> wide reveal on escape!
  const damZoom = !isFiring && !isJammed
    ? interpolate(approachT, [0, 1], [1.0, 1.07])
    : isFiring
    ? 1.08
    : 1.0;
  const damShake = isFiring ? 7 : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CameraRig zoom={damZoom} shakeAmp={damShake} frame={frame}>
        <Img
          src={staticFile("channels/history/assets/emu-bg-dam-ambush.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* LIVE TRACER VOLLEY + EJECTING BRASS SHELLS + DIRT SPLASHES! */}
        <TracerVolley
          frame={frame}
          active={isFiring}
          originX={505}
          originY={872}
          targetX={1380}
          targetY={785}
          spreadY={155}
          count={8}
          speedFrames={12}
          showShells
          showImpacts
        />

        {/* Feathers flying when bullets whiz past the dodging emus! */}
        {isFiring && (
          <DebrisBurst
            progress={((frame - fFire) % 24) / 24}
            originX={1240}
            originY={780}
            kind="feathers"
            count={6}
          />
        )}

        {/* Left Ambush Team crouched physically BEHIND foreground bushes! */}
        <div style={{ position: "absolute", left: 105, bottom: 26, zIndex: 25, display: "flex", alignItems: "flex-end", gap: 38 }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", bottom: 385, left: -10, width: 350 }}>
              <ComicBubble
                text={
                  isJammed
                    ? "THE GUN JAMMED?! SERIOUSLY?!"
                    : isFiring
                    ? "FIRE!! OPEN FIRE!!"
                    : "Shhh... wait till they get close..."
                }
                tone={isJammed ? "red" : isFiring ? "yellow" : "white"}
                progress={1}
                maxWidth={340}
              />
            </div>
            <OsCharacter
              role="meredith"
              mood={isJammed ? "panicking" : isFiring ? "angry" : "smug"}
              pose={isJammed ? "wrench" : isFiring ? "point" : "idle"}
              talking={isFiring || isJammed}
              frame={frame}
              scale={1.62}
            />
          </div>
          <div style={{ marginBottom: 64 }}>
            <OsLewisGun frame={frame} firing={isFiring} jammed={isJammed} scale={1.58} />
          </div>
        </div>

        {/* Crisp Foreground Ambush Bush Cover overlapping Meredith's boots & tripod base! */}
        <div style={{ position: "absolute", inset: 0, zIndex: 28, pointerEvents: "none" }}>
          <OsAmbushBush />
        </div>
        <div
          style={{
            position: "absolute",
            left: 112,
            bottom: 22,
            zIndex: 31,
            padding: "5px 16px",
            borderRadius: 8,
            backgroundColor: OS.cream,
            border: `3px solid ${OS.ink}`,
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 900,
            color: OS.ink,
            boxShadow: "4px 4px 0 rgba(0,0,0,0.24)",
          }}
        >
          MAJOR MEREDITH
        </div>

        {/* 8 Emus on walkable far/near dirt banks: walk down -> MATRIX-DUCK bullets -> sprint off kicking dust! */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
          const isFarShore = idx < 4;
          const laneIdx = idx % 4;
          const baseX = isFarShore
            ? 1210 + laneIdx * 145 - approachT * 170
            : 1020 + laneIdx * 185 - approachT * 200;
          const baseY = isFarShore
            ? 338 + (laneIdx % 2) * 28
            : 705 + (laneIdx % 2) * 58;
          const emuScale = isFarShore
            ? 0.48 + (laneIdx % 2) * 0.05
            : 0.94 + (laneIdx % 2) * 0.09;
          const fleeX = isFarShore
            ? fleeT * (560 + laneIdx * 65)
            : fleeT * (740 + laneIdx * 80);
          const fleeY = isFarShore ? -fleeT * 18 : fleeT * 22;
          const curX = baseX + fleeX;
          const curY = isFarShore ? Math.max(325, baseY + fleeY) : baseY + fleeY;
          const isDucking = isFiring && (frame + idx * 7) % 16 < 9;

          return (
            <React.Fragment key={idx}>
              {isJammed && !isFarShore && curX < 1940 && (
                <DustTrail frame={frame + idx * 4} x={curX} y={curY + 170} direction="left" scale={0.75} />
              )}
              <div style={{ position: "absolute", left: curX, top: curY, zIndex: isFarShore ? 12 + laneIdx : 22 + laneIdx }}>
                <OsEmu
                  frame={frame}
                  pose={isJammed ? "sprint" : isDucking ? "duck" : approachT < 0.85 ? "sprint" : "idle"}
                  pecking={!isFiring && !isJammed && approachT >= 0.85 && idx % 2 === 0}
                  facing={isJammed ? "right" : "left"}
                  sunglasses={isJammed && idx % 2 === 0}
                  scale={emuScale}
                  phaseOffset={idx * 1.1}
                />
              </div>
            </React.Fragment>
          );
        })}
      </CameraRig>

      <ChronicleHud year="NOV 4, 1932" chapter="03 · THE DAM AMBUSH" />

      {/* Top-Right Live Round & Casualty Counter */}
      <div
        style={{
          position: "absolute",
          top: 105,
          right: 44,
          zIndex: 35,
          backgroundColor: OS.cream,
          border: `4px solid ${OS.ink}`,
          borderRadius: 16,
          padding: "14px 24px",
          boxShadow: "6px 6px 0 rgba(0,0,0,0.24)",
          fontFamily: FONT_MONO,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 900, color: "#57534E" }}>AMBUSH TELEMETRY</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: isJammed ? OS.crimson : OS.ink, marginTop: 4 }}>
          ROUNDS FIRED: {roundsFired} {isJammed ? "· JAMMED!" : ""}
        </div>
        {dozenIn > 0.1 && (
          <div style={{ fontSize: 20, fontWeight: 900, color: OS.crimson, marginTop: 4 }}>
            EMUS HIT: ~12 / 1,000
          </div>
        )}
      </div>

      {/* PUNCHY OVERSIMPLIFIED CLOSE-UP CUTAWAY: MEREDITH WHACKING THE JAMMED GUN WITH A WRENCH! */}
      {showJamCutaway && (
        <ReactionCutaway
          frame={frame - fJam}
          bgColor="#FEE2E2"
          burstColor="#F87171"
          headline="*CLICK* *CLANK* — GUN JAMMED!!"
          subline="AFTER JUST 12 ROUNDS · 1,000 EMUS ESCAPING"
        >
          <div style={{ display: "flex", alignItems: "flex-end", gap: 45, marginBottom: 85 }}>
            <OsCharacter
              role="meredith"
              mood="panicking"
              pose="wrench"
              hatPop={((frame - fJam) % 18) / 18}
              talking
              frame={frame}
              scale={2.45}
            />
            <div style={{ marginBottom: 72 }}>
              <OsLewisGun frame={frame} firing={false} jammed scale={2.45} />
            </div>
          </div>
          <DebrisBurst progress={((frame - fJam) % 20) / 20} originX={1090} originY={460} kind="sparks" count={7} />
          <div style={{ position: "absolute", top: 68 }}>
            <ActionStamp text="OUT OF ORDER!" color={OS.crimson} progress={jamIn} rotate={-4} fontSize={44} />
          </div>
        </ReactionCutaway>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 4: THE MACHINE-GUN TRUCK CHASE
// High-Speed Action: Speed Lines + Rolling Tire Dust + Wild Skyward Bullets +
// Gunner Bouncing 75px Out of Flatbed + Emu Leaping ONTO THE CAB HOOD +
// Explosive Shattering Fence Crash + Smug Emu Victory Cutaway!
// ============================================================================

export const EmuAct4Truck: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFaster = trig(wordTimings, "faster", fps, 13.5, 0.25);
  const fBumpy = trig(wordTimings, "bumpy", fps, 20.5, 0.25);
  const fTangled = trig(wordTimings, "tangled", fps, 30.5, 0.25);
  const fCrash = trig(wordTimings, "crashing", fps, 36.2, 0.25);

  const isCrashed = frame >= fCrash;
  const isBumpy = frame >= fBumpy && !isCrashed;
  const isTangled = frame >= fTangled && !isCrashed;
  const showCrashCutaway = frame >= fCrash + 55; // Cut to hilarious post-crash close-up!
  const crashIn = isCrashed ? spring({ frame: frame - fCrash, fps, config: { damping: 10, stiffness: 190 } }) : 0;
  const fasterIn = frame >= fFaster ? spring({ frame: frame - fFaster, fps, config: { damping: 14, stiffness: 150 } }) : 0;

  // Dramatic crash & bumpy pothole camera shake!
  const camShake =
    isCrashed && frame < fCrash + 24
      ? (1 - (frame - fCrash) / 24) * 26
      : isBumpy
      ? 9
      : 0;

  // Truck drives actively forward, lurches on bumps, and smashes through the ranch fence at x=730!
  const truckX = isCrashed
    ? 730
    : interpolate(frame, [0, Math.max(40, fCrash)], [95, 730], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Huge airtime bounce for the gunner when hitting Outback potholes!
  const bumpAir = isBumpy ? Math.abs(Math.sin(frame * 0.55)) * -78 : Math.sin(frame * 1.1) * -22;
  const emuLeadX = truckX + 560 + (frame >= fFaster ? (frame - fFaster) * 4.2 : 0);

  // Wild tracer bullets spraying straight up into the sky on bumps!
  const bulletTargetY = isBumpy ? 140 + Math.sin(frame * 0.8) * 180 : 680;
  const crashDebrisT = isCrashed ? clamp01((frame - fCrash) / 34) : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CameraRig shakeAmp={camShake} zoom={isTangled ? 1.06 : 1.0} frame={frame}>
        <Img
          src={staticFile("channels/history/assets/emu-bg-outback-road.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* High-Speed Horizontal Comic Motion Lines during chase! */}
        <SpeedLines frame={frame} active={!isCrashed} direction="left" opacity={frame >= fFaster ? 0.55 : 0.32} />

        {/* Wildly Missed Tracer Bullets + Ejecting Shells firing from truck bed! */}
        <TracerVolley
          frame={frame}
          active={!isCrashed && frame > 25}
          originX={truckX + 265}
          originY={835 + (isBumpy ? bumpAir * 0.5 : 0)}
          targetX={1760}
          targetY={bulletTargetY}
          spreadY={isBumpy ? 220 : 120}
          count={6}
          speedFrames={11}
          showImpacts={!isBumpy}
        />

        {/* Foreground Wooden Ranch Fence waiting to get SMASHED on crash! */}
        {!isCrashed && (
          <svg width="160" height="220" viewBox="0 0 160 220" style={{ position: "absolute", left: 1210, bottom: 82, zIndex: 19 }}>
            <rect x="24" y="30" width="22" height="175" rx="4" fill="#78350F" stroke={OS.ink} strokeWidth="4" />
            <rect x="114" y="30" width="22" height="175" rx="4" fill="#78350F" stroke={OS.ink} strokeWidth="4" />
            <rect x="8" y="65" width="144" height="20" rx="3" fill="#92400E" stroke={OS.ink} strokeWidth="3.5" />
            <rect x="8" y="128" width="144" height="20" rx="3" fill="#92400E" stroke={OS.ink} strokeWidth="3.5" />
          </svg>
        )}

        {/* Billowing Red Outback Tire Dust Cloud behind the racing truck! */}
        {!isCrashed && <DustTrail frame={frame} x={truckX - 10} y={1000} color="#D97706" direction="left" scale={1.25} />}

        {/* Bouncing 1932 Truck + Launching Gunner + Tangled Emu ON THE HOOD! */}
        <div style={{ position: "absolute", left: truckX, bottom: 68, zIndex: 20 }}>
          {/* Bouncing Gunner launching into mid-air on bumpy potholes! */}
          <div
            style={{
              position: "absolute",
              left: -46,
              top: isCrashed ? -150 : -178 + bumpAir,
              zIndex: 22,
            }}
          >
            <div style={{ position: "absolute", bottom: 268, left: -30, width: 325 }}>
              <ComicBubble
                text={
                  isCrashed
                    ? "MY SPINE!! WE HIT THE FENCE!!"
                    : isTangled
                    ? "AN EMU IS ON THE WINDSHIELD!!"
                    : isBumpy
                    ? "WHOA!! TOO BUMPY!! CAN'T AIM!!"
                    : "FULL SPEED AHEAD!!"
                }
                tone={isCrashed || isTangled ? "red" : "yellow"}
                progress={1}
                maxWidth={315}
              />
            </div>
            <OsCharacter
              role="soldier"
              mood={isCrashed || isBumpy || isTangled ? "panicking" : "angry"}
              pose={isCrashed ? "facepalm" : isBumpy || isTangled ? "panicRun" : "point"}
              hatPop={isBumpy ? Math.abs(Math.sin(frame * 0.55)) : isCrashed ? clamp01((frame - fCrash) / 14) : 0}
              talking
              frame={frame}
              scale={1.06}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 80,
              top: isCrashed ? -58 : -80 + bumpAir * 0.45,
              zIndex: 23,
              transform: isBumpy ? `rotate(${(Math.sin(frame * 0.6) * -28 - 16).toFixed(1)}deg)` : undefined,
            }}
          >
            <OsLewisGun frame={frame} firing={!isCrashed && frame > 25} scale={1.04} />
          </div>

          {/* ACTUAL ANIMATED EMU TANGLED ON THE TRUCK CAB / HOOD ON "TANGLED"! */}
          {isTangled && (
            <div
              style={{
                position: "absolute",
                left: 255,
                top: -125 + Math.sin(frame * 0.9) * 16,
                zIndex: 26,
              }}
            >
              <OsEmu frame={frame} pose="bonked" facing="left" scale={0.96} />
            </div>
          )}

          <OsTruck frame={frame} bouncing={!isCrashed} crashed={isCrashed} scale={1.74} />
        </div>

        {/* Explosive Fence Crash Debris + Sparks + Feathers! */}
        <DebrisBurst progress={crashDebrisT} originX={1240} originY={860} kind="wood" count={12} />
        <DebrisBurst progress={crashDebrisT} originX={1210} originY={820} kind="sparks" count={9} />
        <DebrisBurst progress={crashDebrisT} originX={1180} originY={780} kind="feathers" count={7} />

        {/* 3 Smug Sunglasses Emus turbo-sprinting ahead kicking up dust trails! */}
        {[0, 1, 2].map((e) => {
          const ex = Math.min(1380 + e * 155, emuLeadX + e * 155);
          return (
            <React.Fragment key={e}>
              {!isCrashed && ex < 1920 && (
                <DustTrail frame={frame + e * 6} x={ex} y={985 - e * 22} direction="left" scale={0.78} />
              )}
              <div style={{ position: "absolute", left: ex, bottom: 72 + e * 22, zIndex: 18 + e }}>
                <OsEmu
                  frame={frame}
                  pose={isCrashed ? "strut" : "sprint"}
                  facing={isCrashed ? "left" : "right"}
                  sunglasses
                  scale={0.96 + e * 0.05}
                  phaseOffset={e * 1.5}
                />
              </div>
            </React.Fragment>
          );
        })}
      </CameraRig>

      <ChronicleHud year="NOV 1932" chapter="04 · THE MACHINE-GUN TRUCK" />

      {fasterIn > 0.05 && !isCrashed && (
        <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: fasterIn, zIndex: 30 }}>
          <div
            style={{
              padding: "12px 30px",
              borderRadius: 16,
              backgroundColor: OS.cream,
              border: `4px solid ${OS.ink}`,
              boxShadow: "6px 6px 0 rgba(0,0,0,0.22)",
              fontFamily: FONT_MONO,
              fontSize: 24,
              fontWeight: 900,
              color: OS.ink,
            }}
          >
            EMU: <span style={{ color: OS.forest }}>30 MPH</span> &nbsp;vs.&nbsp; 1932 TRUCK ON DIRT:{" "}
            <span style={{ color: OS.crimson }}>20 MPH (BOUNCING!)</span>
          </div>
        </div>
      )}

      {!showCrashCutaway && (
        <div style={{ position: "absolute", top: 155, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 35 }}>
          <ActionStamp text="💥 CRASHED INTO A FENCE!!" color={OS.crimson} progress={crashIn} rotate={-4} fontSize={48} />
        </div>
      )}

      {/* HILARIOUS POST-CRASH REACTION CUTAWAY! */}
      {showCrashCutaway && (
        <ReactionCutaway
          frame={frame - (fCrash + 55)}
          bgColor="#FEF3C7"
          burstColor="#FCD34D"
          headline="EMUS: STILL UNDEFEATED. TRUCK: DESTROYED."
          subline="TOTAL EMUS HIT BY MACHINE-GUN TRUCK: ZERO"
        >
          <div style={{ display: "flex", alignItems: "flex-end", gap: 95, marginBottom: 85 }}>
            <OsCharacter role="soldier" mood="panicking" pose="facepalm" frame={frame} scale={2.4} />
            <OsEmu frame={frame} pose="strut" facing="left" sunglasses scale={2.5} />
          </div>
        </ReactionCutaway>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 5: SCOREBOARD & PARLIAMENT MELTDOWN + MEREDITH'S FAMOUS QUOTE
// Live Choreography: Firing Bullet-Counter Scoreboard -> Bench-Slamming MPs ->
// Medal Emu Physically Strutting In + Sparkle Medal Drop -> Meredith Deadpan Salute!
// ============================================================================

export const EmuAct5Parliament: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRounds = trig(wordTimings, "nine thousand", fps, 8.2, 0.3);
  const fHits = trig(wordTimings, "nine hundred", fps, 13.5, 0.3);
  const fParl = trig(wordTimings, "parliament", fps, 24.5, 0.3);
  const fMedals = trig(wordTimings, "medals", fps, 31.2, 0.3);
  const fQuote = trig(wordTimings, "compliment", fps, 43.0, 0.3);

  const isScoreboard = frame < fParl;
  const isQuote = frame >= fQuote;

  if (isScoreboard) {
    // PHASE A: LIVE FIRING SCOREBOARD — Mini Lewis Gun shooting bullets into the 9,860 counter while emus stroll past!
    const roundT = frame >= fRounds ? clamp01((frame - fRounds) / 34) : 0;
    const hitT = frame >= fHits ? clamp01((frame - fHits) / 28) : 0;
    const rounds = Math.round(9860 * roundT);
    const hits = Math.round(986 * hitT);
    const gunShooting = frame >= fRounds && roundT < 0.98;

    return (
      <AbsoluteFill style={{ backgroundColor: "#F4ECE0", overflow: "hidden" }}>
        <ChronicleHud year="DEC 1932" chapter="05 · THE OFFICIAL SCOREBOARD" />

        {/* Live firing tracer volley feeding the 9,860 ammo counter! */}
        <TracerVolley
          frame={frame}
          active={gunShooting}
          originX={345}
          originY={275}
          targetX={640}
          targetY={425}
          spreadY={40}
          count={6}
          speedFrames={10}
          showImpacts={false}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 26,
            paddingTop: 48,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <OsLewisGun frame={frame} firing={gunShooting} scale={0.85} />
            <h1 style={{ margin: 0, fontFamily: FONT_SERIF, fontSize: 52, fontWeight: 900, color: OS.ink }}>
              Official Royal Australian Artillery Scoreboard
            </h1>
          </div>

          <div style={{ display: "flex", gap: 36, width: "100%", maxWidth: 1360, padding: "0 60px" }}>
            <div
              style={{
                flex: 1,
                backgroundColor: OS.cream,
                border: `4px solid ${OS.ink}`,
                borderRadius: 22,
                padding: "36px 32px",
                boxShadow: "8px 8px 0 rgba(0,0,0,0.16)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: "#57534E" }}>ROUNDS FIRED</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 78, fontWeight: 900, color: OS.crimson, marginTop: 10 }}>
                {rounds.toLocaleString("en-US")}
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#57534E", marginTop: 8 }}>Nearly 10,000 .303 bullets spent</div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: OS.cream,
                border: `4px solid ${OS.ink}`,
                borderRadius: 22,
                padding: "36px 32px",
                boxShadow: "8px 8px 0 rgba(0,0,0,0.16)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: "#57534E" }}>CONFIRMED EMUS HIT</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 78, fontWeight: 900, color: "#1B2A4A", marginTop: 10 }}>
                {hits.toLocaleString("en-US")}
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: OS.crimson, marginTop: 8 }}>≈ 10 bullets per bird!</div>
            </div>
          </div>

          {/* 4 Emus actively strolling across the bottom munching wheat! */}
          <div style={{ position: "relative", width: 1360, height: 180, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {[0, 1, 2, 3].map((i) => {
              const ex = (((frame * 4.5 + i * 340) % 1540) - 120);
              return (
                <div key={i} style={{ position: "absolute", left: ex, bottom: 4 }}>
                  <OsEmu frame={frame} pose="strut" facing="right" sunglasses={i % 2 === 0} scale={0.82} phaseOffset={i * 1.4} />
                </div>
              );
            })}
            <div
              style={{
                position: "relative",
                zIndex: 5,
                padding: "14px 28px",
                borderRadius: 16,
                backgroundColor: OS.forest,
                color: "#FFFDF7",
                border: `4px solid ${OS.ink}`,
                boxShadow: "6px 6px 0 rgba(0,0,0,0.22)",
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              19,000+ EMUS STILL EATING WHEAT
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (!isQuote) {
    // PHASE B: AUSTRALIAN PARLIAMENT — MPs Slam Bench & Point -> Medal Emu Physically Struts In With Gold Sparkles!
    const medIn = frame >= fMedals ? spring({ frame: frame - fMedals, fps, config: { damping: 12, stiffness: 155 } }) : 0;
    const strutT = frame >= fMedals ? clamp01((frame - fMedals) / 42) : 0;
    const emuStrutOffset = interpolate(strutT, [0, 1], [480, 0], { easing: Easing.out(Easing.cubic) });
    const mpSlam = ((frame - fParl) % 44) < 16;
    const mpSlamT = mpSlam ? ((frame - fParl) % 44) / 16 : 0;
    const benchShake = mpSlam && mpSlamT > 0.4 && mpSlamT < 0.7 ? 5 : 0;

    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <CameraRig
          zoom={frame >= fMedals ? interpolate(strutT, [0, 1], [1.0, 1.04]) : 1.0}
          panX={frame >= fMedals ? interpolate(strutT, [0, 1], [0, -24]) : 0}
          frame={frame}
        >
          <Img
            src={staticFile("channels/history/assets/emu-bg-parliament-chamber.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* Two BIG Laughing Opposition MPs actively banging fists on bench & pointing across the chamber! */}
          <div style={{ position: "absolute", left: 165, bottom: 132, display: "flex", alignItems: "flex-end", gap: 155, zIndex: 18 }}>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", bottom: 495, left: -24, width: 460 }}>
                <ComicBubble
                  text={medIn > 0.1 ? "Should we award WAR MEDALS to the emus?!" : "HAHAHAHA! You lost to BIRDS?!"}
                  tone="yellow"
                  progress={1}
                  maxWidth={450}
                />
              </div>
              <OsCharacter
                role="mp"
                mood="laughing"
                pose={medIn > 0.1 ? "point" : mpSlam ? "deskSlam" : "point"}
                slamProgress={mpSlamT}
                talking
                frame={frame}
                scale={2.15}
              />
            </div>
            <OsCharacter
              role="mp"
              mood="laughing"
              pose={mpSlam ? "deskSlam" : "point"}
              slamProgress={mpSlamT}
              talking
              frame={frame + 8}
              scale={2.05}
            />
          </div>

          {/* Foreground Parliament Bench Rail (rattles when MPs slam fists!) */}
          <div style={{ position: "absolute", left: 82, bottom: 42 + benchShake, zIndex: 22 }}>
            <OsParliamentBench label="OPPOSITION BENCH" />
          </div>

          {/* Medal Emu physically STRUTTING in from off-screen right onto the red carpet + gold sparkles! */}
          {frame >= fMedals && (
            <>
              <DebrisBurst progress={clamp01((frame - fMedals - 26) / 30)} originX={1520} originY={650} kind="sparks" count={10} />
              <div
                style={{
                  position: "absolute",
                  right: 175 - emuStrutOffset,
                  bottom: 58,
                  zIndex: 25,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <OsEmu
                  frame={frame}
                  pose={strutT < 0.96 ? "strut" : "idle"}
                  facing="left"
                  sunglasses
                  medal
                  scale={2.02}
                />
                <div style={{ marginTop: 14 }}>
                  <ActionStamp text="★ DISTINGUISHED EMU MEDAL ★" color={OS.gold} progress={medIn} rotate={-2} fontSize={24} />
                </div>
              </div>
            </>
          )}
        </CameraRig>

        <ChronicleHud year="DEC 1932" chapter="05 · AUSTRALIAN PARLIAMENT" />
      </AbsoluteFill>
    );
  }

  // PHASE C: MAJOR MEREDITH'S REAL HISTORICAL QUOTE — Meredith Salutes While Victory Emu Struts Behind!
  const qIn = spring({ frame: frame - fQuote, fps, config: { damping: 14, stiffness: 135 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1B2A4A", overflow: "hidden" }}>
      <ChronicleHud year="DEC 1932" chapter="05 · MAJOR MEREDITH'S REPORT" />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "110px 90px 60px",
          gap: 40,
          opacity: qIn,
        }}
      >
        <OsCharacter role="meredith" mood="deadpan" pose="salute" talking frame={frame} scale={1.65} label="MAJOR MEREDITH" />

        <div
          style={{
            flex: 1,
            maxWidth: 820,
            backgroundColor: OS.cream,
            border: `4.5px solid ${OS.ink}`,
            borderRadius: 24,
            padding: "42px 48px",
            boxShadow: "10px 10px 0 rgba(0,0,0,0.34)",
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: OS.gold, letterSpacing: "0.1em" }}>
            ACTUAL HISTORICAL QUOTE · DEC 1932
          </div>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 38, fontWeight: 800, color: OS.ink, lineHeight: 1.32, marginTop: 16 }}>
            “If we had a military division with the bullet-carrying capacity of these birds, it would face any army in the world.”
          </div>
        </div>

        <OsEmu frame={frame} pose="strut" facing="left" sunglasses medal scale={1.58} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 6: HOW HUMANS ACTUALLY WON
// Live Choreography: Gold Bounty Coins Raining -> Farmer Walks Over Hammering Steel Fence
// Into the Ground (Sparks!) -> Emu Charges Full-Speed & BONKS FACE-FIRST Into Fence With
// Dizzy Stars! -> Meredith Facepalm Finale + Gold Confetti!
// ============================================================================

export const EmuAct6Aftermath: React.FC<SceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fBounty = trig(wordTimings, "bounty", fps, 8.2, 0.3);
  const f57k = trig(wordTimings, "fifty-seven", fps, 16.5, 0.35);
  const fFence = trig(wordTimings, "fencing", fps, 25.5, 0.35);
  const fFinal = trig(wordTimings, "great emu war", fps, 37.5, 0.35);
  const fScore = trig(wordTimings, "final score", fps, 46.5, 0.3);

  const isFinale = frame >= fFinal;

  if (!isFinale) {
    const bountyIn = frame >= fBounty ? spring({ frame: frame - fBounty, fps, config: { damping: 14, stiffness: 150 } }) : 0;
    const countT = frame >= f57k ? clamp01((frame - f57k) / 36) : 0;
    const claimed = Math.round(57034 * countT);
    const fenceT = frame >= fFence ? clamp01((frame - fFence) / 28) : 0;

    // Farmer actively walks over to hammer the tall steel fence into place, then celebrates!
    const farmerWalkToFence = frame >= fFence ? clamp01((frame - fFence) / 26) : 0;
    const farmerX = interpolate(farmerWalkToFence, [0, 1], [165, 540], { easing: Easing.out(Easing.cubic) });
    const isHammering = frame >= fFence + 12 && frame < fFence + 46;

    // Emu charges full-speed from the right and BONKS face-first into the steel fence at fFence + 56!
    const fBonk = fFence + 56;
    const emuChargeT = frame >= fFence + 24 ? clamp01((frame - (fFence + 24)) / 32) : 0;
    const isBonked = frame >= fBonk;
    const bonkBounceBack = isBonked ? interpolate(clamp01((frame - fBonk) / 14), [0, 1], [0, 95], { easing: Easing.out(Easing.cubic) }) : 0;
    const emuX = interpolate(emuChargeT, [0, 1], [1980, 1005]) + bonkBounceBack;
    const bonkShake = isBonked && frame < fBonk + 14 ? (1 - (frame - fBonk) / 14) * 20 : 0;

    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <CameraRig shakeAmp={bonkShake} frame={frame}>
          <Img
            src={staticFile("channels/history/assets/emu-bg-wheatfarm.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* Raining Gold Bounty Coins when the 1934 bounty count triggers! */}
          <DebrisBurst progress={frame >= f57k ? clamp01((frame - f57k) / 34) : 0} originX={1480} originY={290} kind="coins" count={10} />

          {/* Actively Walking & Hammering WA Farmer! */}
          <div style={{ position: "absolute", left: farmerX, bottom: 26, zIndex: 25 }}>
            <div style={{ position: "absolute", bottom: 425, left: -24, width: 390 }}>
              <ComicBubble
                text={
                  isBonked
                    ? "Turns out a TALLER FENCE actually works!"
                    : isHammering
                    ? "CLANG! CLANG! Build it taller!"
                    : bountyIn > 0.2
                    ? "Just pay locals a bounty — no army needed!"
                    : "So how did we actually save the wheat?"
                }
                tone="white"
                progress={1}
                maxWidth={380}
              />
            </div>
            <OsCharacter
              role="farmer"
              mood="happy"
              pose={isHammering ? "hammer" : farmerWalkToFence > 0.02 && farmerWalkToFence < 0.98 ? "walk" : isBonked ? "point" : "idle"}
              talking
              frame={frame}
              scale={1.78}
            />
          </div>

          {/* Hammering metallic sparks as Farmer builds the fence! */}
          {isHammering && (
            <DebrisBurst progress={((frame - fFence) % 14) / 14} originX={790} originY={740} kind="sparks" count={6} />
          )}

          {/* Center-Right 1934 Bounty Counter Card */}
          {bountyIn > 0.05 && (
            <div
              style={{
                position: "absolute",
                right: 90,
                top: 130,
                zIndex: 25,
                backgroundColor: OS.cream,
                border: `4px solid ${OS.forest}`,
                borderRadius: 20,
                padding: "24px 34px",
                boxShadow: "8px 8px 0 rgba(0,0,0,0.22)",
                opacity: bountyIn,
                minWidth: 450,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: OS.forest }}>
                1934 GOVERNMENT BOUNTY SYSTEM
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 62, fontWeight: 900, color: OS.ink, marginTop: 6 }}>
                {claimed.toLocaleString("en-US")}
              </div>
              <div style={{ fontSize: 21, fontWeight: 700, color: "#57534E" }}>Emu bounties claimed in just 6 months</div>
            </div>
          )}

          {/* Multi-Post Steel Barrier Fence + Charging Emu BONKING Face-First Into It! */}
          {fenceT > 0.02 && (
            <>
              <div style={{ position: "absolute", left: 775, bottom: 28, zIndex: 26 }}>
                <OsSteelFence progress={fenceT} />
              </div>

              {frame >= fFence + 24 && (
                <>
                  {!isBonked && <DustTrail frame={frame} x={emuX + 125} y={1000} direction="right" scale={0.95} />}
                  <div style={{ position: "absolute", left: emuX, bottom: 32, zIndex: 25 }}>
                    {isBonked && (
                      <div style={{ position: "absolute", bottom: 290, left: -24, width: 330 }}>
                        <ComicBubble text="*BONK!* Wait... a tall fence?! Foiled!" tone="yellow" progress={1} maxWidth={320} />
                      </div>
                    )}
                    <OsEmu frame={frame} pose={isBonked ? "bonked" : "sprint"} facing="left" scale={1.38} />
                  </div>
                </>
              )}

              {/* Comic BONK Impact Sparks + Feathers! */}
              <DebrisBurst progress={isBonked ? clamp01((frame - fBonk) / 22) : 0} originX={1015} originY={780} kind="sparks" count={9} />
              <DebrisBurst progress={isBonked ? clamp01((frame - fBonk) / 28) : 0} originX={1025} originY={770} kind="feathers" count={7} />
            </>
          )}

          {/* Foreground Swaying Wheat Band */}
          <div style={{ position: "absolute", inset: 0, zIndex: 31, pointerEvents: "none" }}>
            <OsForegroundWheat frame={frame} />
          </div>
        </CameraRig>

        <ChronicleHud year="1934 – 1950s" chapter="06 · HOW HUMANS ACTUALLY WON" />
      </AbsoluteFill>
    );
  }

  // FINALE MIC-DROP: MEREDITH FACEPALM + VICTORIOUS STRUTTING MEDAL EMU + GOLD CONFETTI!
  const finIn = spring({ frame: frame - fFinal, fps, config: { damping: 14, stiffness: 140 } });
  const scoreIn = frame >= fScore ? spring({ frame: frame - fScore, fps, config: { damping: 11, stiffness: 175 } }) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1B2A4A", overflow: "hidden" }}>
      <Img
        src={staticFile("channels/history/assets/emu-bg-outback-map.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }}
      />
      <ChronicleHud year="1932 — FOREVER" chapter="06 · FINAL SCORE" />

      {/* Celebratory Gold Sparkles & Coins raining around the undefeated Emu! */}
      {frame >= fScore && (
        <>
          <DebrisBurst progress={((frame - fScore) % 44) / 44} originX={1160} originY={360} kind="sparks" count={9} />
          <DebrisBurst progress={((frame - fScore + 18) % 48) / 48} originX={1120} originY={320} kind="coins" count={7} />
        </>
      )}

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 34,
          opacity: finIn,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", gap: 120 }}>
          <OsCharacter
            role="meredith"
            mood="deadpan"
            pose={frame >= fScore ? "facepalm" : "idle"}
            frame={frame}
            scale={1.65}
            label="AUSTRALIAN ARMY: 0"
          />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <OsEmu frame={frame} pose="strut" facing="left" sunglasses medal scale={1.82} />
            <div
              style={{
                marginTop: 10,
                padding: "6px 18px",
                borderRadius: 10,
                backgroundColor: OS.gold,
                border: `3px solid ${OS.ink}`,
                fontFamily: FONT_MONO,
                fontSize: 18,
                fontWeight: 900,
                color: OS.ink,
              }}
            >
              EMUS: 1 (UNDEFEATED)
            </div>
          </div>
        </div>

        <ActionStamp
          text="FINAL SCORE: EMUS 1 · AUSTRALIAN ARMY 0"
          color={OS.crimson}
          progress={Math.max(scoreIn, 0.01)}
          rotate={-2}
          fontSize={46}
        />
      </div>
    </AbsoluteFill>
  );
};
