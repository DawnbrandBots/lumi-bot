import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandInput } from "../options.types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";

import type { TAdminCommandOutcome } from "./outcome.types.ts";

export type TAdminCommandArgs = TCommandArgs;

export type TAdminCommand<Options extends object = object> = (
    arg: TAdminCommandArgs,
    input: TCommandInput<TGuildCommandInteraction, Options>,
) => MaybePromise<TAdminCommandOutcome>;
