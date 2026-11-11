type TSearchUseCaseArgs = {
    readonly resolveSearchInput: string;
    readonly suggestSearchResults: {
        readonly input: string;
        readonly limit?: number;
    };
};

export default TSearchUseCaseArgs;
