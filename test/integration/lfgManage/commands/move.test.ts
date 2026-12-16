import { MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_CONFIGS } from "../../../../src/composition/presentation/commands.ts";
import compileTestCommand from "../../commands/compileTestCommand.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import {
    GUILD_ID,
    ADMIN_ID,
    PLAYER_ID,
    ROOM_CODE,
    ROOM_ID,
    getInteractionFixture,
    getGuildConfigMock,
} from "./fixtures.ts";

const runCommand = compileTestCommand(COMMAND_CONFIGS[ECommandKind.LFG_MANAGE_MOVE]);

describe("/lfg-manage move", () => {
    test("handles move", async () => {
        const { interaction, reply } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const movePlayerToRoomByCode = vi.fn<TLfgUseCases["movePlayerToRoomByCode"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_JOINED,
            value: {
                userId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
            },
        });
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { movePlayerToRoomByCode } } }, interaction);
        expect(movePlayerToRoomByCode).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            user: { id: PLAYER_ID },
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
});
