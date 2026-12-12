import type { TAdminResult } from "../../application/admin/types.ts";
import {
    ADMIN_ACTION_ADD,
    ADMIN_ACTION_CLEAR,
    ADMIN_ACTION_REMOVE,
    ADMIN_ACTION_SET,
} from "../../presentation/discord/commands/admin/constants.ts";
import { EAdminRouteKind } from "./commandDefinitions/adminRouteKind.ts";
import routeLfgChannel from "./commandDefinitions/routeLfgChannel.ts";
import routeLfgRole from "./commandDefinitions/routeLfgRole.ts";
import routeLfgRolePingCooldown from "./commandDefinitions/routeLfgRolePingCooldown.ts";
import { ELfgResultKind } from "../../application/lfg/types.ts";
import {
    EAdminCommandResultKind,
    type TAdminCommandOutcome,
} from "../../presentation/discord/commands/admin/outcome.types.ts";
import {
    ESearchCommandResultKind,
    type TSearchCommandOutcome,
} from "../../presentation/discord/commands/search/types.ts";
import type { MaybePromise } from "../../utils/types.ts";
import type { APIApplicationCommandOption, ApplicationCommandOptionType, InteractionContextType } from "discord.js";
import type { TApplicationUseCases } from "../../application/useCases.types.ts";
import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import type { TCommandInput, TParsedOptions } from "../../presentation/discord/commands/options.types.ts";
import type { TCommandInteraction } from "../../presentation/discord/eventHandlers/interactions/command.ts";
import type { TGuildCommandInteraction } from "../../presentation/discord/commands/types.ts";

export enum ECommand {
    ADMIN_LFG_ROLE_PING_COOLDOWN = "ADMIN_LFG_ROLE_PING_COOLDOWN",
    ADMIN_LFG_ROLE = "ADMIN_LFG_ROLE",
    ADMIN_LFG_CHANNEL = "ADMIN_LFG_CHANNEL",
    LFG_KICK = "LFG_KICK",
    LINKS = "LINKS",
    LFG_CHANGE_CODE = "LFG_CHANGE_CODE",
    LFG_CREATE = "LFG_CREATE",
    LFG_DISBAND = "LFG_DISBAND",
    LFG_HELP = "LFG_HELP",
    LFG_JOIN = "LFG_JOIN",
    LFG_LEAVE = "LFG_LEAVE",
    LFG_PING = "LFG_PING",
    LFG_PING_ROOM = "LFG_PING_ROOM",
    LFG_STATUS = "LFG_STATUS",
    LFG_TRANSFER = "LFG_TRANSFER",
    LFG_MANAGE_CHANGE_CODE = "LFG_MANAGE_CHANGE_CODE",
    LFG_MANAGE_CREATE = "LFG_MANAGE_CREATE",
    LFG_MANAGE_DISBAND = "LFG_MANAGE_DISBAND",
    LFG_MANAGE_KICK = "LFG_MANAGE_KICK",
    LFG_MANAGE_MOVE = "LFG_MANAGE_MOVE",
    LFG_MANAGE_PING_ROOM = "LFG_MANAGE_PING_ROOM",
    LFG_MANAGE_SWAP = "LFG_MANAGE_SWAP",
    LFG_MANAGE_TRANSFER = "LFG_MANAGE_TRANSFER",
    HELP = "HELP",
    SEARCH = "SEARCH",
    ADMIN_LFG_SHOW = "ADMIN_LFG_SHOW",
}

