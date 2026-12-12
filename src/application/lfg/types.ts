import type { TLfgServices } from "./services.types.ts";
import type { TUseCaseIdForFeature } from "../useCaseIds.ts";
import type { TUseCaseResults } from "../useCaseResults.types.ts";
import type TOperationBase from "../utils/TOperationBase.ts";
import type { Paths } from "type-fest";
import type { MaybePromise } from "../../utils/types.ts";
import type { TDiscord } from "../discord/types.ts";
import type { TApplicationRepositories } from "../repositories.types.ts";
import type { TLfgUseCases } from "./useCases.types.ts";

export type TLfgResult = TUseCaseResults[TUseCaseIdForFeature<"lfg">];

export type TLfgStatusGuildConfig = {
    readonly lfgChannel: string | null;
    readonly lfgRolePingCooldownMinutes: number | null;
    readonly lfgRoles: readonly {
        readonly lastPingedAt: Date | string | null;
        readonly role: string;
    }[];
};

export type TLfgDependencies = {
    readonly repositories: TApplicationRepositories;
    readonly services: TLfgServices;
    readonly discord: TDiscord;
};

export type TLfgUseCaseDependencies = TLfgDependencies;

export type TLfgUseCase<Arg, Return> = (dependencies: TLfgUseCaseDependencies, arg: Arg) => MaybePromise<Return>;

export type TLfgUseCaseBase<
    Name extends keyof TLfgUseCases,
    DependencyPaths extends Paths<TLfgDependencies>,
> = TOperationBase<TLfgDependencies, TLfgUseCases[Name], DependencyPaths>;
