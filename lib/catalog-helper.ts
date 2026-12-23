// ============================================================================
// CATALOG HELPER - Adapté au nouveau système avec support Ottoman & Technology
// ============================================================================

import {
  getCategories,
  getSubcategories,
  getBuildings,
  getCatalogItem,
  getImageForItem,
  type NavigableItem,
} from "@/lib/catalog";
import { getTradingSelectionKind } from "@/lib/trading-cultures";

/**
 * Construire l'ID complet d'un building au format: category_subcategory_building
 * Utilisé pour mapper les buildings du catalogue aux données dans registry.ts
 */
export function buildFullBuildingId(
  categoryId: string,
  buildingId: string,
): string {
  return `${categoryId}_${buildingId}`;
}

/**
 * Alias pour la nouvelle API - compatible avec l'ancien code
 * Retourne les enfants d'un parent (catégorie → subcategories, subcategory → buildings, technology → eras)
 */
export function getChildren(parentId: string): NavigableItem[] {
  // Si c'est une catégorie, retourner les subcategories ou eras
  const categories = getCategories();
  const category = categories.find((cat) => cat.id === parentId);

  if (category) {
    //  Cas spécial : Technology retourne les eras
    // if (category.items === "@eras") {
    //   return ERAS.map((era) => ({
    //     id: era.id,
    //     name: era.name,
    //     imgType: "research",
    //   }));
    // }

    // Retourner les subcategories normales
    return getSubcategories(parentId);
  }

  // Sinon, chercher les buildings de cette subcategory
  for (const cat of categories) {
    const subcategory = cat.subcategories?.find((sub) => sub.id === parentId);
    if (subcategory) {
      //  Zones et comptoirs des cultures commerciales : étape trading_selection
      if (getTradingSelectionKind(cat.id, parentId)) {
        return [];
      }

      return subcategory.buildings;
    }
  }

  return [];
}

/**
 * Export des fonctions principales
 */
export {
  getCategories,
  getSubcategories,
  getBuildings,
  getCatalogItem,
  getImageForItem,
};