export enum EUseCase {
    ADMIN_SET_LFG_ROLE_PING_COOLDOWN = "ADMIN_SET_LFG_ROLE_PING_COOLDOWN",
    ADMIN_SET_LFG_CHANNEL = "ADMIN_SET_LFG_CHANNEL",
    ADMIN_REMOVE_LFG_ROLE = "ADMIN_REMOVE_LFG_ROLE",
    ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN = "ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN",
    ADMIN_CLEAR_LFG_CHANNEL = "ADMIN_CLEAR_LFG_CHANNEL",
    ADMIN_ADD_LFG_ROLE = "ADMIN_ADD_LFG_ROLE",
    LFG_KICK_PLAYER_FROM_OWNED_ROOM = "LFG_KICK_PLAYER_FROM_OWNED_ROOM",
    ADMIN_GET_GUILD_CONFIG = "ADMIN_GET_GUILD_CONFIG",
    LFG_CHANGE_OWNED_ROOM_CODE = "LFG_CHANGE_OWNED_ROOM_CODE",
    LFG_CHANGE_ROOM_CODE = "LFG_CHANGE_ROOM_CODE",
    LFG_CREATE_ROOM = "LFG_CREATE_ROOM",
    LFG_DISBAND_OWNED_ROOM = "LFG_DISBAND_OWNED_ROOM",
    LFG_DISBAND_ROOM = "LFG_DISBAND_ROOM",
    LFG_GET_LFG_STATUS = "LFG_GET_LFG_STATUS",
    LFG_KICK_PLAYER_FROM_ROOM = "LFG_KICK_PLAYER_FROM_ROOM",
    LFG_LEAVE_ROOM = "LFG_LEAVE_ROOM",
    LFG_MOVE_PLAYER_TO_ROOM_BY_CODE = "LFG_MOVE_PLAYER_TO_ROOM_BY_CODE",
    LFG_PING_CURRENT_ROOM = "LFG_PING_CURRENT_ROOM",
    LFG_PING_ROLE = "LFG_PING_ROLE",
    LFG_PING_ROOM = "LFG_PING_ROOM",
    LFG_SWAP_PLAYERS = "LFG_SWAP_PLAYERS",
    LFG_TRANSFER_OWNED_ROOM_TO_PLAYER = "LFG_TRANSFER_OWNED_ROOM_TO_PLAYER",
    LFG_TRANSFER_ROOM_TO_PLAYER = "LFG_TRANSFER_ROOM_TO_PLAYER",
    SEARCH_RESOLVE_SEARCH_INPUT = "SEARCH_RESOLVE_SEARCH_INPUT",
    LFG_GET_ROOM_LIST = "LFG_GET_ROOM_LIST",
    LFG_MOVE_PLAYER_TO_ROOM_BY_ID = "LFG_MOVE_PLAYER_TO_ROOM_BY_ID",
    SEARCH_SUGGEST_SEARCH_RESULTS = "SEARCH_SUGGEST_SEARCH_RESULTS",
}

export enum ECommandHandlingKind {
    USE_CASE = "USE_CASE",
    CONST = "CONST",
    ROUTING = "ROUTING",
}

