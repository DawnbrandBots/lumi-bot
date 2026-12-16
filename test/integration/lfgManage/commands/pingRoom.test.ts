import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_CONFIGS } from "../../../../src/composition/presentation/commands.ts";
import compileTestCommand from "../../commands/compileTestCommand.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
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

const runCommand = compileTestCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_PING_ROOM]);

describe("/lfg-manage ping-room", () => {
    test("does not ping when the LFG channel is not configured", async () => {
        const getGuildConfig = getGuildConfigMock(null);
        const pingRoom = vi.fn<TLfgUseCases["pingRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.LFG_CHANNEL_NOT_SET,
        });
        const { interaction, reply, send } = getInteractionFixture();
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } }, interaction);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: "No LFG channel configured in this server." })],
            }),
        );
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
        const { interaction, reply, send } = getInteractionFixture({ channelId });
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } }, interaction);
        const destination = channelId === PUBLIC_CHANNEL_ID ? reply : send;
        expect(destination).toHaveBeenCalledWith(
            expect.objectContaining({
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                content: expect.stringContaining("<@other-player>"),
                allowedMentions: { parse: [], users: [ADMIN_ID, "other-player"] },
            }),
        );
        expect(pingRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            code: ROOM_CODE,
        });
    });
});
