export default interface AssetUrlConfig<EntityInput = string> {
    entityNameNormalizer: (entityName: EntityInput) => string;
    fileNameFormatter: (normalizedEntityName: string) => string;
}
