import type { CacheType, ChatInputCommandInteraction } from "discord.js";
import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs } from "../types.ts";

type TSearchCommandResult = {
    readonly kind: ESearchCommandResultKind.APPLICATION_RESULT;
    readonly result: Awaited<ReturnType<TCommandArgs["useCases"]["search"]["resolveSearchInput"]>>;
};
type TSearchCommandArgs = TCommandArgs;
export enum ESearchCommandResultKind {
    APPLICATION_RESULT = "APPLICATION_RESULT",
}

export type TSearchCommandBase<ArgPaths extends Paths<TSearchCommandArgs>> = (
    arg: PickDeep<TSearchCommandArgs, ArgPaths>,
    interaction: ChatInputCommandInteraction<CacheType>,
) => MaybePromise<TSearchCommandResult>;
