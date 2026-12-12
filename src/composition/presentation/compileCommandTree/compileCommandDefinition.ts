import type { EUseCase } from "../../../application/useCaseIds.ts";
import type { THandler } from "../../utils/getHandlerAtRoute.ts";
import {
    ECommandHandlingKind,
    type TCommandDefinition,
    type TCommandRoute,
    type TRoutingCommand,
    type TSelectedRoute,
    type TUseCaseCommand,
} from "../commandDefinitions.ts";
import compileRoutingCommand from "../compileRoutingCommand.ts";
import compileUseCaseCommand from "../compileUseCaseCommand.ts";

type TOutcome = { readonly kind: string };

export default function compileCommandDefinition(definition: TCommandDefinition): THandler {
    const handling = definition.handling;
    // The registry validates each definition against its route before compiling the heterogeneous entries.
    if (handling.kind === ECommandHandlingKind.CONST) {
        return () => handling.value;
    }
    if (handling.kind === ECommandHandlingKind.USE_CASE) {
        return compileUseCaseCommand(definition as TUseCaseCommand<TCommandRoute, EUseCase, TOutcome>);
    }
    return compileRoutingCommand(definition as TRoutingCommand<TCommandRoute, TSelectedRoute, TOutcome>);
}
