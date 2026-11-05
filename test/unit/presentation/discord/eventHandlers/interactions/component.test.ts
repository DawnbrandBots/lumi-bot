import type { MessageComponentInteraction } from "discord.js";
import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../../src/application/admin/types.ts";
import { ELfgResultKind } from "../../../../../../src/application/lfg/types.ts";
import { formatJoinButtonId } from "../../../../../../src/presentation/discord/commands/lfg/constants.ts";
import { handleComponentInteraction } from "../../../../../../src/presentation/discord/eventHandlers/interactions/component.ts";

const GUILD_ID = "guild-id";
const ROOM_ID = "room-id";
const USER_ID = "user-id";

function createFixture(customId: string = formatJoinButtonId(ROOM_ID)) {
    const interaction = {
        channelId: "channel-id",
        customId,
        guildId: GUILD_ID,
        inGuild: vi.fn().mockReturnValue(true),
        isButton: vi.fn().mockReturnValue(true),
        reply: vi.fn(),
        user: { id: USER_ID },
    };
    const movePlayerToRoomById = vi.fn().mockResolvedValue({
        kind: ELfgResultKind.ROOM_NOT_FOUND,
        value: {},
    });
    const getGuildConfig = vi.fn().mockResolvedValue({
        kind: EAdminResultKind.LFG_GET_CONFIG,
        value: null,
    });

    return {
        getGuildConfig,
        interaction,
        movePlayerToRoomById,
        args: {
            interaction: interaction as unknown as MessageComponentInteraction,
            useCases: { admin: { getGuildConfig }, lfg: { movePlayerToRoomById } },
        },
    };
}

describe(handleComponentInteraction.name, () => {
    test("moves the player using the room id from a join button", async () => {
        const fixture = createFixture();

        await handleComponentInteraction(fixture.args);

        expect(fixture.movePlayerToRoomById).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roomId: ROOM_ID,
            user: { id: USER_ID },
        });
        // TODO: I am not sure testing implementation is such a good idea
        expect(fixture.getGuildConfig).toHaveBeenCalledWith({ guildId: GUILD_ID });
        expect(fixture.interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                embeds: [expect.objectContaining({ description: "This room no longer exists." })],
                flags: [MessageFlags.Ephemeral],
            }),
        );
    });

    test("ignores unrelated component ids", async () => {
        const fixture = createFixture("unrelated");

        await handleComponentInteraction(fixture.args);

        expect(fixture.movePlayerToRoomById).not.toHaveBeenCalled();
        expect(fixture.interaction.reply).not.toHaveBeenCalled();
    });
});
