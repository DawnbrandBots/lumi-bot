import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type TSearchCommandResult from "./result.ts";
import type { TCommandArgs } from "../types.ts";
import type { searchCommandCommandRegistrationData } from "../../commandRegistrationData/search.ts";
import type { TParsedCommandOptions } from "../parseCommandOptions.ts";

export type TSearchCommandArgs = TCommandArgs;

export type TSearchCommandBase<ArgPaths extends Paths<TSearchCommandArgs>> = (
    arg: PickDeep<TSearchCommandArgs, ArgPaths>,
    interaction: { readonly options: TParsedCommandOptions<typeof searchCommandCommandRegistrationData.options> },
) => MaybePromise<TSearchCommandResult>;
