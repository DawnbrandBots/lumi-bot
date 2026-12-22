import { MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import { formatJoinButtonId } from "../../../../src/presentation/discord/commands/lfg/constants.ts";
import {
    GUILD_ID,
    ADMIN_ID,
    PLAYER_ID,
    ROOM_CODE,
    ROOM_ID,
    PUBLIC_CHANNEL_ID,
    getInteractionFixture,
    getGuildConfigMock,
} from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_MANAGE_CREATE]);

describe("/lfg-manage create", () => {
    test("rejects non-guild interactions", async () => {
        const getGuildConfig = getGuildConfigMock(null);
        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        const { interaction, reply } = getInteractionFixture({ guildId: null });

        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ description: "`/lfg-manage` is only available in servers." })],
            }),
        );
        expect(getGuildConfig).not.toHaveBeenCalled();
        expect(createRoom).not.toHaveBeenCalled();
    });

    test("handles create", async () => {
        const { interaction, reply } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_CREATED,
            value: {
                userId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
            },
        });
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, interaction);
        expect(createRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            owner: { id: PLAYER_ID },
            code: ROOM_CODE,
        });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(userMention(ADMIN_ID)),
                    }),
                ],
            }),
        );
    });

    test("sends a public copy to the configured LFG channel", async () => {
        const getGuildConfig = getGuildConfigMock(PUBLIC_CHANNEL_ID);
        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_CREATED,
            value: {
                userId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
            },
        });
        const send = vi.fn().mockResolvedValue({});
        const { channelFetch, interaction, reply } = getInteractionFixture({ send });

        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { createRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send.mock.calls[0]?.[0]).toMatchObject({
            flags: [MessageFlags.IsComponentsV2],
            components: [
                {
                    components: [{ accessory: { custom_id: formatJoinButtonId(ROOM_ID) } }],
                },
            ],
        });
    });
});
