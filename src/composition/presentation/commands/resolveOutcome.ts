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

export default async function resolveOutcome(arg: {
    readonly handling:
        | TCommandSelection<ChatInputCommandInteraction, unknown>
        | TCommandRouting<ChatInputCommandInteraction, TSelectedRoute, unknown>;
    readonly interaction: ChatInputCommandInteraction;
    readonly useCases: TApplicationUseCases;
}): Promise<unknown> {
    let input: ChatInputCommandInteraction | TSelectedRoute = arg.interaction;
    let selection;
    if (arg.handling.kind === ECommandHandlingKind.ROUTING) {
        const route = arg.handling.routeGetter(arg.interaction);
        selection = arg.handling.handlers[route.kind];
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
    const call = selection as TUseCaseCall<EUseCase, unknown, typeof input>;
    const result = await executeUseCase({
        useCases: arg.useCases,
        useCase: call.useCase,
        input: call.argumentMapper(input),
    });
    return call.resultMapper ? call.resultMapper({ input, result }) : result;
}
