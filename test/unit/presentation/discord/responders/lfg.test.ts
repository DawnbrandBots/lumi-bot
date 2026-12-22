import { MessageFlags } from "discord.js";
import { expect, test } from "vitest";
import { ELfgResultKind } from "../../../../../src/application/lfg/types.ts";
import type { TGuildCommandInteraction } from "../../../../../src/presentation/discord/commands/types.ts";
import { createNegativeMessage } from "../../../../../src/presentation/discord/message.ts";
import { lfgResponder } from "../../../../../src/presentation/discord/responders/lfg.ts";

const roomNotFound = createNegativeMessage({ embed: { description: "This room no longer exists." } });

export const cases = [
    {
        name: "marks the reply ephemeral by default",
        input: false,
        expected: { ...roomNotFound, flags: [MessageFlags.Ephemeral] },
    },
    { name: "shows the reply publicly when requested", input: true, expected: roomNotFound },
];

test.each(cases)("$name", ({ input, expected }) => {
    const interaction = {
        channelId: "channel-id",
        options: { getBoolean: () => input },
        user: { id: "user-id" },
    } as unknown as TGuildCommandInteraction;

    expect(
        lfgResponder({ guildConfig: null, interaction, result: { kind: ELfgResultKind.ROOM_NOT_FOUND, value: {} } }),
    ).toStrictEqual(expected);
});
