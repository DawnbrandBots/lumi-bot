import type { TUseCaseResults } from "../../../application/useCaseResults.types.ts";
import type { EUseCase } from "../../../application/useCaseIds.ts";
import type { TAllCommandRegistrationData } from "../../../presentation/discord/commandRegistrationData.ts";
import type { TAdminCommandOutcome } from "../../../presentation/discord/commands/admin/outcome.types.ts";
import type { TCommandInput, TCommandOptionHandlers } from "../../../presentation/discord/commands/options.types.ts";
import type { TSearchCommandOutcome } from "../../../presentation/discord/commands/search/types.ts";
import type { TCommandDependencies } from "../../../presentation/discord/commands/types.ts";
import type { TLfgPresentationResult } from "../../../presentation/discord/commands/types/lfg.types.ts";
import type { MaybePromise } from "../../../utils/types.ts";
import type {
    ECommandHandlingKind,
    TCommandDefinition,
    TCommandRoute,
    TConstHandling,
    TInputAtRoute,
    TRoutedUseCaseHandling,
    TRoutingCommand,
    TSelectedRoute,
    TUseCaseCommand,
} from "../commandDefinitions.ts";

type TOutcomes = {
    admin: TAdminCommandOutcome;
    lfg: TLfgPresentationResult;
    "lfg-manage": TLfgPresentationResult;
    help: { readonly kind: "HELP" };
    links: { readonly kind: "LINKS" };
    search: TSearchCommandOutcome;
};

type TRootName = TAllCommandRegistrationData["name"];

type TRootCommand<Root extends TRootName> = (
    dependencies: TCommandDependencies,
    input: TCommandInput<TInputAtRoute<Extract<TCommandRoute, readonly [Root, ...string[]]>>["interaction"], never>,
) => MaybePromise<TOutcomes[Root]>;

export type TCompiledCommandTree = {
    readonly [Root in TRootName]: TCommandOptionHandlers<
        Extract<TAllCommandRegistrationData, { readonly name: Root }>,
        TRootCommand<Root>
    >;
};

type TValidatedUseCase<
    Route extends TCommandRoute,
    UseCase extends EUseCase,
    Outcome,
> = TUseCaseResults[UseCase] extends Outcome
    ? TUseCaseCommand<Route, UseCase, Outcome>
    : { readonly handling: TRoutedUseCaseHandling<TInputAtRoute<Route>, UseCase, Outcome> };

export type TValidatedCommandDefinition<
    Definition extends TCommandDefinition,
    Route extends TCommandRoute = Definition["route"],
    Outcome = TOutcomes[Route[0]],
> = Definition["handling"] extends { readonly kind: ECommandHandlingKind.CONST }
    ? { readonly handling: TConstHandling<Outcome> }
    : Definition["handling"] extends {
            readonly kind: ECommandHandlingKind.USE_CASE;
            readonly useCase: infer Kind extends EUseCase;
        }
      ? TValidatedUseCase<Route, Kind, Outcome>
      : Definition["handling"] extends {
              readonly kind: ECommandHandlingKind.ROUTING;
              readonly routeGetter: (input: never) => infer Selected extends TSelectedRoute;
          }
        ? TRoutingCommand<Route, Selected, Outcome>
        : never;
