import { ChannelType, MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

const CHANNEL_ID = "channel-1";

describe("/admin lfg channel", () => {
    test("handles lfg channel", async () => {
        const setLfgChannel = vi.fn<TAdminUseCases["setLfgChannel"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_CHANNEL_SET,
            value: { channel: CHANNEL_ID },
        });
        const { interaction } = getInteractionFixture({
            action: "set",
            channel: { id: CHANNEL_ID, type: ChannelType.GuildText },
        });

        const replies = await COMMANDS.admin.lfg.channel(
            { useCases: { admin: { clearLfgChannel: vi.fn(), getGuildConfig: vi.fn(), setLfgChannel } } },
            interaction,
        );

        expect(setLfgChannel).toHaveBeenCalledWith({ guildId: GUILD_ID, channelId: CHANNEL_ID });
        expect(replies).toEqual([
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(CHANNEL_ID),
                    }),
                ],
            }),
        ]);
    });
});
