import { EUseCaseResultKind } from "../../../../../src/application/useCaseResultKinds.ts";
import { expect, test, vi } from "vitest";
import type { TApplicationUseCases } from "../../../../../src/application/useCases.types.ts";
import { COMMAND_DEFINITIONS, ECommand } from "../../../../../src/composition/presentation/commandDefinitions.ts";
import executeUseCaseHandling from "../../../../../src/composition/presentation/utils/executeUseCaseHandling.ts";

const handling = COMMAND_DEFINITIONS[ECommand.LFG_KICK].handling;

export const cases = [
    {
        name: "returns the composed use case result directly without a result mapper",
        input: { interaction: { guildId: "guild", user: { id: "owner" } }, options: { player: { id: "player" } } },
        expected: { kind: EUseCaseResultKind.LFG_NOT_ROOM_OWNER },
    },
] as const;

test.each(cases)("$name", async (entry) => {
    const kickPlayerFromOwnedRoom = vi.fn().mockResolvedValue(entry.expected);
    const useCases = { lfg: { kickPlayerFromOwnedRoom } } as unknown as TApplicationUseCases;
    const input = entry.input as unknown as Parameters<typeof handling.argumentMapper>[0];

    expect(await executeUseCaseHandling({ handling, input, useCases })).toBe(entry.expected);
    expect(kickPlayerFromOwnedRoom).toHaveBeenCalledExactlyOnceWith({
        guildId: "guild",
        owner: { id: "owner" },
        target: { id: "player" },
    });
});