const USE_CASE_LOOKUP = {
    [EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN]: (useCases: TApplicationUseCases) =>
        useCases.admin.setLfgRolePingCooldown,
    [EUseCase.ADMIN_SET_LFG_CHANNEL]: (useCases: TApplicationUseCases) => useCases.admin.setLfgChannel,
    [EUseCase.ADMIN_REMOVE_LFG_ROLE]: (useCases: TApplicationUseCases) => useCases.admin.removeLfgRole,
    [EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN]: (useCases: TApplicationUseCases) =>
        useCases.admin.clearLfgRolePingCooldown,
    [EUseCase.ADMIN_CLEAR_LFG_CHANNEL]: (useCases: TApplicationUseCases) => useCases.admin.clearLfgChannel,
    [EUseCase.ADMIN_ADD_LFG_ROLE]: (useCases: TApplicationUseCases) => useCases.admin.addLfgRole,
    [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]: (useCases: TApplicationUseCases) =>
        useCases.lfg.kickPlayerFromOwnedRoom,
    [EUseCase.ADMIN_GET_GUILD_CONFIG]: (useCases: TApplicationUseCases) => useCases.admin.getGuildConfig,
    [EUseCase.LFG_CHANGE_OWNED_ROOM_CODE]: (useCases: TApplicationUseCases) => useCases.lfg.changeOwnedRoomCode,
    [EUseCase.LFG_CHANGE_ROOM_CODE]: (useCases: TApplicationUseCases) => useCases.lfg.changeRoomCode,
    [EUseCase.LFG_CREATE_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.createRoom,
    [EUseCase.LFG_DISBAND_OWNED_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.disbandOwnedRoom,
    [EUseCase.LFG_DISBAND_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.disbandRoom,
    [EUseCase.LFG_GET_LFG_STATUS]: (useCases: TApplicationUseCases) => useCases.lfg.getLfgStatus,
    [EUseCase.LFG_KICK_PLAYER_FROM_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.kickPlayerFromRoom,
    [EUseCase.LFG_LEAVE_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.leaveRoom,
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE]: (useCases: TApplicationUseCases) => useCases.lfg.movePlayerToRoomByCode,
    [EUseCase.LFG_PING_CURRENT_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.pingCurrentRoom,
    [EUseCase.LFG_PING_ROLE]: (useCases: TApplicationUseCases) => useCases.lfg.pingRole,
    [EUseCase.LFG_PING_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.pingRoom,
    [EUseCase.LFG_SWAP_PLAYERS]: (useCases: TApplicationUseCases) => useCases.lfg.swapPlayers,
    [EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER]: (useCases: TApplicationUseCases) =>
        useCases.lfg.transferOwnedRoomToPlayer,
    [EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER]: (useCases: TApplicationUseCases) => useCases.lfg.transferRoomToPlayer,
    [EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]: (useCases: TApplicationUseCases) => useCases.search.resolveSearchInput,
    [EUseCase.LFG_GET_ROOM_LIST]: (useCases: TApplicationUseCases) => useCases.lfg.getRoomList,
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_ID]: (useCases: TApplicationUseCases) => useCases.lfg.movePlayerToRoomById,
    [EUseCase.SEARCH_SUGGEST_SEARCH_RESULTS]: (useCases: TApplicationUseCases) => useCases.search.suggestSearchResults,
} satisfies Record<EUseCase, (useCases: TApplicationUseCases) => unknown>;

type TUseCases = { [Kind in EUseCase]: ReturnType<(typeof USE_CASE_LOOKUP)[Kind]> };
type TUseCaseArguments = { [Kind in EUseCase]: Parameters<TUseCases[Kind]>[0] };
export type TUseCaseResults = { [Kind in EUseCase]: Awaited<ReturnType<TUseCases[Kind]>> };

export const USE_CASE_SELECTORS: {
    readonly [Kind in EUseCase]: (
        useCases: TApplicationUseCases,
    ) => (arg: TUseCaseArguments[Kind]) => MaybePromise<TUseCaseResults[Kind]>;
} = USE_CASE_LOOKUP;

type TSubcommand<Options extends readonly APIApplicationCommandOption[]> = Extract<
    Options[number],
    { readonly type: ApplicationCommandOptionType.Subcommand | ApplicationCommandOptionType.SubcommandGroup }
>;

type TLeafRoute<Node extends { readonly name: string }> = Node extends {
    readonly options: infer Options extends readonly APIApplicationCommandOption[];
}
    ? [TSubcommand<Options>] extends [never]
        ? readonly [Node["name"]]
        : readonly [Node["name"], ...TLeafRoute<TSubcommand<Options>>]
    : readonly [Node["name"]];

export type TCommandRoute = TLeafRoute<TAllCommandRegistrationData>;

export type TInputAtRoute<Route extends TCommandRoute> = Route extends readonly [
    infer Name,
    ...infer Path extends string[],
]
    ? TCommandInput<
          Extract<TAllCommandRegistrationData, { name: Name }> extends {
              readonly contexts: readonly [InteractionContextType.Guild];
          }
              ? TGuildCommandInteraction
              : TCommandInteraction,
          TParsedOptions<Extract<TAllCommandRegistrationData, { name: Name }>, Path>
      >
    : never;

export type TUseCaseHandling<Input, Kind extends EUseCase, Outcome> = {
    readonly kind: ECommandHandlingKind.USE_CASE;
    readonly useCase: Kind;
    readonly argumentMapper: (input: Input) => TUseCaseArguments[Kind];
    readonly resultMapper?: (arg: { readonly input: Input; readonly result: TUseCaseResults[Kind] }) => Outcome;
};

export type TUseCaseCommand<Route extends TCommandRoute, Kind extends EUseCase, Outcome> = {
    readonly route: Route;
    readonly handling: TUseCaseHandling<TInputAtRoute<Route>, Kind, Outcome>;
};

export type TConstHandling<Outcome> = {
    readonly kind: ECommandHandlingKind.CONST;
    readonly value: Outcome;
};

export type TRoutedUseCaseHandling<Input, Kind extends EUseCase, Outcome> = TUseCaseHandling<Input, Kind, Outcome> &
    Required<Pick<TUseCaseHandling<Input, Kind, Outcome>, "resultMapper">>;

export type TSelectedRoute = TCommandInput<TCommandInteraction, object> & { readonly kind: string };

export type TRoutingCommand<Route extends TCommandRoute, Selected extends TSelectedRoute, Outcome> = {
    readonly route: Route;
    readonly handling: {
        readonly kind: ECommandHandlingKind.ROUTING;
        readonly routeGetter: (input: TInputAtRoute<Route>) => Selected;
        readonly handlers: {
            readonly [Kind in Selected["kind"]]:
                | TConstHandling<Outcome>
                | {
                      [UseCase in EUseCase]: TRoutedUseCaseHandling<
                          Extract<Selected, { kind: Kind }>,
                          UseCase,
                          Outcome
                      >;
                  }[EUseCase];
        };
    };
};

export type TCommandDefinition = {
    readonly route: TCommandRoute;
    readonly handling:
        | TConstHandling<{ readonly kind: string }>
        | {
              readonly kind: ECommandHandlingKind.ROUTING;
              readonly routeGetter: (input: never) => TSelectedRoute;
              readonly handlers: object;
          }
        | {
              readonly kind: ECommandHandlingKind.USE_CASE;
              readonly useCase: EUseCase;
              readonly argumentMapper: (input: never) => unknown;
              readonly resultMapper?: (arg: never) => { readonly kind: string };
          };
};

const adminApplicationResult = (arg: { readonly result: TAdminResult }): TAdminCommandOutcome => ({
    kind: EAdminCommandResultKind.APPLICATION_RESULT,
    result: arg.result,
});

export const COMMAND_DEFINITIONS = {
    [ECommand.LFG_KICK]: {
        route: ["lfg", "kick"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                owner: input.interaction.user,
                target: input.options.player,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "kick"], EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM, never>,
    [ECommand.LINKS]: {
        route: ["links"],
        handling: {
            kind: ECommandHandlingKind.CONST,
            value: { kind: "LINKS" },
        },
    },
    [ECommand.LFG_CHANGE_CODE]: {
        route: ["lfg", "change-code"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_CHANGE_OWNED_ROOM_CODE,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                owner: input.interaction.user,
                newCode: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "change-code"], EUseCase.LFG_CHANGE_OWNED_ROOM_CODE, never>,
    [ECommand.LFG_CREATE]: {
        route: ["lfg", "create"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_CREATE_ROOM,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                owner: input.interaction.user,
                code: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "create"], EUseCase.LFG_CREATE_ROOM, never>,
    [ECommand.LFG_DISBAND]: {
        route: ["lfg", "disband"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_DISBAND_OWNED_ROOM,
            argumentMapper: (input) => ({ guildId: input.interaction.guildId, owner: input.interaction.user }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "disband"], EUseCase.LFG_DISBAND_OWNED_ROOM, never>,
    [ECommand.LFG_HELP]: {
        route: ["lfg", "help"],
        handling: { kind: ECommandHandlingKind.CONST, value: { kind: ELfgResultKind.HELP } },
    },
    [ECommand.LFG_JOIN]: {
        route: ["lfg", "join"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                user: input.interaction.user,
                code: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "join"], EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE, never>,
    [ECommand.LFG_LEAVE]: {
        route: ["lfg", "leave"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_LEAVE_ROOM,
            argumentMapper: (input) => ({ guildId: input.interaction.guildId, user: input.interaction.user }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "leave"], EUseCase.LFG_LEAVE_ROOM, never>,
    [ECommand.LFG_PING]: {
        route: ["lfg", "ping"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_PING_ROLE,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                roleId: input.options.role.id,
                userId: input.interaction.user.id,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "ping"], EUseCase.LFG_PING_ROLE, never>,
    [ECommand.LFG_PING_ROOM]: {
        route: ["lfg", "ping-room"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_PING_CURRENT_ROOM,
            argumentMapper: (input) => ({ guildId: input.interaction.guildId, user: input.interaction.user }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "ping-room"], EUseCase.LFG_PING_CURRENT_ROOM, never>,
    [ECommand.LFG_STATUS]: {
        route: ["lfg", "status"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_GET_LFG_STATUS,
            argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "status"], EUseCase.LFG_GET_LFG_STATUS, never>,
    [ECommand.LFG_TRANSFER]: {
        route: ["lfg", "transfer"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                owner: input.interaction.user,
                target: input.options.player,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg", "transfer"], EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER, never>,
    [ECommand.LFG_MANAGE_CHANGE_CODE]: {
        route: ["lfg-manage", "change-code"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_CHANGE_ROOM_CODE,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                code: input.options.code,
                newCode: input.options.new_code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "change-code"], EUseCase.LFG_CHANGE_ROOM_CODE, never>,
    [ECommand.LFG_MANAGE_CREATE]: {
        route: ["lfg-manage", "create"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_CREATE_ROOM,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                owner: input.options.player,
                code: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "create"], EUseCase.LFG_CREATE_ROOM, never>,
    [ECommand.LFG_MANAGE_DISBAND]: {
        route: ["lfg-manage", "disband"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_DISBAND_ROOM,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                code: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "disband"], EUseCase.LFG_DISBAND_ROOM, never>,
    [ECommand.LFG_MANAGE_KICK]: {
        route: ["lfg-manage", "kick"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_KICK_PLAYER_FROM_ROOM,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                target: input.options.player,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "kick"], EUseCase.LFG_KICK_PLAYER_FROM_ROOM, never>,
    [ECommand.LFG_MANAGE_MOVE]: {
        route: ["lfg-manage", "move"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                user: input.options.player,
                code: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "move"], EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE, never>,
    [ECommand.LFG_MANAGE_PING_ROOM]: {
        route: ["lfg-manage", "ping-room"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_PING_ROOM,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                code: input.options.code,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "ping-room"], EUseCase.LFG_PING_ROOM, never>,
    [ECommand.LFG_MANAGE_SWAP]: {
        route: ["lfg-manage", "swap"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_SWAP_PLAYERS,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                firstUser: input.options.first_player,
                secondUser: input.options.second_player,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "swap"], EUseCase.LFG_SWAP_PLAYERS, never>,
    [ECommand.LFG_MANAGE_TRANSFER]: {
        route: ["lfg-manage", "transfer"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER,
            argumentMapper: (input) => ({
                guildId: input.interaction.guildId,
                code: input.options.code,
                target: input.options.player,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["lfg-manage", "transfer"], EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER, never>,
    [ECommand.HELP]: {
        route: ["help"],
        handling: { kind: ECommandHandlingKind.CONST, value: { kind: "HELP" } },
    },
    [ECommand.SEARCH]: {
        route: ["search"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.SEARCH_RESOLVE_SEARCH_INPUT,
            argumentMapper: (input) => input.options.terms,
            resultMapper: (arg) => ({
                kind: ESearchCommandResultKind.APPLICATION_RESULT,
                result: arg.result,
                showResponse: arg.input.options.show_response === true,
            }),
        },
    } satisfies TUseCaseCommand<readonly ["search"], EUseCase.SEARCH_RESOLVE_SEARCH_INPUT, TSearchCommandOutcome>,
    [ECommand.ADMIN_LFG_SHOW]: {
        route: ["admin", "lfg", "show"],
        handling: {
            kind: ECommandHandlingKind.USE_CASE,
            useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
            argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
            resultMapper: (arg) => ({ kind: EAdminCommandResultKind.APPLICATION_RESULT, result: arg.result }),
        },
    } satisfies TUseCaseCommand<
        readonly ["admin", "lfg", "show"],
        EUseCase.ADMIN_GET_GUILD_CONFIG,
        TAdminCommandOutcome
    >,
    [ECommand.ADMIN_LFG_CHANNEL]: {
        route: ["admin", "lfg", "channel"],
        handling: {
            kind: ECommandHandlingKind.ROUTING,
            routeGetter: routeLfgChannel,
            handlers: {
                [EAdminRouteKind.HELP]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
                    resultMapper: (arg) => ({
                        kind: EAdminCommandResultKind.CHANNEL_HELP,
                        channel: arg.result.value?.lfgChannel,
                    }),
                },
                [EAdminRouteKind.SET]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_SET_LFG_CHANNEL,
                    argumentMapper: (input) => ({
                        guildId: input.interaction.guildId,
                        channelId: input.options.channel.id,
                    }),
                    resultMapper: adminApplicationResult,
                },
                [EAdminRouteKind.CLEAR]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_CLEAR_LFG_CHANNEL,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
                    resultMapper: adminApplicationResult,
                },
                [EAdminRouteKind.INVALID_ACTION]: {
                    kind: ECommandHandlingKind.CONST,
                    value: {
                        kind: EAdminCommandResultKind.INVALID_ACTION,
                        actions: [ADMIN_ACTION_SET, ADMIN_ACTION_CLEAR],
                    },
                },
                [EAdminRouteKind.MISSING_VALUE]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "channel" },
                },
                [EAdminRouteKind.INVALID_OPTIONS]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
                },
                [EAdminRouteKind.INVALID_CHANNEL_TYPE]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.INVALID_CHANNEL_TYPE },
                },
            },
        },
    } satisfies TRoutingCommand<
        readonly ["admin", "lfg", "channel"],
        ReturnType<typeof routeLfgChannel>,
        TAdminCommandOutcome
    >,
    [ECommand.ADMIN_LFG_ROLE]: {
        route: ["admin", "lfg", "role"],
        handling: {
            kind: ECommandHandlingKind.ROUTING,
            routeGetter: routeLfgRole,
            handlers: {
                [EAdminRouteKind.HELP]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
                    resultMapper: (arg) => ({
                        kind: EAdminCommandResultKind.ROLE_HELP,
                        roles: arg.result.value?.lfgRoles.map((role) => role.role) ?? [],
                    }),
                },
                [EAdminRouteKind.ADD]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_ADD_LFG_ROLE,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId, roleId: input.options.role.id }),
                    resultMapper: adminApplicationResult,
                },
                [EAdminRouteKind.REMOVE]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_REMOVE_LFG_ROLE,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId, roleId: input.options.role.id }),
                    resultMapper: adminApplicationResult,
                },
                [EAdminRouteKind.INVALID_ACTION]: {
                    kind: ECommandHandlingKind.CONST,
                    value: {
                        kind: EAdminCommandResultKind.INVALID_ACTION,
                        actions: [ADMIN_ACTION_ADD, ADMIN_ACTION_REMOVE],
                    },
                },
                [EAdminRouteKind.MISSING_VALUE]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "role" },
                },
                [EAdminRouteKind.INVALID_OPTIONS]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
                },
            },
        },
    } satisfies TRoutingCommand<
        readonly ["admin", "lfg", "role"],
        ReturnType<typeof routeLfgRole>,
        TAdminCommandOutcome
    >,
    [ECommand.ADMIN_LFG_ROLE_PING_COOLDOWN]: {
        route: ["admin", "lfg", "role-ping-cooldown"],
        handling: {
            kind: ECommandHandlingKind.ROUTING,
            routeGetter: routeLfgRolePingCooldown,
            handlers: {
                [EAdminRouteKind.HELP]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
                    resultMapper: (arg) => ({
                        kind: EAdminCommandResultKind.COOLDOWN_HELP,
                        minutes: arg.result.value?.lfgRolePingCooldownMinutes,
                    }),
                },
                [EAdminRouteKind.SET]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId, minutes: input.options.minutes }),
                    resultMapper: adminApplicationResult,
                },
                [EAdminRouteKind.CLEAR]: {
                    kind: ECommandHandlingKind.USE_CASE,
                    useCase: EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN,
                    argumentMapper: (input) => ({ guildId: input.interaction.guildId }),
                    resultMapper: adminApplicationResult,
                },
                [EAdminRouteKind.INVALID_ACTION]: {
                    kind: ECommandHandlingKind.CONST,
                    value: {
                        kind: EAdminCommandResultKind.INVALID_ACTION,
                        actions: [ADMIN_ACTION_SET, ADMIN_ACTION_CLEAR],
                    },
                },
                [EAdminRouteKind.MISSING_VALUE]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.MISSING_VALUE, value: "minutes" },
                },
                [EAdminRouteKind.INVALID_OPTIONS]: {
                    kind: ECommandHandlingKind.CONST,
                    value: { kind: EAdminCommandResultKind.INVALID_OPTIONS },
                },
            },
        },
    } satisfies TRoutingCommand<
        readonly ["admin", "lfg", "role-ping-cooldown"],
        ReturnType<typeof routeLfgRolePingCooldown>,
        TAdminCommandOutcome
    >,
} as const satisfies Record<ECommand, TCommandDefinition>;
