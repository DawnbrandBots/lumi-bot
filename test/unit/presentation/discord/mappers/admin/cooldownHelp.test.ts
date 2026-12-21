import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";

export const cases = [
    {
        name: "maps LFG role ping cooldown help",
        input: { kind: EAdminCommandResultKind.COOLDOWN_HELP, minutes: 45 },
    },
    { name: "shows the unset cooldown", input: { kind: EAdminCommandResultKind.COOLDOWN_HELP, minutes: null } },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.COOLDOWN_HELP](input)).toMatchSnapshot();
});
