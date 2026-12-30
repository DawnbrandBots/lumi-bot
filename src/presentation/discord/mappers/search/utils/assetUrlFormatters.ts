import AssetKind from "../../../../../utils/fireEmblemWiki/assetKind.ts";
import ASSET_URL_CONFIGS from "../../../../../utils/fireEmblemWiki/assetUrlConfigs.ts";
import getAssetUrlFormatter from "./getAssetUrlFormatter.ts";

const ASSET_URL_FORMATTERS = {
    [AssetKind.DISCIPLE_LIGHT_ARTWORK]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.DISCIPLE_LIGHT_ARTWORK]),
    [AssetKind.DISCIPLE_SHADOW_ARTWORK]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.DISCIPLE_SHADOW_ARTWORK]),
    [AssetKind.DISCIPLE_LIGHT_PORTRAIT]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.DISCIPLE_LIGHT_PORTRAIT]),
    [AssetKind.DISCIPLE_SHADOW_PORTRAIT]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.DISCIPLE_SHADOW_PORTRAIT]),
    [AssetKind.SEASON_PASS_BANNER]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.SEASON_PASS_BANNER]),
    [AssetKind.SPELL_ICON]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.SPELL_ICON]),
    [AssetKind.WEAPON_SPRITE]: getAssetUrlFormatter(ASSET_URL_CONFIGS[AssetKind.WEAPON_SPRITE]),
} as const;

export default ASSET_URL_FORMATTERS;
