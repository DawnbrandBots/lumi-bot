import type { MaybePromise } from "../../../utils/types.ts";
import type TSearchUseCaseResults from "./useCases/results.ts";
import type TSearchUseCaseArgs from "./useCases/args.ts";

type TSearchUseCases = {
    readonly resolveSearchInput: (
        arg: TSearchUseCaseArgs["resolveSearchInput"],
    ) => Promise<TSearchUseCaseResults["resolveSearchInput"]>;
    readonly suggestSearchResults: (
        arg: TSearchUseCaseArgs["suggestSearchResults"],
    ) => MaybePromise<TSearchUseCaseResults["suggestSearchResults"]>;
};

export default TSearchUseCases;
