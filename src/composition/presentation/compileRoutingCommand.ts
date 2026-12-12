import type { EUseCase } from "../../application/useCaseIds.ts";
import type { TCommandDependencies } from "../../presentation/discord/commands/types.ts";
import {
    ECommandHandlingKind,
    type TCommandRoute,
    type TConstHandling,
    type TInputAtRoute,
    type TRoutedUseCaseHandling,
    type TRoutingCommand,
    type TSelectedRoute,
} from "./commandDefinitions.ts";
import executeUseCaseHandling from "./utils/executeUseCaseHandling.ts";

export default function compileRoutingCommand<
    const Route extends TCommandRoute,
    Selected extends TSelectedRoute,
    Outcome,
>(config: TRoutingCommand<Route, Selected, Outcome>) {
    return async (dependencies: TCommandDependencies, input: TInputAtRoute<Route>): Promise<Outcome> => {
        const selected = config.handling.routeGetter(input);
        // Config checks each handler against the selection with this exact kind.
        const handler = config.handling.handlers[selected.kind as Selected["kind"]] as
            TConstHandling<Outcome> | TRoutedUseCaseHandling<Selected, EUseCase, Outcome>;
        if (handler.kind === ECommandHandlingKind.CONST) {
            return handler.value;
        }
        return executeUseCaseHandling({ useCases: dependencies.useCases, input: selected, handling: handler });
    };
}
