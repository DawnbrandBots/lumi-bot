import type AssetUrlConfig from "../../../../../utils/fireEmblemWiki/assetUrlConfig.ts";
import assetUrlConfigFormatter from "../../../../../utils/fireEmblemWiki/assetUrlConfigFormatter.ts";

export default function getAssetUrlFormatter<EntityInput>(config: AssetUrlConfig<EntityInput>) {
    return (name: EntityInput) =>
        assetUrlConfigFormatter({
            config,
            entityName: name,
        });
}
