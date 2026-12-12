import type { TCommandInput } from "../options.types.ts";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type { TLfgPresentationResult } from "../types/lfg.types.ts";

export type TLfgManageCommandArgs = TCommandArgs;

export type TLfgManageFeatureCommand<Options extends object = object> = (
    arg: TLfgManageCommandArgs,
    input: TCommandInput<TGuildCommandInteraction, Options>,
) => MaybePromise<TLfgPresentationResult>;
