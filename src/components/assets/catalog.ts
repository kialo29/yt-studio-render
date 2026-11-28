import {
  EDITORIAL_ICON_IDS,
  EDITORIAL_ICON_META,
  EditorialIconCategory,
  EditorialIconId,
  EditorialIconMeta,
} from "./EditorialIcons";
import { MAP_HUBS, MapHubId } from "./EditorialProps";
import { EUROPE_HUBS, EuropeHubId } from "./RegionalMaps";
import {
  CHARACTER_MOODS,
  CharacterMood,
  EDITORIAL_CHARACTER_IDS,
  EDITORIAL_CHARACTER_META,
  EditorialCharacterId,
  EditorialCharacterMeta,
} from "./EditorialCharacters";

export type IllustrationPack =
  | "finance"
  | "tax"
  | "trade"
  | "economy"
  | "tech"
  | "macro"
  | "uk";

export interface IllustrationAsset {
  id: EditorialIllustrationId;
  title: string;
  pack: IllustrationPack;
  path: string;
  tags: string[];
  useFor: string;
}

export const EDITORIAL_ILLUSTRATION_IDS = [
  // Pack 1: Money, Banking & Markets
  "central-bank-vault",
  "interest-rate-lever",
  "inflation-melting-bill",
  "stock-ticker-vault",
  // Pack 2: Tax, Governments & Policy
  "tax-cliff-stairs",
  "offshore-haven-island",
  "treasury-pillars",
  "national-debt-scale",
  // Pack 3: Global Trade, Energy & Supply Chains
  "global-container-ship",
  "chip-factory-supply",
  "energy-grid-barrel",
  "flying-bank-plane",
  // Pack 4: Households, Housing & Consumer Incentives
  "housing-ladder-market",
  "credit-card-maze",
  "paycheck-slice-pie",
  "shrinkflation-basket",
  // Pack 5: Tech, Corporate Power & Fintech
  "monopoly-octopus",
  "ai-automation-desk",
  "crypto-ledger-chain",
  "private-equity-scissors",
  // Pack 6: Geopolitics, Demographics & Macro
  "demographics-hourglass",
  "currency-war-chess",
  "tariff-wall-port",
  "bubble-burst-pin",
  // Pack 7: UK, Fiscal Drag & Economic Incentives
  "london-city-skyline",
  "pension-pot-tree",
  "stealth-tax-frog",
  "supply-demand-seesaw",
] as const;

export type EditorialIllustrationId =
  (typeof EDITORIAL_ILLUSTRATION_IDS)[number];

export const EDITORIAL_ILLUSTRATIONS: Record<
  EditorialIllustrationId,
  IllustrationAsset
