import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";

export const cases = [
    {
        name: "lists channel actions",
        input: { kind: EAdminCommandResultKind.INVALID_ACTION, actions: ["set", "clear"] },
    },
    {
        name: "lists role actions",
        input: { kind: EAdminCommandResultKind.INVALID_ACTION, actions: ["add", "remove"] },
    },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.INVALID_ACTION](input)).toMatchSnapshot();
});
