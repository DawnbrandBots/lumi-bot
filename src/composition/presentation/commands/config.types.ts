import type { ChatInputCommandInteraction } from "discord.js";
import type { TCommandAccessCheck } from "../../../presentation/discord/commands/types.ts";
import type { TResponsePlan } from "../../../presentation/discord/responsePlans/types.ts";
import type { EUseCase, TUseCaseArguments, TUseCaseResults } from "./useCases.ts";

export enum ECommandHandlingKind {
    USE_CASE = "USE_CASE",
    CONST = "CONST",
    ROUTING = "ROUTING",
}

export type TUseCaseCall<Kind extends EUseCase, Outcome, Input> = {
    readonly kind: ECommandHandlingKind.USE_CASE;
    readonly useCase: Kind;
    readonly argumentMapper: (input: Input) => TUseCaseArguments[Kind];
} & ([TUseCaseResults[Kind]] extends [Outcome]
    ? { readonly resultMapper?: TResultMapper<Kind, Outcome, Input> }
    : { readonly resultMapper: TResultMapper<Kind, Outcome, Input> });

type TResultMapper<Kind extends EUseCase, Outcome, Input> = (arg: {
    readonly input: Input;
    readonly result: TUseCaseResults[Kind];
}) => Outcome;

export type TConstOutcome<Outcome> = {
    readonly kind: ECommandHandlingKind.CONST;
    readonly value: Outcome;
};

export type TCommandSelection<Input, Outcome> =
    TConstOutcome<Outcome> | { [Kind in EUseCase]: TUseCaseCall<Kind, Outcome, Input> }[EUseCase];

export type TSelectedRoute = { readonly kind: string };

export type TCommandRouting<Input, Route extends TSelectedRoute, Outcome> = {
    readonly kind: ECommandHandlingKind.ROUTING;
    readonly routeGetter: (input: Input) => Route;
    readonly handlers: {
        readonly [Kind in Route["kind"]]: TCommandSelection<Extract<Route, { readonly kind: Kind }>, Outcome>;
    };
};

export type TCommandConfig<
    Interaction extends ChatInputCommandInteraction,
    Outcome,
    Context = undefined,
    Route extends TSelectedRoute = never,
> = {
    readonly accessChecks: ChatInputCommandInteraction extends Interaction
        ? readonly TCommandAccessCheck<Interaction>[]
        : readonly [TCommandAccessCheck<Interaction>, ...TCommandAccessCheck<Interaction>[]];
    readonly planResponse: (arg: {
        readonly interaction: Interaction;
        readonly outcome: Outcome;
        readonly context: Context;
    }) => TResponsePlan;
} & (undefined extends Context
    ? { readonly responseContext?: never }
    : { readonly responseContext: TResponseContext<Interaction> }) &
    (
        | TCommandSelection<Interaction, Outcome>
        | ([Route] extends [never] ? never : TCommandRouting<Interaction, Route, Outcome>)
    );

type TResponseContext<Interaction> = {
    readonly useCase: EUseCase.ADMIN_GET_GUILD_CONFIG;
    readonly argumentMapper: (interaction: Interaction) => TUseCaseArguments[EUseCase.ADMIN_GET_GUILD_CONFIG];
};

export type TStoredCommandConfig = {
    readonly accessChecks: readonly TCommandAccessCheck[];
    readonly planResponse: (arg: never) => TResponsePlan;
    readonly responseContext?: TResponseContext<never>;
} & (
    | TConstOutcome<unknown>
    | { [Kind in EUseCase]: TUseCaseCall<Kind, unknown, never> }[EUseCase]
    | {
          readonly kind: ECommandHandlingKind.ROUTING;
          readonly routeGetter: (input: never) => TSelectedRoute;
          readonly handlers: Readonly<Record<string, TCommandSelection<never, unknown>>>;
      }
);
