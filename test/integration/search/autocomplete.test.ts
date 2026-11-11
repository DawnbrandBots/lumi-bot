import type { EntityManager } from "@mikro-orm/sqlite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import generateSearchIndexEntries from "../../../src/application/search/generateSearchIndexEntries.ts";
import type { TSearchUseCases } from "../../../src/application/search/useCases.types.ts";
import { AUTOCOMPLETE } from "../../../src/composition/presentation/autocomplete.ts";
import type { TSearchIndexEntry } from "../../../src/domain/search/types.ts";
import { getEntitiesForGeneratingSearchAliases } from "../../../src/infrastructure/persistence/mikroOrm/queries/getEntitiesForGeneratingSearchAliases.ts";
import { FuseSearchEngine } from "../../../src/infrastructure/search/fuse/engine.ts";
import type { ISearchEngine } from "../../../src/infrastructure/search/types.ts";
import { initTestGameOrm } from "../../utils/orm.ts";
import { NO_SEARCH_RESULT_INPUT, SEARCH_RANKING_CASES, SEARCH_RANKING_KNOWN_FAILURE_CASES } from "./constants.ts";

let orm: Awaited<ReturnType<typeof initTestGameOrm>>;
let em: EntityManager;
let searchEngine: ISearchEngine<TSearchIndexEntry>;
let searchAutocomplete: (
    interaction: Parameters<typeof AUTOCOMPLETE.search.terms>[1],
) => ReturnType<typeof AUTOCOMPLETE.search.terms>;
const SEARCH_AUTOCOMPLETE_RESULTS_LIMIT = 5;

beforeAll(async () => {
    orm = await initTestGameOrm();
    em = orm.em.fork();
    searchEngine = new FuseSearchEngine<TSearchIndexEntry>({
        items: generateSearchIndexEntries(await getEntitiesForGeneratingSearchAliases({ em })),
    });
    const suggestSearchResults: TSearchUseCases["suggestSearchResults"] = (arg) =>
        searchEngine.search(arg.input, arg.limit);
    searchAutocomplete = (interaction) =>
        AUTOCOMPLETE.search.terms({ useCases: { search: { suggestSearchResults } } }, interaction);
});

afterAll(async () => {
    await orm.close();
});

describe("search autocomplete", () => {
    for (const { expectedName, inputs } of SEARCH_RANKING_CASES) {
        test.each(inputs)(`%s returns ${expectedName} as first choice`, async (input) => {
            expect((await searchAutocomplete({ options: { getFocused: () => input } }))[0]).toEqual({
                name: expectedName,
                value: expectedName,
            });
        });
    }

    for (const { expectedName, inputs } of SEARCH_RANKING_KNOWN_FAILURE_CASES) {
        test.fails.each(inputs)(`%s returns ${expectedName} as first choice`, async (input) => {
            expect((await searchAutocomplete({ options: { getFocused: () => input } }))[0]).toEqual({
                name: expectedName,
                value: expectedName,
            });
        });
    }

    test("returns an empty array on empty input", async () => {
        expect(await searchAutocomplete({ options: { getFocused: () => "" } })).toEqual([]);
    });

    test("returns an empty array when there is no result", async () => {
        expect(await searchAutocomplete({ options: { getFocused: () => NO_SEARCH_RESULT_INPUT } })).toEqual([]);
    });

    test(`returns at most ${SEARCH_AUTOCOMPLETE_RESULTS_LIMIT} choices mapped from item names`, async () => {
        const choices = await searchAutocomplete({ options: { getFocused: () => "Sword" } });

        expect(choices).toHaveLength(SEARCH_AUTOCOMPLETE_RESULTS_LIMIT);
    });
});
