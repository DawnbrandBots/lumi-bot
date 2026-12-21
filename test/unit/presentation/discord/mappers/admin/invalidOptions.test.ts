import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";

export const cases = [
    {
        name: "maps invalid options",
        input: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
    },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.INVALID_OPTIONS](input)).toMatchSnapshot();
});
