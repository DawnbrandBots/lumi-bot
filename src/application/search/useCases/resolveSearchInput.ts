import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { SEARCH_MAX_INPUT_LENGTH } from "../constants.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const resolveSearchInput: TUseCases[EUseCase.SEARCH_RESOLVE_SEARCH_INPUT] = async function (
    dependencies,
    input,
) {
    if (input.length > SEARCH_MAX_INPUT_LENGTH) {
        return { kind: EUseCaseResultKind.SEARCH_INPUT_TOO_LONG };
    }

    const searchItem = await dependencies.queries.search.getBestSearchIndexEntry(input);

    if (!searchItem) {
        return { kind: EUseCaseResultKind.SEARCH_NO_RESULT };
    }

    const entity = await dependencies.queries.search.getEntityByKindAndId(searchItem);

    if (!entity) {
        return {
            kind: EUseCaseResultKind.SEARCH_FOUND_BY_ENGINE_BUT_NOT_BY_DB,
            value: { kind: searchItem.kind, id: searchItem.id },
        };
    }

    return {
        kind: EUseCaseResultKind.SEARCH_SUCCESS,
        value: { kind: searchItem.kind, entity, searchItem },
    };
};
