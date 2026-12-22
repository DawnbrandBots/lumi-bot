import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import {
    GUILD_ID,
    USER_ID,
    ROOM_CODE,
    ROOM_ID,
    PUBLIC_CHANNEL_ID,
    OTHER_CHANNEL_ID,
    getInteractionFixture,
    getGuildConfigFixture,
} from "./fixtures.ts";

describe("/lfg ping-room", () => {
    test("does not ping when the LFG channel is not configured", async () => {
        const fixture = getGuildConfigFixture(null);
        const { interaction, send } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const pingCurrentRoom = vi.fn<TLfgUseCases["pingCurrentRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.LFG_CHANNEL_NOT_SET,
        });
        const replies = await COMMANDS.lfg["ping-room"](
            { useCases: { ...fixture, lfg: { pingCurrentRoom } } },
            interaction,
        );
        expect(replies).toEqual([
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: "No LFG channel configured in this server." })],
            }),
        ]);
        expect(send).not.toHaveBeenCalled();
    });

    test.each([PUBLIC_CHANNEL_ID, OTHER_CHANNEL_ID])("pings room players from %s", async (channelId) => {
        const fixture = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { interaction, send } = getInteractionFixture({ channelId });
        const pingCurrentRoom = vi.fn<TLfgUseCases["pingCurrentRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: {
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: USER_ID, playerIds: [USER_ID, "other-player"] },
            },
        });
        const replies = await COMMANDS.lfg["ping-room"](
            { useCases: { ...fixture, lfg: { pingCurrentRoom } } },
            interaction,
        );
        expect(pingCurrentRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            user: { id: USER_ID },
        });
        const publicMessage: unknown = channelId === PUBLIC_CHANNEL_ID ? replies[0] : send.mock.calls[0]?.[0];
        expect(replies).toHaveLength(1);
        expect(send).toHaveBeenCalledTimes(channelId === PUBLIC_CHANNEL_ID ? 0 : 1);
        expect(publicMessage).toEqual(
            expect.objectContaining({
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                content: expect.stringContaining("<@other-player>"),
                allowedMentions: { parse: [], users: [USER_ID, "other-player"] },
            }),
        );
    });
});
