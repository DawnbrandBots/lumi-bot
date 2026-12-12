import type { TUseCaseResults } from "../../../application/useCaseResults.types.ts";
import type { EUseCase } from "../../../application/useCaseIds.ts";
import type { TApplicationUseCases } from "../../../application/useCases.types.ts";
import { USE_CASE_SELECTORS, type TRoutedUseCaseHandling, type TUseCaseHandling } from "../commandDefinitions.ts";

export default function executeUseCaseHandling<Input, Kind extends EUseCase, Outcome>(arg: {
    readonly useCases: TApplicationUseCases;
    readonly input: Input;
    readonly handling: TRoutedUseCaseHandling<Input, Kind, Outcome>;
}): Promise<Outcome>;
export default function executeUseCaseHandling<Input, Kind extends EUseCase, Outcome>(arg: {
    readonly useCases: TApplicationUseCases;
    readonly input: Input;
    readonly handling: TUseCaseHandling<Input, Kind, Outcome>;
}): Promise<TUseCaseResults[Kind] | Outcome>;
export default async function executeUseCaseHandling<Input, Kind extends EUseCase, Outcome>(arg: {
    readonly useCases: TApplicationUseCases;
    readonly input: Input;
    readonly handling: TUseCaseHandling<Input, Kind, Outcome>;
}): Promise<TUseCaseResults[Kind] | Outcome> {
    const useCase = USE_CASE_SELECTORS[arg.handling.useCase](arg.useCases);
    const result = await useCase(arg.handling.argumentMapper(arg.input));
    return arg.handling.resultMapper ? arg.handling.resultMapper({ input: arg.input, result }) : result;
}
