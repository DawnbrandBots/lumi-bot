import type { MaybePromise } from "../../utils/types.ts";
import type { APIApplicationCommandOption, ApplicationCommandOptionType, InteractionContextType } from "discord.js";
import type { TApplicationUseCases } from "../../application/useCases.types.ts";
import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import type { TCommandInput, TParsedOptions } from "../../presentation/discord/commands/options.types.ts";
import type { TCommandInteraction } from "../../presentation/discord/eventHandlers/interactions/command.ts";
import type { TGuildCommandInteraction } from "../../presentation/discord/commands/types.ts";

export enum ECommand {
    LFG_KICK = "LFG_KICK",
    LINKS = "LINKS",
}

export enum EUseCase {
    LFG_KICK_PLAYER_FROM_OWNED_ROOM = "LFG_KICK_PLAYER_FROM_OWNED_ROOM",
}

export enum ECommandHandlingKind {
    USE_CASE = "USE_CASE",
    CONST = "CONST",
}

type TUseCases = {
    [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]: TApplicationUseCases["lfg"]["kickPlayerFromOwnedRoom"];
};
type TUseCaseArguments = { [Kind in EUseCase]: Parameters<TUseCases[Kind]>[0] };
type TUseCaseResults = { [Kind in EUseCase]: Awaited<ReturnType<TUseCases[Kind]>> };

export const USE_CASE_SELECTORS: {
    readonly [Kind in EUseCase]: (
        useCases: TApplicationUseCases,
    ) => (arg: TUseCaseArguments[Kind]) => MaybePromise<TUseCaseResults[Kind]>;
} = {
    [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]: (useCases) => useCases.lfg.kickPlayerFromOwnedRoom,
};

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

type TInputAtRoute<Route extends TCommandRoute> = Route extends readonly [infer Name, ...infer Path extends string[]]
    ? TCommandInput<
          Extract<TAllCommandRegistrationData, { name: Name }> extends {
              readonly contexts: readonly [InteractionContextType.Guild];
          }
              ? TGuildCommandInteraction
              : TCommandInteraction,
          TParsedOptions<Extract<TAllCommandRegistrationData, { name: Name }>, Path>
      >
    : never;

export type TUseCaseCommand<Route extends TCommandRoute, Kind extends EUseCase, Outcome> = {
    readonly route: Route;
    readonly handling: {
        readonly kind: ECommandHandlingKind.USE_CASE;
        readonly useCase: Kind;
        readonly argumentMapper: (input: TInputAtRoute<Route>) => TUseCaseArguments[Kind];
        readonly resultMapper?: (arg: {
            readonly input: TInputAtRoute<Route>;
            readonly result: TUseCaseResults[Kind];
        }) => Outcome;
    };
};

type TCommandDefinition = {
    readonly route: TCommandRoute;
    readonly handling:
        | { readonly kind: ECommandHandlingKind.CONST; readonly value: { readonly kind: string } }
        | {
              readonly kind: ECommandHandlingKind.USE_CASE;
              readonly useCase: EUseCase;
              readonly argumentMapper: (input: never) => unknown;
          };
};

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
} as const satisfies Record<ECommand, TCommandDefinition>;
