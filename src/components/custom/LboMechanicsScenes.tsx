import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { WordTiming } from "../../schema";
import {
  C,
  FONT_DISPLAY,
  FONT_MONO,
  SourceCitationBar,
  WideMarginalStage,
  appear,
  trig,
} from "./MarginalWidePrimitives";

/**
 * Hero Custom Scene 1 ("lbo-1-shell-merger"):
 * The Reverse Subsidiary Merger Blueprint — How Debt Legally Lands on TargetCo
 * in 1 Millisecond while the Private Equity Fund stays 100% Non-Recourse.
 */
export const Lbo1ShellMerger: React.FC<{
  durationFrames?: number;
  wordTimings?: WordTiming[];
}> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fShell = trig(wordTimings, "shell", fps, 0.8, 0.25);
  const fLoans = trig(wordTimings, "syndicate", fps, 6.5, 0.25);
  const fCashOut = trig(wordTimings, "shareholders", fps, 12.5, 0.25);
  const fMerge = trig(wordTimings, "merges", fps, 17.5, 0.25);
  const fFirewall = trig(wordTimings, "firewall", fps, 24.5, 0.25);

  const pShell = appear(frame, fShell, 12);
  const pLoans = appear(frame, fLoans, 12);
  const pCashOut = appear(frame, fCashOut, 12);
  const pMerge = appear(frame, fMerge, 14);
  const pFirewall = appear(frame, fFirewall, 12);

  // MergerSub dissolves into TargetCo when pMerge advances
  const mergerBoxY = 195 + pMerge * 165;
  const mergerOpacity = Math.max(0, 1 - pMerge * 1.15);

  return (
    <WideMarginalStage
      chapter="01 · THE SHELL MERGER"
      headline="Reverse Subsidiary Merger: Moving $5.3B Debt in 1 Millisecond"
      yearPill="DELAWARE MERGER LAW"
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1720,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <svg width="1680" height="535" viewBox="0 0 1680 535" style={{ overflow: "visible" }}>
          {/* DOWN ARROW FROM PE FUND (drawn behind firewall pill) */}
          <line
            x1="790"
            y1="130"
            x2="790"
            y2={pMerge > 0.5 ? 348 : 192}
            stroke={C.forest}
            strokeWidth="5"
            opacity={pShell}
          />

          {/* TOP BOX: PE SPONSOR FUND ($1.3B EQUITY) */}
          <g opacity={appear(frame, 0, 10)}>
            <rect
              x="490"
              y="18"
              width="600"
              height="112"
              rx="18"
              fill={C.forest}
              stroke={C.ink}
              strokeWidth="4"
            />
            <text x="790" y="56" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill="#FACC15">
              PRIVATE EQUITY FUND (KKR · BAIN · VORNADO)
            </text>
            <text x="790" y="102" textAnchor="middle" fontFamily={FONT_MONO} fontSize="34" fontWeight="900" fill="#FFFDF9">
              $1.3B EQUITY WIRE (20%)
            </text>
          </g>

          {/* LEGAL FIREWALL LINE (Non-Recourse Shield — rendered above vertical stem) */}
          {pFirewall > 0.01 && (
            <g opacity={pFirewall}>
              <line
                x1="280"
                y1="158"
                x2="1310"
                y2="158"
                stroke={C.oxblood}
                strokeWidth="5"
                strokeDasharray="16 10"
              />
              <rect x="590" y="138" width="400" height="40" rx="10" fill="#141414" />
              <text x="790" y="164" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="900" fill="#FACC15">
                LIMITED-LIABILITY LEGAL FIREWALL
              </text>
            </g>
          )}

          {/* LEFT BOX: WALL STREET SYNDICATE ($5.3B LOANS) */}
          {pLoans > 0.01 && (
            <g opacity={pLoans}>
              <rect
                x="40"
                y="200"
                width="390"
                height="156"
                rx="18"
                fill="#FFFDF9"
                stroke={C.ink}
                strokeWidth="4"
              />
              <text x="235" y="242" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.oxblood}>
                BANK &amp; BOND SYNDICATE
              </text>
              <text x="235" y="298" textAnchor="middle" fontFamily={FONT_MONO} fontSize="46" fontWeight="900" fill={C.oxblood}>
                +$5.3B DEBT
              </text>
              <text x="235" y="334" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.muted}>
                80% OF PURCHASE PRICE
              </text>
              <path
                d={pMerge > 0.4 ? "M 430 278 L 480 415" : "M 430 278 L 490 260"}
                fill="none"
                stroke={C.oxblood}
                strokeWidth="5.5"
              />
            </g>
          )}

          {/* MIDDLE TEMPORARY SHELL: MERGER SUB INC. */}
          {pShell > 0.01 && mergerOpacity > 0.02 && (
            <g opacity={pShell * mergerOpacity} transform={`translate(0, ${mergerBoxY - 195})`}>
              <rect
                x="490"
                y="195"
                width="600"
                height="126"
                rx="18"
                fill="#FFFBEB"
                stroke={C.brass}
                strokeWidth="4"
                strokeDasharray="12 8"
              />
              <text x="790" y="236" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.brass}>
                EMPTY PAPER SHELL · &quot;MERGER SUB INC.&quot;
              </text>
              <text x="790" y="286" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={C.ink}>
                Signs $5.3B Debt Contracts
              </text>
            </g>
          )}

          {/* RIGHT BOX: OLD PUBLIC SHAREHOLDERS CASHED OUT ($6.6B) */}
          {pCashOut > 0.01 && (
            <g opacity={pCashOut}>
              <line x1="1090" y1="260" x2="1225" y2="260" stroke={C.forest} strokeWidth="5.5" />
              <rect
                x="1225"
                y="196"
                width="415"
                height="156"
                rx="18"
                fill="#FFFDF9"
                stroke={C.forest}
                strokeWidth="4"
              />
              <text x="1432" y="238" textAnchor="middle" fontFamily={FONT_MONO} fontSize="17" fontWeight="900" fill={C.forest}>
                OLD PUBLIC SHAREHOLDERS
              </text>
              <text x="1432" y="294" textAnchor="middle" fontFamily={FONT_MONO} fontSize="46" fontWeight="900" fill={C.ink}>
                $6.6B CASH OUT
              </text>
              <text x="1432" y="330" textAnchor="middle" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={C.muted}>
                WALK AWAY COMPLETELY PAID
              </text>
            </g>
          )}

          {/* BOTTOM SURVIVING ENTITY: TARGET COMPANY (TOYS "R" US) */}
          <g opacity={appear(frame, 4, 12)}>
            <rect
              x="480"
              y="354"
              width="620"
              height="164"
              rx="20"
              fill={pMerge > 0.35 ? C.oxblood : "#FFFDF9"}
              stroke={C.ink}
              strokeWidth="4.5"
            />
            <text
              x="790"
              y="396"
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="18"
              fontWeight="900"
              fill={pMerge > 0.35 ? "#FACC15" : C.muted}
            >
              {pMerge > 0.35
                ? "SURVIVING OPERATING CO. · SHELL VANISHES"
                : "OPERATING TARGET · TOYS \"R\" US INC."}
            </text>
            <text
              x="790"
              y="450"
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="37"
              fontWeight="900"
              fill={pMerge > 0.35 ? "#FFFDF9" : C.ink}
            >
              {pMerge > 0.35 ? "$5.3B LBO DEBT ASSUMED" : "1,600 STORES & CASH FLOW"}
            </text>
            <text
              x="790"
              y="492"
              textAnchor="middle"
              fontFamily={FONT_MONO}
              fontSize="17"
              fontWeight="900"
              fill={pMerge > 0.35 ? "#FCA5A5" : C.forest}
            >
              {pMerge > 0.35
                ? "$400M+/YR INTEREST PAID BY STORE REGISTERS"
                : "PLEDGED AS COLLATERAL AT CLOSING"}
            </text>
          </g>
        </svg>

        <SourceCitationBar
          source="Delaware DGCL § 251 Reverse Subsidiary Merger; Toys 'R' Us Inc. FY2005 SEC Form 10-K"
          takeaway="PE fund owns 100% of shares above the firewall — TargetCo legally inherits 100% of the buyout debt"
          takeawayTone="danger"
        />
      </div>
    </WideMarginalStage>
  );
};

