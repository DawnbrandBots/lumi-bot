import type { ChatInputCommandInteraction, InteractionResponse } from "discord.js";
import { ChannelType } from "discord.js";
import { vi } from "vitest";
import composeDiscord from "../../../../src/composition/infrastructure/composeDiscord.ts";
import { EAdminResultKind } from "../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../src/application/admin/useCases.types.ts";
import {
    LFG_CODE_OPTION_NAME,
    LFG_ROLE_OPTION_NAME,
} from "../../../../src/presentation/discord/commands/lfg/constants.ts";

export const GUILD_ID = "guild-1";

export const USER_ID = "user-1";

export const ROOM_CODE = "room";

export const ROOM_ID = "room-id";

export const PUBLIC_CHANNEL_ID = "public-channel";

export const OTHER_CHANNEL_ID = "other-channel";

export const ROLE_ID = "role-1";

const ROLE_NAME = "Raid";

const REPLY = {} as InteractionResponse<boolean>;

export function getInteractionFixture({
    channelId,
    send = vi.fn().mockResolvedValue({}),
    roleExists = true,
    channelExists = true,
    roleId = ROLE_ID,
    showResponse = false,
}: {
    readonly channelId: string;
    readonly send?: ReturnType<typeof vi.fn>;
    readonly roleExists?: boolean;
    readonly channelExists?: boolean;
    readonly roleId?: string;
    readonly showResponse?: boolean;
}) {
    const channelFetch = vi.fn(() =>
        Promise.resolve(channelExists ? { type: ChannelType.GuildText, guildId: GUILD_ID, send } : null),
    );
    const roleFetch = vi.fn(() => Promise.resolve(roleExists ? { id: roleId, name: ROLE_NAME } : null));
    const discord = composeDiscord({
        channels: { fetch: channelFetch },
        guilds: { fetch: () => Promise.resolve({ roles: { fetch: roleFetch } }) },
    } as unknown as Parameters<typeof composeDiscord>[0]);
    const reply = vi.fn().mockResolvedValue(REPLY);
    const interaction = {
        guildId: GUILD_ID,
        inGuild: vi.fn().mockReturnValue(true),
        channelId,
        user: { id: USER_ID },
        guild: {
            channels: {
                fetch: channelFetch,
            },
            roles: {
                fetch: roleFetch,
            },
        },
        options: {
            getString: vi.fn((name: string) => (name === LFG_CODE_OPTION_NAME ? ROOM_CODE : null)),
            getRole: vi.fn((name: string) => (name === LFG_ROLE_OPTION_NAME ? { id: roleId } : null)),
            getBoolean: vi.fn().mockReturnValue(showResponse),
        },
        reply,
    } as unknown as ChatInputCommandInteraction;
    return { channelFetch, discord, interaction, reply, roleFetch, send };
}

export function getGuildConfigFixture(channel: string | null, lfgRolePingCooldownMinutes: number | null = null) {
    return {
        admin: {
            getGuildConfig: vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
                kind: EAdminResultKind.LFG_GET_CONFIG,
                value: channel ? { lfgChannel: channel, lfgRolePingCooldownMinutes, lfgRoles: [] } : null,
            }),
        },
    };
}
