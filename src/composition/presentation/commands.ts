import { ELfgResultKind } from "../../application/lfg/types.ts";
import {
    ADMIN_ACTION_ADD,
    ADMIN_ACTION_CLEAR,
    ADMIN_ACTION_REMOVE,
    ADMIN_ACTION_SET,
} from "../../presentation/discord/commands/admin/constants.ts";
import { EAdminCommandResultKind } from "../../presentation/discord/commands/admin/outcome.types.ts";
import checkGuildAccess from "../../presentation/discord/commands/checkGuildAccess.ts";
import {
    LFG_CODE_OPTION_NAME,
    LFG_NEW_CODE_OPTION_NAME,
    LFG_PLAYER_OPTION_NAME,
    LFG_ROLE_OPTION_NAME,
} from "../../presentation/discord/commands/lfg/constants.ts";
import {
    LFG_MANAGE_FIRST_PLAYER_OPTION_NAME,
    LFG_MANAGE_SECOND_PLAYER_OPTION_NAME,
} from "../../presentation/discord/commands/lfgManage/constants.ts";
import { SEARCH_TERMS_OPTION_NAME } from "../../presentation/discord/commands/search/constants.ts";
import type { TGuildCommandInteraction } from "../../presentation/discord/commands/types.ts";
import { default as helpMapper } from "../../presentation/discord/mappers/help.ts";
import { default as linksMapper } from "../../presentation/discord/mappers/links.ts";
import { default as mapSearchResultToMessages } from "../../presentation/discord/mappers/search.ts";
import planAdminResponse from "../../presentation/discord/responsePlans/commands/planAdminResponse.ts";
import planLfgResponse from "../../presentation/discord/responsePlans/commands/planLfgResponse.ts";
import planPublicResponse from "../../presentation/discord/responsePlans/commands/planPublicResponse.ts";
import { ECommandHandlingKind } from "./commands/config.types.ts";
import { ECommandKind } from "./commands/kinds.ts";
import type { TCommandConfigRegistry } from "./commands/registry.types.ts";
import routeAdminLfgChannel from "./commands/routing/routeAdminLfgChannel.ts";
import routeAdminLfgRole from "./commands/routing/routeAdminLfgRole.ts";
import routeAdminLfgRolePingCooldown from "./commands/routing/routeAdminLfgRolePingCooldown.ts";
import { EUseCase } from "./commands/useCases.ts";

const lfgResponse = {
    planResponse: planLfgResponse,
    responseContext: {
        useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
        argumentMapper: (interaction: TGuildCommandInteraction) => ({ guildId: interaction.guildId }),
    },
} as const;

