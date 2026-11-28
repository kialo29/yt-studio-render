import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BankEdifice,
  C,
  ClickCrateStartup,
  DcbSceneProps,
  FONT_DISPLAY,
  FONT_MONO,
  FlowArrow,
  MarginalStage,
  NasdaqArcChart,
  PlainEnglishDecoder,
  WhyItMatteredBar,
  trig,
} from "./DotComBubblePrimitives";

// ============================================================================
// ACT 1: DcbAct1Paradox ("dcb-1-paradox")
// Adding ".com" -> +74% jump -> Meet Maya & ClickCrate.com -> Nasdaq +400% / -78%
// ============================================================================
export const DcbAct1Paradox: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSeventyFour = trig(wordTimings, "seventy-four", fps, 4.5, 0.25);
  const fMeet = trig(wordTimings, "meet maya", fps, 11.5, 0.28);
  const fFourHundred = trig(wordTimings, "four hundred", fps, 22.0, 0.26);
  const fSeventyEight = trig(wordTimings, "seventy-eight", fps, 29.0, 0.26);
  const fDangerous = trig(wordTimings, "what made this mania", fps, 36.0, 0.28);

  const isStageB = frame >= fMeet;

  const jumpIn =
    frame >= fSeventyFour
      ? spring({ frame: frame - fSeventyFour, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const meetIn =
    frame >= fMeet
      ? spring({ frame: frame - fMeet, fps, config: { damping: 15, stiffness: 130 } })
      : 0;
  const riseT =
    frame >= fFourHundred
      ? interpolate(frame, [fFourHundred, fFourHundred + 32], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0.22;
  const crashT =
    frame >= fSeventyEight
      ? interpolate(frame, [fSeventyEight, fSeventyEight + 28], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const dangIn =
    frame >= fDangerous
      ? spring({ frame: frame - fDangerous, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline = !isStageB
    ? "Adding '.com' to a Name Jumped Shares +74% in One Week"
    : frame >= fDangerous
    ? "The Internet Was Real — Which Made the Bubble Deadly"
    : frame >= fSeventyEight
    ? "Nasdaq Surged +400% — Then Crashed −78% (−$5 Trillion)"
    : "Meet Maya — Founding ClickCrate.com in 1999";

  const subline = !isStageB
    ? "Even when the business lost money on every single sale"
    : "From a San Francisco loft to a $5 trillion stock market mania";

  const renamePrice = (10 + 7.4 * jumpIn).toFixed(2);

  return (
    <MarginalStage
      wide
      chapter="01 · THE $5 TRILLION PARADOX"
      yearPill={!isStageB ? "1998–1999" : crashT > 0.2 ? "1995–2002" : "1999"}
      headline={headline}
      subline={subline}
    >
      {!isStageB ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
          }}
        >
          <div style={{ display: "flex", alignItems: "stretch", justifyContent: "center", gap: 36, width: "100%" }}>
            {/* Before Rename Card */}
            <div
              style={{
                flex: 1,
                minHeight: 330,
                backgroundColor: C.card,
                border: `3.5px solid ${C.ink}`,
                borderRadius: 24,
                padding: "42px 44px",
                boxShadow: "10px 10px 0 rgba(20,20,20,0.10)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.08em" }}>
                BEFORE RENAME
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 900, color: C.ink }}>
                ClickCrate Inc.
              </div>
              <div style={{ fontSize: 23, color: C.muted, fontWeight: 600 }}>
                Same warehouse · Same products · Losing money
              </div>
              <div
                style={{
                  marginTop: 8,
                  padding: "12px 24px",
                  borderRadius: 12,
                  backgroundColor: C.paperWarm,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  color: C.ink,
                }}
              >
                SHARE PRICE: $10.00
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center" }}>
              <FlowArrow
                label='ADD ".COM"'
                sublabel="4 letters only"
                tone="brass"
                progress={Math.max(0.55, jumpIn)}
                width={260}
                large
              />
            </div>

            {/* After Rename Card */}
            <div
              style={{
                flex: 1,
                minHeight: 330,
                backgroundColor: C.card,
                border: `4px solid ${jumpIn > 0.2 ? C.forest : C.brass}`,
                borderRadius: 24,
                padding: "42px 44px",
                boxShadow: "10px 10px 0 rgba(15,61,46,0.14)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                textAlign: "center",
                opacity: Math.max(0.55, jumpIn),
                transform: `scale(${(0.96 + jumpIn * 0.04).toFixed(3)})`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest, letterSpacing: "0.08em" }}>
                AFTER RENAME
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 900, color: C.forest }}>
                ClickCrate<span style={{ color: C.brass }}>.com</span>
              </div>
              <div style={{ fontSize: 23, color: C.muted, fontWeight: 600 }}>
                Zero change in profits or business model
              </div>
              <div
                style={{
                  marginTop: 8,
                  padding: "12px 24px",
                  borderRadius: 12,
                  backgroundColor: jumpIn > 0.2 ? C.brass : C.forestSoft,
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  color: jumpIn > 0.2 ? "#FFFDF9" : C.forest,
                }}
              >
                {jumpIn > 0.2 ? `SHARE PRICE: $${renamePrice} (+74%)` : "SAME COMPANY · NEW NAME"}
              </div>
            </div>
          </div>

          {/* Academic Study Banner — always reserved cleanly so top cards never float awkwardly */}
          <div
            style={{
              width: "100%",
              maxWidth: 1680,
              backgroundColor: jumpIn > 0.05 ? C.brass : C.paperWarm,
              color: jumpIn > 0.05 ? "#FFFDF9" : C.muted,
              border: `3.5px solid ${jumpIn > 0.05 ? C.ink : C.border}`,
              borderRadius: 22,
              padding: "32px 48px",
              boxShadow: jumpIn > 0.05 ? "10px 10px 0 rgba(20,20,20,0.16)" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: jumpIn > 0.05 ? Math.max(0.25, jumpIn) : 0.48,
              transform: `translateY(${interpolate(jumpIn, [0, 1], [10, 0]).toFixed(1)}px)`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, opacity: 0.92, letterSpacing: "0.08em" }}>
                ACADEMIC STUDY · 1998–1999 &ldquo;.COM&rdquo; NAME CHANGES
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 900, marginTop: 6, lineHeight: 1.05 }}>
                {jumpIn > 0.05 ? "+74% Stock Jump in 10 Days" : "What Happens When You Add “.com”?"}
              </div>
            </div>
            <div
              style={{
                padding: "16px 28px",
                borderRadius: 14,
                backgroundColor: jumpIn > 0.05 ? "rgba(20,20,20,0.26)" : "rgba(20,20,20,0.06)",
                border: `2.5px solid ${jumpIn > 0.05 ? "rgba(255,253,249,0.5)" : C.border}`,
                fontFamily: FONT_MONO,
                fontSize: 23,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {jumpIn > 0.05 ? 'PURE ".COM" HYPE' : "PURDUE / COOPER STUDY"}
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
            opacity: meetIn,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 44,
            }}
          >
            <ClickCrateStartup
              primaryPill="CLICKCRATE.COM"
              secondaryPill={crashT > 0.3 ? "CRASHED −78%" : "1999 SF LOFT"}
              secondaryTone={crashT > 0.3 ? "danger" : "brass"}
              mood={crashT > 0.3 ? "broke" : "hyped"}
              bankrupt={crashT > 0.5}
              scale={1.34}
            />

            <NasdaqArcChart
              riseProgress={riseT}
              crashProgress={crashT}
              width={940}
            />
          </div>

          <WhyItMatteredBar
            tag="WHY THIS MANIA WAS SO DANGEROUS"
            text="Unlike an obvious scam, the internet truly was world-changing — blinding even smart investors to the difference between real businesses and cash bonfires."
            tone="danger"
            progress={dangIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 2: DcbAct2NetscapeSpark ("dcb-2-netscape-spark")
// Netscape IPO ($28 -> $75, $2.9B) + Rule Shattered -> 1996/97 Policy + Takeaway
// ============================================================================
export const DcbAct2NetscapeSpark: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fIpo = trig(wordTimings, "initial public offering", fps, 9.5, 0.28);
  const fSeventyFive = trig(wordTimings, "seventy-five", fps, 17.5, 0.25);
  const fShattered = trig(wordTimings, "shattered that rule", fps, 27.5, 0.26);
  const fPolicy = trig(wordTimings, "two policy shifts", fps, 31.5, 0.28);
  const fTaxCut = trig(wordTimings, "capital gains taxes", fps, 39.5, 0.26);
  const fMean = trig(wordTimings, "what did that mean", fps, 45.5, 0.28);

  const isPolicyPhase = frame >= fPolicy;

  const ipoIn =
    frame >= fIpo
      ? spring({ frame: frame - fIpo, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const surgeT =
    frame >= fSeventyFive
      ? interpolate(frame, [fSeventyFive, fSeventyFive + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const shatIn =
    frame >= fShattered
      ? spring({ frame: frame - fShattered, fps, config: { damping: 13, stiffness: 155 } })
      : 0;
  const polIn =
    frame >= fPolicy
      ? spring({ frame: frame - fPolicy, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const taxIn =
    frame >= fTaxCut
      ? spring({ frame: frame - fTaxCut, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const meanIn =
    frame >= fMean
      ? spring({ frame: frame - fMean, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const price = Math.round(28 + 47 * surgeT);

  const headline = !isPolicyPhase
    ? frame >= fShattered
      ? "Netscape Shattered Wall Street's '3 Years of Profit' Rule"
      : "Aug 9, 1995: Netscape's Unprofitable $2.9 Billion IPO"
    : frame >= fMean
    ? "Investors Stopped Asking About Profits — Only Fearing FOMO"
    : "Two Policy Shifts Poured Jet Fuel on the Internet Boom";

  const subline = !isPolicyPhase
    ? "16 months old, zero profits — yet shares surged from $28 to $75 on day one"
    : "Deregulated telecom wiring + cheaper capital gains taxes accelerated speculative investing";

  return (
    <MarginalStage
      wide
      chapter="02 · THE NETSCAPE SPARK"
      yearPill={!isPolicyPhase ? "AUG 9, 1995" : "1996–1997"}
      headline={headline}
      subline={subline}
    >
      {!isPolicyPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch" }}>
            {/* Left: Netscape Day-1 Surge Card */}
            <div
              style={{
                flex: 1.15,
                minHeight: 410,
                backgroundColor: C.card,
                border: `3.5px solid ${C.forest}`,
                borderRadius: 24,
                padding: "40px 44px",
                boxShadow: "10px 10px 0 rgba(15,61,46,0.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  NETSCAPE COMMUNICATIONS · IPO
                </span>
                <span
                  style={{
                    padding: "8px 18px",
                    borderRadius: 10,
                    backgroundColor: C.brass,
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 900,
                    border: `2px solid ${C.ink}`,
                  }}
                >
                  $2.9B VALUE
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 12 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 94, fontWeight: 900, color: C.ink, lineHeight: 1 }}>
                  ${price}
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 25, fontWeight: 900, color: C.forest }}>
                  {surgeT > 0.4 ? "OFFER $28 → PEAK $75 (+168%)" : "OFFER PRICE: $28 / SHARE"}
                </div>
              </div>

              <div
                style={{
                  marginTop: 18,
                  height: 52,
                  backgroundColor: C.paperWarm,
                  borderRadius: 12,
                  border: `2.5px solid ${C.ink}`,
                  overflow: "hidden",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    width: "37%",
                    backgroundColor: C.forest,
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 16,
                    fontWeight: 900,
                  }}
                >
                  $28 IPO
                </div>
                <div
                  style={{
                    width: `${(63 * surgeT).toFixed(1)}%`,
                    backgroundColor: C.brass,
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFDF9",
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {surgeT > 0.45 ? "DAY-1 EXPLOSION → $75" : ""}
                </div>
              </div>

              <div style={{ marginTop: 18, fontSize: 23, color: C.muted, fontWeight: 600 }}>
                Company Age: <strong style={{ color: C.ink }}>16 months</strong> · Net Profit:{" "}
                <strong style={{ color: C.oxblood }}>Negative (Losing Money)</strong>
              </div>
            </div>

            {/* Right: Old Wall St Rule Shattered */}
            <div
              style={{
                flex: 0.85,
                minHeight: 410,
                backgroundColor: C.card,
                border: `3.5px solid ${shatIn > 0.2 ? C.oxblood : C.ink}`,
                borderRadius: 24,
                padding: "40px 42px",
                boxShadow: "10px 10px 0 rgba(20,20,20,0.10)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
                  PRE-1995 WALL STREET GATEKEEPER
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 46,
                    fontWeight: 900,
                    marginTop: 18,
                    lineHeight: 1.15,
                    color: shatIn > 0.2 ? C.muted : C.ink,
                    textDecoration: shatIn > 0.2 ? "line-through" : "none",
                  }}
                >
                  3 Years of Proven Profits Before IPO
                </div>
                <div style={{ marginTop: 18, fontSize: 22, color: C.muted, fontWeight: 600, lineHeight: 1.4 }}>
                  For decades, unprofitable startups couldn&apos;t sell shares to the public.
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  padding: "20px 24px",
                  borderRadius: 14,
                  backgroundColor: shatIn > 0.05 ? C.oxblood : C.paperWarm,
                  color: shatIn > 0.05 ? "#FFFDF9" : C.muted,
                  border: `3px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  textAlign: "center",
                  opacity: shatIn > 0.05 ? shatIn : 0.45,
                }}
              >
                {shatIn > 0.05 ? "✕ RULE SHATTERED OVERNIGHT" : "STANDARD SINCE THE 1930s"}
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="IPO"
            meaning="Initial Public Offering: the first day a private startup lists on the stock exchange and sells shares to everyday public investors."
            tone="forest"
            progress={Math.max(0.35, ipoIn)}
            large
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: polIn,
          }}
        >
          <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch" }}>
            <div
              style={{
                flex: 1,
                minHeight: 400,
                backgroundColor: C.card,
                border: `3.5px solid ${C.forest}`,
                borderRadius: 24,
                padding: "44px 46px",
                boxShadow: "10px 10px 0 rgba(15,61,46,0.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  POLICY #1 · 1996
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 900, marginTop: 10, color: C.ink }}>
                  Telecommunications Act
                </div>
                <div style={{ marginTop: 18, fontSize: 24, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
                  Deregulated US phone and cable monopolies, unleashing a multi-billion-dollar race to lay nationwide internet infrastructure.
                </div>
              </div>
              <div
                style={{
                  marginTop: 24,
                  display: "inline-block",
                  alignSelf: "flex-start",
                  padding: "12px 22px",
                  borderRadius: 12,
                  backgroundColor: C.forestSoft,
                  border: `2.5px solid ${C.forest}`,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 900,
                  color: C.forest,
                }}
              >
                DEREGULATED INTERNET WIRING
              </div>
            </div>

            <div
              style={{
                flex: 1,
                minHeight: 400,
                backgroundColor: C.card,
                border: `3.5px solid ${C.brass}`,
                borderRadius: 24,
                padding: "44px 46px",
                boxShadow: "10px 10px 0 rgba(217,119,6,0.14)",
                opacity: Math.max(0.28, taxIn),
                transform: `translateY(${interpolate(taxIn, [0, 1], [18, 0]).toFixed(1)}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.brass, letterSpacing: "0.06em" }}>
                  POLICY #2 · 1997
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 900, marginTop: 10, color: C.ink }}>
                  Capital Gains Tax Cut
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 900, color: C.brass, marginTop: 14 }}>
                  28% → 20%
                </div>
              </div>
              <div style={{ marginTop: 12, fontSize: 24, color: C.muted, fontWeight: 600, lineHeight: 1.4 }}>
                Made flipping fast-rising tech shares far more tax-efficient than holding steady dividend stocks.
              </div>
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHAT THAT MEANT"
            text="Wall Street stopped asking 'Does this startup make money?' and only feared missing the next Netscape — opening the floodgates to hundreds of unprofitable IPOs."
            tone="danger"
            progress={meanIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 3: DcbAct3GetBigFast ("dcb-3-get-big-fast")
// Maya's 10-Block $10M Cash Burn ($2.2M Super Bowl + -$6/order) -> Pets.com/Webvan + Why
// ============================================================================
export const DcbAct3GetBigFast: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fWatchMaya = trig(wordTimings, "watch maya", fps, 14.0, 0.26);
  const fSuperBowl = trig(wordTimings, "super bowl", fps, 21.0, 0.26);
  const fSixteen = trig(wordTimings, "sixteen-dollar", fps, 26.5, 0.26);
  const fReal = trig(wordTimings, "real startups", fps, 34.0, 0.28);
  const fWebvan = trig(wordTimings, "webvan", fps, 44.5, 0.25);
  const fWhy = trig(wordTimings, "why did that matter", fps, 49.5, 0.28);

  const isRealPhase = frame >= fReal;

  const sbT =
    frame >= fSuperBowl
      ? interpolate(frame, [fSuperBowl, fSuperBowl + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const orderT =
    frame >= fSixteen
      ? interpolate(frame, [fSixteen, fSixteen + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  // Out of 10 $1M blocks: 2.2 burn on Super Bowl, 5 more burn on shipping losses
  const burnedBlocks = Math.round(sbT * 2 + orderT * 5);
  const cashLeft = Math.max(0, 10 - sbT * 2.2 - orderT * 4.8);

  const realIn =
    frame >= fReal
      ? spring({ frame: frame - fReal, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const webIn =
    frame >= fWebvan
      ? spring({ frame: frame - fWebvan, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const whyIn =
    frame >= fWhy
      ? spring({ frame: frame - fWhy, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline = !isRealPhase
    ? frame >= fSixteen
      ? "Ship $16 Dog Food for $10: Losing $6 on Every Order"
      : frame >= fSuperBowl
      ? "$2.2 Million for a Single 30-Second Super Bowl Ad"
      : "The Gospel of 'Get Big Fast': Eyeballs Over Profits"
    : frame >= fWhy
    ? "Selling $1 for 80¢ Looks Like Explosive Growth — Until Cash Ends"
    : "Real-World Burn Rates: Pets.com & Webvan";

  const subline = !isRealPhase
    ? "ClickCrate.com's $10M venture cash pile evaporating in real time"
    : "Famous dot-coms spent hundreds of millions chasing market share before fixing unit economics";

  return (
    <MarginalStage
      wide
      chapter="03 · GET BIG FAST & BURN RATE"
      yearPill={!isRealPhase ? "BURN RATE" : "1999–2000"}
      headline={headline}
      subline={subline}
    >
      {!isRealPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 44 }}>
            <ClickCrateStartup
              primaryPill={`CASH LEFT: $${cashLeft.toFixed(1)}M`}
              secondaryPill={orderT > 0.3 ? "−$6 PER ORDER" : sbT > 0.3 ? "−$2.2M AD" : "$10M VC CASH"}
              secondaryTone={orderT > 0.3 ? "danger" : sbT > 0.3 ? "brass" : "forest"}
              mood={orderT > 0.3 ? "worried" : "hyped"}
              roofBadge="GET BIG FAST!"
              roofBadgeTone="brass"
              roofBadgeProgress={frame >= fWatchMaya ? 1 : 0.5}
              scale={1.28}
            />

            {/* 10-Block $10M Cash Burn Slicer */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `3.5px solid ${orderT > 0.3 ? C.oxblood : C.ink}`,
                borderRadius: 24,
                padding: "36px 40px",
                boxShadow: "10px 10px 0 rgba(20,20,20,0.11)",
                display: "flex",
                flexDirection: "column",
                gap: 26,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900 }}>
                <span>CLICKCRATE $10M CASH PILE (10 × $1M)</span>
                <span style={{ color: C.oxblood }}>{burnedBlocks * 10}% BURNED</span>
              </div>

              <div style={{ display: "flex", gap: 9, height: 88 }}>
                {Array.from({ length: 10 }, (_, idx) => {
                  const isSuperBowl = idx < 2 && sbT > 0.4;
                  const isOrderLoss = idx >= 2 && idx < burnedBlocks;
                  const bg = isSuperBowl
                    ? C.brass
                    : isOrderLoss
                    ? C.oxblood
                    : C.forest;
                  return (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        borderRadius: 10,
                        backgroundColor: bg,
                        border: `2.5px solid ${C.ink}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 17,
                        fontWeight: 900,
                        color: "#FFFDF9",
                      }}
                    >
                      {isSuperBowl ? "AD" : isOrderLoss ? "LOSS" : "$1M"}
                    </div>
                  );
                })}
              </div>

              {/* Unit Economics Math Strip */}
              <div style={{ display: "flex", gap: 20 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "22px 24px",
                    borderRadius: 14,
                    backgroundColor: C.brassSoft,
                    border: `2.5px solid ${C.brass}`,
                    opacity: Math.max(0.28, sbT),
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.brass }}>
                    SUPER BOWL AD
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 31, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                    −$2.2M (30 sec)
                  </div>
                </div>

                <div
                  style={{
                    flex: 1,
                    padding: "22px 24px",
                    borderRadius: 14,
                    backgroundColor: C.oxbloodSoft,
                    border: `2.5px solid ${C.oxblood}`,
                    opacity: Math.max(0.28, orderT),
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 900, color: C.oxblood }}>
                    EVERY DOG FOOD ORDER
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 31, fontWeight: 900, color: C.oxblood, marginTop: 6 }}>
                    $10 − $16 = −$6
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="BURN RATE"
            meaning="How fast a startup spends its venture-capital cash each month — treated in 1999 as proof of ambition rather than danger."
            tone="brass"
            progress={1}
            large
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: realIn,
          }}
        >
          <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch" }}>
            <div
              style={{
                flex: 1,
                minHeight: 400,
                backgroundColor: C.card,
                border: `3.5px solid ${C.oxblood}`,
                borderRadius: 24,
                padding: "44px 48px",
                boxShadow: "10px 10px 0 rgba(185,28,28,0.12)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                  ICONIC DOT-COM COLLAPSE #1
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 56, fontWeight: 900, marginTop: 10, color: C.ink }}>
                  Pets.com
                </div>
                <div
                  style={{
                    marginTop: 18,
                    padding: "14px 22px",
                    borderRadius: 12,
                    backgroundColor: C.oxbloodSoft,
                    border: `2.5px solid ${C.oxblood}`,
                    fontFamily: FONT_MONO,
                    fontSize: 32,
                    fontWeight: 900,
                    color: C.oxblood,
                  }}
                >
                  $300M Burned · Dead in 268 Days
                </div>
              </div>
              <div style={{ marginTop: 18, fontSize: 24, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
                Famous sock-puppet Super Bowl ads couldn&apos;t fix shipping heavy kitty litter below cost.
              </div>
            </div>

            <div
              style={{
                flex: 1,
                minHeight: 400,
                backgroundColor: C.card,
                border: `3.5px solid ${C.oxblood}`,
                borderRadius: 24,
                padding: "44px 48px",
                boxShadow: "10px 10px 0 rgba(185,28,28,0.12)",
                opacity: Math.max(0.28, webIn),
                transform: `translateY(${interpolate(webIn, [0, 1], [18, 0]).toFixed(1)}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                  ICONIC DOT-COM COLLAPSE #2
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 56, fontWeight: 900, marginTop: 10, color: C.ink }}>
                  Webvan
                </div>
                <div
                  style={{
                    marginTop: 18,
                    padding: "14px 22px",
                    borderRadius: 12,
                    backgroundColor: C.oxbloodSoft,
                    border: `2.5px solid ${C.oxblood}`,
                    fontFamily: FONT_MONO,
                    fontSize: 32,
                    fontWeight: 900,
                    color: C.oxblood,
                  }}
                >
                  $800M Vaporised
                </div>
              </div>
              <div style={{ marginTop: 18, fontSize: 24, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
                Built billion-dollar automated grocery warehouses years before dial-up shoppers were ready.
              </div>
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHY IT MATTERED"
            text="Selling a dollar for eighty cents looks like explosive growth on a revenue chart — right until outside investors stop refilling your bank account."
            tone="danger"
            progress={whyIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 4: DcbAct4WallStreetHype ("dcb-4-wall-street-hype")
// Engine #1: 10% Float Artificial IPO Pop -> Engine #2: Strong Buy vs "Junk" Emails
// ============================================================================
export const DcbAct4WallStreetHype: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTenPct = trig(wordTimings, "ten percent", fps, 13.0, 0.26);
  const fCatapult = trig(wordTimings, "catapulting", fps, 22.0, 0.26);
  const fSecond = trig(wordTimings, "second was a hidden", fps, 31.0, 0.28);
  const fStrongBuy = trig(wordTimings, "strong buy", fps, 40.5, 0.25);
  const fJunk = trig(wordTimings, "mocked as junk", fps, 44.5, 0.25);
  const fMean = trig(wordTimings, "what did that actually mean", fps, 49.0, 0.28);

  const isAnalystPhase = frame >= fSecond;

  const floatIn =
    frame >= fTenPct
      ? spring({ frame: frame - fTenPct, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const popT =
    frame >= fCatapult
      ? interpolate(frame, [fCatapult, fCatapult + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const secIn =
    frame >= fSecond
      ? spring({ frame: frame - fSecond, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const buyIn =
    frame >= fStrongBuy
      ? spring({ frame: frame - fStrongBuy, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const junkIn =
    frame >= fJunk
      ? spring({ frame: frame - fJunk, fps, config: { damping: 13, stiffness: 155 } })
      : 0;
  const meanIn =
    frame >= fMean
      ? spring({ frame: frame - fMean, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const stockPx = Math.round(20 + 40 * popT);

  const headline = !isAnalystPhase
    ? frame >= fCatapult
      ? "Tiny 10% Float Engineered a +200% Opening-Day Pop"
      : "Engine #1: The Engineered IPO Scarcity Pop"
    : frame >= fMean
    ? "Public 'Strong Buy' Ratings — While Insiders Cashed Out"
    : "Engine #2: Conflicted Wall Street Research Analysts";

  const subline = !isAnalystPhase
    ? "Releasing only 10% of shares created instant scarcity when retail buyers rushed in"
    : "Star analysts were secretly paid millions to win IPO fees for their own investment banks";

  return (
    <MarginalStage
      wide
      chapter="04 · THE IPO POP & RIGGED RATINGS"
      yearPill={!isAnalystPhase ? "IPO SCARCITY" : "CONFLICT OF INTEREST"}
      headline={headline}
      subline={subline}
    >
      {!isAnalystPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40 }}>
            <div style={{ width: 410, display: "flex", justifyContent: "center", flexShrink: 0 }}>
              <BankEdifice
                variant="wallstreet"
                name="BEACON SECURITIES"
                pillText="IPO UNDERWRITER"
                pillTone="brass"
                scale={1.24}
              />
            </div>

            {/* 10-Block Share Float Slicer + Price Pop */}
            <div
              style={{
                flex: 1,
                backgroundColor: C.card,
                border: `3.5px solid ${C.ink}`,
                borderRadius: 24,
                padding: "36px 40px",
                boxShadow: "10px 10px 0 rgba(20,20,20,0.11)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900 }}>
                <span>CLICKCRATE TOTAL SHARES (10 × 10%)</span>
                <span style={{ color: C.brass }}>ONLY 10% SOLD TO PUBLIC</span>
              </div>

              <div style={{ display: "flex", gap: 8, height: 78, opacity: Math.max(0.4, floatIn) }}>
                {Array.from({ length: 10 }, (_, idx) => {
                  const isFloat = idx === 0;
                  return (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        borderRadius: 10,
                        backgroundColor: isFloat ? C.brass : C.paperWarm,
                        border: `2.5px solid ${isFloat ? C.ink : C.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 15,
                        fontWeight: 900,
                        color: isFloat ? "#FFFDF9" : C.muted,
                        textAlign: "center",
                      }}
                    >
                      {isFloat ? "10% IPO" : "LOCKED"}
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 22, marginTop: 4 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "22px 24px",
                    borderRadius: 16,
                    backgroundColor: C.forestSoft,
                    border: `2.5px solid ${C.forest}`,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.forest }}>
                    FAVOURED BANK CLIENTS
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                    $20 / share
                  </div>
                </div>

                <FlowArrow label="DAY-1 RUSH" tone="danger" progress={Math.max(0.4, popT)} width={215} large />

                <div
                  style={{
                    flex: 1,
                    padding: "22px 24px",
                    borderRadius: 16,
                    backgroundColor: popT > 0.3 ? C.oxbloodSoft : C.paperWarm,
                    border: `3px solid ${popT > 0.3 ? C.oxblood : C.border}`,
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 900, color: C.oxblood }}>
                    RETAIL INVESTORS PAY
                  </div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontSize: 50, fontWeight: 900, color: C.oxblood, marginTop: 4 }}>
                    ${stockPx} / share
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="IPO POP"
            meaning="Restricting public supply to ~10% of shares triggered huge day-one headlines (like theGlobe.com's +606% surge) — luring retail buyers in."
            tone="brass"
            progress={Math.max(0.35, popT)}
            large
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: secIn,
          }}
        >
          <div style={{ display: "flex", gap: 36, width: "100%", alignItems: "stretch" }}>
            {/* Left: Public Research Report */}
            <div
              style={{
                flex: 1,
                minHeight: 400,
                backgroundColor: C.card,
                border: `3.5px solid ${C.forest}`,
                borderRadius: 24,
                padding: "44px 46px",
                boxShadow: "10px 10px 0 rgba(15,61,46,0.12)",
                opacity: Math.max(0.35, buyIn),
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                  WHAT THE PUBLIC SAW · WALL ST REPORT
                </div>
                <div
                  style={{
                    marginTop: 26,
                    display: "inline-block",
                    padding: "18px 32px",
                    borderRadius: 14,
                    backgroundColor: C.forest,
                    color: "#FFFDF9",
                    border: `3px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 900,
                  }}
                >
                  STRONG BUY ★★★★★
                </div>
              </div>
              <div style={{ marginTop: 24, fontSize: 25, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
                &ldquo;ClickCrate.com is a generational paradigm shift — price target $100!&rdquo;
              </div>
            </div>

            {/* Right: Private Internal Email */}
            <div
              style={{
                flex: 1,
                minHeight: 400,
                backgroundColor: C.card,
                border: `3.5px solid ${C.oxblood}`,
                borderRadius: 24,
                padding: "44px 46px",
                boxShadow: "10px 10px 0 rgba(185,28,28,0.14)",
                opacity: Math.max(0.25, junkIn),
                transform: `scale(${(0.95 + junkIn * 0.05).toFixed(3)})`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                  WHAT ANALYSTS WROTE IN PRIVATE EMAILS
                </div>
                <div
                  style={{
                    marginTop: 26,
                    display: "inline-block",
                    padding: "18px 32px",
                    borderRadius: 14,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `3px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 900,
                  }}
                >
                  &ldquo;PURE JUNK&rdquo;
                </div>
              </div>
              <div style={{ marginTop: 24, fontSize: 25, color: C.ink, fontWeight: 600, lineHeight: 1.42 }}>
                Analysts earned multi-million-dollar bonuses for winning IPO banking fees — <strong>not</strong> for protecting retail investors.
              </div>
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHAT THAT ACTUALLY MEANT"
            text="Ordinary families thought they were reading impartial expert advice — when they were buying at peak euphoria so insiders could cash out."
            tone="danger"
            progress={meanIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 5: DcbAct5TelecomIllusion ("dcb-5-telecom-illusion")
// Vendor Financing Circular Loop (Cisco -> Startups -> Cisco) + 85% Dark Fiber + Why
// ============================================================================
export const DcbAct5TelecomIllusion: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fVendor = trig(wordTimings, "vendor financing", fps, 16.5, 0.26);
  const fLent = trig(wordTimings, "lent billions", fps, 22.0, 0.26);
  const fBuyBack = trig(wordTimings, "buy routers", fps, 27.5, 0.26);
  const fEighty = trig(wordTimings, "eighty million miles", fps, 36.5, 0.28);
  const fDark = trig(wordTimings, "eighty-five percent", fps, 45.0, 0.26);
  const fWhy = trig(wordTimings, "why did this matter", fps, 51.0, 0.28);

  const isFiberPhase = frame >= fEighty;

  const vendIn =
    frame >= fVendor
      ? spring({ frame: frame - fVendor, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const lentIn =
    frame >= fLent
      ? spring({ frame: frame - fLent, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const backIn =
    frame >= fBuyBack
      ? spring({ frame: frame - fBuyBack, fps, config: { damping: 14, stiffness: 140 } })
      : 0;

  const fibIn =
    frame >= fEighty
      ? spring({ frame: frame - fEighty, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const darkT =
    frame >= fDark
      ? interpolate(frame, [fDark, fDark + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const whyIn =
    frame >= fWhy
      ? spring({ frame: frame - fWhy, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline = !isFiberPhase
    ? frame >= fBuyBack
      ? "Vendor Financing: Booking Your Own Loans as 'Booming Sales'"
      : "The Blue-Chip Illusion: Cisco, Lucent, Nortel & WorldCom"
    : frame >= fWhy
    ? "Circular Credit Inflated Giants to $500B+ on Unpayable Debt"
    : "80 Million Miles of Cable — Over 85% Sitting Unlit ('Dark Fiber')";

  const subline = !isFiberPhase
    ? "The biggest dollar losses weren't pet websites — they were the hardware titans building the internet"
    : "Telecoms assumed traffic doubled every 100 days and massively overbuilt the backbone";

  return (
    <MarginalStage
      wide
      chapter="05 · VENDOR FINANCING & DARK FIBER"
      yearPill={!isFiberPhase ? "VENDOR FINANCING" : "DARK FIBER"}
      headline={headline}
      subline={subline}
    >
      {!isFiberPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
          }}
        >
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 36 }}>
            <div style={{ width: 420, display: "flex", justifyContent: "center", flexShrink: 0 }}>
              <BankEdifice
                variant="wallstreet"
                name="CISCO / LUCENT"
                pillText={backIn > 0.3 ? 'BOOKS "BOOMING SALES"' : "HARDWARE TITAN"}
                pillTone={backIn > 0.3 ? "danger" : "forest"}
                scale={1.26}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 34, alignItems: "center" }}>
              <FlowArrow
                label="1 · LENDS BILLIONS"
                sublabel="Cisco's own cash"
                tone="brass"
                progress={Math.max(0.45, lentIn)}
                width={390}
                large
              />
              <FlowArrow
                label="2 · BUYS ROUTERS BACK"
                sublabel="Counted as 'real revenue'"
                direction="left"
                tone="danger"
                progress={Math.max(0.2, backIn)}
                width={390}
                large
              />
            </div>

            <div
              style={{
                width: 490,
                minHeight: 340,
                backgroundColor: C.card,
                border: `3.5px solid ${C.ink}`,
                borderRadius: 24,
                padding: "38px 36px",
                boxShadow: "10px 10px 0 rgba(20,20,20,0.10)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                UNPROFITABLE CUSTOMERS
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 900, color: C.ink }}>
                Telecom Startups
              </div>
              <div style={{ fontSize: 22, color: C.muted, fontWeight: 600, lineHeight: 1.4 }}>
                Shaky credit · Zero cash to buy routers or switches without vendor loans
              </div>
              <div
                style={{
                  marginTop: 8,
                  padding: "10px 20px",
                  borderRadius: 12,
                  backgroundColor: C.oxbloodSoft,
                  border: `2.5px solid ${C.oxblood}`,
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 900,
                  color: C.oxblood,
                }}
              >
                CANNOT REPAY IF HYPE STOPS
              </div>
            </div>
          </div>

          <PlainEnglishDecoder
            acronym="VENDOR FINANCING"
            meaning="When a supplier lends money to cash-strapped customers so they can buy its own products — turning risky loans into inflated revenue growth."
            tone={backIn > 0.3 ? "danger" : "brass"}
            progress={Math.max(0.35, vendIn)}
            large
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: fibIn,
          }}
        >
          {/* 10-Block Dark Fiber Visualizer */}
          <div
            style={{
              width: "100%",
              backgroundColor: C.card,
              border: `3.5px solid ${C.ink}`,
              borderRadius: 24,
              padding: "42px 46px",
              boxShadow: "10px 10px 0 rgba(20,20,20,0.11)",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.muted, letterSpacing: "0.06em" }}>
                  US FIBER-OPTIC CABLE BURIED (1996–2001)
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 58, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                  80,000,000 Miles Laid
                </div>
              </div>
              <div
                style={{
                  padding: "16px 28px",
                  borderRadius: 14,
                  backgroundColor: C.oxblood,
                  color: "#FFFDF9",
                  border: `3px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 25,
                  fontWeight: 900,
                }}
              >
                &gt;85% UNLIT &ldquo;DARK FIBER&rdquo;
              </div>
            </div>

            {/* 10-Block Capacity Bar: 1.5 lit forest, 8.5 unlit dark */}
            <div style={{ display: "flex", gap: 10, height: 112 }}>
              {Array.from({ length: 10 }, (_, idx) => {
                const isLit = idx === 0;
                const isDark = idx >= 2;
                const isPartial = idx === 1;
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      borderRadius: 12,
                      backgroundColor: isLit
                        ? C.forest
                        : isPartial
                        ? C.brass
                        : darkT > 0.25
                        ? "#1F2937"
                        : C.paperWarm,
                      border: `2.5px solid ${isDark && darkT > 0.25 ? C.oxblood : C.ink}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 19,
                      fontWeight: 900,
                      color: isLit || isPartial || darkT > 0.25 ? "#FFFDF9" : C.muted,
                    }}
                  >
                    {isLit ? "LIT" : isPartial ? "5%" : "DARK"}
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800 }}>
              <span style={{ color: C.forest }}>● ~15% ACTUALLY USED IN 2001</span>
              <span style={{ color: C.oxblood }}>● ~85% SITTING IDLE UNDERGROUND</span>
            </div>
          </div>

          <WhyItMatteredBar
            tag="WHY THIS MATTERED SO MUCH"
            text="Vendor financing disguised circular credit as booming corporate profits — inflating blue-chip giants like Cisco above $500B on customers who could never repay."
            tone="danger"
            progress={whyIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 6: DcbAct6ThePin ("dcb-6-the-pin")
// March 2000: Three Pins (Y2K Cliff, Fed 6 Hikes -> 6.5%, Barron's 51 Out of Cash) + Takeaway
// ============================================================================
export const DcbAct6ThePin: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPin1 = trig(wordTimings, "pin one", fps, 8.5, 0.26);
  const fPin2 = trig(wordTimings, "pin two", fps, 22.0, 0.26);
  const fPin3 = trig(wordTimings, "pin three", fps, 36.5, 0.26);
  const fMean = trig(wordTimings, "what did those three pins", fps, 52.5, 0.28);

  const p1 =
    frame >= fPin1
      ? spring({ frame: frame - fPin1, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const p2 =
    frame >= fPin2
      ? spring({ frame: frame - fPin2, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const p3 =
    frame >= fPin3
      ? spring({ frame: frame - fPin3, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const meanIn =
    frame >= fMean
      ? spring({ frame: frame - fMean, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline =
    frame >= fMean
      ? "Cash Shut Off at the Exact Moment Tech Orders Vanished"
      : frame >= fPin3
      ? "Pin #3: March 10 Peak (5,048) & Barron's Cash-Burn Warning"
      : frame >= fPin2
      ? "Pin #2: The Federal Reserve Hiked Rates 6 Times to 6.5%"
      : "March 2000: Three Pins Punctured the Bubble at Once";

  const subline = "Not a random panic — three simultaneous shocks ended the five-year boom";

  const cards = [
    {
      tag: "PIN 01 · JAN 1, 2000",
      title: "Y2K Spending Cliff",
      stat: "ORDERS → $0",
      desc: "Corporations rushed to buy emergency IT upgrades in 1999 for the Year 2000 bug — then halted buying overnight.",
      p: p1,
      tone: C.brass,
    },
    {
      tag: "PIN 02 · 1999–2000",
      title: "Fed Rate Hikes",
      stat: "4.75% → 6.5%",
      desc: "Alan Greenspan hiked interest rates 6 consecutive times to cool inflation — draining cheap speculative money.",
      p: p2,
      tone: C.forest,
    },
    {
      tag: "PIN 03 · MAR 2000",
      title: "Reality Check",
      stat: "51 OUT OF CASH",
      desc: "Days after Nasdaq peaked at 5,048 (Mar 10), Barron's revealed 51 major dot-coms had under 12 months of cash left.",
      p: p3,
      tone: C.oxblood,
    },
  ];

  return (
    <MarginalStage
      wide
      chapter="06 · MARCH 2000: THE THREE PINS"
      yearPill="MARCH 2000"
      headline={headline}
      subline={subline}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1680,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
        }}
      >
        <div style={{ display: "flex", gap: 30, width: "100%", alignItems: "stretch" }}>
          {cards.map((card) => (
            <div
              key={card.tag}
              style={{
                flex: 1,
                minHeight: 430,
                backgroundColor: C.card,
                border: `3.5px solid ${card.p > 0.2 ? card.tone : C.border}`,
                borderRadius: 24,
                padding: "40px 36px",
                boxShadow: card.p > 0.2 ? "10px 10px 0 rgba(20,20,20,0.11)" : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: Math.max(0.22, card.p),
                transform: `translateY(${interpolate(card.p, [0, 1], [20, 0]).toFixed(1)}px)`,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 900, color: card.tone, letterSpacing: "0.06em" }}>
                  {card.tag}
                </div>
                <div style={{ fontFamily: FONT_DISPLAY, fontSize: 42, fontWeight: 900, color: C.ink, marginTop: 10, lineHeight: 1.12 }}>
                  {card.title}
                </div>
                <div style={{ marginTop: 18, fontSize: 23, color: C.muted, fontWeight: 600, lineHeight: 1.42 }}>
                  {card.desc}
                </div>
              </div>

              <div
                style={{
                  marginTop: 26,
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: card.tone,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 26,
                  fontWeight: 900,
                  textAlign: "center",
                }}
              >
                {card.stat}
              </div>
            </div>
          ))}
        </div>

        <WhyItMatteredBar
          tag="WHAT THOSE 3 PINS MEANT"
          text="The easy cash lifeline slammed shut at the exact moment real corporate tech orders vanished — exposing how many companies had no real business underneath."
          tone="danger"
          progress={meanIn}
          large
        />
      </div>
    </MarginalStage>
  );
};

// ============================================================================
// ACT 7: DcbAct7BurnCliff ("dcb-7-burn-cliff")
// Maya's Cash -> $0 + 180-day Lockup + Cisco -86% / Amazon -94% / WorldCom -> Nasdaq -78% + Why
// ============================================================================
export const DcbAct7BurnCliff: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLockup = trig(wordTimings, "lockups expired", fps, 9.5, 0.25);
  const fCisco = trig(wordTimings, "cisco lost", fps, 21.0, 0.25);
  const fAmazon = trig(wordTimings, "amazon plunged", fps, 25.0, 0.25);
  const fWorldcom = trig(wordTimings, "worldcom collapsed", fps, 32.5, 0.25);
  const fOct2002 = trig(wordTimings, "by october 2002", fps, 38.0, 0.28);
  const fFifteen = trig(wordTimings, "fifteen full years", fps, 46.5, 0.26);
  const fWhy = trig(wordTimings, "why did even future giants", fps, 50.5, 0.28);

  const isChartPhase = frame >= fOct2002;

  const lockIn =
    frame >= fLockup
      ? spring({ frame: frame - fLockup, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const ciscoIn =
    frame >= fCisco
      ? spring({ frame: frame - fCisco, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const amznIn =
    frame >= fAmazon
      ? spring({ frame: frame - fAmazon, fps, config: { damping: 14, stiffness: 150 } })
      : 0;
  const wcomIn =
    frame >= fWorldcom
      ? spring({ frame: frame - fWorldcom, fps, config: { damping: 14, stiffness: 150 } })
      : 0;

  const crashT =
    frame >= fOct2002
      ? interpolate(frame, [fOct2002, fOct2002 + 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const whyIn =
    frame >= fWhy
      ? spring({ frame: frame - fWhy, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline = !isChartPhase
    ? frame >= fWorldcom
      ? "The Carnage Hit Everyone: Cisco −86%, Amazon −94%, WorldCom Bust"
      : "Funding Froze — Right as 180-Day Insider Lockups Expired"
    : frame >= fWhy
    ? "In Panic, Markets Don't Separate Winners From Frauds"
    : "Oct 2002: Nasdaq Down −78% — 15 Years to Break Even";

  const subline = !isChartPhase
    ? "Startups ran out of cash while insiders flooded markets with billions in unlocked shares"
    : "$5 trillion in tech stock wealth erased across 30 gruelling months";

  return (
    <MarginalStage
      wide
      chapter="07 · THE 78% CRASH & LOCKUP AVALANCHE"
      yearPill="2000–2002"
      headline={headline}
      subline={subline}
    >
      {!isChartPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 56,
          }}
        >
          <ClickCrateStartup
            primaryPill="CASH BALANCE: $0"
            secondaryPill={lockIn > 0.2 ? "180-DAY LOCKUP FLOOD" : "BANKRUPT"}
            secondaryTone="danger"
            mood="broke"
            bankrupt
            roofBadge="FUNDING FROZEN"
            roofBadgeTone="danger"
            roofBadgeProgress={Math.max(0.55, lockIn)}
            scale={1.36}
          />

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
            {[
              { name: "CISCO SYSTEMS", drop: "−86%", detail: "World's most valuable company lost $450B+", p: ciscoIn },
              { name: "AMAZON.COM", drop: "−94%", detail: "Plunged from $107 down to $6 per share", p: amznIn },
              { name: "WORLDCOM (2002)", drop: "$11B FRAUD", detail: "Largest US bankruptcy until Lehman Brothers", p: wcomIn },
            ].map((row) => (
              <div
                key={row.name}
                style={{
                  backgroundColor: C.card,
                  border: `3.5px solid ${row.p > 0.2 ? C.oxblood : C.border}`,
                  borderRadius: 22,
                  padding: "32px 38px",
                  boxShadow: "9px 9px 0 rgba(185,28,28,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 24,
                  opacity: Math.max(0.24, row.p),
                  transform: `translateX(${interpolate(row.p, [0, 1], [24, 0]).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>
                    {row.name}
                  </div>
                  <div style={{ fontSize: 22, color: C.muted, fontWeight: 600, marginTop: 6 }}>
                    {row.detail}
                  </div>
                </div>
                <div
                  style={{
                    padding: "14px 24px",
                    borderRadius: 14,
                    backgroundColor: C.oxblood,
                    color: "#FFFDF9",
                    border: `2.5px solid ${C.ink}`,
                    fontFamily: FONT_MONO,
                    fontSize: 30,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.drop}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <NasdaqArcChart
            riseProgress={1}
            crashProgress={crashT}
            width={1140}
            showBreakEvenNote={frame >= fFifteen}
          />

          <WhyItMatteredBar
            tag="WHY EVEN FUTURE GIANTS FELL 94%"
            text="When panic replaces euphoria, markets stop separating durable winners like Amazon from frauds — they dump the entire tech sector at once."
            tone="danger"
            progress={whyIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};

// ============================================================================
// ACT 8: DcbAct8SilverLining ("dcb-8-silver-lining")
// 2000 vs 2008 Leverage Contrast -> Pennies-on-Dollar Dark Fiber Birthed Modern Tech + Implication
// ============================================================================
export const DcbAct8SilverLining: React.FC<DcbSceneProps> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fUnlev = trig(wordTimings, "unleveraged stock", fps, 10.5, 0.25);
  const fSecond = trig(wordTimings, "second, all those", fps, 22.0, 0.28);
  const fPennies = trig(wordTimings, "pennies on the dollar", fps, 30.5, 0.26);
  const fYoutube = trig(wordTimings, "youtube", fps, 35.5, 0.25);
  const fTitans = trig(wordTimings, "disciplined survivors", fps, 42.5, 0.26);
  const fLasting = trig(wordTimings, "lasting implication", fps, 49.5, 0.28);

  const isFiberGiftPhase = frame >= fSecond;

  const unlevIn =
    frame >= fUnlev
      ? spring({ frame: frame - fUnlev, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const secIn =
    frame >= fSecond
      ? spring({ frame: frame - fSecond, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const penIn =
    frame >= fPennies
      ? spring({ frame: frame - fPennies, fps, config: { damping: 14, stiffness: 140 } })
      : 0;
  const ytIn =
    frame >= fYoutube
      ? spring({ frame: frame - fYoutube, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const titIn =
    frame >= fTitans
      ? spring({ frame: frame - fTitans, fps, config: { damping: 14, stiffness: 145 } })
      : 0;
  const lastIn =
    frame >= fLasting
      ? spring({ frame: frame - fLasting, fps, config: { damping: 14, stiffness: 145 } })
      : 0;

  const headline = !isFiberGiftPhase
    ? "Surprise #1: Why a $5T Crash Didn't Break the Banks Like 2008"
    : frame >= fLasting
    ? "Bubbles Destroy Investors — Yet Subsidise Future Innovation"
    : "Surprise #2: Bankrupt Dark Fiber Birthed the Modern Internet";

  const subline = !isFiberGiftPhase
    ? "Stock losses hurt portfolios, not 30-to-1 leveraged bank plumbing — leading to a mild 8-month recession"
    : "Entrepreneurs bought 80 million miles of stranded fiber for pennies on the dollar";

  return (
    <MarginalStage
      wide
      chapter="08 · THE SURPRISING SILVER LINING"
      yearPill={!isFiberGiftPhase ? "2000 vs 2008" : "2003–2020s"}
      headline={headline}
      subline={subline}
    >
      {!isFiberGiftPhase ? (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            gap: 40,
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              flex: 1,
              minHeight: 490,
              backgroundColor: C.card,
              border: `4px solid ${C.forest}`,
              borderRadius: 24,
              padding: "48px 50px",
              boxShadow: "10px 10px 0 rgba(15,61,46,0.13)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.forest, letterSpacing: "0.06em" }}>
                2000 DOT-COM CRASH
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 900, marginTop: 12, color: C.ink }}>
                Unleveraged Equities
              </div>
              <div style={{ marginTop: 22, fontSize: 26, color: C.muted, fontWeight: 600, lineHeight: 1.45 }}>
                Losses sat inside stock portfolios &amp; VC funds — leaving everyday bank deposits, ATMs, and business payrolls intact.
              </div>
            </div>
            <div
              style={{
                marginTop: 30,
                padding: "20px 26px",
                borderRadius: 14,
                backgroundColor: C.forestSoft,
                border: `2.5px solid ${C.forest}`,
                fontFamily: FONT_MONO,
                fontSize: 23,
                fontWeight: 900,
                color: C.forest,
              }}
            >
              RESULT: MILD 8-MONTH RECESSION (2001)
            </div>
          </div>

          <div
            style={{
              flex: 1,
              minHeight: 490,
              backgroundColor: C.card,
              border: `4px solid ${C.oxblood}`,
              borderRadius: 24,
              padding: "48px 50px",
              boxShadow: "10px 10px 0 rgba(185,28,28,0.13)",
              opacity: Math.max(0.32, unlevIn),
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 900, color: C.oxblood, letterSpacing: "0.06em" }}>
                2008 HOUSING CRASH
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 900, marginTop: 12, color: C.ink }}>
                30-to-1 Bank Debt
              </div>
              <div style={{ marginTop: 22, fontSize: 26, color: C.muted, fontWeight: 600, lineHeight: 1.45 }}>
                Losses tore straight through leveraged bank balance sheets &amp; CDS webs — freezing global credit &amp; payrolls.
              </div>
            </div>
            <div
              style={{
                marginTop: 30,
                padding: "20px 26px",
                borderRadius: 14,
                backgroundColor: C.oxbloodSoft,
                border: `2.5px solid ${C.oxblood}`,
                fontFamily: FONT_MONO,
                fontSize: 23,
                fontWeight: 900,
                color: C.oxblood,
              }}
            >
              RESULT: DEEP GLOBAL FINANCIAL CRISIS
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            maxWidth: 1680,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: secIn,
          }}
        >
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32 }}>
            <div
              style={{
                width: 470,
                minHeight: 330,
                backgroundColor: C.card,
                border: `3.5px solid ${C.brass}`,
                borderRadius: 24,
                padding: "40px 36px",
                boxShadow: "10px 10px 0 rgba(217,119,6,0.14)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 900, color: C.brass, letterSpacing: "0.06em" }}>
                LEFT BEHIND IN 2002
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.1 }}>
                80M Miles of Dark Fiber
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: "13px 22px",
                  borderRadius: 12,
                  backgroundColor: C.forest,
                  color: "#FFFDF9",
                  border: `2.5px solid ${C.ink}`,
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  fontWeight: 900,
                  opacity: Math.max(0.35, penIn),
                }}
              >
                BOUGHT FOR PENNIES ON THE $
              </div>
            </div>

            <FlowArrow
              label="ULTRA-CHEAP BANDWIDTH"
              tone="forest"
              progress={Math.max(0.4, penIn)}
              width={290}
              large
            />

            {/* Modern Era Unlocked */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, opacity: Math.max(0.28, ytIn) }}>
                {["YOUTUBE", "NETFLIX STREAMING", "CLOUD COMPUTING", "SMARTPHONE ERA"].map((app) => (
                  <div
                    key={app}
                    style={{
                      padding: "28px 22px",
                      borderRadius: 18,
                      backgroundColor: C.forestSoft,
                      border: `3px solid ${C.forest}`,
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                      color: C.forest,
                      textAlign: "center",
                    }}
                  >
                    {app}
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: C.card,
                  border: `3px solid ${C.ink}`,
                  boxShadow: "7px 7px 0 rgba(20,20,20,0.10)",
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 900,
                  color: C.ink,
                  textAlign: "center",
                  opacity: titIn > 0.02 ? titIn : 0.3,
                }}
              >
                DISCIPLINED SURVIVORS: AMAZON · GOOGLE · APPLE → MULTI-TRILLION TITANS
              </div>
            </div>
          </div>

          <WhyItMatteredBar
            tag="THE LASTING IMPLICATION"
            text="Speculative tech bubbles wipe out reckless investors in the short run — yet the overbuilt infrastructure they leave behind subsidises the next 20 years of innovation."
            tone="forest"
            progress={lastIn}
            large
          />
        </div>
      )}
    </MarginalStage>
  );
};
