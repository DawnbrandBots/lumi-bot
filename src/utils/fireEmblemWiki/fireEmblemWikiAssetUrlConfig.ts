export default interface FireEmblemWikiAssetUrlConfig {
    entityNameNormalizer: (entityName: string) => string;
    fileNameFormatter: (normalizedEntityName: string) => string;
}
