import compileRoutingCommand from "./compileRoutingCommand.ts";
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
import checkGuildAccess from "../../presentation/discord/commands/checkGuildAccess.ts";
import { runLfgFeatureCommand } from "../../presentation/discord/commands/runLfgFeatureCommand.ts";
import { runLfgManageFeatureCommand } from "../../presentation/discord/commands/runLfgManageFeatureCommand.ts";
import type { TCommandOptionHandlers } from "../../presentation/discord/commands/options.types.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import runAdminCommand from "../../presentation/discord/responders/runAdminCommand.ts";
import runPublicCommand from "../../presentation/discord/responders/runPublicCommand.ts";
import runSearchCommand from "../../presentation/discord/responders/runSearchCommand.ts";
import defineCommandRoots, { type TCommandRootConfig } from "./defineCommandRoots.ts";

const kickConfig = COMMAND_DEFINITIONS[ECommand.LFG_KICK];
const linksConfig = COMMAND_DEFINITIONS[ECommand.LINKS];

const configLfgChangeCode = COMMAND_DEFINITIONS[ECommand.LFG_CHANGE_CODE];
const configLfgCreate = COMMAND_DEFINITIONS[ECommand.LFG_CREATE];
const configLfgDisband = COMMAND_DEFINITIONS[ECommand.LFG_DISBAND];
const configLfgHelp = COMMAND_DEFINITIONS[ECommand.LFG_HELP];
const configLfgJoin = COMMAND_DEFINITIONS[ECommand.LFG_JOIN];
const configLfgLeave = COMMAND_DEFINITIONS[ECommand.LFG_LEAVE];
const configLfgPing = COMMAND_DEFINITIONS[ECommand.LFG_PING];
const configLfgPingRoom = COMMAND_DEFINITIONS[ECommand.LFG_PING_ROOM];
const configLfgStatus = COMMAND_DEFINITIONS[ECommand.LFG_STATUS];
const configLfgTransfer = COMMAND_DEFINITIONS[ECommand.LFG_TRANSFER];
const configLfgManageChangeCode = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_CHANGE_CODE];
const configLfgManageCreate = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_CREATE];
const configLfgManageDisband = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_DISBAND];
const configLfgManageKick = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_KICK];
const configLfgManageMove = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_MOVE];
const configLfgManagePingRoom = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_PING_ROOM];
const configLfgManageSwap = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_SWAP];
const configLfgManageTransfer = COMMAND_DEFINITIONS[ECommand.LFG_MANAGE_TRANSFER];
const configHelp = COMMAND_DEFINITIONS[ECommand.HELP];
const configSearch = COMMAND_DEFINITIONS[ECommand.SEARCH];
const configAdminLfgShow = COMMAND_DEFINITIONS[ECommand.ADMIN_LFG_SHOW];

const configAdminLfgChannel = COMMAND_DEFINITIONS[ECommand.ADMIN_LFG_CHANNEL];
const configAdminLfgRole = COMMAND_DEFINITIONS[ECommand.ADMIN_LFG_ROLE];
const configAdminLfgRolePingCooldown = COMMAND_DEFINITIONS[ECommand.ADMIN_LFG_ROLE_PING_COOLDOWN];
const COMMAND_CONFIG = {
    admin: {
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        wrapCommand: runAdminCommand<never>,
        commands: {
            lfg: {
                [configAdminLfgChannel.route[2]]: compileRoutingCommand(configAdminLfgChannel),
                [configAdminLfgRole.route[2]]: compileRoutingCommand(configAdminLfgRole),
                [configAdminLfgRolePingCooldown.route[2]]: compileRoutingCommand(configAdminLfgRolePingCooldown),
                [configAdminLfgShow.route[2]]: compileUseCaseCommand(configAdminLfgShow),
            },
        } satisfies TCommandOptionHandlers<typeof adminCommandCommandRegistrationData, TAdminCommand<never>>,
    },
    [kickConfig.route[0]]: {
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgFeatureCommand<never>,
        commands: {
            [configLfgChangeCode.route[1]]: compileUseCaseCommand(configLfgChangeCode),
            [configLfgCreate.route[1]]: compileUseCaseCommand(configLfgCreate),
            [configLfgDisband.route[1]]: compileUseCaseCommand(configLfgDisband),
            [configLfgHelp.route[1]]: () => configLfgHelp.handling.value,
            [configLfgJoin.route[1]]: compileUseCaseCommand(configLfgJoin),
            [configLfgLeave.route[1]]: compileUseCaseCommand(configLfgLeave),
            [configLfgPing.route[1]]: compileUseCaseCommand(configLfgPing),
            [configLfgPingRoom.route[1]]: compileUseCaseCommand(configLfgPingRoom),
            [configLfgStatus.route[1]]: compileUseCaseCommand(configLfgStatus),
            [configLfgTransfer.route[1]]: compileUseCaseCommand(configLfgTransfer),
            [kickConfig.route[1]]: compileUseCaseCommand(kickConfig),
        } satisfies TCommandOptionHandlers<typeof lfgCommandCommandRegistrationData, TLfgFeatureCommand<never>>,
    },
    "lfg-manage": {
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgManageFeatureCommand<never>,
        commands: {
            [configLfgManageChangeCode.route[1]]: compileUseCaseCommand(configLfgManageChangeCode),
            [configLfgManageCreate.route[1]]: compileUseCaseCommand(configLfgManageCreate),
            [configLfgManageDisband.route[1]]: compileUseCaseCommand(configLfgManageDisband),
            [configLfgManageKick.route[1]]: compileUseCaseCommand(configLfgManageKick),
            [configLfgManageMove.route[1]]: compileUseCaseCommand(configLfgManageMove),
            [configLfgManagePingRoom.route[1]]: compileUseCaseCommand(configLfgManagePingRoom),
            [configLfgManageSwap.route[1]]: compileUseCaseCommand(configLfgManageSwap),
            [configLfgManageTransfer.route[1]]: compileUseCaseCommand(configLfgManageTransfer),
        } satisfies TCommandOptionHandlers<
            typeof lfgManageCommandCommandRegistrationData,
            TLfgManageFeatureCommand<never>
        >,
    },
    [configSearch.route[0]]: { commands: compileUseCaseCommand(configSearch), wrapCommand: runSearchCommand },
    [configHelp.route[0]]: {
        commands: () => configHelp.handling.value,
        wrapCommand: (command: () => typeof configHelp.handling.value) =>
            runPublicCommand({ command, mapOutcomeToMessage: helpMapper }),
    },
    [linksConfig.route[0]]: {
        commands: () => linksConfig.handling.value,
        wrapCommand: (command: () => typeof linksConfig.handling.value) =>
            runPublicCommand({ command, mapOutcomeToMessage: linksMapper }),
    },
} as const satisfies Record<TAllCommandRegistrationData["name"], TCommandRootConfig>;

export const COMMANDS = defineCommandRoots(COMMAND_CONFIG);

export default COMMANDS;
