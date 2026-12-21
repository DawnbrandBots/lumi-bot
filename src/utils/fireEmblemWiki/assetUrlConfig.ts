export default interface AssetUrlConfig {
    entityNameNormalizer: (entityName: string) => string;
    fileNameFormatter: (normalizedEntityName: string) => string;
}
