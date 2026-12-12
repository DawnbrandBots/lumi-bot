import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { expect, test, vi } from "vitest";
import { COMMAND_DEFINITIONS, ECommand } from "../../../../src/composition/presentation/commandDefinitions.ts";
import compileRoutingCommand from "../../../../src/composition/presentation/compileRoutingCommand.ts";
import { EAdminCommandResultKind } from "../../../../src/presentation/discord/commands/admin/outcome.types.ts";

export const cases = [
    {
        name: "clears a channel using only the guild ID",
        input: { action: "clear", channel: null },
        expected: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EUseCaseResultKind.LFG_CHANNEL_CLEARED },
        },
        clearCalls: [[{ guildId: "guild" }]],
    },
    {
        name: "returns the constant missing-channel outcome",
        input: { action: "set", channel: null },
        expected: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "channel" },
        clearCalls: [],
    },
] as const;

test.each(cases)("$name", async (entry) => {
    const run = compileRoutingCommand(COMMAND_DEFINITIONS[ECommand.ADMIN_LFG_CHANNEL]);
    const clearLfgChannel = vi.fn().mockResolvedValue({ kind: EUseCaseResultKind.LFG_CHANNEL_CLEARED });
    const dependencies = { useCases: { admin: { clearLfgChannel } } } as unknown as Parameters<typeof run>[0];
    const input = { interaction: { guildId: "guild" }, options: entry.input } as unknown as Parameters<typeof run>[1];

    expect(await run(dependencies, input)).toEqual(entry.expected);
    expect(clearLfgChannel.mock.calls).toEqual(entry.clearCalls);
});
