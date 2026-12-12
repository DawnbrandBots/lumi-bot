import type { TCommandInput } from "../options.types.ts";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type { TLfgPresentationResult } from "../types/lfg.types.ts";

export type TLfgCommandArgs = TCommandArgs;

export type TLfgFeatureCommand<Options extends object = object> = (
    arg: TLfgCommandArgs,
    input: TCommandInput<TGuildCommandInteraction, Options>,
) => MaybePromise<TLfgPresentationResult>;
