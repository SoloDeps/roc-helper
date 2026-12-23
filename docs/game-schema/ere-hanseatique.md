# Ère hanséatique (HE) — état de préparation

> **Mise à jour 1.154.4 (2026-12-23).** Le game design déclare désormais l'ère :
> 44 technologies, 25 régions, les bâtiments HE et leurs coûts. Ce qui suit fait foi ;
> les sections 1 à 5 sont l'historique du 2026-10-26 et leurs estimations sont périmées.
>
> - **Coûts** : les niveaux HE des ateliers, des casernes et du port dans `data/capital/**`
>   sont ceux du game design. Seul Seafarer House 6 reste issu des formules
>   `Lua_Building_DynamicHarbor_*`. Les écarts volontaires sont listés ci-dessous.
> - **Casernes niv. 15** : la construction coûte des biens **HE**. Cette ère est déduite :
>   les `GoodCostDTO` de `start.costs[]` n'ont pas d'`offset`, lu comme 0 (l'ère du
>   bâtiment), alors que ceux du port écrivent `offset: -1` (LG).
> - **Pier et Lighthouse** : la montée 1 → 2 est déclarée sans aucun coût.
> - **`tcResource`** : une partie de culture correspond à l'âge de ses biens exotiques
>   (EG et LG ottomans, HE balte). `good` n° N = N-ième bien exotique ; `soft_currency`
>   n° 1 = monnaie principale (`asper`, `lubeck_mark`), n° 2 et 3 = monnaies de la partie
>   (LG : `apricot`, `mohair` ; HE : `amber`, `pelt`). La numérotation des monnaies de la
>   partie 2 est déduite, pas déclarée.
> - **Bateaux** : `cultureShip` donne deux chaînes, `…|OttomanEmpire` et `…|BalticNations`.
> - **Partie 2 balte** (`beeswax`, `baltic_fish`, `candles`, `salted_herring`) : ses biens
>   exotiques portent l'âge `ComingSoon`.
>
> **Quantités max HE** = valeur LG de l'app + `IncreaseBuildingLimitRewardDTO` des
> technologies HE :
>
> | Bâtiment | LG | Technologies HE | HE |
> |---|---|---|---|
> | Small Home | 31 | +1 | 32 |
> | Average Home | 15 | +1 | 16 |
> | Rural Farm | 14 | +1 | 15 |
> | Domestic Farm | 12 | +1 | 13 |
> | Little Culture Site | 10 | +1 | 11 |
> | Moderate Culture Site | 7 | +1 | 8 |
> | Shipyard | 14 | +9 | 23 |
> | Seafarer House | 20 | +14 | 34 |
> | Common Warehouse | 13 | +8 | 21 |
> | Luxurious Seafarer House, Large Warehouse | 2 | +1 | 3 |
> | Kontor | — | +1 | 1 |
> | Ateliers (primaire / secondaire / tertiaire) | 4 / 1 / 1 | +2 / 0 / 0 | 6 / 1 / 1 |
>
> Les autres bâtiments ne reçoivent aucune limite HE et gardent leur valeur LG.
>
> **Cas douteux, à vérifier en jeu** (la bêta est buguée côté port) :
>
> - **Common Warehouse 3 → 4** : le jeu déclare 90 000 aspers et 1 500 / 1 000 / 1 000
>   biens HE. L'app laisse l'amélioration **vide**. Le niveau 5, issu des seules formules
>   Lua, est retiré.
> - **Kontor 1** : 5 000 / 4 200 / 4 200 biens LG + 10 000 des biens de culture n° 1 et 2,
>   `offset: -1`. La culture ottomane a deux parties : la 1 (`confections`, `syrup`) porte
>   l'âge EG, la 2 (`medical_tea`, `brocade`) l'âge LG. HE − 1 = LG, donc **thé et brocart**.
>   C'est déduit de l'âge des biens, aucun champ ne le dit ; la montée 2 → 3 de la Shipyard,
>   qui les nomme en clair, va dans le même sens.
> - **Kontor, déblocage** : `KontorEstablishment` débloque le bâtiment, mais sa limite (+1)
>   est portée par `LettresDeChange`. Les montées suivantes (formules Lua) ne sont pas
>   reprises.
> - **Luxurious Seafarer House et Large Warehouse** : le +1 de `TradeGuildStatutes` est
>   marqué `hidden` et c'est la seule limite que le jeu déclare pour eux. Les 2 d'EG et LG
>   viennent de la saisie ; si le +1 les remplace au lieu de s'ajouter, HE vaut 1.
> - **Ateliers** : les limites sont accordées par bien et se cumulent d'une ère à l'autre
>   (EG 3, puis +1 de `CameGlasswork` = 4 en LG). HE en ajoute 2 visibles, `MarketSquares`
>   et `CivicCouncilReforms`, soit **6** primaires. Les technologies de biens HE
>   (`GOOD|DYN|HanseaticEra_Good1/2/3`) portent en plus un +1 `hidden` chacune, comme en EG
>   où il ouvre le premier atelier. Il est écarté ici, les ateliers existant déjà ; s'il
>   comptait, on aurait 7 / 2 / 2.
>
> **Zones et comptoirs baltes** : saisis dans `data/allieds/baltic/**`, partie 2 comprise bien
> que ses comptoirs portent l'âge `ComingSoon` : elle appartient à l'ère suivante et n'est
> pas proposée à l'ajout (`lastReleasedArea`). Les deux cultures commerciales partagent le
> même code, décrit par `lib/trading-cultures.ts`.

