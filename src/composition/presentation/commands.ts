import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import { lfgChannel } from "../../presentation/discord/commands/admin/lfg/channel.ts";
import { lfgRole } from "../../presentation/discord/commands/admin/lfg/role.ts";
import { lfgRolePingCooldown } from "../../presentation/discord/commands/admin/lfg/rolePingCooldown.ts";
import { lfgShow } from "../../presentation/discord/commands/admin/lfg/show.ts";
import help from "../../presentation/discord/commands/help.ts";
import { changeCode as changeOwnedRoomCode } from "../../presentation/discord/commands/lfg/changeCode.ts";
import { create as createOwnedLfgRoom } from "../../presentation/discord/commands/lfg/create.ts";
import { disband as disbandOwnedRoom } from "../../presentation/discord/commands/lfg/disband.ts";
import { help as lfgHelp } from "../../presentation/discord/commands/lfg/help.ts";
import { join as joinLfgRoom } from "../../presentation/discord/commands/lfg/join.ts";
import { kick as kickFromOwnedRoom } from "../../presentation/discord/commands/lfg/kick.ts";
import { leave } from "../../presentation/discord/commands/lfg/leave.ts";
import { ping as pingLfgRole } from "../../presentation/discord/commands/lfg/ping.ts";
import { status } from "../../presentation/discord/commands/lfg/status.ts";
import { transfer as transferOwnedRoom } from "../../presentation/discord/commands/lfg/transfer.ts";
import { changeCode as changeRoomCode } from "../../presentation/discord/commands/lfgManage/changeCode.ts";
import { create as createManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/create.ts";
import { disband as disbandManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/disband.ts";
import { kick as kickFromManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/kick.ts";
import { move } from "../../presentation/discord/commands/lfgManage/move.ts";
import { transfer as transferManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/transfer.ts";
import { pingRoom as pingOwnedLfgRoom } from "../../presentation/discord/commands/lfg/pingRoom.ts";
import { pingRoom as pingManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/pingRoom.ts";
import links from "../../presentation/discord/commands/links.ts";
import { search } from "../../presentation/discord/commands/search.ts";
import type { TCommandFunctionRegistry } from "../../presentation/discord/commands/types.ts";

const ADMIN_COMMANDS = {
    lfg: {
        channel: lfgChannel,
        role: lfgRole,
        "role-ping-cooldown": lfgRolePingCooldown,
        show: lfgShow,
    },
};

const LFG_COMMANDS = {
    "ping-room": pingOwnedLfgRoom,
    create: createOwnedLfgRoom,
    "change-code": changeOwnedRoomCode,
    join: joinLfgRoom,
    transfer: transferOwnedRoom,
    kick: kickFromOwnedRoom,
    leave,
    disband: disbandOwnedRoom,
    status,
    help: lfgHelp,
    ping: pingLfgRole,
};

const LFG_MANAGE_COMMANDS = {
    "ping-room": pingManagedLfgRoom,
    create: createManagedLfgRoom,
    move,
    "change-code": changeRoomCode,
    kick: kickFromManagedLfgRoom,
    transfer: transferManagedLfgRoom,
    disband: disbandManagedLfgRoom,
};

export const COMMANDS = {
    admin: ADMIN_COMMANDS,
    lfg: LFG_COMMANDS,
    "lfg-manage": LFG_MANAGE_COMMANDS,
    search,
    help,
    links,
} satisfies TCommandFunctionRegistry<TAllCommandRegistrationData>;

export default COMMANDS;
