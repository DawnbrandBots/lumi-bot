import { MessageFlags } from "discord.js";
import { expect, test } from "vitest";
import withVisibility from "../../../../../src/presentation/discord/responsePlans/withVisibility.ts";

export const cases = [
    {
        name: "removes Ephemeral and preserves Components V2",
        input: { message: { flags: [MessageFlags.Ephemeral, MessageFlags.IsComponentsV2] }, ephemeral: false },
        expected: { flags: MessageFlags.IsComponentsV2 },
    },
    {
        name: "adds Ephemeral and preserves existing flags",
        input: { message: { flags: MessageFlags.SuppressEmbeds }, ephemeral: true },
        expected: { flags: [MessageFlags.SuppressEmbeds, MessageFlags.Ephemeral] },
    },
] as const;

test.each(cases)("$name", (entry) => {
    expect(withVisibility(entry.input)).toEqual(entry.expected);
});