Game design du 2026-10-26 (checksum `vbFbHLBDE+SQ_…`), comparé à celui du 2026-10-25.
HE est une ère de l'application à part entière (plus de drapeau `released`) : ce que
le game design déclare est calculé, le reste est **absent plutôt qu'inventé** et se
renseignera au fur et à mesure.

Le game design ne déclare encore **ni `AgeDefinitionDTO` `HanseaticEra`, ni bâtiment,
ni bien, ni technologie HE**, et la loca ne contient aucune clé hanséatique. Seules
des formules Lua le préparent.

## 1. Ce qui a changé dans le game design

| Changement | Effet dans l'app |
|---|---|
| `Lua_Building_City_{SmallHome,AverageHome,RuralFarm,DomesticFarm}_LevelUp_GoodCost_1` : montants décalés d'un cran (ex. petite maison `% 3` 1/2/0 : 600/700/1600 → **1600/600/700**) | `goodsAmounts` des 4 générateurs réordonnés |
| 5 × `Dac_Building_DynamicAge_*Barracks_LevelUpCosts` (`when = 15`) + 50 Lua `Lua_Building_City_*Barracks_*` | niveau 15 (HE) des casernes, voir §2 |
| 5 × `Dac_Building_DynamicHarbor_*_LevelUpCosts` + 49 Lua `Lua_Building_DynamicHarbor_*` | **non branché**, voir §3 |
| `LUA_GOOD_HanseaticEra_{-2…3}` (non référencés) | aucun |
| Libellé `evolvingWaterPavilion` → « Water Market » | extraction régénérée |

## 2. Convention `entityLevel` (vérifiée)

- **Construction** : formule évaluée au **niveau construit**. Relevé en jeu sur la
  petite et la moyenne maison niv. 40 (4 000 000 / 12 000 000 pièces).
- **Montée de niveau** : formule évaluée au **niveau de départ**. Relevé en jeu le 2026-10-26 sur la petite maison : niv. 41 = 335 K · 670 K · 1 600 biens EG, niv. 42 = 350 K · 700 K · 600 biens LG — la nouvelle rotation des biens est déjà active en LG. L'ère des biens est celle du niveau de départ (décalée de −1 par `OffsetModulo_1`) : pour HE, 43 = 700 biens LG, 44 = 1 600 biens LG, 45 = 600 biens HE. C'est ce qui
  reproduit les upgrades statiques (EG → LG des maisons, des sites culturels et
  des 5 casernes) au centime.

Les casernes : les formules de construction et de montée de niveau redonnent
exactement les niveaux 13 et 14 saisis à la main pour les 5 casernes. Le niveau 15
(HE) en est tiré pour les pièces et la nourriture. **Biens absents** : la table
`Dac_*Barracks_LevelUpCosts` (6 800 / 7 400 / 8 800 / 10 000 / 12 400 biens) commence
à `when = 15`, donc à la montée 15 → 16 ; la montée 14 → 15 et les biens de
construction HE seront portés par le bâtiment HE, pas encore déclaré. En attendant, l'app reprend ces montants pour la montée 14 → 15, en biens LG, à titre d'**estimation** (ils prolongent de près les montants LG : 5 560 → 6 800, 7 115 → 7 400, 8 670 → 8 800, 9 870 → 10 000, 12 340 → 12 400).

