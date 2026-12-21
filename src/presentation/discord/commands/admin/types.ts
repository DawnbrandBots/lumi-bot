import type { Paths, PickDeep } from "type-fest";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type { TAdminCommandResult } from "./result.types.ts";

type TAdminCommandArgs = TCommandArgs;

export type TAdminCommandBase<ArgPaths extends Paths<TAdminCommandArgs>> = (
    arg: PickDeep<TAdminCommandArgs, ArgPaths>,
    interaction: TGuildCommandInteraction,
) => Promise<TAdminCommandResult>;

export type TAdminCommand<Dependencies = TAdminCommandArgs> = (
    arg: Dependencies,
    interaction: TGuildCommandInteraction,
) => Promise<TAdminCommandResult>;
