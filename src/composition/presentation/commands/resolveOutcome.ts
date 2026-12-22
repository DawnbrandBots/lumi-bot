import type { ChatInputCommandInteraction } from "discord.js";
import type { TApplicationUseCases } from "../../../application/useCases.types.ts";
import {
    ECommandHandlingKind,
    type TCommandRouting,
    type TCommandSelection,
    type TSelectedRoute,
    type TUseCaseCall,
} from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import type { EUseCase } from "./useCases.ts";

export default async function resolveOutcome<
    Interaction extends ChatInputCommandInteraction,
    Outcome,
    Route extends TSelectedRoute,
>(arg: {
    readonly handling:
        | TCommandSelection<NoInfer<Interaction>, Outcome>
        | ([Route] extends [never] ? never : TCommandRouting<NoInfer<Interaction>, Route, Outcome>);
    readonly interaction: Interaction;
    readonly useCases: TApplicationUseCases;
}): Promise<Outcome> {
    let input: ChatInputCommandInteraction | TSelectedRoute = arg.interaction;
    let selection;
    if (arg.handling.kind === ECommandHandlingKind.ROUTING) {
        const route = arg.handling.routeGetter(arg.interaction);
        selection = arg.handling.handlers[route.kind as Route["kind"]];
        if (!selection) {
            throw new Error(`Missing handler for command route ${route.kind}`);
        }
        input = route;
    } else {
        selection = arg.handling;
    }

    if (selection.kind === ECommandHandlingKind.CONST) {
        return selection.value;
    }

    // The selection pairs one use-case kind with its argument and result mappers.
    const call = selection as TUseCaseCall<EUseCase, Outcome, typeof input>;
    const result = await executeUseCase({
        useCases: arg.useCases,
        useCase: call.useCase,
        input: call.argumentMapper(input),
    });
    // The config type only permits omitting the mapper when the result fits Outcome.
    return call.resultMapper ? call.resultMapper({ input, result }) : (result as Outcome);
}
