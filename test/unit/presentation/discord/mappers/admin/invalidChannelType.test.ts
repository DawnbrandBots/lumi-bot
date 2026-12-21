import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";

export const cases = [
    {
        name: "maps an invalid channel type",
        input: { kind: EAdminCommandResultKind.INVALID_CHANNEL_TYPE },
    },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.INVALID_CHANNEL_TYPE](input)).toMatchSnapshot();
});
