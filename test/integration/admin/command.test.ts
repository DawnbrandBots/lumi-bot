import { ChannelType, MessageFlags, PermissionFlagsBits, type ChatInputCommandInteraction } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../src/application/admin/useCases.types.ts";
import { COMMANDS } from "../../../src/composition/presentation/commands.ts";
import {
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_CHANNEL_OPTION_NAME,
    ADMIN_MINUTES_OPTION_NAME,
    ADMIN_ROLE_OPTION_NAME,
} from "../../../src/presentation/discord/commands/admin/constants.ts";

const GUILD_ID = "guild-1";
const CHANNEL_ID = "channel-1";
const ROLE_ID = "role-1";
const REPLY = {};

function getInteractionFixture({
    canManageGuild = true,
    inGuild = true,
    action = null,
    channel = null,
    minutes = null,
    role = null,
}: {
    readonly canManageGuild?: boolean;
    readonly inGuild?: boolean;
    readonly action?: string | null;
    readonly channel?: { id: string; type: ChannelType } | null;
    readonly minutes?: number | null;
    readonly role?: { id: string } | null;
} = {}) {
    const reply = vi.fn().mockResolvedValue(REPLY);
    const interaction = {
        guildId: GUILD_ID,
        inGuild: vi.fn().mockReturnValue(inGuild),
        memberPermissions: {
            has: vi.fn((permission) => permission === PermissionFlagsBits.ManageGuild && canManageGuild),
        },
        options: {
            getString: vi.fn((name: string) => (name === ADMIN_ACTION_OPTION_NAME ? action : null)),
            getChannel: vi.fn((name: string) => (name === ADMIN_CHANNEL_OPTION_NAME ? channel : null)),
            getInteger: vi.fn((name: string) => (name === ADMIN_MINUTES_OPTION_NAME ? minutes : null)),
            getRole: vi.fn((name: string) => (name === ADMIN_ROLE_OPTION_NAME ? role : null)),
        },
        reply,
    } as unknown as ChatInputCommandInteraction;
    return { interaction, reply };
}

describe("admin command", () => {
    test.each([
        { inGuild: false, canManageGuild: true, title: "Admin unavailable" },
        { inGuild: true, canManageGuild: false, title: "Missing permission" },
    ])("rejects interactions with $title", async ({ inGuild, canManageGuild, title }) => {
        const { interaction, reply } = getInteractionFixture({ inGuild, canManageGuild });
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>();

        await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ title })],
            }),
        );
        expect(getGuildConfig).not.toHaveBeenCalled();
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

        await COMMANDS.admin.lfg.channel(
            { useCases: { admin: { clearLfgChannel: vi.fn(), getGuildConfig: vi.fn(), setLfgChannel } } },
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

    test("handles lfg role", async () => {
        const addLfgRole = vi.fn<TAdminUseCases["addLfgRole"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_ROLE_ADDED,
            value: { role: ROLE_ID },
        });
        const { interaction, reply } = getInteractionFixture({
            action: "add",
            role: { id: ROLE_ID },
        });

        await COMMANDS.admin.lfg.role(
            { useCases: { admin: { addLfgRole, getGuildConfig: vi.fn(), removeLfgRole: vi.fn() } } },
            interaction,
        );

        expect(addLfgRole).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(ROLE_ID),
                    }),
                ],
            }),
        );
    });

    test("handles lfg role ping cooldown", async () => {
        const setLfgRolePingCooldown = vi.fn<TAdminUseCases["setLfgRolePingCooldown"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET,
            value: { minutes: 45 },
        });
        const { interaction, reply } = getInteractionFixture({
            action: "set",
            minutes: 45,
        });

        await COMMANDS.admin.lfg["role-ping-cooldown"](
            {
                useCases: {
                    admin: { clearLfgRolePingCooldown: vi.fn(), getGuildConfig: vi.fn(), setLfgRolePingCooldown },
                },
            },
            interaction,
        );

        expect(setLfgRolePingCooldown).toHaveBeenCalledWith({ guildId: GUILD_ID, minutes: 45 });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining("45 minutes"),
                    }),
                ],
            }),
        );
    });

    test("handles lfg show", async () => {
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_GET_CONFIG,
            value: null,
        });
        const { interaction, reply } = getInteractionFixture();

        await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(getGuildConfig).toHaveBeenCalledWith({ guildId: GUILD_ID });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                embeds: [expect.objectContaining({ fields: expect.any(Array) })],
            }),
        );
    });
});