> = {
  "central-bank-vault": {
    id: "central-bank-vault",
    title: "Central Bank Vault",
    pack: "finance",
    path: "assets/illustrations/central-bank-vault.jpg",
    tags: ["central bank", "fed", "boe", "monetary policy", "qe", "money supply"],
    useFor: "Central banks, quantitative easing, money creation, liquidity",
  },
  "interest-rate-lever": {
    id: "interest-rate-lever",
    title: "Interest Rate Fulcrum",
    pack: "finance",
    path: "assets/illustrations/interest-rate-lever.jpg",
    tags: ["interest rates", "mortgages", "inflation", "housing", "policy"],
    useFor: "Rate hikes/cuts balancing inflation against housing and growth",
  },
  "inflation-melting-bill": {
    id: "inflation-melting-bill",
    title: "Eroding Purchasing Power",
    pack: "finance",
    path: "assets/illustrations/inflation-melting-bill.jpg",
    tags: ["inflation", "cpi", "cash", "purchasing power", "savings"],
    useFor: "Inflation, real vs nominal returns, cash drag, cost of living",
  },
  "stock-ticker-vault": {
    id: "stock-ticker-vault",
    title: "Capital Markets Hall",
    pack: "finance",
    path: "assets/illustrations/stock-ticker-vault.jpg",
    tags: ["stocks", "equities", "wall street", "valuation", "markets"],
    useFor: "Stock markets, IPOs, market cap, compounding, asset bubbles",
  },
  "tax-cliff-stairs": {
    id: "tax-cliff-stairs",
    title: "Marginal Tax Cliff",
    pack: "tax",
    path: "assets/illustrations/tax-cliff-stairs.jpg",
    tags: ["tax trap", "marginal rate", "income tax", "100k trap", "incentives"],
    useFor: "Marginal tax cliffs, UK £100k trap, benefit withdrawal traps",
  },
  "offshore-haven-island": {
    id: "offshore-haven-island",
    title: "Offshore Tax Haven",
    pack: "tax",
    path: "assets/illustrations/offshore-haven-island.jpg",
    tags: ["tax haven", "cayman", "ireland", "corporate tax", "offshore"],
    useFor: "Profit shifting, Double Irish, offshore corporate structures",
  },
  "treasury-pillars": {
    id: "treasury-pillars",
    title: "Treasury Pillars",
    pack: "tax",
    path: "assets/illustrations/treasury-pillars.jpg",
    tags: ["treasury", "fiscal policy", "budget", "government", "revenue"],
    useFor: "Government budgets, tax revenue bases, public finance",
  },
  "national-debt-scale": {
    id: "national-debt-scale",
    title: "Sovereign Debt Scale",
    pack: "tax",
    path: "assets/illustrations/national-debt-scale.jpg",
    tags: ["national debt", "bonds", "gilts", "treasuries", "deficit"],
    useFor: "Sovereign debt, bond vigilantes, deficits, debt-to-GDP",
  },
  "global-container-ship": {
    id: "global-container-ship",
    title: "Global Trade Vessel",
    pack: "trade",
    path: "assets/illustrations/global-container-ship.jpg",
    tags: ["trade", "tariffs", "shipping", "supply chain", "exports"],
    useFor: "Global trade, tariffs, container economics, globalization",
  },
  "chip-factory-supply": {
    id: "chip-factory-supply",
    title: "Semiconductor Chokepoint",
    pack: "trade",
    path: "assets/illustrations/chip-factory-supply.jpg",
    tags: ["chips", "semiconductors", "tsmc", "industrial policy", "tech"],
    useFor: "Semiconductor supply chains, tech monopolies, industrial policy",
  },
  "energy-grid-barrel": {
    id: "energy-grid-barrel",
    title: "Energy & Grid Transition",
    pack: "trade",
    path: "assets/illustrations/energy-grid-barrel.jpg",
    tags: ["energy", "oil", "electricity", "opec", "utilities", "pricing"],
    useFor: "Energy pricing, marginal electricity pricing, oil shocks",
  },
  "flying-bank-plane": {
    id: "flying-bank-plane",
    title: "The Flying Bank",
    pack: "trade",
    path: "assets/illustrations/flying-bank-plane.jpg",
    tags: ["airlines", "loyalty", "miles", "credit cards", "aviation"],
    useFor: "Airline loyalty economics, loss-leader business models",
  },
  "housing-ladder-market": {
    id: "housing-ladder-market",
    title: "The Broken Housing Ladder",
    pack: "economy",
    path: "assets/illustrations/housing-ladder-market.jpg",
    tags: ["housing", "real estate", "rent", "mortgages", "zoning"],
    useFor: "Housing affordability, zoning economics, asset inflation",
  },
  "credit-card-maze": {
    id: "credit-card-maze",
    title: "The Consumer Debt Maze",
    pack: "economy",
    path: "assets/illustrations/credit-card-maze.jpg",
    tags: ["credit cards", "interchange", "subscriptions", "bnpl", "debt"],
    useFor: "Credit card fees, BNPL, subscription traps, household debt",
  },
  "paycheck-slice-pie": {
    id: "paycheck-slice-pie",
    title: "The Sliced Paycheck",
    pack: "economy",
    path: "assets/illustrations/paycheck-slice-pie.jpg",
    tags: ["paycheck", "wages", "deductions", "tax wedge", "pensions"],
    useFor: "Effective tax wedge, gross vs net pay, wage share of GDP",
  },
  "shrinkflation-basket": {
    id: "shrinkflation-basket",
    title: "Shrinkflation Basket",
    pack: "economy",
    path: "assets/illustrations/shrinkflation-basket.jpg",
    tags: ["shrinkflation", "supermarkets", "groceries", "pricing", "cpi"],
    useFor: "Shrinkflation, supermarket margins, consumer price illusions",
  },
  "monopoly-octopus": {
    id: "monopoly-octopus",
    title: "The Antitrust Octopus",
    pack: "tech",
    path: "assets/illustrations/monopoly-octopus.jpg",
    tags: ["monopoly", "antitrust", "big tech", "competition", "market power"],
    useFor: "Monopolies, oligopolies, antitrust enforcement, network effects",
  },
  "ai-automation-desk": {
    id: "ai-automation-desk",
    title: "The Automated Desk",
    pack: "tech",
    path: "assets/illustrations/ai-automation-desk.jpg",
    tags: ["ai", "automation", "labor", "productivity", "white collar"],
    useFor: "AI economics, labor displacement, capital vs labor share",
  },
  "crypto-ledger-chain": {
    id: "crypto-ledger-chain",
    title: "Distributed Ledger Chain",
    pack: "tech",
    path: "assets/illustrations/crypto-ledger-chain.jpg",
    tags: ["crypto", "stablecoins", "blockchain", "fintech", "payments"],
    useFor: "Stablecoins, payment rails, fintech disruption, crypto regulation",
  },
  "private-equity-scissors": {
    id: "private-equity-scissors",
    title: "Private Equity Carve-Out",
    pack: "tech",
    path: "assets/illustrations/private-equity-scissors.jpg",
    tags: ["private equity", "lbo", "buyouts", "debt", "restructuring"],
    useFor: "Private equity roll-ups, leveraged buyouts, asset stripping",
  },
  "demographics-hourglass": {
    id: "demographics-hourglass",
    title: "The Demographic Hourglass",
    pack: "macro",
    path: "assets/illustrations/demographics-hourglass.jpg",
    tags: ["demographics", "aging", "pensions", "birth rate", "workforce"],
    useFor: "Aging populations, pension solvency, shrinking labor forces",
  },
  "currency-war-chess": {
    id: "currency-war-chess",
    title: "Global Currency Chessboard",
    pack: "macro",
    path: "assets/illustrations/currency-war-chess.jpg",
    tags: ["fx", "dollar", "reserve currency", "geopolitics", "brics"],
    useFor: "Dollar dominance, FX intervention, reserve currency rivalries",
  },
  "tariff-wall-port": {
    id: "tariff-wall-port",
    title: "The Tariff Wall",
    pack: "macro",
    path: "assets/illustrations/tariff-wall-port.jpg",
    tags: ["tariffs", "trade war", "protectionism", "customs", "imports"],
    useFor: "Tariff incidence, trade wars, protectionist supply shocks",
  },
  "bubble-burst-pin": {
    id: "bubble-burst-pin",
    title: "The Speculative Bubble",
    pack: "macro",
    path: "assets/illustrations/bubble-burst-pin.jpg",
    tags: ["bubble", "crash", "leverage", "speculation", "housing bubble"],
    useFor: "Asset bubbles, Minsky moments, financial crashes, mania",
  },
  "london-city-skyline": {
    id: "london-city-skyline",
    title: "City of London Skyline",
    pack: "uk",
    path: "assets/illustrations/london-city-skyline.jpg",
    tags: ["uk", "london", "city", "boe", "ftse", "gilts"],
    useFor: "UK economy, City of London finance, Bank of England, sterling",
  },
  "pension-pot-tree": {
    id: "pension-pot-tree",
    title: "The Compounding Cloche",
    pack: "uk",
    path: "assets/illustrations/pension-pot-tree.jpg",
    tags: ["pension", "isa", "401k", "compounding", "tax wrapper"],
    useFor: "Tax-sheltered compounding, UK ISAs & pensions, retirement math",
  },
  "stealth-tax-frog": {
    id: "stealth-tax-frog",
    title: "Boiling Fiscal Drag",
    pack: "uk",
    path: "assets/illustrations/stealth-tax-frog.jpg",
    tags: ["fiscal drag", "stealth tax", "frozen thresholds", "bracket creep"],
    useFor: "Fiscal drag, bracket creep, frozen tax thresholds over time",
  },
  "supply-demand-seesaw": {
    id: "supply-demand-seesaw",
    title: "Supply & Demand Equilibrium",
    pack: "uk",
    path: "assets/illustrations/supply-demand-seesaw.jpg",
    tags: ["supply", "demand", "equilibrium", "elasticity", "pricing"],
    useFor: "Core microeconomics, price elasticity, supply shocks & shortages",
  },
};

export const EDITORIAL_ILLUSTRATION_LIST: IllustrationAsset[] =
  EDITORIAL_ILLUSTRATION_IDS.map((id) => EDITORIAL_ILLUSTRATIONS[id]);

/**
 * Resolves either an Asset Bank illustration ID (e.g. "tax-cliff-stairs")
 * or a direct public-relative / URL media path.
 */
export function resolveAssetPath(idOrPath: string): string {
  if (idOrPath in EDITORIAL_ILLUSTRATIONS) {
    return EDITORIAL_ILLUSTRATIONS[idOrPath as EditorialIllustrationId].path;
  }
  return idOrPath;
}

export {
  CHARACTER_MOODS,
  EDITORIAL_CHARACTER_IDS,
  EDITORIAL_CHARACTER_META,
  EDITORIAL_ICON_IDS,
  EDITORIAL_ICON_META,
  EUROPE_HUBS,
  MAP_HUBS,
};
export type {
  CharacterMood,
  EditorialCharacterId,
  EditorialCharacterMeta,
  EditorialIconCategory,
  EditorialIconId,
  EditorialIconMeta,
  EuropeHubId,
  MapHubId,
};
