import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { expect, test, vi } from "vitest";
import { COMMAND_DEFINITIONS, ECommand } from "../../../../src/composition/presentation/commandDefinitions.ts";
import compileUseCaseCommand from "../../../../src/composition/presentation/compileUseCaseCommand.ts";

const config = COMMAND_DEFINITIONS[ECommand.LFG_KICK];

export const cases = [
    {
        name: "can adapt a use-case result using the command input",
        input: { result: { kind: EUseCaseResultKind.LFG_NOT_ROOM_OWNER }, targetId: "target" },
        expected: { kind: EUseCaseResultKind.LFG_NOT_ROOM_OWNER, targetId: "target" },
    },
] as const;

test.each(cases)("$name", async (entry) => {
    const run = compileUseCaseCommand({
        ...config,
        handling: {
            ...config.handling,
            resultMapper: (arg) => ({ kind: arg.result.kind, targetId: arg.input.options.player.id }),
        },
    });
    const kickPlayerFromOwnedRoom = vi.fn().mockResolvedValue(entry.input.result);
    const dependencies = { useCases: { lfg: { kickPlayerFromOwnedRoom } } } as unknown as Parameters<typeof run>[0];
    const input = {
        interaction: { guildId: "guild", user: { id: "owner" } },
        options: { player: { id: entry.input.targetId } },
    } as unknown as Parameters<typeof run>[1];

    expect(await run(dependencies, input)).toEqual(entry.expected);
});
