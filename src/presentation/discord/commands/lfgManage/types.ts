import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type TLfgCommandResult from "../lfg/result.ts";

export type TLfgManageCommandArgs = TCommandArgs;

export type TLfgManageCommandBase<
    ArgPaths extends Paths<TLfgManageCommandArgs>,
    InteractionPaths extends Paths<TGuildCommandInteraction>,
> = (
    arg: PickDeep<TLfgManageCommandArgs, ArgPaths>,
    interaction: PickDeep<TGuildCommandInteraction, InteractionPaths>,
) => MaybePromise<TLfgCommandResult>;

export type TLfgManageFeatureCommand<Dependencies = TLfgManageCommandArgs, Interaction = TGuildCommandInteraction> = (
    arg: Dependencies,
    interaction: Interaction,
) => MaybePromise<TLfgCommandResult>;
