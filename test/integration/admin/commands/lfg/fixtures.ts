import type { ChannelType } from "discord.js";
import { PermissionFlagsBits, type ChatInputCommandInteraction } from "discord.js";
import { vi } from "vitest";
import {
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_CHANNEL_OPTION_NAME,
    ADMIN_MINUTES_OPTION_NAME,
    ADMIN_ROLE_OPTION_NAME,
} from "../../../../../src/presentation/discord/commands/admin/constants.ts";

export const GUILD_ID = "guild-1";

const REPLY = {};

export function getInteractionFixture({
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
