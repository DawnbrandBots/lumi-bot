import AssetKind from "./assetKind.ts";
import type AssetUrlConfig from "./assetUrlConfig.ts";

const ASSET_URL_CONFIGS: Record<AssetKind, AssetUrlConfig> = {
    [AssetKind.SPELL_ICON]: {
        entityNameNormalizer: (name) =>
            name
                .toLowerCase()
                .replaceAll(" ", "_")
                // wiki url adds () around movement/weapon type name in + spells
                .replace(/(?<=_\+_)(\w+)(?=$)/, "($1)"),
        fileNameFormatter: (normalizedName) => `Is_fesh_${normalizedName}.png`,
    },
    [AssetKind.SEASON_PASS_BANNER]: {
        entityNameNormalizer: (name) => name.toLowerCase().replaceAll(" ", "_"),
        fileNameFormatter: (normalizedName) => `FESH_season_pass_${normalizedName}.jpg`,
    },
};

export default ASSET_URL_CONFIGS;
