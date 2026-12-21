import assetFileNameHash from "./assetFileNameHash.ts";
import assetUrl from "./assetUrl.ts";
import type AssetUrlConfig from "./assetUrlConfig.ts";

export default function assetUrlConfigFormatter<EntityInput>(arg: {
    config: AssetUrlConfig<EntityInput>;
    entityName: EntityInput;
}): string {
    const normalizedEntityName = arg.config.entityNameNormalizer(arg.entityName);
    const fileName = arg.config.fileNameFormatter(normalizedEntityName);
    const fileNameHash = assetFileNameHash(fileName);
    const fileInnerDirectoryName = fileNameHash.slice(0, 2);
    return assetUrl({ fileInnerDirectoryName, fileName });
}
