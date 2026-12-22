import { MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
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

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_MANAGE_TRANSFER]);

describe("/lfg-manage transfer", () => {
    test("handles transfer", async () => {
        const { interaction, reply } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const transferRoomToPlayer = vi.fn<TLfgUseCases["transferRoomToPlayer"]>().mockResolvedValue({
            kind: ELfgResultKind.OWNERSHIP_TRANSFERRED,
            value: {
                userId: PLAYER_ID,
                targetId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
            },
        });
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { transferRoomToPlayer } } }, interaction);
        expect(transferRoomToPlayer).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            code: ROOM_CODE,
            target: { id: PLAYER_ID },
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
