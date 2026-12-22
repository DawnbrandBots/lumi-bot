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
        expect(replies).toMatchSnapshot();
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
        expect({ replies, announcements: send.mock.calls }).toMatchSnapshot();
    });
});