## 3. Port — formules déclarées, en attente de bâtiments

Chaque table commence au premier niveau que le bâtiment dynamique occupera
(même logique que `Building_DynamicAge_Home_Small_1`, niveau 40 = `when` 40).
La montée vers ce niveau et la construction à ce niveau ne sont **pas** des
formules : elles viendront du bâtiment statique précédent.

| Bâtiment (app) | Niveaux actuels | `when` | Montée de niveau depuis `e` |
|---|---|---|---|
| Seafarer House | 1-2 EG, 3-4 LG | 5 | nourriture `50 000 × e` ; biens ×3 : `850` (e impair) / `1 100` (e pair) ; `soft_currency` #2 et #3 : 2 000 |
| Common Warehouse | 1 EG, 2-3 LG | 4 | biens ×3 : 1 000 ; `soft_currency` #2 et #3 : `1 000 × e + 1 000` |
| Shipyard | 1 EG, 2 LG | 3 | biens ×3 : 1 500 ; `soft_currency` #1 : `40 000 × e + 40 000` |
| Pier | 1 LG | 2 | biens ×3 : 800 ; bien de culture `offset -1`, #1 : 10 000 |
| Lighthouse | 1 LG | 2 | biens ×3 : 1 000 ; bien de culture `offset -1`, #2 : 10 000 |

Recoupements avec la saisie actuelle : la nourriture de la Seafarer House
(`f(2)` = 100 000, `f(3)` = 150 000) et la Shipyard (`f(1)` = 80 000 aspers, 1 500
biens) reproduisent les upgrades statiques ; les biens et monnaies de la Seafarer
House et de l'entrepôt, non.

Constructions premium (gemmes) : `Lua_Building_DynamicHarbor_PremiumHome_Construction_PremiumCost_1`
et `…PremiumWarehouse_…` redonnent EG (790 / 590) en `e = 3` et LG (1 500 / 1 200) en
`e = 4`. `e` n'est donc pas le niveau du bâtiment (1 et 3) ; HE vaudrait `e = 5`
(2 210 / 1 810) si la suite se prolonge — non confirmé.

### Niveaux HE saisis dans l'app (partiels)

Pour que les niveaux soient visibles et sélectionnables, `data/capital/**` porte déjà :
Seafarer House 5-6, Luxurious Seafarer House 5, Common Warehouse 4-5, Large Warehouse 5,
Shipyard 3, Pier 2, Lighthouse 2. Hypothèses : `soft_currency` #2/#3 = `wheat` /
`pomegranate` (#1 = `asper` est confirmé par la Shipyard) ; montée vers le premier niveau
HE = formule au niveau de départ, payée en biens LG. Les coûts non déclarés sont absents
(Common Warehouse niv. 4 : aucun coût ; Seafarer House niv. 5 : nourriture seule).

### Inconnues bloquantes

1. **Nombre de niveaux HE par bâtiment du port** (1 ou 2) : pour Shipyard, Pier et
   Lighthouse, la table pourrait décrire la montée suivante dans HE ou dans l'ère d'après.
2. **Quelles monnaies** désignent `soft_currency` #2/#3 et le bien de culture
   `offset -1` : la partie 1 ottomane déclare `asper`, `wheat`, `pomegranate`, la
   partie 2 `apricot`, `mohair` — et l'upgrade LG de la Seafarer House paie en
   abricot/mohair.
3. **Coûts de transition** (LG → HE) et de construction au premier niveau HE.

## 4. Ateliers — estimation

Le game design ne déclare ni formule, ni atelier, ni bien HE. Sur demande, l'app porte
un niveau 3 HE **estimé** pour Jeweler / Alchemist / Glassblower : construction
60 M / 40 M (+5 M / +5 M comme d'EG à LG), upgrade 13 M / 8 M (même rapport
upgrade / construction qu'en LG), en biens LG : 5 500 en construction et 3 000 en upgrade (montants constants d'EG à LG, toujours en biens de l'ère précédente). HE est rattachée au groupe d'ateliers
EG–LG (`buildingsAbbr`) et `WORKSHOP_MAX_QTY.HE` reprend LG (4 / 1 / 1).

## 5. Reste à renseigner pour HE

- Icônes définitives des 3 biens HE et coûts réels des ateliers HE.
- `MAX_QTY_BY_ERA.HE` : les générateurs retombent sur leur `defaultMaxQty` (valeurs LG).
- Technologies, campagne.
