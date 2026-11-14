/**
 * @file
 * Disclaimer: Codex generated most of this file.
 * See type tests under test/ to understand how these types should be used.
 * Most importantly: see {@link TCommandRunRegistry} and {@link TCommandAutocompleteRegistry}'s comments.
 */

import type {
    APIApplicationCommandOption,
    ApplicationCommandOptionChoiceData,
    ApplicationCommandOptionType,
    AutocompleteInteraction,
    CacheType,
    ChatInputCommandInteraction,
    MessageComponentInteraction,
    RESTPostAPIChatInputApplicationCommandsJSONBody,
} from "discord.js";
import type { TApplicationUseCases } from "../../../application/useCases.types.ts";
import type { MaybePromise, ThisGuardType } from "../../../utils/types.ts";

import type { TCommandInteraction } from "./interaction.types.ts";
import type { TParsedCommandOptions } from "./parseCommandOptions.ts";

export type { TCommandInteraction } from "./interaction.types.ts";

export type TGuildCommandInteraction = TCommandInteraction;
export type TGuildComponentInteraction = ThisGuardType<MessageComponentInteraction["inGuild"]>;

export type TCommandArgs = {
    readonly useCases: TApplicationUseCases;
};

export type TCommandDependencies = TCommandArgs;

export type TCommandRunHandler<
    Dependencies = TCommandDependencies,
    Interaction = ChatInputCommandInteraction<CacheType>,
> = (dependencies: Dependencies, interaction: Interaction) => MaybePromise<void>;

export type TBuiltCommandRunHandler = (interaction: ChatInputCommandInteraction<CacheType>) => MaybePromise<void>;
export type TCommandRunHandlerGetter = (
    interaction: ChatInputCommandInteraction<CacheType>,
) => TCommandRunHandler | undefined;
export type TBuiltCommandRunHandlerGetter = (
    interaction: ChatInputCommandInteraction<CacheType>,
) => TBuiltCommandRunHandler | undefined;
/** Executes a Discord chat-input command, replies to its interaction and may run other Discrod-related actions like sending additional messages. */
/** Produces choices for an option focused by a Discord autocomplete interaction. */
export type TCommandAutocompleteHandler<Dependencies = never> = (
    dependencies: Dependencies,
    interaction: AutocompleteInteraction<CacheType>,
) => MaybePromise<ApplicationCommandOptionChoiceData[]>;

export type TBuiltCommandAutocompleteHandler = (
    interaction: AutocompleteInteraction<CacheType>,
) => MaybePromise<ApplicationCommandOptionChoiceData[]>;
export type TAutocompleteHandlerGetter<Handler extends (...args: never[]) => unknown> = (
    interaction: AutocompleteInteraction<CacheType>,
) => Handler | undefined;

/**
 * The Discord API representation of a chat-input command.
 *
 * Concrete command registration data should use `as const satisfies {@link ICommandRegistrationData}` so command,
 * subcommand and option names remain available as literal types.
 */
export type ICommandRegistrationData = RESTPostAPIChatInputApplicationCommandsJSONBody;

/** Combines a Discord command registration data with application-only help metadata. */
export type ICommandRuntimeInfo<CommandRegistrationData extends ICommandRegistrationData> = {
    readonly commandRegistrationData: CommandRegistrationData;
    readonly pingEquivalent?: string;
};

/** Extracts the options declared directly on command registration data, a subcommand or a subcommand group. */
type TOptionsOf<Parent> = Parent extends {
    readonly options: infer Options extends readonly APIApplicationCommandOption[];
}
    ? Options
    : readonly [];

/** Extracts the subcommands and subcommand groups from an options tuple. */
type TSubcommandRoute<Options extends readonly APIApplicationCommandOption[]> = Extract<
    Options[number],
    {
        readonly type: ApplicationCommandOptionType.Subcommand | ApplicationCommandOptionType.SubcommandGroup;
    }
>;

/** Extracts the options that explicitly enable Discord autocomplete. */
type TAutocompletableOption<Options extends readonly APIApplicationCommandOption[]> = Extract<
    Options[number],
    { readonly autocomplete: true }
>;

/** Derives either one root run handler or a nested map of handlers for every subcommand route. */
type TRunHandlersForOptions<Options extends readonly APIApplicationCommandOption[]> = [
    TSubcommandRoute<Options>,
] extends [never]
    ? TCommandRunHandler
    : {
          readonly [Option in TSubcommandRoute<Options> as Option["name"]]: Option extends {
              readonly type: ApplicationCommandOptionType.SubcommandGroup;
          }
              ? TRunHandlersForOptions<TOptionsOf<Option>>
              : TCommandRunHandler;
      };

type TParsedRunHandler<Options extends readonly APIApplicationCommandOption[]> = TCommandRunHandler<
    TCommandDependencies,
    ChatInputCommandInteraction<CacheType> & { readonly options: TParsedCommandOptions<Options> }
>;

type TParsedRunHandlersForOptions<Options extends readonly APIApplicationCommandOption[]> = [
    TSubcommandRoute<Options>,
] extends [never]
    ? TParsedRunHandler<Options>
    : {
          readonly [Option in TSubcommandRoute<Options> as Option["name"]]: Option extends {
              readonly type: ApplicationCommandOptionType.SubcommandGroup;
          }
              ? TParsedRunHandlersForOptions<TOptionsOf<Option>>
              : TParsedRunHandler<TOptionsOf<Option>>;
      };

