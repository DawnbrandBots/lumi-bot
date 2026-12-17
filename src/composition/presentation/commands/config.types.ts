import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import type { ChatInputCommandInteraction } from "discord.js";
import type { TCommandDependencies } from "../../../presentation/discord/commands/types.ts";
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
    Route extends TSelectedRoute = never,
> = {
    readonly guildOnly: ChatInputCommandInteraction extends Interaction ? false : true;
    readonly planResponse: TCommandResponsePlanner<Interaction, Outcome>;
} & (
    | TCommandSelection<Interaction, Outcome>
    | ([Route] extends [never] ? never : TCommandRouting<Interaction, Route, Outcome>)
);

export type TCommandContext<Interaction extends ChatInputCommandInteraction> =
    ChatInputCommandInteraction extends Interaction ? undefined : TAdminGuildConfig | null;

export type TCommandResponsePlanner<Interaction extends ChatInputCommandInteraction, Outcome> = (arg: {
    readonly interaction: Interaction;
    readonly outcome: Outcome;
    readonly context: TCommandContext<Interaction>;
}) => TResponsePlan;

export type TCommandPlanHandler = (
    dependencies: TCommandDependencies,
    interaction: ChatInputCommandInteraction,
) => Promise<TResponsePlan>;
