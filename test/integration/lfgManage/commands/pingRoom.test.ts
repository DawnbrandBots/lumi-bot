import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import {
    GUILD_ID,
    ADMIN_ID,
    ROOM_CODE,
    ROOM_ID,
    PUBLIC_CHANNEL_ID,
    OTHER_CHANNEL_ID,
    getInteractionFixture,
    getGuildConfigMock,
} from "./fixtures.ts";

describe("/lfg-manage ping-room", () => {
    test("does not ping when the LFG channel is not configured", async () => {
        const getGuildConfig = getGuildConfigMock(null);
        const pingRoom = vi.fn<TLfgUseCases["pingRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.LFG_CHANNEL_NOT_SET,
        });
        const { interaction, send } = getInteractionFixture();
        const replies = await COMMANDS["lfg-manage"]["ping-room"](
            { useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } },
            interaction,
        );
        expect(replies).toMatchSnapshot();
        expect(send).not.toHaveBeenCalled();
    });

    test.each([PUBLIC_CHANNEL_ID, OTHER_CHANNEL_ID])("pings room players from %s", async (channelId) => {
        const getGuildConfig = getGuildConfigMock(PUBLIC_CHANNEL_ID);
        const pingRoom = vi.fn<TLfgUseCases["pingRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: {
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: ADMIN_ID, playerIds: [ADMIN_ID, "other-player"] },
            },
        });
        const { interaction, send } = getInteractionFixture({ channelId });
        const replies = await COMMANDS["lfg-manage"]["ping-room"](
            { useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } },
            interaction,
        );
        expect({ replies, announcements: send.mock.calls }).toMatchSnapshot();
        expect(pingRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            code: ROOM_CODE,
        });
    });
});
