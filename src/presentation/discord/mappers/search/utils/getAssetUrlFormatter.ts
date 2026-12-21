import type AssetUrlConfig from "../../../../../utils/fireEmblemWiki/assetUrlConfig.ts";
import assetUrlConfigFormatter from "../../../../../utils/fireEmblemWiki/assetUrlConfigFormatter.ts";

export default function getAssetUrlFormatter(config: AssetUrlConfig) {
    return (name: string) =>
        assetUrlConfigFormatter({
            config,
            entityName: name,
        });
}
