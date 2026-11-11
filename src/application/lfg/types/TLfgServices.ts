import type { TLfgPlayerRemovalResult } from "../../../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../../../domain/lfg/models/room.types.ts";
import type { IUser } from "../../../domain/lfg/models/user.types.ts";
import type { MaybePromise } from "../../../utils/types.ts";
import type ELfgResultKind from "./ELfgResultKind.ts";
import type TGetOwnedLfgRoomResult from "./TGetOwnedLfgRoomResult.ts";
import type TLfgResultOfKind from "./TLfgResultOfKind.ts";

type TLfgServices = {
    readonly changeRoomCodeInRoom: (arg: {
        readonly guildId: string;
        readonly room: IRoom;
        readonly newCode: string;
    }) => MaybePromise<
        TLfgResultOfKind<
            ELfgResultKind.ROOM_CODE_CHANGED | ELfgResultKind.INVALID_ROOM_CODE | ELfgResultKind.ROOM_ALREADY_EXISTS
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
    }) => MaybePromise<TLfgResultOfKind<ELfgResultKind.PLAYER_KICKED | ELfgResultKind.PLAYER_NOT_IN_ROOM>>;
    readonly movePlayerToExistingRoom: (arg: {
        readonly guildId: string;
        readonly user: IUser;
        readonly room: IRoom;
    }) => MaybePromise<
        TLfgResultOfKind<
            ELfgResultKind.ROOM_JOINED | ELfgResultKind.ALREADY_IN_TARGET_ROOM | ELfgResultKind.ROOM_IS_FULL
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
        TLfgResultOfKind<
            | ELfgResultKind.OWNERSHIP_TRANSFERRED
            | ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF
            | ELfgResultKind.PLAYER_NOT_IN_ROOM
        >
    >;
};

export default TLfgServices;
