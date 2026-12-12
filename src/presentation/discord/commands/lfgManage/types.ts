import type { lfgManageCommandCommandRegistrationData } from "../../commandRegistrationData/lfgManage.ts";
import type { TCommandInput, TParsedOptions } from "../options.types.ts";
import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type { TLfgPresentationResult } from "../types/lfg.types.ts";

export type TLfgManageCommandArgs = TCommandArgs;

export type TLfgManageCommandBase<ArgPaths extends Paths<TLfgManageCommandArgs>, Subcommand extends string> = (
    arg: PickDeep<TLfgManageCommandArgs, ArgPaths>,
    input: TCommandInput<
        TGuildCommandInteraction,
        TParsedOptions<typeof lfgManageCommandCommandRegistrationData, [Subcommand]>
    >,
) => MaybePromise<TLfgPresentationResult>;

export type TLfgManageFeatureCommand<Options extends object = object> = (
    arg: TLfgManageCommandArgs,
    input: TCommandInput<TGuildCommandInteraction, Options>,
) => MaybePromise<TLfgPresentationResult>;
