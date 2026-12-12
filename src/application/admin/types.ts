import type { TUseCaseIdForFeature } from "../useCaseIds.ts";
import type { TUseCaseResults } from "../useCaseResults.types.ts";
import type TOperationBase from "../utils/TOperationBase.ts";
import type { Paths } from "type-fest";
import type { TApplicationRepositories } from "../repositories.types.ts";
import type { TAdminUseCases } from "./useCases.types.ts";

export type TAdminUseCaseDependencies = {
    readonly repositories: TApplicationRepositories;
};

export type TAdminLfgRoleConfig = {
    readonly lastPingedAt: string | null;
    readonly role: string;
};

export type TAdminGuildConfig = {
    readonly lfgChannel: string | null;
    readonly lfgRolePingCooldownMinutes: number | null;
    readonly lfgRoles: readonly TAdminLfgRoleConfig[];
};

export type TAdminResult = TUseCaseResults[TUseCaseIdForFeature<"admin">];

export type TAdminUseCaseBase<
    Name extends keyof TAdminUseCases,
    DependencyPaths extends Paths<TAdminUseCaseDependencies>,
> = TOperationBase<TAdminUseCaseDependencies, TAdminUseCases[Name], DependencyPaths>;
