import type { adminCommandCommandRegistrationData } from "../../commandRegistrationData/admin.ts";
import type { TCommandInput, TParsedOptions } from "../options.types.ts";
import type { Paths, PickDeep } from "type-fest";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";

import type { TAdminCommandOutcome } from "./outcome.types.ts";

export type TAdminCommandArgs = TCommandArgs;

export type TAdminCommandBase<ArgPaths extends Paths<TAdminCommandArgs>, Subcommand extends string> = (
    arg: PickDeep<TAdminCommandArgs, ArgPaths>,
    input: TCommandInput<
        TGuildCommandInteraction,
        TParsedOptions<typeof adminCommandCommandRegistrationData, ["lfg", Subcommand]>
    >,
) => Promise<TAdminCommandOutcome>;

export type TAdminCommand<Options extends object = object> = (
    arg: TAdminCommandArgs,
    input: TCommandInput<TGuildCommandInteraction, Options>,
) => Promise<TAdminCommandOutcome>;
