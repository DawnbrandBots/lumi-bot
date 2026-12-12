import { MessageFlags } from "discord.js";
import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../src/presentation/discord/commands/admin/outcome.types.ts";
import admin from "../../../../../src/presentation/discord/mappers/admin.ts";

export const cases = [
    {
        name: "formats invalid actions",
        input: { kind: EAdminCommandResultKind.INVALID_ACTION, actions: ["add", "remove"] },
        expected: "Action must be `add` or `remove`.",
    },
    {
        name: "formats missing values",
        input: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "minutes" },
        expected: "Missing minutes",
    },
] as const;

test.each(cases)("$name as a private reply", (entry) => {
    expect(admin(entry.input)).toMatchObject({
        embeds: [{ description: entry.expected }],
        flags: [MessageFlags.Ephemeral],
    });
});