/** Maps each directly declared autocomplete option name to its handler. */
type TAutocompleteHandler = (...args: never[]) => unknown;

type TBasicAutocompleteHandlers<
    Options extends readonly APIApplicationCommandOption[],
    Handler extends TAutocompleteHandler,
> = {
    readonly [Option in TAutocompletableOption<Options> as Option["name"]]: Handler;
};

/** Derives autocomplete handlers beneath one subcommand or subcommand group. */
type TAutocompleteHandlersForSubcommandRoute<
    Option extends TSubcommandRoute<readonly APIApplicationCommandOption[]>,
    Handler extends TAutocompleteHandler,
> = Option extends {
    readonly type: ApplicationCommandOptionType.SubcommandGroup;
}
    ? TSubcommandAutocompleteHandlers<TOptionsOf<Option>, Handler>
    : TBasicAutocompleteHandlers<TOptionsOf<Option>, Handler>;

/** Maps only subcommand routes containing autocomplete options to their nested handler maps. */
type TSubcommandAutocompleteHandlers<
    Options extends readonly APIApplicationCommandOption[],
    Handler extends TAutocompleteHandler,
> = {
    readonly [
        Option in TSubcommandRoute<Options> as keyof TAutocompleteHandlersForSubcommandRoute<
            Option,
            Handler
        > extends never
            ? never
            : Option["name"]
    ]: TAutocompleteHandlersForSubcommandRoute<Option, Handler>;
};

/**
 * Run handlers required by a command's executable routes.
 *
 * A command without subcommands resolves to one handler. Commands with
 * subcommands resolve to an object mirroring their subcommand-group structure.
 */
export type TCommandRunHandlers<CommandRegistrationData extends ICommandRegistrationData> = TRunHandlersForOptions<
    TOptionsOf<CommandRegistrationData>
>;

/**
 * Turns command registration data into a command-name to raw run-handler map.
 *
 * @example
 * ```ts
 * const lfgCommandRegistrationData = {
 *     name: "lfg",
 *     description: "Manages LFG rooms.",
 *     options: [
 *         {
 *             type: ApplicationCommandOptionType.Subcommand,
 *             name: "create",
 *             description: "Creates a room.",
 *         },
 *         {
 *             type: ApplicationCommandOptionType.Subcommand,
 *             name: "join",
 *             description: "Joins a room.",
 *         },
 *     ],
 * } as const satisfies ICommandRegistrationData;
 *
 * const runHandlers = {
 *     lfg: {
 *         create: runCreateRoom,
 *         join: runJoinRoom,
 *     },
 * } satisfies TCommandRunRegistry<typeof lfgCommandRegistrationData>;
 * ```
 */
export type TCommandRunRegistry<CommandCommandRegistrationData extends ICommandRegistrationData> = {
    readonly [
        CommandRegistrationData in CommandCommandRegistrationData as CommandRegistrationData["name"]
    ]: TCommandRunHandlers<CommandRegistrationData>;
};

export type TParsedCommandRunRegistry<CommandCommandRegistrationData extends ICommandRegistrationData> = {
    readonly [
        CommandRegistrationData in CommandCommandRegistrationData as CommandRegistrationData["name"]
    ]: TParsedRunHandlersForOptions<TOptionsOf<CommandRegistrationData>>;
};

/** Autocomplete handlers required by the options declaring `autocomplete: true`. */
export type TCommandAutocompleteHandlers<
    CommandRegistrationData extends ICommandRegistrationData,
    Handler extends TAutocompleteHandler = TCommandAutocompleteHandler,
> = [TSubcommandRoute<TOptionsOf<CommandRegistrationData>>] extends [never]
    ? TBasicAutocompleteHandlers<TOptionsOf<CommandRegistrationData>, Handler>
    : TSubcommandAutocompleteHandlers<TOptionsOf<CommandRegistrationData>, Handler>;

/**
 * Turns command registration data into a command-name to autocomplete-handler map.
 *
 * @example
 * ```ts
 * const lfgCommandRegistrationData = {
 *     name: "lfg",
 *     description: "Manages LFG rooms.",
 *     options: [{
 *         type: ApplicationCommandOptionType.Subcommand,
 *         name: "join",
 *         description: "Joins a room.",
 *         options: [{
 *             type: ApplicationCommandOptionType.String,
 *             name: "code",
 *             description: "Room code.",
 *             autocomplete: true,
 *         }],
 *     }],
 * } as const satisfies ICommandRegistrationData;
 *
 * const autocompleteHandlers = {
 *     lfg: {
 *         join: {
 *             code: autocompleteRoomCode,
 *         },
 *     },
 * } satisfies TCommandAutocompleteRegistry<typeof lfgCommandRegistrationData>;
 * ```
 */
export type TCommandAutocompleteRegistry<
    CommandCommandRegistrationData extends ICommandRegistrationData,
    Handler extends TAutocompleteHandler = TCommandAutocompleteHandler,
> = {
    readonly [
        CommandRegistrationData in CommandCommandRegistrationData as CommandRegistrationData["name"]
    ]: TCommandAutocompleteHandlers<CommandRegistrationData, Handler>;
};
