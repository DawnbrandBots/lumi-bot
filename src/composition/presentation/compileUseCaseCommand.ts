import type { TCommandDependencies } from "../../presentation/discord/commands/types.ts";
import {
    USE_CASE_SELECTORS,
    type EUseCase,
    type TCommandRoute,
    type TInputAtRoute,
    type TUseCaseCommand,
    type TUseCaseResults,
} from "./commandDefinitions.ts";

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
    return async (dependencies, input) => {
        const useCase = USE_CASE_SELECTORS[config.handling.useCase](dependencies.useCases);
        const result = await useCase(config.handling.argumentMapper(input));
        return config.handling.resultMapper ? config.handling.resultMapper({ input, result }) : result;
    };
}
