import React from "react";
import {
  DcBankTwistScene,
  DcDealerScene,
  DcEspressoScene,
  DcHookScene,
  DcLatteScene,
  DcLeftRightScene,
  DcTAccountScene,
} from "./DebitsCreditsScenes";
import {
  Uk55kWalkthroughScene,
  Uk60TrapGraphScene,
  Uk60TrapMathScene,
  UkBucketsScene,
  UkChecklistScene,
  UkFiscalDragScene,
  UkHookScene,
  UkIsaTipScene,
  UkNiScene,
  UkOutroScene,
  UkPayslipScene,
  UkPensionTipScene,
  UkScotlandScene,
} from "./UkTaxScenes";

import {
  Uk60BonusBlocksScene,
  Uk60HookScene,
  Uk60SliceBarScene,
  Uk60TrapTrueScene,
} from "./UkTax60Scenes";
import {
  SuConsScene,
  SuHookScene,
  SuProsScene,
  SuVerdictScene,
} from "./SchoolUniformScenes";
import {
  AwBackupScene,
  AwHookScene,
  AwLayersScene,
} from "./AirplaneWindowScenes";
import { ClipMontageScene } from "./ClipMontageScene";
import {
  MbHookScene,
  MbLoopScene,
  MbOutroScene,
  MbValuationScene,
} from "./MarginalAirlinesScenes";
import { AssetIconGalleryScene } from "./AssetGalleryScene";
import { CharacterGalleryScene } from "./CharacterGalleryScene";
import {
  AuctionBiddingSimulator,
  RateLeverSimulator,
} from "../motion/RateAndAuctionSims";
import {
  CameraPanStage,
  MoneyFlowSimulator,
  SupplyVsDemandSimulator,
} from "../motion/CityAndFlowSims";
import {
  AtlasExtractionScene,
  AtlasLboStoryScene,
  AtlasTaxShieldScene,
} from "./PrivateEquityStoryScenes";
import {
  CirFixedRatioStoryScene,
  CirGateStoryScene,
  CirLockersStoryScene,
  CirLoopholeStoryScene,
  CirTwoChecksStoryScene,
} from "./CirStoryScenes";
import {
  EmuAct1Invasion,
  EmuAct2Plan,
  EmuAct3Ambush,
  EmuAct4Truck,
  EmuAct5Parliament,
  EmuAct6Aftermath,
} from "./history/EmuWarScenes";
import {
  GfcAct1Paradox,
  GfcAct2CheapMoney,
  GfcAct3Subprime,
  GfcAct4CdoAlchemy,
  GfcAct5CdsLeverage,
  GfcAct6MapleCrack,
  GfcAct7SeptemberFreeze,
  GfcAct8RescueCost,
} from "./FinancialCrisis2008Scenes";
import {
  DcbAct1Paradox,
  DcbAct2NetscapeSpark,
  DcbAct3GetBigFast,
  DcbAct4WallStreetHype,
  DcbAct5TelecomIllusion,
  DcbAct6ThePin,
  DcbAct7BurnCliff,
  DcbAct8SilverLining,
} from "./DotComBubbleScenes";
import { BwAct1Paradox, BwAct2OneWayBet } from "./BlackWednesdayAct12";
import { BwAct3BlackWednesday } from "./BlackWednesdayAct3";
import {
  OptAct1Hook,
  OptAct2BuildingBlocks,
  OptAct3Calls,
  OptAct4Puts,
} from "./OptionsCallsPutsAct14";
import {
  OptAct5CallsVsPuts,
  OptAct6Leverage,
  OptAct7TimeDecay,
  OptAct8Sellers,
} from "./OptionsCallsPutsAct58";
import {
  GymAct1Paradox,
  GymAct2FixedCosts,
  GymAct3OperatingLeverage,
  GymAct4Psychology,
} from "./GymEconomicsAct14";
import {
  GymAct5Barbell,
  GymAct6LuxuryFlip,
  GymAct7HiddenProfits,
  GymAct8FranchiseSecret,
} from "./GymEconomicsAct58";
import {
  GymAct9CancellationMaze,
  GymAct10PeakJanuary,
  GymAct11GenZTwist,
} from "./GymEconomicsAct911";
import {
  CofAct1Paradox,
  CofAct2CupMath,
  CofAct3StartupTrap,
  CofAct4MorningCliff,
} from "./CoffeeShopsAct14";
import {
  CofAct5LaptopCampers,
  CofAct6ColdModifiers,
  CofAct7PastryTrap,
  CofAct8BeanShock,
} from "./CoffeeShopsAct58";
import {
  CofAct9StarbucksBank,
  CofAct10DriveThruBoxes,
  CofAct11IndieSurvival,
} from "./CoffeeShopsAct911";
import {
  FrAct1Paradox,
  FrAct2DebtClimb,
  FrAct3SpendingMachine,
  FrAct4PensionTimebomb,
} from "./FrenchFiscalAct14";
import {
  FrAct5BondVigilantes,
  FrAct6InterestSnowball,
  FrAct7PoliticalParalysis,
  FrAct8RatingsGuillotine,
} from "./FrenchFiscalAct58";
import {
  FrAct9EuroStraightjacket,
  FrAct10TooBigToBail,
  FrAct11FourExits,
} from "./FrenchFiscalAct911";
import {
  FrShort1Hook,
  FrShort2Traps,
  FrShort3EuroTrap,
  FrShort4Payoff,
} from "./FrenchFiscalShortScenes";
import {
  ShortCof1Hook,
  ShortCof2Waterfall,
  ShortCof3Twist,
  ShortCof4Closer,
} from "./CoffeeShopShortScenes";
import {
  FrShortV2Hook,
  FrShortV2Traps,
  FrShortV2EuroTrap,
  FrShortV2Payoff,
} from "./FrenchFiscalShortV2Scenes";
import {
  EuroAct1Paradox,
  EuroAct2DesignFlaw,
  EuroAct3GreeceSpark,
  EuroAct4DoomLoop,
  EuroAct5AusterityTrap,
  EuroAct6WhateverItTakes,
} from "./EuroCrisisScenes";
import {
  Conc0Hook,
  Conc1Streaming,
  Conc2Fees,
  Conc3Sellout,
  Conc4Dynamic,
  Conc5Monopoly,
  Conc6Payoff,
} from "./ConcertTicketsScenes";
import {
  ShortConc1Myth,
  ShortConc2Split,
  ShortConc3Rod,
} from "./ConcertTicketsShortScenes";
import {
  House0Hook,
  House1TwoIncomes,
  House2CheapRates,
  House3ShockAbsorbers,
  House4PlanningGauntlet,
  House5VoterMaths,
  House6Payoff,
} from "./ParentsHouseScenes";
import {
  ShortHouse1Myth,
  ShortHouse2Math,
  ShortHouse3Tower,
} from "./ParentsHouseShortScenes";
import {
  Mb22Act0Hook,
  Mb22Act1Backdrop,
  Mb22Act2TaxCuts,
  Mb22Act3Blindfold,
  Mb22Act4Bonds,
  Mb22Act5Pensions,
} from "./UkMiniBudgetAct05";
import {
  Mb22Act6Boe,
  Mb22Act7Mortgages,
  Mb22Act8UTurn,
  Mb22Act9MoronPremium,
  Mb22Act10Payoff,
} from "./UkMiniBudgetAct610";
import {
  ShortMb22Act1Hook,
  ShortMb22Act2Leverage,
  ShortMb22Act3Loop,
  ShortMb22Act4Rescue,
} from "./UkMiniBudgetShortScenes";
import {
  S911Act0Hook,
  S911Act1Skies,
  S911Act2WallStreet,
  S911Act3Insurance,
  S911Act4State,
} from "./ImpactOf911Act04";
import {
  S911Act5Surplus,
  S911Act6Wars,
  S911Act7China,
  S911Act8Ratchet,
  S911Act9Payoff,
} from "./ImpactOf911Act59";
import {
  Air0Hook,
  Air1SeatMath,
  Air2PerishableTrap,
  Air3Accident1981,
  Air4AmexPipeline,
} from "./AirlinesLoseMoneyAct04";
import {
  Air5CovidSecret,
  Air6CollateralMath,
  Air7CentralBank,
  Air8PayoffBridge,
} from "./AirlinesLoseMoneyAct58";
import {
  ShortAir1Hook,
  ShortAir2Seat,
  ShortAir3Twist,
  ShortAir4Loop,
} from "./AirlinesLoseMoneyShortScenes";
import {
  Ccr0Hook,
  Ccr1SwipeSplit,
  Ccr2GroceryTrap,
  Ccr3ReverseCompetition,
  Ccr4RobinHood,
} from "./CreditCardRewardsAct04";
import {
  Ccr5EuropeExperiment,
  Ccr6VisaDuopoly,
  Ccr7CostcoRevolt,
  Ccr7DurbinTrap,
  Ccr8PayoffBridge,
} from "./CreditCardRewardsAct59";
import {
  ShortCcr1Hook,
  ShortCcr2Split,
  ShortCcr3Twist,
  ShortCcr4Loop,
} from "./CreditCardRewardsShortScenes";
import {
import {
import {
  Grp0Paradigm,
  Grp1Materiality,
  Grp2Scoping,
  Grp3ComponentAuditors,
  Grp4FrControlGoodwill,
import {
  Grp5FrIntragroupFx,
  Grp6GoodwillImpairment,
  Grp7GroupReport,
  Grp8ExamChecklist,
import {
  Neg0Hook,
  Neg1ScissorsCurves,
  Neg284MonthIllusion,
  Neg3RolloverSnowball,
  Neg4Housing2009,
} from "./NegativeEquityAct04";
import {
  Neg5HousingLock,
  Neg6JingleMailTwist,
  Neg7MacroScars,
  Neg8PayoffBridge,
} from "./NegativeEquityAct58";
import {
  ShortNeg1Hook,
  ShortNeg2Curves,
  ShortNeg3Twist,
  ShortNeg4Loop,
} from "./NegativeEquityShortScenes";
import {
  Nw0Hook,
  Nw1WhyLaunched,
  Nw2HairTrigger,
  Nw3MonthlySqueeze,
  Nw4FlatsBanTwist,
} from "./Nationwide99Act04";
import {
  Nw5RemortgagePrison,
  Nw6NorthernRock,
  Nw7DemandInflation,
  Nw8PayoffBridge,
} from "./Nationwide99Act58";
import {
  ShortNw1Hook,
  ShortNw2Math,
  ShortNw3Twist,
  ShortNw4Loop,
} from "./Nationwide99ShortScenes";
import { WordTiming } from "../../schema";

export const CUSTOM_SCENES: Record<
  string,
  React.FC<{
    data?: Record<string, unknown>;
    durationFrames?: number;
    wordTimings?: WordTiming[];
  }>
> = {
  // Debits & Credits (Ledger Lab)
  "dc-hook": DcHookScene,
  "dc-left-right": DcLeftRightScene,
  "dc-t-account": DcTAccountScene,
  "dc-espresso": DcEspressoScene,
  "dc-latte": DcLatteScene,
  "dc-dealer": DcDealerScene,
  "dc-bank-twist": DcBankTwistScene,

  // UK Income Tax 5-min (Poundwise)
  "uk-hook": UkHookScene,
  "uk-buckets": UkBucketsScene,
  "uk-55k": Uk55kWalkthroughScene,
  "uk-ni": UkNiScene,
  "uk-payslip": UkPayslipScene,
  "uk-fiscal-drag": UkFiscalDragScene,
  "uk-scotland": UkScotlandScene,
  "uk-60-graph": Uk60TrapGraphScene,
  "uk-60-math": Uk60TrapMathScene,
  "uk-tip-pension": UkPensionTipScene,
  "uk-tip-isa": UkIsaTipScene,
  "uk-tip-checklist": UkChecklistScene,
  "uk-outro": UkOutroScene,

  // UK Income Tax 60s Breeze Blue edition (true-to-scale & word-synced)
  "uk60-hook": Uk60HookScene,
  "uk60-slice-bar": Uk60SliceBarScene,
  "uk60-trap-true": Uk60TrapTrueScene,
  "uk60-bonus-blocks": Uk60BonusBlocksScene,

  // Pros & Cons of School Uniforms
  "su-hook": SuHookScene,
  "su-pros": SuProsScene,
  "su-cons": SuConsScene,
  "su-verdict": SuVerdictScene,

  // Airplane Window Breather Hole (20s test run)
  "aw-hook": AwHookScene,
  "aw-layers": AwLayersScene,
  "aw-backup": AwBackupScene,

  // Multi-clip Cinema Montage Engine
  "clip-montage": ClipMontageScene,

  // MARGINAL Pilot #1: Why Airlines Are Actually Banks That Fly Planes
  "mb-hook": MbHookScene,
  "mb-loop": MbLoopScene,
  "mb-valuation": MbValuationScene,
  "mb-outro": MbOutroScene,

  // MARGINAL Asset Bank Visual Catalogs
  "asset-icon-gallery": AssetIconGalleryScene,
  "asset-character-gallery": CharacterGalleryScene,

  // MARGINAL Live-Action Animated Economic Simulators
  "sim-rate-lever": RateLeverSimulator,
  "sim-auction-bid": AuctionBiddingSimulator,
  "sim-supply-veto": SupplyVsDemandSimulator,
  "sim-money-flow": MoneyFlowSimulator,
  "sim-camera-stage": CameraPanStage,

  // MARGINAL Ep. 02 — Atlas Bakery Minimalist Story Scenes (Word-Synced)
  "pe-atlas-lbo": AtlasLboStoryScene,
  "pe-atlas-tax": AtlasTaxShieldScene,
  "pe-atlas-extraction": AtlasExtractionScene,

  // MARGINAL Ep. 03 — Corporate Interest Restriction (CIR) Student Story Scenes
  "cir-loophole-story": CirLoopholeStoryScene,
  "cir-gate-story": CirGateStoryScene,
  "cir-fixed-ratio-story": CirFixedRatioStoryScene,
  "cir-two-checks-story": CirTwoChecksStoryScene,
  "cir-lockers-story": CirLockersStoryScene,

  // MARGINAL Ep. 04 — The 2008 Global Financial Crisis (Word-Synced)
  "gfc-1-paradox": GfcAct1Paradox,
  "gfc-2-cheap-money": GfcAct2CheapMoney,
  "gfc-3-subprime": GfcAct3Subprime,
  "gfc-4-cdo-alchemy": GfcAct4CdoAlchemy,
  "gfc-5-cds-leverage": GfcAct5CdsLeverage,
  "gfc-6-maple-crack": GfcAct6MapleCrack,
  "gfc-7-september-freeze": GfcAct7SeptemberFreeze,
  "gfc-8-rescue-cost": GfcAct8RescueCost,

  // MARGINAL Ep. 05 — The Dot-Com Bubble (1995–2002) (Word-Synced)
  "dcb-1-paradox": DcbAct1Paradox,
  "dcb-2-netscape-spark": DcbAct2NetscapeSpark,
  "dcb-3-get-big-fast": DcbAct3GetBigFast,
  "dcb-4-wall-street-hype": DcbAct4WallStreetHype,
  "dcb-5-telecom-illusion": DcbAct5TelecomIllusion,
  "dcb-6-the-pin": DcbAct6ThePin,
  "dcb-7-burn-cliff": DcbAct7BurnCliff,
  "dcb-8-silver-lining": DcbAct8SilverLining,

  // MARGINAL Ep. 06 — Black Wednesday 1992 (Word-Synced)
  "bw-1-paradox": BwAct1Paradox,
  "bw-2-one-way-bet": BwAct2OneWayBet,
  "bw-3-black-wednesday": BwAct3BlackWednesday,

  // MARGINAL Ep. 07 — Options Explained Simply: Calls vs Puts (Word-Synced)
  "opt-1-hook": OptAct1Hook,
  "opt-2-building-blocks": OptAct2BuildingBlocks,
  "opt-3-calls": OptAct3Calls,
  "opt-4-puts": OptAct4Puts,
  "opt-5-calls-vs-puts": OptAct5CallsVsPuts,
  "opt-6-leverage": OptAct6Leverage,
  "opt-7-time-decay": OptAct7TimeDecay,
  "opt-8-sellers": OptAct8Sellers,

  // MARGINAL Ep. 08 — The Economics of Gyms (Word-Synced, 12 Acts)
  "gym-1-paradox": GymAct1Paradox,
  "gym-2-fixed-costs": GymAct2FixedCosts,
  "gym-3-operating-leverage": GymAct3OperatingLeverage,
  "gym-4-psychology": GymAct4Psychology,
  "gym-5-barbell": GymAct5Barbell,
  "gym-6-luxury-flip": GymAct6LuxuryFlip,
  "gym-7-hidden-profits": GymAct7HiddenProfits,
  "gym-8-franchise-secret": GymAct8FranchiseSecret,
  "gym-9-cancellation-maze": GymAct9CancellationMaze,
  "gym-10-peak-january": GymAct10PeakJanuary,
  "gym-11-genz-twist": GymAct11GenZTwist,

  // MARGINAL Ep. 09 — The Economics of Coffee Shops (Word-Synced, 12 Acts)
  "cof-1-paradox": CofAct1Paradox,
  "cof-2-cup-math": CofAct2CupMath,
  "cof-3-startup-trap": CofAct3StartupTrap,
  "cof-4-morning-cliff": CofAct4MorningCliff,
  "cof-5-laptop-campers": CofAct5LaptopCampers,
  "cof-6-cold-modifiers": CofAct6ColdModifiers,
  "cof-7-pastry-trap": CofAct7PastryTrap,
  "cof-8-bean-shock": CofAct8BeanShock,
  "cof-9-starbucks-bank": CofAct9StarbucksBank,
  "cof-10-drive-thru-boxes": CofAct10DriveThruBoxes,
  "cof-11-indie-survival": CofAct11IndieSurvival,

  // MARGINAL Ep. 10 — The French Fiscal Crisis (Word-Synced, 12 Acts)
  "fr-1-paradox": FrAct1Paradox,
  "fr-2-debt-climb": FrAct2DebtClimb,
  "fr-3-spending-machine": FrAct3SpendingMachine,
  "fr-4-pension-timebomb": FrAct4PensionTimebomb,
  "fr-5-bond-vigilantes": FrAct5BondVigilantes,
  "fr-6-interest-snowball": FrAct6InterestSnowball,
  "fr-7-political-paralysis": FrAct7PoliticalParalysis,
  "fr-8-ratings-guillotine": FrAct8RatingsGuillotine,
  "fr-9-euro-straightjacket": FrAct9EuroStraightjacket,
  "fr-10-too-big-to-bail": FrAct10TooBigToBail,
  "fr-11-four-exits": FrAct11FourExits,

  // MARGINAL Ep. 10 Short (9:16 TikTok / YouTube Shorts) — French Fiscal Crisis
  "fr-short-1-hook": FrShort1Hook,
  "fr-short-2-traps": FrShort2Traps,
  "fr-short-3-euro-trap": FrShort3EuroTrap,
  "fr-short-4-payoff": FrShort4Payoff,

  // MARGINAL Vertical Shorts / TikTok (9:16 · 1080x1920) — Coffee Shops
  "short-cof-1-hook": ShortCof1Hook,
  "short-cof-2-waterfall": ShortCof2Waterfall,
  "short-cof-3-twist": ShortCof3Twist,
  "short-cof-4-closer": ShortCof4Closer,

  // MARGINAL Ep. 10 Short V2 (Visual-First 9:16 TikTok / Shorts — Pure Graphs & Metaphors)
  "fr-short-v2-hook": FrShortV2Hook,
  "fr-short-v2-traps": FrShortV2Traps,
  "fr-short-v2-euro-trap": FrShortV2EuroTrap,
  "fr-short-v2-payoff": FrShortV2Payoff,

  // MARGINAL Ep. 11 (5-Min Visual-First Tester) — The Economics of the Euro Crisis
  "euro-1-paradox": EuroAct1Paradox,
  "euro-2-design-flaw": EuroAct2DesignFlaw,
  "euro-3-greece-spark": EuroAct3GreeceSpark,
  "euro-4-doom-loop": EuroAct4DoomLoop,
  "euro-5-austerity-trap": EuroAct5AusterityTrap,
  "euro-6-whatever-it-takes": EuroAct6WhateverItTakes,

  // MARGINAL Ep. 12 (Visual-First + Cold-Open Modular) — Why Concert Tickets Cost £300
  "conc-0-hook": Conc0Hook,
  "conc-1-streaming": Conc1Streaming,
  "conc-2-fees": Conc2Fees,
  "conc-3-sellout": Conc3Sellout,
  "conc-4-dynamic": Conc4Dynamic,
  "conc-5-monopoly": Conc5Monopoly,
  "conc-6-payoff": Conc6Payoff,

  // MARGINAL Vertical Short (9:16 · 1080x1920) — Ticketmaster £65 Fee Lightning Rod
  "short-conc-1-myth": ShortConc1Myth,
  "short-conc-2-split": ShortConc2Split,
  "short-conc-3-rod": ShortConc3Rod,

  // MARGINAL Ep. 13 (Visual-First + Cold-Open Modular) — Why 1 Salary Bought Your Parents' House
  "house-0-hook": House0Hook,
  "house-1-two-incomes": House1TwoIncomes,
  "house-2-cheap-rates": House2CheapRates,
  "house-3-shock-absorbers": House3ShockAbsorbers,
  "house-4-planning-gauntlet": House4PlanningGauntlet,
  "house-5-voter-maths": House5VoterMaths,
  "house-6-payoff": House6Payoff,

  // MARGINAL Vertical Short (9:16 · 1080x1920) — Why Cheap Mortgages Blew Up UK House Prices
  "short-house-1-myth": ShortHouse1Myth,
  "short-house-2-math": ShortHouse2Math,
  "short-house-3-tower": ShortHouse3Tower,

  // MARGINAL Ep. 14 (Visual-First + Cold-Open Modular) — The 2022 UK Mini-Budget Fiasco
  "mb22-0-hook": Mb22Act0Hook,
  "mb22-1-backdrop": Mb22Act1Backdrop,
  "mb22-2-taxcuts": Mb22Act2TaxCuts,
  "mb22-3-blindfold": Mb22Act3Blindfold,
  "mb22-4-bonds": Mb22Act4Bonds,
  "mb22-5-pensions": Mb22Act5Pensions,
  "mb22-6-boe": Mb22Act6Boe,
  "mb22-7-mortgages": Mb22Act7Mortgages,
  "mb22-8-uturn": Mb22Act8UTurn,
  "mb22-9-moronpremium": Mb22Act9MoronPremium,
  "mb22-10-payoff": Mb22Act10Payoff,

  // MARGINAL Vertical Short (9:16 · 1080x1920) — How a UK Tax Cut Nearly Broke Pensions
  "short-mb22-1-hook": ShortMb22Act1Hook,
  "short-mb22-2-leverage": ShortMb22Act2Leverage,
  "short-mb22-3-loop": ShortMb22Act3Loop,
  "short-mb22-4-rescue": ShortMb22Act4Rescue,

  // MARGINAL Ep. 15 (Visual-First + Cold-Open Modular) — How 9/11 Rewired the Modern World
  "s911-0-hook": S911Act0Hook,
  "s911-1-skies": S911Act1Skies,
  "s911-2-wallstreet": S911Act2WallStreet,
  "s911-3-insurance": S911Act3Insurance,
  "s911-4-state": S911Act4State,
  "s911-5-surplus": S911Act5Surplus,
  "s911-6-wars": S911Act6Wars,
  "s911-7-china": S911Act7China,
  "s911-8-ratchet": S911Act8Ratchet,
  "s911-9-payoff": S911Act9Payoff,

  // CHRONICLE (History Channel) — The Great Emu War (OverSimplified Style)
  "hist-emu-1-invasion": EmuAct1Invasion,
  "hist-emu-2-plan": EmuAct2Plan,
  "hist-emu-3-ambush": EmuAct3Ambush,
  "hist-emu-4-truck": EmuAct4Truck,
  "hist-emu-5-parliament": EmuAct5Parliament,
  "hist-emu-6-aftermath": EmuAct6Aftermath,

  // MARGINAL V2 Test Run (16:9 + 9:16) — Why Airlines Lose Money Flying Planes
  "air-0-hook": Air0Hook,
  "air-1-seat-math": Air1SeatMath,
  "air-2-perishable-trap": Air2PerishableTrap,
  "air-3-1981-accident": Air3Accident1981,
  "air-4-amex-pipeline": Air4AmexPipeline,
  "air-5-covid-secret": Air5CovidSecret,
  "air-6-collateral-math": Air6CollateralMath,
  "air-7-central-bank": Air7CentralBank,
  "air-8-payoff-bridge": Air8PayoffBridge,
  "short-air-1-hook": ShortAir1Hook,
  "short-air-2-seat": ShortAir2Seat,
  "short-air-3-twist": ShortAir3Twist,
  "short-air-4-loop": ShortAir4Loop,

  // MARGINAL V2.1 Ep. 02 (16:9 + 9:16) — Who Actually Pays for "Free" Credit Card Rewards?
  "ccr-0-hook": Ccr0Hook,
  "ccr-1-swipe-split": Ccr1SwipeSplit,
  "ccr-2-grocery-trap": Ccr2GroceryTrap,
  "ccr-3-reverse-competition": Ccr3ReverseCompetition,
  "ccr-4-robin-hood": Ccr4RobinHood,
  "ccr-5-europe-experiment": Ccr5EuropeExperiment,
  "ccr-6-visa-duopoly": Ccr6VisaDuopoly,
  "ccr-7-durbin-trap": Ccr7DurbinTrap,
  "ccr-7-costco-revolt": Ccr7CostcoRevolt,
  "ccr-8-payoff-bridge": Ccr8PayoffBridge,
  "short-ccr-1-hook": ShortCcr1Hook,
  "short-ccr-2-split": ShortCcr2Split,
  "short-ccr-3-twist": ShortCcr3Twist,
  "short-ccr-4-loop": ShortCcr4Loop,


  "grp-0-paradigm": Grp0Paradigm,
  "grp-1-materiality": Grp1Materiality,
  "grp-2-scoping": Grp2Scoping,
  "grp-3-component-auditors": Grp3ComponentAuditors,
  "grp-4-fr-control-goodwill": Grp4FrControlGoodwill,
  "grp-5-fr-intragroup-fx": Grp5FrIntragroupFx,
  "grp-6-goodwill-impairment": Grp6GoodwillImpairment,
  "grp-7-group-report": Grp7GroupReport,
  "grp-8-exam-checklist": Grp8ExamChecklist,

  // MARGINAL V2.1 Public Ep. 03 (16:9 + 9:16) — Trapped Underwater: Negative Equity
  "neg-0-hook": Neg0Hook,
  "neg-1-scissors-curves": Neg1ScissorsCurves,
  "neg-2-84-month-illusion": Neg284MonthIllusion,
  "neg-3-rollover-snowball": Neg3RolloverSnowball,
  "neg-4-housing-2009": Neg4Housing2009,
  "neg-5-housing-lock": Neg5HousingLock,
  "neg-6-jingle-mail-twist": Neg6JingleMailTwist,
  "neg-7-macro-scars": Neg7MacroScars,
  "neg-8-payoff-bridge": Neg8PayoffBridge,
  "short-neg-1-hook": ShortNeg1Hook,
  "short-neg-2-curves": ShortNeg2Curves,
  "short-neg-3-twist": ShortNeg3Twist,
  "short-neg-4-loop": ShortNeg4Loop,

  // MARGINAL V2.1 Public Ep. 04 (16:9 + 9:16) — Nationwide's New 99% & 6x Income Mortgage
  "nw-0-hook": Nw0Hook,
  "nw-1-why-launched": Nw1WhyLaunched,
  "nw-2-hair-trigger": Nw2HairTrigger,
  "nw-3-monthly-squeeze": Nw3MonthlySqueeze,
  "nw-4-flats-ban-twist": Nw4FlatsBanTwist,
  "nw-5-remortgage-prison": Nw5RemortgagePrison,
  "nw-6-northern-rock": Nw6NorthernRock,
  "nw-7-demand-inflation": Nw7DemandInflation,
  "nw-8-payoff-bridge": Nw8PayoffBridge,
  "short-nw-1-hook": ShortNw1Hook,
  "short-nw-2-math": ShortNw2Math,
  "short-nw-3-twist": ShortNw3Twist,
  "short-nw-4-loop": ShortNw4Loop,
};
