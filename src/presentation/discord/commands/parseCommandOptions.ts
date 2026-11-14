import { ApplicationCommandOptionType, type APIApplicationCommandOption } from "discord.js";
import type { TCommandOptions } from "./interaction.types.ts";
import getOptionDefinitions from "./parseCommandOptions/getOptionDefinitions.ts";

type TOptionsOf<Parent> = Parent extends {
    readonly options: infer Options extends readonly APIApplicationCommandOption[];
}
    ? Options
    : readonly [];

export type TOptionsAtRoute<Registration, Route extends readonly string[]> = Route extends readonly [
    infer Name extends string,
    ...infer Rest extends string[],
]
    ? TOptionsAtRoute<Extract<TOptionsOf<Registration>[number], { readonly name: Name }>, Rest>
    : TOptionsOf<Registration>;

type TOptionValueByType = {
    [ApplicationCommandOptionType.String]: string;
    [ApplicationCommandOptionType.Integer]: number;
    [ApplicationCommandOptionType.Number]: number;
    [ApplicationCommandOptionType.Boolean]: boolean;
    [ApplicationCommandOptionType.User]: NonNullable<ReturnType<TCommandOptions["getUser"]>>;
    [ApplicationCommandOptionType.Role]: NonNullable<ReturnType<TCommandOptions["getRole"]>>;
    [ApplicationCommandOptionType.Channel]: NonNullable<ReturnType<TCommandOptions["getChannel"]>>;
    [ApplicationCommandOptionType.Mentionable]: NonNullable<ReturnType<TCommandOptions["getMentionable"]>>;
    [ApplicationCommandOptionType.Attachment]: NonNullable<ReturnType<TCommandOptions["getAttachment"]>>;
};

const GETTER_NAME_BY_OPTION_TYPE = {
    [ApplicationCommandOptionType.String]: "getString",
    [ApplicationCommandOptionType.Integer]: "getInteger",
    [ApplicationCommandOptionType.Boolean]: "getBoolean",
    [ApplicationCommandOptionType.User]: "getUser",
    [ApplicationCommandOptionType.Channel]: "getChannel",
    [ApplicationCommandOptionType.Role]: "getRole",
    [ApplicationCommandOptionType.Mentionable]: "getMentionable",
    [ApplicationCommandOptionType.Number]: "getNumber",
    [ApplicationCommandOptionType.Attachment]: "getAttachment",
} as const satisfies Record<
    Exclude<
        ApplicationCommandOptionType,
        ApplicationCommandOptionType.Subcommand | ApplicationCommandOptionType.SubcommandGroup
    >,
    keyof TCommandOptions
>;

type TOptionValue<Option extends APIApplicationCommandOption> = Option["type"] extends keyof TOptionValueByType
    ? TOptionValueByType[Option["type"]]
    : never;

type TOptionWithValue = Exclude<
    APIApplicationCommandOption,
    { type: ApplicationCommandOptionType.Subcommand | ApplicationCommandOptionType.SubcommandGroup }
>;

export type TParsedCommandOptions<Options extends readonly APIApplicationCommandOption[]> = {
    readonly [Option in Extract<Options[number], TOptionWithValue> as Option["name"]]: Option extends {
        readonly required: true;
    }
        ? TOptionValue<Option>
        : TOptionValue<Option> | null;
};

export type TParsedCommandOptionsResult<Options extends readonly APIApplicationCommandOption[]> =
    | { readonly ok: true; readonly options: TParsedCommandOptions<Options> }
    | { readonly ok: false; readonly missingOption: string };

export default function parseCommandOptions<
    Registration extends { readonly options?: readonly APIApplicationCommandOption[] },
    Route extends readonly string[] = readonly [],
>(arg: {
    readonly registrationData: Registration;
    readonly route?: Route;
    readonly resolver: Partial<TCommandOptions>;
}): TParsedCommandOptionsResult<TOptionsAtRoute<Registration, Route>> {
    const entries: [string, unknown][] = [];
    for (const definition of getOptionDefinitions(arg)) {
        if (
            definition.type === ApplicationCommandOptionType.Subcommand ||
            definition.type === ApplicationCommandOptionType.SubcommandGroup
        ) {
            throw new Error(`Unexpected route option: ${definition.name}`);
        }
        const getterName = GETTER_NAME_BY_OPTION_TYPE[definition.type];
        const getter = arg.resolver[getterName];
        const value = getter?.(definition.name, false);
        if (value === undefined) throw new Error(`Missing option resolver for ${definition.name}.`);
        if (definition.required === true && value === null) {
            return { ok: false, missingOption: definition.name };
        }
        entries.push([definition.name, value ?? null]);
    }
    return {
        ok: true,
        options: Object.fromEntries(entries) as TParsedCommandOptions<TOptionsAtRoute<Registration, Route>>,
    };
}
