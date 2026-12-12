import type { Simplify } from "type-fest";
import type { APIApplicationCommandOption, ApplicationCommandOptionType } from "discord.js";
import type { OPTION_GETTERS } from "./optionGetters.ts";

type TOptionsOf<Parent> = Parent extends {
    readonly options: infer Options extends readonly APIApplicationCommandOption[];
}
    ? Options
    : readonly [];

type TOptionsAtRouteParent<Registration, Route extends readonly string[]> = Route extends readonly [
    infer Name extends string,
    ...infer Rest extends string[],
]
    ? TOptionsAtRouteParent<Extract<TOptionsOf<Registration>[number], { readonly name: Name }>, Rest>
    : Registration;

type TOptionsAtRoute<Registration, Route extends readonly string[]> = TOptionsOf<
    TOptionsAtRouteParent<Registration, Route>
>;

type TOptionGetters = typeof OPTION_GETTERS;
type TValueOption = Extract<APIApplicationCommandOption, { type: keyof TOptionGetters }>;

type TOptionValue<Option extends TValueOption> = NonNullable<ReturnType<TOptionGetters[Option["type"]]>>;

export type TParsedOptions<Registration, Route extends readonly string[]> = Simplify<{
    readonly [
        Option in Extract<TOptionsAtRoute<Registration, Route>[number], TValueOption> as Option["name"]
    ]: Option extends { readonly required: true } ? TOptionValue<Option> : TOptionValue<Option> | null;
}>;

export type TCommandInput<Interaction, Options extends object> = {
    readonly interaction: Interaction;
    readonly options: Options;
};

type TSubcommand<Parent> = Extract<
    TOptionsOf<Parent>[number],
    { readonly type: ApplicationCommandOptionType.Subcommand | ApplicationCommandOptionType.SubcommandGroup }
>;

type TCommandWithOptions<Handler, Options extends object> = Handler extends (
    dependencies: infer Dependencies,
    input: TCommandInput<infer Interaction, never>,
) => infer Result
    ? (dependencies: Dependencies, input: TCommandInput<Interaction, Options>) => Result
    : never;

export type TCommandOptionHandlers<Registration, Handler, Route extends readonly string[] = readonly []> = [
    TSubcommand<TOptionsAtRouteParent<Registration, Route>>,
] extends [never]
    ? TCommandWithOptions<Handler, TParsedOptions<Registration, Route>>
    : {
          readonly [
              Child in TSubcommand<TOptionsAtRouteParent<Registration, Route>> as Child["name"]
          ]: TCommandOptionHandlers<Registration, Handler, readonly [...Route, Child["name"]]>;
      };

export type TInvalidCommandOptions = {
    readonly kind: "INVALID_COMMAND_OPTIONS";
    readonly issues: readonly {
        readonly name: string;
        readonly reason: string;
    }[];
};
