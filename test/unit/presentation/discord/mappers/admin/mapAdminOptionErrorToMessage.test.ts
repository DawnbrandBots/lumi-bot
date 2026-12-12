import { EUseCaseResultKind } from "../../../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/outcome.types.ts";
import admin from "../../../../../../src/presentation/discord/mappers/admin.ts";

describe("admin option error messages", () => {
    test.each(["channel", "role"] as const)("maps missing value: Missing %s", (value) => {
        expect(admin({ kind: EAdminCommandResultKind.MISSING_VALUE, value })).toMatchSnapshot();
    });

    test("maps invalid options", () => {
        expect(admin({ kind: EAdminCommandResultKind.INVALID_OPTIONS })).toMatchSnapshot();
    });

    test("maps invalid role options", () => {
        expect(admin({ kind: EAdminCommandResultKind.INVALID_OPTIONS })).toMatchSnapshot();
    });

    test("maps everyone role error", () => {
        expect(
            admin({
                kind: EAdminCommandResultKind.APPLICATION_RESULT,
                result: { kind: EUseCaseResultKind.LFG_ROLE_CANNOT_BE_EVERYONE },
            }),
        ).toMatchSnapshot();
    });
});
