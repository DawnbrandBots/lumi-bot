import type { TAdminCommand } from "../../presentation/discord/commands/admin/types.ts";
import type { TLfgFeatureCommand } from "../../presentation/discord/commands/lfg/types.ts";
import type { TLfgManageFeatureCommand } from "../../presentation/discord/commands/lfgManage/types.ts";
import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import type { adminCommandCommandRegistrationData } from "../../presentation/discord/commandRegistrationData/admin.ts";
import type { lfgCommandCommandRegistrationData } from "../../presentation/discord/commandRegistrationData/lfg.ts";
import type { lfgManageCommandCommandRegistrationData } from "../../presentation/discord/commandRegistrationData/lfgManage.ts";
import checkManageGuildPermission from "../../presentation/discord/commands/admin/checkManageGuildPermission.ts";
import { lfgChannel } from "../../presentation/discord/commands/admin/lfg/channel.ts";
import { lfgRole } from "../../presentation/discord/commands/admin/lfg/role.ts";
import { lfgRolePingCooldown } from "../../presentation/discord/commands/admin/lfg/rolePingCooldown.ts";
import { lfgShow } from "../../presentation/discord/commands/admin/lfg/show.ts";
import checkGuildAccess from "../../presentation/discord/commands/checkGuildAccess.ts";
import help from "../../presentation/discord/commands/help.ts";
import { changeCode as changeOwnedRoomCode } from "../../presentation/discord/commands/lfg/changeCode.ts";
import { create as createOwnedLfgRoom } from "../../presentation/discord/commands/lfg/create.ts";
import { disband as disbandOwnedRoom } from "../../presentation/discord/commands/lfg/disband.ts";
import { help as lfgHelp } from "../../presentation/discord/commands/lfg/help.ts";
import { join as joinLfgRoom } from "../../presentation/discord/commands/lfg/join.ts";
import { kick as kickFromOwnedRoom } from "../../presentation/discord/commands/lfg/kick.ts";
import { leave } from "../../presentation/discord/commands/lfg/leave.ts";
import { ping as pingLfgRole } from "../../presentation/discord/commands/lfg/ping.ts";
import { pingRoom as pingOwnedLfgRoom } from "../../presentation/discord/commands/lfg/pingRoom.ts";
import { status } from "../../presentation/discord/commands/lfg/status.ts";
import { transfer as transferOwnedRoom } from "../../presentation/discord/commands/lfg/transfer.ts";
import { changeCode as changeRoomCode } from "../../presentation/discord/commands/lfgManage/changeCode.ts";
import { create as createManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/create.ts";
import { disband as disbandManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/disband.ts";
import { kick as kickFromManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/kick.ts";
import { move } from "../../presentation/discord/commands/lfgManage/move.ts";
import { pingRoom as pingManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/pingRoom.ts";
import { swap } from "../../presentation/discord/commands/lfgManage/swap.ts";
import { transfer as transferManagedLfgRoom } from "../../presentation/discord/commands/lfgManage/transfer.ts";
import links from "../../presentation/discord/commands/links.ts";
import { runLfgFeatureCommand } from "../../presentation/discord/commands/runLfgFeatureCommand.ts";
import { runLfgManageFeatureCommand } from "../../presentation/discord/commands/runLfgManageFeatureCommand.ts";
import { search } from "../../presentation/discord/commands/search.ts";
import type { TCommandRunHandlers } from "../../presentation/discord/commands/types.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import runAdminCommand from "../../presentation/discord/responders/runAdminCommand.ts";
import runPublicCommand from "../../presentation/discord/responders/runPublicCommand.ts";
import runSearchCommand from "../../presentation/discord/responders/runSearchCommand.ts";
import defineCommandRoot, { type TCommandRoot } from "./defineCommandRoot.ts";

export const COMMANDS = {
    admin: defineCommandRoot({
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        wrapCommand: runAdminCommand,
        commands: {
            lfg: {
                channel: lfgChannel,
                role: lfgRole,
                "role-ping-cooldown": lfgRolePingCooldown,
                show: lfgShow,
            },
        } satisfies TCommandRunHandlers<typeof adminCommandCommandRegistrationData, TAdminCommand>,
    }),
    lfg: defineCommandRoot({
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgFeatureCommand,
        commands: {
            "ping-room": pingOwnedLfgRoom,
            create: createOwnedLfgRoom,
            "change-code": changeOwnedRoomCode,
            join: joinLfgRoom,
            transfer: transferOwnedRoom,
            kick: kickFromOwnedRoom,
            leave: leave,
            disband: disbandOwnedRoom,
            status: status,
            help: lfgHelp,
            ping: pingLfgRole,
        } satisfies TCommandRunHandlers<typeof lfgCommandCommandRegistrationData, TLfgFeatureCommand>,
    }),
    "lfg-manage": defineCommandRoot({
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgManageFeatureCommand,
        commands: {
            "ping-room": pingManagedLfgRoom,
            create: createManagedLfgRoom,
            move: move,
            swap: swap,
            "change-code": changeRoomCode,
            kick: kickFromManagedLfgRoom,
            transfer: transferManagedLfgRoom,
            disband: disbandManagedLfgRoom,
        } satisfies TCommandRunHandlers<typeof lfgManageCommandCommandRegistrationData, TLfgManageFeatureCommand>,
    }),
    search: defineCommandRoot({ accessChecks: [], commands: search, wrapCommand: runSearchCommand }),
    help: defineCommandRoot({
        accessChecks: [],
        commands: help,
        wrapCommand: (command: typeof help) => runPublicCommand({ command, mapOutcomeToMessage: helpMapper }),
    }),
    links: defineCommandRoot({
        accessChecks: [],
        commands: links,
        wrapCommand: (command: typeof links) => runPublicCommand({ command, mapOutcomeToMessage: linksMapper }),
    }),
} satisfies Record<TAllCommandRegistrationData["name"], TCommandRoot>;

export default COMMANDS;
