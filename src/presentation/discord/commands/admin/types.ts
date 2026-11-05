import type { InteractionReplyOptions } from "discord.js";
import type { Paths, PickDeep } from "type-fest";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";

export type TAdminCommandArgs = TCommandArgs;

export type TAdminCommandBase<
    ArgPaths extends Paths<TAdminCommandArgs>,
    InteractionPaths extends Paths<TGuildCommandInteraction>,
> = (
    arg: PickDeep<TAdminCommandArgs, ArgPaths>,
    interaction: PickDeep<TGuildCommandInteraction, InteractionPaths>,
) => Promise<InteractionReplyOptions>;

export type TAdminCommand<Dependencies = TAdminCommandArgs, Interaction = TGuildCommandInteraction> = (
    arg: Dependencies,
    interaction: Interaction,
) => Promise<InteractionReplyOptions>;
