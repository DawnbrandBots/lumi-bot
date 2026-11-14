import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type TSearchCommandResult from "./result.ts";
import type { TCommandArgs, TCommandInteraction } from "../types.ts";

export type TSearchCommandArgs = TCommandArgs;

export type TSearchCommandBase<ArgPaths extends Paths<TSearchCommandArgs>> = (
    arg: PickDeep<TSearchCommandArgs, ArgPaths>,
    interaction: PickDeep<TCommandInteraction, "options.getString" | "options.getBoolean">,
) => MaybePromise<TSearchCommandResult>;
