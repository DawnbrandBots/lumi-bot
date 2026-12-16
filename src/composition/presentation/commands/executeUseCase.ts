import type { TApplicationUseCases } from "../../../application/useCases.types.ts";
import { USE_CASE_SELECTORS, type EUseCase, type TUseCaseArguments } from "./useCases.ts";

export default function executeUseCase<Kind extends EUseCase>(arg: {
    readonly useCases: TApplicationUseCases;
    readonly useCase: Kind;
    readonly input: TUseCaseArguments[NoInfer<Kind>];
}) {
    return USE_CASE_SELECTORS[arg.useCase](arg.useCases)(arg.input);
}
