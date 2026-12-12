import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const suggestSearchResults: TUseCases[EUseCase.SEARCH_SUGGEST_SEARCH_RESULTS] = async (dependencies, arg) => ({
    kind: EUseCaseResultKind.SEARCH_SUGGESTIONS,
    value: await dependencies.queries.search.getSearchIndexEntries(arg),
});
