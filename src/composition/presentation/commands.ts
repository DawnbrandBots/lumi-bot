import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import checkManageGuildPermission from "../../presentation/discord/commands/admin/checkManageGuildPermission.ts";
import checkGuildAccess from "../../presentation/discord/commands/checkGuildAccess.ts";
import { runLfgFeatureCommand } from "../../presentation/discord/commands/runLfgFeatureCommand.ts";
import { runLfgManageFeatureCommand } from "../../presentation/discord/commands/runLfgManageFeatureCommand.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import runAdminCommand from "../../presentation/discord/responders/runAdminCommand.ts";
import runPublicCommand from "../../presentation/discord/responders/runPublicCommand.ts";
import runSearchCommand from "../../presentation/discord/responders/runSearchCommand.ts";
import { COMMAND_DEFINITIONS } from "./commandDefinitions.ts";
import compileCommandTree from "./compileCommandTree.ts";
import defineCommandRoots, { type TCommandRootConfig } from "./defineCommandRoots.ts";

const tree = compileCommandTree(COMMAND_DEFINITIONS);

const COMMAND_CONFIG = {
    admin: {
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        wrapCommand: runAdminCommand<never>,
        commands: tree.admin,
    },
    lfg: {
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgFeatureCommand<never>,
        commands: tree.lfg,
    },
    "lfg-manage": {
        accessChecks: [checkGuildAccess],
        wrapCommand: runLfgManageFeatureCommand<never>,
        commands: tree["lfg-manage"],
    },
    search: { commands: tree.search, wrapCommand: runSearchCommand },
    help: {
        commands: tree.help,
        wrapCommand: (command: typeof tree.help) => runPublicCommand({ command, mapOutcomeToMessage: helpMapper }),
    },
    links: {
        commands: tree.links,
        wrapCommand: (command: typeof tree.links) => runPublicCommand({ command, mapOutcomeToMessage: linksMapper }),
    },
} as const satisfies Record<TAllCommandRegistrationData["name"], TCommandRootConfig>;

export const COMMANDS = defineCommandRoots(COMMAND_CONFIG);

export default COMMANDS;
