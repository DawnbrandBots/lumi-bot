import type { Paths, PickDeep } from "type-fest";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";

import type { TAdminCommandOutcome } from "./outcome.types.ts";

export type TAdminCommandArgs = TCommandArgs;

export type TAdminCommandBase<ArgPaths extends Paths<TAdminCommandArgs>> = (
    arg: PickDeep<TAdminCommandArgs, ArgPaths>,
    interaction: TGuildCommandInteraction,
) => Promise<TAdminCommandOutcome>;

export type TAdminCommand<Dependencies = TAdminCommandArgs> = (
    arg: Dependencies,
    interaction: TGuildCommandInteraction,
) => Promise<TAdminCommandOutcome>;
