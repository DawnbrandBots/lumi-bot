import AssetKind from "./assetKind.ts";
import type AssetUrlConfig from "./assetUrlConfig.ts";

type AssetUrlConfigs = {
    [AssetKind.DISCIPLE_SHADOW_ARTWORK]: AssetUrlConfig<{ name: string; epithet: string }>;
    [AssetKind.DISCIPLE_LIGHT_ARTWORK]: AssetUrlConfig<{ name: string; epithet: string }>;
    [AssetKind.DISCIPLE_SHADOW_PORTRAIT]: AssetUrlConfig<{ name: string; epithet: string }>;
    [AssetKind.DISCIPLE_LIGHT_PORTRAIT]: AssetUrlConfig<{ name: string; epithet: string }>;
    [AssetKind.SPELL_ICON]: AssetUrlConfig;
    [AssetKind.SEASON_PASS_BANNER]: AssetUrlConfig;
    [AssetKind.WEAPON_SPRITE]: AssetUrlConfig;
};

const ASSET_URL_CONFIGS: AssetUrlConfigs = {
    [AssetKind.DISCIPLE_LIGHT_ARTWORK]: {
        entityNameNormalizer: (disciple) => `${disciple.name} ${disciple.epithet} light`.replaceAll(" ", "_"),
        fileNameFormatter: (normalizedName) => `FESH_${normalizedName}_fesh.png`,
    },
    [AssetKind.DISCIPLE_SHADOW_ARTWORK]: {
        entityNameNormalizer: (disciple) => `${disciple.name} ${disciple.epithet} shadow`.replaceAll(" ", "_"),
        fileNameFormatter: (normalizedName) => `FESH_${normalizedName}_fesh.png`,
    },
    [AssetKind.DISCIPLE_LIGHT_PORTRAIT]: {
        entityNameNormalizer: (disciple) => `${disciple.name} ${disciple.epithet}`.toLowerCase().replaceAll(" ", "_"),
        fileNameFormatter: (normalizedName) => `Small_portrait_${normalizedName}_fesh.png`,
    },
    [AssetKind.DISCIPLE_SHADOW_PORTRAIT]: {
        entityNameNormalizer: (disciple) =>
            `${ASSET_URL_CONFIGS[AssetKind.DISCIPLE_LIGHT_PORTRAIT].entityNameNormalizer(disciple)}_shadow`,
        fileNameFormatter: (disciple) =>
            ASSET_URL_CONFIGS[AssetKind.DISCIPLE_LIGHT_PORTRAIT].fileNameFormatter(disciple),
    },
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
    [AssetKind.WEAPON_SPRITE]: {
        entityNameNormalizer: (name) =>
            name
                .toLowerCase()
                .replaceAll(" ", "_")
                // fire-emblem-shadows data adds a space before "+" in weapon names
                // maybe something to fix?
                .replace("_+", "+"),
        fileNameFormatter: (normalizedName) => `Is_fesh_${normalizedName}.png`,
    },
};

export default ASSET_URL_CONFIGS;
