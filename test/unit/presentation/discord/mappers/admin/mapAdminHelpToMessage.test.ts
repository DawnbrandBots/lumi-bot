import { describe, expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/outcome.types.ts";
import admin from "../../../../../../src/presentation/discord/mappers/admin.ts";

describe("admin help messages", () => {
    test("maps LFG channel help", () => {
        expect(admin({ kind: EAdminCommandResultKind.CHANNEL_HELP, channel: null })).toMatchSnapshot();
    });

    test("maps LFG role ping cooldown help", () => {
        expect(admin({ kind: EAdminCommandResultKind.COOLDOWN_HELP, minutes: 45 })).toMatchSnapshot();
    });

    test("maps LFG role help", () => {
        expect(admin({ kind: EAdminCommandResultKind.ROLE_HELP, roles: [] })).toMatchSnapshot();
    });
});
