import type TReadonlyArgs from "../../../utils/TReadonlyArgs.ts";

type TSearchUseCaseArgs = TReadonlyArgs<{
    resolveSearchInput: string;
    suggestSearchResults: {
        input: string;
        limit?: number;
    };
}>;

export default TSearchUseCaseArgs;
