import { expect, test } from "vitest";
import formatDiscipleSpellUnlock from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/formatDiscipleSpellUnlock.ts";
import { SPELL } from "../../../../spell.fixtures.ts";

test("describes a spell without a disciple", () => {
    expect(formatDiscipleSpellUnlock(SPELL)).toBe("_Spell not associated to any disciple_");
});
