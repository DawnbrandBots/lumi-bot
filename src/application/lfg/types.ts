import type { EUseCaseResultKind } from "../useCaseResultKinds.ts";
import type { TUseCaseIdForFeature } from "../useCaseIds.ts";
import type { TUseCaseResultOfKind, TUseCaseResults } from "../useCaseResults.types.ts";
import type TOperationBase from "../utils/TOperationBase.ts";
import type { Paths, PickDeep } from "type-fest";
import type { TLfgPlayerRemovalResult } from "../../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../../domain/lfg/models/room.types.ts";
import type { IUser } from "../../domain/lfg/models/user.types.ts";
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

type TOwnedRoomFailure = TUseCaseResultOfKind<
    EUseCaseResultKind.LFG_NOT_IN_A_ROOM | EUseCaseResultKind.LFG_NOT_ROOM_OWNER
>;

export type TGetOwnedLfgRoomResult =
    | {
          readonly success: true;
          readonly value: { readonly room: IRoom };
      }
    | {
          readonly success: false;
          readonly value: TOwnedRoomFailure;
      };

export type TLfgServices = {
    readonly changeRoomCodeInRoom: (arg: {
        readonly guildId: string;
        readonly room: IRoom;
        readonly newCode: string;
    }) => MaybePromise<
        TUseCaseResultOfKind<
            | EUseCaseResultKind.LFG_ROOM_CODE_CHANGED
            | EUseCaseResultKind.LFG_INVALID_ROOM_CODE
            | EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS
        >
    >;
    readonly getOwnedRoom: (arg: {
        readonly guildId: string;
        readonly owner: IUser;
    }) => MaybePromise<TGetOwnedLfgRoomResult>;
    readonly kickFromRoom: (arg: {
        readonly guildId: string;
        readonly room: IRoom;
        readonly target: IUser;
    }) => MaybePromise<
        TUseCaseResultOfKind<
            EUseCaseResultKind.LFG_PLAYER_KICKED | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
        >
    >;
    readonly movePlayerToExistingRoom: (arg: {
        readonly guildId: string;
        readonly user: IUser;
        readonly room: IRoom;
    }) => MaybePromise<
        TUseCaseResultOfKind<
            | EUseCaseResultKind.LFG_ROOM_JOINED
            | EUseCaseResultKind.LFG_ALREADY_IN_TARGET_ROOM
            | EUseCaseResultKind.LFG_ROOM_IS_FULL
        >
    >;
    readonly removePlayerFromRoom: (arg: {
        readonly room: IRoom;
        readonly userId: string;
    }) => MaybePromise<TLfgPlayerRemovalResult>;
    readonly transferRoom: (arg: {
        readonly guildId: string;
        readonly room: IRoom;
        readonly target: IUser;
    }) => MaybePromise<
        TUseCaseResultOfKind<
            | EUseCaseResultKind.LFG_OWNERSHIP_TRANSFERRED
            | EUseCaseResultKind.LFG_CANNOT_TRANSFER_TO_YOURSELF
            | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
        >
    >;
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

export type TLfgServiceBase<Name extends keyof TLfgServices, DependencyPaths extends Paths<TLfgDependencies>> = (
    dependencies: PickDeep<TLfgDependencies, DependencyPaths>,
    arg: Parameters<TLfgServices[Name]>[0],
) => ReturnType<TLfgServices[Name]>;
