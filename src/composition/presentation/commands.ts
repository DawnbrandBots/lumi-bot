import lfgResponder from "../../presentation/discord/responders/commands/lfg.ts";
import type { TAllCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import checkManageGuildPermission from "../../presentation/discord/commands/admin/checkManageGuildPermission.ts";
import checkGuildAccess from "../../presentation/discord/commands/checkGuildAccess.ts";
import helpMapper from "../../presentation/discord/mappers/help.ts";
import linksMapper from "../../presentation/discord/mappers/links.ts";
import adminResponder from "../../presentation/discord/responders/commands/admin.ts";
import publicResponder from "../../presentation/discord/responders/commands/public.ts";
import searchResponder from "../../presentation/discord/responders/commands/search.ts";
import { COMMAND_DEFINITIONS } from "./commandDefinitions.ts";
import compileCommandTree from "./compileCommandTree.ts";
import defineCommandRoots, { type TCommandRootConfig } from "./defineCommandRoots.ts";

const tree = compileCommandTree(COMMAND_DEFINITIONS);

const COMMAND_CONFIG = {
    admin: {
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        respond: adminResponder,
        commands: tree.admin,
    },
    lfg: {
        accessChecks: [checkGuildAccess],
        respond: lfgResponder,
        commands: tree.lfg,
    },
    "lfg-manage": {
        accessChecks: [checkGuildAccess],
        respond: lfgResponder,
        commands: tree["lfg-manage"],
    },
    search: { commands: tree.search, respond: searchResponder },
    help: {
        commands: tree.help,
        respond: publicResponder<Awaited<ReturnType<typeof tree.help>>>(helpMapper),
    },
    links: {
        commands: tree.links,
        respond: publicResponder<Awaited<ReturnType<typeof tree.links>>>(linksMapper),
    },
} as const satisfies Record<TAllCommandRegistrationData["name"], TCommandRootConfig>;

export const COMMANDS = defineCommandRoots(COMMAND_CONFIG);

export default COMMANDS;
