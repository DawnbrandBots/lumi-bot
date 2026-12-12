import { EUseCaseResultKind } from "../../../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import mapSearchResultToMessages from "../../../../../../src/presentation/discord/mappers/search.ts";
import { MUSIC_SEARCH_SUCCESS_VALUE } from "./root.fixtures.ts";

describe(mapSearchResultToMessages.name, () => {
    test.each([
        [
            EUseCaseResultKind.SEARCH_SUCCESS,
            {
                kind: EUseCaseResultKind.SEARCH_SUCCESS,
                value: MUSIC_SEARCH_SUCCESS_VALUE,
            },
        ],
        [
            EUseCaseResultKind.SEARCH_INPUT_TOO_LONG,
            {
                kind: EUseCaseResultKind.SEARCH_INPUT_TOO_LONG,
            },
        ],
        [
            EUseCaseResultKind.SEARCH_NO_RESULT,
            {
                kind: EUseCaseResultKind.SEARCH_NO_RESULT,
            },
        ],
        [
            EUseCaseResultKind.SEARCH_FOUND_BY_ENGINE_BUT_NOT_BY_DB,
            {
                kind: EUseCaseResultKind.SEARCH_FOUND_BY_ENGINE_BUT_NOT_BY_DB,
                value: {
                    kind: "weapon",
                    id: "MISSING_WEAPON",
                },
            },
        ],
    ] as const)("%s", (_, result) => {
        expect(mapSearchResultToMessages(result)).toMatchSnapshot();
    });
});
