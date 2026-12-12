import lfgPlanner from "../../presentation/discord/responsePlans/commands/lfg.ts";
import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import checkManageGuildPermission from "../../presentation/discord/commands/admin/checkManageGuildPermission.ts";
import checkGuildAccess from "../../presentation/discord/commands/checkGuildAccess.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import adminPlanner from "../../presentation/discord/responsePlans/commands/admin.ts";
import publicPlanner from "../../presentation/discord/responsePlans/commands/public.ts";
import searchPlanner from "../../presentation/discord/responsePlans/commands/search.ts";
import { COMMAND_DEFINITIONS } from "./commandDefinitions.ts";
import compileCommandTree from "./compileCommandTree.ts";
import defineCommandRoots, { type TCommandRootConfig } from "./defineCommandRoots.ts";

const tree = compileCommandTree(COMMAND_DEFINITIONS);

const COMMAND_CONFIG = {
    admin: {
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        plan: adminPlanner,
        commands: tree.admin,
    },
    lfg: {
        accessChecks: [checkGuildAccess],
        plan: lfgPlanner,
        commands: tree.lfg,
    },
    "lfg-manage": {
        accessChecks: [checkGuildAccess],
        plan: lfgPlanner,
        commands: tree["lfg-manage"],
    },
    search: { commands: tree.search, plan: searchPlanner },
    help: {
        commands: tree.help,
        plan: publicPlanner<Awaited<ReturnType<typeof tree.help>>>(helpMapper),
    },
    links: {
        commands: tree.links,
        plan: publicPlanner<Awaited<ReturnType<typeof tree.links>>>(linksMapper),
    },
} as const satisfies Record<TAllCommandRegistrationData["name"], TCommandRootConfig>;

export const COMMANDS = defineCommandRoots(COMMAND_CONFIG);

export default COMMANDS;
