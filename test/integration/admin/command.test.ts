import { ChannelType, MessageFlags, PermissionFlagsBits } from "discord.js";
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
import { getInteractionFixture } from "../../utils/interaction.ts";

const GUILD_ID = "guild-1";
const CHANNEL_ID = "channel-1";
const ROLE_ID = "role-1";

function getAdminInteractionFixture({
    guildId = GUILD_ID,
    canManageGuild = true,
}: {
    readonly guildId?: string | null;
    readonly canManageGuild?: boolean;
} = {}) {
    return {
        ...getInteractionFixture(guildId),
        memberPermissions: { has: vi.fn().mockReturnValue(canManageGuild) },
        followUp: vi.fn(),
    };
}

describe("admin command", () => {
    test.each([
        { inGuild: false, canManageGuild: true, title: "Admin unavailable" },
        { inGuild: true, canManageGuild: false, title: "Missing permission" },
    ])("rejects interactions with $title", async (arg) => {
        const interaction = getAdminInteractionFixture({
            guildId: arg.inGuild ? GUILD_ID : null,
            canManageGuild: arg.canManageGuild,
        });
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>();

        await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ title: arg.title })],
            }),
        );
        expect(getGuildConfig).not.toHaveBeenCalled();
    });

    test("handles lfg channel", async () => {
        const setLfgChannel = vi.fn<TAdminUseCases["setLfgChannel"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_CHANNEL_SET,
            value: { channel: CHANNEL_ID },
        });

        const interaction = {
            ...getAdminInteractionFixture(),
            options: {
                getString: vi.fn().mockReturnValue("set"),
                getChannel: vi.fn().mockReturnValue({ id: CHANNEL_ID, type: ChannelType.GuildText }),
            },
        };

        await COMMANDS.admin.lfg.channel(
            { useCases: { admin: { clearLfgChannel: vi.fn(), getGuildConfig: vi.fn(), setLfgChannel } } },
            interaction,
        );

        expect(setLfgChannel).toHaveBeenCalledWith({ guildId: GUILD_ID, channelId: CHANNEL_ID });
        expect(interaction.options.getString).toHaveBeenCalledWith(ADMIN_ACTION_OPTION_NAME, false);
        expect(interaction.options.getChannel).toHaveBeenCalledWith(ADMIN_CHANNEL_OPTION_NAME, false);
        expect(interaction.memberPermissions.has).toHaveBeenCalledWith(PermissionFlagsBits.ManageGuild);
        expect(interaction.reply).toHaveBeenCalledWith(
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

        const interaction = {
            ...getAdminInteractionFixture(),
            options: {
                getString: vi.fn().mockReturnValue("add"),
                getRole: vi.fn().mockReturnValue({ id: ROLE_ID }),
            },
        };

        await COMMANDS.admin.lfg.role(
            { useCases: { admin: { addLfgRole, getGuildConfig: vi.fn(), removeLfgRole: vi.fn() } } },
            interaction,
        );

        expect(addLfgRole).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });
        expect(interaction.options.getString).toHaveBeenCalledWith(ADMIN_ACTION_OPTION_NAME, false);
        expect(interaction.options.getRole).toHaveBeenCalledWith(ADMIN_ROLE_OPTION_NAME, false);
        expect(interaction.memberPermissions.has).toHaveBeenCalledWith(PermissionFlagsBits.ManageGuild);
        expect(interaction.reply).toHaveBeenCalledWith(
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

        const interaction = {
            ...getAdminInteractionFixture(),
            options: {
                getString: vi.fn().mockReturnValue("set"),
                getInteger: vi.fn().mockReturnValue(45),
            },
        };

        await COMMANDS.admin.lfg["role-ping-cooldown"](
            {
                useCases: {
                    admin: { clearLfgRolePingCooldown: vi.fn(), getGuildConfig: vi.fn(), setLfgRolePingCooldown },
                },
            },
            interaction,
        );

        expect(setLfgRolePingCooldown).toHaveBeenCalledWith({ guildId: GUILD_ID, minutes: 45 });
        expect(interaction.options.getString).toHaveBeenCalledWith(ADMIN_ACTION_OPTION_NAME, false);
        expect(interaction.options.getInteger).toHaveBeenCalledWith(ADMIN_MINUTES_OPTION_NAME, false);
        expect(interaction.memberPermissions.has).toHaveBeenCalledWith(PermissionFlagsBits.ManageGuild);
        expect(interaction.reply).toHaveBeenCalledWith(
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

        const interaction = getAdminInteractionFixture();

        await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(getGuildConfig).toHaveBeenCalledWith({ guildId: GUILD_ID });
        expect(interaction.memberPermissions.has).toHaveBeenCalledWith(PermissionFlagsBits.ManageGuild);
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                embeds: [expect.objectContaining({ fields: expect.any(Array) })],
            }),
        );
    });
});