export const COMMAND_CONFIGS: TCommandConfigRegistry = {
    [ECommandKind.ADMIN_CHANNEL]: {
        accessChecks: [checkGuildAccess],
        planResponse: planAdminResponse,
        kind: ECommandHandlingKind.ROUTING,
        routeGetter: routeAdminLfgChannel,
        handlers: {
            CHANNEL_HELP: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
                argumentMapper: (input) => ({ guildId: input.guildId }),
                resultMapper: ({ result }) => ({
                    kind: EAdminCommandResultKind.CHANNEL_HELP,
                    channel: result.value?.lfgChannel,
                }),
            },
            SET_CHANNEL: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_SET_LFG_CHANNEL,
                argumentMapper: (input) => ({ guildId: input.guildId, channelId: input.channelId }),
                resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
            },
            CLEAR_CHANNEL: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_CLEAR_LFG_CHANNEL,
                argumentMapper: (input) => ({ guildId: input.guildId }),
                resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
            },
            INVALID_ACTION: {
                kind: ECommandHandlingKind.CONST,
                value: {
                    kind: EAdminCommandResultKind.INVALID_ACTION,
                    actions: [ADMIN_ACTION_SET, ADMIN_ACTION_CLEAR],
                },
            },
            MISSING_VALUE: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "channel" },
            },
            INVALID_OPTIONS: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
            },
            INVALID_CHANNEL_TYPE: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.INVALID_CHANNEL_TYPE },
            },
        },
    },
    [ECommandKind.ADMIN_ROLE]: {
        accessChecks: [checkGuildAccess],
        planResponse: planAdminResponse,
        kind: ECommandHandlingKind.ROUTING,
        routeGetter: routeAdminLfgRole,
        handlers: {
            ROLE_HELP: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
                argumentMapper: (input) => ({ guildId: input.guildId }),
                resultMapper: ({ result }) => ({
                    kind: EAdminCommandResultKind.ROLE_HELP,
                    roles: result.value?.lfgRoles.map((entry) => entry.role) ?? [],
                }),
            },
            ADD_ROLE: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_ADD_LFG_ROLE,
                argumentMapper: (input) => ({ guildId: input.guildId, roleId: input.roleId }),
                resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
            },
            REMOVE_ROLE: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_REMOVE_LFG_ROLE,
                argumentMapper: (input) => ({ guildId: input.guildId, roleId: input.roleId }),
                resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
            },
            INVALID_ACTION: {
                kind: ECommandHandlingKind.CONST,
                value: {
                    kind: EAdminCommandResultKind.INVALID_ACTION,
                    actions: [ADMIN_ACTION_ADD, ADMIN_ACTION_REMOVE],
                },
            },
            MISSING_VALUE: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "role" },
            },
            INVALID_OPTIONS: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
            },
        },
    },
    [ECommandKind.ADMIN_ROLE_PING_COOLDOWN]: {
        accessChecks: [checkGuildAccess],
        planResponse: planAdminResponse,
        kind: ECommandHandlingKind.ROUTING,
        routeGetter: routeAdminLfgRolePingCooldown,
        handlers: {
            COOLDOWN_HELP: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
                argumentMapper: (input) => ({ guildId: input.guildId }),
                resultMapper: ({ result }) => ({
                    kind: EAdminCommandResultKind.COOLDOWN_HELP,
                    minutes: result.value?.lfgRolePingCooldownMinutes,
                }),
            },
            SET_COOLDOWN: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN,
                argumentMapper: (input) => ({ guildId: input.guildId, minutes: input.minutes }),
                resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
            },
            CLEAR_COOLDOWN: {
                kind: ECommandHandlingKind.USE_CASE,
                useCase: EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN,
                argumentMapper: (input) => ({ guildId: input.guildId }),
                resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
            },
            INVALID_ACTION: {
                kind: ECommandHandlingKind.CONST,
                value: {
                    kind: EAdminCommandResultKind.INVALID_ACTION,
                    actions: [ADMIN_ACTION_SET, ADMIN_ACTION_CLEAR],
                },
            },
            MISSING_VALUE: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "minutes" },
            },
            INVALID_OPTIONS: {
                kind: ECommandHandlingKind.CONST,
                value: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
            },
        },
    },
    [ECommandKind.ADMIN_SHOW]: {
        accessChecks: [checkGuildAccess],
        planResponse: planAdminResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
        argumentMapper: (interaction) => ({ guildId: interaction.guildId }),
        resultMapper: ({ result }) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result }),
    },
    [ECommandKind.LFG_PING_ROOM]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_PING_CURRENT_ROOM,
        argumentMapper: (interaction) => ({ guildId: interaction.guildId, user: interaction.user }),
    },
    [ECommandKind.LFG_CREATE]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_CREATE_ROOM,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            owner: interaction.user,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_CHANGE_CODE]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_CHANGE_OWNED_ROOM_CODE,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            owner: interaction.user,
            newCode: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_JOIN]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            user: interaction.user,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_TRANSFER]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            owner: interaction.user,
            target: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_KICK]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            owner: interaction.user,
            target: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_LEAVE]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_LEAVE_ROOM,
        argumentMapper: (interaction) => ({ guildId: interaction.guildId, user: interaction.user }),
    },
    [ECommandKind.LFG_DISBAND]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_DISBAND_OWNED_ROOM,
        argumentMapper: (interaction) => ({ guildId: interaction.guildId, owner: interaction.user }),
    },
    [ECommandKind.LFG_STATUS]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_GET_LFG_STATUS,
        argumentMapper: (interaction) => ({ guildId: interaction.guildId }),
    },
    [ECommandKind.LFG_HELP]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.CONST,
        value: { kind: ELfgResultKind.HELP },
    },
    [ECommandKind.LFG_PING]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_PING_ROLE,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            roleId: interaction.options.getRole(LFG_ROLE_OPTION_NAME, true).id,
            userId: interaction.user.id,
        }),
    },
    [ECommandKind.LFG_MANAGE_PING_ROOM]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_PING_ROOM,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_CREATE]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_CREATE_ROOM,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            owner: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_MOVE]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            user: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_SWAP]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_SWAP_PLAYERS,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            firstUser: interaction.options.getUser(LFG_MANAGE_FIRST_PLAYER_OPTION_NAME, true),
            secondUser: interaction.options.getUser(LFG_MANAGE_SECOND_PLAYER_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_CHANGE_CODE]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_CHANGE_ROOM_CODE,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
            newCode: interaction.options.getString(LFG_NEW_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_KICK]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_KICK_PLAYER_FROM_ROOM,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            target: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_TRANSFER]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
            target: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
        }),
    },
    [ECommandKind.LFG_MANAGE_DISBAND]: {
        accessChecks: [checkGuildAccess],
        ...lfgResponse,
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.LFG_DISBAND_ROOM,
        argumentMapper: (interaction) => ({
            guildId: interaction.guildId,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    },
    [ECommandKind.SEARCH]: {
        accessChecks: [],
        kind: ECommandHandlingKind.USE_CASE,
        useCase: EUseCase.SEARCH_RESOLVE_SEARCH_INPUT,
        argumentMapper: (interaction) => interaction.options.getString(SEARCH_TERMS_OPTION_NAME, true),
        planResponse: planPublicResponse(mapSearchResultToMessages),
    },
    [ECommandKind.HELP]: {
        accessChecks: [],
        kind: ECommandHandlingKind.CONST,
        value: { kind: "HELP" },
        planResponse: planPublicResponse(() => ({ reply: helpMapper() })),
    },
    [ECommandKind.LINKS]: {
        accessChecks: [],
        kind: ECommandHandlingKind.CONST,
        value: { kind: "LINKS" },
        planResponse: planPublicResponse(() => ({ reply: linksMapper() })),
    },
};

// not reused after rebasing:
// withLfgResponse?
// withAdminResponse?
// searchResponder(search);
// runPublicCommand({ command: help, mapCommandResultToMessage: helpMapper });
// runPublicCommand({ command: links, mapCommandResultToMessage: linksMapper });
