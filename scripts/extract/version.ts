// ============================================================
// ROC Helper – Version du jeu dont viennent les données
//
// Lit `serverVersion` dans `source/startup.json` et le checksum de
// `source/gamedesign.json`, et écrit `data/game-version.generated.ts`.
//
// Le checksum lie la version affichée aux extractions : un test échoue si un
// domaine n'a pas été régénéré depuis le même game design.
//
// Usage : pnpm extract:version (inclus dans pnpm extract:all)
// ============================================================

import fs from "node:fs";
import path from "node:path";

type Envelope = { "@type"?: string; serverVersion?: string; checksum?: string };

function envelopes(root: string, file: string): Envelope[] {
  const raw = fs.readFileSync(path.join(root, "source", file), "utf8");
  return (JSON.parse(raw) as { content?: Envelope[] }).content ?? [];
}

function main(): void {
  const root = process.cwd();
  const version = envelopes(root, "startup.json").find((e) =>
    e["@type"]?.endsWith("/StartupResponse"),
  )?.serverVersion;
  if (version === undefined || !/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`serverVersion illisible dans source/startup.json : ${version}`);
  }
  const checksum = envelopes(root, "gamedesign.json").find((e) =>
    e["@type"]?.endsWith("/GameDesignResponse"),
  )?.checksum;
  if (checksum === undefined) throw new Error("checksum absent de source/gamedesign.json");

  fs.writeFileSync(
    path.join(root, "data", "game-version.generated.ts"),
    [
      "// GÉNÉRÉ AUTOMATIQUEMENT — NE PAS ÉDITER À LA MAIN.",
      "// Régénérer avec : pnpm extract:version",
      "",
      "/** Version du jeu dont viennent les données du site. */",
      `export const GAME_VERSION = ${JSON.stringify(version)};`,
      "",
      "/** Game design correspondant — celui de toutes les extractions. */",
      `export const GAME_DESIGN_CHECKSUM = ${JSON.stringify(checksum)};`,
      "",
    ].join("\n"),
    "utf8",
  );
  process.stdout.write(`Version du jeu : ${version}\n`);
}

main();
