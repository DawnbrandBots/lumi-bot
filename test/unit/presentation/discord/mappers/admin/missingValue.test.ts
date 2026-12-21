import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";

export const cases = [
    {
        name: "maps missing channel",
        input: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "channel" },
    },
    {
        name: "maps missing role",
        input: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "role" },
    },
    {
        name: "maps missing minutes",
        input: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "minutes" },
    },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.MISSING_VALUE](input)).toMatchSnapshot();
});
