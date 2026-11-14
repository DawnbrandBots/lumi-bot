import type { MessageComponentInteraction } from "discord.js";
import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../../src/application/admin/useCases.types.ts";
import { ELfgResultKind } from "../../../../../../src/application/lfg/types.ts";
import type { TLfgUseCases } from "../../../../../../src/application/lfg/useCases.types.ts";
import getComponentInteractionHandler from "../../../../../../src/composition/presentation/getComponentInteractionHandler.ts";
import { formatJoinButtonId } from "../../../../../../src/presentation/discord/commands/lfg/constants.ts";
import { handleComponentInteraction } from "../../../../../../src/presentation/discord/eventHandlers/interactions/component.ts";
import { getInteractionFixture } from "../../../../../utils/interaction.ts";

const GUILD_ID = "guild-id";
const ROOM_ID = "room-id";
const USER_ID = "user-id";

describe(handleComponentInteraction.name, () => {
    test("moves the player using the room id from a join button", async () => {
        const interaction = {
            ...getInteractionFixture(GUILD_ID),
            channelId: "channel-id",
            customId: formatJoinButtonId(ROOM_ID),
            isButton: () => true,
            user: { id: USER_ID },
        };
        const useCases = {
            admin: {
                getGuildConfig: vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
                    kind: EAdminResultKind.LFG_GET_CONFIG,
                    value: null,
                }),
            },
            lfg: {
                movePlayerToRoomById: vi.fn<TLfgUseCases["movePlayerToRoomById"]>().mockResolvedValue({
                    kind: ELfgResultKind.ROOM_NOT_FOUND,
                    value: {},
                }),
            },
        };

        await handleComponentInteraction({
            interaction: interaction as unknown as MessageComponentInteraction,
            getComponentInteractionHandler: getComponentInteractionHandler(useCases),
        });

        expect(useCases.lfg.movePlayerToRoomById).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roomId: ROOM_ID,
            user: { id: USER_ID },
        });
        expect(useCases.admin.getGuildConfig).toHaveBeenCalledWith({ guildId: GUILD_ID });
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                embeds: [expect.objectContaining({ description: "This room no longer exists." })],
                flags: [MessageFlags.Ephemeral],
            }),
        );
    });

    test("ignores unrelated component ids", async () => {
        const interaction = {
            ...getInteractionFixture(GUILD_ID),
            customId: "unrelated",
            isButton: () => true,
        };
        const useCases = {
            admin: { getGuildConfig: vi.fn() },
            lfg: { movePlayerToRoomById: vi.fn() },
        };

        await handleComponentInteraction({
            interaction: interaction as unknown as MessageComponentInteraction,
            getComponentInteractionHandler: getComponentInteractionHandler(useCases),
        });

        expect(useCases.lfg.movePlayerToRoomById).not.toHaveBeenCalled();
        expect(useCases.admin.getGuildConfig).not.toHaveBeenCalled();
        expect(interaction.reply).not.toHaveBeenCalled();
    });
});
