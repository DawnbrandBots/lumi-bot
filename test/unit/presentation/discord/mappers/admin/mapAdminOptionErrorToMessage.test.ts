import { describe, expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/outcome.types.ts";
import { EAdminResultKind } from "../../../../../../src/application/admin/types.ts";
import applicationResult from "../../../../../../src/presentation/discord/mappers/admin/mapAdminCommandOutcomeToMessage/applicationResult.ts";
import invalidOptions from "../../../../../../src/presentation/discord/mappers/admin/mapAdminCommandOutcomeToMessage/invalidOptions.ts";
import missingValue from "../../../../../../src/presentation/discord/mappers/admin/mapAdminCommandOutcomeToMessage/missingValue.ts";

describe("admin option error messages", () => {
    test.each(["channel", "role"] as const)("maps missing value: Missing %s", (value) => {
        expect(missingValue({ kind: EAdminCommandResultKind.MISSING_VALUE, value })).toMatchSnapshot();
    });

    test("maps invalid options", () => {
        expect(invalidOptions()).toMatchSnapshot();
    });

    test("maps invalid role options", () => {
        expect(invalidOptions()).toMatchSnapshot();
    });

    test("maps everyone role error", () => {
        expect(
            applicationResult({
                kind: EAdminCommandResultKind.APPLICATION_RESULT,
                result: { kind: EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE },
            }),
        ).toMatchSnapshot();
    });
});
