import { ChannelType, MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMAND_HANDLERS } from "../../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../../src/composition/presentation/commands/kinds.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.ADMIN_CHANNEL]);

const CHANNEL_ID = "channel-1";

export const cases = [
    { name: "requires a channel for set", input: { action: "set" }, expected: "Missing channel" },
    {
        name: "rejects a voice channel",
        input: { action: "set", channel: { id: CHANNEL_ID, type: ChannelType.GuildVoice } },
        expected: "Only guild text channels can be used as the LFG public channel.",
    },
] as const;

describe("/admin lfg channel", () => {
    test.each(cases)("$name without calling a mutation use case", async ({ input, expected }) => {
        const { interaction, reply } = getInteractionFixture(input);

        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_GET_CONFIG,
            value: null,
        });
        await runCommand({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(reply).toHaveBeenCalledExactlyOnceWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: expected })],
            }),
        );
    });

    test("handles lfg channel", async () => {
        const setLfgChannel = vi.fn<TAdminUseCases["setLfgChannel"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_CHANNEL_SET,
            value: { channel: CHANNEL_ID },
        });
        const { interaction, reply } = getInteractionFixture({
            action: "set",
            channel: { id: CHANNEL_ID, type: ChannelType.GuildText },
        });

        await runCommand(
            {
                useCases: {
                    admin: {
                        clearLfgChannel: vi.fn(),
                        getGuildConfig: vi
                            .fn<TAdminUseCases["getGuildConfig"]>()
                            .mockResolvedValue({ kind: EAdminResultKind.LFG_GET_CONFIG, value: null }),
                        setLfgChannel,
                    },
                },
            },
            interaction,
        );

        expect(setLfgChannel).toHaveBeenCalledWith({ guildId: GUILD_ID, channelId: CHANNEL_ID });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(CHANNEL_ID),
                    }),
                ],
            }),
        );
    });
});
