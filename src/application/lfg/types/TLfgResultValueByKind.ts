import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgStatusGuildConfig from "./TLfgStatusGuildConfig.ts";
import type { TLfgPlayerRemovalResult } from "../../../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../../../domain/lfg/models/room.types.ts";

type TLfgResultValueByKind = {
    [ELfgResultKind.ROOM_PINGED]: { readonly room: IRoom };
    [ELfgResultKind.STATUS]: {
        readonly guildConfig: TLfgStatusGuildConfig | null;
        readonly rooms: readonly IRoom[];
    };
    [ELfgResultKind.ROOM_LIST]: readonly IRoom[];
    [ELfgResultKind.ROOM_CREATED]: { readonly userId: string; readonly room: IRoom };
    [ELfgResultKind.ROOM_CODE_CHANGED]: { readonly oldCode: string; readonly newCode: string };
    [ELfgResultKind.ALREADY_IN_A_ROOM]: { readonly userId: string };
    [ELfgResultKind.ROOM_ALREADY_EXISTS]: { readonly code: string };
    [ELfgResultKind.ROOM_JOINED]: {
        readonly userId: string;
        readonly room: IRoom;
        readonly leftRoomCode?: string;
        readonly removalResult?: TLfgPlayerRemovalResult;
    };
    [ELfgResultKind.ROOM_NOT_FOUND]: {
        /** There may be no code to display in the reply when attempting to join a room by id. */
        readonly code?: string;
    };
    [ELfgResultKind.ALREADY_IN_TARGET_ROOM]: { readonly userId: string; readonly room: IRoom };
    [ELfgResultKind.ROOM_IS_FULL]: { readonly code: string };
    [ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF]: { readonly userId: string; readonly code: string };
    [ELfgResultKind.OWNERSHIP_TRANSFERRED]: {
        readonly userId: string;
        readonly targetId: string;
        readonly room: IRoom;
    };
    [ELfgResultKind.PLAYER_NOT_IN_ROOM]: {
        readonly ownerId: string;
        readonly targetId: string;
        readonly code: string;
    };
    [ELfgResultKind.PLAYER_KICKED]: {
        readonly userId: string;
        readonly targetId: string;
        readonly room: IRoom;
        readonly removalResult: TLfgPlayerRemovalResult;
    };
    [ELfgResultKind.ROOM_LEFT]: { readonly userId: string; readonly code: string } & TLfgPlayerRemovalResult;
    [ELfgResultKind.ROOM_DISBANDED]: { readonly userId: string; readonly code: string };
    [ELfgResultKind.LFG_ROLE_ON_COOLDOWN]: { readonly roleId: string; readonly nextPingAt: Date };
    [ELfgResultKind.LFG_ROLE_PINGED]: {
        readonly channelId: string;
        readonly roleId: string;
        readonly userId: string;
    };
} & {
    [
        _ in
            | ELfgResultKind.INVALID_ROOM_CODE
            | ELfgResultKind.NOT_ROOM_OWNER
            | ELfgResultKind.CANNOT_KICK_YOURSELF
            | ELfgResultKind.NOT_IN_A_ROOM
            | ELfgResultKind.HELP
            | ELfgResultKind.LFG_CHANNEL_NOT_FOUND
            | ELfgResultKind.LFG_ROLE_CANNOT_BE_EVERYONE
            | ELfgResultKind.LFG_ROLE_NOT_CONFIGURED
            | ELfgResultKind.LFG_ROLE_NOT_FOUND
    ]: never;
};

export default TLfgResultValueByKind;
