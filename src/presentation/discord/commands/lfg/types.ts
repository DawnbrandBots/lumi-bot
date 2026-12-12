import type { lfgCommandCommandRegistrationData } from "../../commandRegistrationData/lfg.ts";
import type { TCommandInput, TParsedOptions } from "../options.types.ts";
import type { Paths, PickDeep } from "type-fest";
import type { MaybePromise } from "../../../../utils/types.ts";
import type { TCommandArgs, TGuildCommandInteraction } from "../types.ts";
import type { TLfgPresentationResult } from "../types/lfg.types.ts";

export type TLfgCommandArgs = TCommandArgs;

export type TLfgCommandBase<ArgPaths extends Paths<TLfgCommandArgs>, Subcommand extends string> = (
    arg: PickDeep<TLfgCommandArgs, ArgPaths>,
    input: TCommandInput<
        TGuildCommandInteraction,
        TParsedOptions<typeof lfgCommandCommandRegistrationData, [Subcommand]>
    >,
) => MaybePromise<TLfgPresentationResult>;

export type TLfgFeatureCommand<Options extends object = object> = (
    arg: TLfgCommandArgs,
    input: TCommandInput<TGuildCommandInteraction, Options>,
) => MaybePromise<TLfgPresentationResult>;
