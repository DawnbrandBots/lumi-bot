import type { EntityManager } from "@mikro-orm/sqlite";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { SEARCH_MAX_INPUT_LENGTH } from "../../../src/application/search/constants.ts";
import { ESearchResultKind } from "../../../src/application/search/types.ts";
import { resolveSearchInput } from "../../../src/application/search/useCases/resolveSearchInput.ts";
import { createSearchEngine } from "../../../src/composition/infrastructure/search.ts";
import type { TSearchIndexEntry } from "../../../src/domain/search/types.ts";
import { getGameDataEntityForSearchResult } from "../../../src/infrastructure/persistence/mikroOrm/queries/getGameDataEntityForSearchResult.ts";
import type { ISearchEngine } from "../../../src/infrastructure/search/types.ts";
import { getBestSearchIndexEntry } from "../../../src/infrastructure/search/queries/getBestSearchIndexEntry.ts";
import { initTestGameOrm } from "../../utils/orm.ts";
import { NO_SEARCH_RESULT_INPUT } from "./constants.ts";

let orm: Awaited<ReturnType<typeof initTestGameOrm>>;
let em: EntityManager;
let searchEngine: ISearchEngine<TSearchIndexEntry>;

let queries: Parameters<typeof resolveSearchInput>[0]["queries"];

beforeAll(async () => {
    orm = await initTestGameOrm();
    em = orm.em.fork();
    searchEngine = await createSearchEngine({ em });
    queries = {
        search: {
            getBestSearchIndexEntry: (input) => getBestSearchIndexEntry({ searchEngine }, input),
            getEntityByKindAndId: (arg) => getGameDataEntityForSearchResult({ em }, arg),
        },
    };
});

afterAll(async () => {
    await orm.close();
});

describe(resolveSearchInput.name, () => {
    test("no result", async () => {
        const result = await resolveSearchInput({ queries }, NO_SEARCH_RESULT_INPUT);

        expect(result).toEqual({
            kind: ESearchResultKind.NO_RESULT,
        });
    });

    test("missing from database", async () => {
        const missingSearchItem: TSearchIndexEntry = {
            id: "MISSING_ID",
            kind: "weapon",
            name: "Missing Weapon",
            aliases: ["Missing Weapon"],
        };
        const result = await resolveSearchInput(
            {
                queries: {
                    search: {
                        ...queries.search,
                        getBestSearchIndexEntry: () => missingSearchItem,
                    },
                },
            },
            "Missing Weapon",
        );

        expect(result).toEqual({
            kind: ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB,
            value: {
                kind: missingSearchItem.kind,
                id: missingSearchItem.id,
            },
        });
    });

    test("input too long", async () => {
        const dependencies = {
            queries: {
                search: {
                    getBestSearchIndexEntry: vi.fn(),
                    getEntityByKindAndId: vi.fn(),
                },
            },
        };
        const result = await resolveSearchInput(dependencies, "x".repeat(SEARCH_MAX_INPUT_LENGTH + 1));

        expect(result).toEqual({
            kind: ESearchResultKind.INPUT_TOO_LONG,
        });
        expect(dependencies.queries.search.getBestSearchIndexEntry).not.toHaveBeenCalled();
        expect(dependencies.queries.search.getEntityByKindAndId).not.toHaveBeenCalled();
    });

    test("success", async () => {
        const input = "Royal Sword";
        const searchItem = searchEngine.searchOne(input);
        expect(searchItem).toBeDefined();

        const result = await resolveSearchInput({ queries }, input);

        expect(result).toMatchObject({
            kind: ESearchResultKind.SUCCESS,
            value: {
                searchItem,
                entity: {
                    id: searchItem?.id,
                },
            },
        });
    });
});
