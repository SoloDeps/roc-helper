import * as balticAreas from "@/data/allieds/baltic/areas";
import * as balticTradePosts from "@/data/allieds/baltic/trade_posts";
import * as ottomanAreas from "@/data/allieds/ottoman/areas";
import * as ottomanTradePosts from "@/data/allieds/ottoman/trade_posts";
import type { Good, OttomanAreaData, TradePostData } from "@/types/shared";

/**
 * Cultures commerciales (zones + comptoirs). Une culture = une entrée ici.
 *
 * ⚠️ Les identifiants Dexie sont `<préfixe><numéro>` et sont enregistrés chez
 * les utilisateurs : ne jamais changer un préfixe ni un numéro. Toutes les
 * cultures partagent les tables `ottomanAreas` / `ottomanTradePosts` (nom
 * historique, gardé pour éviter une migration) ; seul le préfixe les distingue,
 * donc toute opération de masse doit filtrer dessus.
 */
export type TradingCultureId = "ottoman" | "baltic";

export interface TradingCulture {
  /** Aussi la catégorie du catalogue et la valeur du filtre par lieu. */
  id: TradingCultureId;
  name: string;
  shortName: string;
  areaPrefix: string;
  tradePostPrefix: string;
  areas: OttomanAreaData;
  tradePosts: TradePostData[];
  /**
   * Dernière zone sortie en jeu, absent si toutes le sont. Une culture couvre
   * deux ères ; la partie de l'ère à venir n'est pas proposée à l'ajout.
   */
  lastReleasedArea?: number;
  /** Biens de la culture. Le reste (monnaie, gemmes, clés) va dans `resources`. */
  goods: string[];
}

export const TRADING_CULTURES: TradingCulture[] = [
  {
    id: "ottoman",
    name: "Ottoman Empire",
    shortName: "Ottoman",
    areaPrefix: "oa_",
    tradePostPrefix: "otp_",
    areas: ottomanAreas.areas_table,
    tradePosts: ottomanTradePosts.trade_post_table,
    goods: [
      "wheat",
      "pomegranate",
      "confection",
      "syrup",
      "mohair",
      "apricot",
      "tea",
      "brocade",
    ],
  },
  {
    id: "baltic",
    name: "Baltic Nations",
    shortName: "Baltic",
    areaPrefix: "ba_",
    tradePostPrefix: "btp_",
    areas: balticAreas.areas_table,
    tradePosts: balticTradePosts.trade_post_table,
    // Partie 1 = HE. Zones 11 à 18 : ère suivante (`ComingSoon` dans le jeu).
    // À retirer quand elle sort.
    lastReleasedArea: 10,
    goods: [
      "amber",
      "pelt",
      "baltic_oil",
      "draperies",
      "beeswax",
      "baltic_fish",
      "candles",
      "salted_herring",
    ],
  },
];

export function getTradingCulture(id: TradingCultureId): TradingCulture {
  return TRADING_CULTURES.find((c) => c.id === id)!;
}

/** Culture d'une catégorie du catalogue, `undefined` pour les autres villes. */
export function findTradingCulture(
  categoryId: string | undefined,
): TradingCulture | undefined {
  return TRADING_CULTURES.find((c) => c.id === categoryId);
}

/** Sous-catégories du catalogue gérées par l'étape `trading_selection`. */
export function getTradingSelectionKind(
  categoryId: string | undefined,
  subcategoryId: string | undefined,
): "areas" | "tradeposts" | undefined {
  const culture = findTradingCulture(categoryId);
  if (!culture) return undefined;
  if (subcategoryId === `${culture.id}_areas`) return "areas";
  if (subcategoryId === `${culture.id}_tradeposts`) return "tradeposts";
  return undefined;
}

// ─── Zones ───────────────────────────────────────────────────────────────────

export function getAvailableAreas(cultureId: TradingCultureId): number[] {
  return Object.keys(getTradingCulture(cultureId).areas)
    .map(Number)
    .filter((n) => !isNaN(n))
    .sort((a, b) => a - b);
}

export function getAreaData(
  cultureId: TradingCultureId,
  areaIndex: number,
): Good[] | undefined {
  return getTradingCulture(cultureId).areas[areaIndex];
}

/** `false` pour une zone gratuite : rien à compter, donc rien à ajouter. */
export function hasAreaData(
  cultureId: TradingCultureId,
  areaIndex: number,
): boolean {
  return (getAreaData(cultureId, areaIndex)?.length ?? 0) > 0;
}

/** `false` pour une zone (et ses comptoirs) d'une ère pas encore sortie. */
export function isAreaReleased(
  cultureId: TradingCultureId,
  areaIndex: number,
): boolean {
  const { lastReleasedArea } = getTradingCulture(cultureId);
  return lastReleasedArea === undefined || areaIndex <= lastReleasedArea;
}

export function getAreaId(
  cultureId: TradingCultureId,
  areaIndex: number,
): string {
  return `${getTradingCulture(cultureId).areaPrefix}${areaIndex}`;
}

export function parseAreaId(
  id: string,
): { culture: TradingCulture; areaIndex: number } | null {
  const parsed = parseId(id, "areaPrefix");
  if (!parsed || !parsed.culture.areas[parsed.number]) return null;
  return { culture: parsed.culture, areaIndex: parsed.number };
}

/** Noms des comptoirs d'une zone, sans leur suffixe : « Libau, Kalmar ». */
export function getAreaTradePostNames(
  cultureId: TradingCultureId,
  areaIndex: number,
): string {
  return getTradingCulture(cultureId)
    .tradePosts.filter((tp) => tp.area === areaIndex)
    .map((tp) => tp.name.replace(/ (Village|City)$/, ""))
    .join(", ");
}

// ─── Comptoirs ───────────────────────────────────────────────────────────────

export type TradePostWithId = TradePostData & { id: string };

/**
 * Comptoirs d'une culture avec leur identifiant Dexie. Le numéro est `gameId`
 * s'il existe, sinon la POSITION dans la table (cas ottoman, historique).
 */
export function getAllTradePosts(
  cultureId: TradingCultureId,
): TradePostWithId[] {
  const { tradePosts, tradePostPrefix } = getTradingCulture(cultureId);
  return tradePosts.map((tp, index) => ({
    ...tp,
    id: `${tradePostPrefix}${tp.gameId ?? index}`,
  }));
}

/** Comptoir premium : ses améliorations se paient uniquement en gemmes. */
export function isPremiumTradePost(tradePost: TradePostData): boolean {
  return tradePost.levels[2].every((g) => g.resource === "gems");
}

export function parseTradePostId(
  id: string,
): { culture: TradingCulture; tradePost: TradePostWithId } | null {
  const parsed = parseId(id, "tradePostPrefix");
  if (!parsed) return null;
  const tradePost = getAllTradePosts(parsed.culture.id).find(
    (tp) => tp.id === id,
  );
  return tradePost ? { culture: parsed.culture, tradePost } : null;
}

function parseId(
  id: string,
  prefixKey: "areaPrefix" | "tradePostPrefix",
): { culture: TradingCulture; number: number } | null {
  const match = id.match(/^([a-z]+_)(\d+)$/);
  if (!match) return null;
  const culture = TRADING_CULTURES.find((c) => c[prefixKey] === match[1]);
  return culture ? { culture, number: parseInt(match[2], 10) } : null;
}