/**
 * Hero Custom Scene 2 ("lbo-2-tranche-stack"):
 * The 4-Tier LBO Capital Waterfall — Why Banks, CLO Funds & Mezzanine Lenders
 * Fight to Finance an 80%-Debt Takeover.
 */
export const Lbo2TrancheStack: React.FC<{
  durationFrames?: number;
  wordTimings?: WordTiming[];
}> = ({ wordTimings }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const t1 = appear(frame, trig(wordTimings, "revolver", fps, 0.8, 0.25), 12);
  const t2 = appear(frame, trig(wordTimings, "institutional", fps, 7.5, 0.25), 12);
  const t3 = appear(frame, trig(wordTimings, "junk", fps, 14.5, 0.25), 12);
  const t4 = appear(frame, trig(wordTimings, "cushion", fps, 21.0, 0.25), 12);

  const tiers = [
    {
      p: t1,
      y: 34,
      h: 108,
      share: "35% · FIRST LIEN",
      title: "Revolver & Senior Term Loan A",
      lender: "COMMERCIAL BANKS",
      rate: "SOFR + 2.75% · FIRST CLAIM ON STORES & INVENTORY",
      fill: C.forest,
      text: "#FFFDF9",
      accent: "#4ADE80",
    },
    {
      p: t2,
      y: 156,
      h: 108,
      share: "25% · FLOATING",
      title: "Term Loan B (Syndicated into CLOs)",
      lender: "CLO & CREDIT FUNDS",
      rate: "SOFR + 4.50% · COVENANT-LITE · PACKAGED & SOLD",
      fill: "#1E3A2F",
      text: "#FFFDF9",
      accent: "#FACC15",
    },
    {
      p: t3,
      y: 278,
      h: 108,
      share: "20% · UNSECURED",
      title: "High-Yield Junk Bonds & Mezzanine",
      lender: "HEDGE FUNDS & PENSIONS",
      rate: "9%–12% COUPON · PAID ONLY AFTER SENIOR LENDERS",
      fill: C.brass,
      text: C.ink,
      accent: C.ink,
    },
    {
      p: t4,
      y: 400,
      h: 108,
      share: "20% · FIRST LOSS",
      title: "Sponsor Equity Slice",
      lender: "PRIVATE EQUITY FUND",
      rate: "WIPED OUT FIRST IN DEFAULT · CAPTURES 100% UPSIDE",
      fill: C.oxblood,
      text: "#FFFDF9",
      accent: "#FACC15",
    },
  ];

  return (
    <WideMarginalStage
      chapter="02 · THE DEBT WATERFALL"
      headline="Inside the LBO Debt Stack: Slicing One Buyout Into 4 Risk Tiers"
      yearPill="SENIORITY WATERFALL"
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1720,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <svg width="1680" height="530" viewBox="0 0 1680 530" style={{ overflow: "visible" }}>
          {/* LEFT PRIORITY AXIS */}
          <line x1="88" y1="45" x2="88" y2="495" stroke={C.ink} strokeWidth="4.5" />
          <polygon points="88,28 74,54 102,54" fill={C.forest} />
          <text x="88" y="16" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill={C.forest}>
            PAID FIRST
          </text>
          <text x="88" y="522" textAnchor="middle" fontFamily={FONT_MONO} fontSize="15" fontWeight="900" fill={C.oxblood}>
            WIPED FIRST
          </text>

          {tiers.map((t) => {
            if (t.p <= 0.01) return null;
            return (
              <g key={t.title} opacity={t.p}>
                <rect
                  x="150"
                  y={t.y}
                  width={1470 * t.p}
                  height={t.h}
                  rx="18"
                  fill={t.fill}
                  stroke={C.ink}
                  strokeWidth="3.5"
                />
                <text x="190" y={t.y + 42} fontFamily={FONT_MONO} fontSize="18" fontWeight="900" fill={t.accent}>
                  {t.share}
                </text>
                <text x="190" y={t.y + 84} fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="900" fill={t.text}>
                  {t.title}
                </text>
                <text x="1580" y={t.y + 44} textAnchor="end" fontFamily={FONT_MONO} fontSize="22" fontWeight="900" fill={t.text}>
                  {t.lender}
                </text>
                <text x="1580" y={t.y + 82} textAnchor="end" fontFamily={FONT_MONO} fontSize="16" fontWeight="800" fill={t.accent}>
                  {t.rate}
                </text>
              </g>
            );
          })}
        </svg>

        <SourceCitationBar
          source="S&P Global LCD Leveraged Loan Primer; Federal Reserve Financial Stability Report (CLO Holdings)"
          takeaway="Originating banks don't keep the risk — Term Loan B is sliced into CLOs before the ink dries"
          takeawayTone="forest"
        />
      </div>
    </WideMarginalStage>
  );
};
