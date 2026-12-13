import { ChannelType, type ChatInputCommandInteraction, type InteractionResponse } from "discord.js";
import { vi } from "vitest";
import { EAdminResultKind } from "../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../src/application/admin/useCases.types.ts";
import {
    LFG_CODE_OPTION_NAME,
    LFG_NEW_CODE_OPTION_NAME,
    LFG_PLAYER_OPTION_NAME,
} from "../../../../src/presentation/discord/commands/lfg/constants.ts";
import {
    LFG_MANAGE_FIRST_PLAYER_OPTION_NAME,
    LFG_MANAGE_SECOND_PLAYER_OPTION_NAME,
} from "../../../../src/presentation/discord/commands/lfgManage/constants.ts";

export const GUILD_ID = "guild-1";

export const ADMIN_ID = "admin";

export const PLAYER_ID = "player";

export const OTHER_PLAYER_ID = "other-player";

const PLAYER_IDS_BY_OPTION: Readonly<Record<string, string | undefined>> = {
    [LFG_PLAYER_OPTION_NAME]: PLAYER_ID,
    [LFG_MANAGE_FIRST_PLAYER_OPTION_NAME]: PLAYER_ID,
    [LFG_MANAGE_SECOND_PLAYER_OPTION_NAME]: OTHER_PLAYER_ID,
};

export const ROOM_CODE = "room";

export const ROOM_ID = "room-id";

export const NEW_ROOM_CODE = "new-room";

export const PUBLIC_CHANNEL_ID = "public-channel";

export const OTHER_CHANNEL_ID = "other-channel";

const REPLY = {} as InteractionResponse<boolean>;

export function getInteractionFixture({
    channelId = OTHER_CHANNEL_ID,
    guildId = GUILD_ID,
    send = vi.fn().mockResolvedValue({}),
}: {
    readonly channelId?: string;
    readonly guildId?: string | null;
    readonly send?: ReturnType<typeof vi.fn>;
} = {}) {
    const channelFetch = vi.fn().mockResolvedValue({ type: ChannelType.GuildText, send });
    const reply = vi.fn().mockResolvedValue(REPLY);
    const interaction = {
        commandName: "lfg-manage",
        guildId,
        inGuild: vi.fn().mockReturnValue(guildId !== null),
        channelId,
        user: { id: ADMIN_ID },
        guild: {
            channels: {
                fetch: channelFetch,
            },
        },
        options: {
            getBoolean: vi.fn().mockReturnValue(false),
            getString: vi.fn((name: string) =>
                name === LFG_CODE_OPTION_NAME ? ROOM_CODE : name === LFG_NEW_CODE_OPTION_NAME ? NEW_ROOM_CODE : null,
            ),
            getUser: vi.fn((name: string) => {
                const id = PLAYER_IDS_BY_OPTION[name];
                return id ? { id } : null;
            }),
        },
        reply,
    } as unknown as ChatInputCommandInteraction;

    return { channelFetch, interaction, reply, send };
}

export function getGuildConfigMock(channel: string | null = null) {
    return vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
        kind: EAdminResultKind.LFG_GET_CONFIG,
        value: channel ? { lfgChannel: channel, lfgRoles: [], lfgRolePingCooldownMinutes: null } : null,
    });
}
