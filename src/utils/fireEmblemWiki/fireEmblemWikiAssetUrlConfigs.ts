import FireEmblemWikiAssetKind from "./fireEmblemWikiAssetKind.ts";
import type FireEmblemWikiAssetUrlConfig from "./fireEmblemWikiAssetUrlConfig.ts";

const FIRE_EMBLEM_WIKI_ASSET_URL_CONFIGS: Record<FireEmblemWikiAssetKind, FireEmblemWikiAssetUrlConfig> = {
    [FireEmblemWikiAssetKind.SPELL_ICON]: {
        entityNameNormalizer: (name) =>
            name
                .toLowerCase()
                .replaceAll(" ", "_")
                // wiki url adds () around movement/weapon type name in + spells
                .replace(/(?<=_\+_)(\w+)(?=$)/, "($1)"),
        fileNameFormatter: (normalizedName) => `Is_fesh_${normalizedName}.png`,
    },
    [FireEmblemWikiAssetKind.SEASON_PASS_BANNER]: {
        entityNameNormalizer: (name) => name.toLowerCase().replaceAll(" ", "_"),
        fileNameFormatter: (normalizedName) => `FESH_season_pass_${normalizedName}.jpg`,
    },
};

export default FIRE_EMBLEM_WIKI_ASSET_URL_CONFIGS;
