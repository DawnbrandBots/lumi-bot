import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";
import { ROLE_ID } from "./fixtures.ts";

export const cases = [
    {
        name: "maps LFG role help",
        input: { kind: EAdminCommandResultKind.ROLE_HELP, roles: [] },
    },
    { name: "shows configured roles", input: { kind: EAdminCommandResultKind.ROLE_HELP, roles: [ROLE_ID] } },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.ROLE_HELP](input)).toMatchSnapshot();
});
