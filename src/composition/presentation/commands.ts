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
import type {
    TCommandRunHandler,
    TCommandRunHandlers,
    TGuildCommandInteraction,
} from "../../presentation/discord/commands/types.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import runAdminCommand from "../../presentation/discord/responders/runAdminCommand.ts";
import runPublicCommand from "../../presentation/discord/responders/runPublicCommand.ts";
import runSearchCommand from "../../presentation/discord/responders/runSearchCommand.ts";
import defineCommandRoot, { type TCommandRoot } from "./defineCommandRoot.ts";

// TODO: good enough for now to have moved built command registries from src/presentation/ to here,
// however the higher order functions should definitely be applied in DRYer way
// and probably in a composition function too rather than being exported as is

export const ADMIN_COMMANDS = {
    lfg: {
        channel: runAdminCommand(lfgChannel),
        role: runAdminCommand(lfgRole),
        "role-ping-cooldown": runAdminCommand(lfgRolePingCooldown),
        show: runAdminCommand(lfgShow),
    },
} satisfies TCommandRunHandlers<
    typeof adminCommandCommandRegistrationData,
    TCommandRunHandler<TGuildCommandInteraction>
>;

export const LFG_COMMANDS = {
    "ping-room": runLfgFeatureCommand(pingOwnedLfgRoom),
    create: runLfgFeatureCommand(createOwnedLfgRoom),
    "change-code": runLfgFeatureCommand(changeOwnedRoomCode),
    join: runLfgFeatureCommand(joinLfgRoom),
    transfer: runLfgFeatureCommand(transferOwnedRoom),
    kick: runLfgFeatureCommand(kickFromOwnedRoom),
    leave: runLfgFeatureCommand(leave),
    disband: runLfgFeatureCommand(disbandOwnedRoom),
    status: runLfgFeatureCommand(status),
    help: runLfgFeatureCommand(lfgHelp),
    ping: runLfgFeatureCommand(pingLfgRole),
} satisfies TCommandRunHandlers<typeof lfgCommandCommandRegistrationData, TCommandRunHandler<TGuildCommandInteraction>>;

export const LFG_MANAGE_COMMANDS = {
    "ping-room": runLfgManageFeatureCommand(pingManagedLfgRoom),
    create: runLfgManageFeatureCommand(createManagedLfgRoom),
    move: runLfgManageFeatureCommand(move),
    swap: runLfgManageFeatureCommand(swap),
    "change-code": runLfgManageFeatureCommand(changeRoomCode),
    kick: runLfgManageFeatureCommand(kickFromManagedLfgRoom),
    transfer: runLfgManageFeatureCommand(transferManagedLfgRoom),
    disband: runLfgManageFeatureCommand(disbandManagedLfgRoom),
} satisfies TCommandRunHandlers<
    typeof lfgManageCommandCommandRegistrationData,
    TCommandRunHandler<TGuildCommandInteraction>
>;

export const COMMANDS = {
    admin: defineCommandRoot({
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        handlers: ADMIN_COMMANDS,
    }),
    lfg: defineCommandRoot({ accessChecks: [checkGuildAccess], handlers: LFG_COMMANDS }),
    "lfg-manage": defineCommandRoot({ accessChecks: [checkGuildAccess], handlers: LFG_MANAGE_COMMANDS }),
    search: defineCommandRoot({ accessChecks: [], handlers: runSearchCommand(search) }),
    help: defineCommandRoot({
        accessChecks: [],
        handlers: runPublicCommand({ command: help, mapOutcomeToMessage: helpMapper }),
    }),
    links: defineCommandRoot({
        accessChecks: [],
        handlers: runPublicCommand({ command: links, mapOutcomeToMessage: linksMapper }),
    }),
} satisfies Record<TAllCommandRegistrationData["name"], TCommandRoot>;

export default COMMANDS;
