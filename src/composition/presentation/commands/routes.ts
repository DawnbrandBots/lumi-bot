import type { TAllCommandRegistrationData } from "../../../presentation/discord/commandRegistrationData.ts";
import type { TCommandRunRegistry } from "../../../presentation/discord/commands/types.ts";
import { ECommandKind } from "./kinds.ts";

export const COMMAND_KIND_BY_ROUTE = {
    admin: {
        lfg: {
            channel: ECommandKind.ADMIN_CHANNEL,
            role: ECommandKind.ADMIN_ROLE,
            "role-ping-cooldown": ECommandKind.ADMIN_ROLE_PING_COOLDOWN,
            show: ECommandKind.ADMIN_SHOW,
        },
    },
    lfg: {
        "ping-room": ECommandKind.LFG_PING_ROOM,
        create: ECommandKind.LFG_CREATE,
        "change-code": ECommandKind.LFG_CHANGE_CODE,
        join: ECommandKind.LFG_JOIN,
        transfer: ECommandKind.LFG_TRANSFER,
        kick: ECommandKind.LFG_KICK,
        leave: ECommandKind.LFG_LEAVE,
        disband: ECommandKind.LFG_DISBAND,
        status: ECommandKind.LFG_STATUS,
        help: ECommandKind.LFG_HELP,
        ping: ECommandKind.LFG_PING,
    },
    "lfg-manage": {
        "ping-room": ECommandKind.LFG_MANAGE_PING_ROOM,
        create: ECommandKind.LFG_MANAGE_CREATE,
        move: ECommandKind.LFG_MANAGE_MOVE,
        swap: ECommandKind.LFG_MANAGE_SWAP,
        "change-code": ECommandKind.LFG_MANAGE_CHANGE_CODE,
        kick: ECommandKind.LFG_MANAGE_KICK,
        transfer: ECommandKind.LFG_MANAGE_TRANSFER,
        disband: ECommandKind.LFG_MANAGE_DISBAND,
    },
    search: ECommandKind.SEARCH,
    help: ECommandKind.HELP,
    links: ECommandKind.LINKS,
} satisfies TCommandRunRegistry<TAllCommandRegistrationData, ECommandKind>;
