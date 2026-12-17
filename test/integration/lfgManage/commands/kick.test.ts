import { ApplicationCommandOptionType, MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { lfgManageCommandCommandRegistrationData } from "../../../../src/presentation/discord/commandRegistrationData/lfgManage.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import { ELfgPlayerRemovalKind } from "../../../../src/domain/lfg/models/playerRemoval.types.ts";
import {
    LFG_CODE_OPTION_NAME,
    LFG_PLAYER_OPTION_NAME,
} from "../../../../src/presentation/discord/commands/lfg/constants.ts";
import { LFG_MANAGE_KICK_SUBCOMMAND_NAME } from "../../../../src/presentation/discord/commands/lfgManage/constants.ts";
import {
    GUILD_ID,
    ADMIN_ID,
    PLAYER_ID,
    ROOM_CODE,
    ROOM_ID,
    getInteractionFixture,
    getGuildConfigMock,
} from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_MANAGE_KICK]);

describe("/lfg-manage kick", () => {
    test("registers kick with only a player option", () => {
        const kick = lfgManageCommandCommandRegistrationData.options.find(
            (option) => option.name === LFG_MANAGE_KICK_SUBCOMMAND_NAME,
        );
        expect(kick?.options).toStrictEqual([
            {
                type: ApplicationCommandOptionType.User,
                name: LFG_PLAYER_OPTION_NAME,
                description: "Player to kick.",
                required: true,
            },
        ]);
    });

    test("reports when the player selected for kick has no room", async () => {
        const kickPlayerFromRoom = vi.fn<TLfgUseCases["kickPlayerFromRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.TARGET_USER_NOT_IN_ANY_ROOM,
            value: { targetId: PLAYER_ID },
        });
        const { interaction, reply } = getInteractionFixture();

        await runCommand(
            { useCases: { admin: { getGuildConfig: getGuildConfigMock() }, lfg: { kickPlayerFromRoom } } },
            interaction,
        );

        expect(interaction.options.getString).not.toHaveBeenCalledWith(LFG_CODE_OPTION_NAME, true);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: `${userMention(PLAYER_ID)} is not in a room.` })],
            }),
        );
    });

    test("handles kick", async () => {
        const { interaction, reply } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const kickPlayerFromRoom = vi.fn<TLfgUseCases["kickPlayerFromRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.PLAYER_KICKED,
            value: {
                userId: PLAYER_ID,
                targetId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [] },
                removalResult: { kind: ELfgPlayerRemovalKind.ROOM_DELETED },
            },
        });
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { kickPlayerFromRoom } } }, interaction);
        expect(kickPlayerFromRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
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
