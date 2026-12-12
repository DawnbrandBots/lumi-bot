import type { TCommandDependencies } from "../../presentation/discord/commands/types.ts";
import { USE_CASE_SELECTORS, type EUseCase, type TCommandRoute, type TUseCaseCommand } from "./commandDefinitions.ts";

export default function compileUseCaseCommand<
    const Route extends TCommandRoute,
    Kind extends EUseCase,
    Outcome = never,
>(config: TUseCaseCommand<Route, Kind, Outcome>) {
    return async (dependencies: TCommandDependencies, input: Parameters<typeof config.handling.argumentMapper>[0]) => {
        const useCase = USE_CASE_SELECTORS[config.handling.useCase](dependencies.useCases);
        const result = await useCase(config.handling.argumentMapper(input));
        return config.handling.resultMapper ? config.handling.resultMapper({ input, result }) : result;
    };
}
