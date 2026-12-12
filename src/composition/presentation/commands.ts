import { COMMAND_DEFINITIONS, ECommand } from "./commandDefinitions.ts";
import compileUseCaseCommand from "./compileUseCaseCommand.ts";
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
import { runLfgFeatureCommand } from "../../presentation/discord/commands/runLfgFeatureCommand.ts";
import { runLfgManageFeatureCommand } from "../../presentation/discord/commands/runLfgManageFeatureCommand.ts";
import { search } from "../../presentation/discord/commands/search.ts";
import type { TCommandOptionHandlers } from "../../presentation/discord/commands/options.types.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import runAdminCommand from "../../presentation/discord/responders/runAdminCommand.ts";
import runPublicCommand from "../../presentation/discord/responders/runPublicCommand.ts";
import runSearchCommand from "../../presentation/discord/responders/runSearchCommand.ts";
import defineCommandRoots, { type TCommandRootConfig } from "./defineCommandRoots.ts";

const kickConfig = COMMAND_DEFINITIONS[ECommand.LFG_KICK];
const linksConfig = COMMAND_DEFINITIONS[ECommand.LINKS];

const COMMAND_CONFIG = {
    admin: {
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        wrapCommand: runAdminCommand<never>,
        commands: {
            lfg: {
                channel: lfgChannel,
                role: lfgRole,
                "role-ping-cooldown": lfgRolePingCooldown,
                show: lfgShow,
            },
        } satisfies TCommandOptionHandlers<typeof adminCommandCommandRegistrationData, TAdminCommand<never>>,
    },
    [kickConfig.route[0]]: {
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgFeatureCommand<never>,
        commands: {
            "ping-room": pingOwnedLfgRoom,
            create: createOwnedLfgRoom,
            "change-code": changeOwnedRoomCode,
            join: joinLfgRoom,
            transfer: transferOwnedRoom,
            [kickConfig.route[1]]: compileUseCaseCommand(kickConfig),
            leave: leave,
            disband: disbandOwnedRoom,
            status: status,
            help: lfgHelp,
            ping: pingLfgRole,
        } satisfies TCommandOptionHandlers<typeof lfgCommandCommandRegistrationData, TLfgFeatureCommand<never>>,
    },
    "lfg-manage": {
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgManageFeatureCommand<never>,
        commands: {
            "ping-room": pingManagedLfgRoom,
            create: createManagedLfgRoom,
            move: move,
            swap: swap,
            "change-code": changeRoomCode,
            kick: kickFromManagedLfgRoom,
            transfer: transferManagedLfgRoom,
            disband: disbandManagedLfgRoom,
        } satisfies TCommandOptionHandlers<
            typeof lfgManageCommandCommandRegistrationData,
            TLfgManageFeatureCommand<never>
        >,
    },
    search: { commands: search, wrapCommand: runSearchCommand },
    help: {
        commands: help,
        wrapCommand: (command: typeof help) => runPublicCommand({ command, mapOutcomeToMessage: helpMapper }),
    },
    [linksConfig.route[0]]: {
        commands: () => linksConfig.handling.value,
        wrapCommand: (command: () => typeof linksConfig.handling.value) =>
            runPublicCommand({ command, mapOutcomeToMessage: linksMapper }),
    },
} as const satisfies Record<TAllCommandRegistrationData["name"], TCommandRootConfig>;

export const COMMANDS = defineCommandRoots(COMMAND_CONFIG);

export default COMMANDS;
