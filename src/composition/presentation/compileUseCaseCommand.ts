import type { TUseCaseResults } from "../../application/useCaseResults.types.ts";
import type { EUseCase } from "../../application/useCaseIds.ts";
import executeUseCaseHandling from "./utils/executeUseCaseHandling.ts";
import type { TCommandDependencies } from "../../presentation/discord/commands/types.ts";
import { type TCommandRoute, type TInputAtRoute, type TUseCaseCommand } from "./commandDefinitions.ts";

type TCompiledCommand<Route extends TCommandRoute, Outcome> = (
    dependencies: TCommandDependencies,
    input: TInputAtRoute<Route>,
) => Promise<Outcome>;

type TCommandWithResultMapper<Route extends TCommandRoute, Kind extends EUseCase, Outcome> = TUseCaseCommand<
    Route,
    Kind,
    Outcome
> & {
    readonly handling: Required<Pick<TUseCaseCommand<Route, Kind, Outcome>["handling"], "resultMapper">>;
};

export default function compileUseCaseCommand<const Route extends TCommandRoute, Kind extends EUseCase, Outcome>(
    config: TCommandWithResultMapper<Route, Kind, Outcome>,
): TCompiledCommand<Route, Outcome>;
export default function compileUseCaseCommand<
    const Route extends TCommandRoute,
    Kind extends EUseCase,
    Outcome = never,
>(config: TUseCaseCommand<Route, Kind, Outcome>): TCompiledCommand<Route, TUseCaseResults[Kind] | Outcome>;
export default function compileUseCaseCommand<
    const Route extends TCommandRoute,
    Kind extends EUseCase,
    Outcome = never,
>(config: TUseCaseCommand<Route, Kind, Outcome>): TCompiledCommand<Route, TUseCaseResults[Kind] | Outcome> {
    return (dependencies, input) =>
        executeUseCaseHandling({ useCases: dependencies.useCases, input, handling: config.handling });
}
