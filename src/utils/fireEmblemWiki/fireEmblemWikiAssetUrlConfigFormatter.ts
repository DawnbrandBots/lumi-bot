import fireEmblemWikiAssetFileNameHash from "./fireEmblemWikiAssetFileNameHash.ts";
import fireEmblemWikiAssetUrl from "./fireEmblemWikiAssetUrl.ts";
import type FireEmblemWikiAssetUrlConfig from "./fireEmblemWikiAssetUrlConfig.ts";

export default function fireEmblemWikiAssetUrlConfigFormatter(arg: {
    config: FireEmblemWikiAssetUrlConfig;
    entityName: string;
}): string {
    const normalizedEntityName = arg.config.entityNameNormalizer(arg.entityName);
    const fileName = arg.config.fileNameFormatter(normalizedEntityName);
    const fileNameHash = fireEmblemWikiAssetFileNameHash(fileName);
    const fileInnerDirectoryName = fileNameHash.slice(0, 2);
    return fireEmblemWikiAssetUrl({ fileInnerDirectoryName, fileName });
}
