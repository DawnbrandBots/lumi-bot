import type { ReadonlyDeep } from "type-fest";
import type { TId } from "../domain/game/models/base.types.ts";
import type { IRoom } from "../domain/lfg/models/room.types.ts";
import type { TLfgPlayerRemovalResult } from "../domain/lfg/models/playerRemoval.types.ts";
import type { TSearchIndexEntry, TSearchKind } from "../domain/search/types.ts";
import type { TAdminGuildConfig } from "./admin/types.ts";
import type { TLfgStatusGuildConfig } from "./lfg/types.ts";
import type { TSearchSuccessValue } from "./search/types.ts";
import type { EUseCaseResultKind } from "./useCaseResultKinds.ts";

export type TUseCaseResultPayloads<SearchKind extends TSearchKind = TSearchKind> = {
    [EUseCaseResultKind.LFG_CHANNEL_SET]: { readonly channel: string };
    [EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_SET]: { readonly minutes: number };
    [EUseCaseResultKind.LFG_ROLE_ADDED]: { readonly role: string };
    [EUseCaseResultKind.LFG_ROLE_REMOVED]: { readonly role: string };
    [EUseCaseResultKind.LFG_ROLE_ALREADY_EXISTS]: { readonly role: string };
    [EUseCaseResultKind.LFG_ROLE_CONFIG_NOT_FOUND]: { readonly role: string };
    [EUseCaseResultKind.LFG_GET_CONFIG]: TAdminGuildConfig | null;
    [EUseCaseResultKind.LFG_ROOM_PINGED]: { readonly room: IRoom };
    [EUseCaseResultKind.LFG_STATUS]: {
        readonly guildConfig: TLfgStatusGuildConfig | null;
        readonly rooms: readonly IRoom[];
    };
    [EUseCaseResultKind.LFG_ROOM_LIST]: readonly IRoom[];
    [EUseCaseResultKind.LFG_ROOM_CREATED]: { readonly userId: string; readonly room: IRoom };
    [EUseCaseResultKind.LFG_ROOM_CODE_CHANGED]: { readonly oldCode: string; readonly newCode: string };
    [EUseCaseResultKind.LFG_ALREADY_IN_A_ROOM]: { readonly userId: string };
    [EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS]: { readonly code: string };
    [EUseCaseResultKind.LFG_ROOM_JOINED]: {
        readonly userId: string;
        readonly room: IRoom;
        readonly leftRoomCode?: string;
        readonly removalResult?: TLfgPlayerRemovalResult;
    };
    [EUseCaseResultKind.LFG_ROOM_NOT_FOUND]: {
        /** There may be no code to display in the reply when attempting to join a room by id. */
        readonly code?: string;
    };
    [EUseCaseResultKind.LFG_ALREADY_IN_TARGET_ROOM]: { readonly userId: string; readonly room: IRoom };
    [EUseCaseResultKind.LFG_ROOM_IS_FULL]: { readonly code: string };
    [EUseCaseResultKind.LFG_CANNOT_TRANSFER_TO_YOURSELF]: { readonly userId: string; readonly code: string };
    [EUseCaseResultKind.LFG_OWNERSHIP_TRANSFERRED]: {
        readonly userId: string;
        readonly targetId: string;
        readonly room: IRoom;
    };
    [EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM]: {
        readonly ownerId: string;
        readonly targetId: string;
        readonly code: string;
    };
    [EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_ANY_ROOM]: { readonly targetId: string };
    [EUseCaseResultKind.LFG_PLAYER_KICKED]: {
        readonly userId: string;
        readonly targetId: string;
        readonly room: IRoom;
        readonly removalResult: TLfgPlayerRemovalResult;
    };
    [EUseCaseResultKind.LFG_ROOM_LEFT]: { readonly userId: string; readonly code: string } & TLfgPlayerRemovalResult;
    [EUseCaseResultKind.LFG_ROOM_DISBANDED]: { readonly userId: string; readonly code: string };
    [EUseCaseResultKind.LFG_PLAYERS_SWAPPED]: {
        readonly firstUserId: string;
        readonly secondUserId: string;
        readonly firstRoomCode?: string;
        readonly secondRoomCode?: string;
        readonly ownershipTransfers: readonly { readonly roomCode: string; readonly newOwnerId: string }[];
    };
    [EUseCaseResultKind.LFG_ROLE_ON_COOLDOWN]: { readonly roleId: string; readonly nextPingAt: Date };
    [EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_UPDATED]: {
        readonly channelId: string;
        readonly roleId: string;
        readonly userId: string;
    };
    [EUseCaseResultKind.SEARCH_SUCCESS]: TSearchSuccessValue<SearchKind>;
    [EUseCaseResultKind.SEARCH_FOUND_BY_ENGINE_BUT_NOT_BY_DB]: { readonly kind: SearchKind; readonly id: TId };
    [EUseCaseResultKind.SEARCH_SUGGESTIONS]: ReadonlyDeep<readonly TSearchIndexEntry[]>;
    [EUseCaseResultKind.LFG_CHANNEL_CLEARED]: never;
    [EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED]: never;
    [EUseCaseResultKind.LFG_ROLE_LIMIT_REACHED]: never;
    [EUseCaseResultKind.LFG_ROLE_CANNOT_BE_EVERYONE]: never;
    [EUseCaseResultKind.LFG_INVALID_ROOM_CODE]: never;
    [EUseCaseResultKind.LFG_NOT_ROOM_OWNER]: never;
    [EUseCaseResultKind.LFG_CANNOT_KICK_YOURSELF]: never;
    [EUseCaseResultKind.LFG_NOT_IN_A_ROOM]: never;
    [EUseCaseResultKind.LFG_ATTEMPTED_TO_SWAP_THE_SAME_PLAYER]: never;
    [EUseCaseResultKind.LFG_CANNOT_SWAP_TWO_PLAYERS_NOT_IN_A_ROOM]: never;
    [EUseCaseResultKind.LFG_CANNOT_SWAP_PLAYERS_IN_SAME_ROOM]: never;
    [EUseCaseResultKind.LFG_CHANNEL_NOT_FOUND]: never;
    [EUseCaseResultKind.LFG_CHANNEL_NOT_SET]: never;
    [EUseCaseResultKind.LFG_ROLE_NOT_CONFIGURED]: never;
    [EUseCaseResultKind.LFG_ROLE_NOT_FOUND]: never;
    [EUseCaseResultKind.SEARCH_INPUT_TOO_LONG]: never;
    [EUseCaseResultKind.SEARCH_NO_RESULT]: never;
};
