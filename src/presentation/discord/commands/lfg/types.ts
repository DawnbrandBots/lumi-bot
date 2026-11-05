import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type { TLfgPresentationResult } from "../types/lfg.types.ts";

export type TLfgCommandArgs = TCommandArgs;

export type TLfgCommandBase<
    ArgPaths extends Paths<TLfgCommandArgs>,
    InteractionPaths extends Paths<TGuildCommandInteraction>,
    Return = MaybePromise<TLfgPresentationResult>,
> = (
    arg: PickDeep<TLfgCommandArgs, ArgPaths>,
    interaction: [InteractionPaths] extends [never] ? object : PickDeep<TGuildCommandInteraction, InteractionPaths>,
) => Return;

export type TLfgFeatureCommand<Dependencies = TLfgCommandArgs, Interaction = TGuildCommandInteraction> = (
    arg: Dependencies,
    interaction: Interaction,
) => MaybePromise<TLfgPresentationResult>;
