import { describe, expect, test } from "vitest";
import getDiscipleBaseStatsTable from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/disciple/getDiscipleBaseStatsTable.ts";

describe(getDiscipleBaseStatsTable.name, () => {
    test("returns stats for level 1 and the relevant levels", () => {
        const discipleStats = {
            getHp: (arg) => arg.level * 10,
            getAtk: (arg) => arg.level * 5,
        } satisfies Parameters<typeof getDiscipleBaseStatsTable>[0];

        expect(getDiscipleBaseStatsTable(discipleStats)).toEqual([
            ["Level", 1, 8, 9, 10, 11],
            ["HP", 10, 80, 90, 100, 110],
            ["Atk", 5, 40, 45, 50, 55],
        ]);
    });
});
